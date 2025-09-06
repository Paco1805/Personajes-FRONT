import React, { useState } from "react";
import api from "../services/api";

interface Personaje {
  id?: number;
  nombre: string;
  serie: string;
  imagenes: string[];
}

interface Props {
  personaje?: Personaje; // si se pasa → modo edición
  onSuccess: () => void;
}

const PersonajeForm: React.FC<Props> = ({ personaje, onSuccess }) => {
  const [nombre, setNombre] = useState(personaje?.nombre || "");
  const [serie, setSerie] = useState(personaje?.serie || "");
  const [imagenesExistentes, setImagenesExistentes] = useState<string[]>(personaje?.imagenes || []);
  const [nuevasImagenes, setNuevasImagenes] = useState<File[]>([]);

  // Manejar nuevas imágenes
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setNuevasImagenes(Array.from(e.target.files));
    }
  };

  // Quitar imagen existente
  const toggleImagenExistente = (url: string) => {
    setImagenesExistentes((prev) =>
      prev.includes(url) ? prev.filter((i) => i !== url) : [...prev, url]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("serie", serie);
    formData.append("imagenesExistentes", JSON.stringify(imagenesExistentes));

    nuevasImagenes.forEach((file) => {
      formData.append("imagenes", file);
    });

    try {
      if (personaje?.id) {
        // Editar
        await api.put(`/personajes/${personaje.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        // Crear
        await api.post("/personajes", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      onSuccess();
    } catch (error) {
      console.error("Error guardando personaje", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded-md space-y-3">
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="border p-2 w-full"
      />
      <input
        type="text"
        placeholder="Serie"
        value={serie}
        onChange={(e) => setSerie(e.target.value)}
        className="border p-2 w-full"
      />

      {/* Mostrar imágenes existentes */}
      <div>
        <h4 className="font-bold">Imágenes actuales</h4>
        {personaje?.imagenes?.map((img) => (
          <label key={img} className="block">
            <input
              type="checkbox"
              checked={imagenesExistentes.includes(img)}
              onChange={() => toggleImagenExistente(img)}
            />
            <img src={img} alt="preview" className="w-20 h-20 inline-block ml-2" />
          </label>
        ))}
      </div>

      {/* Subir nuevas imágenes */}
      <div>
        <input type="file" multiple onChange={handleFileChange} />
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        {personaje ? "Actualizar" : "Crear"}
      </button>
    </form>
  );
};

export default PersonajeForm;