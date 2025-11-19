// src/constants/index.ts
import type { Mission, MissionType } from '../types';

// Misiones de ejemplo
export const missions: Mission[] = [
  {
    id: '1',
    title: 'Completar 5 lecciones',
    type: 'daily' as MissionType,
    completed: false
  },
  {
    id: '2',
    title: 'Obtener 100 puntos',
    type: 'daily' as MissionType,
    completed: true
  },
  {
    id: '3',
    title: 'Completar 20 lecciones',
    type: 'weekly' as MissionType,
    completed: false
  },
  {
    id: '4',
    title: 'Alcanzar nivel 5',
    type: 'weekly' as MissionType,
    completed: true
  }
];

// Logros de ejemplo para mostrar en la lista
export const sampleAchievements = [
  {
    id: '1',
    name: 'Primer Paso',
    description: 'Completar tu primera lección',
    icon: '🚀',
    colorClasses: 'bg-blue-100 text-blue-800',
    experience: 50
  },
  {
    id: '2', 
    name: 'Estudiante Destacado',
    description: 'Alcanzar 1000 puntos de experiencia',
    icon: '⭐',
    colorClasses: 'bg-yellow-100 text-yellow-800',
    experience: 100
  },
  {
    id: '3',
    name: 'Explorador',
    description: 'Completar 10 lecciones diferentes',
    icon: '🧭',
    colorClasses: 'bg-green-100 text-green-800', 
    experience: 150
  }
];