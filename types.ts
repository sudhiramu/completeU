export enum UserRole {
  EMPLOYEE = 'EMPLOYEE',
  HR_ADMIN = 'HR_ADMIN',
  EXPERT = 'EXPERT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId: string;
  avatarUrl: string;
  department?: string;
}

export interface HealthScore {
  fitness: number; // 0-100
  nutrition: number; // 0-100
  mental: number; // 0-100
  total: number; // Weighted average
}

export interface Professional {
  id: string;
  name: string;
  category: 'Trainer' | 'Nutritionist' | 'Therapist';
  rating: number;
  price: number;
  imageUrl: string;
  availability: string;
}

export interface LogEntry {
  id: string;
  type: 'FITNESS' | 'NUTRITION' | 'MENTAL';
  title: string;
  value: string; // e.g., "30 mins", "500 kcal"
  date: string;
  impactScore: number;
}

export interface CompanyStats {
  averageHealthScore: number;
  engagementRate: number; // Percentage
  burnoutRisk: number; // Percentage
  roiMultiplier: number; // e.g., 3.5x
  monthlyTrends: { month: string; score: number }[];
}