export type UserRole = 'ADMIN' | 'QC_INSPECTOR' | 'QUALITY_ENGINEER' | 'FINANCE';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}

export type InspectionType = 'VARIABLE' | 'ATTRIBUTE';

export interface InspectionCharacteristic {
  id: string;
  name: string;
  type: InspectionType;
  nominal: number;
  lsl: number; // Lower Specification Limit
  usl: number; // Upper Specification Limit
  unit: string;
  subgroupSize: number; // e.g., 5
}

export interface InspectionPlan {
  id: string;
  sku: string;
  partName: string;
  version: string;
  operation: string;
  characteristics: InspectionCharacteristic[];
  active: boolean;
  createdAt: string;
}

export interface SubgroupMeasurement {
  id: string;
  planId: string;
  characteristicId: string;
  lotNumber: string;
  workOrder: string;
  shift: 'Shift 1' | 'Shift 2' | 'Shift 3';
  inspectorName: string;
  timestamp: string;
  readings: number[];
  mean: number;
  range: number;
  status: 'PASS' | 'FAIL' | 'OOS_HOLD' | 'WARNING';
  nelsonViolations: string[];
}

export type NcrSeverity = 'MINOR' | 'MAJOR' | 'CRITICAL';
export type NcrStatus = 'DRAFT' | 'INVESTIGATING' | 'CAPA_PENDING' | 'CLOSED';
export type DispositionType = 'SCRAP' | 'REWORK' | 'USE_AS_IS' | 'RETURN_TO_VENDOR';

export interface NcrRecord {
  id: string;
  ncrNumber: string;
  lotNumber: string;
  sku: string;
  partName: string;
  characteristicName?: string;
  defectCode: string;
  defectDescription: string;
  severity: NcrSeverity;
  status: NcrStatus;
  reportedBy: string;
  assignedTo: string;
  createdAt: string;
  fiveWhy: {
    problemStatement: string;
    why1: string;
    why2: string;
    why3: string;
    why4: string;
    why5: string;
    rootCause: string;
  };
  capaAction: string;
  disposition: DispositionType;
  closedAt?: string;
}

export type CopqCategory = 'SCRAP' | 'REWORK' | 'WARRANTY_RETURN' | 'DOWNTIME' | 'SORTING';

export interface CopqRecord {
  id: string;
  copqNumber: string;
  category: CopqCategory;
  defectType: string;
  lotNumber: string;
  sku: string;
  quantityAffected: number;
  unitCost: number;
  totalLoss: number;
  date: string;
  loggedBy: string;
}

export interface LotCertificate {
  lotNumber: string;
  sku: string;
  partName: string;
  workOrder: string;
  manufacturedDate: string;
  inspectorName: string;
  totalSubgroups: number;
  passRate: number;
  cpk: number;
  status: 'RELEASED' | 'QUARANTINE' | 'PENDING_REVIEW';
  notes: string;
}
