import React from "react";
import PersonajeList from "./components/PersonajeList";

function App(){
  return(
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Prueba de Personajes</h1>
      <PersonajeList />
    </div>
  )
}

export default App;