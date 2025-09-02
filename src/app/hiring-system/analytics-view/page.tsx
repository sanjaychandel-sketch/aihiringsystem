"use client";

import React, { useState, useMemo } from 'react';
import { PageContainer } from '@/components/ui/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Typography } from '@/components/ui/typography';
import { DataGrid } from '@/components/ui/data-grid';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Download as DownloadIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  DollarSign as DollarSignIcon,
  Clock as ClockIcon,
  Users as UsersIcon,
  Target as TargetIcon,
  Award as AwardIcon,
  Calendar as CalendarIcon,
  BarChart3 as BarChart3Icon,
  PieChart as PieChartIcon,
  Activity as ActivityIcon,
  CheckCircle as CheckCircleIcon,
  XCircle as XCircleIcon,
  AlertTriangle as AlertTriangleIcon,
  Filter as FilterIcon
} from 'lucide-react';
import { createColumnHelper, getCoreRowModel, getFilteredRowModel, useReactTable } from '@tanstack/react-table';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import type { Offer, OfferStatus } from '@/types/ats';

// Sample analytics data
const HIRING_METRICS_DATA = [
  { month: 'Jan', applications: 245, shortlisted: 48, interviewed: 24, hired: 8, cost: 45000 },
  { month: 'Feb', applications: 312, shortlisted: 62, interviewed: 31, hired: 12, cost: 52000 },
  { month: 'Mar', applications: 289, shortlisted: 55, interviewed: 28, hired: 9, cost: 48000 },
  { month: 'Apr', applications: 356, shortlisted: 71, interviewed: 35, hired: 14, cost: 58000 },
  { month: 'May', applications: 298, shortlisted: 59, interviewed: 30, hired: 11, cost: 51000 },
  { month: 'Jun', applications: 334, shortlisted: 67, interviewed: 33, hired: 13, cost: 55000 },
];

const PIPELINE_CONVERSION_DATA = [
  { stage: 'Applied', count: 2145, conversion: 100, color: '#94a3b8' },
  { stage: 'Screened', count: 1287, conversion: 60, color: '#3b82f6' },
  { stage: 'Phone Screen', count: 644, conversion: 50, color: '#8b5cf6' },
  { stage: 'Shortlisted', count: 387, conversion: 60, color: '#10b981' },
  { stage: 'Interviewed', count: 193, conversion: 50, color: '#f59e0b' },
  { stage: 'Offered', count: 77, conversion: 40, color: '#ef4444' },
  { stage: 'Hired', count: 46, conversion: 60, color: '#059669' },
];

const SOURCE_EFFECTIVENESS_DATA = [
  { source: 'LinkedIn', candidates: 456, hired: 18, cost: 12500, quality: 85 },
  { source: 'Indeed', candidates: 678, hired: 12, cost: 8900, quality: 72 },
  { source: 'Referrals', candidates: 234, hired: 16, cost: 4800, quality: 92 },
  { source: 'Direct Applications', candidates: 567, hired: 8, cost: 0, quality: 68 },
  { source: 'University Campus', candidates: 123, hired: 5, cost: 15000, quality: 78 },
  { source: 'Naukri.com', candidates: 345, hired: 7, cost: 6700, quality: 74 },
];

// Sample offers data
const SAMPLE_OFFERS: Partial<Offer & { candidateName: string; requisitionTitle: string }>[] = [
  {
    id: 'offer-001',
    candidateName: 'Alice Johnson',
    requisitionTitle: 'Senior Software Engineer',
    offerAmount: 130000,
    currency: 'USD',
    offerDate: new Date('2024-01-20'),
    expiryDate: new Date('2024-01-27'),
    status: 'EXTENDED' as OfferStatus,
    joinDate: new Date('2024-03-01'),
  },
  {
    id: 'offer-002',
    candidateName: 'Bob Smith',
    requisitionTitle: 'Product Manager',
    offerAmount: 145000,
    currency: 'USD',
    offerDate: new Date('2024-01-18'),
    expiryDate: new Date('2024-01-25'),
    status: 'ACCEPTED' as OfferStatus,
    acceptedAt: new Date('2024-01-22'),
    joinDate: new Date('2024-02-15'),
  },
  {
    id: 'offer-003',
    candidateName: 'Carol Davis',
    requisitionTitle: 'Marketing Manager',
    offerAmount: 95000,
    currency: 'USD',
    offerDate: new Date('2024-01-15'),
    expiryDate: new Date('2024-01-22'),
    status: 'DECLINED' as OfferStatus,
    declinedAt: new Date('2024-01-21'),
    declineReason: 'Better offer elsewhere',
  }
];

