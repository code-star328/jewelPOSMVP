import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types';

interface AuthContextType {
  currentUser: User | null;
  currentRole: UserRole | null;
  setCurrentRole: (role: UserRole | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  
  // Mock user data
  const currentUser: User = {
    id: '1',
    name: 'Demo User',
    role: currentRole || 'admin',
    email: 'demo@jewelrystore.com',
  };

  const logout = () => {
    setCurrentRole(null);
  };

  const value = {
    currentUser: currentRole ? currentUser : null,
    currentRole,
    setCurrentRole,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};