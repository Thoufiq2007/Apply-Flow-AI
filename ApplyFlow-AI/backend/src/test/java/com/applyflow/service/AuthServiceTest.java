package com.applyflow.service;

import com.applyflow.config.AppProperties;
import com.applyflow.dto.AuthDtos.*;
import com.applyflow.entity.RefreshToken;
import com.applyflow.entity.Role;
import com.applyflow.entity.User;
import com.applyflow.exception.ApiException;
import com.applyflow.mapper.UserMapper;
import com.applyflow.notification.EmailService;
import com.applyflow.repository.*;
import com.applyflow.security.JwtService;
import com.applyflow.util.TokenUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.Instant;
import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class AuthServiceTest {
    @Mock UserRepository users;
    @Mock RoleRepository roles;
    @Mock RefreshTokenRepository refreshTokens;
    @Mock PasswordResetTokenRepository resetTokens;
    @Mock AuthenticationManager authManager;
    @Mock EmailService email;

    PasswordEncoder encoder = new BCryptPasswordEncoder(4);
    AuthService service;

    @BeforeEach
    void setUp() {
        AppProperties props = new AppProperties();
        props.getJwt().setSecret("0123456789012345678901234567890123456789");
        service = new AuthService(users, roles, refreshTokens, resetTokens, encoder, authManager,
                new JwtService(props), new UserMapper(), email, props);
        when(users.save(any(User.class))).thenAnswer(i -> {
            User u = i.getArgument(0);
            if (u.getId() == null) u.setId(1L);
            return u;
        });
        when(refreshTokens.save(any(RefreshToken.class))).thenAnswer(i -> i.getArgument(0));
    }

    @Test
    void registerHashesPasswordAndReturnsTokens() {
        when(users.existsByEmailIgnoreCase("new@x.com")).thenReturn(false);
        when(roles.findByName("ROLE_STUDENT")).thenReturn(Optional.of(new Role("ROLE_STUDENT")));

        AuthResponse res = service.register(new RegisterRequest("New User", "New@X.com", "Password1", "STUDENT"));

        assertNotNull(res.accessToken());
        assertNotNull(res.refreshToken());
        assertEquals("new@x.com", res.user().email());
        assertTrue(res.user().roles().contains("ROLE_STUDENT"));
        verify(users).save(argThat(u -> !u.getPasswordHash().equals("Password1")
                && encoder.matches("Password1", u.getPasswordHash())));
    }

    @Test
    void registerRejectsDuplicateEmail() {
        when(users.existsByEmailIgnoreCase("dup@x.com")).thenReturn(true);
        ApiException ex = assertThrows(ApiException.class,
                () -> service.register(new RegisterRequest("Dup", "dup@x.com", "Password1", "STUDENT")));
        assertEquals(409, ex.getStatus().value());
    }

    @Test
    void refreshRotatesToken() {
        User u = new User();
        u.setId(5L); u.setEmail("r@x.com"); u.setPasswordHash("h"); u.setRoles(Set.of(new Role("ROLE_STUDENT")));
        RefreshToken stored = new RefreshToken();
        stored.setUser(u);
        stored.setExpiresAt(Instant.now().plusSeconds(600));
        when(refreshTokens.findByTokenHash(TokenUtil.sha256("raw"))).thenReturn(Optional.of(stored));

        AuthResponse res = service.refresh(new RefreshRequest("raw"));

        assertTrue(stored.isRevoked());
        assertNotEquals("raw", res.refreshToken());
    }

    @Test
    void refreshRejectsRevokedToken() {
        RefreshToken stored = new RefreshToken();
        stored.setUser(new User());
        stored.setRevoked(true);
        stored.setExpiresAt(Instant.now().plusSeconds(600));
        when(refreshTokens.findByTokenHash(any())).thenReturn(Optional.of(stored));
        assertThrows(ApiException.class, () -> service.refresh(new RefreshRequest("raw")));
    }

    @Test
    void forgotPasswordDoesNotRevealUnknownEmail() {
        when(users.findByEmailIgnoreCase("ghost@x.com")).thenReturn(Optional.empty());
        MessageResponse r = service.forgotPassword(new ForgotPasswordRequest("ghost@x.com"));
        assertNotNull(r.message());
        verifyNoInteractions(email);
    }
}
