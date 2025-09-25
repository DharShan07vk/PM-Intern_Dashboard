import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  MapPin, 
  Building, 
  Clock, 
  ChevronRight, 
  Filter,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  Award,
  Eye,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/store/auth-store';
import { useProfileStore } from '@/store/profile-store';
import { useNotificationStore } from '@/store/notification-store';
import { ApplicationTimeline, TimelineEvent } from '@/components/ApplicationTimeline';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import internshipsData from '@/data/internships.json';

const statusConfig = {
  applied: { color: 'blue', icon: Clock, label: 'Applied' },
  under_review: { color: 'yellow', icon: AlertCircle, label: 'Under Review' },
  shortlisted: { color: 'green', icon: CheckCircle, label: 'Shortlisted' },
  interview: { color: 'purple', icon: AlertCircle, label: 'Interview' },
  selected: { color: 'emerald', icon: Award, label: 'Selected' },
  placed: { color: 'emerald', icon: Award, label: 'Placed' },
  rejected: { color: 'red', icon: XCircle, label: 'Rejected' },
  withdrawn: { color: 'gray', icon: XCircle, label: 'Withdrawn' },
};

export function ApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApplication, setSelectedApplication] = useState<string | null>(null);
  
  const { user } = useAuthStore();
  const { applications, loadApplications, withdrawApplication } = useProfileStore();
  const { addNotification } = useNotificationStore();

  useEffect(() => {
    if (user) {
      loadApplications();
    }
  }, [user, loadApplications]);

  // Filter applications
  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.internship_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.ministry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Get internship details
  const getInternshipDetails = (internshipId: string) => {
    return internshipsData.find(i => i.id.toString() === internshipId);
  };

  // Generate timeline events for an application
  const generateTimelineEvents = (application: any): TimelineEvent[] => {
    const events: TimelineEvent[] = [
      {
        id: '1',
        status: 'applied',
        title: 'Application Submitted',
        description: 'Your application has been successfully submitted and is being processed.',
        date: new Date(application.applied_at),
        completed: true
      }
    ];

    // Add status-specific events
    if (['under_review', 'shortlisted', 'interview', 'selected', 'placed', 'rejected'].includes(application.status)) {
      events.push({
        id: '2',
        status: 'under_review',
        title: 'Application Under Review',
        description: 'Your application is being reviewed by the recruitment team.',
        date: new Date(application.updated_at),
        completed: true
      });
    }

    if (['shortlisted', 'interview', 'selected', 'placed'].includes(application.status)) {
      events.push({
        id: '3',
        status: 'shortlisted',
        title: 'Application Shortlisted',
        description: 'Congratulations! You have been shortlisted for the next round.',
        date: new Date(application.updated_at),
        completed: application.status !== 'shortlisted'
      });
    }

    if (['interview', 'selected', 'placed'].includes(application.status)) {
      events.push({
        id: '4',
        status: 'interview',
        title: 'Interview Scheduled',
        description: 'You have been called for an interview. Check your email for details.',
        date: new Date(application.updated_at),
        completed: application.status !== 'interview'
      });
    }

    if (['selected', 'placed'].includes(application.status)) {
      events.push({
        id: '5',
        status: 'selected',
        title: 'Selected for Internship',
        description: 'Congratulations! You have been selected for this internship.',
        date: new Date(application.updated_at),
        completed: application.status !== 'selected'
      });
    }

    if (application.status === 'placed') {
      events.push({
        id: '6',
        status: 'placed',
        title: 'Placement Confirmed',
        description: 'Your internship placement has been confirmed. Welcome aboard!',
        date: new Date(application.updated_at),
        completed: true
      });
    }

    if (application.status === 'rejected') {
      events.push({
        id: 'rejected',
        status: 'rejected',
        title: 'Application Not Selected',
        description: 'Unfortunately, your application was not selected this time. Keep applying!',
        date: new Date(application.updated_at),
        completed: true
      });
    }

    return events;
  };

  const handleWithdrawApplication = async (applicationId: string) => {
    try {
      await withdrawApplication(applicationId);
      addNotification({
        title: 'Application Withdrawn',
        message: 'Your application has been successfully withdrawn.',
        type: 'success'
      });
    } catch (error) {
      addNotification({
        title: 'Error',
        message: 'Failed to withdraw application. Please try again.',
        type: 'error'
      });
    }
  };

  // Get unique statuses for filter
  const uniqueStatuses = [...new Set(applications.map(app => app.status))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        {/* Header */}
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold text-slate-900 mb-4">
                My Applications
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Track your internship applications and their current status
              </p>
            </motion.div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="px-4 sm:px-6 lg:px-8 mb-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100"
            >
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input
                    placeholder="Search applications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                
                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Statuses</option>
                  {uniqueStatuses.map(status => (
                    <option key={status} value={status}>
                      {statusConfig[status as keyof typeof statusConfig]?.label || status}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                <Filter className="h-4 w-4" />
                <span>Showing {filteredApplications.length} of {applications.length} applications</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Applications Grid */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {filteredApplications.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="max-w-md mx-auto">
                  <Search className="h-16 w-16 mx-auto mb-4 text-slate-300" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    No applications found
                  </h3>
                  <p className="text-slate-600 mb-6">
                    {applications.length === 0 
                      ? "You haven't applied to any internships yet."
                      : "No applications match your current filters."
                    }
                  </p>
                  <Link to="/dashboard">
                    <Button>Browse Internships</Button>
                  </Link>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AnimatePresence>
                  {filteredApplications.map((application, index) => {
                    const internship = getInternshipDetails(application.internship_id);
                    const config = statusConfig[application.status as keyof typeof statusConfig];
                    const timelineEvents = generateTimelineEvents(application);
                    const isSelected = selectedApplication === application._id;
                    
                    return (
                      <motion.div
                        key={application._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ delay: index * 0.05 }}
                        className={`${isSelected ? 'lg:col-span-2' : ''}`}
                      >
                        <Card className="glass-card hover:shadow-lg transition-all duration-300">
                          <CardHeader>
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <CardTitle className="text-lg font-semibold text-slate-900 mb-2">
                                  {application.internship_title}
                                </CardTitle>
                                <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                                  <div className="flex items-center gap-1">
                                    <Building className="w-4 h-4" />
                                    {application.ministry}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    {application.location}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    Applied {new Date(application.applied_at).toLocaleDateString()}
                                  </div>
                                </div>
                                <Badge 
                                  variant="secondary" 
                                  className={`bg-${config.color}-100 text-${config.color}-700 border-${config.color}-200`}
                                >
                                  <config.icon className="w-3 h-3 mr-1" />
                                  {config.label}
                                </Badge>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => setSelectedApplication(
                                    isSelected ? null : application._id
                                  )}
                                >
                                  <Eye className="w-4 h-4 mr-1" />
                                  {isSelected ? 'Hide' : 'View'} Timeline
                                </Button>
                                
                                {['applied', 'under_review'].includes(application.status) && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleWithdrawApplication(application._id)}
                                    className="text-red-600 border-red-200 hover:bg-red-50"
                                  >
                                    <Trash2 className="w-4 h-4 mr-1" />
                                    Withdraw
                                  </Button>
                                )}
                              </div>
                            </div>
                          </CardHeader>
                          
                          <AnimatePresence>
                            {isSelected && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                              >
                                <CardContent className="pt-0">
                                  <div className="border-t border-slate-200 pt-6">
                                    <h4 className="font-semibold text-slate-900 mb-4">
                                      Application Timeline
                                    </h4>
                                    <ApplicationTimeline 
                                      events={timelineEvents} 
                                      currentStatus={application.status} 
                                    />
                                  </div>
                                </CardContent>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </Card>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}