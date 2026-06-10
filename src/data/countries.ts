import type { CountryCode } from '@/types/resume';

export interface CountryFormat {
  code: CountryCode;
  name: string;
  rules: string[];
  atsRecommendations: string[];
  formattingPresets: { paper: 'Letter'|'A4'; photo: boolean; pages: string; dateFormat: string };
}

export const countryFormats: CountryFormat[] = [
  ['USA','United States','Letter',false,'1 page preferred, 2 pages for senior roles','MM/YYYY'],
  ['CAN','Canada','Letter',false,'1-2 pages','MM/YYYY'],
  ['GBR','United Kingdom','A4',false,'1-2 pages','MMM YYYY'],
  ['ARE','UAE','A4',true,'1-2 pages','MMM YYYY'],
  ['SAU','Saudi Arabia','A4',true,'1-2 pages','MMM YYYY'],
  ['QAT','Qatar','A4',true,'1-2 pages','MMM YYYY'],
  ['DEU','Germany','A4',true,'1-2 pages','DD.MM.YYYY'],
  ['FRA','France','A4',true,'1 page preferred','MM/YYYY'],
  ['NLD','Netherlands','A4',false,'1-2 pages','MM/YYYY'],
  ['AUS','Australia','A4',false,'2-3 pages accepted','MMM YYYY'],
  ['NZL','New Zealand','A4',false,'1-2 pages','MMM YYYY'],
  ['IND','India','A4',false,'1-2 pages','MM/YYYY'],
  ['SGP','Singapore','A4',false,'1-2 pages','MMM YYYY'],
  ['MYS','Malaysia','A4',true,'1-2 pages','MMM YYYY']
].map(([code, name, paper, photo, pages, dateFormat]) => ({
  code: code as CountryCode,
  name: name as string,
  rules: ['Use reverse-chronological order', 'Lead bullets with measurable impact', photo ? 'Photo is acceptable when locally expected' : 'Avoid photo and sensitive personal details'],
  atsRecommendations: ['Use standard section headings', 'Mirror job-description keywords naturally', 'Avoid tables for critical content'],
  formattingPresets: { paper: paper as 'Letter'|'A4', photo: photo as boolean, pages: pages as string, dateFormat: dateFormat as string }
}));
