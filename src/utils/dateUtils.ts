import type { InspirationData, DailyInspiration } from '../types/inspiration';

export function getCurrentSeason(): string {
  const month = new Date().getMonth() + 1;
  if (month === 12 || month === 1 || month === 2) return 'Winter';
  if (month >= 3 && month <= 5) return 'Spring';
  if (month >= 6 && month <= 8) return 'Summer';
  return 'Autumn';
}

export function getTodayDateString(): string {
  const now = new Date();
  return `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function getInspirationForDate(data: InspirationData, dateStr: string): DailyInspiration | null {
  const seasons = ['Winter', 'Spring', 'Summer', 'Autumn'] as const;
  for (const season of seasons) {
    if (data[season][dateStr]) {
      return data[season][dateStr];
    }
  }
  return null;
}

export function getAllDatesUpToToday(): string[] {
  const today = new Date();
  const dates: string[] = [];
  const currentYear = today.getFullYear();
  
  // Start from Jan 1
  const startDate = new Date(currentYear, 0, 1);
  
  for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
    const dateStr = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    dates.push(dateStr);
  }
  
  return dates;
}

export function formatDateDisplay(dateStr: string): string {
  const [month, day] = dateStr.split('-').map(Number);
  const currentYear = new Date().getFullYear();
  const date = new Date(currentYear, month - 1, day);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function getSeasonForDate(dateStr: string): string {
  const month = parseInt(dateStr.split('-')[0]);
  if (month === 12 || month === 1 || month === 2) return 'Winter';
  if (month >= 3 && month <= 5) return 'Spring';
  if (month >= 6 && month <= 8) return 'Summer';
  return 'Autumn';
}