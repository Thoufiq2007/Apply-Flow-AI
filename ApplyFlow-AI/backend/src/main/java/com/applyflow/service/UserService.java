package com.applyflow.service;

import com.applyflow.dto.AuthDtos.UserDto;
import com.applyflow.exception.ApiException;
import com.applyflow.mapper.UserMapper;
import com.applyflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {
    private final UserRepository users;
    private final UserMapper mapper;

    public UserService(UserRepository users, UserMapper mapper) { this.users = users; this.mapper = mapper; }

    @Transactional(readOnly = true)
    public UserDto getById(Long id) {
        return users.findById(id).map(mapper::toDto).orElseThrow(() -> ApiException.notFound("User not found"));
    }
}
