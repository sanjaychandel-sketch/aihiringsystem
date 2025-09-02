// Requisition Service - Connected ATS Workflow
// Generates unique reference numbers and maintains workflow connections

export interface ConnectedRequisition {
  id: string;
  referenceNumber: string; // REQ-2024-001 format
  title: string;
  department: string;
  status: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'OPEN' | 'ON_HOLD' | 'FILLED' | 'CLOSED';
  priority: 'P0_VERY_CRITICAL' | 'P1_CRITICAL' | 'P2_HIGH' | 'P3_MEDIUM' | 'P4_LOW';
  hiringManagerId: string;
  hiringManagerName: string;
  createdAt: Date;
  approvedAt?: Date;
  targetFillDate?: Date;
  
  // Workflow tracking
  candidatesSourced: number;
  candidatesScreened: number;
  candidatesInInterview: number;
  candidatesHired: number;
  candidatesOffered: number;
  candidatesAccepted: number;
}

export interface ConnectedCandidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  
  // Requisition Connection (CRITICAL)
  requisitionId: string;
  requisitionReference: string; // REQ-2024-001
  requisitionTitle: string;
  
  // Current Status
  currentStage: CandidateStage;
  stageHistory: StageHistoryEntry[];
  
  // Sourcing Info
  source: string;
  sourcedBy: string;
  sourcedDate: Date;
  
  // Professional Info
  currentCompany?: string;
  currentRole?: string;
  experience: number;
  expectedSalary?: number;
  
  // Evaluation Progress
  screeningScore?: number;
  screeningNotes?: string;
  interviewRounds: InterviewRound[];
  assessments: Assessment[];
  
  // Final Stages
  hiredDate?: Date;
  offerDetails?: OfferDetails;
  offerStatus?: 'OFFERED' | 'ACCEPTED' | 'REJECTED';
}

export type CandidateStage = 
  | 'SOURCED'           // Just added by recruiter
  | 'SCREENING'         // In recruiter screening
  | 'SCREENED'          // Passed screening, ready for HM
  | 'INTERVIEW_R1'      // Interview Round 1
  | 'INTERVIEW_R2'      // Interview Round 2  
  | 'INTERVIEW_R3'      // Interview Round 3
  | 'INTERVIEW_R4'      // Interview Round 4
  | 'INTERVIEW_R5'      // Interview Round 5
  | 'ASSESSMENT'        // Technical/Skills Assessment
  | 'PROJECT_WORK'      // Project Assignment
  | 'CASE_STUDY'        // Case Study Evaluation
  | 'GROUP_DISCUSSION'  // Group Discussion
  | 'HIRED'             // All evaluations passed
  | 'OFFERED'           // Offer extended
  | 'OFFER_ACCEPTED'    // Offer accepted
  | 'OFFER_REJECTED'    // Offer rejected
  | 'REJECTED'          // Rejected at any stage
  | 'WITHDRAWN';        // Candidate withdrew

export interface InterviewRound {
  round: number; // 1-5
  scheduledDate?: Date;
  completedDate?: Date;
  interviewerName: string;
  feedback?: string;
  score?: number; // 1-10
  decision: 'NEXT_ROUND' | 'MOVE_TO_ASSESSMENT' | 'REJECT';
  summary?: string;
}

export interface Assessment {
  type: 'ASSESSMENT' | 'PROJECT_WORK' | 'CASE_STUDY' | 'GROUP_DISCUSSION';
  assignedDate?: Date;
  completedDate?: Date;
  evaluatorName: string;
  feedback?: string;
  score?: number;
  decision: 'PASS' | 'FAIL' | 'MOVE_TO_HIRED';
  summary?: string;
}

export interface StageHistoryEntry {
  fromStage: CandidateStage;
  toStage: CandidateStage;
  changedAt: Date;
  changedBy: string;
  reason: string;
  notes?: string;
}

export interface OfferDetails {
  offerAmount: number;
  currency: string;
  startDate: Date;
  offeredDate: Date;
  responseDeadline: Date;
  status: 'OFFERED' | 'ACCEPTED' | 'REJECTED';
  acceptedDate?: Date;
  rejectedDate?: Date;
  rejectionReason?: string;
}

export class RequisitionService {
  
  /**
   * Generate unique requisition reference number
   */
  static generateReferenceNumber(): string {
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth() + 1).padStart(2, '0');
    const sequence = Math.floor(Math.random() * 999) + 1; // In production, get from DB sequence
    
