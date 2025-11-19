import React, { useState, type ChangeEvent } from 'react'; // ← CON 'type' para ChangeEvent
import type { Badge, BadgeShape } from '../../types/insignias';
import CanvasInsignia from './CanvasInsignia';
import { DEFAULT_BADGE, FONT_FAMILIES } from '../../constants/insignias';
import { UploadIcon } from './Icons';
interface EditorInsigniasProps {
  insigniaInicial: Badge | null;
  onGuardar: (insignia: Badge) => void;
  onCancelar: () => void;
}
const EditorInsignias: React.FC<EditorInsigniasProps> = ({ 
  insigniaInicial, 
  onGuardar, 
  onCancelar 
}) => {
  const [insignia, setInsignia] = useState<Badge>(
    insigniaInicial || {
      id: '',
      name: 'Nueva Insignia',
      ...DEFAULT_BADGE
    }
  );
  const manejarCambioInput = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const esNumero = type === 'number' || type === 'range';
    setInsignia(prev => ({ ...prev, [name]: esNumero ? Number(value) : value }));
  };
  const manejarSubidaImagen = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setInsignia(prev => ({ ...prev, imageUrl: event.target?.result as string }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  const manejarGuardar = () => {
    if (!insignia.name.trim()) {
      alert("Por favor, dale un nombre a tu insignia.");
      return;
    }
    onGuardar(insignia);
  };
  const FORMAS: { key: BadgeShape; label: string }[] = [
    { key: 'circle', label: 'Círculo' },
    { key: 'square', label: 'Cuadrado' },
    { key: 'shield', label: 'Escudo' },
    { key: 'hexagon', label: 'Hexágono' },
  ];
  return (
    <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-2xl max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Panel de Controles */}
        <div className="lg:col-span-1 space-y-6 overflow-y-auto max-h-[75vh] p-2">
          {/* General */}
          <div className="space-y-2">
            <label htmlFor="name" className="font-medium text-white">Nombre de la Insignia</label>
            <input 
              id="name" 
              name="name" 
              type="text" 
              value={insignia.name} 
              onChange={manejarCambioInput} 
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            />
          </div>
          {/* Forma */}
          <div className="space-y-2">
            <label className="font-medium text-white">Forma</label>
            <div className="grid grid-cols-2 gap-2">
              {FORMAS.map(forma => (
                <button 
                  key={forma.key} 
                  onClick={() => setInsignia(p => ({...p, shape: forma.key}))} 
                  className={`py-2 px-3 rounded-md text-sm transition-colors ${
                    insignia.shape === forma.key 
                      ? 'bg-indigo-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {forma.label}
                </button>
              ))}
            </div>
          </div>
          {/* Colores y Borde */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="backgroundColor" className="font-medium text-white text-sm">Color de Fondo</label>
              <input 
                id="backgroundColor" 
                name="backgroundColor" 
                type="color" 
                value={insignia.backgroundColor} 
                onChange={manejarCambioInput} 
                className="w-full h-10 rounded-md bg-gray-700 border-gray-600"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="borderColor" className="font-medium text-white text-sm">Color del Borde</label>
              <input 
                id="borderColor" 
                name="borderColor" 
                type="color" 
                value={insignia.borderColor} 
                onChange={manejarCambioInput} 
                className="w-full h-10 rounded-md bg-gray-700 border-gray-600"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="borderWidth" className="font-medium text-white text-sm">
              Ancho del Borde: {insignia.borderWidth}px
            </label>
            <input 
              id="borderWidth" 
              name="borderWidth" 
              type="range" 
              min="0" 
              max="20" 
              value={insignia.borderWidth} 
              onChange={manejarCambioInput} 
              className="w-full"
            />
          </div>      
          {/* Texto */}
          <div className="space-y-2">
            <label htmlFor="text" className="font-medium text-white">Texto</label>
            <input 
              id="text" 
              name="text" 
              type="text" 
              value={insignia.text} 
              onChange={manejarCambioInput} 
              maxLength={15} 
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="textColor" className="font-medium text-white text-sm">Color del Texto</label>
                <input 
                  id="textColor" 
                  name="textColor" 
                  type="color" 
                  value={insignia.textColor} 
                  onChange={manejarCambioInput} 
                  className="w-full h-10 rounded-md bg-gray-700 border-gray-600"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="fontSize" className="font-medium text-white text-sm">
                  Tamaño de Fuente: {insignia.fontSize}px
                </label>
                <input 
                  id="fontSize" 
                  name="fontSize" 
                  type="range" 
                  min="8" 
                  max="80" 
                  value={insignia.fontSize} 
                  onChange={manejarCambioInput} 
                  className="w-full"
                />
              </div>
            </div>
            <select 
              name="fontFamily" 
              value={insignia.fontFamily} 
              onChange={manejarCambioInput} 
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 mt-2 text-white"
            >
              {FONT_FAMILIES.map(font => (
                <option key={font} value={font}>{font.split(',')[0]}</option>
              ))}
            </select>
          </div>
          {/* Imagen */}
          <div className="space-y-2">
            <label className="font-medium text-white">Icono / Imagen</label>
            <label 
              htmlFor="imageUpload" 
              className="w-full flex items-center justify-center gap-2 bg-gray-700 border border-dashed border-gray-500 rounded-md px-3 py-4 cursor-pointer hover:border-indigo-500 text-gray-300"
            >
              <UploadIcon />
              <span>{insignia.imageUrl ? 'Cambiar Imagen' : 'Subir Imagen'}</span>
            </label>
            <input 
              id="imageUpload" 
              type="file" 
              accept="image/png, image/jpeg" 
              onChange={manejarSubidaImagen} 
              className="hidden"
            />
            {insignia.imageUrl && (
              <button 
                onClick={() => setInsignia(p => ({...p, imageUrl: null}))} 
                className="w-full text-sm text-red-400 hover:text-red-300"
              >
                Quitar Imagen
              </button>
            )}
          </div>
        </div>
        {/* Panel de Vista Previa */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center bg-gray-900/50 rounded-lg p-6 min-h-[400px] lg:min-h-0">
          <div className="transform scale-125">
            <CanvasInsignia insignia={insignia} />
          </div>
        </div>
      </div>
      {/* Acciones */}
      <div className="mt-8 flex justify-end space-x-4">
        <button 
          onClick={onCancelar} 
          className="px-6 py-2 rounded-md bg-gray-600 hover:bg-gray-500 text-white font-semibold transition-colors"
        >
          Cancelar
        </button>
        <button 
          onClick={manejarGuardar} 
          className="px-6 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
        >
          Guardar Insignia
        </button>
      </div>
    </div>
  );
};
export default EditorInsignias;