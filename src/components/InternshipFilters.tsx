import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, MapPin, Clock, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface FilterState {
  search: string;
  location: string;
  duration: string[];
  stipend: string;
  department: string[];
}

interface InternshipFiltersProps {
  onFiltersChange: (filters: FilterState) => void;
  totalCount: number;
  filteredCount: number;
}

const departments = [
  'Ministry of Defence',
  'Ministry of External Affairs', 
  'Ministry of Finance',
  'Ministry of Health',
  'Ministry of Education',
  'Ministry of Technology'
];

const durations = ['1 month', '2 months', '3 months', '6 months'];
const stipendRanges = ['Unpaid', '₹5,000-₹10,000', '₹10,000-₹20,000', '₹20,000+'];

export const InternshipFilters: React.FC<InternshipFiltersProps> = ({
  onFiltersChange,
  totalCount,
  filteredCount
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    location: '',
    duration: [],
    stipend: '',
    department: []
  });

  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    onFiltersChange(updated);
  };

  const clearFilters = () => {
    const emptyFilters = {
      search: '',
      location: '',
      duration: [],
      stipend: '',
      department: []
    };
    setFilters(emptyFilters);
    onFiltersChange(emptyFilters);
  };

  const toggleArrayFilter = (key: 'duration' | 'department', value: string) => {
    const current = filters[key];
    const updated = current.includes(value)
      ? current.filter(item => item !== value)
      : [...current, value];
    updateFilters({ [key]: updated });
  };

  const hasActiveFilters = filters.search || filters.location || filters.stipend || 
    filters.duration.length > 0 || filters.department.length > 0;

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Search internships by title, description, or skills..."
          value={filters.search}
          onChange={(e) => updateFilters({ search: e.target.value })}
          className="pl-10 h-12 text-base"
        />
      </div>

      {/* Filter Toggle & Results Count */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="gap-2"
        >
          <Filter className="w-4 h-4" />
          Filters
          {hasActiveFilters && (
            <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">
              Active
            </span>
          )}
        </Button>
        
        <div className="text-sm text-gray-600">
          Showing <span className="font-semibold">{filteredCount}</span> of{' '}
          <span className="font-semibold">{totalCount}</span> internships
        </div>
      </div>

      {/* Expandable Filters */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 bg-gray-50 rounded-lg space-y-6">
              {/* Location Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="inline w-4 h-4 mr-1" />
                  Location
                </label>
                <Input
                  placeholder="Enter city or state"
                  value={filters.location}
                  onChange={(e) => updateFilters({ location: e.target.value })}
                />
              </div>

              {/* Department Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Department/Ministry
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {departments.map((dept) => (
                    <motion.button
                      key={dept}
                      onClick={() => toggleArrayFilter('department', dept)}
                      className={`p-2 text-sm rounded-lg border transition-colors text-left ${
                        filters.department.includes(dept)
                          ? 'bg-blue-100 border-blue-300 text-blue-700'
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {dept}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Duration Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <Clock className="inline w-4 h-4 mr-1" />
                  Duration
                </label>
                <div className="flex flex-wrap gap-2">
                  {durations.map((duration) => (
                    <motion.button
                      key={duration}
                      onClick={() => toggleArrayFilter('duration', duration)}
                      className={`px-3 py-2 text-sm rounded-full border transition-colors ${
                        filters.duration.includes(duration)
                          ? 'bg-blue-100 border-blue-300 text-blue-700'
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {duration}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Stipend Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <DollarSign className="inline w-4 h-4 mr-1" />
                  Stipend Range
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {stipendRanges.map((range) => (
                    <motion.button
                      key={range}
                      onClick={() => updateFilters({ 
                        stipend: filters.stipend === range ? '' : range 
                      })}
                      className={`p-2 text-sm rounded-lg border transition-colors ${
                        filters.stipend === range
                          ? 'bg-blue-100 border-blue-300 text-blue-700'
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {range}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <div className="pt-4 border-t border-gray-200">
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="w-full gap-2"
                  >
                    <X className="w-4 h-4" />
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};