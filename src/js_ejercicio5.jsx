import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExerciseLayout from './components/ExerciseLayout.jsx';

function Ejercicio5() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');

  const calcular = (operacion) => {
    if (num1.trim() === '' || num2.trim() === '') {
      setError('Por favor, completa ambos campos numéricos.');
      setResultado(null);
      return;
    }

    const a = Number(num1);
    const b = Number(num2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setError('Introduce únicamente números válidos.');
      setResultado(null);
      return;
    }

    if (operacion === 'dividir' && b === 0) {
      setError('No es posible dividir por cero.');
      setResultado(null);
      return;
    }

    const operaciones = {
      sumar: a + b,
      restar: a - b,
      multiplicar: a * b,
      dividir: a / b,
    };

    setError('');
    setResultado(operaciones[operacion]);
  };

  return (
    <ExerciseLayout
      number={5}
      title="Calculadora Sencilla"
      description="Introduce dos números y elige la operación que deseas realizar."
    >
      <div className="stack">
        <div className="grid-2">
          <div>
            <label className="label" htmlFor="num1">
              Primer número
            </label>
            <input
              id="num1"
              className="input"
              type="number"
              step="any"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
              placeholder="Ej: 10"
            />
          </div>
          <div>
            <label className="label" htmlFor="num2">
              Segundo número
            </label>
            <input
              id="num2"
              className="input"
              type="number"
              step="any"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
              placeholder="Ej: 5"
            />
          </div>
        </div>

        <div className="row">
          <button className="btn" type="button" onClick={() => calcular('sumar')}>
            Sumar
          </button>
          <button className="btn" type="button" onClick={() => calcular('restar')}>
            Restar
          </button>
          <button className="btn" type="button" onClick={() => calcular('multiplicar')}>
            Multiplicar
          </button>
          <button className="btn" type="button" onClick={() => calcular('dividir')}>
            Dividir
          </button>
        </div>

        {error && (
          <p className="error-msg" role="alert">
            {error}
          </p>
        )}

        {resultado !== null && (
          <p className="result-msg" aria-live="polite">
            Resultado: {resultado}
          </p>
        )}
      </div>
    </ExerciseLayout>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ejercicio5 />
  </StrictMode>,
);
