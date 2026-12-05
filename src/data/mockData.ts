export interface Pitch {
  id: string;
  title: string;
  description: string;
  category: string;
  fundingGoal: number;
  currentFunding: number;
  founderName: string;
  founderId: string;
  founderImage?: string;
  videoUrl?: string;
  pitchDeck?: string;
  stage: 'idea' | 'mvp' | 'growth';
  industry: string;
  targetMarket: string;
  problem: string;
  solution: string;
  marketSize: string;
  teamSize: number;
  createdAt: string;
  status: 'active' | 'closed' | 'funded';
}

export interface Investor {
  id: string;
  name: string;
  email: string;
  focusAreas: string[];
  fundingRange: [number, number];
  totalInvested: number;
  successfulInvestments: number;
  image?: string;
}

export interface Founder {
  id: string;
  name: string;
  email: string;
  bio: string;
  company: string;
  expertise: string[];
  yearsExperience: number;
  image?: string;
  portfolio?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'message' | 'match' | 'feedback' | 'nda' | 'investment';
  title: string;
  description: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface Feedback {
  id: string;
  pitchId: string;
  investorId: string;
  investorName: string;
  rating: number;
  comment: string;
  categories: {
    team: number;
    market: number;
    product: number;
    traction: number;
  };
  createdAt: string;
}

export const mockPitches: Pitch[] = [
  {
    id: '1',
    title: 'EcoTrack - AI Carbon Footprint Tracker',
    description: 'Real-time carbon emission tracking for businesses using AI and IoT sensors',
    category: 'Climate Tech',
    fundingGoal: 500000,
    currentFunding: 320000,
    founderName: 'Sarah Chen',
    founderId: 'founder-1',
    stage: 'growth',
    industry: 'Climate Tech',
    targetMarket: 'Enterprise B2B',
    problem: 'Businesses struggle to accurately measure and reduce their carbon footprint',
    solution: 'AI-powered platform combining IoT sensors and machine learning for real-time tracking',
    marketSize: '$100B+',
    teamSize: 8,
    createdAt: '2024-01-15T10:00:00Z',
    status: 'active',
  },
  {
    id: '2',
    title: 'MediVoice - Voice-Controlled Medical Records',
    description: 'HIPAA-compliant voice interface for healthcare providers to manage patient records',
    category: 'Healthcare',
    fundingGoal: 750000,
    currentFunding: 450000,
    founderName: 'Dr. James Wilson',
    founderId: 'founder-2',
    stage: 'mvp',
    industry: 'Healthcare Tech',
    targetMarket: 'Hospitals & Clinics',
    problem: 'Healthcare providers waste 40% of time on administrative tasks',
    solution: 'Voice-controlled interface for instant record access and management',
    marketSize: '$50B+',
    teamSize: 6,
    createdAt: '2024-02-01T14:30:00Z',
    status: 'active',
  },
  {
    id: '3',
    title: 'SnapLearn - Visual Learning Platform',
    description: 'Interactive visual learning platform for STEM subjects using AR technology',
    category: 'EdTech',
    fundingGoal: 300000,
    currentFunding: 180000,
    founderName: 'Emma Rodriguez',
    founderId: 'founder-3',
    stage: 'mvp',
    industry: 'Education Technology',
    targetMarket: 'K-12 Schools & Tutoring',
    problem: 'Students struggle with abstract STEM concepts',
    solution: 'AR-based visualization platform making complex concepts tangible and fun',
    marketSize: '$30B+',
    teamSize: 5,
    createdAt: '2024-02-10T09:15:00Z',
    status: 'active',
  },
  {
    id: '4',
    title: 'SupplySync - AI Logistics Optimizer',
    description: 'Machine learning platform optimizing supply chain operations for SMEs',
    category: 'Logistics',
    fundingGoal: 1000000,
    currentFunding: 620000,
    founderName: 'Raj Patel',
    founderId: 'founder-4',
    stage: 'growth',
    industry: 'Logistics & Supply Chain',
    targetMarket: 'SME Manufacturing',
    problem: 'Supply chain inefficiencies cost businesses millions annually',
    solution: 'AI-powered optimization reducing costs by 25-40%',
    marketSize: '$75B+',
    teamSize: 12,
    createdAt: '2024-02-15T11:45:00Z',
    status: 'active',
  },
  {
    id: '5',
    title: 'CyberShield Pro - Enterprise Security',
    description: 'Advanced threat detection and response platform for enterprises',
    category: 'Cybersecurity',
    fundingGoal: 2000000,
    currentFunding: 1200000,
    founderName: 'Alex Kim',
    founderId: 'founder-5',
    stage: 'growth',
    industry: 'Cybersecurity',
    targetMarket: 'Fortune 500 Companies',
    problem: 'Data breaches cost companies millions in damages',
    solution: 'AI-powered threat detection with 99.8% accuracy',
    marketSize: '$150B+',
    teamSize: 20,
    createdAt: '2024-01-20T16:20:00Z',
    status: 'active',
  },
  {
    id: '6',
    title: 'FarmTech Pro - Precision Agriculture',
    description: 'IoT and AI solutions for sustainable farming and crop optimization',
    category: 'AgriTech',
    fundingGoal: 400000,
    currentFunding: 240000,
    founderName: 'Michael Thompson',
    founderId: 'founder-6',
    stage: 'idea',
    industry: 'Agriculture Technology',
    targetMarket: 'Mid-Size Farms',
    problem: 'Climate change and resource scarcity threaten food security',
    solution: 'Precision agriculture using IoT sensors and predictive analytics',
    marketSize: '$20B+',
    teamSize: 4,
    createdAt: '2024-02-20T13:00:00Z',
    status: 'active',
  },
];

export const mockInvestors: Investor[] = [
  {
    id: 'investor-1',
    name: 'Victoria Sterling',
    email: 'victoria@sterlingvc.com',
    focusAreas: ['Climate Tech', 'EdTech', 'Healthcare'],
    fundingRange: [100000, 5000000],
    totalInvested: 25000000,
    successfulInvestments: 12,
  },
  {
    id: 'investor-2',
    name: 'Marcus Johnson',
    email: 'marcus@nexusventures.com',
    focusAreas: ['Logistics', 'Cybersecurity', 'FinTech'],
    fundingRange: [500000, 10000000],
    totalInvested: 45000000,
    successfulInvestments: 18,
  },
  {
    id: 'investor-3',
    name: 'Lisa Chen',
    email: 'lisa@techinsights.com',
    focusAreas: ['AI', 'Healthcare Tech', 'AgriTech'],
    fundingRange: [50000, 2000000],
    totalInvested: 15000000,
    successfulInvestments: 25,
  },
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'user-1',
    type: 'match',
    title: 'New Match Found',
    description: 'Victoria Sterling is interested in your EcoTrack pitch',
    read: false,
    createdAt: '2024-02-25T10:00:00Z',
    actionUrl: '/match/1',
  },
  {
    id: 'notif-2',
    userId: 'user-1',
    type: 'feedback',
    title: 'New Feedback Received',
    description: 'Marcus Johnson left feedback on your pitch',
    read: false,
    createdAt: '2024-02-24T15:30:00Z',
    actionUrl: '/feedback/1',
  },
  {
    id: 'notif-3',
    userId: 'user-1',
    type: 'nda',
    title: 'NDA Pending Review',
    description: 'Please review and sign the NDA from Sterling VC',
    read: true,
    createdAt: '2024-02-23T09:15:00Z',
    actionUrl: '/nda/1',
  },
];

export const mockFeedback: Feedback[] = [
  {
    id: 'feedback-1',
    pitchId: '1',
    investorId: 'investor-1',
    investorName: 'Victoria Sterling',
    rating: 8,
    comment: 'Impressive climate tech solution with strong market potential. Team expertise is solid.',
    categories: {
      team: 8,
      market: 9,
      product: 7,
      traction: 7,
    },
    createdAt: '2024-02-22T14:00:00Z',
  },
  {
    id: 'feedback-2',
    pitchId: '1',
    investorId: 'investor-2',
    investorName: 'Marcus Johnson',
    rating: 7,
    comment: 'Good idea but needs clearer go-to-market strategy. Revenue projections are optimistic.',
    categories: {
      team: 7,
      market: 6,
      product: 8,
      traction: 5,
    },
    createdAt: '2024-02-20T11:30:00Z',
  },
];
