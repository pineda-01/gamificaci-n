export type BadgeShape = 'circle' | 'square' | 'shield' | 'hexagon';

export interface Badge {
  id: string;
  name: string;
  shape: BadgeShape;
  text: string;
  textColor: string;
  fontSize: number;
  fontFamily: string;
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  imageUrl: string | null;
  created_at?: string;
}