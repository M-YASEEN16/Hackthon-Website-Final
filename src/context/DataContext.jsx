import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [requests, setRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  // Mock data for initial development
  useEffect(() => {
    const mockRequests = [
      {
        id: '1',
        title: 'Need help with React Native layout',
        description: 'I am struggling with flexbox in React Native. The components are overlapping on small screens.',
        category: 'Development',
        urgency: 'high',
        tags: ['react-native', 'css', 'layout'],
        userId: 'user1',
        status: 'open',
        timestamp: Date.now() - 3600000
      },
      {
        id: '2',
        title: 'Looking for a UI review',
        description: 'Finished my landing page and need some feedback on the accessibility and color contrast.',
        category: 'Design',
        urgency: 'low',
        tags: ['ui', 'accessibility', 'review'],
        userId: 'user2',
        status: 'open',
        timestamp: Date.now() - 7200000
      }
    ];

    const mockNotifications = [
      { id: 'n1', text: 'Someone responded to your request!', read: false },
      { id: 'n2', text: 'New request in your skill area: JavaScript', read: true }
    ];

    const mockLeaderboard = [
      { id: 'u1', name: 'Alex Johnson', trustScore: 150, contributions: 12, rank: 1 },
      { id: 'u2', name: 'Sarah Lee', trustScore: 125, contributions: 10, rank: 2 },
      { id: 'u3', name: 'Mike Smith', trustScore: 110, contributions: 8, rank: 3 }
    ];

    setRequests(mockRequests);
    setNotifications(mockNotifications);
    setLeaderboard(mockLeaderboard);
  }, []);

  const createRequest = (newRequest) => {
    const requestWithId = { 
      ...newRequest, 
      id: Date.now().toString(), 
      userId: 'mock-user-id',
      status: 'open',
      timestamp: Date.now()
    };
    setRequests(prev => [requestWithId, ...prev]);
    return requestWithId;
  };

  const markAsSolved = (id) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'solved' } : r));
  };

  const value = {
    requests,
    notifications,
    leaderboard,
    createRequest,
    markAsSolved
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
