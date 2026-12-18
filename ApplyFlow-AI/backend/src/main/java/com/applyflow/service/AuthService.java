package com.applyflow.service;

import com.applyflow.config.AppProperties;
import com.applyflow.dto.AuthDtos.*;
import com.applyflow.entity.PasswordResetToken;
import com.applyflow.entity.RefreshToken;
import com.applyflow.entity.Role;
import com.applyflow.entity.User;
import com.applyflow.exception.ApiException;
import com.applyflow.mapper.UserMapper;
import com.applyflow.notification.EmailService;
import com.applyflow.repository.PasswordResetTokenRepository;
import com.applyflow.repository.RefreshTokenRepository;
import com.applyflow.repository.RoleRepository;
import com.applyflow.repository.UserRepository;
import com.applyflow.security.JwtService;
import com.applyflow.security.UserPrincipal;
import com.applyflow.util.TokenUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.util.Set;

@Service
public class AuthService {
    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    private final UserRepository users;
    private final RoleRepository roles;
    private final RefreshTokenRepository refreshTokens;
    private final PasswordResetTokenRepository resetTokens;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authManager;
    private final JwtService jwt;
    private final UserMapper mapper;
    private final EmailService email;
    private final AppProperties props;

    public AuthService(UserRepository users, RoleRepository roles, RefreshTokenRepository refreshTokens,
                       PasswordResetTokenRepository resetTokens, PasswordEncoder encoder,
                       AuthenticationManager authManager, JwtService jwt, UserMapper mapper,
                       EmailService email, AppProperties props) {
        this.users = users; this.roles = roles; this.refreshTokens = refreshTokens;
        this.resetTokens = resetTokens; this.encoder = encoder; this.authManager = authManager;
        this.jwt = jwt; this.mapper = mapper; this.email = email; this.props = props;
    }

    @Transactional
    public AuthResponse register(RegisterRequest req) {
        String mail = req.email().trim().toLowerCase();
        if (users.existsByEmailIgnoreCase(mail)) {
            throw ApiException.conflict("An account with this email already exists");
        }
        String roleName = "RECRUITER".equals(req.role()) ? "ROLE_RECRUITER" : "ROLE_STUDENT";
        Role role = roles.findByName(roleName)
                .orElseThrow(() -> new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "Roles not initialised"));
        User u = new User();
        u.setFullName(req.fullName().trim());
        u.setEmail(mail);
        u.setPasswordHash(encoder.encode(req.password()));
        u.setRoles(Set.of(role));
        u = users.save(u);
        log.info("Registered user id={} role={}", u.getId(), roleName);
        return issueTokens(u);
    }

    @Transactional
    public AuthResponse login(LoginRequest req) {
        var auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.email().trim().toLowerCase(), req.password()));
        UserPrincipal p = (UserPrincipal) auth.getPrincipal();
        User u = users.findById(p.getId()).orElseThrow(() -> ApiException.unauthorized("Account not found"));
        return issueTokens(u);
    }

    @Transactional
    public AuthResponse refresh(RefreshRequest req) {
        RefreshToken stored = refreshTokens.findByTokenHash(TokenUtil.sha256(req.refreshToken()))
                .orElseThrow(() -> ApiException.unauthorized("Invalid refresh token"));
        if (stored.isRevoked() || stored.getExpiresAt().isBefore(Instant.now())) {
            throw ApiException.unauthorized("Refresh token expired. Please sign in again.");
        }
        User u = stored.getUser();
        if (!u.isEnabled()) throw ApiException.forbidden("This account has been disabled");
        stored.setRevoked(true); // rotation: each refresh token is single-use
        refreshTokens.save(stored);
        return issueTokens(u);
    }

    @Transactional
    public MessageResponse logout(RefreshRequest req) {
        refreshTokens.findByTokenHash(TokenUtil.sha256(req.refreshToken())).ifPresent(t -> {
            t.setRevoked(true);
            refreshTokens.save(t);
        });
        return new MessageResponse("Signed out");
    }

    @Transactional
    public MessageResponse forgotPassword(ForgotPasswordRequest req) {
        // Same response whether or not the account exists, to avoid leaking registered emails.
        users.findByEmailIgnoreCase(req.email().trim()).ifPresent(u -> {
            String raw = TokenUtil.generate();
            PasswordResetToken t = new PasswordResetToken();
            t.setUser(u);
            t.setTokenHash(TokenUtil.sha256(raw));
            t.setExpiresAt(Instant.now().plus(Duration.ofMinutes(props.getPasswordResetMinutes())));
            resetTokens.save(t);
            String link = props.getFrontendUrl() + "/reset-password?token=" + raw;
            email.send(u.getEmail(), "Reset your ApplyFlow AI password",
                    "Hi " + u.getFullName() + ",\n\nUse this link to choose a new password (valid for "
                            + props.getPasswordResetMinutes() + " minutes):\n" + link
                            + "\n\nIf you didn't request this, you can ignore this email.");
        });
        return new MessageResponse("If an account exists for that email, a reset link has been sent.");
    }

    @Transactional
    public MessageResponse resetPassword(ResetPasswordRequest req) {
        PasswordResetToken t = resetTokens.findByTokenHash(TokenUtil.sha256(req.token()))
                .orElseThrow(() -> ApiException.badRequest("This reset link is invalid"));
        if (t.isUsed() || t.getExpiresAt().isBefore(Instant.now())) {
            throw ApiException.badRequest("This reset link has expired. Request a new one.");
        }
        User u = t.getUser();
        u.setPasswordHash(encoder.encode(req.newPassword()));
        users.save(u);
        t.setUsed(true);
        resetTokens.save(t);
        refreshTokens.revokeAllForUser(u); // sign out everywhere
        return new MessageResponse("Password updated. You can now sign in.");
    }

    private AuthResponse issueTokens(User u) {
        UserPrincipal p = new UserPrincipal(u);
        String access = jwt.generateAccessToken(p);
        String rawRefresh = TokenUtil.generate();
        RefreshToken rt = new RefreshToken();
        rt.setUser(u);
        rt.setTokenHash(TokenUtil.sha256(rawRefresh));
        rt.setExpiresAt(Instant.now().plus(Duration.ofDays(props.getJwt().getRefreshTokenDays())));
        refreshTokens.save(rt);
        return new AuthResponse(access, rawRefresh, "Bearer", jwt.accessTtlSeconds(), mapper.toDto(u));
    }
}
