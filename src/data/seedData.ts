import { InspectionPlan, SubgroupMeasurement, NcrRecord, CopqRecord, LotCertificate, User } from '../types/spc';

export const INITIAL_USERS: User[] = [
  { id: 'usr-1', name: 'Alice Chen', email: 'admin@example.com', role: 'ADMIN', department: 'Quality Leadership' },
  { id: 'usr-2', name: 'Bob Smith', email: 'inspector@example.com', role: 'QC_INSPECTOR', department: 'Shop-Floor Inspection' },
  { id: 'usr-3', name: 'Dr. Carol Vance', email: 'engineer@example.com', role: 'QUALITY_ENGINEER', department: 'Process Engineering & SPC' },
  { id: 'usr-4', name: 'David Miller', email: 'finance@example.com', role: 'FINANCE', department: 'Cost Accounting & COPQ' },
];

export const INITIAL_PLANS: InspectionPlan[] = [
  {
    id: 'plan-1',
    sku: 'SKU-TURB-109',
    partName: 'Aerospace Turbine Blade - Stage 1',
    version: 'v2.1',
    operation: '5-Axis CNC Machining',
    active: true,
    createdAt: '2026-01-15',
    characteristics: [
      { id: 'char-1', name: 'Airfoil Chord Length', type: 'VARIABLE', nominal: 45.00, lsl: 44.85, usl: 45.15, unit: 'mm', subgroupSize: 5 },
      { id: 'char-2', name: 'Trailing Edge Thickness', type: 'VARIABLE', nominal: 1.20, lsl: 1.12, usl: 1.28, unit: 'mm', subgroupSize: 5 }
    ]
  },
  {
    id: 'plan-2',
    sku: 'SKU-BRAKE-402',
    partName: 'Ventilated Automotive Brake Rotor',
    version: 'v1.4',
    operation: 'Lathe Turning & Milling',
    active: true,
    createdAt: '2026-02-01',
    characteristics: [
      { id: 'char-3', name: 'Rotor Face Thickness', type: 'VARIABLE', nominal: 28.00, lsl: 27.70, usl: 28.30, unit: 'mm', subgroupSize: 5 },
      { id: 'char-4', name: 'Hub Bore Diameter', type: 'VARIABLE', nominal: 65.00, lsl: 64.92, usl: 65.08, unit: 'mm', subgroupSize: 5 }
    ]
  },
  {
    id: 'plan-3',
    sku: 'SKU-MED-881',
    partName: 'Medical Catheter Extrusion Tubing',
    version: 'v3.0',
    operation: 'Precision Extrusion',
    active: true,
    createdAt: '2026-02-10',
    characteristics: [
      { id: 'char-5', name: 'Outer Diameter (OD)', type: 'VARIABLE', nominal: 3.30, lsl: 3.22, usl: 3.38, unit: 'mm', subgroupSize: 5 }
    ]
  },
  {
    id: 'plan-4',
    sku: 'SKU-BATT-905',
    partName: 'Lithium Battery Pouch Cell Anode',
    version: 'v1.0',
    operation: 'Coating & Calendering',
    active: true,
    createdAt: '2026-02-15',
    characteristics: [
      { id: 'char-6', name: 'Electrode Coating Thickness', type: 'VARIABLE', nominal: 120.0, lsl: 116.0, usl: 124.0, unit: 'µm', subgroupSize: 5 }
    ]
  },
  {
    id: 'plan-5',
    sku: 'SKU-GEAR-330',
    partName: 'Precision Transmission Helical Gear',
    version: 'v2.2',
    operation: 'Hobbing & Heat Treat',
    active: true,
    createdAt: '2026-02-20',
    characteristics: [
      { id: 'char-7', name: 'Pitch Diameter', type: 'VARIABLE', nominal: 85.50, lsl: 85.35, usl: 85.65, unit: 'mm', subgroupSize: 5 }
    ]
  },
  {
    id: 'plan-6',
    sku: 'SKU-ELEC-550',
    partName: 'Smartphone OLED Display Bezel',
    version: 'v1.8',
    operation: 'Injection Molding',
    active: true,
    createdAt: '2026-02-25',
    characteristics: [
      { id: 'char-8', name: 'Diagonal Length', type: 'VARIABLE', nominal: 155.00, lsl: 154.80, usl: 155.20, unit: 'mm', subgroupSize: 5 }
    ]
  }
];

