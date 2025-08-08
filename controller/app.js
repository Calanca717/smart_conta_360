import { cuentas } from '../model/data.js';
import { renderCuentas } from '../view/ui.js';

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("buscador");
  const glosario = document.getElementById("glosario");

  function filtrarCuentas(texto) {
    return cuentas.filter(cuenta =>
      cuenta.codigo.includes(texto) ||
      cuenta.nombre.toLowerCase().includes(texto.toLowerCase())
    );
  }

  input.addEventListener("input", () => {
    const resultado = filtrarCuentas(input.value);
    renderCuentas(resultado, glosario);
  });

  renderCuentas(cuentas, glosario);
});