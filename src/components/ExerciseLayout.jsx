import '../styles.css';

export default function ExerciseLayout({ number, title, description, children }) {
  const prevHref = number > 1 ? `./js_ejercicio_${number - 1}.html` : null;
  const nextHref = number < 9 ? `./js_ejercicio_${number + 1}.html` : null;

  return (
    <main className="page-shell">
      <nav className="top-nav" aria-label="Navegación de ejercicios">
        <a className="back-link" href="./index.html">
          ← Volver al índice
        </a>
        <div className="nav-arrows">
          {prevHref && (
            <a className="back-link" href={prevHref}>
              ← Anterior
            </a>
          )}
          {nextHref && (
            <a className="back-link" href={nextHref}>
              Siguiente →
            </a>
          )}
        </div>
      </nav>

      <section className="card">
        <header className="card-header">
          <span className="badge">Ejercicio {number} de 9</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
        {children}
      </section>
    </main>
  );
}
