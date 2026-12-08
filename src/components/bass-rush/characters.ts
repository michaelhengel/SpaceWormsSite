import eclipseImg from '@/assets/characters/eclipse.webp';
import nebulaImg from '@/assets/characters/nebula.webp';
import terraImg from '@/assets/characters/terra.webp';
import voidImg from '@/assets/characters/void.webp';

export const CHARACTERS = [
  { id: 'eclipse', name: 'Eclipse', img: eclipseImg, accent: '#b6f05a', role: 'Clear-water scout', perk: 'Bright profile. Bass spot you fast.' },
  { id: 'nebula', name: 'Nebula', img: nebulaImg, accent: '#c08cf0', role: 'Deep-water operator', perk: 'Dark silhouette in low light.' },
  { id: 'terra', name: 'Terra', img: terraImg, accent: '#c5c873', role: 'Stealth specialist', perk: 'Blends in on pressured lakes.' },
  { id: 'void', name: 'Void', img: voidImg, accent: '#6ea8ff', role: 'Night striker', perk: 'High contrast in muddy water.' },
] as const;

export type Character = (typeof CHARACTERS)[number];

export const RANKS = [
  { at: 0, label: 'Cadet' },
  { at: 6, label: 'Tracker' },
  { at: 12, label: 'Hunter' },
  { at: 18, label: 'Bass Commander' },
];
export const rankFor = (n: number) => [...RANKS].reverse().find((r) => n >= r.at)!;
