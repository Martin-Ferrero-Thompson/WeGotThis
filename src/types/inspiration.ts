export interface DailyInspiration {
  quote: string;
  prompt: string;
  reflection: string;
  imagePath: string;
}

export interface SeasonData {
  [date: string]: DailyInspiration;
}

export interface InspirationData {
  metadata: {
    description: string;
    seasons: {
      Winter: string[];
      Spring: string[];
      Summer: string[];
      Autumn: string[];
    };
    totalDays: number;
    lastUpdated: string;
    version: string;
  };
  Winter: SeasonData;
  Spring: SeasonData;
  Summer: SeasonData;
  Autumn: SeasonData;
}