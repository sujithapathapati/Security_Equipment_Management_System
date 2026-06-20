package com.hpcl.sems.controller;

import com.hpcl.sems.repository.DepartmentRepository;
import com.hpcl.sems.repository.EquipmentCategoryRepository;
import com.hpcl.sems.repository.VendorRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/lookups")
@PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER','STORE_MANAGER')")
public class LookupController {
    private final EquipmentCategoryRepository categoryRepository;
    private final DepartmentRepository departmentRepository;
    private final VendorRepository vendorRepository;

    public LookupController(EquipmentCategoryRepository categoryRepository, DepartmentRepository departmentRepository, VendorRepository vendorRepository) {
        this.categoryRepository = categoryRepository;
        this.departmentRepository = departmentRepository;
        this.vendorRepository = vendorRepository;
    }

    @GetMapping("/categories")
    public Object categories() {
        return categoryRepository.findAll();
    }

    @GetMapping("/departments")
    public Object departments() {
        return departmentRepository.findAll();
    }

    @GetMapping("/vendors")
    public Object vendors() {
        return vendorRepository.findAll();
    }
}
