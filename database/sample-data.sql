USE hpcl_sems;

INSERT INTO roles (id, name, description) VALUES
  (1, 'ADMIN', 'Full system access'),
  (2, 'SECURITY_OFFICER', 'Security officer access'),
  (3, 'STORE_MANAGER', 'Store and inventory access')
ON DUPLICATE KEY UPDATE description = VALUES(description);

INSERT INTO departments (id, name, description) VALUES
  (1, 'Security', 'Security Department'),
  (2, 'Main Gate', 'Main Gate Operations'),
  (3, 'Refinery Patrol', 'Patrol and response team'),
  (4, 'Control Room', 'Surveillance Control Room'),
  (5, 'Stores', 'Security Stores'),
  (6, 'Maintenance', 'Maintenance Coordination')
ON DUPLICATE KEY UPDATE description = VALUES(description);

INSERT INTO vendors (id, name, contact_person, phone, email) VALUES
  (1, 'Vizag Secure Services', 'Service Desk', '+91-891-0000000', 'service@vizagsecure.local'),
  (2, 'Coastal Surveillance Tech', 'Operations', '+91-891-0000001', 'ops@coastalsecure.local')
ON DUPLICATE KEY UPDATE phone = VALUES(phone), email = VALUES(email);

INSERT INTO equipment_categories (id, name, description, min_stock_level) VALUES
  (1, 'Walkie Talkies', 'Wireless communication devices', 8),
  (2, 'CCTV Cameras', 'Surveillance cameras', 4),
  (3, 'Body Cameras', 'Wearable recording devices', 5),
  (4, 'Metal Detectors', 'Screening devices', 6),
  (5, 'Handheld Scanners', 'Portable scanning devices', 5),
  (6, 'Access Cards', 'Employee and visitor access cards', 100),
  (7, 'Helmets', 'Security PPE helmets', 20),
  (8, 'Reflective Jackets', 'High-visibility jackets', 30),
  (9, 'Safety Shoes', 'Security PPE shoes', 30),
  (10, 'Torches', 'Patrol torches', 12),
  (11, 'Emergency Alarms', 'Emergency alarm devices', 4),
  (12, 'Barricades', 'Security barricades', 20),
  (13, 'Visitor Pass Devices', 'Visitor pass issue devices', 6)
ON DUPLICATE KEY UPDATE min_stock_level = VALUES(min_stock_level);

INSERT INTO equipment (
  id, equipment_code, name, category_id, brand, serial_number, purchase_date,
  warranty_expiry, status, location, department_id, quantity, min_stock_level,
  image_path, remarks
) VALUES
  (1, 'SEMS-WT-1001', 'Motorola Patrol Radio', 1, 'Motorola', 'MOT-VZG-22190', '2024-03-12', '2027-03-11', 'Assigned', 'North Gate', 1, 1, 8, '/images/walkie-talkie.svg', 'Issued for shift patrol'),
  (2, 'SEMS-CCTV-2044', 'PTZ Yard Camera', 2, 'Hikvision', 'HK-PTZ-99403', '2023-11-08', '2026-11-07', 'Available', 'Store Room A', 4, 6, 4, '/images/cctv-camera.svg', 'Spare camera stock'),
  (3, 'SEMS-BC-0877', 'Body Camera Pro', 3, 'Axon', 'AX-BC-52019', '2024-08-18', '2027-08-17', 'Available', 'Store Room B', 1, 12, 5, '/images/body-camera.svg', 'Night patrol kit'),
  (4, 'SEMS-MD-3310', 'Handheld Metal Detector', 4, 'Garrett', 'GAR-MD-44082', '2022-04-21', '2026-07-30', 'Maintenance', 'Vendor Workshop', 2, 1, 6, '/images/metal-detector.svg', 'Calibration in progress'),
  (5, 'SEMS-HLM-1450', 'Industrial Safety Helmet', 7, 'Karam', 'KRM-H-20411', '2025-01-03', '2028-01-02', 'Available', 'PPE Store', 5, 42, 20, '/images/helmet.svg', 'Orange shell, security marking'),
  (6, 'SEMS-TOR-6112', 'Rechargeable Patrol Torch', 10, 'Eveready', 'EV-TOR-99411', '2023-06-10', '2026-06-25', 'Damaged', 'South Gate', 3, 1, 12, '/images/security-guard.svg', 'Lens cracked during duty')
