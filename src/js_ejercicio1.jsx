import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExerciseLayout from './components/ExerciseLayout.jsx';

function generarColorAleatorio() {
  const hex = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, '0');
  return `#${hex}`;
}

function Ejercicio1() {
  const [color, setColor] = useState('#f4f6fb');

  useEffect(() => {
    document.body.style.backgroundColor = color;
  }, [color]);

  return (
    <ExerciseLayout
      number={1}
      title="Cambiador de Color de Fondo"
      description="Haz clic en el botón para cambiar el color de fondo de la página a un color aleatorio."
    >
      <div className="stack" style={{ alignItems: 'center' }}>
        <div className="color-swatch">
          <span className="swatch-dot" style={{ backgroundColor: color }} />
          <span>{color.toUpperCase()}</span>
        </div>

        <button className="btn" type="button" onClick={() => setColor(generarColorAleatorio())}>
          Cambiar color
        </button>
      </div>
    </ExerciseLayout>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ejercicio1 />
  </StrictMode>,
);
