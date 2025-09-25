import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Play, 
  Users, 
  Award, 
  Building,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMagneticButton, useTypewriter, useParallax, animationVariants } from '@/hooks/useAnimations';

const Hero: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { buttonRef: primaryButtonRef, style: primaryButtonStyle } = useMagneticButton();
  const { buttonRef: secondaryButtonRef, style: secondaryButtonStyle } = useMagneticButton();
  const { displayText: typedText, isComplete } = useTypewriter('Transform India, One Internship at a Time', 80);
  const parallaxOffset = useParallax(0.3);

  const heroImages = [
    '/assests/pm-internship-scheme.webp',
    'https://images.unsplash.com/photo-1486312338219-ce68e2c6b81d?w=1920&h=1080&fit=crop&q=80',
    '/assests/hero1.jpg'
  ];

  const stats = [
    { label: 'Active Interns', value: '2,500+', icon: Users },
    { label: 'Success Rate', value: '94%', icon: Award },
    { label: 'Partner Ministries', value: '25+', icon: Building }
  ];

  // Auto-rotate hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Images with Parallax */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <motion.div
            key={image}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ 
              opacity: index === currentImageIndex ? 1 : 0,
              scale: index === currentImageIndex ? 1 : 1.1
            }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            style={{
              transform: `translateY(${parallaxOffset}px)`
            }}
          >
            <img
              src={image}
              alt={`Hero background ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/60" />
          </motion.div>
        ))}
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={animationVariants.stagger}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              variants={animationVariants.slideDown}
              className="inline-flex items-center space-x-2 glass bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Now Open for Applications</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1
                variants={animationVariants.slideUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                Shape India's
                Future with PM
                <span className="block">Internships</span>
              </motion.h1>

              {/* Typewriter Subtitle */}
              <motion.div
                variants={animationVariants.slideUp}
                className="h-8 flex items-center"
              >
                <p className="text-xl text-gray-200 font-medium">
                  {typedText}
                  {!isComplete && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="ml-1 text-primary"
                    >
                      |
                    </motion.span>
                  )}
                </p>
              </motion.div>
            </div>

            {/* Description */}
            <motion.p
              variants={animationVariants.slideUp}
              className="text-lg text-gray-300 leading-relaxed max-w-xl"
            >
              Join India's most prestigious internship program and work directly with 
              government ministries to solve real challenges facing our nation. 
              Gain invaluable experience while making a meaningful impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={animationVariants.slideUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                ref={primaryButtonRef}
                style={primaryButtonStyle}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white shadow-xl hover:shadow-2xl transition-all duration-300 group"
                asChild
              >
                <Link to="/register" className="flex items-center space-x-2">
                  <span>Start Your Journey</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>

              <Button
                ref={secondaryButtonRef}
                style={secondaryButtonStyle}
                size="lg"
                variant="outline"
                className="glass bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-md group"
                asChild
              >
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={animationVariants.slideUp}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
                  className="text-center space-y-2"
                >
                  <div className="flex justify-center">
                    <div className="w-12 h-12 glass bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-gray-300">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Interactive Elements */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative"
          >
            {/* Floating Cards */}
            <div className="relative h-96 lg:h-[500px]">
              {/* Card 1 */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="absolute top-0 right-0 w-64 h-32 glass bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 gradient-mesh rounded-lg flex items-center justify-center">
                    <Building className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Digital India</h4>
                    <p className="text-gray-300 text-sm">Ministry of IT</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <motion.div
                      className="bg-primary h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      transition={{ delay: 1.5, duration: 1 }}
                    />
                  </div>
                  <p className="text-gray-300 text-xs mt-1">75% Complete</p>
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -1, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1
                }}
                className="absolute bottom-20 left-0 w-56 h-28 glass bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-semibold text-sm">Applications</h4>
                    <p className="text-2xl font-bold text-primary">2,847</p>
                  </div>
                  <div className="text-green-400">
                    <Users className="w-6 h-6" />
                  </div>
                </div>
                <p className="text-gray-300 text-xs mt-2">+15% from last month</p>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 1, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 2
                }}
                className="absolute bottom-0 right-12 w-48 h-24 glass bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20"
              >
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  <div>
                    <h4 className="text-white font-semibold text-sm">Success Rate</h4>
                    <p className="text-lg font-bold text-yellow-400">94.2%</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="flex flex-col items-center space-y-2">
          <p className="text-white/70 text-sm">Scroll to explore</p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white/50 rounded-full mt-2"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Image Indicators */}
      <div className="absolute bottom-20 right-8 z-20 flex space-x-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentImageIndex ? 'bg-white w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;