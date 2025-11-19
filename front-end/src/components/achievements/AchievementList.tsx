import React from 'react';
import type { Achievement } from '../../types';
import AchievementBadge from './AchievementBadge';

interface AchievementListProps {
  achievements: Achievement[];
  onAchievementClick: (achievement: Achievement) => void;
  onDeleteAchievement: (id: string) => void;
}

const AchievementList: React.FC<AchievementListProps> = ({ 
  achievements, 
  onAchievementClick, 
  onDeleteAchievement 
}) => {
  if (achievements.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <p className="text-gray-500">No hay logros creados aún.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Logros Creados ({achievements.length})</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map(achievement => (
          <div key={achievement.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <AchievementBadge 
                achievement={achievement} 
                onClick={() => onAchievementClick(achievement)} 
              />
              <button
                onClick={() => onDeleteAchievement(achievement.id)}
                className="text-red-500 hover:text-red-700 text-sm font-medium"
              >
                Eliminar
              </button>
            </div>
            <p className="text-gray-600 text-sm mb-2">{achievement.description}</p>
            <p className="text-xs text-gray-500">XP: {achievement.experience}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementList;