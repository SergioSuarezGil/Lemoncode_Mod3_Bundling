import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('No se encontro el contenedor #app');
}

const heading = document.createElement('h1');
heading.textContent = 'Hola desde Vite + TypeScript';
heading.className = 'title';

app.appendChild(heading);

console.log('Mensaje de entorno:', import.meta.env.VITE_APP_MESSAGE);
