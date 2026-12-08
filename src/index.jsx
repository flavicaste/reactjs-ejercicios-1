import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const EJERCICIOS = [
  {
    numero: 1,
    titulo: 'Cambiador de Color de Fondo',
    descripcion: 'Cambia el color de fondo de la página a un color aleatorio con cada clic.',
    archivo: './js_ejercicio_1.html',
  },
  {
    numero: 2,
    titulo: 'Contador de Clics',
    descripcion: 'Lleva el conteo de clics en tiempo real desde 0 con estado en React.',
    archivo: './js_ejercicio_2.html',
  },
  {
    numero: 3,
    titulo: 'Lista Dinámica',
    descripcion: 'Agrega elementos a una lista y elimínalos individualmente.',
    archivo: './js_ejercicio_3.html',
  },
  {
    numero: 4,
    titulo: 'Filtro de Búsqueda en Tiempo Real',
    descripcion: 'Filtra una lista predefinida instantáneamente mientras escribes.',
    archivo: './js_ejercicio_4.html',
  },
  {
    numero: 5,
    titulo: 'Calculadora Sencilla',
    descripcion: 'Suma, resta, multiplica y divide dos números con validación de errores.',
    archivo: './js_ejercicio_5.html',
  },
  {
    numero: 6,
    titulo: 'Temporizador con Inicio, Pausa y Reinicio',
    descripcion: 'Cronómetro en formato HH:MM:SS con controles para iniciar, pausar y reiniciar.',
    archivo: './js_ejercicio_6.html',
  },
  {
    numero: 7,
    titulo: 'Generador de Contraseñas Aleatorias',
    descripcion: 'Genera contraseñas seguras con letras, números y símbolos validando la longitud mínima.',
    archivo: './js_ejercicio_7.html',
  },
  {
    numero: 8,
    titulo: 'Contador de Palabras y Caracteres',
    descripcion: 'Cuenta palabras y caracteres (sin espacios ni saltos de línea) en tiempo real.',
    archivo: './js_ejercicio_8.html',
  },
  {
    numero: 9,
    titulo: 'Lista de Tareas con LocalStorage',
    descripcion: 'Gestiona tareas persistentes en localStorage con opción de limpiar las completadas.',
    archivo: './js_ejercicio_9.html',
  },
];

function App() {
  return (
    <main className="landing">
      <header className="landing-header">
        <span className="badge">ReactJS · Entrega 1</span>
        <h1>Ejercicios Prácticos de ReactJS</h1>
        <p>
          Colección de 9 ejercicios interactivos resueltos con React y código mínimo. Selecciona
          cualquier ejercicio para abrirlo en su propia página.
        </p>
      </header>

      <section className="exercise-grid" aria-label="Índice de ejercicios">
        {EJERCICIOS.map((ej) => (
          <a key={ej.numero} className="exercise-link" href={ej.archivo}>
            <span className="exercise-num">{ej.numero}</span>
            <h2>{ej.titulo}</h2>
            <p>{ej.descripcion}</p>
            <span className="exercise-cta">Abrir ejercicio →</span>
          </a>
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
