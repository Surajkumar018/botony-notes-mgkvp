import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { units } from '../data';
import { Unit } from '../types';

type View =
  | 'dashboard'
  | 'unit'
  | 'mcq'
  | 'flashcards'
  | 'pyq'
  | 'scientific-names'
  | 'last-night'
  | 'guess-paper';

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  currentView: View;
  setCurrentView: (view: View) => void;
  selectedUnit: Unit | null;
  setSelectedUnit: (unit: Unit | null) => void;
  units: Unit[];
  progress: Record<number, number>;
  setUnitProgress: (unitId: number, percent: number) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [progress, setProgress] = useState<Record<number, number>>(() => {
    const saved = localStorage.getItem('progress');
    return saved ? JSON.parse(saved) : {};
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('progress', JSON.stringify(progress));
  }, [progress]);

  const toggleDarkMode = () => setDarkMode((d: boolean) => !d);

  const setUnitProgress = (unitId: number, percent: number) => {
    setProgress(prev => ({ ...prev, [unitId]: percent }));
  };

  return (
    <AppContext.Provider value={{
      darkMode,
      toggleDarkMode,
      currentView,
      setCurrentView,
      selectedUnit,
      setSelectedUnit,
      units,
      progress,
      setUnitProgress,
      searchQuery,
      setSearchQuery,
      sidebarOpen,
      setSidebarOpen,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
