import React, { useRef, useState } from 'react';
import type { Badge } from '../../types/insignias';
import CanvasInsignia from './CanvasInsignia';
import { PlusIcon, PencilIcon, TrashIcon, DownloadIcon, XIcon } from './Icons';

declare global {
  interface Window {
    htmlToImage: {
      toPng: (node: HTMLElement, options?: any) => Promise<string>;
    };
  }
}

interface BibliotecaInsigniasProps {
  insignias: Badge[];
  onAgregarNueva: () => void;
  onEditar: (insignia: Badge) => void;
  onEliminar: (id: string) => void;
}

const TarjetaInsignia: React.FC<{ 
  insignia: Badge; 
  onEditar: () => void; 
  onEliminar: () => void; 
}> = ({ insignia, onEditar, onEliminar }) => {
  const insigniaRef = useRef<HTMLDivElement>(null);
  const [isDescargando, setIsDescargando] = useState(false);

  const manejarDescarga = async () => {
    if (!insigniaRef.current || !window.htmlToImage) return;
    setIsDescargando(true);
    try {
      const dataUrl = await window.htmlToImage.toPng(insigniaRef.current, {
        quality: 1,
        pixelRatio: 3,
        style: {
          transform: 'scale(1)',
        }
      });
      const link = document.createElement('a');
      link.download = `${insignia.name.replace(/\s+/g, '_').toLowerCase()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Error al descargar', error);
    } finally {
      setIsDescargando(false);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-indigo-500/50 hover:scale-105">
      <div className="p-4 flex-grow flex items-center justify-center bg-gray-900/50">
        <div ref={insigniaRef} style={{ transform: 'scale(0.8)' }}>
          <CanvasInsignia insignia={insignia} />
        </div>
      </div>
      <div className="p-4 bg-gray-800">
        <h3 className="text-lg font-semibold truncate">{insignia.name}</h3>
        <div className="flex justify-end items-center space-x-2 mt-4">
          <button 
            onClick={manejarDescarga} 
            disabled={isDescargando} 
            className="p-2 rounded-full text-gray-400 hover:bg-green-500 hover:text-white transition-colors duration-200 disabled:opacity-50" 
            title="Descargar"
          >
            <DownloadIcon />
          </button>
          <button 
            onClick={onEditar} 
            className="p-2 rounded-full text-gray-400 hover:bg-blue-500 hover:text-white transition-colors duration-200" 
            title="Editar"
          >
            <PencilIcon />
          </button>
          <button 
            onClick={onEliminar} 
            className="p-2 rounded-full text-gray-400 hover:bg-red-500 hover:text-white transition-colors duration-200" 
            title="Eliminar"
          >
            <TrashIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

const BibliotecaInsignias: React.FC<BibliotecaInsigniasProps> = ({ 
  insignias, 
  onAgregarNueva, 
  onEditar, 
  onEliminar 
}) => {
  const [insigniaAEliminar, setInsigniaAEliminar] = useState<Badge | null>(null);

  const confirmarEliminacion = () => {
    if (insigniaAEliminar) {
      onEliminar(insigniaAEliminar.id);
      setInsigniaAEliminar(null);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        <button
          onClick={onAgregarNueva}
          className="flex flex-col items-center justify-center h-full min-h-[280px] bg-gray-800 rounded-lg border-2 border-dashed border-gray-600 text-gray-400 hover:border-indigo-500 hover:text-indigo-400 transition-all duration-300"
        >
          <PlusIcon className="w-12 h-12" />
          <span className="mt-2 font-semibold">Añadir Nueva Insignia</span>
        </button>
        {insignias.map(insignia => (
          <TarjetaInsignia
            key={insignia.id}
            insignia={insignia}
            onEditar={() => onEditar(insignia)}
            onEliminar={() => setInsigniaAEliminar(insignia)}
          />
        ))}
      </div>

      {insigniaAEliminar && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-lg shadow-xl p-6 max-w-sm w-full">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Confirmar Eliminación</h2>
              <button onClick={() => setInsigniaAEliminar(null)} className="p-1 rounded-full hover:bg-gray-700">
                <XIcon />
              </button>
            </div>
            <p className="mt-4 text-gray-300">
              ¿Estás seguro de que quieres eliminar la insignia "{insigniaAEliminar.name}"? Esta acción no se puede deshacer.
            </p>
            <div className="mt-6 flex justify-end space-x-4">
              <button onClick={() => setInsigniaAEliminar(null)} className="px-4 py-2 rounded-md bg-gray-600 hover:bg-gray-500 text-white font-semibold transition-colors">
                Cancelar
              </button>
              <button onClick={confirmarEliminacion} className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-500 text-white font-semibold transition-colors">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BibliotecaInsignias;