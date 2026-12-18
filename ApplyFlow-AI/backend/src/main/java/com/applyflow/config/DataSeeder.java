package com.applyflow.config;

import com.applyflow.entity.Role;
import com.applyflow.entity.User;
import com.applyflow.repository.RoleRepository;
import com.applyflow.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;

/** Ensures roles exist and (optionally) creates demo accounts with BCrypt-hashed passwords. */
@Component
public class DataSeeder implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);
    private final RoleRepository roles;
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final AppProperties props;

    public DataSeeder(RoleRepository roles, UserRepository users, PasswordEncoder encoder, AppProperties props) {
        this.roles = roles; this.users = users; this.encoder = encoder; this.props = props;
    }

    @Override
    @Transactional
    public void run(String... args) {
        for (String r : new String[]{"ROLE_STUDENT", "ROLE_RECRUITER", "ROLE_ADMIN"}) {
            if (roles.findByName(r).isEmpty()) roles.save(new Role(r));
        }
        if (!props.isSeedDemoUsers()) return;
        seed("Admin User", "admin@applyflow.ai", "Admin@1234", "ROLE_ADMIN");
        seed("Demo Student", "student@applyflow.ai", "Student@1234", "ROLE_STUDENT");
        seed("Demo Recruiter", "recruiter@applyflow.ai", "Recruiter@1234", "ROLE_RECRUITER");
    }

    private void seed(String name, String email, String password, String role) {
        if (users.existsByEmailIgnoreCase(email)) return;
        User u = new User();
        u.setFullName(name);
        u.setEmail(email);
        u.setPasswordHash(encoder.encode(password));
        u.setEmailVerified(true);
        u.setRoles(Set.of(roles.findByName(role).orElseThrow()));
        users.save(u);
        log.info("Seeded demo account {}", email);
    }
}