export default function AnalyticsViewPage() {
  const [offers, setOffers] = useState(SAMPLE_OFFERS);
  const [dateRange, setDateRange] = useState('last-90-days');
  const [department, setDepartment] = useState('all');

  const columnHelper = createColumnHelper<Partial<Offer & { candidateName: string; requisitionTitle: string }>>();

  const offerColumns = useMemo(() => [
    columnHelper.accessor('candidateName', {
      header: 'Candidate',
      cell: ({ getValue, row }) => (
        <div className="space-y-1">
          <Typography variant="subtitle2SemiBold" className="text-slate-900">
            {getValue()}
          </Typography>
          <Typography variant="captionRegular" className="text-slate-500">
            {row.original.requisitionTitle}
          </Typography>
        </div>
      )
    }),

    columnHelper.accessor('offerAmount', {
      header: 'Offer Amount',
      cell: ({ getValue, row }) => {
        const amount = getValue();
        const currency = row.original.currency;
        
        return (
          <Typography variant="body2Medium" className="text-slate-900">
            {currency} {amount?.toLocaleString()}
          </Typography>
        );
      }
    }),

    columnHelper.accessor('status', {
      header: 'Status',
      cell: ({ getValue }) => {
        const status = getValue();
        const statusConfig = {
          'DRAFT': { label: 'Draft', className: 'bg-gradient-to-r from-slate-400 to-slate-500 text-white' },
          'PENDING_APPROVAL': { label: 'Pending Approval', className: 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white' },
          'EXTENDED': { label: 'Extended', className: 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white' },
          'ACCEPTED': { label: 'Accepted', className: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' },
          'DECLINED': { label: 'Declined', className: 'bg-gradient-to-r from-red-500 to-red-600 text-white' },
          'WITHDRAWN': { label: 'Withdrawn', className: 'bg-gradient-to-r from-slate-500 to-slate-600 text-white' },
          'EXPIRED': { label: 'Expired', className: 'bg-gradient-to-r from-red-600 to-red-700 text-white' },
        };
        
        const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['DRAFT'];
        
        return (
          <Badge className={`${config.className} shadow-sm`}>
            {config.label}
          </Badge>
        );
      }
    }),

    columnHelper.accessor('offerDate', {
      header: 'Offer Date',
      cell: ({ getValue }) => {
        const date = getValue();
        return (
          <Typography variant="body2Regular" className="text-slate-700">
            {date ? new Date(date).toLocaleDateString() : 'N/A'}
          </Typography>
        );
      }
    }),

    columnHelper.accessor('expiryDate', {
      header: 'Expires',
      cell: ({ getValue }) => {
        const date = getValue();
        const isExpiringSoon = date && new Date(date) < new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
        
        return (
          <div className={`text-sm ${isExpiringSoon ? 'text-red-600 font-medium' : 'text-slate-600'}`}>
            {date ? new Date(date).toLocaleDateString() : 'N/A'}
            {isExpiringSoon && <AlertTriangleIcon className="w-4 h-4 inline ml-1" />}
          </div>
        );
      }
    }),

    columnHelper.accessor('joinDate', {
      header: 'Join Date',
      cell: ({ getValue }) => {
        const date = getValue();
        return (
          <Typography variant="body2Regular" className="text-slate-700">
            {date ? new Date(date).toLocaleDateString() : 'TBD'}
          </Typography>
        );
      }
    }),

    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm" className="hover:bg-blue-50 hover:text-blue-600">
            View
          </Button>
          <Button variant="ghost" size="sm" className="hover:bg-emerald-50 hover:text-emerald-600">
            Edit
          </Button>
        </div>
      )
    })
  ], []);

  const offerTable = useReactTable({
    data: offers,
    columns: offerColumns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  // Calculate key metrics
  const metrics = useMemo(() => {
    const totalOffers = offers.length;
    const acceptedOffers = offers.filter(o => o.status === 'ACCEPTED').length;
    const declinedOffers = offers.filter(o => o.status === 'DECLINED').length;
    const pendingOffers = offers.filter(o => o.status === 'EXTENDED').length;
    const acceptanceRate = totalOffers > 0 ? (acceptedOffers / totalOffers) * 100 : 0;
    
    const totalBudget = offers.reduce((sum, o) => sum + (o.offerAmount || 0), 0);
    const avgOfferAmount = totalOffers > 0 ? totalBudget / totalOffers : 0;
    
    // Time to hire calculation (mock data)
    const avgTimeToHire = 24; // days
    const costPerHire = 5200; // USD

    return {
      totalOffers,
      acceptedOffers,
      declinedOffers,
      pendingOffers,
      acceptanceRate,
      avgOfferAmount,
      avgTimeToHire,
      costPerHire,
      totalBudget
    };
  }, [offers]);

  return (
    <PageContainer
      title="Analytics & Insights"
      description="Comprehensive hiring analytics and offer management"
      actions={
        <div className="flex items-center space-x-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-30-days">Last 30 days</SelectItem>
              <SelectItem value="last-90-days">Last 90 days</SelectItem>
              <SelectItem value="last-6-months">Last 6 months</SelectItem>
              <SelectItem value="last-year">Last year</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" className="hover:bg-slate-50">
            <FilterIcon className="w-4 h-4 mr-2" />
            Filters
          </Button>
          
          <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105">
            <DownloadIcon className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      }
    >
      <div className="space-y-8">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="offers">Offers</TabsTrigger>
            <TabsTrigger value="costs">Cost Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-emerald-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <Typography variant="body2Medium" className="text-slate-600">Total Hires</Typography>
                      <Typography variant="h2" className="text-slate-900">{metrics.acceptedOffers}</Typography>
                      <div className="flex items-center text-sm">
                        <TrendingUpIcon className="w-3 h-3 text-emerald-600 mr-1" />
                        <span className="text-emerald-600 font-medium">+12%</span>
                        <span className="text-slate-500 ml-1">vs last period</span>
                      </div>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                      <CheckCircleIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-blue-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <Typography variant="body2Medium" className="text-slate-600">Offer Acceptance Rate</Typography>
                      <Typography variant="h2" className="text-slate-900">{metrics.acceptanceRate.toFixed(0)}%</Typography>
                      <div className="flex items-center text-sm">
                        <TrendingUpIcon className="w-3 h-3 text-blue-600 mr-1" />
                        <span className="text-blue-600 font-medium">+5%</span>
                        <span className="text-slate-500 ml-1">vs last period</span>
                      </div>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                      <TargetIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-orange-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <Typography variant="body2Medium" className="text-slate-600">Avg Time to Hire</Typography>
                      <Typography variant="h2" className="text-slate-900">{metrics.avgTimeToHire}</Typography>
                      <div className="flex items-center text-sm">
                        <TrendingDownIcon className="w-3 h-3 text-emerald-600 mr-1" />
                        <span className="text-emerald-600 font-medium">-3 days</span>
                        <span className="text-slate-500 ml-1">improvement</span>
                      </div>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                      <ClockIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-purple-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <Typography variant="body2Medium" className="text-slate-600">Cost per Hire</Typography>
                      <Typography variant="h2" className="text-slate-900">${metrics.costPerHire.toLocaleString()}</Typography>
                      <div className="flex items-center text-sm">
                        <TrendingDownIcon className="w-3 h-3 text-emerald-600 mr-1" />
                        <span className="text-emerald-600 font-medium">-8%</span>
                        <span className="text-slate-500 ml-1">cost reduction</span>
                      </div>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <DollarSignIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Hiring Trends Chart */}
              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
                    <TrendingUpIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Hiring Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={HIRING_METRICS_DATA}>
                      <defs>
                        <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorHired" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'rgba(255, 255, 255, 0.95)',
                          backdropFilter: 'blur(10px)',
                          border: 'none',
                          borderRadius: '12px',
                          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="applications"
                        stroke="#3B82F6"
                        strokeWidth={2}
                        fill="url(#colorApplications)"
                        name="Applications"
                      />
                      <Area
                        type="monotone"
                        dataKey="hired"
                        stroke="#10B981"
                        strokeWidth={2}
                        fill="url(#colorHired)"
                        name="Hired"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Source Effectiveness */}
              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
                    <BarChart3Icon className="w-5 h-5 mr-2 text-emerald-600" />
                    Source Effectiveness
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {SOURCE_EFFECTIVENESS_DATA.map((source) => (
                      <div key={source.source} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700 font-medium">{source.source}</span>
                          <div className="text-right">
                            <span className="text-slate-900 font-medium">{source.hired} hires</span>
                            <span className="text-slate-500 text-sm ml-2">({source.candidates} total)</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Progress value={source.quality} className="flex-1 h-2" />
                          <span className="text-sm text-slate-600 w-12">{source.quality}%</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-500">
                          <span>Quality Score</span>
                          <span>Cost: ${source.cost.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="pipeline" className="space-y-6">
            {/* Pipeline Conversion Funnel */}
            <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
                  <ActivityIcon className="w-5 h-5 mr-2 text-purple-600" />
                  Hiring Pipeline Conversion
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {PIPELINE_CONVERSION_DATA.map((stage, index) => (
                    <div key={stage.stage} className="relative">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-700 font-medium">{stage.stage}</span>
                        <div className="text-right">
                          <span className="text-slate-900 font-medium">{stage.count.toLocaleString()}</span>
                          <span className="text-slate-500 text-sm ml-2">({stage.conversion}%)</span>
                        </div>
                      </div>
                      <div className="relative">
                        <Progress value={stage.conversion} className="h-3" />
                        <div 
                          className="absolute top-0 left-0 h-3 rounded-full opacity-75"
                          style={{ 
                            backgroundColor: stage.color, 
                            width: `${stage.conversion}%` 
                          }}
                        />
                      </div>
                      {index < PIPELINE_CONVERSION_DATA.length - 1 && (
                        <div className="flex justify-center mt-2">
                          <div className="w-0.5 h-4 bg-slate-200"></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Department Performance */}
            <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900">Department Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { dept: 'Engineering', open: 12, filled: 8, rate: 67, trend: 'up' },
                    { dept: 'Product', open: 5, filled: 4, rate: 80, trend: 'up' },
                    { dept: 'Marketing', open: 8, filled: 3, rate: 38, trend: 'down' },
                    { dept: 'Sales', open: 6, filled: 5, rate: 83, trend: 'up' },
                    { dept: 'Design', open: 3, filled: 2, rate: 67, trend: 'stable' },
                    { dept: 'Operations', open: 4, filled: 3, rate: 75, trend: 'up' },
                  ].map((dept) => (
                    <div key={dept.dept} className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <Typography variant="subtitle2SemiBold" className="text-slate-900">
                          {dept.dept}
                        </Typography>
                        <div className={`flex items-center text-sm ${
                          dept.trend === 'up' ? 'text-emerald-600' : 
                          dept.trend === 'down' ? 'text-red-600' : 'text-slate-600'
                        }`}>
                          {dept.trend === 'up' ? <TrendingUpIcon className="w-3 h-3 mr-1" /> : 
                           dept.trend === 'down' ? <TrendingDownIcon className="w-3 h-3 mr-1" /> : 
                           <ActivityIcon className="w-3 h-3 mr-1" />}
                          {dept.rate}%
                        </div>
                      </div>
                      <div className="space-y-1 text-sm text-slate-600">
                        <div className="flex justify-between">
                          <span>Open Positions:</span>
                          <span>{dept.open}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Filled:</span>
                          <span>{dept.filled}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            {/* Recruiter Performance */}
            <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900">Recruiter Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Sarah Johnson', sourced: 45, shortlisted: 18, hired: 6, efficiency: 85, quality: 92 },
                    { name: 'Mike Davis', sourced: 38, shortlisted: 15, hired: 5, efficiency: 78, quality: 88 },
                    { name: 'Lisa Chen', sourced: 52, shortlisted: 22, hired: 8, efficiency: 92, quality: 85 },
                    { name: 'David Park', sourced: 29, shortlisted: 12, hired: 4, efficiency: 75, quality: 90 },
                  ].map((recruiter) => (
                    <div key={recruiter.name} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                      <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {recruiter.name.split(' ').map(n => n.charAt(0)).join('')}
                          </span>
                        </div>
                        <div>
                          <Typography variant="subtitle2SemiBold" className="text-slate-900">
                            {recruiter.name}
                          </Typography>
                          <Typography variant="captionRegular" className="text-slate-600">
                            {recruiter.sourced} sourced • {recruiter.hired} hired
                          </Typography>
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="text-slate-600">Efficiency: <span className="font-medium text-slate-900">{recruiter.efficiency}%</span></span>
                          <span className="text-slate-600">Quality: <span className="font-medium text-slate-900">{recruiter.quality}%</span></span>
                        </div>
                        <Progress value={recruiter.efficiency} className="w-32 h-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Hiring Manager Performance */}
            <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900">Hiring Manager Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: 'John Smith', interviews: 24, avgFeedbackTime: 1.2, offerRate: 42, satisfaction: 4.8 },
                    { name: 'Emily Brown', interviews: 18, avgFeedbackTime: 0.8, offerRate: 38, satisfaction: 4.6 },
                    { name: 'Robert Wilson', interviews: 31, avgFeedbackTime: 2.1, offerRate: 35, satisfaction: 4.2 },
                    { name: 'Amanda Davis', interviews: 22, avgFeedbackTime: 1.5, offerRate: 45, satisfaction: 4.9 },
                  ].map((hm) => (
                    <div key={hm.name} className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                      <Typography variant="subtitle2SemiBold" className="text-slate-900 mb-3">
                        {hm.name}
                      </Typography>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-600">Interviews:</span>
                          <span className="font-medium text-slate-900">{hm.interviews}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Avg Feedback Time:</span>
                          <span className="font-medium text-slate-900">{hm.avgFeedbackTime} days</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Offer Rate:</span>
                          <span className="font-medium text-slate-900">{hm.offerRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Satisfaction:</span>
                          <span className="font-medium text-slate-900">{hm.satisfaction}/5.0</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="offers" className="space-y-6">
            {/* Offer Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-blue-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <Typography variant="body2Medium" className="text-slate-600">Total Offers</Typography>
                      <Typography variant="h2" className="text-slate-900">{metrics.totalOffers}</Typography>
                      <Typography variant="captionRegular" className="text-blue-600">
                        This quarter
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                      <AwardIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-emerald-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <Typography variant="body2Medium" className="text-slate-600">Accepted</Typography>
                      <Typography variant="h2" className="text-slate-900">{metrics.acceptedOffers}</Typography>
                      <Typography variant="captionRegular" className="text-emerald-600">
                        <CheckCircleIcon className="w-3 h-3 inline mr-1" />
                        {metrics.acceptanceRate.toFixed(0)}% rate
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                      <CheckCircleIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-red-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/10 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <Typography variant="body2Medium" className="text-slate-600">Declined</Typography>
                      <Typography variant="h2" className="text-slate-900">{metrics.declinedOffers}</Typography>
                      <Typography variant="captionRegular" className="text-red-600">
                        <XCircleIcon className="w-3 h-3 inline mr-1" />
                        Needs analysis
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                      <XCircleIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-orange-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <Typography variant="body2Medium" className="text-slate-600">Avg Offer</Typography>
                      <Typography variant="h2" className="text-slate-900">
                        ${(metrics.avgOfferAmount / 1000).toFixed(0)}K
                      </Typography>
                      <Typography variant="captionRegular" className="text-orange-600">
                        <DollarSignIcon className="w-3 h-3 inline mr-1" />
                        Market rate
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                      <DollarSignIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Offers Table */}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/50 shadow-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200/50 bg-gradient-to-r from-slate-50 to-indigo-50">
                <Typography variant="subtitle1SemiBold" className="text-slate-900">All Offers</Typography>
              </div>
              <DataGrid
                table={offerTable}
                recordCount={offers.length}
                tableLayout={{
                  headerBackground: true,
                  headerBorder: true,
                  rowBorder: true,
                  stripped: true,
                  headerSticky: true,
                  columnsResizable: true,
                  columnsVisibility: true
                }}
                tableClassNames={{
                  headerSticky: "sticky top-0 z-10 bg-gradient-to-r from-slate-50 to-indigo-50 backdrop-blur-sm border-b border-slate-200/50",
                  bodyRow: "hover:bg-indigo-50/50 transition-colors duration-200 cursor-pointer"
                }}
                onRowClick={(row) => console.log('View offer:', row)}
              />
            </div>
          </TabsContent>

          <TabsContent value="costs" className="space-y-6">
            {/* Cost Analysis */}
            <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900">Cost Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={HIRING_METRICS_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
                      }}
                      formatter={(value) => [`$${value.toLocaleString()}`, 'Cost']}
                    />
                    <Bar dataKey="cost" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Cost per Source */}
            <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900">Cost per Source</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {SOURCE_EFFECTIVENESS_DATA.map((source) => (
                    <div key={source.source} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg">
                      <div>
                        <Typography variant="subtitle2SemiBold" className="text-slate-900">
                          {source.source}
                        </Typography>
                        <Typography variant="captionRegular" className="text-slate-600">
                          {source.candidates} candidates • {source.hired} hired
                        </Typography>
                      </div>
                      <div className="text-right">
                        <Typography variant="body2Medium" className="text-slate-900">
                          ${source.cost.toLocaleString()}
                        </Typography>
                        <Typography variant="captionRegular" className="text-slate-500">
                          ${source.hired > 0 ? Math.round(source.cost / source.hired).toLocaleString() : 0} per hire
                        </Typography>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  );
}
