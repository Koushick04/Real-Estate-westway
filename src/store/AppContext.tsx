import React, { createContext, useContext, useState, useEffect } from 'react';
import { Property, Agent, db } from '../data/mockDb';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'buyer' | 'seller' | 'agent' | 'admin';
  agentId?: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface AppContextType {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  currentUser: User | null;
  login: (email: string, role: 'buyer' | 'seller' | 'agent' | 'admin') => void;
  logout: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  compareCart: Property[];
  toggleCompare: (property: Property) => void;
  notifications: Notification[];
  addNotification: (msg: string, type?: 'success' | 'info' | 'warning') => void;
  removeNotification: (id: string) => void;
  language: 'EN' | 'SE';
  setLanguage: (lang: 'EN' | 'SE') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [darkMode, setDarkModeState] = useState<boolean>(() => {
    return localStorage.getItem('wsr_dark_mode') === 'true';
  });
  
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('wsr_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('wsr_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [compareCart, setCompareCart] = useState<Property[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [language, setLanguage] = useState<'EN' | 'SE'>('EN');

  // Handle Dark Mode CSS toggle
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
    }
    localStorage.setItem('wsr_dark_mode', darkMode.toString());
  }, [darkMode]);

  const setDarkMode = (val: boolean) => {
    setDarkModeState(val);
    addNotification(val ? "Dark mode enabled" : "Light mode enabled", "info");
  };

  const login = (email: string, role: 'buyer' | 'seller' | 'agent' | 'admin') => {
    let name = "Guest User";
    let agentId: string | undefined;
    
    if (role === 'admin') name = "Alexander West";
    else if (role === 'agent') {
      const agents = db.getAgents();
      const randomAgent = agents[0];
      name = randomAgent.name;
      agentId = randomAgent.id;
    } else if (role === 'seller') name = "Sarah Jenkins";
    else name = "David Miller";

    const user: User = { id: `user-${Date.now()}`, name, email, role, agentId };
    setCurrentUser(user);
    localStorage.setItem('wsr_user', JSON.stringify(user));
    addNotification(`Welcome back, ${name} (${role})`, "success");
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('wsr_user');
    addNotification("Logged out successfully", "info");
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      let updated;
      if (prev.includes(id)) {
        updated = prev.filter((favId) => favId !== id);
        addNotification("Removed from favorites", "info");
      } else {
        updated = [...prev, id];
        addNotification("Added to favorites", "success");
      }
      localStorage.setItem('wsr_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleCompare = (property: Property) => {
    setCompareCart((prev) => {
      const exists = prev.some((p) => p.id === property.id);
      if (exists) {
        addNotification(`${property.title} removed from comparison`, "info");
        return prev.filter((p) => p.id !== property.id);
      }
      if (prev.length >= 3) {
        addNotification("Comparison limit reached (maximum 3 properties)", "warning");
        return prev;
      }
      addNotification(`${property.title} added to comparison`, "success");
      return [...prev, property];
    });
  };

  const addNotification = (message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    const id = `notif-${Date.now()}`;
    setNotifications((prev) => [...prev, { id, message, type }]);
    
    // Auto-remove notification after 4 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 4000);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        darkMode,
        setDarkMode,
        currentUser,
        login,
        logout,
        favorites,
        toggleFavorite,
        compareCart,
        toggleCompare,
        notifications,
        addNotification,
        removeNotification,
        language,
        setLanguage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
