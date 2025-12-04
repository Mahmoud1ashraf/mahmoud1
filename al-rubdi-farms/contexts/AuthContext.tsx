
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  password: string; // exposed for settings to check previous (simplified) or update
  updatePassword: (newPass: string) => void;
  userProfile: UserProfile;
  updateUserProfile: (profile: UserProfile) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('123');
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'محمد الربدي',
    email: 'manager@alrubdi-farms.com',
    phone: '+966 50 123 4567'
  });

  // Load from localStorage on mount (Simulated persistence)
  useEffect(() => {
    const storedPass = localStorage.getItem('app_password');
    const storedProfile = localStorage.getItem('app_profile');
    
    if (storedPass) setPassword(storedPass);
    if (storedProfile) setUserProfile(JSON.parse(storedProfile));
  }, []);

  const login = (inputPassword: string) => {
    if (inputPassword === password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updatePassword = (newPass: string) => {
    setPassword(newPass);
    localStorage.setItem('app_password', newPass);
  };

  const updateUserProfile = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('app_profile', JSON.stringify(profile));
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      login, 
      logout, 
      password, 
      updatePassword,
      userProfile,
      updateUserProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
};
