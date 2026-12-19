// ==========================================================================================================
// 1. Definición de Interfaces y Modelos
// ==========================================================================================================
// [1] Inicializa la interfaz y los datos de la aplicación.
// [2] Organiza la lógica en componentes y módulos reutilizables.
// [3] Conecta el estado, los eventos y el renderizado de la interfaz.
// [4] Nota técnica: conserva el tipado estricto y las rutas modulares.
// Contrato de datos inmutable para cada color de la paleta.
// ==========================================================================================================

export interface ColorOption {
  hex: string;
  name: string;
}
