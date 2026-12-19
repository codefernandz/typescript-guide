// ==========================================================================================================
// Punto de Entrada Principal de la Aplicación
// ==========================================================================================================
// [1] Carga los estilos globales de la aplicación.
// [2] Carga el índice donde se pueden activar los módulos de demostración.
// [3] Monta el contenido inicial en el contenedor #app.
// [4] Nota técnica: mantiene las importaciones organizadas por módulo.
// ==========================================================================================================
import './app';
import './style.css';
import './typescript';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <h1>Hello, World!</h1>
  <p>This is a simple TypeScript app.</p>
`;
