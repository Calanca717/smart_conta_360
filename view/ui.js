export function renderCuentas(cuentas, contenedor) {
  contenedor.innerHTML = "";
  if (cuentas.length === 0) {
    contenedor.innerHTML = "<p>No se encontraron resultados.</p>";
    return;
  }
  cuentas.forEach(cuenta => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${cuenta.codigo} - ${cuenta.nombre}</h3>
      <p>${cuenta.descripcion}</p>
    `;
    contenedor.appendChild(card);
  });
}