// ==========================================================================================================
// Utilidad de Contador Interactivo
// ==========================================================================================================
// [1] Inicializa el contador y actualiza el texto del botón.
// [2] Registra un evento click para incrementar el valor mostrado.
// [3] Expone setupCounter como utilidad reutilizable.
// [4] Nota técnica: conserva firmas tipadas y entradas explícitas.
// ==========================================================================================================
export function setupCounter(element: HTMLButtonElement) {
  // [1] Estado local del contador asociado al elemento recibido
  let counter = 0;

  // [2] Actualización del estado y del contenido visible
  const setCounter = (count: number) => {
    counter = count;
    element.innerHTML = `Count is ${counter}`;
  };

  // [3] Incremento al hacer clic e inicialización en cero
  element.addEventListener('click', () => setCounter(counter + 1));
  setCounter(0);
}