    return `REQ-${year}${month}-${String(sequence).padStart(3, '0')}`;
  }

  /**
   * Create new requisition with reference number
   */
  static async createRequisition(requisitionData: any): Promise<ConnectedRequisition> {
    const referenceNumber = this.generateReferenceNumber();
    
    const requisition: ConnectedRequisition = {
      id: `req_${Date.now()}`,
      referenceNumber,
      title: requisitionData.title,
      department: requisitionData.department,
      status: 'DRAFT',
      priority: requisitionData.priority,
      hiringManagerId: requisitionData.hiringManagerId,
      hiringManagerName: requisitionData.hiringManagerName || 'Hiring Manager',
      createdAt: new Date(),
      targetFillDate: requisitionData.targetFillDate,
      
      // Initialize workflow counters
      candidatesSourced: 0,
      candidatesScreened: 0,
      candidatesInInterview: 0,
      candidatesHired: 0,
      candidatesOffered: 0,
      candidatesAccepted: 0
    };

    console.log('✅ Created requisition:', referenceNumber);
    return requisition;
  }

  /**
   * Get open requisitions available for sourcing
   */
  static async getOpenRequisitions(): Promise<ConnectedRequisition[]> {
    // In production, query database for status = 'OPEN'
    return [
      {
        id: 'req_001',
        referenceNumber: 'REQ-202401-001',
        title: 'Senior Software Engineer',
        department: 'Engineering',
        status: 'OPEN',
        priority: 'P1_CRITICAL',
        hiringManagerId: 'hm_001',
        hiringManagerName: 'John Smith',
        createdAt: new Date('2024-01-15'),
        approvedAt: new Date('2024-01-16'),
        targetFillDate: new Date('2024-03-01'),
        candidatesSourced: 12,
        candidatesScreened: 8,
        candidatesInInterview: 4,
        candidatesHired: 0,
        candidatesOffered: 0,
        candidatesAccepted: 0
      },
      {
        id: 'req_002',
        referenceNumber: 'REQ-202401-002',
        title: 'Product Manager',
        department: 'Product',
        status: 'OPEN',
        priority: 'P2_HIGH',
        hiringManagerId: 'hm_002',
        hiringManagerName: 'Sarah Johnson',
        createdAt: new Date('2024-01-20'),
        approvedAt: new Date('2024-01-22'),
        targetFillDate: new Date('2024-02-15'),
        candidatesSourced: 8,
        candidatesScreened: 6,
        candidatesInInterview: 2,
        candidatesHired: 0,
        candidatesOffered: 1,
        candidatesAccepted: 0
      }
    ];
  }

  /**
   * Move candidate through workflow stages
   */
  static async moveCandidateStage(
    candidateId: string, 
    fromStage: CandidateStage, 
    toStage: CandidateStage,
    changedBy: string,
    reason: string,
    notes?: string
  ): Promise<void> {
    console.log(`🔄 Moving candidate ${candidateId}: ${fromStage} → ${toStage}`);
    
    // Auto-trigger offer creation when moved to HIRED
    if (toStage === 'HIRED') {
      setTimeout(() => {
        this.autoTriggerOffer(candidateId, changedBy);
      }, 1000);
    }
    
    // Update requisition counters
    await this.updateRequisitionCounters(candidateId, fromStage, toStage);
  }

  /**
   * Auto-trigger offer when candidate is hired
   */
  private static async autoTriggerOffer(candidateId: string, hiringManager: string): Promise<void> {
    console.log(`💼 Auto-triggering offer creation for candidate ${candidateId}`);
    
    // Move to OFFERED stage automatically
    await this.moveCandidateStage(candidateId, 'HIRED', 'OFFERED', 'SYSTEM', 'Auto-triggered after hiring decision');
    
    // In production, create offer record and notify relevant parties
  }

  /**
   * Update requisition workflow counters
   */
  private static async updateRequisitionCounters(
    candidateId: string, 
    fromStage: CandidateStage, 
    toStage: CandidateStage
  ): Promise<void> {
    // In production, update database counters
    console.log(`📊 Updating requisition counters for stage change: ${fromStage} → ${toStage}`);
  }
}

export class CandidateWorkflowService {
  
  /**
   * Source candidate against specific requisition
   */
  static async sourceCandidate(candidateData: any, requisitionId: string): Promise<ConnectedCandidate> {
    const requisition = await RequisitionService.getOpenRequisitions();
    const targetReq = requisition.find(r => r.id === requisitionId);
    
    if (!targetReq) {
      throw new Error('Requisition not found or not open for sourcing');
    }

    const candidate: ConnectedCandidate = {
      id: `cand_${Date.now()}`,
      name: candidateData.name,
      email: candidateData.email,
      phone: candidateData.phone,
      
      // Connect to requisition
      requisitionId: targetReq.id,
      requisitionReference: targetReq.referenceNumber,
      requisitionTitle: targetReq.title,
      
      // Initialize workflow
      currentStage: 'SOURCED',
      stageHistory: [{
        fromStage: 'SOURCED',
        toStage: 'SOURCED',
        changedAt: new Date(),
        changedBy: candidateData.sourcedBy,
        reason: 'Initial sourcing'
      }],
      
      // Sourcing details
      source: candidateData.source,
      sourcedBy: candidateData.sourcedBy,
      sourcedDate: new Date(),
      
      // Professional info
      currentCompany: candidateData.currentCompany,
      currentRole: candidateData.currentRole,
      experience: candidateData.experience,
      expectedSalary: candidateData.expectedSalary,
      
      // Initialize evaluation arrays
      interviewRounds: [],
      assessments: []
    };

    console.log(`✅ Sourced candidate ${candidate.name} for ${targetReq.referenceNumber}`);
    return candidate;
  }

