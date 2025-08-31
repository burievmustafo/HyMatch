export interface Job {
  id: string;
  title: string;
  type: string;
  salary: string;
  japaneseLevel: string;
  commuteTime: string;
  location: string;
  workDays: string[];
  highlights: string[];
  // Filter fields
  jobType?: string;           // 希望職種 (cooking, delivery, warehouse, etc.)
  jpLevel?: string;           // 日本語レベル (N1, N2, N3, N4, N5)
  commutePerks?: string[];    // 通勤に便利なこと
  workValues?: string[];      // 仕事で大事な事
  employmentType?: string;    // 雇用形態
  employmentPeriod?: string;  // 雇用期間
  // Sort fields
  hourlyWage?: number;
  dailyWage?: number;
  commuteTimeFromHome?: number;
  commuteTimeFromSchool?: number;
}