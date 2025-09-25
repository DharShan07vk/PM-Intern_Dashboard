import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ProfileStepper } from '@/components/ProfileStepper';
import { useProfileStore } from '@/store/profile-store';
import { useAuthStore } from '@/store/auth-store';
import { Loader2 } from 'lucide-react';

export function ProfileSetupPage() {
  const { loadProfile, isLoading } = useProfileStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
      loadProfile();
    }
  }, [user, loadProfile]);

  if (isLoading) {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <ProfileStepper />
      </motion.div>
    </div>
  );
}