  /**
   * Get candidates for specific requisition (grouped by stage)
   */
  static async getCandidatesByRequisition(requisitionId: string): Promise<{
    requisition: ConnectedRequisition;
    candidatesByStage: Record<CandidateStage, ConnectedCandidate[]>;
  }> {
    // In production, query database
    const requisition = (await RequisitionService.getOpenRequisitions()).find(r => r.id === requisitionId);
    
    if (!requisition) {
      throw new Error('Requisition not found');
    }

    // Mock candidates for demonstration
    const allCandidates: ConnectedCandidate[] = [
      {
        id: 'cand_001',
        name: 'Alice Johnson',
        email: 'alice@email.com',
        requisitionId: requisition.id,
        requisitionReference: requisition.referenceNumber,
        requisitionTitle: requisition.title,
        currentStage: 'INTERVIEW_R2',
        stageHistory: [],
        source: 'LINKEDIN',
        sourcedBy: 'Sarah Recruiter',
        sourcedDate: new Date('2024-01-18'),
        experience: 5,
        interviewRounds: [
          {
            round: 1,
            completedDate: new Date('2024-01-22'),
            interviewerName: 'Mike Engineer',
            feedback: 'Strong technical skills',
            score: 8,
            decision: 'NEXT_ROUND',
            summary: 'Good technical foundation, move to behavioral round'
          }
        ],
        assessments: []
      },
      {
        id: 'cand_002', 
        name: 'Bob Wilson',
        email: 'bob@email.com',
        requisitionId: requisition.id,
        requisitionReference: requisition.referenceNumber,
        requisitionTitle: requisition.title,
        currentStage: 'SCREENING',
        stageHistory: [],
        source: 'INDEED',
        sourcedBy: 'Tom Recruiter',
        sourcedDate: new Date('2024-01-20'),
        experience: 3,
        interviewRounds: [],
        assessments: []
      }
    ];

    // Group candidates by stage
    const candidatesByStage: Record<CandidateStage, ConnectedCandidate[]> = {
      'SOURCED': [],
      'SCREENING': [],
      'SCREENED': [],
      'INTERVIEW_R1': [],
      'INTERVIEW_R2': [],
      'INTERVIEW_R3': [],
      'INTERVIEW_R4': [],
      'INTERVIEW_R5': [],
      'ASSESSMENT': [],
      'PROJECT_WORK': [],
      'CASE_STUDY': [],
      'GROUP_DISCUSSION': [],
      'HIRED': [],
      'OFFERED': [],
      'OFFER_ACCEPTED': [],
      'OFFER_REJECTED': [],
      'REJECTED': [],
      'WITHDRAWN': []
    };

    allCandidates.forEach(candidate => {
      candidatesByStage[candidate.currentStage].push(candidate);
    });

    return {
      requisition,
      candidatesByStage
    };
  }

  /**
   * Configure assessment stages for hiring manager
   */
  static getConfigurableAssessments(): Array<{
    type: Assessment['type'];
    name: string;
    description: string;
    estimatedDuration: string;
  }> {
    return [
      {
        type: 'ASSESSMENT',
        name: 'Technical Assessment',
        description: 'Skills-based technical evaluation',
        estimatedDuration: '2-3 hours'
      },
      {
        type: 'PROJECT_WORK',
        name: 'Project Assignment',
        description: 'Real-world project simulation',
        estimatedDuration: '3-5 days'
      },
      {
        type: 'CASE_STUDY',
        name: 'Case Study Analysis',
        description: 'Business problem solving exercise',
        estimatedDuration: '1-2 hours'
      },
      {
        type: 'GROUP_DISCUSSION',
        name: 'Group Discussion',
        description: 'Team collaboration assessment',
        estimatedDuration: '45-60 minutes'
      }
    ];
  }
}

// Export types for use in components
export type { ConnectedRequisition, ConnectedCandidate, CandidateStage, InterviewRound, Assessment, StageHistoryEntry, OfferDetails };




