export const roles = {
  ADMIN: 'Admin',
  SECURITY_OFFICER: 'Security Officer',
  STORE_MANAGER: 'Store Manager'
};

export const departments = [
  'Security',
  'Main Gate',
  'Refinery Patrol',
  'Control Room',
  'Stores',
  'Maintenance'
];

export const categories = [
  'Walkie Talkies',
  'CCTV Cameras',
  'Body Cameras',
  'Metal Detectors',
  'Handheld Scanners',
  'Access Cards',
  'Helmets',
  'Reflective Jackets',
  'Safety Shoes',
  'Torches',
  'Emergency Alarms',
  'Barricades',
  'Visitor Pass Devices'
];

export const statusOptions = ['Available', 'Assigned', 'Maintenance', 'Damaged', 'Lost', 'Retired'];

export const equipmentSeed = [
  {
    id: 1,
    equipmentId: 'SEMS-WT-1001',
    name: 'Motorola Patrol Radio',
    category: 'Walkie Talkies',
    brand: 'Motorola',
    serialNumber: 'MOT-VZG-22190',
    purchaseDate: '2024-03-12',
    warrantyExpiry: '2027-03-11',
    status: 'Assigned',
    location: 'North Gate',
    department: 'Security',
    quantity: 1,
    image: '/images/walkie-talkie.svg',
    remarks: 'Issued for shift patrol',
    minStockLevel: 8
  },
  {
    id: 2,
    equipmentId: 'SEMS-CCTV-2044',
    name: 'PTZ Yard Camera',
    category: 'CCTV Cameras',
    brand: 'Hikvision',
    serialNumber: 'HK-PTZ-99403',
    purchaseDate: '2023-11-08',
    warrantyExpiry: '2026-11-07',
    status: 'Available',
    location: 'Store Room A',
    department: 'Control Room',
    quantity: 6,
    image: '/images/cctv-camera.svg',
    remarks: 'Spare camera stock',
    minStockLevel: 4
  },
  {
    id: 3,
    equipmentId: 'SEMS-BC-0877',
    name: 'Body Camera Pro',
    category: 'Body Cameras',
    brand: 'Axon',
    serialNumber: 'AX-BC-52019',
    purchaseDate: '2024-08-18',
    warrantyExpiry: '2027-08-17',
    status: 'Available',
    location: 'Store Room B',
    department: 'Security',
    quantity: 12,
    image: '/images/body-camera.svg',
    remarks: 'Night patrol kit',
    minStockLevel: 5
  },
  {
    id: 4,
    equipmentId: 'SEMS-MD-3310',
    name: 'Handheld Metal Detector',
    category: 'Metal Detectors',
    brand: 'Garrett',
    serialNumber: 'GAR-MD-44082',
    purchaseDate: '2022-04-21',
    warrantyExpiry: '2026-07-30',
    status: 'Maintenance',
    location: 'Vendor Workshop',
    department: 'Main Gate',
    quantity: 1,
    image: '/images/metal-detector.svg',
    remarks: 'Calibration in progress',
    minStockLevel: 6
  },
  {
    id: 5,
    equipmentId: 'SEMS-HLM-1450',
    name: 'Industrial Safety Helmet',
    category: 'Helmets',
    brand: 'Karam',
    serialNumber: 'KRM-H-20411',
    purchaseDate: '2025-01-03',
    warrantyExpiry: '2028-01-02',
    status: 'Available',
    location: 'PPE Store',
    department: 'Stores',
    quantity: 42,
    image: '/images/helmet.svg',
    remarks: 'Orange shell, security marking',
    minStockLevel: 20
  },
  {
    id: 6,
    equipmentId: 'SEMS-TOR-6112',
    name: 'Rechargeable Patrol Torch',
    category: 'Torches',
    brand: 'Eveready',
    serialNumber: 'EV-TOR-99411',
    purchaseDate: '2023-06-10',
    warrantyExpiry: '2026-06-25',
    status: 'Damaged',
    location: 'South Gate',
    department: 'Refinery Patrol',
    quantity: 1,
    image: '/images/security-guard.svg',
    remarks: 'Lens cracked during duty',
    minStockLevel: 12
  }
];

export const assignmentsSeed = [
  {
    id: 1,
    assignmentId: 'ASN-2026-001',
    employeeId: 'SEC-0421',
    employeeName: 'R. Prakash',
    equipmentId: 'SEMS-WT-1001',
    equipmentName: 'Motorola Patrol Radio',
    issueDate: '2026-06-14',
    expectedReturnDate: '2026-06-21',
    actualReturnDate: '',
    status: 'Issued',
    digitalSignature: 'R.Prakash',
    remarks: 'North Gate patrol shift'
  },
  {
    id: 2,
    assignmentId: 'ASN-2026-002',
    employeeId: 'SUP-0092',
    employeeName: 'S. Meera',
    equipmentId: 'SEMS-BC-0877',
    equipmentName: 'Body Camera Pro',
    issueDate: '2026-06-12',
    expectedReturnDate: '2026-06-18',
    actualReturnDate: '',
    status: 'Due Soon',
    digitalSignature: 'S.Meera',
    remarks: 'Supervisor inspection'
  },
  {
    id: 3,
    assignmentId: 'ASN-2026-003',
    employeeId: 'SEC-0395',
    employeeName: 'K. Naidu',
    equipmentId: 'SEMS-HLM-1450',
    equipmentName: 'Industrial Safety Helmet',
    issueDate: '2026-06-02',
    expectedReturnDate: '2026-06-09',
    actualReturnDate: '2026-06-09',
    status: 'Returned',
    digitalSignature: 'K.Naidu',
    remarks: 'Returned in good condition'
  }
];

