import { useState } from "react";

function ListaTareas() {

  const [tareas, setTareas] = useState([
    "Aprender React",
    "Practicar Props",
    "Usar useState",
    "Subir proyecto a GitHub"
  ]);

  const [nuevaTarea, setNuevaTarea] = useState("");

  const agregarTarea = () => {

    if (nuevaTarea.trim() === "") {
      return;
    }

    setTareas([...tareas, nuevaTarea]);

    setNuevaTarea("");
  };

  return (
    <div className="tarjeta">

      <h2>Lista de tareas</h2>

      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
      />

      <button onClick={agregarTarea}>
        Agregar
      </button>

      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>
            {tarea}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default ListaTareas;