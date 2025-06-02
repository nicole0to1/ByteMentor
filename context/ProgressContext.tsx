import { createContext, useContext, useState, ReactNode } from 'react';

type ProgressContextType = {
  streak: number;
  totalMinutes: number;
  todayCompleted: boolean;
  incrementStreak: () => void;
  resetStreak: () => void;
  addMinutes: (minutes: number) => void;
  setTodayCompleted: (completed: boolean) => void;
};

const ProgressContext = createContext<ProgressContextType>({
  streak: 0,
  totalMinutes: 0,
  todayCompleted: false,
  incrementStreak: () => {},
  resetStreak: () => {},
  addMinutes: () => {},
  setTodayCompleted: () => {},
});

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [streak, setStreak] = useState(3);
  const [totalMinutes, setTotalMinutes] = useState(45);
  const [todayCompleted, setTodayCompleted] = useState(false);
  
  const incrementStreak = () => {
    setStreak(current => current + 1);
  };
  
  const resetStreak = () => {
    setStreak(0);
  };
  
  const addMinutes = (minutes: number) => {
    setTotalMinutes(current => current + minutes);
  };
  
  const value = {
    streak,
    totalMinutes,
    todayCompleted,
    incrementStreak,
    resetStreak,
    addMinutes,
    setTodayCompleted,
  };
  
  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);