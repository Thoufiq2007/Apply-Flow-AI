package com.applyflow.security;

import com.applyflow.config.AppProperties;
import com.applyflow.entity.Role;
import com.applyflow.entity.User;
import org.junit.jupiter.api.Test;
import java.util.Set;
import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {
    private JwtService service(String secret) {
        AppProperties p = new AppProperties();
        p.getJwt().setSecret(secret);
        return new JwtService(p);
    }

    private UserPrincipal principal() {
        User u = new User();
        u.setId(7L); u.setEmail("a@b.com"); u.setPasswordHash("x");
        u.setRoles(Set.of(new Role("ROLE_STUDENT")));
        return new UserPrincipal(u);
    }

    @Test
    void generatesAndValidatesToken() {
        JwtService s = service("0123456789012345678901234567890123456789");
        String token = s.generateAccessToken(principal());
        assertEquals("a@b.com", s.validateAndGetSubject(token).orElseThrow());
        assertTrue(s.rolesOf(token).contains("ROLE_STUDENT"));
    }

    @Test
    void rejectsTamperedToken() {
        JwtService s = service("0123456789012345678901234567890123456789");
        String token = s.generateAccessToken(principal());
        assertTrue(s.validateAndGetSubject(token + "x").isEmpty());
    }

    @Test
    void rejectsTokenSignedWithDifferentSecret() {
        String token = service("0123456789012345678901234567890123456789").generateAccessToken(principal());
        assertTrue(service("abcdefabcdefabcdefabcdefabcdefabcdefabcdef").validateAndGetSubject(token).isEmpty());
    }

    @Test
    void rejectsShortSecret() {
        assertThrows(IllegalStateException.class, () -> service("short"));
    }
}