export const maintenanceSeed = [
  {
    id: 1,
    requestId: 'MNT-2026-001',
    equipmentId: 'SEMS-MD-3310',
    issueDescription: 'Sensitivity calibration required',
    priority: 'High',
    raisedDate: '2026-06-10',
    completionDate: '',
    vendorName: 'Vizag Secure Services',
    cost: 4500,
    status: 'Approved',
    remarks: 'Expected completion this week'
  },
  {
    id: 2,
    requestId: 'MNT-2026-002',
    equipmentId: 'SEMS-CCTV-2044',
    issueDescription: 'Firmware upgrade and lens cleaning',
    priority: 'Medium',
    raisedDate: '2026-06-04',
    completionDate: '2026-06-08',
    vendorName: 'Coastal Surveillance Tech',
    cost: 7200,
    status: 'Completed',
    remarks: 'Camera tested after service'
  }
];

export const damageSeed = [
  {
    id: 1,
    reportId: 'DMG-2026-001',
    equipmentId: 'SEMS-TOR-6112',
    reportedBy: 'R. Prakash',
    damageDescription: 'Front lens cracked and charging cap loose',
    severity: 'Moderate',
    status: 'Open',
    resolutionNotes: '',
    image: '/images/security-guard.svg'
  },
  {
    id: 2,
    reportId: 'DMG-2026-002',
    equipmentId: 'SEMS-WT-1001',
    reportedBy: 'S. Meera',
    damageDescription: 'Belt clip missing',
    severity: 'Minor',
    status: 'Resolved',
    resolutionNotes: 'Clip replaced from spare set',
    image: '/images/walkie-talkie.svg'
  }
];

export const usersSeed = [
  {
    id: 1,
    employeeId: 'ADM-0001',
    fullName: 'SEMS Administrator',
    email: 'admin@hpcl-sems.local',
    role: 'ADMIN',
    department: 'Security',
    status: 'Active'
  },
  {
    id: 2,
    employeeId: 'SEC-0421',
    fullName: 'R. Prakash',
    email: 'officer@hpcl-sems.local',
    role: 'SECURITY_OFFICER',
    department: 'Main Gate',
    status: 'Active'
  },
  {
    id: 3,
    employeeId: 'STR-0015',
    fullName: 'A. Rao',
    email: 'store@hpcl-sems.local',
    role: 'STORE_MANAGER',
    department: 'Stores',
    status: 'Active'
  }
];

export const notificationsSeed = [
  {
    id: 1,
    title: 'Equipment due for return',
    message: 'Body Camera Pro is due on 18 Jun 2026.',
    type: 'Due Return',
    read: false,
    createdAt: '2026-06-17 09:30'
  },
  {
    id: 2,
    title: 'Warranty expiry alert',
    message: 'Rechargeable Patrol Torch warranty expires on 25 Jun 2026.',
    type: 'Warranty',
    read: false,
    createdAt: '2026-06-17 08:10'
  },
  {
    id: 3,
    title: 'Low stock alert',
    message: 'Metal Detectors stock is below minimum threshold.',
    type: 'Stock',
    read: true,
    createdAt: '2026-06-16 18:45'
  }
];

export const auditSeed = [
  {
    id: 1,
    user: 'SEMS Administrator',
    action: 'Created equipment',
    timestamp: '2026-06-17 09:12',
    oldValue: '-',
    newValue: 'SEMS-BC-0877',
    ipAddress: '10.24.8.41'
  },
  {
    id: 2,
    user: 'A. Rao',
    action: 'Updated stock',
    timestamp: '2026-06-17 10:04',
    oldValue: '38',
    newValue: '42',
    ipAddress: '10.24.8.55'
  },
  {
    id: 3,
    user: 'R. Prakash',
    action: 'Reported damage',
    timestamp: '2026-06-17 10:22',
    oldValue: 'Available',
    newValue: 'Damaged',
    ipAddress: '10.24.8.76'
  }
];

export const inventoryTrend = [
  { month: 'Jan', available: 82, assigned: 34, maintenance: 9 },
  { month: 'Feb', available: 89, assigned: 36, maintenance: 8 },
  { month: 'Mar', available: 95, assigned: 42, maintenance: 7 },
  { month: 'Apr', available: 91, assigned: 47, maintenance: 11 },
  { month: 'May', available: 101, assigned: 45, maintenance: 10 },
  { month: 'Jun', available: 108, assigned: 51, maintenance: 12 }
];

export const maintenanceBars = [
  { name: 'Low', count: 8 },
  { name: 'Medium', count: 15 },
  { name: 'High', count: 9 },
  { name: 'Critical', count: 3 }
];

export const activityFeed = [
  { id: 1, title: 'Walkie Talkie assigned', detail: 'Issued to R. Prakash for North Gate patrol', time: '12 min ago' },
  { id: 2, title: 'Maintenance approved', detail: 'Metal Detector calibration approved', time: '42 min ago' },
  { id: 3, title: 'Damage report filed', detail: 'Torch lens damage reported from South Gate', time: '1 hr ago' },
  { id: 4, title: 'Inventory stock updated', detail: '42 helmets available in PPE Store', time: '2 hrs ago' }
];
