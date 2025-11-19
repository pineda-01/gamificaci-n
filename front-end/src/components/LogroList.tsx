import React, { useEffect, useState } from "react";
import type { Achievement } from "../types";
import AchievementForm from "./achievements/AchievementForm";
import AchievementList from "./achievements/AchievementList";
import AchievementModal from "./achievements/AchievementModal";
import { supabase } from "../constants/supabase";

const LogroList: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [loading, setLoading] = useState(false);

  // Cargar logros al iniciar
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("achievements").select("*").order("created_at", { ascending: false });
      setLoading(false);

      if (error) {
        console.error("Error cargando logros:", error);
        return;
      }
      setAchievements(data as Achievement[]);
    };

    load();
  }, []);

  

  // Agregar logro (usa exactamente los campos que maneja tu formulario)
  const handleAddAchievement = async (achievementData: Omit<Achievement, "id">) => {
    // achievementData tiene: name, description, experience, icon, colorClasses
    console.log("Enviando a Supabase:", achievementData);  // ← AQUÍ

    const { data, error } = await supabase
      .from("achievements")
      .insert([{
      name: achievementData.name,
      description: achievementData.description,
      experience: achievementData.experience,
      icon: achievementData.icon,
      colorclasses: achievementData.colorClasses  // ← corregido
      }])
      .select()
      .single();



    if (error) {
      console.error("Error al guardar logro:", error);
      return;
    }

    // Añadir al estado local
    setAchievements(prev => [data as Achievement, ...prev]);
  };

  // Eliminar logro
  const handleDeleteAchievement = async (id: string) => {
    const { error } = await supabase.from("achievements").delete().eq("id", id);
    if (error) {
      console.error("Error al eliminar logro:", error);
      return;
    }
    setAchievements(prev => prev.filter(a => a.id !== id));
  };

  const handleAchievementClick = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
  };

  const handleCloseModal = () => {
    setSelectedAchievement(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Gestor de Logros</h2>
          <p className="text-gray-600">Crea y gestiona los logros de tu aplicación</p>
        </div>

        <AchievementForm onAddAchievement={handleAddAchievement} />

        {loading ? (
          <div className="text-center text-gray-500">Cargando logros...</div>
        ) : (
          <AchievementList
            achievements={achievements}
            onAchievementClick={handleAchievementClick}
            onDeleteAchievement={handleDeleteAchievement}
          />
        )}

        <AchievementModal achievement={selectedAchievement} onClose={handleCloseModal} />
      </div>
    </div>
  );
};

export default LogroList;
