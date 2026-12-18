package com.applyflow.dto;

import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.List;

public final class AuthDtos {
    private AuthDtos() {}

    public record RegisterRequest(
            @NotBlank @Size(max = 120) String fullName,
            @NotBlank @Email @Size(max = 190) String email,
            @NotBlank @Size(min = 8, max = 72)
            @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).+$", message = "must contain a letter and a number") String password,
            @Pattern(regexp = "STUDENT|RECRUITER", message = "must be STUDENT or RECRUITER") String role) {}

    public record LoginRequest(@NotBlank @Email String email, @NotBlank String password) {}

    public record RefreshRequest(@NotBlank String refreshToken) {}

    public record ForgotPasswordRequest(@NotBlank @Email String email) {}

    public record ResetPasswordRequest(
            @NotBlank String token,
            @NotBlank @Size(min = 8, max = 72)
            @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).+$", message = "must contain a letter and a number") String newPassword) {}

    public record UserDto(Long id, String fullName, String email, List<String> roles,
                          boolean emailVerified, Instant createdAt) {}

    public record AuthResponse(String accessToken, String refreshToken, String tokenType,
                               long expiresInSeconds, UserDto user) {}

    public record MessageResponse(String message) {}
}
