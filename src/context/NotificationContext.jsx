import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const DEMO_NOTIFICATIONS = [
  { id: 'n1', title: 'Request marked as solved', type: 'Status', read: true, timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: 'n2', title: 'Ayesha offered help on your portfolio', type: 'Match', read: false, timestamp: new Date(Date.now() - 600000).toISOString() },
  { id: 'n3', title: 'AI Center detected rising demand for React', type: 'Insight', read: false, timestamp: new Date(Date.now() - 100000).toISOString() },
];

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('helphub_notifications');
    if (saved) {
      setNotifications(JSON.parse(saved));
    } else {
      setNotifications(DEMO_NOTIFICATIONS);
      localStorage.setItem('helphub_notifications', JSON.stringify(DEMO_NOTIFICATIONS));
    }
  }, []);

  const addNotification = (title, type) => {
    const newNotif = {
      id: Date.now().toString(),
      title,
      type,
      read: false,
      timestamp: new Date().toISOString()
    };
    const updated = [newNotif, ...notifications];
    setNotifications(updated);
    localStorage.setItem('helphub_notifications', JSON.stringify(updated));
  };

  const markRead = (id) => {
    const updated = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    setNotifications(updated);
    localStorage.setItem('helphub_notifications', JSON.stringify(updated));
  };

  const clearAll = () => {
    setNotifications([]);
    localStorage.removeItem('helphub_notifications');
  };

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, markRead, clearAll }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => useContext(NotificationContext);
