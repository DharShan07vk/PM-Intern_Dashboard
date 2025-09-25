import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  CheckCircle, 
  Users, 
  BookOpen, 
  Award,
  Zap,
  Shield,
  Globe,
  Target,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Hero from '@/components/Hero';
import InternshipCard from '@/components/InternshipCard';
import { animationVariants, useViewportAnimation, useMagneticButton } from '@/hooks/useAnimations';
import internshipsData from '@/data/internships.json';

const HomePage: React.FC = () => {
  const { ref: aboutRef, controls: aboutControls } = useViewportAnimation();
  const { ref: internshipsRef, controls: internshipsControls } = useViewportAnimation();
  const { ref: featuresRef, controls: featuresControls } = useViewportAnimation();
  const { ref: ctaRef, controls: ctaControls } = useViewportAnimation();
  const { buttonRef: ctaButtonRef, style: ctaButtonStyle } = useMagneticButton();

  const features = [
    {
      icon: Zap,
      title: 'Fast-Track Career',
      description: 'Accelerate your career with direct access to government ministries and senior officials.',
      color: 'text-yellow-500'
    },
    {
      icon: Shield,
      title: 'Secure Future',
      description: 'Build a stable foundation with comprehensive mentorship and skill development programs.',
      color: 'text-green-500'
    },
    {
      icon: Globe,
      title: 'National Impact',
      description: 'Contribute to policies and initiatives that shape India\'s future and benefit millions.',
      color: 'text-blue-500'
    },
    {
      icon: Target,
      title: 'Focused Learning',
      description: 'Gain specialized knowledge in your field through structured learning modules.',
      color: 'text-purple-500'
    },
    {
      icon: TrendingUp,
      title: 'Growth Opportunities',
      description: 'Access exclusive networking events and career advancement opportunities.',
      color: 'text-red-500'
    },
    {
      icon: Award,
      title: 'Recognition',
      description: 'Receive official certificates and recommendations that boost your professional profile.',
      color: 'text-orange-500'
    }
  ];

  const benefits = [
    'Direct mentorship from senior government officials',
    'Hands-on experience with real policy challenges',
    'Comprehensive skill development programs',
    'Networking with like-minded professionals',
    'Official certification upon completion',
    'Pathway to permanent government positions'
  ];

  const stats = [
    { value: '2,500+', label: 'Active Interns', change: '+15%' },
    { value: '94%', label: 'Success Rate', change: '+8%' },
    { value: '25+', label: 'Partner Ministries', change: '+3%' },
    { value: '₹28K', label: 'Avg. Stipend', change: '+12%' }
  ];

  // Get featured internships (first 3)
  const featuredInternships = internshipsData.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section ref={aboutRef} className="py-20 bg-gradient-mesh-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            animate={aboutControls}
            variants={animationVariants.stagger}
            className="text-center space-y-16"
          >
            {/* Section Header */}
            <div className="space-y-6">
              <motion.div
                variants={animationVariants.slideDown}
                className="inline-flex items-center space-x-2 glass bg-white/50 backdrop-blur-md px-4 py-2 rounded-full"
              >
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">About the Program</span>
              </motion.div>

              <div className="space-y-4">
                <motion.h2
                  variants={animationVariants.slideUp}
                  className="text-4xl lg:text-5xl font-bold text-gray-900"
                >
                  Empowering Tomorrow's
                    Government Leaders
                </motion.h2>

                <motion.p
                  variants={animationVariants.slideUp}
                  className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
                >
                  The Prime Minister's Internship Program is India's flagship initiative to 
                  nurture young talent and provide them with unparalleled exposure to 
                  governance, policy-making, and public service.
                </motion.p>
              </div>
            </div>

            {/* Stats Grid */}
            <motion.div
              variants={animationVariants.stagger}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={animationVariants.scaleIn}
                  className="relative group"
                >
                  <div className="glass bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:shadow-xl transition-all duration-500 neuro-light">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                        <span className="text-green-500 text-sm font-medium">{stat.change}</span>
                      </div>
                      <p className="text-gray-600 font-medium">{stat.label}</p>
                    </div>
                    
                    {/* Hover glow effect */}
                    <motion.div
                      className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur -z-10"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 0.2 }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Benefits Grid */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Benefits List */}
              <motion.div
                variants={animationVariants.slideLeft}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-gray-900">
                    Why Choose PM Internships?
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our program offers unique opportunities that you won't find anywhere else. 
                    Here's what makes us special:
                  </p>
                </div>

                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.li
                      key={benefit}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                      className="flex items-start space-x-3"
                    >
                      <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 leading-relaxed">{benefit}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Visual Element */}
              <motion.div
                variants={animationVariants.slideUp}
                className="relative flex justify-center"
              >
                <div className="relative w-96 h-96 rounded-full overflow-hidden shadow-2xl">
                  <img
                    src="/assests/imagewhy.png"
                    alt="Government building"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-full" />
                  
                  {/* Floating badge */}
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 2, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="absolute top-6 left-6 glass bg-white/90 backdrop-blur-md px-4 py-2 rounded-full"
                  >
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            animate={featuresControls}
            variants={animationVariants.stagger}
            className="space-y-16"
          >
            {/* Section Header */}
            <div className="text-center space-y-6">
              <motion.div
                variants={animationVariants.slideDown}
                className="inline-flex items-center space-x-2 glass bg-primary/10 backdrop-blur-md px-4 py-2 rounded-full"
              >
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Program Features</span>
              </motion.div>

              <motion.h2
                variants={animationVariants.slideUp}
                className="text-4xl lg:text-5xl font-bold text-gray-900"
              >
                Everything You Need to
                <span className="">
                  Excel in Government
                </span>
              </motion.h2>
            </div>

            {/* Features Grid */}
            <motion.div
              variants={animationVariants.staggerFast}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={animationVariants.scaleIn}
                  whileHover={{ y: -8 }}
                  className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
                >
                  <div className="space-y-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className={`w-7 h-7 ${feature.color}`} />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur -z-10"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.1 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Internships Section */}
      <section ref={internshipsRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            animate={internshipsControls}
            variants={animationVariants.stagger}
            className="space-y-16"
          >
            {/* Section Header */}
            <div className="text-center space-y-6">
              <motion.div
                variants={animationVariants.slideDown}
                className="inline-flex items-center space-x-2 glass bg-secondary/10 backdrop-blur-md px-4 py-2 rounded-full"
              >
                <Award className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium text-secondary">Featured Opportunities</span>
              </motion.div>

              <div className="space-y-4">
                <motion.h2
                  variants={animationVariants.slideUp}
                  className="text-4xl lg:text-5xl font-bold text-gray-900"
                >
                  Start Your Journey with
                  
                    Top Internships
                 </motion.h2>

                <motion.p
                  variants={animationVariants.slideUp}
                  className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
                >
                  Explore hand-picked internship opportunities across various government 
                  ministries and departments. Each role offers unique learning experiences 
                  and career growth potential.
                </motion.p>
              </div>
            </div>

            {/* Internships Grid */}
            <motion.div
              variants={animationVariants.stagger}
              className="grid lg:grid-cols-3 gap-8"
            >
              {featuredInternships.map((internship, index) => (
                <InternshipCard
                  key={internship.id}
                  internship={internship}
                  index={index}
                />
              ))}
            </motion.div>

            {/* View All Button */}
            <motion.div
              variants={animationVariants.slideUp}
              className="text-center"
            >
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 group"
                asChild
              >
                <Link to="/internships" className="flex items-center space-x-2">
                  <span>View All Internships</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section ref={ctaRef} className="py-20 gradient-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            animate={ctaControls}
            variants={animationVariants.stagger}
            className="text-center space-y-12"
          >
            <div className="space-y-6">
              <motion.h2
                variants={animationVariants.slideUp}
                className="text-4xl lg:text-5xl font-bold text-white"
              >
                Ready to Transform
                <span className="block">Your Career?</span>
              </motion.h2>

              <motion.p
                variants={animationVariants.slideUp}
                className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
              >
                Join thousands of ambitious students who are already making a difference 
                in India's governance. Your journey to impact starts here.
              </motion.p>
            </div>

            <motion.div
              variants={animationVariants.slideUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                ref={ctaButtonRef}
                style={ctaButtonStyle}
                size="lg"
                className="bg-white text-primary hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 group"
                asChild
              >
                <Link to="/register" className="flex items-center space-x-2">
                  <span>Create Account & Apply</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="glass bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-md"
                asChild
              >
                
              </Button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              variants={animationVariants.slideUp}
              className="flex flex-wrap justify-center items-center gap-8 text-white/70 text-sm"
            >
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>Government Verified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>2,500+ Active Students</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4" />
                <span>94% Success Rate</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;