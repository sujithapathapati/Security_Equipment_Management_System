package com.hpcl.sems.config;

import com.hpcl.sems.entity.DamageReport;
import com.hpcl.sems.entity.Department;
import com.hpcl.sems.entity.Equipment;
import com.hpcl.sems.entity.EquipmentAssignment;
import com.hpcl.sems.entity.EquipmentCategory;
import com.hpcl.sems.entity.MaintenanceRequestEntity;
import com.hpcl.sems.entity.Notification;
import com.hpcl.sems.entity.Role;
import com.hpcl.sems.entity.User;
import com.hpcl.sems.entity.Vendor;
import com.hpcl.sems.repository.DamageReportRepository;
import com.hpcl.sems.repository.DepartmentRepository;
import com.hpcl.sems.repository.EquipmentAssignmentRepository;
import com.hpcl.sems.repository.EquipmentCategoryRepository;
import com.hpcl.sems.repository.EquipmentRepository;
import com.hpcl.sems.repository.MaintenanceRequestRepository;
import com.hpcl.sems.repository.NotificationRepository;
import com.hpcl.sems.repository.RoleRepository;
import com.hpcl.sems.repository.UserRepository;
import com.hpcl.sems.repository.VendorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Set;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner seedData(
        RoleRepository roleRepository,
        DepartmentRepository departmentRepository,
        VendorRepository vendorRepository,
        EquipmentCategoryRepository categoryRepository,
        UserRepository userRepository,
        EquipmentRepository equipmentRepository,
        EquipmentAssignmentRepository assignmentRepository,
        MaintenanceRequestRepository maintenanceRepository,
        DamageReportRepository damageReportRepository,
        NotificationRepository notificationRepository,
        PasswordEncoder passwordEncoder
    ) {
        return args -> {
            Role admin = roleRepository.findByName("ADMIN").orElseGet(() -> roleRepository.save(Role.builder().name("ADMIN").description("Full system access").build()));
            Role officer = roleRepository.findByName("SECURITY_OFFICER").orElseGet(() -> roleRepository.save(Role.builder().name("SECURITY_OFFICER").description("Security officer access").build()));
            Role store = roleRepository.findByName("STORE_MANAGER").orElseGet(() -> roleRepository.save(Role.builder().name("STORE_MANAGER").description("Store and inventory access").build()));

            Department security = departmentRepository.findByName("Security").orElseGet(() -> departmentRepository.save(Department.builder().name("Security").description("Security Department").build()));
            Department mainGate = departmentRepository.findByName("Main Gate").orElseGet(() -> departmentRepository.save(Department.builder().name("Main Gate").description("Main Gate Operations").build()));
            Department stores = departmentRepository.findByName("Stores").orElseGet(() -> departmentRepository.save(Department.builder().name("Stores").description("Security Stores").build()));
            Department controlRoom = departmentRepository.findByName("Control Room").orElseGet(() -> departmentRepository.save(Department.builder().name("Control Room").description("Surveillance Control Room").build()));

            Vendor vizagSecure = vendorRepository.findByName("Vizag Secure Services").orElseGet(() -> vendorRepository.save(Vendor.builder().name("Vizag Secure Services").contactPerson("Service Desk").phone("+91-891-0000000").email("service@vizagsecure.local").build()));
            vendorRepository.findByName("Coastal Surveillance Tech").orElseGet(() -> vendorRepository.save(Vendor.builder().name("Coastal Surveillance Tech").contactPerson("Operations").phone("+91-891-0000001").email("ops@coastalsecure.local").build()));

            EquipmentCategory walkie = category(categoryRepository, "Walkie Talkies", 8);
            EquipmentCategory cctv = category(categoryRepository, "CCTV Cameras", 4);
            EquipmentCategory bodyCamera = category(categoryRepository, "Body Cameras", 5);
            EquipmentCategory metalDetector = category(categoryRepository, "Metal Detectors", 6);
            category(categoryRepository, "Handheld Scanners", 5);
            category(categoryRepository, "Access Cards", 100);
            EquipmentCategory helmets = category(categoryRepository, "Helmets", 20);
            category(categoryRepository, "Reflective Jackets", 30);
            category(categoryRepository, "Safety Shoes", 30);
            EquipmentCategory torches = category(categoryRepository, "Torches", 12);
            category(categoryRepository, "Emergency Alarms", 4);
            category(categoryRepository, "Barricades", 20);
            category(categoryRepository, "Visitor Pass Devices", 6);

            if (!userRepository.existsByEmail("admin@hpcl-sems.local")) {
                userRepository.save(User.builder()
                    .employeeId("ADM-0001")
                    .fullName("SEMS Administrator")
                    .email("admin@hpcl-sems.local")
                    .passwordHash(passwordEncoder.encode("Admin@123"))
                    .designation("Administrator")
                    .enabled(true)
                    .department(security)
                    .roles(Set.of(admin))
                    .build());
            }
            if (!userRepository.existsByEmail("officer@hpcl-sems.local")) {
                userRepository.save(User.builder()
                    .employeeId("SEC-0421")
                    .fullName("R. Prakash")
                    .email("officer@hpcl-sems.local")
                    .passwordHash(passwordEncoder.encode("Officer@123"))
                    .designation("Security Officer")
                    .enabled(true)
                    .department(mainGate)
                    .roles(Set.of(officer))
                    .build());
            }
            if (!userRepository.existsByEmail("store@hpcl-sems.local")) {
                userRepository.save(User.builder()
                    .employeeId("STR-0015")
                    .fullName("A. Rao")
                    .email("store@hpcl-sems.local")
                    .passwordHash(passwordEncoder.encode("Store@123"))
                    .designation("Store Manager")
                    .enabled(true)
                    .department(stores)
                    .roles(Set.of(store))
                    .build());
            }

            if (equipmentRepository.count() == 0) {
                Equipment radio = equipmentRepository.save(Equipment.builder()
                    .equipmentId("SEMS-WT-1001")
                    .name("Motorola Patrol Radio")
                    .category(walkie)
                    .brand("Motorola")
                    .serialNumber("MOT-VZG-22190")
                    .purchaseDate(LocalDate.of(2024, 3, 12))
                    .warrantyExpiry(LocalDate.of(2027, 3, 11))
                    .status("Assigned")
                    .location("North Gate")
                    .department(security)
                    .quantity(1)
                    .minStockLevel(8)
                    .imagePath("/images/walkie-talkie.svg")
                    .remarks("Issued for shift patrol")
                    .build());
                Equipment metal = equipmentRepository.save(Equipment.builder()
                    .equipmentId("SEMS-MD-3310")
                    .name("Handheld Metal Detector")
                    .category(metalDetector)
                    .brand("Garrett")
                    .serialNumber("GAR-MD-44082")
                    .purchaseDate(LocalDate.of(2022, 4, 21))
                    .warrantyExpiry(LocalDate.of(2026, 7, 30))
                    .status("Maintenance")
                    .location("Vendor Workshop")
                    .department(mainGate)
                    .quantity(1)
                    .minStockLevel(6)
                    .imagePath("/images/metal-detector.svg")
                    .remarks("Calibration in progress")
                    .build());
                Equipment torch = equipmentRepository.save(Equipment.builder()
                    .equipmentId("SEMS-TOR-6112")
                    .name("Rechargeable Patrol Torch")
                    .category(torches)
                    .brand("Eveready")
                    .serialNumber("EV-TOR-99411")
                    .purchaseDate(LocalDate.of(2023, 6, 10))
                    .warrantyExpiry(LocalDate.of(2026, 6, 25))
                    .status("Damaged")
                    .location("South Gate")
                    .department(security)
                    .quantity(1)
                    .minStockLevel(12)
                    .imagePath("/images/security-guard.svg")
                    .remarks("Lens cracked during duty")
                    .build());
                equipmentRepository.save(Equipment.builder()
                    .equipmentId("SEMS-CCTV-2044")
                    .name("PTZ Yard Camera")
                    .category(cctv)
                    .brand("Hikvision")
                    .serialNumber("HK-PTZ-99403")
                    .purchaseDate(LocalDate.of(2023, 11, 8))
                    .warrantyExpiry(LocalDate.of(2026, 11, 7))
                    .status("Available")
                    .location("Store Room A")
                    .department(controlRoom)
                    .quantity(6)
                    .minStockLevel(4)
                    .imagePath("/images/cctv-camera.svg")
                    .remarks("Spare camera stock")
                    .build());
                equipmentRepository.save(Equipment.builder()
                    .equipmentId("SEMS-BC-0877")
                    .name("Body Camera Pro")
                    .category(bodyCamera)
                    .brand("Axon")
                    .serialNumber("AX-BC-52019")
                    .purchaseDate(LocalDate.of(2024, 8, 18))
                    .warrantyExpiry(LocalDate.of(2027, 8, 17))
                    .status("Available")
                    .location("Store Room B")
                    .department(security)
                    .quantity(12)
                    .minStockLevel(5)
                    .imagePath("/images/body-camera.svg")
                    .remarks("Night patrol kit")
                    .build());
                equipmentRepository.save(Equipment.builder()
                    .equipmentId("SEMS-HLM-1450")
                    .name("Industrial Safety Helmet")
                    .category(helmets)
                    .brand("Karam")
                    .serialNumber("KRM-H-20411")
                    .purchaseDate(LocalDate.of(2025, 1, 3))
                    .warrantyExpiry(LocalDate.of(2028, 1, 2))
                    .status("Available")
                    .location("PPE Store")
                    .department(stores)
                    .quantity(42)
                    .minStockLevel(20)
                    .imagePath("/images/helmet.svg")
                    .remarks("Orange shell, security marking")
                    .build());

                assignmentRepository.save(EquipmentAssignment.builder()
                    .assignmentId("ASN-2026-001")
                    .employeeId("SEC-0421")
                    .employeeName("R. Prakash")
                    .equipment(radio)
                    .issueDate(LocalDate.of(2026, 6, 14))
                    .expectedReturnDate(LocalDate.of(2026, 6, 21))
                    .status("Issued")
                    .digitalSignature("R.Prakash")
                    .remarks("North Gate patrol shift")
                    .build());
                maintenanceRepository.save(MaintenanceRequestEntity.builder()
                    .requestId("MNT-2026-001")
                    .equipment(metal)
                    .issueDescription("Sensitivity calibration required")
                    .priority("High")
                    .raisedDate(LocalDate.of(2026, 6, 10))
                    .vendor(vizagSecure)
                    .cost(BigDecimal.valueOf(4500))
                    .status("Approved")
                    .remarks("Expected completion this week")
                    .build());
                damageReportRepository.save(DamageReport.builder()
                    .reportId("DMG-2026-001")
                    .equipment(torch)
                    .reportedBy("R. Prakash")
                    .damageDescription("Front lens cracked and charging cap loose")
                    .imagePath("/images/security-guard.svg")
                    .severity("Moderate")
                    .status("Open")
                    .reportedAt(LocalDateTime.now())
                    .build());
                notificationRepository.save(Notification.builder()
                    .title("Equipment due for return")
                    .message("Motorola Patrol Radio is due for return on 21 Jun 2026.")
                    .type("Due Return")
                    .read(false)
                    .build());
                notificationRepository.save(Notification.builder()
                    .title("Warranty expiry alert")
                    .message("Rechargeable Patrol Torch warranty expires on 25 Jun 2026.")
                    .type("Warranty")
                    .read(false)
                    .build());
            }
        };
    }

    private EquipmentCategory category(EquipmentCategoryRepository repository, String name, int minStock) {
        return repository.findByName(name)
            .orElseGet(() -> repository.save(EquipmentCategory.builder()
                .name(name)
                .description(name + " security equipment")
                .minStockLevel(minStock)
                .build()));
    }
}
