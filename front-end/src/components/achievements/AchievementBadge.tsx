import React from 'react';
import type { Achievement } from '../../types';

interface AchievementBadgeProps {
  achievement: Achievement;
  onClick: () => void;
}

const AchievementBadge: React.FC<AchievementBadgeProps> = ({ achievement, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-transform transform hover:scale-105 ${achievement.colorClasses}`}
    >
      {achievement.icon}
      <span>{achievement.name}</span>
    </button>
  );
};

export default AchievementBadge;