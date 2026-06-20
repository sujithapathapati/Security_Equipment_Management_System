CREATE DATABASE IF NOT EXISTS hpcl_sems
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE hpcl_sems;

CREATE TABLE IF NOT EXISTS roles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL UNIQUE,
  description VARCHAR(160)
);

CREATE TABLE IF NOT EXISTS departments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(160)
);

CREATE TABLE IF NOT EXISTS vendors (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(140) NOT NULL UNIQUE,
  contact_person VARCHAR(120),
  phone VARCHAR(80),
  email VARCHAR(120)
);

CREATE TABLE IF NOT EXISTS equipment_categories (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL UNIQUE,
  description VARCHAR(220),
  min_stock_level INT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  employee_id VARCHAR(50) NOT NULL UNIQUE,
  full_name VARCHAR(140) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(25),
  designation VARCHAR(100),
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  department_id BIGINT,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_department FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE IF NOT EXISTS user_roles (
  user_id BIGINT NOT NULL,
  role_id BIGINT NOT NULL,
  PRIMARY KEY (user_id, role_id),
  CONSTRAINT fk_user_roles_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_user_roles_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS equipment (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  equipment_code VARCHAR(60) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  category_id BIGINT NOT NULL,
  brand VARCHAR(120),
  serial_number VARCHAR(120) UNIQUE,
  purchase_date DATE,
  warranty_expiry DATE,
  status VARCHAR(40) NOT NULL,
  location VARCHAR(140),
  department_id BIGINT,
  quantity INT NOT NULL DEFAULT 0,
  min_stock_level INT,
  image_path VARCHAR(255),
  remarks VARCHAR(500),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_equipment_status (status),
  KEY idx_equipment_category (category_id),
  KEY idx_equipment_department (department_id),
  CONSTRAINT fk_equipment_category FOREIGN KEY (category_id) REFERENCES equipment_categories(id),
  CONSTRAINT fk_equipment_department FOREIGN KEY (department_id) REFERENCES departments(id),
  CONSTRAINT chk_equipment_status CHECK (status IN ('Available','Assigned','Maintenance','Damaged','Lost','Retired'))
);

CREATE TABLE IF NOT EXISTS equipment_assignments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  assignment_id VARCHAR(60) NOT NULL UNIQUE,
  employee_id VARCHAR(50) NOT NULL,
  employee_name VARCHAR(140) NOT NULL,
  equipment_id BIGINT NOT NULL,
  issue_date DATE,
  expected_return_date DATE,
  actual_return_date DATE,
  status VARCHAR(40) NOT NULL,
  digital_signature VARCHAR(240),
  remarks VARCHAR(500),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_assignment_employee (employee_id),
  KEY idx_assignment_status (status),
  KEY idx_assignment_equipment (equipment_id),
  CONSTRAINT fk_assignments_equipment FOREIGN KEY (equipment_id) REFERENCES equipment(id),
  CONSTRAINT chk_assignment_status CHECK (status IN ('Issued','Returned','Due Soon','Overdue','Cancelled'))
);

CREATE TABLE IF NOT EXISTS maintenance_requests (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  request_id VARCHAR(60) NOT NULL UNIQUE,
  equipment_id BIGINT NOT NULL,
  issue_description VARCHAR(1000) NOT NULL,
  priority VARCHAR(30) NOT NULL,
  raised_date DATE,
  completion_date DATE,
  vendor_id BIGINT,
  cost DECIMAL(12,2),
  status VARCHAR(40) NOT NULL,
  remarks VARCHAR(500),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_maintenance_status (status),
  KEY idx_maintenance_priority (priority),
  KEY idx_maintenance_equipment (equipment_id),
  CONSTRAINT fk_maintenance_equipment FOREIGN KEY (equipment_id) REFERENCES equipment(id),
  CONSTRAINT fk_maintenance_vendor FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  CONSTRAINT chk_maintenance_priority CHECK (priority IN ('Low','Medium','High','Critical')),
  CONSTRAINT chk_maintenance_status CHECK (status IN ('Pending','Approved','Rejected','Completed'))
);

CREATE TABLE IF NOT EXISTS damage_reports (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  report_id VARCHAR(60) NOT NULL UNIQUE,
  equipment_id BIGINT NOT NULL,
  reported_by VARCHAR(140) NOT NULL,
  damage_description VARCHAR(1000) NOT NULL,
  image_path VARCHAR(255),
  severity VARCHAR(30) NOT NULL,
  status VARCHAR(40) NOT NULL,
  resolution_notes VARCHAR(600),
  reported_at DATETIME,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_damage_status (status),
  KEY idx_damage_severity (severity),
  KEY idx_damage_equipment (equipment_id),
  CONSTRAINT fk_damage_equipment FOREIGN KEY (equipment_id) REFERENCES equipment(id),
  CONSTRAINT chk_damage_severity CHECK (severity IN ('Minor','Moderate','Severe')),
  CONSTRAINT chk_damage_status CHECK (status IN ('Open','Resolved','Rejected'))
);

CREATE TABLE IF NOT EXISTS notifications (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(140) NOT NULL,
  message VARCHAR(500) NOT NULL,
  type VARCHAR(40) NOT NULL,
  read_flag BOOLEAN NOT NULL DEFAULT FALSE,
  user_id BIGINT,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_notification_user_read (user_id, read_flag),
  KEY idx_notification_type (type),
  CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_name VARCHAR(140) NOT NULL,
  action VARCHAR(120) NOT NULL,
  entity_name VARCHAR(80),
  entity_id VARCHAR(80),
  old_value LONGTEXT,
  new_value LONGTEXT,
  ip_address VARCHAR(80),
  timestamp DATETIME NOT NULL,
  KEY idx_audit_user (user_name),
  KEY idx_audit_timestamp (timestamp),
  KEY idx_audit_action (action)
);

CREATE TABLE IF NOT EXISTS report_history (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  report_type VARCHAR(80) NOT NULL,
  format VARCHAR(20) NOT NULL,
  generated_by VARCHAR(140) NOT NULL,
  generated_at DATETIME NOT NULL,
  file_name VARCHAR(220),
  KEY idx_report_generated_at (generated_at)
);
