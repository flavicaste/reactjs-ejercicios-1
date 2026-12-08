# ReactJS — Entrega de Ejercicios 1

Colección de 9 ejercicios interactivos desarrollados en **React + Vite** con arquitectura multi-página, respetando la estructura de archivos independientes (`index.html`, `js_ejercicio_1.html` … `js_ejercicio_9.html` y `src/js_ejercicio1.jsx` … `src/js_ejercicio9.jsx`).

## Ejercicios incluidos

1. **Cambiador de Color de Fondo** (`js_ejercicio_1.html`)
2. **Contador de Clics** (`js_ejercicio_2.html`)
3. **Lista Dinámica** (`js_ejercicio_3.html`)
4. **Filtro de Búsqueda en Tiempo Real** (`js_ejercicio_4.html`)
5. **Calculadora Sencilla** (`js_ejercicio_5.html`)
6. **Temporizador con Inicio, Pausa y Reinicio** (`js_ejercicio_6.html`)
7. **Generador de Contraseñas Aleatorias** (`js_ejercicio_7.html`)
8. **Contador de Palabras y Caracteres** (`js_ejercicio_8.html`)
9. **Lista de Tareas con LocalStorage** (`js_ejercicio_9.html`)

## Ejecución en local

```bash
npm install
npm run dev
```

## Compilación para producción

```bash
npm run build
npm run preview
```

## Despliegue en GitHub Pages

El proyecto incluye el workflow automático `.github/workflows/deploy.yml` y está configurado con `base: './'` en `vite.config.js`:

1. Inicializa Git y sube el repositorio a GitHub en la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "Entrega ejercicios 1 ReactJS"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main
   ```
2. En GitHub, entra en **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
3. En cuanto finalice el workflow, tu entrega estará publicada en `https://TU-USUARIO.github.io/TU-REPO/`.
