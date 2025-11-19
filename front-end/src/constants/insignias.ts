import type { Badge } from '../types/insignias';

export const DEFAULT_BADGE: Omit<Badge, 'id' | 'name'> = {
  shape: 'circle',
  text: 'Insignia',
  textColor: '#ffffff',
  fontSize: 24,
  fontFamily: 'Arial, sans-serif',
  backgroundColor: '#3b82f6',
  borderColor: '#1e40af',
  borderWidth: 4,
  imageUrl: null,
};

export const FONT_FAMILIES = [
  'Arial, sans-serif',
  'Georgia, serif',
  'Times New Roman, serif',
  'Courier New, monospace',
  'Verdana, sans-serif',
  'Impact, sans-serif',
  'Comic Sans MS, cursive',
];