package com.hpcl.sems.controller;

import com.hpcl.sems.dto.ApiMessage;
import com.hpcl.sems.dto.AuthRequest;
import com.hpcl.sems.dto.AuthResponse;
import com.hpcl.sems.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody AuthRequest request) {
        return authService.login(request);
    }

    @PostMapping("/password-reset/request")
    public ResponseEntity<ApiMessage> requestPasswordReset() {
        return ResponseEntity.accepted().body(new ApiMessage("Password reset request recorded"));
    }
}
