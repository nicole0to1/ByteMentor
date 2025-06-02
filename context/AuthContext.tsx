import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// User type
type User = {
  id: string;
  name: string;
  email: string;
  photoUrl?: string;
  subscription: 'free' | 'premium';
  emailVerified: boolean;
};

// Auth context type
type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setOnboardingCompleted: (completed: boolean) => void;
  isOnboardingCompleted: boolean;
  verifyEmail: () => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
};

// Create context with default values
const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  signup: async () => {},
  logout: () => {},
  setOnboardingCompleted: () => {},
  isOnboardingCompleted: false,
  verifyEmail: async () => {},
  resendVerificationEmail: async () => {},
});

// Create provider component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(false);
  
  // Check for existing session on load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Simulate API call to check for existing session
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // For demo purposes, we'll assume no existing session
        setUser(null);
        setIsLoading(false);
      } catch (error) {
        console.error('Auth check failed:', error);
        setUser(null);
        setIsLoading(false);
      }
    };
    
    checkAuth();
  }, []);
  
  // Login function
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, accept any credentials
      const mockUser: User = {
        id: '123',
        name: 'John Doe',
        email: email,
        subscription: 'free',
        emailVerified: false,
      };
      
      setUser(mockUser);
      return;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Signup function
  const signup = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, create account with any details
      const mockUser: User = {
        id: '456',
        name: name,
        email: email,
        subscription: 'free',
        emailVerified: false,
      };
      
      setUser(mockUser);
      return;
    } catch (error) {
      console.error('Signup failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Verify email function
  const verifyEmail = async () => {
    if (!user) return;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUser(prev => prev ? { ...prev, emailVerified: true } : null);
    } catch (error) {
      console.error('Email verification failed:', error);
      throw error;
    }
  };
  
  // Resend verification email function
  const resendVerificationEmail = async () => {
    if (!user) return;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, this would trigger a new verification email
      console.log('Verification email sent to:', user.email);
    } catch (error) {
      console.error('Failed to resend verification email:', error);
      throw error;
    }
  };
  
  // Logout function
  const logout = () => {
    setUser(null);
    setIsOnboardingCompleted(false);
  };
  
  // Provide context value
  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    logout,
    setOnboardingCompleted: setIsOnboardingCompleted,
    isOnboardingCompleted,
    verifyEmail,
    resendVerificationEmail,
  };
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook to use auth context
export const useAuth = () => useContext(AuthContext);