"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';
import { 
  Settings as SettingsIcon,
  Search as SearchIcon,
  Calendar as CalendarIcon,
  Target as TargetIcon,
  TrendingUp as TrendingUpIcon,
  Award as AwardIcon,
  Clock as ClockIcon,
  DollarSign as DollarSignIcon,
  ArrowRight as ArrowRightIcon,
  Activity as ActivityIcon,
  Users as UsersIcon,
  BarChart3 as BarChart3Icon,
  ClipboardList as ClipboardListIcon,
  UserPlus as UserPlusIcon,
  Plus as PlusIcon,
  Eye as EyeIcon,
  Zap as ZapIcon,
  Shield as ShieldIcon,
  CheckCircle as CheckCircleIcon
} from 'lucide-react';

export default function HiringSystemMainPage() {
  const router = useRouter();

  const navigateToModule = (module: string) => {
    router.push(`/hiring-system/${module}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Typography variant="h1" className="bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                AI Hiring Management System
              </Typography>
              <Typography variant="body1Regular" className="text-slate-600 mt-2">
                Enterprise-grade ATS with intelligent workflows and automation
              </Typography>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                <ActivityIcon className="w-3 h-3 mr-1" />
                System Healthy
              </Badge>
              <Button variant="outline" className="hover:bg-slate-50">
                <SettingsIcon className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6 space-y-8">
        
        {/* System Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-blue-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Typography variant="body2Medium" className="text-slate-600">Active Requisitions</Typography>
                  <Typography variant="h2" className="text-slate-900">0</Typography>
                  <Typography variant="captionRegular" className="text-blue-600">
                    <TrendingUpIcon className="w-3 h-3 inline mr-1" />
                    0 urgent priority
                  </Typography>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <ClipboardListIcon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-emerald-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Typography variant="body2Medium" className="text-slate-600">Candidates in Pipeline</Typography>
                  <Typography variant="h2" className="text-slate-900">0</Typography>
                  <Typography variant="captionRegular" className="text-emerald-600">
                    <UserPlusIcon className="w-3 h-3 inline mr-1" />
                    0 shortlisted today
                  </Typography>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <UsersIcon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-purple-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Typography variant="body2Medium" className="text-slate-600">Interviews This Week</Typography>
                  <Typography variant="h2" className="text-slate-900">0</Typography>
                  <Typography variant="captionRegular" className="text-purple-600">
                    <CalendarIcon className="w-3 h-3 inline mr-1" />
                    0 today
                  </Typography>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <CalendarIcon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-orange-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Typography variant="body2Medium" className="text-slate-600">Offers Extended</Typography>
                  <Typography variant="h2" className="text-slate-900">0</Typography>
                  <Typography variant="captionRegular" className="text-orange-600">
                    <AwardIcon className="w-3 h-3 inline mr-1" />
                    0 pending response
                  </Typography>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <AwardIcon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Connected Hiring Workflow */}
        <div>
          <Typography variant="h2" className="text-slate-900 mb-6">
            🔄 Connected Hiring Workflow
          </Typography>
          <Typography variant="body1Regular" className="text-slate-600 mb-8">
            Each step connects to the next - from requisition creation to offer acceptance
          </Typography>
          
          {/* Row 1: Core Workflow Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Module 1: Requisition Management */}
            <Card 
              className="bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-200/50 hover:border-blue-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 cursor-pointer group"
              onClick={() => navigateToModule('hiring-view')}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-16 w-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <ClipboardListIcon className="w-8 h-8 text-white" />
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="space-y-4">
                  <div>
                    <Typography variant="h3" className="text-slate-900 mb-2">Requisition Management</Typography>
                    <Typography variant="body1Regular" className="text-slate-700 leading-relaxed">
                      Create, manage, and track job requisitions through the complete lifecycle. 
                      Handle role specifications and hiring requirements.
                    </Typography>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-blue-100 text-blue-700 border-blue-200">Create Requisitions</Badge>
                    <Badge className="bg-blue-100 text-blue-700 border-blue-200">Track Progress</Badge>
                    <Badge className="bg-blue-100 text-blue-700 border-blue-200">Manage Roles</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Module 4: Analytics & Offers (Strategic) */}
            <Card 
              className="bg-gradient-to-br from-orange-50 to-red-100 border border-orange-200/50 hover:border-orange-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2 cursor-pointer group"
              onClick={() => navigateToModule('analytics-view')}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-16 w-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <BarChart3Icon className="w-8 h-8 text-white" />
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="space-y-4">
                  <div>
                    <Typography variant="h3" className="text-slate-900 mb-2">Analytics & Offers</Typography>
                    <Typography variant="body1Regular" className="text-slate-700 leading-relaxed">
                      Comprehensive analytics dashboard, offer management, performance metrics, and cost analysis. 
                      Strategic insights for hiring optimization.
                    </Typography>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-orange-100 text-orange-700 border-orange-200">Analytics</Badge>
                    <Badge className="bg-orange-100 text-orange-700 border-orange-200">Offers</Badge>
                    <Badge className="bg-orange-100 text-orange-700 border-orange-200">Insights</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Row 2: Operational Workflows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Module 2: Recruiter Dashboard (Sourcing) */}
            <Card 
              className="bg-gradient-to-br from-emerald-50 to-teal-100 border border-emerald-200/50 hover:border-emerald-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 cursor-pointer group"
              onClick={() => navigateToModule('recruiter-view')}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-16 w-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <SearchIcon className="w-8 h-8 text-white" />
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="space-y-4">
                  <div>
                    <Typography variant="h3" className="text-slate-900 mb-2">Recruiter Dashboard</Typography>
                    <Typography variant="body1Regular" className="text-slate-700 leading-relaxed">
                      Candidate sourcing, resume parsing, screening workflows, and pipeline management. 
                      AI-powered candidate matching and outreach.
                    </Typography>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">Sourcing</Badge>
                    <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">Screening</Badge>
                    <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">AI Matching</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Module 3: Interview Management (Evaluation) */}
            <Card 
              className="bg-gradient-to-br from-purple-50 to-pink-100 border border-purple-200/50 hover:border-purple-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2 cursor-pointer group"
              onClick={() => navigateToModule('hiring-manager-view')}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-16 w-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <CalendarIcon className="w-8 h-8 text-white" />
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="space-y-4">
                  <div>
                    <Typography variant="h3" className="text-slate-900 mb-2">Interview Management</Typography>
                    <Typography variant="body1Regular" className="text-slate-700 leading-relaxed">
                      Interview scheduling, candidate evaluation, feedback collection, and decision workflows. 
                      Multi-round interview coordination.
                    </Typography>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-purple-100 text-purple-700 border-purple-200">Scheduling</Badge>
                    <Badge className="bg-purple-100 text-purple-700 border-purple-200">Feedback</Badge>
                    <Badge className="bg-purple-100 text-purple-700 border-purple-200">Evaluation</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Row 3: Financial Management */}
          <Typography variant="h2" className="text-slate-900 mb-6">
            Financial Management & Control
          </Typography>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Budget Control */}
            <Card 
              className="bg-gradient-to-br from-emerald-50 to-green-100 border border-emerald-200/50 hover:border-emerald-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 cursor-pointer group"
              onClick={() => navigateToModule('budget-control')}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-16 w-16 bg-gradient-to-br from-emerald-600 to-green-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <DollarSignIcon className="w-8 h-8 text-white" />
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="space-y-4">
                  <div>
                    <Typography variant="h3" className="text-slate-900 mb-2">Budget Control</Typography>
                    <Typography variant="body1Regular" className="text-slate-700 leading-relaxed">
                      Monitor hiring budgets, track utilization rates, and manage financial allocations. 
                      Real-time budget analytics and spending oversight.
                    </Typography>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">Budget Tracking</Badge>
                    <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">Utilization</Badge>
                    <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">Financial Reports</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Approval Management */}
            <Card 
              className="bg-gradient-to-br from-yellow-50 to-orange-100 border border-yellow-200/50 hover:border-yellow-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/10 hover:-translate-y-2 cursor-pointer group"
              onClick={() => navigateToModule('approvals')}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-16 w-16 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <CheckCircleIcon className="w-8 h-8 text-white" />
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="space-y-4">
                  <div>
                    <Typography variant="h3" className="text-slate-900 mb-2">Approval Management</Typography>
                    <Typography variant="body1Regular" className="text-slate-700 leading-relaxed">
                      Review and approve requisitions, offers, and budget requests. 
                      Manage approval workflows and delegation chains.
                    </Typography>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">Pending Reviews</Badge>
                    <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">Approval History</Badge>
                    <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">Delegation</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Row 4: Advanced Features */}
          <Typography variant="h2" className="text-slate-900 mb-6">
            Advanced Features & Monitoring
          </Typography>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Module 5: Workflow Automation */}
            <Card 
              className="bg-gradient-to-br from-indigo-50 to-purple-100 border border-indigo-200/50 hover:border-indigo-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 cursor-pointer group"
              onClick={() => navigateToModule('workflows')}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-16 w-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <ZapIcon className="w-8 h-8 text-white" />
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="space-y-4">
                  <div>
                    <Typography variant="h3" className="text-slate-900 mb-2">Workflow Automation</Typography>
                    <Typography variant="body1Regular" className="text-slate-700 leading-relaxed">
                      Intelligent process automation, SLA monitoring, and automated candidate progression. 
                      Configure business rules and triggers.
                    </Typography>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200">Automation</Badge>
                    <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200">SLA Monitor</Badge>
                    <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200">Rules Engine</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Module 6: Quality Dashboard */}
            <Card 
              className="bg-gradient-to-br from-cyan-50 to-blue-100 border border-cyan-200/50 hover:border-cyan-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2 cursor-pointer group"
              onClick={() => navigateToModule('quality-dashboard')}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-16 w-16 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <ShieldIcon className="w-8 h-8 text-white" />
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="space-y-4">
                  <div>
                    <Typography variant="h3" className="text-slate-900 mb-2">Quality Dashboard</Typography>
                    <Typography variant="body1Regular" className="text-slate-700 leading-relaxed">
                      Real-time monitoring of workflow integrity, process compliance, and system health. 
                      End-to-end quality validation.
                    </Typography>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-cyan-100 text-cyan-700 border-cyan-200">Quality Monitor</Badge>
                    <Badge className="bg-cyan-100 text-cyan-700 border-cyan-200">Compliance</Badge>
                    <Badge className="bg-cyan-100 text-cyan-700 border-cyan-200">Health Check</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* System Status Card */}
            <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/50">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center">
                      <ActivityIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <Typography variant="h3" className="text-slate-900">System Status</Typography>
                      <Typography variant="body2Regular" className="text-slate-600">Real-time health monitoring</Typography>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600 text-sm">Workflow Health</span>
                      <Badge className="bg-emerald-100 text-emerald-700">96.8%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600 text-sm">SLA Compliance</span>
                      <Badge className="bg-blue-100 text-blue-700">93.5%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600 text-sm">Automation Success</span>
                      <Badge className="bg-purple-100 text-purple-700">98.9%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600 text-sm">API Response Time</span>
                      <Badge className="bg-emerald-100 text-emerald-700">145ms</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div>
          <Typography variant="h2" className="text-slate-900 mb-6">
            Quick Actions
          </Typography>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Button 
              className="h-auto p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 hover:border-blue-300 text-blue-700 hover:text-blue-800 flex flex-col items-center space-y-3 transition-all duration-200 hover:scale-105"
              variant="outline"
              onClick={() => router.push('/hiring-system/hiring-view/create')}
            >
              <PlusIcon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">Create<br/>Requisition</span>
            </Button>

            <Button 
              className="h-auto p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 hover:border-emerald-300 text-emerald-700 hover:text-emerald-800 flex flex-col items-center space-y-3 transition-all duration-200 hover:scale-105"
              variant="outline"
              onClick={() => router.push('/hiring-system/recruiter-view/add-candidate')}
            >
              <UserPlusIcon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">Add<br/>Candidate</span>
            </Button>

            <Button 
              className="h-auto p-6 bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 hover:border-yellow-300 text-yellow-700 hover:text-yellow-800 flex flex-col items-center space-y-3 transition-all duration-200 hover:scale-105"
              variant="outline"
              onClick={() => navigateToModule('approvals')}
            >
              <CheckCircleIcon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">Review<br/>Approvals</span>
            </Button>

            <Button 
              className="h-auto p-6 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 hover:border-green-300 text-green-700 hover:text-green-800 flex flex-col items-center space-y-3 transition-all duration-200 hover:scale-105"
              variant="outline"
              onClick={() => navigateToModule('budget-control')}
            >
              <DollarSignIcon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">Monitor<br/>Budget</span>
            </Button>

            <Button 
              className="h-auto p-6 bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 hover:border-purple-300 text-purple-700 hover:text-purple-800 flex flex-col items-center space-y-3 transition-all duration-200 hover:scale-105"
              variant="outline"
              onClick={() => navigateToModule('hiring-manager-view')}
            >
              <CalendarIcon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">Schedule<br/>Interview</span>
            </Button>

            <Button 
              className="h-auto p-6 bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 hover:border-orange-300 text-orange-700 hover:text-orange-800 flex flex-col items-center space-y-3 transition-all duration-200 hover:scale-105"
              variant="outline"
              onClick={() => navigateToModule('analytics-view')}
            >
              <BarChart3Icon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">View<br/>Analytics</span>
            </Button>

            <Button 
              className="h-auto p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 hover:border-indigo-300 text-indigo-700 hover:text-indigo-800 flex flex-col items-center space-y-3 transition-all duration-200 hover:scale-105"
              variant="outline"
              onClick={() => navigateToModule('workflows')}
            >
              <ZapIcon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">Manage<br/>Workflows</span>
            </Button>

            <Button 
              className="h-auto p-6 bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-200 hover:border-cyan-300 text-cyan-700 hover:text-cyan-800 flex flex-col items-center space-y-3 transition-all duration-200 hover:scale-105"
              variant="outline"
              onClick={() => navigateToModule('quality-dashboard')}
            >
              <EyeIcon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">Quality<br/>Monitor</span>
            </Button>
          </div>
        </div>

        {/* Recent Activity and Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
            <CardContent className="p-6">
              <Typography variant="h3" className="text-slate-900 mb-4 flex items-center">
                <ActivityIcon className="w-5 h-5 mr-2 text-blue-600" />
                Recent Activity
              </Typography>
              <div className="space-y-4">
                <div className="flex items-center justify-center p-8">
                  <Typography variant="body1Medium" className="text-slate-600">
                    No recent activity - clean slate for testing
                  </Typography>
                </div>
                {[].map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg border border-slate-200/50 hover:border-slate-300/50 transition-all duration-200">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center shadow-sm ${
                      activity.type === 'requisition' ? 'bg-gradient-to-br from-blue-500 to-indigo-500' :
                      activity.type === 'candidate' ? 'bg-gradient-to-br from-emerald-500 to-teal-500' :
                      activity.type === 'interview' ? 'bg-gradient-to-br from-purple-500 to-pink-500' :
                      'bg-gradient-to-br from-orange-500 to-red-500'
                    }`}>
                      <activity.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <Typography variant="body2Medium" className="text-slate-900">{activity.action}</Typography>
                      <Typography variant="captionRegular" className="text-slate-600">{activity.item}</Typography>
                      <Typography variant="captionRegular" className="text-slate-500">{activity.user}</Typography>
                    </div>
                    <Typography variant="captionRegular" className="text-slate-500">{activity.time}</Typography>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Performance */}
          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
            <CardContent className="p-6">
              <Typography variant="h3" className="text-slate-900 mb-4 flex items-center">
                <TargetIcon className="w-5 h-5 mr-2 text-emerald-600" />
                Performance Highlights
              </Typography>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg">
                    <Typography variant="h2" className="text-emerald-600">0</Typography>
                    <Typography variant="captionRegular" className="text-slate-600">Avg Days to Hire</Typography>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                    <Typography variant="h2" className="text-blue-600">0%</Typography>
                    <Typography variant="captionRegular" className="text-slate-600">Offer Accept Rate</Typography>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 text-sm">Pipeline Velocity</span>
                    <span className="text-slate-500 font-medium">0% -</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 text-sm">Cost Efficiency</span>
                    <span className="text-slate-500 font-medium">0% -</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 text-sm">Quality Score</span>
                    <span className="text-slate-500 font-medium">0/10 -</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 text-sm">Automation Rate</span>
                    <span className="text-slate-500 font-medium">0% -</span>
                  </div>
                </div>

                <Button 
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 transition-all duration-200"
                  onClick={() => navigateToModule('analytics-view')}
                >
                  View Detailed Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Information Footer */}
        <Card className="bg-gradient-to-r from-slate-100 to-slate-200 border border-slate-300/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                                  <Typography variant="subtitle1SemiBold" className="text-slate-900">
                    🎉 Enterprise ATS System - Clean Slate for Testing
                  </Typography>
                  <Typography variant="body2Regular" className="text-slate-600 mt-1">
                    All demo data has been removed - ready for your test data input
                  </Typography>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <Typography variant="captionRegular" className="text-slate-500">Database</Typography>
                  <Typography variant="body2Medium" className="text-emerald-600">Clean (0 Records)</Typography>
                </div>
                <div className="h-3 w-3 bg-emerald-500 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}