import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, XCircle, AlertCircle, Award } from 'lucide-react';

export interface TimelineEvent {
  id: string;
  status: 'applied' | 'under_review' | 'shortlisted' | 'interview' | 'selected' | 'placed' | 'rejected';
  title: string;
  description: string;
  date: Date;
  completed: boolean;
}

interface ApplicationTimelineProps {
  events: TimelineEvent[];
  currentStatus: string;
}

const statusConfig = {
  applied: { icon: Clock, color: 'text-blue-500', bgColor: 'bg-blue-100' },
  under_review: { icon: AlertCircle, color: 'text-yellow-500', bgColor: 'bg-yellow-100' },
  shortlisted: { icon: CheckCircle, color: 'text-green-500', bgColor: 'bg-green-100' },
  interview: { icon: AlertCircle, color: 'text-purple-500', bgColor: 'bg-purple-100' },
  selected: { icon: Award, color: 'text-emerald-500', bgColor: 'bg-emerald-100' },
  placed: { icon: Award, color: 'text-emerald-600', bgColor: 'bg-emerald-200' },
  rejected: { icon: XCircle, color: 'text-red-500', bgColor: 'bg-red-100' },
};

export const ApplicationTimeline: React.FC<ApplicationTimelineProps> = ({ 
  events, 
  currentStatus 
}) => {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 to-transparent"></div>
      
      <div className="space-y-6">
        {events.map((event, index) => {
          const config = statusConfig[event.status];
          const Icon = config.icon;
          const isActive = event.status === currentStatus;
          const isPast = event.completed;
          
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-start gap-4"
            >
              {/* Timeline dot */}
              <motion.div
                className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  isPast || isActive
                    ? `${config.bgColor} border-current ${config.color}`
                    : 'bg-gray-100 border-gray-300 text-gray-400'
                }`}
                animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Icon className="w-4 h-4" />
              </motion.div>
              
              {/* Event content */}
              <div className="flex-1 min-w-0 pb-4">
                <motion.div
                  className={`rounded-lg border p-4 ${
                    isActive
                      ? 'bg-blue-50 border-blue-200 shadow-md'
                      : isPast
                      ? 'bg-gray-50 border-gray-200'
                      : 'bg-white border-gray-100'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-semibold ${
                      isActive ? 'text-blue-900' : 'text-gray-900'
                    }`}>
                      {event.title}
                    </h4>
                    <span className="text-sm text-gray-500">
                      {event.date.toLocaleDateString()}
                    </span>
                  </div>
                  <p className={`text-sm ${
                    isActive ? 'text-blue-700' : 'text-gray-600'
                  }`}>
                    {event.description}
                  </p>
                  
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 p-2 bg-blue-100 rounded-md"
                    >
                      <p className="text-xs text-blue-800 font-medium">
                        Current Status - Action may be required
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};