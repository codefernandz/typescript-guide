// ==========================================================================================================
// Inicialización: Punto de Entrada de la Aplicación
// ==========================================================================================================
// [1] Inicializa la interfaz y los datos de la aplicación.
// [2] Organiza la lógica en componentes y módulos reutilizables.
// [3] Conecta el estado, los eventos y el renderizado de la interfaz.
// [4] Nota técnica: conserva el tipado estricto y las rutas modulares.
// Orquestación del flujo visual en la terminal y montaje general de la aplicación.
// ==========================================================================================================
import { separator } from '../../typescript/utils/methods';
import { buildLayout, renderTasks } from './components/task-ui';
import { sortTasks } from './state/task-state';
import './style.css';

// [1] Separador visual en la terminal de ejecución
separator('Gestor de Tareas Interactivo (Modular)');

// [2] Construcción del layout base en el DOM
buildLayout();

// [3] Ordenamiento inicial e inyección de datos
sortTasks();
renderTasks();
