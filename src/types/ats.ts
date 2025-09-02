// ATS (Applicant Tracking System) Types

export type OfferStatus = 
  | 'DRAFT' 
  | 'PENDING_APPROVAL' 
  | 'EXTENDED' 
  | 'ACCEPTED' 
  | 'DECLINED' 
  | 'WITHDRAWN'
  | 'EXPIRED';

export interface Offer {
  id: string;
  requisitionId: string;
  candidateId: string;
  offerAmount: number;
  currency: string;
  offerDate: string; // ISO date
  expiryDate: string; // ISO date
  joinDate?: string; // ISO date
  status: OfferStatus;
  notes?: string;
  approvers?: string[];
  approvalStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
  benefits?: {
    healthInsurance?: boolean;
    lifeInsurance?: boolean;
    retirement?: boolean;
    paidTimeOff?: number; // days
    stockOptions?: number;
    bonusAmount?: number;
    bonusType?: 'SIGNING' | 'PERFORMANCE' | 'RETENTION';
    relocation?: boolean;
    relocationAmount?: number;
  };
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  currentJobTitle?: string;
  currentCompany?: string;
  currentSalary?: number;
  currentSalaryCurrency?: string;
  expectedSalary?: number;
  expectedSalaryCurrency?: string;
  location?: string;
  resumeUrl?: string;
  portfolioUrl?: string;
  linkedInUrl?: string;
  githubUrl?: string;
  source?: string;
  status: 'APPLIED' | 'SCREENING' | 'INTERVIEW' | 'OFFER' | 'HIRED' | 'REJECTED' | 'WITHDRAWN';
  notes?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Requisition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP';
  status: 'DRAFT' | 'OPEN' | 'CLOSED' | 'ON_HOLD';
  minSalary?: number;
  maxSalary?: number;
  salaryCurrency?: string;
  description: string;
  requirements: string;
  hiringManager: string;
  recruiter: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  closedAt?: string;
  targetHiringDate?: string;
  budgetCode?: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  openings: number;
  filled: number;
}

export interface Interview {
  id: string;
  requisitionId: string;
  candidateId: string;
  interviewerId: string;
  interviewerName: string;
  scheduledDate: string;
  duration: number; // minutes
  type: 'PHONE_SCREEN' | 'TECHNICAL' | 'BEHAVIORAL' | 'CULTURAL_FIT' | 'FINAL';
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  feedback?: {
    rating: number; // 1-5
    strengths?: string;
    weaknesses?: string;
    notes?: string;
    recommendation: 'STRONG_YES' | 'YES' | 'MAYBE' | 'NO' | 'STRONG_NO';
  };
  location?: string;
  virtual: boolean;
  meetingLink?: string;
  createdAt: string;
  updatedAt: string;
}
