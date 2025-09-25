import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  BookOpen, 
  Briefcase, 
  Settings,
  Search,
  Filter,
  MapPin,
  Clock,
  Building,
  IndianRupee,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useAuthStore } from '@/store/auth-store';
import { useProfileStore } from '@/store/profile-store';
import InternshipCard from '@/components/InternshipCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import internshipsData from '@/data/internships.json';

const quickStats = [
  { label: 'Available Internships', value: '120+', icon: Briefcase, color: 'blue' },
  { label: 'Applications Sent', value: '0', icon: BookOpen, color: 'green' },
  { label: 'Profile Completion', value: '85%', icon: User, color: 'purple' },
  { label: 'Success Rate', value: '78%', icon: Star, color: 'orange' },
];

export function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMinistry, setSelectedMinistry] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  
  const { user, logout } = useAuthStore();
  const { profile, loadProfile, applications, loadApplications } = useProfileStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      loadProfile();
      loadApplications();
    }
  }, [user, loadProfile, loadApplications]);

  // Filter internships
  const filteredInternships = internshipsData.filter(internship => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.ministry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMinistry = selectedMinistry === 'all' || internship.ministry === selectedMinistry;
    const matchesLocation = selectedLocation === 'all' || internship.location === selectedLocation;
    
    return matchesSearch && matchesMinistry && matchesLocation;
  });

  // Get unique ministries and locations for filters
  const ministries = [...new Set(internshipsData.map(i => i.ministry))];
  const locations = [...new Set(internshipsData.map(i => i.location))];

  // Update stats based on actual data
  const updatedStats = quickStats.map(stat => {
    if (stat.label === 'Applications Sent') {
      return { ...stat, value: applications.length.toString() };
    }
    if (stat.label === 'Available Internships') {
      return { ...stat, value: internshipsData.length.toString() };
    }
    return stat;
  });

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      
      <main className="pt-20 pb-16">
        {/* Welcome Header */}
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6"
            >
              <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">
                  Welcome back, {user?.name || 'Student'}! 👋
                </h1>
                <p className="text-slate-600 text-lg">
                  Ready to explore exciting internship opportunities?
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <Link to="/profile">
                  <Button variant="outline" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    View Profile
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  onClick={handleLogout}
                  className="text-red-600 border-red-200 hover:bg-red-50"
                >
                  Logout
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Profile Completion Alert */}
        {profile && profile.profile_complete === 'incomplete' && (
          <section className="px-4 sm:px-6 lg:px-8 mb-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-center gap-4"
              >
                <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-medium text-yellow-800">Complete Your Profile</h3>
                  <p className="text-sm text-yellow-700">
                    Complete your profile to increase your chances of getting selected for internships.
                  </p>
                </div>
                <Link to="/profile/setup">
                  <Button variant="outline" size="sm" className="border-yellow-300 text-yellow-700 hover:bg-yellow-100">
                    Complete Now
                  </Button>
                </Link>
              </motion.div>
            </div>
          </section>
        )}

        {/* Quick Stats */}
        <section className="px-4 sm:px-6 lg:px-8 mb-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {updatedStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card hover:scale-105 transition-transform">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-${stat.color}-100`}>
                          <stat.icon className={`h-5 w-5 text-${stat.color}-600`} />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                          <p className="text-sm text-slate-600">{stat.label}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Navigation */}
        <section className="px-4 sm:px-6 lg:px-8 mb-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex gap-4">
              <Link to="/applications">
                <Button variant="outline" className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  View My Applications ({applications.length})
                </Button>
              </Link>
            </div>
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
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Find Your Perfect Internship
              </h2>
              
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input
                    placeholder="Search internships by title or ministry..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                
                {/* Ministry Filter */}
                <select
                  value={selectedMinistry}
                  onChange={(e) => setSelectedMinistry(e.target.value)}
                  className="px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Ministries</option>
                  {ministries.map(ministry => (
                    <option key={ministry} value={ministry}>{ministry}</option>
                  ))}
                </select>
                
                {/* Location Filter */}
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Locations</option>
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
              
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                <Filter className="h-4 w-4" />
                <span>Showing {filteredInternships.length} of {internshipsData.length} internships</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Internships Grid */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredInternships.map((internship, index) => {
                  const hasApplied = applications.some(
                    app => app.internship_id === internship.id.toString()
                  );
                  
                  return (
                    <motion.div
                      key={internship.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <InternshipCard
                        internship={internship}
                        hasApplied={hasApplied}
                        onClick={() => navigate(`/internship/${internship.id}`)}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
            
            {filteredInternships.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="max-w-md mx-auto">
                  <Search className="h-16 w-16 mx-auto mb-4 text-slate-300" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    No internships found
                  </h3>
                  <p className="text-slate-600 mb-6">
                    Try adjusting your search terms or filters to find more opportunities.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedMinistry('all');
                      setSelectedLocation('all');
                    }}
                  >
                    Clear All Filters
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}