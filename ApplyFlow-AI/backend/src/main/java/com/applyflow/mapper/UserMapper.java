package com.applyflow.mapper;

import com.applyflow.dto.AuthDtos.UserDto;
import com.applyflow.entity.Role;
import com.applyflow.entity.User;
import org.springframework.stereotype.Component;
import java.util.Comparator;

@Component
public class UserMapper {
    public UserDto toDto(User u) {
        return new UserDto(u.getId(), u.getFullName(), u.getEmail(),
                u.getRoles().stream().map(Role::getName).sorted(Comparator.naturalOrder()).toList(),
                u.isEmailVerified(), u.getCreatedAt());
    }
}
