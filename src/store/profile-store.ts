import { create } from 'zustand';
import { table } from '@devvai/devv-code-backend';
import { useAuthStore } from './auth-store';

export interface UserProfile {
  _uid: string;
  _id: string;
  email: string;
  name: string;
  phone?: string;
  date_of_birth?: string;
  address?: string;
  college?: string;
  degree?: string;
  year_of_study?: string;
  skills: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  profile_complete: 'incomplete' | 'complete';
  created_at: string;
  updated_at: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
  type: 'internship' | 'job' | 'volunteer';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  duration: string;
}

export interface InternshipApplication {
  _uid: string;
  _id: string;
  internship_id: string;
  internship_title: string;
  ministry: string;
  location: string;
  status: 'applied' | 'under_review' | 'shortlisted' | 'interview' | 'selected' | 'rejected' | 'placed' | 'withdrawn';
  applied_at: string;
  updated_at: string;
  cover_letter: string;
  additional_info?: string;
}

interface ProfileState {
  profile: UserProfile | null;
  applications: InternshipApplication[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  loadProfile: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  loadApplications: () => Promise<void>;
  applyToInternship: (internship: any, coverLetter: string, additionalInfo?: string) => Promise<void>;
  withdrawApplication: (applicationId: string) => Promise<void>;
  updateApplicationStatus: (applicationId: string, newStatus: string) => Promise<void>;
  clearError: () => void;
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: null,
  applications: [],
  isLoading: false,
  error: null,

  loadProfile: async () => {
    set({ isLoading: true, error: null });
    try {
      const user = useAuthStore.getState().user;
      if (!user) throw new Error('User not authenticated');

      const result = await table.getItems('ez21dc4n3dvk', {
        query: { _uid: user.uid },
        limit: 1
      });

      if (result.items.length > 0) {
        const profileData = result.items[0];
        const profile: UserProfile = {
          ...profileData,
          skills: profileData.skills ? JSON.parse(profileData.skills) : [],
          experience: profileData.experience ? JSON.parse(profileData.experience) : [],
          projects: profileData.projects ? JSON.parse(profileData.projects) : []
        } as UserProfile;
        
        set({ profile, isLoading: false });
      } else {
        // Create initial profile
        const newProfile: Partial<UserProfile> = {
          _uid: user.uid,
          email: user.email,
          name: user.name,
          skills: [],
          experience: [],
          projects: [],
          profile_complete: 'incomplete',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };

        await table.addItem('ez21dc4n3dvk', {
          ...newProfile,
          skills: JSON.stringify(newProfile.skills),
          experience: JSON.stringify(newProfile.experience),
          projects: JSON.stringify(newProfile.projects)
        });

        set({ profile: newProfile as UserProfile, isLoading: false });
      }
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error?.message || 'Failed to load profile' 
      });
    }
  },

  updateProfile: async (updates: Partial<UserProfile>) => {
    set({ isLoading: true, error: null });
    try {
      const currentProfile = get().profile;
      if (!currentProfile) throw new Error('No profile to update');

      const updatedProfile = { ...currentProfile, ...updates };
      updatedProfile.updated_at = new Date().toISOString();

      // Check if profile is complete
      const requiredFields = ['name', 'email', 'phone', 'college', 'degree'];
      const isComplete = requiredFields.every(field => 
        updatedProfile[field as keyof UserProfile]
      ) && updatedProfile.skills.length > 0;
      
      updatedProfile.profile_complete = isComplete ? 'complete' : 'incomplete';

      const dataToSave = {
        ...updatedProfile,
        skills: JSON.stringify(updatedProfile.skills),
        experience: JSON.stringify(updatedProfile.experience),
        projects: JSON.stringify(updatedProfile.projects)
      };

      await table.updateItem('ez21dc4n3dvk', dataToSave);
      set({ profile: updatedProfile, isLoading: false });
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error?.message || 'Failed to update profile' 
      });
    }
  },

  loadApplications: async () => {
    set({ isLoading: true, error: null });
    try {
      const user = useAuthStore.getState().user;
      if (!user) throw new Error('User not authenticated');

      const result = await table.getItems('ez21dpvpgtts', {
        query: { _uid: user.uid },
        sort: '_id',
        order: 'desc'
      });

      set({ applications: result.items as InternshipApplication[], isLoading: false });
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error?.message || 'Failed to load applications' 
      });
    }
  },

  applyToInternship: async (internship: any, coverLetter: string, additionalInfo?: string) => {
    set({ isLoading: true, error: null });
    try {
      const user = useAuthStore.getState().user;
      if (!user) throw new Error('User not authenticated');

      // Check if already applied
      const existingApplications = get().applications;
      const alreadyApplied = existingApplications.some(
        app => app.internship_id === internship.id.toString()
      );

      if (alreadyApplied) {
        throw new Error('You have already applied to this internship');
      }

      const application: Partial<InternshipApplication> = {
        _uid: user.uid,
        internship_id: internship.id.toString(),
        internship_title: internship.title,
        ministry: internship.ministry,
        location: internship.location,
        status: 'applied',
        applied_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        cover_letter: coverLetter,
        additional_info: additionalInfo || ''
      };

      await table.addItem('ez21dpvpgtts', application);
      
      // Reload applications to get the new one
      await get().loadApplications();
      set({ isLoading: false });
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error?.message || 'Failed to apply to internship' 
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),

  // Enhanced application management
  withdrawApplication: async (applicationId: string) => {
    set({ isLoading: true, error: null });
    try {
      await table.updateItem('ez21dpvpgtts', {
        _id: applicationId,
        status: 'withdrawn',
        updated_at: new Date().toISOString()
      });

      // Update local state
      set((state) => ({
        applications: state.applications.map(app =>
          app._id === applicationId
            ? { ...app, status: 'withdrawn' as any, updated_at: new Date().toISOString() }
            : app
        ),
        isLoading: false
      }));
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error?.message || 'Failed to withdraw application' 
      });
      throw error;
    }
  },

  updateApplicationStatus: async (applicationId: string, newStatus: string) => {
    try {
      await table.updateItem('ez21dpvpgtts', {
        _id: applicationId,
        status: newStatus,
        updated_at: new Date().toISOString()
      });

      // Update local state
      set((state) => ({
        applications: state.applications.map(app =>
          app._id === applicationId
            ? { ...app, status: newStatus as any, updated_at: new Date().toISOString() }
            : app
        )
      }));
    } catch (error: any) {
      console.error('Failed to update application status:', error);
    }
  }
}));