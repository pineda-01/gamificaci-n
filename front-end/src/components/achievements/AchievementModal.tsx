import React from 'react';
import type { Achievement } from '../../types';

interface AchievementModalProps {
  achievement: Achievement | null;
  onClose: () => void;
}

const AchievementModal: React.FC<AchievementModalProps> = ({ achievement, onClose }) => {
  if (!achievement) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-xl p-8 max-w-sm w-full text-center transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
        style={{ animationFillMode: 'forwards' }}
      >
        <div className={`mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center text-3xl ${achievement.colorClasses}`}>
          {achievement.icon}
        </div>
        <h2 className={`text-2xl font-bold ${achievement.colorClasses.replace('bg-', 'text-').replace('-100', '-700')}`}>
          {achievement.name}
        </h2>
        <p className="text-gray-600 mt-2 mb-6">
          {achievement.description}
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Experiencia: <span className="font-bold">{achievement.experience} XP</span>
        </p>
        <button 
          onClick={onClose}
          className="bg-purple-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-purple-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
        >
          ¡Entendido!
        </button>
      </div>
      <style>{`
        @keyframes fade-in-scale {
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default AchievementModal;