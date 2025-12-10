import { User, UserRole, Professional, CompanyStats, LogEntry } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Johnson',
  email: 'alex.j@acmecorp.com',
  role: UserRole.EMPLOYEE,
  companyId: 'c1',
  avatarUrl: 'https://picsum.photos/seed/alex/100/100',
  department: 'Engineering'
};

export const MOCK_HR_USER: User = {
  id: 'u2',
  name: 'Sarah Connor',
  email: 'sarah.c@acmecorp.com',
  role: UserRole.HR_ADMIN,
  companyId: 'c1',
  avatarUrl: 'https://picsum.photos/seed/sarah/100/100',
  department: 'People Operations'
};

export const MOCK_EXPERTS: Professional[] = [
  {
    id: 'p1',
    name: 'Dr. Emily Chen',
    category: 'Therapist',
    rating: 4.9,
    price: 120,
    imageUrl: 'https://picsum.photos/seed/emily/200/200',
    availability: 'Today, 4 PM'
  },
  {
    id: 'p2',
    name: 'Marcus Ford',
    category: 'Trainer',
    rating: 4.8,
    price: 80,
    imageUrl: 'https://picsum.photos/seed/marcus/200/200',
    availability: 'Tomorrow, 7 AM'
  },
  {
    id: 'p3',
    name: 'Julia Roberts',
    category: 'Nutritionist',
    rating: 4.7,
    price: 95,
    imageUrl: 'https://picsum.photos/seed/julia/200/200',
    availability: 'Wed, 2 PM'
  }
];

export const MOCK_COMPANY_STATS: CompanyStats = {
  averageHealthScore: 72,
  engagementRate: 68,
  burnoutRisk: 12,
  roiMultiplier: 4.2,
  monthlyTrends: [
    { month: 'Jan', score: 65 },
    { month: 'Feb', score: 68 },
    { month: 'Mar', score: 66 },
    { month: 'Apr', score: 70 },
    { month: 'May', score: 72 },
    { month: 'Jun', score: 75 }
  ]
};

export const INITIAL_LOGS: LogEntry[] = [
  { id: 'l1', type: 'FITNESS', title: 'Morning Run', value: '5km', date: new Date().toISOString(), impactScore: 10 },
  { id: 'l2', type: 'NUTRITION', title: 'Oatmeal & Berries', value: '450 kcal', date: new Date().toISOString(), impactScore: 8 },
  { id: 'l3', type: 'MENTAL', title: 'Headspace Session', value: '10 min', date: new Date().toISOString(), impactScore: 12 },
];
