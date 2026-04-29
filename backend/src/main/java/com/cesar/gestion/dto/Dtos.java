package com.cesar.gestion.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

// ── Request DTOs ──────────────────────────────────────

@Data
class LoginRequest {
    @NotBlank @Email
    private String email;
    @NotBlank
    private String password;
}

@Data
class RegisterRequest {
    @NotBlank @Size(min = 2, max = 100)
    private String nombre;
    @NotBlank @Email
    private String email;
    @NotBlank @Size(min = 6)
    private String password;
}

@Data
class UsuarioUpdateRequest {
    @Size(min = 2, max = 100)
    private String nombre;
    private Boolean activo;
}

// ── Response DTOs ─────────────────────────────────────

@Data
class AuthResponse {
    private String token;
    private String tipo = "Bearer";
    private String email;
    private String rol;

    public AuthResponse(String token, String email, String rol) {
        this.token = token;
        this.email = email;
        this.rol = rol;
    }
}

@Data
class UsuarioResponse {
    private Long id;
    private String nombre;
    private String email;
    private String rol;
    private boolean activo;
    private String creadoEn;
}
