import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap,
  Briefcase,
  Code,
  Edit3,
  FileText,
  Calendar,
  Building,
  CheckCircle,
  Clock,
  XCircle,
  Award,
  ExternalLink,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthStore } from '@/store/auth-store';
import { useProfileStore, InternshipApplication } from '@/store/profile-store';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const statusConfig = {
  applied: { 
    color: 'bg-blue-100 text-blue-700 border-blue-200', 
    icon: Clock,
    label: 'Applied'
  },
  under_review: { 
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200', 
    icon: FileText,
    label: 'Under Review'
  },
  selected: { 
    color: 'bg-green-100 text-green-700 border-green-200', 
    icon: CheckCircle,
    label: 'Selected'
  },
  rejected: { 
    color: 'bg-red-100 text-red-700 border-red-200', 
    icon: XCircle,
    label: 'Rejected'
  },
  placed: { 
    color: 'bg-purple-100 text-purple-700 border-purple-200', 
    icon: Award,
    label: 'Placed'
  }
};

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');
  const { user } = useAuthStore();
  const { profile, applications, loadProfile, loadApplications, isLoading } = useProfileStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      loadProfile();
      loadApplications();
    }
  }, [user, loadProfile, loadApplications]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const ApplicationCard = ({ application }: { application: InternshipApplication }) => {
    const config = statusConfig[application.status];
    const StatusIcon = config.icon;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">
              {application.internship_title}
            </h3>
            <div className="flex items-center text-slate-600 text-sm mb-2">
              <Building className="h-4 w-4 mr-1" />
              <span>{application.ministry}</span>
              <span className="mx-2">•</span>
              <MapPin className="h-4 w-4 mr-1" />
              <span>{application.location}</span>
            </div>
          </div>
          <Badge className={`${config.color} flex items-center gap-1`}>
            <StatusIcon className="h-3 w-3" />
            {config.label}
          </Badge>
        </div>

        <div className="space-y-2 text-sm text-slate-600 mb-4">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            <span>Applied on {formatDate(application.applied_at)}</span>
          </div>
          {application.updated_at !== application.applied_at && (
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>Last updated {formatDate(application.updated_at)}</span>
            </div>
          )}
        </div>

        <div className="border-t pt-4">
          <p className="text-sm text-slate-700 mb-3 font-medium">Cover Letter:</p>
          <p className="text-sm text-slate-600 line-clamp-3">
            {application.cover_letter}
          </p>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(`/internship/${application.internship_id}`)}
            className="text-blue-600 hover:text-blue-700"
          >
            <ExternalLink className="h-4 w-4 mr-1" />
            View Details
          </Button>
          
          {application.status === 'selected' && (
            <Badge className="bg-green-50 text-green-700 border-green-200">
              🎉 Congratulations!
            </Badge>
          )}
        </div>
      </motion.div>
    );
  };

  if (isLoading && !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-sm text-slate-600">Loading your profile...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        {/* Profile Header */}
        <section className="px-4 sm:px-6 lg:px-8 mb-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <User className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-white mb-1">
                        {profile?.name || user?.name || 'Student'}
                      </h1>
                      <p className="text-blue-100 mb-2">
                        {user?.email}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge 
                          className={
                            profile?.profile_complete === 'complete' 
                              ? 'bg-green-500/20 text-green-100 border-green-400/50' 
                              : 'bg-yellow-500/20 text-yellow-100 border-yellow-400/50'
                          }
                        >
                          {profile?.profile_complete === 'complete' ? 'Profile Complete' : 'Profile Incomplete'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <Link to="/profile/setup">
                    <Button variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Profile Content */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 lg:w-96">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="applications">
                  Applications ({applications.length})
                </TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Personal Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Personal Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {profile?.phone && (
                        <div className="flex items-center gap-3">
                          <Phone className="h-4 w-4 text-slate-500" />
                          <span>{profile.phone}</span>
                        </div>
                      )}
                      {profile?.address && (
                        <div className="flex items-start gap-3">
                          <MapPin className="h-4 w-4 text-slate-500 mt-0.5" />
                          <span className="text-sm">{profile.address}</span>
                        </div>
                      )}
                      {profile?.date_of_birth && (
                        <div className="flex items-center gap-3">
                          <Calendar className="h-4 w-4 text-slate-500" />
                          <span>{formatDate(profile.date_of_birth)}</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Education */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="h-5 w-5" />
                        Education
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {profile?.college && (
                        <div>
                          <p className="font-medium text-slate-900">{profile.college}</p>
                          {profile.degree && (
                            <p className="text-sm text-slate-600">{profile.degree}</p>
                          )}
                          {profile.year_of_study && (
                            <p className="text-sm text-slate-500">{profile.year_of_study}</p>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Skills */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Code className="h-5 w-5" />
                        Skills
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {profile?.skills?.map(skill => (
                          <Badge key={skill} variant="outline">
                            {skill}
                          </Badge>
                        )) || (
                          <p className="text-slate-500 text-sm">No skills added yet</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Experience */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Briefcase className="h-5 w-5" />
                        Experience
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {profile?.experience?.length ? (
                        profile.experience.map(exp => (
                          <div key={exp.id} className="border-l-4 border-blue-200 pl-4">
                            <h4 className="font-medium text-slate-900">{exp.position}</h4>
                            <p className="text-sm text-slate-600">{exp.company}</p>
                            <p className="text-xs text-slate-500">{exp.duration}</p>
                            <p className="text-sm text-slate-700 mt-1">{exp.description}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-slate-500 text-sm">No experience added yet</p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="applications" className="space-y-6">
                {applications.length > 0 ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-semibold text-slate-900">
                        Your Applications ({applications.length})
                      </h2>
                      <div className="flex gap-2">
                        {Object.entries(statusConfig).map(([status, config]) => {
                          const count = applications.filter(app => app.status === status).length;
                          if (count === 0) return null;
                          return (
                            <Badge key={status} className={config.color}>
                              {config.label}: {count}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                    
                    <div className="grid gap-6">
                      {applications
                        .sort((a, b) => new Date(b.applied_at).getTime() - new Date(a.applied_at).getTime())
                        .map(application => (
                          <ApplicationCard 
                            key={application._id} 
                            application={application} 
                          />
                        ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="max-w-md mx-auto">
                      <FileText className="h-16 w-16 mx-auto mb-4 text-slate-300" />
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">
                        No applications yet
                      </h3>
                      <p className="text-slate-600 mb-6">
                        Start exploring internships and submit your first application.
                      </p>
                      <Button
                        onClick={() => navigate('/dashboard')}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Browse Internships
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="settings" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium text-slate-900">Profile Completion</h4>
                        <p className="text-sm text-slate-600">
                          Complete your profile to increase your chances of selection
                        </p>
                      </div>
                      <Link to="/profile/setup">
                        <Button variant="outline">
                          Edit Profile
                        </Button>
                      </Link>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium text-slate-900">Account Information</h4>
                        <p className="text-sm text-slate-600">
                          View and manage your account details
                        </p>
                      </div>
                      <Button variant="outline" disabled>
                        Coming Soon
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}