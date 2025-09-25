import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Phone, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  BookOpen,
  Briefcase,
  Code,
  Plus,
  Trash2,
  Check,
  ArrowRight,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useProfileStore, ExperienceItem, ProjectItem } from '@/store/profile-store';
import { useAuthStore } from '@/store/auth-store';
import { useToast } from '@/hooks/use-toast';

const steps = [
  { id: 'personal', title: 'Personal Info', icon: User },
  { id: 'education', title: 'Education', icon: GraduationCap },
  { id: 'skills', title: 'Skills', icon: Code },
  { id: 'experience', title: 'Experience', icon: Briefcase },
];

const availableSkills = [
  'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'HTML/CSS',
  'Data Analysis', 'Machine Learning', 'SQL', 'MongoDB', 'Git',
  'Communication', 'Leadership', 'Project Management', 'Research',
  'Writing', 'Public Speaking', 'Problem Solving', 'Critical Thinking',
  'Microsoft Office', 'Adobe Creative Suite', 'Figma', 'AutoCAD'
];

interface ProfileStepperProps {
  onComplete?: () => void;
}

export function ProfileStepper({ onComplete }: ProfileStepperProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date_of_birth: '',
    address: '',
    college: '',
    degree: '',
    year_of_study: '',
    skills: [] as string[],
    experience: [] as ExperienceItem[],
    projects: [] as ProjectItem[]
  });

  const { updateProfile, loadProfile, profile, isLoading } = useProfileStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (user && profile) {
      setFormData({
        name: profile.name || user.name || '',
        phone: profile.phone || '',
        date_of_birth: profile.date_of_birth || '',
        address: profile.address || '',
        college: profile.college || '',
        degree: profile.degree || '',
        year_of_study: profile.year_of_study || '',
        skills: profile.skills || [],
        experience: profile.experience || [],
        projects: profile.projects || []
      });
    }
  }, [user, profile]);

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addSkill = (skill: string) => {
    if (!formData.skills.includes(skill)) {
      updateFormData('skills', [...formData.skills, skill]);
    }
  };

  const removeSkill = (skill: string) => {
    updateFormData('skills', formData.skills.filter(s => s !== skill));
  };

  const addExperience = () => {
    const newExp: ExperienceItem = {
      id: Date.now().toString(),
      company: '',
      position: '',
      duration: '',
      description: '',
      type: 'internship'
    };
    updateFormData('experience', [...formData.experience, newExp]);
  };

  const updateExperience = (id: string, field: keyof ExperienceItem, value: string) => {
    const updated = formData.experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    updateFormData('experience', updated);
  };

  const removeExperience = (id: string) => {
    updateFormData('experience', formData.experience.filter(exp => exp.id !== id));
  };

  const addProject = () => {
    const newProject: ProjectItem = {
      id: Date.now().toString(),
      title: '',
      description: '',
      technologies: [],
      link: '',
      duration: ''
    };
    updateFormData('projects', [...formData.projects, newProject]);
  };

  const updateProject = (id: string, field: keyof ProjectItem, value: any) => {
    const updated = formData.projects.map(project => 
      project.id === id ? { ...project, [field]: value } : project
    );
    updateFormData('projects', updated);
  };

  const removeProject = (id: string) => {
    updateFormData('projects', formData.projects.filter(project => project.id !== id));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSave = async () => {
    try {
      await updateProfile(formData);
      toast({
        title: "Profile updated!",
        description: "Your profile has been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save profile. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleComplete = async () => {
    try {
      await updateProfile(formData);
      toast({
        title: "Profile completed!",
        description: "Welcome to PM Internship Portal. You can now browse and apply for internships.",
      });
      onComplete?.();
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to complete profile. Please try again.",
        variant: "destructive"
      });
    }
  };

  const StepProgress = () => (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <motion.div
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              index <= currentStep
                ? 'bg-blue-600 text-white'
                : 'bg-slate-200 text-slate-500'
            }`}
            whileHover={{ scale: 1.05 }}
          >
            <step.icon className="h-5 w-5" />
          </motion.div>
          {index < steps.length - 1 && (
            <div
              className={`h-1 w-16 mx-2 transition-colors ${
                index < currentStep ? 'bg-blue-600' : 'bg-slate-200'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  const PersonalInfoStep = () => (
    <div className="space-y-6">
      <div>
        <Label htmlFor="name">Full Name *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => updateFormData('name', e.target.value)}
          placeholder="Enter your full name"
          className="mt-2"
          required
        />
      </div>
      <div>
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => updateFormData('phone', e.target.value)}
          placeholder="+91 9876543210"
          className="mt-2"
          required
        />
      </div>
      <div>
        <Label htmlFor="dob">Date of Birth</Label>
        <Input
          id="dob"
          type="date"
          value={formData.date_of_birth}
          onChange={(e) => updateFormData('date_of_birth', e.target.value)}
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="address">Address</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => updateFormData('address', e.target.value)}
          placeholder="Enter your complete address"
          className="mt-2"
          rows={3}
        />
      </div>
    </div>
  );

  const EducationStep = () => (
    <div className="space-y-6">
      <div>
        <Label htmlFor="college">College/University *</Label>
        <Input
          id="college"
          value={formData.college}
          onChange={(e) => updateFormData('college', e.target.value)}
          placeholder="Enter your college name"
          className="mt-2"
          required
        />
      </div>
      <div>
        <Label htmlFor="degree">Degree Program *</Label>
        <Input
          id="degree"
          value={formData.degree}
          onChange={(e) => updateFormData('degree', e.target.value)}
          placeholder="e.g., B.Tech Computer Science, MBA, etc."
          className="mt-2"
          required
        />
      </div>
      <div>
        <Label htmlFor="year">Year of Study</Label>
        <Input
          id="year"
          value={formData.year_of_study}
          onChange={(e) => updateFormData('year_of_study', e.target.value)}
          placeholder="e.g., 2nd Year, Final Year, etc."
          className="mt-2"
        />
      </div>
    </div>
  );

  const SkillsStep = () => (
    <div className="space-y-6">
      <div>
        <Label>Select Your Skills</Label>
        <div className="mt-4 flex flex-wrap gap-2">
          {availableSkills.map(skill => (
            <Badge
              key={skill}
              variant={formData.skills.includes(skill) ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-blue-100 transition-colors"
              onClick={() => formData.skills.includes(skill) ? removeSkill(skill) : addSkill(skill)}
            >
              {skill}
              {formData.skills.includes(skill) && (
                <Check className="h-3 w-3 ml-1" />
              )}
            </Badge>
          ))}
        </div>
      </div>
      {formData.skills.length > 0 && (
        <div>
          <Label>Selected Skills ({formData.skills.length})</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {formData.skills.map(skill => (
              <Badge key={skill} className="bg-blue-600">
                {skill}
                <button
                  onClick={() => removeSkill(skill)}
                  className="ml-2 hover:bg-blue-700 rounded-full p-0.5"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const ExperienceStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Label>Experience & Projects</Label>
        <div className="space-x-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addExperience}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Experience
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addProject}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Project
          </Button>
        </div>
      </div>

      {/* Experience Items */}
      {formData.experience.map((exp, index) => (
        <div key={exp.id} className="p-4 border rounded-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Experience #{index + 1}</h3>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => removeExperience(exp.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              placeholder="Company/Organization"
              value={exp.company}
              onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
            />
            <Input
              placeholder="Position/Role"
              value={exp.position}
              onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
            />
          </div>
          <Input
            placeholder="Duration (e.g., Jun 2023 - Aug 2023)"
            value={exp.duration}
            onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
          />
          <Textarea
            placeholder="Description of work and achievements"
            value={exp.description}
            onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
            rows={3}
          />
        </div>
      ))}

      {/* Project Items */}
      {formData.projects.map((project, index) => (
        <div key={project.id} className="p-4 border rounded-lg space-y-4 bg-slate-50">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Project #{index + 1}</h3>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => removeProject(project.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <Input
            placeholder="Project Title"
            value={project.title}
            onChange={(e) => updateProject(project.id, 'title', e.target.value)}
          />
          <Textarea
            placeholder="Project Description"
            value={project.description}
            onChange={(e) => updateProject(project.id, 'description', e.target.value)}
            rows={3}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              placeholder="Duration (e.g., 3 months)"
              value={project.duration}
              onChange={(e) => updateProject(project.id, 'duration', e.target.value)}
            />
            <Input
              placeholder="Project Link (optional)"
              value={project.link}
              onChange={(e) => updateProject(project.id, 'link', e.target.value)}
            />
          </div>
        </div>
      ))}

      {formData.experience.length === 0 && formData.projects.length === 0 && (
        <div className="text-center py-8 text-slate-500">
          <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No experience or projects added yet</p>
          <p className="text-sm">Add your internships, jobs, or personal projects</p>
        </div>
      )}
    </div>
  );

  const stepComponents = [PersonalInfoStep, EducationStep, SkillsStep, ExperienceStep];
  const CurrentStepComponent = stepComponents[currentStep];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Complete Your Profile
          </h1>
          <p className="text-slate-600">
            {steps[currentStep].title} - Step {currentStep + 1} of {steps.length}
          </p>
        </div>

        <StepProgress />

        <div className="min-h-96">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CurrentStepComponent />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between mt-8 pt-6 border-t">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          <div className="flex space-x-3">
            {/* Only show Save Progress button on the last step */}
            {currentStep === steps.length - 1 && (
              <Button
                variant="outline"
                onClick={handleSave}
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                Save Progress
              </Button>
            )}

            {currentStep === steps.length - 1 ? (
              <Button
                onClick={handleComplete}
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                Complete Profile
                <Check className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={nextStep}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}