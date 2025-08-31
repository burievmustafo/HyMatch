import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Job } from '@/types/Job';

export type SortKey = 'hourlyWage' | 'homeCommute' | 'schoolCommute';
export type SortOrder = 'asc' | 'desc';

export interface SortState {
  key: SortKey | null;
  order: SortOrder;
}

interface SortContextType {
  sortState: SortState;
  setSortKey: (key: SortKey) => void;
  setSortOrder: (order: SortOrder) => void;
  toggleSortOrder: () => void;
  resetSort: () => void;
  applySort: (jobs: Job[]) => Job[];
}

const SortContext = createContext<SortContextType | undefined>(undefined);

export function SortProvider({ children }: { children: ReactNode }) {
  const [sortState, setSortState] = useState<SortState>({
    key: null,
    order: 'desc', // Default: wage → descending, commute → ascending
  });

  const setSortKey = (key: SortKey) => {
    setSortState(prev => ({
      key,
      order: key === 'hourlyWage' ? 'desc' : 'asc', // wage descending, commute ascending by default
    }));
  };

  const setSortOrder = (order: SortOrder) => {
    setSortState(prev => ({
      ...prev,
      order,
    }));
  };

  const toggleSortOrder = () => {
    setSortState(prev => ({
      ...prev,
      order: prev.order === 'asc' ? 'desc' : 'asc',
    }));
  };

  const resetSort = () => {
    setSortState({
      key: null,
      order: 'desc',
    });
  };

  const applySort = (jobs: Job[]): Job[] => {
    if (!sortState.key) {
      return jobs;
    }

    const sortedJobs = [...jobs].sort((a, b) => {
      let aValue: number | undefined;
      let bValue: number | undefined;

      switch (sortState.key) {
        case 'hourlyWage':
          aValue = a.hourlyWage;
          bValue = b.hourlyWage;
          break;
        case 'homeCommute':
          aValue = a.commuteTimeFromHome;
          bValue = b.commuteTimeFromHome;
          break;
        case 'schoolCommute':
          aValue = a.commuteTimeFromSchool;
          bValue = b.commuteTimeFromSchool;
          break;
        default:
          return 0;
      }

      // Handle undefined values
      if (aValue === undefined && bValue === undefined) return 0;
      if (aValue === undefined) return 1;
      if (bValue === undefined) return -1;

      const comparison = aValue - bValue;
      return sortState.order === 'asc' ? comparison : -comparison;
    });

    return sortedJobs;
  };

  return (
    <SortContext.Provider value={{
      sortState,
      setSortKey,
      setSortOrder,
      toggleSortOrder,
      resetSort,
      applySort,
    }}>
      {children}
    </SortContext.Provider>
  );
}

export function useSortContext() {
  const context = useContext(SortContext);
  if (context === undefined) {
    throw new Error('useSortContext must be used within a SortProvider');
  }
  return context;
}

export function useSort() {
  const context = useContext(SortContext);
  if (context === undefined) {
    throw new Error('useSort must be used within a SortProvider');
  }
  return context;
}
