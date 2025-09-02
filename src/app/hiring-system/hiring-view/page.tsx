"use client";

import React, { useState, useEffect } from 'react';
import { PageContainer } from '@/components/ui/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Typography } from '@/components/ui/typography';
import { DataGrid } from '@/components/ui/data-grid';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';
import { Textarea } from '@/components/ui/textarea';
import { 
  Plus as PlusIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  Download as DownloadIcon,
  AlertTriangle as AlertTriangleIcon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  DollarSign as DollarSignIcon,
  Users as UsersIcon,
  Briefcase as BriefcaseIcon
} from 'lucide-react';
import { createColumnHelper, getCoreRowModel, getFilteredRowModel, useReactTable } from '@tanstack/react-table';
import type { Requisition, Priority, HireType, RequisitionStatus, Location, FunctionArea, Currency } from '@/types/ats';

// No sample data - clean slate for testing
const SAMPLE_REQUISITIONS: Partial<Requisition>[] = [];

export default function HiringViewPage() {
  const router = useRouter();
  const [requisitions, setRequisitions] = useState(SAMPLE_REQUISITIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const columnHelper = createColumnHelper<Partial<Requisition>>();

  const columns = React.useMemo(() => [
    columnHelper.accessor('id', {
      header: 'Req ID',
      cell: ({ getValue }) => (
        <Typography variant="body2Medium" className="text-blue-600 font-mono">
          {getValue()?.substring(0, 8)}
        </Typography>
      )
    }),

    columnHelper.accessor('role', {
      header: 'Role',
      cell: ({ getValue, row }) => (
        <div className="space-y-1">
          <Typography variant="subtitle2SemiBold" className="text-slate-900">
            {getValue()}
          </Typography>
          <Typography variant="captionRegular" className="text-slate-500">
            {row.original.function?.replace('_', ' & ')}
          </Typography>
        </div>
      )
    }),

    columnHelper.accessor('priority', {
      header: 'Priority',
      cell: ({ getValue }) => {
        const priority = getValue();
        const priorityConfig = {
          'P0_VERY_CRITICAL': { label: 'P0 - Critical', className: 'bg-gradient-to-r from-red-600 to-red-700 text-white' },
          'P1_CRITICAL': { label: 'P1 - High', className: 'bg-gradient-to-r from-orange-500 to-red-500 text-white' },
          'P2_HIGH': { label: 'P2 - Medium', className: 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white' },
          'P3_MEDIUM': { label: 'P3 - Low', className: 'bg-gradient-to-r from-slate-400 to-slate-500 text-white' },
        };
        
        const config = priorityConfig[priority as keyof typeof priorityConfig] || priorityConfig['P3_MEDIUM'];
        
        return (
          <Badge className={`${config.className} shadow-sm transition-all duration-200`}>
            {config.label}
          </Badge>
        );
      }
    }),

    columnHelper.accessor('reqStatus', {
      header: 'Status',
      cell: ({ getValue }) => {
        const status = getValue();
        const statusConfig = {
          'OPEN': { label: 'Open', className: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' },
          'HOLD': { label: 'On Hold', className: 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white' },
          'OFFERED': { label: 'Offered', className: 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white' },
          'JOINED': { label: 'Joined', className: 'bg-gradient-to-r from-green-600 to-emerald-600 text-white' },
          'CANCELLED': { label: 'Cancelled', className: 'bg-gradient-to-r from-slate-400 to-slate-500 text-white' },
        };
        
        const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['OPEN'];
        
        return (
          <Badge className={`${config.className} shadow-sm`}>
            {config.label}
          </Badge>
        );
      }
    }),

    columnHelper.accessor('costAmount', {
      header: 'Budget',
      cell: ({ getValue, row }) => {
        const amount = getValue();
        const currency = row.original.costCurrency;
        
        return (
          <div className="text-right">
            <Typography variant="body2Medium" className="text-slate-900">
              {currency} {amount?.toLocaleString()}
            </Typography>
            <Typography variant="captionRegular" className="text-slate-500">
              {row.original.hireType?.replace('_', ' ')}
            </Typography>
          </div>
        );
      }
    }),

    columnHelper.accessor('location', {
      header: 'Location',
      cell: ({ getValue }) => (
        <Typography variant="body2Regular" className="text-slate-700">
          {getValue()?.replace('_', ' ')}
        </Typography>
      )
    }),

    columnHelper.accessor('targetJoinDate', {
      header: 'Target Join',
      cell: ({ getValue }) => {
        const date = getValue();
        const isUrgent = date && new Date(date) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        
        return (
          <div className={`text-sm ${isUrgent ? 'text-red-600 font-medium' : 'text-slate-600'}`}>
            {date ? new Date(date).toLocaleDateString() : 'TBD'}
            {isUrgent && <AlertTriangleIcon className="w-4 h-4 inline ml-1" />}
          </div>
        );
      }
    }),

    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="hover:bg-blue-50 hover:text-blue-600">
            View
          </Button>
          <Button variant="ghost" size="sm" className="hover:bg-emerald-50 hover:text-emerald-600">
            Edit
          </Button>
          <Button variant="ghost" size="sm" className="hover:bg-purple-50 hover:text-purple-600">
            Clone
          </Button>
        </div>
      )
    })
  ], []);

  const table = useReactTable({
    data: requisitions,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  // Dashboard metrics
  const metrics = React.useMemo(() => {
    const open = requisitions.filter(r => r.reqStatus === 'OPEN').length;
    const critical = requisitions.filter(r => r.priority === 'P0_VERY_CRITICAL' || r.priority === 'P1_CRITICAL').length;
    const totalBudget = requisitions.reduce((sum, r) => sum + (r.costAmount || 0), 0);
    const avgBudget = totalBudget / requisitions.length;

    return {
      totalRequisitions: requisitions.length,
      openRequisitions: open,
      criticalRequisitions: critical,
      totalBudget,
      avgBudget
    };
  }, [requisitions]);

  return (
    <PageContainer
      title="Hiring Management"
      description="Complete requisition lifecycle management and budget tracking"
      actions={
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="hover:bg-slate-50">
            <DownloadIcon className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button 
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            onClick={() => router.push('/hiring-system/hiring-view/create')}
          >
            <PlusIcon className="w-4 h-4 mr-2" />
            Create Requisition
          </Button>
        </div>
      }
    >
      <div className="space-y-8">
        {/* Key Metrics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-blue-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Typography variant="body2Medium" className="text-slate-600">Total Requisitions</Typography>
                  <Typography variant="h2" className="text-slate-900">{metrics.totalRequisitions}</Typography>
                  <Typography variant="captionRegular" className="text-emerald-600">
                    <CheckCircleIcon className="w-3 h-3 inline mr-1" />
                    {metrics.openRequisitions} active
                  </Typography>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <BriefcaseIcon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-orange-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Typography variant="body2Medium" className="text-slate-600">Critical Priority</Typography>
                  <Typography variant="h2" className="text-slate-900">{metrics.criticalRequisitions}</Typography>
                  <Typography variant="captionRegular" className="text-orange-600">
                    <AlertTriangleIcon className="w-3 h-3 inline mr-1" />
                    Needs attention
                  </Typography>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <AlertTriangleIcon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-emerald-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Typography variant="body2Medium" className="text-slate-600">Total Budget</Typography>
                  <Typography variant="h2" className="text-slate-900">
                    ${(metrics.totalBudget / 1000).toFixed(0)}K
                  </Typography>
                  <Typography variant="captionRegular" className="text-slate-500">
                    Avg: ${(metrics.avgBudget / 1000).toFixed(0)}K
                  </Typography>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <DollarSignIcon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 hover:border-purple-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Typography variant="body2Medium" className="text-slate-600">Avg Time to Fill</Typography>
                  <Typography variant="h2" className="text-slate-900">24</Typography>
                  <Typography variant="captionRegular" className="text-slate-500">
                    <ClockIcon className="w-3 h-3 inline mr-1" />
                    days
                  </Typography>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <ClockIcon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <Input
                    placeholder="Search requisitions by role, department, or hiring manager..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="OPEN">Open</SelectItem>
                    <SelectItem value="HOLD">On Hold</SelectItem>
                    <SelectItem value="OFFERED">Offered</SelectItem>
                    <SelectItem value="JOINED">Joined</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" className="hover:bg-blue-50 hover:border-blue-300">
                  <FilterIcon className="w-4 h-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Requisitions Data Grid */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/50 shadow-lg overflow-hidden">
          <DataGrid
            table={table}
            recordCount={requisitions.length}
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
              headerSticky: "sticky top-0 z-10 bg-gradient-to-r from-slate-50 to-blue-50 backdrop-blur-sm border-b border-slate-200/50",
              bodyRow: "hover:bg-blue-50/50 transition-colors duration-200 cursor-pointer"
            }}
            onRowClick={(row) => console.log('View requisition:', row)}
          />
        </div>
      </div>
    </PageContainer>
  );
}
