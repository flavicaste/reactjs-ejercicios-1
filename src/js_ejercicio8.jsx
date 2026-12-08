import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExerciseLayout from './components/ExerciseLayout.jsx';

function Ejercicio8() {
  const [texto, setTexto] = useState('');

  const palabras = texto.trim() === '' ? 0 : texto.trim().split(/\s+/).length;
  const caracteres = texto.replace(/\s/g, '').length;

  return (
    <ExerciseLayout
      number={8}
      title="Contador de Palabras y Caracteres"
      description="Escribe un párrafo para contar en tiempo real las palabras y los caracteres (sin espacios ni saltos de línea)."
    >
      <div className="stack">
        <textarea
          className="textarea"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe aquí tu párrafo..."
          aria-label="Texto a analizar"
        />

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Palabras</span>
            <span className="stat-value">{palabras}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Caracteres</span>
            <span className="stat-value">{caracteres}</span>
          </div>
        </div>
      </div>
    </ExerciseLayout>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ejercicio8 />
  </StrictMode>,
);
