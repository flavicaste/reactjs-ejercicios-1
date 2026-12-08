import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExerciseLayout from './components/ExerciseLayout.jsx';

const MAYUSCULAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const MINUSCULAS = 'abcdefghijklmnopqrstuvwxyz';
const NUMEROS = '0123456789';
const ESPECIALES = '!@#$%^&*()-_=+[]{}|;:,.<>?';
const TODOS = MAYUSCULAS + MINUSCULAS + NUMEROS + ESPECIALES;

function crearContrasena(longitud) {
  const seleccion = [
    MAYUSCULAS[Math.floor(Math.random() * MAYUSCULAS.length)],
    MINUSCULAS[Math.floor(Math.random() * MINUSCULAS.length)],
    NUMEROS[Math.floor(Math.random() * NUMEROS.length)],
    ESPECIALES[Math.floor(Math.random() * ESPECIALES.length)],
  ];

  for (let i = seleccion.length; i < longitud; i += 1) {
    seleccion.push(TODOS[Math.floor(Math.random() * TODOS.length)]);
  }

  for (let i = seleccion.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [seleccion[i], seleccion[j]] = [seleccion[j], seleccion[i]];
  }

  return seleccion.join('');
}

function Ejercicio7() {
  const [longitud, setLongitud] = useState('12');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [copiada, setCopiada] = useState(false);

  const handleGenerar = (e) => {
    e.preventDefault();
    setCopiada(false);

    const valor = Number(longitud);
    if (longitud.trim() === '' || !Number.isInteger(valor) || valor < 4) {
      setError('La longitud debe ser mayor o igual a 4.');
      setContrasena('');
      return;
    }

    if (valor > 128) {
      setError('La longitud máxima permitida es 128 caracteres.');
      setContrasena('');
      return;
    }

    setError('');
    setContrasena(crearContrasena(valor));
  };

  const handleCopiar = async () => {
    if (!contrasena || !navigator.clipboard) return;
    await navigator.clipboard.writeText(contrasena);
    setCopiada(true);
  };

  return (
    <ExerciseLayout
      number={7}
      title="Generador de Contraseñas Aleatorias"
      description="Indica la longitud deseada (mínimo 4) para generar una contraseña con letras, números y caracteres especiales."
    >
      <div className="stack">
        <form className="row" onSubmit={handleGenerar} noValidate>
          <input
            className="input input-grow"
            type="number"
            min="4"
            max="128"
            value={longitud}
            onChange={(e) => setLongitud(e.target.value)}
            placeholder="Longitud (ej: 12)"
            aria-label="Longitud de la contraseña"
          />
          <button className="btn" type="submit">
            Generar contraseña
          </button>
        </form>

        {error && (
          <p className="error-msg" role="alert">
            {error}
          </p>
        )}

        {contrasena && (
          <div className="display-box stack" style={{ alignItems: 'center' }}>
            <span className="password-output">{contrasena}</span>
            <button className="btn btn-secondary btn-sm" type="button" onClick={handleCopiar}>
              {copiada ? '¡Copiada!' : 'Copiar contraseña'}
            </button>
          </div>
        )}
      </div>
    </ExerciseLayout>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ejercicio7 />
  </StrictMode>,
);
