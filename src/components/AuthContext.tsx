import React, { createContext, useContext, useEffect, useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleAuthProvider } from '../lib/firebase';

interface AuthContextType {
  user: any;
  loading: boolean;
  login: (isMock?: boolean) => Promise<void>;
  logout: () => Promise<void>;
  getToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if there is a saved local mock user
    const savedMockUser = localStorage.getItem('resumeflow_mock_user');
    if (savedMockUser) {
      try {
        setUser(JSON.parse(savedMockUser));
        setLoading(false);
        return;
      } catch (e) {
        console.error("Error parsing saved mock user", e);
      }
    }

    const unsubscribe = auth.onAuthStateChanged(async (u) => {
      if (u) {
        setUser(u);
        // Sync user with backend
        try {
          const token = await u.getIdToken();
          await fetch('/api/auth/sync', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
          });
        } catch (e) {
          console.error("Error syncing user", e);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (isMock: boolean = false) => {
    if (isMock) {
      const mockUserData = {
        uid: 'mock-local-uid',
        email: 'local-dev@example.com',
        displayName: 'Local Dev User',
      };
      localStorage.setItem('resumeflow_mock_user', JSON.stringify(mockUserData));
      setUser(mockUserData);
      
      // Sync mock user with backend
      try {
        await fetch('/api/auth/sync', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer mock-local-token' }
        });
      } catch (e) {
        console.error("Error syncing mock user with backend", e);
      }
      return;
    }

    try {
      await signInWithPopup(auth, googleAuthProvider);
    } catch (e: any) {
      console.error("Firebase Login Error:", e);
      let customMsg = e?.message || "Firebase Google login failed.";
      if (e?.code === 'auth/popup-closed-by-user') {
        customMsg = "Sign-in popup was closed before completing. Try again or use 'Bypass with Mock Login'.";
      } else if (e?.code === 'auth/unauthorized-domain') {
        customMsg = "Domain not authorized in Firebase Console. Please use 'Bypass with Mock Login'.";
      } else if (e?.code === 'auth/operation-not-allowed') {
        customMsg = "Google Sign-In is not enabled in Firebase Console. Please use 'Bypass with Mock Login'.";
      } else if (e?.code === 'auth/popup-blocked') {
        customMsg = "Sign-in popup was blocked by browser. Please allow popups or use 'Bypass with Mock Login'.";
      }
      throw new Error(customMsg);
    }
  };

  const logout = async () => {
    localStorage.removeItem('resumeflow_mock_user');
    setUser(null);
    try {
      await signOut(auth);
    } catch (e) {
      console.error("Firebase SignOut Error:", e);
    }
  };

  const getToken = async () => {
    if (user && user.uid === 'mock-local-uid') {
      return 'mock-local-token';
    }
    if (!auth.currentUser) return null;
    return await auth.currentUser.getIdToken();
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, getToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
