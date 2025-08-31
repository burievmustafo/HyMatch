import { Job } from '@/types/Job';
import { SortState } from '@/contexts/SortContext';
import { Filters } from '@/contexts/FilterContext';

export interface QueryState {
  sort: SortState;
  filters: Filters;
}

export function applyQueryState(jobs: Job[], queryState: QueryState): Job[] {
  let filteredJobs = [...jobs];

  // Apply filters
  const { filters } = queryState;

  // Filter by job types
  if (filters.jobTypes.length > 0) {
    filteredJobs = filteredJobs.filter(job => 
      filters.jobTypes.includes(job.type)
    );
  }

  // Filter by Japanese level
  if (filters.jpLevel.length > 0) {
    filteredJobs = filteredJobs.filter(job => 
      filters.jpLevel.includes(job.japaneseLevel || 'N5')
    );
  }

  // Filter by wage range
  if (filters.wageMin !== undefined) {
    filteredJobs = filteredJobs.filter(job => job.wage >= filters.wageMin!);
  }
  if (filters.wageMax !== undefined) {
    filteredJobs = filteredJobs.filter(job => job.wage <= filters.wageMax!);
  }

  // Filter by commute perks (assuming job has commutePerks property)
  if (filters.commutePerks.length > 0) {
    filteredJobs = filteredJobs.filter(job => {
      // This assumes Job type has commutePerks property
      // If not, you can modify based on your Job type structure
      const jobPerks = (job as any).commutePerks || [];
      return filters.commutePerks.some(perk => jobPerks.includes(perk));
    });
  }

  // Filter by work values (assuming job has workValues property)
  if (filters.workValues.length > 0) {
    filteredJobs = filteredJobs.filter(job => {
      // This assumes Job type has workValues property
      // If not, you can modify based on your Job type structure
      const jobValues = (job as any).workValues || [];
      return filters.workValues.some(value => jobValues.includes(value));
    });
  }

  // Apply sorting
  const { sort } = queryState;
  if (sort.key) {
    filteredJobs.sort((a, b) => {
      let aValue: number;
      let bValue: number;

      switch (sort.key) {
        case 'hourlyWage':
          aValue = a.wage;
          bValue = b.wage;
          break;
        case 'homeCommute':
          // Assuming job has homeCommuteTime property in minutes
          aValue = (a as any).homeCommuteTime || 999;
          bValue = (b as any).homeCommuteTime || 999;
          break;
        case 'schoolCommute':
          // Assuming job has schoolCommuteTime property in minutes
          aValue = (a as any).schoolCommuteTime || 999;
          bValue = (b as any).schoolCommuteTime || 999;
          break;
        default:
          return 0;
      }

      // Handle null values - push them to the bottom
      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      const result = aValue - bValue;
      return sort.order === 'asc' ? result : -result;
    });
  }

  return filteredJobs;
}
