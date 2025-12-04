
export interface Farm {
  id: number;
  name: string;
  area: number; // in hectares
  crop: string;
  irrigationStatus: 'Active' | 'Inactive' | 'Scheduled';
  workerCount: number;
  location: { lat: number; lng: number };
  expenses: number;
  revenue: number;
  plantingDate: string;
  irrigationType: 'Manual' | 'Automatic';
  image: string;
}

export interface Organization {
  id: number;
  name: string;
  type: string;
  workerCount: number;
  image: string;
}

export interface Worker {
  id: number;
  name: string;
  idNumber: string;
  salary: number;
  farmId?: number; // Optional now, as they might belong to an organization
  organizationId?: number; // New field
  attendance: 'Present' | 'Absent' | 'Leave';
  phone: string;
  hireDate: string;
  status: 'Active' | 'Inactive';
  image: string;
  unpaidMonths: number; // New field
  remainingMonths: number; // New field (contract duration)
}

export interface WorkerLog {
  id: number;
  workerId: number;
  title: string;
  description: string;
  date: string;
  reminderDate?: string;
  isReminded: boolean;
}

export interface Resource {
  id: number;
  name: string;
  quantity: number;
  unit: string;
  threshold: number;
  category: 'Fertilizer' | 'Seed' | 'Equipment' | 'Fuel';
  lastUpdated: string;
}

export interface Crop {
  id: number;
  name: string;
  quantity: number; // in tons
  plantingDate: string;
  harvestDate: string;
  farmId: number;
}

export interface ProductionData {
  season: string;
  production: number; // in tons
}

export interface FinancialTransaction {
  id: number;
  type: 'Revenue' | 'Expense';
  description: string;
  amount: number;
  date: string;
  farmId: number;
}

export interface SalaryRecord {
  id: number;
  workerId: number;
  month: string;
  baseSalary: number;
  bonus: number;
  deductions: number;
  status: 'Paid' | 'Pending';
  notes: string;
}

export interface Purchase {
  id: number;
  itemName: string;
  cost: number;
  category: 'Equipment' | 'Seeds' | 'Fertilizers' | 'Fuel' | 'Maintenance' | 'Other';
  supplier: string;
  date: string;
  invoiceImage: string | null; // Base64 string or URL
  notes: string;
}
