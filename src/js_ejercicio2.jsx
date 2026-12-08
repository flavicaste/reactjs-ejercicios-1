import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExerciseLayout from './components/ExerciseLayout.jsx';

function Ejercicio2() {
  const [clics, setClics] = useState(0);

  return (
    <ExerciseLayout
      number={2}
      title="Contador de Clics"
      description="Cada clic en el botón incrementa el contador en tiempo real."
    >
      <div className="stack" style={{ alignItems: 'center' }}>
        <div className="display-box" style={{ width: '100%' }}>
          <p className="counter-value">Clics: {clics}</p>
        </div>

        <button className="btn" type="button" onClick={() => setClics((prev) => prev + 1)}>
          Contar clics
        </button>
      </div>
    </ExerciseLayout>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ejercicio2 />
  </StrictMode>,
);