export const INITIAL_SUBGROUPS: SubgroupMeasurement[] = [
  // Subgroups 1 to 17 (In control normal variation for SKU-BRAKE-402 Rotor Face Thickness)
  { id: 'sub-1', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-001', workOrder: 'WO-9901', shift: 'Shift 1', inspectorName: 'Bob Smith', timestamp: '2026-03-01 08:30', readings: [28.02, 27.98, 28.01, 27.99, 28.00], mean: 28.00, range: 0.04, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-2', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-001', workOrder: 'WO-9901', shift: 'Shift 1', inspectorName: 'Bob Smith', timestamp: '2026-03-01 09:30', readings: [27.99, 28.01, 28.03, 27.98, 28.02], mean: 28.006, range: 0.05, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-3', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-001', workOrder: 'WO-9901', shift: 'Shift 1', inspectorName: 'Bob Smith', timestamp: '2026-03-01 10:30', readings: [28.01, 28.00, 27.97, 28.02, 28.00], mean: 28.00, range: 0.05, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-4', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-001', workOrder: 'WO-9901', shift: 'Shift 2', inspectorName: 'Alice Chen', timestamp: '2026-03-01 14:00', readings: [27.98, 28.02, 28.01, 27.99, 28.00], mean: 28.00, range: 0.04, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-5', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-001', workOrder: 'WO-9901', shift: 'Shift 2', inspectorName: 'Alice Chen', timestamp: '2026-03-01 15:00', readings: [28.00, 28.01, 27.99, 28.01, 27.99], mean: 28.00, range: 0.02, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-6', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-002', workOrder: 'WO-9902', shift: 'Shift 2', inspectorName: 'Alice Chen', timestamp: '2026-03-01 16:00', readings: [28.01, 28.02, 27.98, 28.00, 28.01], mean: 28.004, range: 0.04, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-7', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-002', workOrder: 'WO-9902', shift: 'Shift 3', inspectorName: 'Bob Smith', timestamp: '2026-03-01 22:00', readings: [27.99, 28.00, 28.02, 28.01, 27.99], mean: 28.002, range: 0.03, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-8', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-002', workOrder: 'WO-9902', shift: 'Shift 3', inspectorName: 'Bob Smith', timestamp: '2026-03-01 23:00', readings: [28.00, 28.01, 28.01, 27.99, 28.00], mean: 28.002, range: 0.02, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-9', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-003', workOrder: 'WO-9903', shift: 'Shift 1', inspectorName: 'Bob Smith', timestamp: '2026-03-02 08:00', readings: [28.02, 28.01, 27.99, 28.00, 28.02], mean: 28.008, range: 0.03, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-10', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-003', workOrder: 'WO-9903', shift: 'Shift 1', inspectorName: 'Bob Smith', timestamp: '2026-03-02 09:00', readings: [27.98, 28.00, 28.01, 28.00, 27.99], mean: 27.996, range: 0.03, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-11', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-003', workOrder: 'WO-9903', shift: 'Shift 1', inspectorName: 'Bob Smith', timestamp: '2026-03-02 10:00', readings: [28.00, 28.01, 28.02, 27.99, 28.00], mean: 28.004, range: 0.03, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-12', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-004', workOrder: 'WO-9904', shift: 'Shift 2', inspectorName: 'Alice Chen', timestamp: '2026-03-02 13:30', readings: [28.01, 27.99, 28.00, 28.02, 28.01], mean: 28.008, range: 0.03, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-13', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-004', workOrder: 'WO-9904', shift: 'Shift 2', inspectorName: 'Alice Chen', timestamp: '2026-03-02 14:30', readings: [27.99, 28.00, 28.01, 27.98, 28.00], mean: 27.996, range: 0.03, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-14', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-004', workOrder: 'WO-9904', shift: 'Shift 2', inspectorName: 'Alice Chen', timestamp: '2026-03-02 15:30', readings: [28.00, 28.02, 28.01, 28.00, 28.01], mean: 28.008, range: 0.02, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-15', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-005', workOrder: 'WO-9905', shift: 'Shift 3', inspectorName: 'Bob Smith', timestamp: '2026-03-02 21:00', readings: [28.01, 28.01, 28.00, 27.99, 28.00], mean: 28.002, range: 0.02, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-16', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-005', workOrder: 'WO-9905', shift: 'Shift 3', inspectorName: 'Bob Smith', timestamp: '2026-03-02 22:00', readings: [28.00, 27.99, 28.02, 28.00, 28.01], mean: 28.004, range: 0.03, status: 'PASS', nelsonViolations: [] },
  { id: 'sub-17', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-005', workOrder: 'WO-9905', shift: 'Shift 3', inspectorName: 'Bob Smith', timestamp: '2026-03-02 23:00', readings: [28.02, 28.01, 28.00, 28.01, 28.00], mean: 28.008, range: 0.02, status: 'PASS', nelsonViolations: [] },

  // Subgroups 18 to 22 (Deliberate process drift upwards - tool wear causing OOS Out-of-Control)
  { id: 'sub-18', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-006', workOrder: 'WO-9906', shift: 'Shift 1', inspectorName: 'Bob Smith', timestamp: '2026-03-03 08:00', readings: [28.08, 28.07, 28.09, 28.06, 28.08], mean: 28.076, range: 0.03, status: 'WARNING', nelsonViolations: ['Nelson Rule 2: 9 consecutive points on same side of center line'] },
  { id: 'sub-19', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-006', workOrder: 'WO-9906', shift: 'Shift 1', inspectorName: 'Bob Smith', timestamp: '2026-03-03 09:00', readings: [28.11, 28.10, 28.12, 28.09, 28.11], mean: 28.106, range: 0.03, status: 'WARNING', nelsonViolations: ['Nelson Rule 2: 9 consecutive points on same side of center line'] },
  { id: 'sub-20', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-006', workOrder: 'WO-9906', shift: 'Shift 1', inspectorName: 'Bob Smith', timestamp: '2026-03-03 10:00', readings: [28.15, 28.14, 28.16, 28.13, 28.15], mean: 28.146, range: 0.03, status: 'FAIL', nelsonViolations: ['Nelson Rule 1: Point beyond 3σ control limits'] },
  { id: 'sub-21', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-006', workOrder: 'WO-9906', shift: 'Shift 2', inspectorName: 'Alice Chen', timestamp: '2026-03-03 13:00', readings: [28.22, 28.20, 28.24, 28.21, 28.23], mean: 28.22, range: 0.04, status: 'OOS_HOLD', nelsonViolations: ['Nelson Rule 1: Point beyond 3σ control limits'] },
  { id: 'sub-22', planId: 'plan-2', characteristicId: 'char-3', lotNumber: 'LOT-2026-006', workOrder: 'WO-9906', shift: 'Shift 2', inspectorName: 'Alice Chen', timestamp: '2026-03-03 14:00', readings: [28.32, 28.30, 28.35, 28.31, 28.34], mean: 28.324, range: 0.05, status: 'OOS_HOLD', nelsonViolations: ['Nelson Rule 1: Point beyond 3σ control limits'] },
];

export const INITIAL_NCRS: NcrRecord[] = [
  {
    id: 'ncr-1',
    ncrNumber: 'NCR-2026-001',
    lotNumber: 'LOT-2026-006',
    sku: 'SKU-BRAKE-402',
    partName: 'Ventilated Automotive Brake Rotor',
    characteristicName: 'Rotor Face Thickness',
    defectCode: 'DEF-DIM-01',
    defectDescription: 'Face thickness exceeded Upper Spec Limit (USL 28.30 mm) reaching 28.35 mm due to CNC tool thermal expansion.',
    severity: 'MAJOR',
    status: 'CAPA_PENDING',
    reportedBy: 'Bob Smith',
    assignedTo: 'Dr. Carol Vance',
    createdAt: '2026-03-03 14:30',
    fiveWhy: {
      problemStatement: 'Brake rotor face thickness drifting above USL.',
      why1: 'CNC finishing tool experienced thermal expansion during continuous high-feed machining.',
      why2: 'Coolant flow rate dropped by 15% due to partially clogged nozzle filter.',
      why3: 'Preventative maintenance schedule for coolant filtration was extended from weekly to monthly.',
      why4: 'Lack of automated inline thermal feedback compensation on legacy CNC Cell 4.',
      why5: 'Root Cause: Inadequate coolant filtration PM frequency combined with lack of thermal compensation loop.',
      rootCause: 'Coolant nozzle clogging leading to thermal expansion and tool wear.'
    },
    capaAction: '1. Replaced and upgraded coolant nozzle filters to auto-backwash type. 2. Updated CNC G-code to include thermal compensation offset every 50 parts. 3. Quarantined 42 affected rotors in LOT-2026-006 for 100% sorting.',
    disposition: 'REWORK',
    closedAt: undefined
  },
  {
    id: 'ncr-2',
    ncrNumber: 'NCR-2026-002',
    lotNumber: 'LOT-2026-002',
    sku: 'SKU-TURB-109',
    partName: 'Aerospace Turbine Blade - Stage 1',
    characteristicName: 'Airfoil Chord Length',
    defectCode: 'DEF-SURF-04',
    defectDescription: 'Micro-pitting detected on leading edge radius during final fluorescence inspection.',
    severity: 'CRITICAL',
    status: 'CLOSED',
    reportedBy: 'Alice Chen',
    assignedTo: 'Dr. Carol Vance',
    createdAt: '2026-02-18 10:00',
    fiveWhy: {
      problemStatement: 'Micro-pitting on turbine blade leading edge.',
      why1: 'Grinding wheel loaded with workpiece alloy particles.',
      why2: 'Dressing cycle interval was set too long (every 100 parts instead of every 40 parts).',
      why3: 'Operator did not manually trigger dress cycle after abrasive grit change.',
      why4: 'Standard Operating Procedure (SOP-882) ambiguous on high-temp alloy grinding parameters.',
      why5: 'Root Cause: Outdated grinding wheel dressing parameters for nickel superalloy.',
      rootCause: 'Insufficient wheel dressing frequency for nickel superalloy.'
    },
    capaAction: 'Updated CNC grinding cycle to auto-dress every 40 parts. Revised SOP-882.',
    disposition: 'SCRAP',
    closedAt: '2026-02-22 16:00'
  }
];

export const INITIAL_COPQS: CopqRecord[] = [
  {
    id: 'copq-1',
    copqNumber: 'COPQ-2026-001',
    category: 'SCRAP',
    defectType: 'DEF-SURF-04 (Micro-pitting)',
    lotNumber: 'LOT-2026-002',
    sku: 'SKU-TURB-109',
    quantityAffected: 12,
    unitCost: 850.00,
    totalLoss: 10200.00,
    date: '2026-02-18',
    loggedBy: 'David Miller'
  },
  {
    id: 'copq-2',
    copqNumber: 'COPQ-2026-002',
    category: 'REWORK',
    defectType: 'DEF-DIM-01 (Face Thickness OOS)',
    lotNumber: 'LOT-2026-006',
    sku: 'SKU-BRAKE-402',
    quantityAffected: 42,
    unitCost: 45.00,
    totalLoss: 1890.00,
    date: '2026-03-03',
    loggedBy: 'David Miller'
  },
  {
    id: 'copq-3',
    copqNumber: 'COPQ-2026-003',
    category: 'DOWNTIME',
    defectType: 'CNC Cell 4 Coolant Failure',
    lotNumber: 'LOT-2026-006',
    sku: 'SKU-BRAKE-402',
    quantityAffected: 1,
    unitCost: 1200.00,
    totalLoss: 1200.00,
    date: '2026-03-03',
    loggedBy: 'David Miller'
  }
];

export const INITIAL_COAS: LotCertificate[] = [
  {
    lotNumber: 'LOT-2026-001',
    sku: 'SKU-BRAKE-402',
    partName: 'Ventilated Automotive Brake Rotor',
    workOrder: 'WO-9901',
    manufacturedDate: '2026-03-01',
    inspectorName: 'Bob Smith',
    totalSubgroups: 3,
    passRate: 100.0,
    cpk: 1.62,
    status: 'RELEASED',
    notes: 'All dimensions within specification limits. Process capability Cpk > 1.33.'
  },
  {
    lotNumber: 'LOT-2026-006',
    sku: 'SKU-BRAKE-402',
    partName: 'Ventilated Automotive Brake Rotor',
    workOrder: 'WO-9906',
    manufacturedDate: '2026-03-03',
    inspectorName: 'Bob Smith',
    totalSubgroups: 5,
    passRate: 60.0,
    cpk: 0.78,
    status: 'QUARANTINE',
    notes: 'Quarantined due to tool wear and USL breach. Undergoing rework per NCR-2026-001.'
  }
];
