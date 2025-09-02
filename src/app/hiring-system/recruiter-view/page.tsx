"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/ui/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Typography } from '@/components/ui/typography';
import { DataGrid } from '@/components/ui/data-grid';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  ArrowLeft as ArrowLeftIcon,
  UserPlus as UserPlusIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  Target as TargetIcon,
  TrendingUp as TrendingUpIcon,
  Users as UsersIcon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  Eye as EyeIcon,
  ArrowRight as ArrowRightIcon,
  FileText as FileTextIcon
} from 'lucide-react';
import { createColumnHelper, getCoreRowModel, getFilteredRowModel, useReactTable } from '@tanstack/react-table';
import { RequisitionService, CandidateWorkflowService } from '@/lib/requisition-service';
import type { ConnectedRequisition, ConnectedCandidate, CandidateStage } from '@/lib/requisition-service';

export default function RecruiterDashboardPage() {
  const router = useRouter();
  const [selectedRequisition, setSelectedRequisition] = useState<ConnectedRequisition | null>(null);
  const [openRequisitions, setOpenRequisitions] = useState<ConnectedRequisition[]>([]);
  const [candidatesByStage, setCandidatesByStage] = useState<Record<CandidateStage, ConnectedCandidate[]>>({} as any);
  const [activeTab, setActiveTab] = useState('sourcing');

  useEffect(() => {
    loadOpenRequisitions();
  }, []);

  const loadOpenRequisitions = async () => {
    const requisitions = await RequisitionService.getOpenRequisitions();
    setOpenRequisitions(requisitions);
    
    // Auto-select first requisition
    if (requisitions.length > 0 && !selectedRequisition) {
      selectRequisition(requisitions[0]);
    }
  };

  const selectRequisition = async (requisition: ConnectedRequisition) => {
    setSelectedRequisition(requisition);
    
    // Load candidates for this requisition
    const data = await CandidateWorkflowService.getCandidatesByRequisition(requisition.id);
    setCandidatesByStage(data.candidatesByStage);
  };

  const sourcingCandidates = candidatesByStage['SOURCED'] || [];
  const screeningCandidates = [...(candidatesByStage['SCREENING'] || []), ...(candidatesByStage['SOURCED'] || [])];
  const screenedCandidates = candidatesByStage['SCREENED'] || [];

  return (
    <PageContainer
      title="Recruiter Dashboard"
      description="Source and screen candidates for open requisitions"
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
            className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            onClick={() => router.push(`/hiring-system/recruiter-view/add-candidate${selectedRequisition ? `?req=${selectedRequisition.id}` : ''}`)}
          >
            <UserPlusIcon className="w-4 h-4 mr-2" />
            Source Candidate
          </Button>
        </div>
      }
    >
      <div className="space-y-8">
        
        {/* Requisition Selection */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <Typography variant="h3" className="text-slate-900 mb-2">
                  🎯 Active Requisition
                </Typography>
                <Typography variant="body1Regular" className="text-slate-600">
                  Select a requisition to source and screen candidates
                </Typography>
              </div>
              <div className="flex items-center space-x-4">
                <Select 
                  value={selectedRequisition?.id || ''} 
                  onValueChange={(value) => {
                    const req = openRequisitions.find(r => r.id === value);
                    if (req) selectRequisition(req);
                  }}
                >
                  <SelectTrigger className="w-80 border-blue-200 focus:border-blue-500">
                    <SelectValue placeholder="Select requisition to work on" />
                  </SelectTrigger>
                  <SelectContent>
                    {openRequisitions.map((req) => (
                      <SelectItem key={req.id} value={req.id}>
                        <div className="flex items-center space-x-3">
                          <Badge className="bg-blue-100 text-blue-700">{req.referenceNumber}</Badge>
                          <span>{req.title}</span>
                          <Badge variant="outline">{req.priority}</Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {selectedRequisition && (
              <div className="mt-6 p-4 bg-white/60 rounded-lg border border-blue-200/50">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <Typography variant="body2Medium" className="text-slate-600">Reference</Typography>
                    <Typography variant="h3" className="text-blue-600">{selectedRequisition.referenceNumber}</Typography>
                  </div>
                  <div>
                    <Typography variant="body2Medium" className="text-slate-600">Sourced</Typography>
                    <Typography variant="h3" className="text-slate-900">{selectedRequisition.candidatesSourced}</Typography>
                  </div>
                  <div>
                    <Typography variant="body2Medium" className="text-slate-600">Screened</Typography>
                    <Typography variant="h3" className="text-slate-900">{selectedRequisition.candidatesScreened}</Typography>
                  </div>
                  <div>
                    <Typography variant="body2Medium" className="text-slate-600">In Interview</Typography>
                    <Typography variant="h3" className="text-slate-900">{selectedRequisition.candidatesInInterview}</Typography>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {selectedRequisition ? (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="sourcing">
                Sourcing ({sourcingCandidates.length})
              </TabsTrigger>
              <TabsTrigger value="screening">
                Screening ({screeningCandidates.length})
              </TabsTrigger>
            </TabsList>

            {/* Sourcing Tab */}
            <TabsContent value="sourcing" className="space-y-6">
              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
                      <TargetIcon className="w-5 h-5 mr-2 text-emerald-600" />
                      Sourcing for {selectedRequisition.referenceNumber}
                    </CardTitle>
                    <Button 
                      className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700"
                      onClick={() => router.push(`/hiring-system/recruiter-view/add-candidate?req=${selectedRequisition.id}`)}
                    >
                      <UserPlusIcon className="w-4 h-4 mr-2" />
                      Add Candidate to {selectedRequisition.referenceNumber}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Sourcing Channels */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { channel: 'LinkedIn', count: 8, quality: 85, cost: '$150/hire' },
                        { channel: 'Indeed', count: 4, quality: 72, cost: '$120/hire' },
                        { channel: 'Referrals', count: 3, quality: 92, cost: '$2000/hire' },
                      ].map((source) => (
                        <div key={source.channel} className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg border border-emerald-100">
                          <Typography variant="subtitle2SemiBold" className="text-slate-900 mb-2">
                            {source.channel}
                          </Typography>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-600">Candidates:</span>
                              <span className="text-slate-900 font-medium">{source.count}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Quality:</span>
                              <span className="text-emerald-600 font-medium">{source.quality}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Cost:</span>
                              <span className="text-slate-500">{source.cost}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Sourced Candidates */}
                    <div className="space-y-4">
                      <Typography variant="subtitle1SemiBold" className="text-slate-900">
                        Recently Sourced Candidates
                      </Typography>
                      {sourcingCandidates.length > 0 ? (
                        <div className="space-y-3">
                          {sourcingCandidates.map((candidate) => (
                            <div key={candidate.id} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-emerald-300 transition-colors duration-200">
                              <div className="flex items-center space-x-4">
                                <div className="h-10 w-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                                  <span className="text-white font-semibold text-sm">
                                    {candidate.name.charAt(0)}
                                  </span>
                                </div>
                                <div>
                                  <Typography variant="subtitle2SemiBold" className="text-slate-900">
                                    {candidate.name}
                                  </Typography>
                                  <Typography variant="captionRegular" className="text-slate-600">
                                    {candidate.currentRole} at {candidate.currentCompany} • {candidate.source}
                                  </Typography>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <Badge className="bg-blue-100 text-blue-700">
                                  {candidate.requisitionReference}
                                </Badge>
                                <Button 
                                  size="sm"
                                  variant="outline"
                                  className="border-purple-200 text-purple-700 hover:bg-purple-50"
                                  onClick={() => router.push(`/hiring-system/recruiter-view/ai-analysis?candidate=${candidate.id}&req=${selectedRequisition.id}`)}
                                >
                                  🧠 AI Analysis
                                </Button>
                                <Button 
                                  size="sm"
                                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700"
                                  onClick={() => {
                                    setActiveTab('screening');
                                    // Move candidate to screening stage
                                  }}
                                >
                                  Move to Screening
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 border-2 border-dashed border-emerald-200 rounded-lg">
                          <TargetIcon className="w-12 h-12 mx-auto mb-4 text-emerald-300" />
                          <Typography variant="body1Regular" className="text-slate-600 mb-4">
                            No candidates sourced for {selectedRequisition.referenceNumber} yet
                          </Typography>
                          <Button 
                            className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700"
                            onClick={() => router.push(`/hiring-system/recruiter-view/add-candidate?req=${selectedRequisition.id}`)}
                          >
                            <UserPlusIcon className="w-4 h-4 mr-2" />
                            Source First Candidate
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Screening Tab */}
            <TabsContent value="screening" className="space-y-6">
              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
                                            <SearchIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Screening for {selectedRequisition.referenceNumber}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Screening Pipeline */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* To Be Screened */}
                      <Card className="border border-orange-200 bg-orange-50/50">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm font-medium text-orange-800">
                            To Be Screened ({candidatesByStage['SOURCED']?.length || 0})
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {(candidatesByStage['SOURCED'] || []).map((candidate) => (
                            <div key={candidate.id} className="p-3 bg-white rounded border border-orange-200">
                              <Typography variant="body2Medium" className="text-slate-900">
                                {candidate.name}
                              </Typography>
                              <Typography variant="captionRegular" className="text-slate-600">
                                {candidate.currentRole} • {candidate.source}
                              </Typography>
                              <div className="mt-2 space-y-2">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="w-full border-purple-200 text-purple-700 hover:bg-purple-50"
                                  onClick={() => router.push(`/hiring-system/recruiter-view/ai-analysis?candidate=${candidate.id}&req=${selectedRequisition.id}`)}
                                >
                                  🧠 AI Analysis
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600"
                                  onClick={() => router.push(`/hiring-system/recruiter-view/screen-candidate?candidate=${candidate.id}&req=${selectedRequisition.id}`)}
                                >
                                  Start Screening
                                </Button>
                              </div>
                            </div>
                          ))}
                          {(candidatesByStage['SOURCED'] || []).length === 0 && (
                            <div className="text-center py-4 text-slate-500">
                              <Typography variant="body2Regular">No candidates to screen</Typography>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      {/* In Screening */}
                      <Card className="border border-blue-200 bg-blue-50/50">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm font-medium text-blue-800">
                            In Screening ({candidatesByStage['SCREENING']?.length || 0})
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {(candidatesByStage['SCREENING'] || []).map((candidate) => (
                            <div key={candidate.id} className="p-3 bg-white rounded border border-blue-200">
                              <Typography variant="body2Medium" className="text-slate-900">
                                {candidate.name}
                              </Typography>
                              <Typography variant="captionRegular" className="text-slate-600">
                                Screening in progress...
                              </Typography>
                              <div className="mt-2">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="w-full border-blue-200 text-blue-700 hover:bg-blue-50"
                                  onClick={() => router.push(`/hiring-system/recruiter-view/screen-candidate?candidate=${candidate.id}&req=${selectedRequisition.id}`)}
                                >
                                  Continue Screening
                                </Button>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      {/* Screened - Ready for HM */}
                      <Card className="border border-emerald-200 bg-emerald-50/50">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm font-medium text-emerald-800">
                            Ready for Hiring Manager ({candidatesByStage['SCREENED']?.length || 0})
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {(candidatesByStage['SCREENED'] || []).map((candidate) => (
                            <div key={candidate.id} className="p-3 bg-white rounded border border-emerald-200">
                              <Typography variant="body2Medium" className="text-slate-900">
                                {candidate.name}
                              </Typography>
                              <Typography variant="captionRegular" className="text-slate-600">
                                Score: {candidate.screeningScore}/10
                              </Typography>
                              <div className="mt-2">
                                <Button 
                                  size="sm" 
                                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600"
                                  onClick={() => {
                                    // Move to hiring manager
                                    alert(`${candidate.name} moved to Hiring Manager for ${selectedRequisition.referenceNumber}`);
                                    router.push('/hiring-system/hiring-manager-view');
                                  }}
                                >
                                  <ArrowRightIcon className="w-3 h-3 mr-1" />
                                  Send to Hiring Manager
                                </Button>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </div>

                    {/* Screening Summary */}
                    <Card className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200/50">
                      <CardContent className="p-6">
                        <Typography variant="subtitle1SemiBold" className="text-slate-900 mb-4">
                          📊 Screening Summary for {selectedRequisition.referenceNumber}
                        </Typography>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center">
                            <Typography variant="h2" className="text-blue-600">{selectedRequisition.candidatesSourced}</Typography>
                            <Typography variant="captionRegular" className="text-slate-600">Total Sourced</Typography>
                          </div>
                          <div className="text-center">
                            <Typography variant="h2" className="text-orange-600">{candidatesByStage['SCREENING']?.length || 0}</Typography>
                            <Typography variant="captionRegular" className="text-slate-600">In Screening</Typography>
                          </div>
                          <div className="text-center">
                            <Typography variant="h2" className="text-emerald-600">{candidatesByStage['SCREENED']?.length || 0}</Typography>
                            <Typography variant="captionRegular" className="text-slate-600">Passed Screening</Typography>
                          </div>
                          <div className="text-center">
                            <Typography variant="h2" className="text-purple-600">{selectedRequisition.candidatesInInterview}</Typography>
                            <Typography variant="captionRegular" className="text-slate-600">With Hiring Manager</Typography>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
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
                Please select an open requisition to start sourcing and screening candidates
              </Typography>
              <Button 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700"
                onClick={() => router.push('/hiring-system/hiring-view')}
              >
                View All Requisitions
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </PageContainer>
  );
}