import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  projectId: string;
  uid: string;
  name: string;
  email: string;
  createdTime: number;
  lastLoginTime: number;
}

interface UserCredentials {
  email: string;
  password: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  checkAuthStatus: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          // Get stored users from localStorage
          const storedUsers = JSON.parse(localStorage.getItem('pm-users') || '[]');
          const user = storedUsers.find((u: any) => u.email === email && u.password === password);
          
          if (!user) {
            throw new Error('Invalid email or password');
          }

          // Create user object without password
          const { password: _, ...userWithoutPassword } = user;
          const authenticatedUser = {
            ...userWithoutPassword,
            lastLoginTime: Date.now()
          };

          // Update last login time in storage
          const updatedUsers = storedUsers.map((u: any) => 
            u.email === email ? { ...u, lastLoginTime: Date.now() } : u
          );
          localStorage.setItem('pm-users', JSON.stringify(updatedUsers));

          set({
            user: authenticatedUser,
            isAuthenticated: true,
            isLoading: false,
            error: null
          });
        } catch (error: any) {
          set({ 
            isLoading: false, 
            error: error?.message || 'Login failed. Please check your credentials.' 
          });
          throw error;
        }
      },

      register: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          // Get stored users from localStorage
          const storedUsers = JSON.parse(localStorage.getItem('pm-users') || '[]');
          
          // Check if user already exists
          if (storedUsers.find((u: any) => u.email === email)) {
            throw new Error('An account with this email already exists');
          }

          // Create new user
          const newUser = {
            projectId: 'pm-internship-portal',
            uid: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            name: email.split('@')[0], // Default name from email
            email,
            password, // In a real app, this should be hashed
            createdTime: Date.now(),
            lastLoginTime: Date.now()
          };

          // Store user
          storedUsers.push(newUser);
          localStorage.setItem('pm-users', JSON.stringify(storedUsers));

          // Create user object without password for state
          const { password: _, ...userWithoutPassword } = newUser;

          set({
            user: userWithoutPassword,
            isAuthenticated: true,
            isLoading: false,
            error: null
          });
        } catch (error: any) {
          set({ 
            isLoading: false, 
            error: error?.message || 'Registration failed. Please try again.' 
          });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          // Clear session storage
          localStorage.removeItem('DEVV_CODE_SID');
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null
          });
        } catch (error: any) {
          // Even if logout fails, clear local state
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null
          });
        }
      },

      clearError: () => set({ error: null }),

      checkAuthStatus: () => {
        const currentState = get();
        
        // For password-based auth, we rely on the persisted state
        // If user exists in state, they're authenticated
        if (currentState.user && !currentState.isAuthenticated) {
          set({ isAuthenticated: true });
        } else if (!currentState.user && currentState.isAuthenticated) {
          set({ isAuthenticated: false });
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);