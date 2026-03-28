'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import pb, { auth, User } from '@/lib/pocketbase';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{success: boolean; message: string}>;
  register: (email: string, password: string, passwordConfirm: string, name: string) => Promise<{success: boolean; message: string}>;
  logout: () => void;
  refreshAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize auth state from PocketBase
    const initAuth = async () => {
      try {
        // Check if there's a valid auth token
        if (pb.authStore.isValid) {
          setUser(pb.authStore.model as User);
          
          // Try to refresh the token
          try {
            await pb.collection('users').authRefresh();
            setUser(pb.authStore.model as User);
          } catch (error) {
            // If refresh fails, clear the auth
            pb.authStore.clear();
            setUser(null);
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        pb.authStore.clear();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();

    // Listen for auth changes
    const unsubscribe = pb.authStore.onChange((token, model) => {
      setUser(model as User);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string): Promise<{success: boolean; message: string}> => {
    try {
      setIsLoading(true);
      const authData = await auth.login(email, password);
      
      if (authData.success && authData.user) {
        setUser(authData.user);
        return { success: true, message: 'Login successful' };
      } else {
        return { success: false, message: authData.message || 'Login failed' };
      }
    } catch (error: any) {
      console.error('Login error:', error);
      return { success: false, message: error.message || 'Login failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (
    email: string, 
    password: string, 
    passwordConfirm: string, 
    name: string
  ): Promise<{success: boolean; message: string}> => {
    try {
      setIsLoading(true);
      const authData = await auth.register(email, password, passwordConfirm, name);
      
      if (authData.success && authData.user) {
        setUser(authData.user);
        return { success: true, message: 'Registration successful' };
      } else {
        return { success: false, message: authData.message || 'Registration failed' };
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      return { success: false, message: error.message || 'Registration failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    auth.logout();
    setUser(null);
  };

  const refreshAuth = async (): Promise<boolean> => {
    try {
      const isValid = await auth.refresh();
      if (isValid) {
        setUser(pb.authStore.model as User);
        return true;
      } else {
        setUser(null);
        return false;
      }
    } catch (error) {
      console.error('Auth refresh error:', error);
      setUser(null);
      return false;
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user && pb.authStore.isValid,
    login,
    register,
    logout,
    refreshAuth
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;