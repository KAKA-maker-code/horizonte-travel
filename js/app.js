"use strict";
const $ = (id) => document.getElementById(id);
const euro = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
const tipos = {
  playa: "Playa e islas",
  ciudad: "Ciudad y cultura",
  naturaleza: "Naturaleza",
};
const normalizar = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
function nodo(tag, clase, texto) {
  const elemento = document.createElement(tag);
  if (clase) elemento.className = clase;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}
function tarjeta(destino) {
  const card = nodo("article", "destination");
  const picture = nodo("div", "destination-image");
  const img = nodo("img");
  img.src = destino.imagen;
  img.alt = "Ilustración de " + destino.nombre;
  img.loading = "lazy";
  picture.append(img);
  if (destino.oferta !== null)
    picture.append(nodo("span", "offer-tag", "OFERTA"));
  const body = nodo("div", "destination-body");
  body.append(
    nodo(
      "p",
      "meta",
      `${destino.pais} · ${tipos[destino.tipo]} · ${destino.dias} días`,
    ),
    nodo("h3", "", destino.nombre),
    nodo("p", "description", destino.descripcion),
  );
  const bottom = nodo("div", "card-bottom");
  const price = nodo("div", "price");
  price.append(nodo("small", "", "Desde / persona"));
  if (destino.oferta !== null) {
    price.append(
      nodo("del", "", euro.format(destino.precio)),
      document.createTextNode(" "),
    );
  }
  price.append(
    nodo("strong", "", euro.format(destino.oferta ?? destino.precio)),
  );
  const button = nodo("button", "details", "Ver viaje ↗");
  button.type = "button";
  button.addEventListener("click", () => abrirFicha(destino));
  bottom.append(price, button);
  body.append(bottom);
  card.append(picture, body);
  return card;
}
function actualizarCatalogo() {
  const consulta = normalizar($("buscador").value),
    tipo = $("tipo").value;
  const coincidencias = DESTINOS.filter(
    (d) =>
      (tipo === "todos" || d.tipo === tipo) &&
      normalizar(
        [d.nombre, d.pais, d.actividades, d.descripcion].join(" "),
      ).includes(consulta),
  );
  $("resultado").textContent =
    `${coincidencias.length} de ${DESTINOS.length} destinos`;
  $("catalogo").replaceChildren(...coincidencias.map(tarjeta));
  if (!coincidencias.length)
    $("catalogo").append(
      nodo(
        "p",
        "empty",
        "No encontramos destinos. Prueba otra búsqueda o cambia el filtro.",
      ),
    );
}
function abrirFicha(d) {
  $("detalle-imagen").src = d.imagen;
  $("detalle-imagen").alt = "Ilustración de " + d.nombre;
  $("detalle-pais").textContent = `${d.pais} · ${d.dias} días`;
  $("detalle-titulo").textContent = d.nombre;
  $("detalle-descripcion").textContent = d.descripcion;
  $("detalle-actividades").textContent = "Actividades: " + d.actividades;
  $("detalle-precio").textContent =
    "Desde " + euro.format(d.oferta ?? d.precio) + " por persona";
  $("interes").onclick = () => {
    $("contact-destino").value = d.nombre;
    $("detalle").close();
    $("contacto").scrollIntoView();
    $("contact-form").elements.nombre.focus({ preventScroll: true });
  };
  $("detalle").showModal();
}
$("buscador").addEventListener("input", actualizarCatalogo);
$("tipo").addEventListener("change", actualizarCatalogo);
$("limpiar").addEventListener("click", () => {
  $("buscador").value = "";
  $("tipo").value = "todos";
  actualizarCatalogo();
  $("buscador").focus();
});
$("detalle")
  .querySelector(".close")
  .addEventListener("click", () => $("detalle").close());
$("lista-ofertas").replaceChildren(
  ...DESTINOS.filter((d) => d.oferta !== null).map(tarjeta),
);
DESTINOS.forEach((d) => {
  const o = nodo("option", "", d.nombre);
  o.value = d.nombre;
  $("contact-destino").append(o);
});
$("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  $("form-status").textContent =
    "Solicitud simulada correctamente. No se ha enviado ni almacenado ningún dato.";
  form.reset();
});
actualizarCatalogo();
