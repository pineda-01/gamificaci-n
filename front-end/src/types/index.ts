

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  colorClasses: string;
  experience: number;
}

export interface Player {
  id: string;
  name: string;
  avatarUrl: string;
  level: number;
  points: number;
  achievements: Achievement[];
}

// En lugar de enum, usamos un objeto constante
export const MissionType = {
  DAILY: 'daily',
  WEEKLY: 'weekly'
} as const;

// Tipo para los valores de MissionType
export type MissionType = typeof MissionType[keyof typeof MissionType];

export interface Mission {
  id: string;
  title: string;
  type: MissionType;
  completed: boolean;
}