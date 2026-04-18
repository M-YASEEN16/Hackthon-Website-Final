import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  query, 
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../services/firebase';

const RequestContext = createContext();

export function RequestProvider({ children }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Real-time listener for requests collection
    const q = query(collection(db, 'requests'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map(d => ({
          id: d.id,
          ...d.data(),
          // Convert Firestore timestamp to ISO string for compatibility
          createdAt: d.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString()
        }));
        setRequests(docs);
        setLoading(false);
      },
      (error) => {
        // Firestore rules may deny access when user is not authenticated
        console.warn('Requests snapshot error (check Firestore rules):', error.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const addRequest = async (newRequest) => {
    return await addDoc(collection(db, 'requests'), {
      ...newRequest,
      status: 'Open',
      helperIds: [],
      createdAt: serverTimestamp()
    });
  };

  const updateRequest = async (requestId, updates) => {
    const requestRef = doc(db, 'requests', requestId);
    return await updateDoc(requestRef, updates);
  };

  const markSolved = async (requestId) => {
    return updateRequest(requestId, { status: 'Solved' });
  };

  const offerHelp = async (requestId, userId) => {
    const request = requests.find(r => r.id === requestId);
    if (request && !request.helperIds.includes(userId)) {
      const helperIds = [...request.helperIds, userId];
      return updateRequest(requestId, { helperIds });
    }
  };

  return (
    <RequestContext.Provider value={{ requests, addRequest, updateRequest, markSolved, offerHelp, loading }}>
      {children}
    </RequestContext.Provider>
  );
}

export const useRequests = () => useContext(RequestContext);
