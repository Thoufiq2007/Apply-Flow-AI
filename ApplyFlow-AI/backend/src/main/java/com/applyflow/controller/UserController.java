package com.applyflow.controller;

import com.applyflow.dto.AuthDtos.UserDto;
import com.applyflow.security.UserPrincipal;
import com.applyflow.service.UserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@Tag(name = "Users")
public class UserController {
    private final UserService users;
    public UserController(UserService users) { this.users = users; }

    @GetMapping("/me")
    public UserDto me(@AuthenticationPrincipal UserPrincipal principal) {
        return users.getById(principal.getId());
    }
}
