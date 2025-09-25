import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  IndianRupee, 
  Building, 
  Calendar, 
  Users,
  Bookmark,
  BookmarkCheck,
  CheckCircle,
  Send,
  X,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useProfileStore } from '@/store/profile-store';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import internshipsData from '@/data/internships.json';

export function InternshipDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [isBookmarked, setIsBookmarked] = useState(false);
  
  const { applications, applyToInternship, updateApplicationStatus, isLoading, error } = useProfileStore();
  const { toast } = useToast();
  
  const internship = internshipsData.find(i => i.id === parseInt(id || '0'));
  
  const hasApplied = applications.some(
    app => app.internship_id === id?.toString()
  );

  useEffect(() => {
    if (!internship) {
      navigate('/dashboard');
    }
  }, [internship, navigate]);

  const handleApply = async () => {
    if (!coverLetter.trim()) {
      toast({
        title: "Cover letter required",
        description: "Please write a cover letter explaining your interest.",
        variant: "destructive"
      });
      return;
    }

    try {
      await applyToInternship(internship, coverLetter, additionalInfo);
      setShowApplicationModal(false);
      setCoverLetter('');
      setAdditionalInfo('');
      toast({
        title: "Application submitted!",
        description: "Your application has been sent successfully. We'll notify you about updates.",
      });
    } catch (error: any) {
      toast({
        title: "Application failed",
        description: error.message || "Failed to submit application. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleConfirmPlacement = async () => {
    const application = applications.find(app => app.internship_id === id?.toString());
    if (application && application.status === 'selected') {
      try {
        await updateApplicationStatus(application._id, 'placed');
        toast({
          title: "Placement confirmed!",
          description: "Welcome to your internship! You'll receive further instructions via email.",
        });
      } catch (error) {
        toast({
          title: "Failed to confirm placement",
          description: "Please try again or contact support.",
          variant: "destructive"
        });
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'remote':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'hybrid':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'on-site':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (!internship) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Internship not found</h1>
          <Button onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        {/* Back Button */}
        <section className="px-4 sm:px-6 lg:px-8 mb-6">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
        </section>

        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 mb-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              {/* Image Header */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={internship.image}
                  alt={internship.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Floating Info */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Badge className={`${getTypeColor(internship.type)} mb-2`}>
                        {internship.type}
                      </Badge>
                      <h1 className="text-3xl font-bold text-white mb-2">
                        {internship.title}
                      </h1>
                      <div className="flex items-center text-white/90">
                        <Building className="h-4 w-4 mr-2" />
                        <span className="font-medium">{internship.ministry}</span>
                      </div>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsBookmarked(!isBookmarked)}
                      className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="h-5 w-5" />
                      ) : (
                        <Bookmark className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Quick Info */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-slate-600">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">{internship.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">{internship.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <IndianRupee className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">{internship.stipend}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="h-4 w-4 text-red-600" />
                    <span className="text-sm">Due {formatDate(internship.deadline)}</span>
                  </div>
                </div>

                {/* Application Button */}
                <div className="flex gap-4 mb-8">
                  {(() => {
                    const application = applications.find(app => app.internship_id === id?.toString());
                    
                    if (!application) {
                      return (
                        <Button
                          onClick={() => setShowApplicationModal(true)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 h-12"
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Apply Now
                        </Button>
                      );
                    }

                    switch (application.status) {
                      case 'applied':
                      case 'under_review':
                        return (
                          <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium">
                            <Clock className="h-5 w-5" />
                            Application {application.status === 'applied' ? 'Submitted' : 'Under Review'}
                          </div>
                        );
                      case 'shortlisted':
                        return (
                          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium">
                            <CheckCircle className="h-5 w-5" />
                            Shortlisted - Awaiting Interview
                          </div>
                        );
                      case 'interview':
                        return (
                          <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-medium">
                            <Users className="h-5 w-5" />
                            Interview Scheduled
                          </div>
                        );
                      case 'selected':
                        return (
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg font-medium">
                              <CheckCircle className="h-5 w-5" />
                              Selected for Internship!
                            </div>
                            <Button
                              onClick={handleConfirmPlacement}
                              disabled={isLoading}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 h-10"
                            >
                              {isLoading ? (
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              ) : (
                                <CheckCircle className="h-4 w-4 mr-2" />
                              )}
                              Confirm Placement
                            </Button>
                          </div>
                        );
                      case 'placed':
                        return (
                          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-200 text-emerald-800 rounded-lg font-medium">
                            <CheckCircle className="h-5 w-5" />
                            Placement Confirmed - Welcome Aboard! 🎉
                          </div>
                        );
                      case 'rejected':
                        return (
                          <div className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium">
                            <X className="h-5 w-5" />
                            Application Not Selected
                          </div>
                        );
                      case 'withdrawn':
                        return (
                          <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium">
                            <X className="h-5 w-5" />
                            Application Withdrawn
                          </div>
                        );
                      default:
                        return (
                          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium">
                            <CheckCircle className="h-5 w-5" />
                            Application Submitted
                          </div>
                        );
                    }
                  })()}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Details Grid */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>About this Internship</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 leading-relaxed">
                    {internship.description}
                  </p>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2">Skills Required:</h4>
                      <div className="flex flex-wrap gap-2">
                        {internship.skills.map(skill => (
                          <Badge key={skill} variant="outline">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2">Eligibility:</h4>
                      <ul className="list-disc list-inside text-slate-700 space-y-1">
                        <li>Currently enrolled in a recognized university/college</li>
                        <li>Minimum GPA of 3.0 or equivalent</li>
                        <li>Strong communication skills</li>
                        <li>Ability to work in a government environment</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Company Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Ministry Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">{internship.ministry}</h4>
                    <p className="text-sm text-slate-600">Government of India</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Location</h4>
                    <p className="text-sm text-slate-600">{internship.location}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Posted</h4>
                    <p className="text-sm text-slate-600">{formatDate(internship.posted)}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Application Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Application Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Applications</span>
                    <span className="font-medium">45+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Response Rate</span>
                    <span className="font-medium">78%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Avg. Response Time</span>
                    <span className="font-medium">3-5 days</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Application Modal */}
      <Dialog open={showApplicationModal} onOpenChange={setShowApplicationModal}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Apply for {internship.title}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                Cover Letter *
              </label>
              <Textarea
                placeholder="Tell us why you're interested in this internship and what makes you a good fit..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={6}
                className="resize-none"
              />
              <p className="text-xs text-slate-500 mt-1">
                Minimum 100 characters required
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                Additional Information (Optional)
              </label>
              <Textarea
                placeholder="Any additional information you'd like to share..."
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
                {error}
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowApplicationModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleApply}
                disabled={isLoading || coverLetter.length < 100}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Send className="h-4 w-4 mr-2" />
                )}
                Submit Application
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}