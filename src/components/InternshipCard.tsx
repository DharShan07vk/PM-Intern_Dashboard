import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  Building, 
  Calendar,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTiltEffect, animationVariants } from '@/hooks/useAnimations';

interface InternshipCardProps {
  internship: {
    id: number;
    title: string;
    company: string;
    location: string;
    type: string;
    duration: string;
    stipend: string;
    description: string;
    skills: string[];
    image: string;
    posted: string;
    deadline: string;
    status: string;
  };
  index?: number;
  hasApplied?: boolean;
  onClick?: () => void;
}

const InternshipCard: React.FC<InternshipCardProps> = ({ 
  internship, 
  index = 0, 
  hasApplied = false,
  onClick 
}) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { cardRef, style } = useTiltEffect(8);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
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

  return (
    <motion.div
      ref={cardRef}
      style={style}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
      variants={animationVariants.slideUp}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group perspective-1000"
    >
      <div 
        onClick={onClick} 
        className="block cursor-pointer"
      >
        <motion.div
          whileHover={{ y: -8, scale: 1.02 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 transform-3d"
        >
          {/* Image Section */}
          <div className="relative h-48 overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
            )}
            <img
              src={internship.image}
              alt={internship.title}
              className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop`;
              }}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Bookmark Button */}
            <motion.button
              onClick={handleBookmark}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-4 right-4 w-10 h-10 glass bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-5 h-5 fill-current" />
              ) : (
                <Bookmark className="w-5 h-5" />
              )}
            </motion.button>

            {/* Status Badge */}
            <div className="absolute top-4 left-4">
              <Badge className={`${getTypeColor(internship.type)} font-medium`}>
                {internship.type}
              </Badge>
            </div>

            {/* Company Info Overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center space-x-2 text-white">
                <Building className="w-4 h-4" />
                <span className="text-sm font-medium">{internship.company}</span>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 space-y-4">
            {/* Title */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                {internship.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
              {internship.description}
            </p>

            {/* Meta Information */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2 text-gray-500">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{internship.location}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500">
                <Clock className="w-4 h-4 text-primary" />
                <span>{internship.duration}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500">
                <DollarSign className="w-4 h-4 text-primary" />
                <span>{internship.stipend}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500">
                <Calendar className="w-4 h-4 text-primary" />
                <span>Due {formatDate(internship.deadline)}</span>
              </div>
            </div>

            {/* Skills Tags */}
            <div className="flex flex-wrap gap-2">
              {internship.skills.slice(0, 3).map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + skillIndex * 0.1 }}
                  className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                >
                  {skill}
                </motion.span>
              ))}
              {internship.skills.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                  +{internship.skills.length - 3} more
                </span>
              )}
            </div>

            {/* Action Button */}
            <div className="pt-2">
              <Button 
                className={`w-full transition-all duration-300 relative overflow-hidden ${
                  hasApplied 
                    ? 'bg-green-100 text-green-700 border-green-200 hover:bg-green-200' 
                    : 'group-hover:bg-primary group-hover:text-white'
                }`}
                variant={hasApplied ? "secondary" : "outline"}
                disabled={hasApplied}
              >
                <span className="flex items-center justify-center space-x-2">
                  {hasApplied ? (
                    <>
                      <BookmarkCheck className="w-4 h-4" />
                      <span>Applied</span>
                    </>
                  ) : (
                    <>
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </span>
                
                {!hasApplied && (
                  <motion.div
                    className="absolute inset-0 bg-primary"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{ zIndex: -1 }}
                  />
                )}
              </Button>
            </div>
          </div>

          {/* Card Hover Glow Effect */}
          <motion.div
            className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur -z-10"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 0.2 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default InternshipCard;