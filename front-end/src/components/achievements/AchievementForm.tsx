import React, { useState } from 'react';
import type { Achievement } from '../../types';

interface AchievementFormProps {
  onAddAchievement: (achievement: Omit<Achievement, 'id'>) => void;
}

// Lista de íconos disponibles (emojis)
const iconOptions = [
  { value: '🏆', label: 'Trofeo' },
  { value: '⭐', label: 'Estrella' },
  { value: '🚀', label: 'Cohete' },
  { value: '🎯', label: 'Diana' },
  { value: '💡', label: 'Bombilla' },
  { value: '👑', label: 'Corona' },
  { value: '🏅', label: 'Medalla' },
  { value: '📚', label: 'Libros' },
  { value: '🎓', label: 'Graduación' },
  { value: '⚡', label: 'Energía' },
  { value: '🔑', label: 'Llave' },
  { value: '🛡️', label: 'Escudo' },
  { value: '💎', label: 'Diamante' },
  { value: '🔥', label: 'Fuego' },
  { value: '🌱', label: 'Planta' },
  { value: '🚩', label: 'Bandera' },
  { value: '🎨', label: 'Arte' },
  { value: '🧠', label: 'Cerebro' },
  { value: '💪', label: 'Fuerza' },
  { value: '🌟', label: 'Estrella brillante' },
];

const colorOptions = [
  { value: 'bg-blue-100 text-blue-800', label: 'Azul' },
  { value: 'bg-green-100 text-green-800', label: 'Verde' },
  { value: 'bg-yellow-100 text-yellow-800', label: 'Amarillo' },
  { value: 'bg-red-100 text-red-800', label: 'Rojo' },
  { value: 'bg-purple-100 text-purple-800', label: 'Morado' },
  { value: 'bg-pink-100 text-pink-800', label: 'Rosa' },
  { value: 'bg-indigo-100 text-indigo-800', label: 'Índigo' },
  { value: 'bg-gray-100 text-gray-800', label: 'Gris' },
];

const AchievementForm: React.FC<AchievementFormProps> = ({ onAddAchievement }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [experience, setExperience] = useState('');
  const [icon, setIcon] = useState('🏆'); // Valor por defecto
  const [colorClasses, setColorClasses] = useState('bg-blue-100 text-blue-800');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!name || !description || !experience) {
      alert('Por favor completa todos los campos');
      return;
    }

    const newAchievement: Omit<Achievement, 'id'> = {
      name,
      description,
      experience: parseInt(experience),
      colorClasses,
      icon
    };

    onAddAchievement(newAchievement);
    
    // Reset form
    setName('');
    setDescription('');
    setExperience('');
    setIcon('🏆');
    setColorClasses('bg-blue-100 text-blue-800');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Crear Nuevo Logro</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo Nombre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre del logro
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Primer Nivel Completado"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Campo Descripción */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descripción del logro
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ej: Completar el primer nivel del curso"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            rows={3}
          />
        </div>

        {/* Campo Experiencia */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Experiencia (XP)
          </label>
          <input
            type="number"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="Ej: 100"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Selector de Ícono - MEJORADO */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ícono del logro
          </label>
          <div className="grid grid-cols-5 sm:grid-cols-8 gap-2 mb-3">
            {iconOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setIcon(option.value)}
                className={`p-2 rounded-lg border-2 text-xl transition-all ${
                  icon === option.value 
                    ? 'border-purple-500 bg-purple-50 scale-110' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                title={option.label}
              >
                {option.value}
              </button>
            ))}
          </div>
          <div className="text-sm text-gray-500">
            Ícono seleccionado: <span className="font-semibold">{icon}</span>
          </div>
        </div>

        {/* Selector de Color */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Color del logro
          </label>
          <select
            value={colorClasses}
            onChange={(e) => setColorClasses(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {colorOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Vista Previa del Logro */}
        <div className="p-4 bg-gray-50 rounded-lg border">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Vista previa:</h4>
          <div className={`flex items-center gap-2 text-sm font-semibold px-3 py-2 rounded-full w-fit ${colorClasses}`}>
            <span>{icon}</span>
            <span>{name || "Nombre del logro"}</span>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-200"
        >
          Crear Logro
        </button>
      </form>
    </div>
  );
};

export default AchievementForm;