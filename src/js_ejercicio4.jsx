import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExerciseLayout from './components/ExerciseLayout.jsx';

const ELEMENTOS = [
  'Perro',
  'Gato',
  'Pez',
  'Conejo',
  'Pájaro',
  'Hámster',
  'Loro',
  'Caballo',
  'Delfín',
];

function Ejercicio4() {
  const [busqueda, setBusqueda] = useState('');

  const filtrados = ELEMENTOS.filter((item) =>
    item.toLowerCase().includes(busqueda.trim().toLowerCase()),
  );

  return (
    <ExerciseLayout
      number={4}
      title="Filtro de Búsqueda en Tiempo Real"
      description="Escribe en el campo de texto para filtrar la lista instantáneamente."
    >
      <div className="stack">
        <input
          className="input"
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder='Prueba escribiendo "Ga"...'
          aria-label="Buscar en la lista"
        />

        {filtrados.length === 0 ? (
          <p className="empty-state">No se encontraron coincidencias para "{busqueda}".</p>
        ) : (
          <ul className="list">
            {filtrados.map((item) => (
              <li key={item} className="list-item">
                <span>{item}</span>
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
    <Ejercicio4 />
  </StrictMode>,
);