ON DUPLICATE KEY UPDATE status = VALUES(status), quantity = VALUES(quantity), remarks = VALUES(remarks);

INSERT INTO equipment_assignments (
  id, assignment_id, employee_id, employee_name, equipment_id, issue_date,
  expected_return_date, actual_return_date, status, digital_signature, remarks
) VALUES
  (1, 'ASN-2026-001', 'SEC-0421', 'R. Prakash', 1, '2026-06-14', '2026-06-21', NULL, 'Issued', 'R.Prakash', 'North Gate patrol shift'),
  (2, 'ASN-2026-002', 'SUP-0092', 'S. Meera', 3, '2026-06-12', '2026-06-18', NULL, 'Due Soon', 'S.Meera', 'Supervisor inspection'),
  (3, 'ASN-2026-003', 'SEC-0395', 'K. Naidu', 5, '2026-06-02', '2026-06-09', '2026-06-09', 'Returned', 'K.Naidu', 'Returned in good condition')
ON DUPLICATE KEY UPDATE status = VALUES(status), actual_return_date = VALUES(actual_return_date);

INSERT INTO maintenance_requests (
  id, request_id, equipment_id, issue_description, priority, raised_date,
  completion_date, vendor_id, cost, status, remarks
) VALUES
  (1, 'MNT-2026-001', 4, 'Sensitivity calibration required', 'High', '2026-06-10', NULL, 1, 4500.00, 'Approved', 'Expected completion this week'),
  (2, 'MNT-2026-002', 2, 'Firmware upgrade and lens cleaning', 'Medium', '2026-06-04', '2026-06-08', 2, 7200.00, 'Completed', 'Camera tested after service')
ON DUPLICATE KEY UPDATE status = VALUES(status), cost = VALUES(cost);

INSERT INTO damage_reports (
  id, report_id, equipment_id, reported_by, damage_description, image_path,
  severity, status, resolution_notes, reported_at
) VALUES
  (1, 'DMG-2026-001', 6, 'R. Prakash', 'Front lens cracked and charging cap loose', '/images/security-guard.svg', 'Moderate', 'Open', NULL, '2026-06-17 10:22:00'),
  (2, 'DMG-2026-002', 1, 'S. Meera', 'Belt clip missing', '/images/walkie-talkie.svg', 'Minor', 'Resolved', 'Clip replaced from spare set', '2026-06-16 16:40:00')
ON DUPLICATE KEY UPDATE status = VALUES(status), resolution_notes = VALUES(resolution_notes);

INSERT INTO notifications (id, title, message, type, read_flag, user_id) VALUES
  (1, 'Equipment due for return', 'Body Camera Pro is due on 18 Jun 2026.', 'Due Return', FALSE, NULL),
  (2, 'Warranty expiry alert', 'Rechargeable Patrol Torch warranty expires on 25 Jun 2026.', 'Warranty', FALSE, NULL),
  (3, 'Low stock alert', 'Metal Detectors stock is below minimum threshold.', 'Stock', TRUE, NULL)
ON DUPLICATE KEY UPDATE read_flag = VALUES(read_flag);

INSERT INTO audit_logs (id, user_name, action, entity_name, entity_id, old_value, new_value, ip_address, timestamp) VALUES
  (1, 'SEMS Administrator', 'Created equipment', 'Equipment', 'SEMS-BC-0877', NULL, 'Body Camera Pro', '10.24.8.41', '2026-06-17 09:12:00'),
  (2, 'A. Rao', 'Updated stock', 'Equipment', 'SEMS-HLM-1450', '38', '42', '10.24.8.55', '2026-06-17 10:04:00'),
  (3, 'R. Prakash', 'Reported damage', 'DamageReport', 'DMG-2026-001', 'Available', 'Damaged', '10.24.8.76', '2026-06-17 10:22:00')
ON DUPLICATE KEY UPDATE action = VALUES(action);
