package com.hpcl.sems.service;

import com.hpcl.sems.dto.UserRequest;
import com.hpcl.sems.entity.Role;
import com.hpcl.sems.entity.User;
import com.hpcl.sems.exception.BadRequestException;
import com.hpcl.sems.exception.ResourceNotFoundException;
import com.hpcl.sems.repository.DepartmentRepository;
import com.hpcl.sems.repository.RoleRepository;
import com.hpcl.sems.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuditLogService auditLogService;

    public UserService(
        UserRepository userRepository,
        RoleRepository roleRepository,
        DepartmentRepository departmentRepository,
        PasswordEncoder passwordEncoder,
        AuditLogService auditLogService
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.departmentRepository = departmentRepository;
        this.passwordEncoder = passwordEncoder;
        this.auditLogService = auditLogService;
    }

    public List<User> list() {
        return userRepository.findAll();
    }

    @Transactional
    public User create(UserRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new BadRequestException("Email is already registered");
        }
        User user = new User();
        apply(user, request);
        user.setPasswordHash(passwordEncoder.encode(request.password() == null ? "Change@123" : request.password()));
        user.setEnabled(true);
        User saved = userRepository.save(user);
        auditLogService.record("Created user", "User", saved.getEmail(), null, saved.getFullName());
        return saved;
    }

    @Transactional
    public User update(Long id, UserRequest request) {
        User user = userRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        apply(user, request);
        if (request.password() != null && !request.password().isBlank()) {
            user.setPasswordHash(passwordEncoder.encode(request.password()));
        }
        User saved = userRepository.save(user);
        auditLogService.record("Updated user", "User", saved.getEmail(), null, saved.getFullName());
        return saved;
    }

    @Transactional
    public void disable(Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setEnabled(false);
        userRepository.save(user);
        auditLogService.record("Disabled user", "User", user.getEmail(), "enabled", "disabled");
    }

    private void apply(User user, UserRequest request) {
        user.setEmployeeId(request.employeeId());
        user.setFullName(request.fullName());
        user.setEmail(request.email());
        user.setPhone(request.phone());
        user.setDesignation(request.designation());
        user.setDepartment(request.departmentId() == null ? null : departmentRepository.findById(request.departmentId())
            .orElseThrow(() -> new ResourceNotFoundException("Department not found")));
        var roles = new HashSet<Role>();
        for (String roleName : request.roles()) {
            roles.add(roleRepository.findByName(roleName).orElseThrow(() -> new ResourceNotFoundException("Role not found: " + roleName)));
        }
        user.setRoles(roles);
    }
}
