// src/components/CreadorInsignias.tsx
import React, { useEffect, useState } from 'react';
import type { Badge } from '../types/insignias';
import BibliotecaInsignias from './creador-Insignias/BibliotecaInsignias';
import EditorInsignias from './creador-Insignias/EditorInsignias';
import { supabase } from '../constants/supabase';

const CreadorInsignias: React.FC = () => {
  const [insignias, setInsignias] = useState<Badge[]>([]);
  const [modoEdicion, setModoEdicion] = useState<'lista' | 'editor'>('lista');
  const [insigniaEditando, setInsigniaEditando] = useState<Badge | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // Cargar insignias desde Supabase al montar
  useEffect(() => { 
    const loadInsignias = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('insignias')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error cargando insignias:', error);
          return;
        }

        const mapped: Badge[] = (data as any[]).map((row: any) => ({
        id: row.id,
        name: row.name,
        text: row.text,
        shape: row.shape,
        backgroundColor: row.background_color,
        borderColor: row.border_color,
        borderWidth: row.border_width,
        textColor: row.text_color,
        fontSize: row.font_size,
        fontFamily: row.font_family,
        imageUrl: row.image_url,
        created_at: row.created_at,
      }));

        setInsignias(mapped);
      } catch (err) {
        console.error('Excepción cargando insignias:', err);
      } finally {
        setLoading(false);
      }
    };

    loadInsignias();
  }, []);

  const manejarAgregarNueva = () => {
    setInsigniaEditando(null);
    setModoEdicion('editor');
  };

  const manejarEditar = (insignia: Badge) => {
    setInsigniaEditando(insignia);
    setModoEdicion('editor');
  };

  // Guardar (insertar o actualizar) en Supabase
  const manejarGuardar = async (insignia: Badge) => {
    // Validación mínima
    if (!insignia.name || !insignia.text) {
      alert('El nombre y la descripción son obligatorios.');
      return;
    }

    try {
      // Si tiene id no vacío => actualizar
      if (insignia.id && insignia.id.trim() !== '') {
        console.log('Actualizando insignia en Supabase:', insignia);
        const { data, error } = await supabase
          .from('insignias')
          .update({
            name: insignia.name,
            text: insignia.text,
            shape: insignia.shape,
            background_color: insignia.backgroundColor,
            border_color: insignia.borderColor,
            border_width: insignia.borderWidth,
            text_color: insignia.textColor,
            font_size: insignia.fontSize,
            font_family: insignia.fontFamily,
            image_url: insignia.imageUrl ?? null
          })
          .eq('id', insignia.id)
          .select()
          .single();

        if (error) {
          console.error('Error actualizando insignia:', error);
          alert('No se pudo actualizar la insignia. Revisa la consola.');
          return;
        }

        // Actualizar estado local
        setInsignias(prev =>
          prev.map(i =>
            i.id === insignia.id
              ? {
                  ...i,
                  name: data.name,
                  text: data.text,
                  shape: data.shape,
                  backgroundColor: data.background_color,
                  borderColor: data.border_color,
                  borderWidth: data.border_width,
                  textColor: data.text_color,
                  fontSize: data.font_size,
                  fontFamily: data.font_family,
                  imageUrl: data.image_url ?? null,
                  created_at: data.created_at
                }
              : i
          )
        );
      } else {
        // Insertar nueva insignia (BD genera id)
        console.log('Insertando insignia en Supabase:', insignia);
        const { data, error } = await supabase
          .from('insignias')
          .insert([
            {
              name: insignia.name,
              text: insignia.text,
              shape: insignia.shape,
              background_color: insignia.backgroundColor,
              border_color: insignia.borderColor,
              border_width: insignia.borderWidth,
              text_color: insignia.textColor,
              font_size: insignia.fontSize,
              font_family: insignia.fontFamily,
              image_url: insignia.imageUrl ?? null
            }
          ])
          .select()
          .single();

        if (error) {
          console.error('Error insertando insignia:', error);
          alert('No se pudo crear la insignia. Revisa la consola.');
          return;
        }

        const nueva: Badge = {
          id: data.id,
          name: data.name,
          text: data.text,
          shape: data.shape,
          backgroundColor: data.background_color,
          borderColor: data.border_color,
          borderWidth: data.border_width,
          textColor: data.text_color,
          fontSize: data.font_size,
          fontFamily: data.font_family,
          imageUrl: data.image_url ?? null,
          created_at: data.created_at
        };

        setInsignias(prev => [nueva, ...prev]);
      }

      // Volver a la lista
      setModoEdicion('lista');
      setInsigniaEditando(null);
    } catch (err) {
      console.error('Excepción al guardar insignia:', err);
      alert('Ocurrió un error al guardar la insignia. Revisa la consola.');
    }
  };

  const manejarEliminar = async (id: string) => {
    const confirm = window.confirm('¿Eliminar esta insignia? Esta acción no se puede deshacer.');
    if (!confirm) return;

    try {
      const { error } = await supabase.from('insignias').delete().eq('id', id);
      if (error) {
        console.error('Error eliminando insignia:', error);
        alert('No se pudo eliminar la insignia.');
        return;
      }
      setInsignias(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      console.error('Excepción eliminando insignia:', err);
      alert('Ocurrió un error al eliminar la insignia.');
    }
  };

  const manejarCancelar = () => {
    setModoEdicion('lista');
    setInsigniaEditando(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Creador de Insignias</h2>
          <p className="text-gray-400">Diseña y personaliza tus propias insignias</p>
        </div>

        {modoEdicion === 'lista' ? (
          <BibliotecaInsignias
            insignias={insignias}
            onAgregarNueva={manejarAgregarNueva}
            onEditar={manejarEditar}
            onEliminar={manejarEliminar}
          />
        ) : (
          <EditorInsignias
            insigniaInicial={insigniaEditando}
            onGuardar={manejarGuardar}
            onCancelar={manejarCancelar}
          />
        )}
      </div>
    </div>
  );
};

export default CreadorInsignias;
