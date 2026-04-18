import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  updateProfile as firebaseUpdateProfile
} from 'firebase/auth';
import { auth, db } from '../services/firebase';
import { doc, onSnapshot, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeDoc = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Start a real-time listener for the user's document
        const userRef = doc(db, 'users', firebaseUser.uid);
        
        // Initial fetch to get the user state quickly
        const initialSnap = await getDoc(userRef);
        if (initialSnap.exists()) {
          setUser({ uid: firebaseUser.uid, email: firebaseUser.email, ...initialSnap.data() });
        } else {
          setUser({ uid: firebaseUser.uid, email: firebaseUser.email, role: 'Both', onboardingCompleted: false });
        }

        // Real-time listener: detects role changes made in the Firebase Console instantly
        unsubscribeDoc = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
            setUser({ uid: firebaseUser.uid, email: firebaseUser.email, ...docSnap.data() });
          }
        }, (error) => {
          console.error("User doc listener error:", error);
        });

      } else {
        setUser(null);
        if (unsubscribeDoc) unsubscribeDoc();
      }
      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeDoc) unsubscribeDoc();
    };
  }, []);

  const login = async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (email, password, userData) => {
    const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password);

    // Update Firebase Auth display name
    await firebaseUpdateProfile(firebaseUser, { displayName: userData.name || '' });

    // Create user profile in Firestore
    const newProfile = {
      uid: firebaseUser.uid,
      email,
      name: userData.name || '',
      role: userData.role || 'Both',
      location: userData.location || '',
      skills: userData.skills || [],
      interests: userData.interests || [],
      onboardingCompleted: false,
      trustScore: 50,
      contributions: 0,
      badges: ['Community Voice'],
      createdAt: new Date().toISOString(),
    };

    await setDoc(doc(db, 'users', firebaseUser.uid), newProfile);
    setUser(newProfile);
    return firebaseUser;
  };

  const logout = () => signOut(auth);

  const updateProfile = async (updates) => {
    if (!user) return;

    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, updates, { merge: true });

    // Note: Local state is updated by the onSnapshot listener above
    
    if (updates.name && auth.currentUser) {
      await firebaseUpdateProfile(auth.currentUser, { displayName: updates.name });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
