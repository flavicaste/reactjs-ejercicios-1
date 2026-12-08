import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExerciseLayout from './components/ExerciseLayout.jsx';

function Ejercicio3() {
  const [texto, setTexto] = useState('');
  const [elementos, setElementos] = useState([]);

  const handleAgregar = (e) => {
    e.preventDefault();
    const limpio = texto.trim();
    if (!limpio) return;

    setElementos((prev) => [...prev, { id: Date.now() + Math.random(), texto: limpio }]);
    setTexto('');
  };

  const handleEliminar = (id) => {
    setElementos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ExerciseLayout
      number={3}
      title="Lista Dinámica"
      description="Escribe un texto y pulsa Agregar para añadirlo a la lista. Puedes eliminar cada elemento individualmente."
    >
      <div className="stack">
        <form className="row" onSubmit={handleAgregar}>
          <input
            className="input input-grow"
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribe un elemento..."
            aria-label="Nuevo elemento"
          />
          <button className="btn" type="submit">
            Agregar
          </button>
        </form>

        {elementos.length === 0 ? (
          <p className="empty-state">La lista está vacía. Agrega tu primer elemento.</p>
        ) : (
          <ul className="list">
            {elementos.map((item) => (
              <li key={item.id} className="list-item">
                <span>{item.texto}</span>
                <button
                  className="btn btn-danger btn-sm"
                  type="button"
                  onClick={() => handleEliminar(item.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ExerciseLayout>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ejercicio3 />
  </StrictMode>,
);
