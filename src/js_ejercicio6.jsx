import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExerciseLayout from './components/ExerciseLayout.jsx';

function formatearTiempo(totalSegundos) {
  const horas = String(Math.floor(totalSegundos / 3600)).padStart(2, '0');
  const minutos = String(Math.floor((totalSegundos % 3600) / 60)).padStart(2, '0');
  const segundos = String(totalSegundos % 60).padStart(2, '0');
  return `${horas}:${minutos}:${segundos}`;
}

function Ejercicio6() {
  const [segundos, setSegundos] = useState(0);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    if (!activo) return;

    const intervalo = setInterval(() => {
      setSegundos((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, [activo]);

  const handleReiniciar = () => {
    setActivo(false);
    setSegundos(0);
  };

  return (
    <ExerciseLayout
      number={6}
      title="Temporizador con Inicio, Pausa y Reinicio"
      description="Controla el tiempo transcurrido en formato horas, minutos y segundos."
    >
      <div className="stack" style={{ alignItems: 'center' }}>
        <div className="display-box" style={{ width: '100%' }}>
          <p className="timer-value" aria-live="off">
            {formatearTiempo(segundos)}
          </p>
        </div>

        <div className="row">
          <button className="btn" type="button" onClick={() => setActivo(true)} disabled={activo}>
            Iniciar
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => setActivo(false)}
            disabled={!activo}
          >
            Pausar
          </button>
          <button className="btn btn-danger" type="button" onClick={handleReiniciar}>
            Reiniciar
          </button>
        </div>
      </div>
    </ExerciseLayout>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ejercicio6 />
  </StrictMode>,
);
