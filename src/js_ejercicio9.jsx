import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExerciseLayout from './components/ExerciseLayout.jsx';

const STORAGE_KEY = 'tareas_react_ej9';

function cargarTareas() {
  try {
    const guardadas = localStorage.getItem(STORAGE_KEY);
    return guardadas ? JSON.parse(guardadas) : [];
  } catch {
    return [];
  }
}

function Ejercicio9() {
  const [tareas, setTareas] = useState(cargarTareas);
  const [nuevaTarea, setNuevaTarea] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
  }, [tareas]);

  const handleAgregar = (e) => {
    e.preventDefault();
    const texto = nuevaTarea.trim();
    if (!texto) return;

    setTareas((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), texto, completada: false },
    ]);
    setNuevaTarea('');
  };

  const handleAlternar = (id) => {
    setTareas((prev) =>
      prev.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea,
      ),
    );
  };

  const handleLimpiarCompletadas = () => {
    setTareas((prev) => prev.filter((tarea) => !tarea.completada));
  };

  const hayCompletadas = tareas.some((t) => t.completada);

  return (
    <ExerciseLayout
      number={9}
      title="Lista de Tareas con LocalStorage"
      description="Añade tareas, márcalas como completadas y limpia las terminadas. Tus tareas se conservan al recargar la página."
    >
      <div className="stack">
        <form className="row" onSubmit={handleAgregar}>
          <input
            className="input input-grow"
            type="text"
            value={nuevaTarea}
            onChange={(e) => setNuevaTarea(e.target.value)}
            placeholder="Escribe una nueva tarea..."
            aria-label="Nueva tarea"
          />
          <button className="btn" type="submit">
            Agregar
          </button>
        </form>

        {tareas.length === 0 ? (
          <p className="empty-state">No hay tareas guardadas todavía.</p>
        ) : (
          <ul className="list">
            {tareas.map((tarea) => (
              <li key={tarea.id} className="list-item">
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={tarea.completada}
                    onChange={() => handleAlternar(tarea.id)}
                  />
                  <span className={tarea.completada ? 'task-done' : ''}>{tarea.texto}</span>
                </label>
              </li>
            ))}
          </ul>
        )}

        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
            Total: {tareas.length} · Completadas: {tareas.filter((t) => t.completada).length}
          </span>
          <button
            className="btn btn-danger btn-sm"
            type="button"
            onClick={handleLimpiarCompletadas}
            disabled={!hayCompletadas}
          >
            Limpiar completadas
          </button>
        </div>
      </div>
    </ExerciseLayout>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ejercicio9 />
  </StrictMode>,
);
