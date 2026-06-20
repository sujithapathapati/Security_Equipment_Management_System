package com.hpcl.sems.dto;

import java.util.Set;

public record AuthResponse(
    String token,
    String tokenType,
    String email,
    String fullName,
    Set<String> roles
) {
}
