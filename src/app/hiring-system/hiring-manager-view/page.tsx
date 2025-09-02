"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/ui/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Typography } from '@/components/ui/typography';
import { DataGrid } from '@/components/ui/data-grid';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  ArrowLeft as ArrowLeftIcon,
  Calendar as CalendarIcon,
  Users as UsersIcon,
  Star as StarIcon,
  CheckCircle as CheckCircleIcon,
  XCircle as XCircleIcon,
  Clock as ClockIcon,
  Target as TargetIcon,
  FileText as FileTextIcon,
  Briefcase as BriefcaseIcon,
  MessageSquare as MessageSquareIcon,
  Award as AwardIcon,
  ArrowRight as ArrowRightIcon,
  Settings as SettingsIcon
} from 'lucide-react';
import { createColumnHelper, getCoreRowModel, getFilteredRowModel, useReactTable } from '@tanstack/react-table';
import { RequisitionService, CandidateWorkflowService } from '@/lib/requisition-service';
import type { ConnectedRequisition, ConnectedCandidate, CandidateStage } from '@/lib/requisition-service';

export default function HiringManagerDashboard() {
  const router = useRouter();
  const [selectedRequisition, setSelectedRequisition] = useState<ConnectedRequisition | null>(null);
  const [myRequisitions, setMyRequisitions] = useState<ConnectedRequisition[]>([]);
  const [candidatesByStage, setCandidatesByStage] = useState<Record<CandidateStage, ConnectedCandidate[]>>({} as any);
  const [selectedCandidate, setSelectedCandidate] = useState<ConnectedCandidate | null>(null);

  useEffect(() => {
    loadMyRequisitions();
  }, []);

  const loadMyRequisitions = async () => {
    // In production, filter by hiring manager ID
    const allRequisitions = await RequisitionService.getOpenRequisitions();
    const myReqs = allRequisitions; // For demo, show all
    setMyRequisitions(myReqs);
    
    if (myReqs.length > 0 && !selectedRequisition) {
      selectRequisition(myReqs[0]);
    }
  };

  const selectRequisition = async (requisition: ConnectedRequisition) => {
    setSelectedRequisition(requisition);
    
    // Load candidates for this requisition
    const data = await CandidateWorkflowService.getCandidatesByRequisition(requisition.id);
    setCandidatesByStage(data.candidatesByStage);
  };

  // Get candidates in interview/assessment stages
  const interviewCandidates = [
    ...(candidatesByStage['SCREENED'] || []),
    ...(candidatesByStage['INTERVIEW_R1'] || []),
    ...(candidatesByStage['INTERVIEW_R2'] || []),
    ...(candidatesByStage['INTERVIEW_R3'] || []),
    ...(candidatesByStage['INTERVIEW_R4'] || []),
    ...(candidatesByStage['INTERVIEW_R5'] || []),
    ...(candidatesByStage['ASSESSMENT'] || []),
    ...(candidatesByStage['PROJECT_WORK'] || []),
    ...(candidatesByStage['CASE_STUDY'] || []),
    ...(candidatesByStage['GROUP_DISCUSSION'] || [])
  ];

  const hiredCandidates = [
    ...(candidatesByStage['HIRED'] || []),
    ...(candidatesByStage['OFFERED'] || []),
    ...(candidatesByStage['OFFER_ACCEPTED'] || []),
    ...(candidatesByStage['OFFER_REJECTED'] || [])
  ];

  const getStageColor = (stage: CandidateStage) => {
    if (stage.startsWith('INTERVIEW_R')) return 'bg-blue-100 text-blue-700';
    if (['ASSESSMENT', 'PROJECT_WORK', 'CASE_STUDY', 'GROUP_DISCUSSION'].includes(stage)) return 'bg-purple-100 text-purple-700';
    if (stage === 'HIRED') return 'bg-emerald-100 text-emerald-700';
    if (stage === 'OFFERED') return 'bg-orange-100 text-orange-700';
    if (stage === 'OFFER_ACCEPTED') return 'bg-green-100 text-green-700';
    if (stage === 'OFFER_REJECTED') return 'bg-red-100 text-red-700';
    return 'bg-slate-100 text-slate-700';
  };

  const handleMoveCandidate = async (candidate: ConnectedCandidate, newStage: CandidateStage, reason: string) => {
    await RequisitionService.moveCandidateStage(
      candidate.id,
      candidate.currentStage,
      newStage,
      'Hiring Manager',
      reason
    );
    
    // Reload data
    if (selectedRequisition) {
      selectRequisition(selectedRequisition);
    }
  };

  return (
    <PageContainer
      title="Hiring Manager Dashboard"
      description="Manage interview process and candidate evaluation"
      actions={
        <div className="flex items-center space-x-3">
          <Button 
            variant="outline" 
            onClick={() => router.push('/hiring-system')}
            className="hover:bg-slate-50"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <Button 
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            onClick={() => router.push('/hiring-system/hiring-manager-view/schedule-interview')}
          >
            <CalendarIcon className="w-4 h-4 mr-2" />
            Schedule Interview
          </Button>
        </div>
      }
    >
      <div className="space-y-8">

        {/* Requisition Selection */}
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <Typography variant="h3" className="text-slate-900 mb-2">
                  📋 My Requisitions
                </Typography>
                <Typography variant="body1Regular" className="text-slate-600">
                  Select a requisition to manage interviews and assessments
                </Typography>
              </div>
              <div className="flex items-center space-x-4">
                <Select 
                  value={selectedRequisition?.id || ''} 
                  onValueChange={(value) => {
                    const req = myRequisitions.find(r => r.id === value);
                    if (req) selectRequisition(req);
                  }}
                >
                  <SelectTrigger className="w-80 border-purple-200 focus:border-purple-500">
                    <SelectValue placeholder="Select your requisition" />
                  </SelectTrigger>
                  <SelectContent>
                    {myRequisitions.map((req) => (
                      <SelectItem key={req.id} value={req.id}>
                        <div className="flex items-center space-x-3">
                          <Badge className="bg-purple-100 text-purple-700">{req.referenceNumber}</Badge>
                          <span>{req.title}</span>
                          <Badge variant="outline">{req.candidatesInInterview} in interview</Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {selectedRequisition && (
              <div className="mt-6 p-4 bg-white/60 rounded-lg border border-purple-200/50">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                  <div>
                    <Typography variant="body2Medium" className="text-slate-600">Reference</Typography>
                    <Typography variant="h3" className="text-purple-600">{selectedRequisition.referenceNumber}</Typography>
                  </div>
                  <div>
                    <Typography variant="body2Medium" className="text-slate-600">In Interview</Typography>
                    <Typography variant="h3" className="text-slate-900">{selectedRequisition.candidatesInInterview}</Typography>
                  </div>
                  <div>
                    <Typography variant="body2Medium" className="text-slate-600">Hired</Typography>
                    <Typography variant="h3" className="text-emerald-600">{selectedRequisition.candidatesHired}</Typography>
                  </div>
                  <div>
                    <Typography variant="body2Medium" className="text-slate-600">Offered</Typography>
                    <Typography variant="h3" className="text-orange-600">{selectedRequisition.candidatesOffered}</Typography>
                  </div>
                  <div>
                    <Typography variant="body2Medium" className="text-slate-600">Accepted</Typography>
                    <Typography variant="h3" className="text-green-600">{selectedRequisition.candidatesAccepted}</Typography>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {selectedRequisition ? (
          <Tabs defaultValue="candidates" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="candidates">
                Interview Pipeline ({interviewCandidates.length})
              </TabsTrigger>
              <TabsTrigger value="assessments">
                Assessment Configuration
              </TabsTrigger>
              <TabsTrigger value="hired">
                Hired & Offered ({hiredCandidates.length})
              </TabsTrigger>
            </TabsList>

            {/* Interview Pipeline */}
            <TabsContent value="candidates" className="space-y-6">
              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
                    <UsersIcon className="w-5 h-5 mr-2 text-purple-600" />
                    Candidate Evaluation Pipeline - {selectedRequisition.referenceNumber}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {interviewCandidates.length > 0 ? (
                      <div className="space-y-4">
                        {interviewCandidates.map((candidate) => (
                          <CandidateEvaluationCard 
                            key={candidate.id} 
                            candidate={candidate} 
                            onMoveCandidate={handleMoveCandidate}
                            onViewDetails={() => setSelectedCandidate(candidate)}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 border-2 border-dashed border-purple-200 rounded-lg">
                        <UsersIcon className="w-16 h-16 mx-auto mb-4 text-purple-300" />
                        <Typography variant="h3" className="text-slate-900 mb-2">
                          No Candidates in Interview Pipeline
                        </Typography>
                        <Typography variant="body1Regular" className="text-slate-600 mb-6">
                          Candidates will appear here after passing recruiter screening for {selectedRequisition.referenceNumber}
                        </Typography>
                        <Button 
                          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                          onClick={() => router.push('/hiring-system/recruiter-view')}
                        >
                          Check Recruiter Pipeline
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Assessment Configuration */}
            <TabsContent value="assessments" className="space-y-6">
              <AssessmentConfigurationCard requisition={selectedRequisition} />
            </TabsContent>

            {/* Hired & Offered */}
            <TabsContent value="hired" className="space-y-6">
              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
                    <AwardIcon className="w-5 h-5 mr-2 text-emerald-600" />
                    Hired & Offered Candidates - {selectedRequisition.referenceNumber}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {hiredCandidates.length > 0 ? (
                    <div className="space-y-4">
                      {hiredCandidates.map((candidate) => (
                        <div key={candidate.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border border-emerald-200">
                          <div className="flex items-center space-x-4">
                            <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-full flex items-center justify-center">
                              <CheckCircleIcon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <Typography variant="subtitle1SemiBold" className="text-slate-900">
                                {candidate.name}
                              </Typography>
                              <Typography variant="body2Regular" className="text-slate-600">
                                {candidate.currentRole} • Stage: {candidate.currentStage}
                              </Typography>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Badge className={getStageColor(candidate.currentStage)}>
                              {candidate.currentStage.replace('_', ' ')}
                            </Badge>
                            {candidate.currentStage === 'HIRED' && (
                              <Button 
                                size="sm"
                                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700"
                                onClick={() => {
                                  // Auto-trigger offer creation
                                  handleMoveCandidate(candidate, 'OFFERED', 'Moving to offer stage');
                                }}
                              >
                                Create Offer
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-slate-500">
                      <AwardIcon className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                      <Typography variant="body1Regular">
                        No hired candidates yet for {selectedRequisition.referenceNumber}
                      </Typography>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        ) : (
          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
            <CardContent className="p-12 text-center">
              <FileTextIcon className="w-16 h-16 mx-auto mb-6 text-slate-300" />
              <Typography variant="h3" className="text-slate-900 mb-4">
                No Requisition Selected
              </Typography>
              <Typography variant="body1Regular" className="text-slate-600 mb-6">
                Please select one of your requisitions to manage interviews and assessments
              </Typography>
              <Button 
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                onClick={() => router.push('/hiring-system/hiring-view')}
              >
                View My Requisitions
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </PageContainer>
  );
}

// Candidate Evaluation Card Component
function CandidateEvaluationCard({ 
  candidate, 
  onMoveCandidate, 
  onViewDetails 
}: { 
  candidate: ConnectedCandidate; 
  onMoveCandidate: (candidate: ConnectedCandidate, newStage: CandidateStage, reason: string) => void;
  onViewDetails: () => void;
}) {
  const [nextAction, setNextAction] = useState<string>('');

  const getCurrentStageInfo = () => {
    const stage = candidate.currentStage;
    
    if (stage === 'SCREENED') {
      return { 
        title: 'Ready for Interview Round 1', 
        color: 'border-blue-200 bg-blue-50',
        nextOptions: ['INTERVIEW_R1']
      };
    }
    
    if (stage.startsWith('INTERVIEW_R')) {
      const roundNum = parseInt(stage.replace('INTERVIEW_R', ''));
      return {
        title: `Interview Round ${roundNum} ${candidate.interviewRounds[roundNum - 1]?.completedDate ? 'Completed' : 'Scheduled'}`,
        color: 'border-purple-200 bg-purple-50',
        nextOptions: roundNum < 5 ? [`INTERVIEW_R${roundNum + 1}`, 'ASSESSMENT', 'PROJECT_WORK', 'CASE_STUDY', 'GROUP_DISCUSSION', 'HIRED'] : ['ASSESSMENT', 'PROJECT_WORK', 'CASE_STUDY', 'GROUP_DISCUSSION', 'HIRED']
      };
    }
    
    if (['ASSESSMENT', 'PROJECT_WORK', 'CASE_STUDY', 'GROUP_DISCUSSION'].includes(stage)) {
      return {
        title: `${stage.replace('_', ' ')} ${candidate.assessments.find(a => a.type === stage)?.completedDate ? 'Completed' : 'In Progress'}`,
        color: 'border-indigo-200 bg-indigo-50',
        nextOptions: ['INTERVIEW_R1', 'INTERVIEW_R2', 'INTERVIEW_R3', 'INTERVIEW_R4', 'INTERVIEW_R5', 'ASSESSMENT', 'PROJECT_WORK', 'CASE_STUDY', 'GROUP_DISCUSSION', 'HIRED'].filter(opt => opt !== stage)
      };
    }
    
    return { title: stage, color: 'border-slate-200 bg-slate-50', nextOptions: [] };
  };

  const stageInfo = getCurrentStageInfo();

  return (
    <Card className={`border ${stageInfo.color} hover:shadow-lg transition-all duration-200`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">
                {candidate.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <Typography variant="subtitle1SemiBold" className="text-slate-900">
                  {candidate.name}
                </Typography>
                <Badge className="bg-purple-100 text-purple-700">
                  {candidate.requisitionReference}
                </Badge>
              </div>
              <Typography variant="body2Regular" className="text-slate-600 mb-3">
                {candidate.currentRole} at {candidate.currentCompany} • {candidate.experience} years exp
              </Typography>
              
              <div className="space-y-2">
                <Typography variant="body2Medium" className="text-slate-800">
                  Current Stage: {stageInfo.title}
                </Typography>
                
                {/* Interview Progress */}
                {candidate.interviewRounds.length > 0 && (
                  <div className="space-y-1">
                    <Typography variant="captionRegular" className="text-slate-600">Interview Progress:</Typography>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((round) => {
                        const roundData = candidate.interviewRounds.find(r => r.round === round);
                        return (
                          <div 
                            key={round}
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                              roundData?.completedDate 
                                ? roundData.decision === 'NEXT_ROUND' || roundData.decision === 'MOVE_TO_ASSESSMENT'
                                  ? 'bg-emerald-500 text-white'
                                  : 'bg-red-500 text-white'
                                : candidate.currentStage === `INTERVIEW_R${round}`
                                  ? 'bg-blue-500 text-white'
                                  : 'bg-slate-200 text-slate-500'
                            }`}
                          >
                            R{round}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col space-y-3">
            <Button 
              size="sm" 
              variant="outline"
              onClick={onViewDetails}
              className="hover:bg-purple-50"
            >
              <EyeIcon className="w-3 h-3 mr-1" />
              View Details
            </Button>
            
            {stageInfo.nextOptions.length > 0 && (
              <div className="space-y-2">
                <Select value={nextAction} onValueChange={setNextAction}>
                  <SelectTrigger className="w-40 text-xs">
                    <SelectValue placeholder="Next Action" />
                  </SelectTrigger>
                  <SelectContent>
                    {stageInfo.nextOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option.replace('_', ' ')}
                      </SelectItem>
                    ))}
                    <SelectItem value="REJECT">Reject Candidate</SelectItem>
                  </SelectContent>
                </Select>
                
                {nextAction && (
                  <Button 
                    size="sm"
                    className={`w-full ${
                      nextAction === 'REJECT' 
                        ? 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700'
                        : nextAction === 'HIRED'
                          ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white hover:from-emerald-600 hover:to-green-600'
                          : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600'
                    }`}
                    onClick={() => {
                      const reason = nextAction === 'REJECT' ? 'Rejected by hiring manager' : 
                                   nextAction === 'HIRED' ? 'All evaluations passed successfully' :
                                   `Moved to ${nextAction.replace('_', ' ')}`;
                      onMoveCandidate(candidate, nextAction as CandidateStage, reason);
                      setNextAction('');
                    }}
                  >
                    {nextAction === 'REJECT' ? 'Reject' : 
                     nextAction === 'HIRED' ? 'Mark as Hired' :
                     `Move to ${nextAction.replace('_', ' ')}`}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Assessment Configuration Component
function AssessmentConfigurationCard({ requisition }: { requisition: ConnectedRequisition }) {
  const [enabledAssessments, setEnabledAssessments] = useState({
    ASSESSMENT: true,
    PROJECT_WORK: false,
    CASE_STUDY: true,
    GROUP_DISCUSSION: false
  });

  const assessmentOptions = [
    { type: 'ASSESSMENT', name: 'Technical Assessment', description: 'Skills-based technical evaluation', duration: '2-3 hours' },
    { type: 'PROJECT_WORK', name: 'Project Assignment', description: 'Real-world project simulation', duration: '3-5 days' },
    { type: 'CASE_STUDY', name: 'Case Study Analysis', description: 'Business problem solving exercise', duration: '1-2 hours' },
    { type: 'GROUP_DISCUSSION', name: 'Group Discussion', description: 'Team collaboration assessment', duration: '45-60 minutes' }
  ];

  return (
    <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
          <SettingsIcon className="w-5 h-5 mr-2 text-indigo-600" />
          Assessment Configuration for {requisition.referenceNumber}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <Typography variant="body1Regular" className="text-slate-600">
            Configure which assessment stages candidates should go through for this requisition. 
            These can be mixed between interview rounds as needed.
          </Typography>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {assessmentOptions.map((assessment) => (
              <Card key={assessment.type} className="border border-slate-200 hover:border-indigo-300 transition-colors duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <Typography variant="subtitle1SemiBold" className="text-slate-900 mb-2">
                        {assessment.name}
                      </Typography>
                      <Typography variant="body2Regular" className="text-slate-600 mb-2">
                        {assessment.description}
                      </Typography>
                      <Typography variant="captionRegular" className="text-slate-500">
                        Duration: {assessment.duration}
                      </Typography>
                    </div>
                    <Checkbox
                      checked={enabledAssessments[assessment.type as keyof typeof enabledAssessments]}
                      onCheckedChange={(checked) => 
                        setEnabledAssessments(prev => ({
                          ...prev,
                          [assessment.type]: checked
                        }))
                      }
                    />
                  </div>
                  
                  {enabledAssessments[assessment.type as keyof typeof enabledAssessments] && (
                    <Badge className="bg-indigo-100 text-indigo-700">
                      Enabled for {requisition.referenceNumber}
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="flex justify-end">
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700">
              Save Assessment Configuration
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}