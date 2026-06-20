package com.hpcl.sems.service;

import com.hpcl.sems.dto.AuthRequest;
import com.hpcl.sems.dto.AuthResponse;
import com.hpcl.sems.entity.User;
import com.hpcl.sems.exception.ResourceNotFoundException;
import com.hpcl.sems.repository.UserRepository;
import com.hpcl.sems.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepository userRepository;

    public AuthService(AuthenticationManager authenticationManager, JwtService jwtService, UserRepository userRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    public AuthResponse login(AuthRequest request) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.email(), request.password()));
        User user = userRepository.findByEmail(request.email())
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Set<String> roles = user.getRoles().stream().map(role -> role.getName()).collect(Collectors.toSet());
        UserDetails principal = org.springframework.security.core.userdetails.User.builder()
            .username(user.getEmail())
            .password(user.getPasswordHash())
            .authorities(roles.stream().map(role -> "ROLE_" + role).toList().toArray(String[]::new))
            .build();
        String token = jwtService.generateToken(principal, Map.of("roles", roles, "name", user.getFullName()));
        return new AuthResponse(token, "Bearer", user.getEmail(), user.getFullName(), roles);
    }
}
