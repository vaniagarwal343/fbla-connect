import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { currentUser } from '../data/users';
import { User } from '../constants/types';

export type AppRole = 'admin' | 'member';

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  role: AppRole;
}

type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SIGN_IN'; payload: { user: User; role: AppRole } }
  | { type: 'SIGN_OUT' };

interface AuthContextType extends AuthState {
  signIn: (email: string, password: string, role: AppRole) => Promise<{ success: boolean; error?: string }>;
  signUp: (name: string, email: string, password: string, role: AppRole) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SIGN_IN':
      return { ...state, isAuthenticated: true, isLoading: false, user: action.payload.user, role: action.payload.role };
    case 'SIGN_OUT':
      return { ...state, isAuthenticated: false, isLoading: false, user: null, role: 'member' };
    default:
      return state;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    isAuthenticated: false,
    isLoading: true,
    user: null,
    role: 'member',
  });

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const token = await AsyncStorage.getItem('auth_token');
      const savedRole = (await AsyncStorage.getItem('auth_role')) as AppRole | null;
      if (token) {
        dispatch({ type: 'SIGN_IN', payload: { user: currentUser, role: savedRole || 'member' } });
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    } catch {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }

  async function signIn(email: string, password: string, role: AppRole) {
    if (!email.trim()) return { success: false, error: 'Email is required' };
    if (!password.trim()) return { success: false, error: 'Password is required' };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return { success: false, error: 'Please enter a valid email address' };
    if (password.length < 6) return { success: false, error: 'Password must be at least 6 characters' };

    await AsyncStorage.setItem('auth_token', 'mock_token_' + Date.now());
    await AsyncStorage.setItem('auth_role', role);
    dispatch({ type: 'SIGN_IN', payload: { user: currentUser, role } });
    return { success: true };
  }

  async function signUp(name: string, email: string, password: string, role: AppRole) {
    if (!name.trim()) return { success: false, error: 'Name is required' };
    if (!email.trim()) return { success: false, error: 'Email is required' };
    if (!password.trim()) return { success: false, error: 'Password is required' };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return { success: false, error: 'Please enter a valid email address' };
    if (password.length < 8) return { success: false, error: 'Password must be at least 8 characters' };
    if (!/[A-Z]/.test(password)) return { success: false, error: 'Password must contain an uppercase letter' };
    if (!/[0-9]/.test(password)) return { success: false, error: 'Password must contain a number' };
    if (name.length < 2) return { success: false, error: 'Name must be at least 2 characters' };

    await AsyncStorage.setItem('auth_token', 'mock_token_' + Date.now());
    await AsyncStorage.setItem('auth_role', role);
    dispatch({ type: 'SIGN_IN', payload: { user: { ...currentUser, name, email }, role } });
    return { success: true };
  }

  async function signOut() {
    await AsyncStorage.removeItem('auth_token');
    await AsyncStorage.removeItem('auth_role');
    dispatch({ type: 'SIGN_OUT' });
  }

  return (
    <AuthContext.Provider value={{ ...state, signIn, signUp, signOut, isAdmin: state.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
