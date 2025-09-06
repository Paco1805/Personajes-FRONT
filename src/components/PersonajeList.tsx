import React, { useEffect, useState } from "react";
import api from "../services/api";
import PersonajeForm from "./PersonajeForm";

interface Personaje {
  id: number;
  nombre: string;
  serie: string;
  imagenes: string[];
}

const PersonajeList: React.FC = () => {
  const [personajes, setPersonajes] = useState<Personaje[]>([]);
  const [editing, setEditing] = useState<Personaje | null>(null);

  const fetchPersonajes = async () => {
    const { data } = await api.get("/personajes");
    setPersonajes(data);
  };

  useEffect(() => {
    fetchPersonajes();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold">Personajes</h2>
      <PersonajeForm onSuccess={fetchPersonajes} />

      {editing && (
        <div className="mt-4">
          <h3 className="text-xl">Editar</h3>
          <PersonajeForm personaje={editing} onSuccess={() => { setEditing(null); fetchPersonajes(); }} />
        </div>
      )}

      <ul className="mt-4 space-y-2">
        {personajes.map((p) => (
          <li key={p.id} className="border p-2 flex justify-between">
            <div>
              <strong>{p.nombre}</strong> - {p.serie}
              <div className="flex gap-2 mt-2">
                {p.imagenes.map((img) => (
                  <img key={img} src={img} alt="" className="w-16 h-16" />
                ))}
              </div>
            </div>
            <button
              className="bg-yellow-500 text-white px-2 rounded"
              onClick={() => setEditing(p)}
            >
              Editar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PersonajeList;