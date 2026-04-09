export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'doctor' | 'patient';
  avatar?: string;
}

export interface Doctor extends User {
  status: 'active' | 'pending' | 'blocked';
  activity: string;
  treatmentsCount: number;
}

export interface Patient extends User {
  activity: string;
  scansCount: number;
  lastScanDate?: string;
}

export interface Treatment {
  id: string;
  type: 'custom' | 'predefined';
  description: string;
  doctorSetPrice: number;
  platformFee: number;
  finalPrice: number;
  doctorName: string;
  patientName: string;
  date: string;
  status: 'completed' | 'pending';
}

export interface AIUsage {
  gptVision: {
    requests: number;
    successRate: number;
    cost: number;
  };
  gemini: {
    requests: number;
    successRate: number;
    cost: number;
  };
  trends: {
    date: string;
    requests: number;
  }[];
}

export interface Simulation {
  id: string;
  patientName: string;
  beforeImage: string;
  afterImage: string;
  status: 'pending' | 'approved' | 'flagged';
  date: string;
}

export interface DashboardStats {
  totalPatients: number;
  totalDoctors: number;
  totalConsultations: number;
  totalTreatments: number;
  totalRevenue: number;
  aiUsage: {
    gptVision: number;
    gemini: number;
  };
}
