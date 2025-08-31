import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Filters {
  jobTypes: string[];         // 希望職種
  jpLevel: string[];          // 日本語レベル
  wageMin?: number;           // 時給 min
  wageMax?: number;           // 時給 max
  commutePerks: string[];     // 通勤に便利なこと
  workValues: string[];       // 仕事で大事な事
  employmentType: string[];   // 雇用形態
  employmentPeriod: string[]; // 雇用期間
}

interface FilterContextType {
  filters: Filters;
  setFilters: (filters: Filters) => void;
  updateFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  resetFilters: () => void;
  hasActiveFilters: () => boolean;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

const initialFilters: Filters = {
  jobTypes: [],
  jpLevel: [],
  wageMin: undefined,
  wageMax: undefined,
  commutePerks: [],
  workValues: [],
  employmentType: [],
  employmentPeriod: [],
};

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(initialFilters);

  const updateFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const hasActiveFilters = () => {
    return (
      filters.jobTypes.length > 0 ||
      filters.jpLevel.length > 0 ||
      filters.wageMin !== undefined ||
      filters.wageMax !== undefined ||
      filters.commutePerks.length > 0 ||
      filters.workValues.length > 0 ||
      filters.employmentType.length > 0 ||
      filters.employmentPeriod.length > 0
    );
  };

  return (
    <FilterContext.Provider value={{
      filters,
      setFilters,
      updateFilter,
      resetFilters,
      hasActiveFilters,
    }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilterContext() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilterContext must be used within a FilterProvider');
  }
  return context;
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
}
