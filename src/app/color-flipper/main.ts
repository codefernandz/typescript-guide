// ==========================================================================================================
// Inicialización: Punto de Entrada Color Flipper
// ==========================================================================================================
// [1] Inicializa la interfaz y los datos de la aplicación.
// [2] Organiza la lógica en componentes y módulos reutilizables.
// [3] Conecta el estado, los eventos y el renderizado de la interfaz.
// [4] Nota técnica: conserva el tipado estricto y las rutas modulares.
// Montaje del layout y renderizado inicial del Flipper.
// ==========================================================================================================
import { separator } from '../../typescript/utils/methods';
import { buildLayout, renderPalette } from './components/color-flipper-ui';
import './style.css';

// [1] Separador visual en la terminal
separator('Color Flipper App (Modular)');

// [2] Construcción e inyección en el DOM
buildLayout();
renderPalette();
