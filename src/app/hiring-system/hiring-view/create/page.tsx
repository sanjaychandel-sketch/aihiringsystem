"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/ui/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Typography } from '@/components/ui/typography';
import { 
  ArrowLeft as ArrowLeftIcon,
  Save as SaveIcon,
  X as XIcon
} from 'lucide-react';

export default function CreateRequisitionPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    role: '',
    function: '',
    location: '',
    priority: '',
    hireType: '',
    costAmount: '',
    costCurrency: 'USD',
    hiringManagerId: '',
    jobDescription: '',
    requiredSkills: '',
    targetJoinDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - in production, this would call the API
    console.log('Creating requisition:', formData);
    
    // Show success message and navigate back
    alert('Requisition created successfully!');
    router.push('/hiring-system/hiring-view');
  };

  const handleCancel = () => {
    router.push('/hiring-system/hiring-view');
  };

  return (
    <PageContainer
      title="Create New Requisition"
      description="Create a new job requisition with complete details and approval workflow"
      actions={
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={handleCancel}>
            <XIcon className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <SaveIcon className="w-4 h-4 mr-2" />
            Create Requisition
          </Button>
        </div>
      }
    >
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Back Navigation */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={handleCancel}
            className="hover:bg-slate-50 text-slate-600 hover:text-slate-800"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Back to Hiring Management
          </Button>
        </div>

        <Card className="bg-white/95 backdrop-blur-sm border border-slate-200/50 shadow-lg overflow-visible">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200/50">
            <CardTitle className="text-xl font-bold text-slate-900">Requisition Details</CardTitle>
          </CardHeader>
          <CardContent className="p-8 overflow-visible">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Information */}
              <div className="space-y-6">
                <Typography variant="h3" className="text-slate-900 border-b border-slate-200 pb-2">
                  Basic Information
                </Typography>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="role">Role Title *</Label>
                    <Input
                      id="role"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      placeholder="e.g., Senior Software Engineer"
                      className="border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="function">Department *</Label>
                    <select 
                      value={formData.function}
                      onChange={(e) => setFormData({ ...formData, function: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 bg-white"
                      required
                    >
                      <option value="">Select department</option>
                      <option value="ENGINEERING">Engineering</option>
                      <option value="PRODUCT">Product</option>
                      <option value="MARKETING">Marketing</option>
                      <option value="SALES">Sales</option>
                      <option value="CUSTOMER_SUCCESS">Customer Success</option>
                      <option value="FINANCE_LEGAL">Finance & Legal</option>
                      <option value="PEOPLE_CULTURE">People & Culture</option>
                      <option value="OPERATIONS_STRATEGY">Operations & Strategy</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority *</Label>
                    <select 
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 bg-white"
                      required
                    >
                      <option value="">Select priority</option>
                      <option value="P0_VERY_CRITICAL">P0 - Very Critical</option>
                      <option value="P1_CRITICAL">P1 - Critical</option>
                      <option value="P2_HIGH">P2 - High</option>
                      <option value="P3_MEDIUM">P3 - Medium</option>
                      <option value="P4_LOW">P4 - Low</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hireType">Employment Type *</Label>
                    <select 
                      value={formData.hireType}
                      onChange={(e) => setFormData({ ...formData, hireType: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 bg-white"
                      required
                    >
                      <option value="">Select employment type</option>
                      <option value="FULL_TIME">Full Time</option>
                      <option value="CONTRACT">Contract</option>
                      <option value="INTERN">Intern</option>
                      <option value="CONSULTANT">Consultant</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <select 
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 bg-white"
                      required
                    >
                      <option value="">Select location</option>
                      <option value="REMOTE">Remote</option>
                      <option value="US">United States</option>
                      <option value="INDIA">India</option>
                      <option value="CANADA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="HYBRID">Hybrid</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="targetJoinDate">Target Join Date</Label>
                    <Input
                      id="targetJoinDate"
                      type="date"
                      value={formData.targetJoinDate}
                      onChange={(e) => setFormData({ ...formData, targetJoinDate: e.target.value })}
                      className="border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                    />
                  </div>
                </div>
              </div>

              {/* Budget Information */}
              <div className="space-y-6">
                <Typography variant="h3" className="text-slate-900 border-b border-slate-200 pb-2">
                  Budget Information
                </Typography>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="costAmount">Budget Amount *</Label>
                    <div className="flex space-x-2">
                      <select 
                        value={formData.costCurrency}
                        onChange={(e) => setFormData({ ...formData, costCurrency: e.target.value })}
                        className="w-24 px-2 py-2 border border-slate-200 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 bg-white"
                      >
                        <option value="USD">USD</option>
                        <option value="INR">INR</option>
                        <option value="EUR">EUR</option>
                        <option value="GBP">GBP</option>
                        <option value="CAD">CAD</option>
                      </select>
                      <Input
                        type="number"
                        value={formData.costAmount}
                        onChange={(e) => setFormData({ ...formData, costAmount: e.target.value })}
                        placeholder="120000"
                        className="flex-1 border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hiringManagerId">Hiring Manager *</Label>
                    <Input
                      id="hiringManagerId"
                      value={formData.hiringManagerId}
                      onChange={(e) => setFormData({ ...formData, hiringManagerId: e.target.value })}
                      placeholder="Enter hiring manager name"
                      className="border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Job Details */}
              <div className="space-y-6">
                <Typography variant="h3" className="text-slate-900 border-b border-slate-200 pb-2">
                  Job Details
                </Typography>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="jobDescription">Job Description *</Label>
                    <Textarea
                      id="jobDescription"
                      value={formData.jobDescription}
                      onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
                      placeholder="Detailed job description, responsibilities, and requirements..."
                      className="min-h-[150px] border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requiredSkills">Required Skills (comma-separated) *</Label>
                    <Input
                      id="requiredSkills"
                      value={formData.requiredSkills}
                      onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
                      placeholder="React, TypeScript, Node.js, PostgreSQL"
                      className="border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-slate-200">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleCancel}
                  className="hover:bg-slate-50"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <SaveIcon className="w-4 h-4 mr-2" />
                  Create Requisition
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
