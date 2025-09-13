//simulador de datos con JSON
const productosJSON = `
[
  { "nombre": "Pulsera Face", "precio": 1500 },
  { "nombre": "Pulsera Ojo turco", "precio": 1800 },
  { "nombre": "Pulsera Floreada", "precio": 2000 },
  { "nombre": "Pulsera Amistad", "precio": 2500 },
  { "nombre": "Strap phone SWAG", "precio": 2500 },
  { "nombre": "Strap phone ICONIC", "precio": 3000 },
  { "nombre": "Strap phone LOOK", "precio": 2500 },
  { "nombre": "Strap phone TURCO", "precio": 2500 },
  { "nombre": "Strap phone FACE", "precio": 2500 }
]
`;

const productos = JSON.parse(productosJSON);

const cuotasDisponibles = [1, 3, 6, 12];

const contenedor = document.getElementById("productos");
const resultado = document.getElementById("resultado");

//para mostrar productos con HTML generado desde JS
function mostrarProductos(listaProductos) {
  contenedor.innerHTML = ""; 

  listaProductos.forEach((producto, index) => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio}</p>
      <label>Cuotas:
        <select id="cuotas-${index}">
          ${cuotasDisponibles.map(c => `<option value="${c}">${c}</option>`).join("")}
        </select>
      </label>
      <button id="btnComprar-${index}">Comprar</button>
    `;
    contenedor.appendChild(div);


    document.getElementById(`btnComprar-${index}`).addEventListener("click", () => comprar(index));
  });
}

function comprar(indexProducto) {
  const producto = productos[indexProducto];
  const cuotas = parseInt(document.getElementById(`cuotas-${indexProducto}`).value);

  const interes = cuotas > 1 ? 1.2 : 1; 
  const precioFinal = producto.precio * interes;
  const valorCuota = precioFinal / cuotas;

  const compra = {
    producto: producto.nombre,
    precioFinal: precioFinal.toFixed(2),
    cuotas,
    valorCuota: valorCuota.toFixed(2)
  };

  localStorage.setItem("ultimaCompra", JSON.stringify(compra));

  resultado.innerHTML = `
    <h2>Resumen de compra</h2>
    <p>Producto: ${compra.producto}</p>
    <p>Precio final: $${compra.precioFinal}</p>
    <p>${compra.cuotas} cuotas de $${compra.valorCuota}</p>
    <p><strong>¡Gracias por tu compra!</strong></p>
  `;
}

const btnVerUltima = document.getElementById("verUltimaCompra");
const divUltima = document.getElementById("ultimaCompra");

btnVerUltima.addEventListener("click", () => {
  const compraGuardada = localStorage.getItem("ultimaCompra");
  if (compraGuardada) {
    const compra = JSON.parse(compraGuardada);
    divUltima.innerHTML = `
      <h2>Última compra guardada</h2>
      <p>Producto: ${compra.producto}</p>
      <p>Precio final: $${compra.precioFinal}</p>
      <p>${compra.cuotas} cuotas de $${compra.valorCuota}</p>
    `;
  } else {
    divUltima.innerHTML = "<p>No hay compras guardadas aún.</p>";
  }
});


const btnEnviarReseña = document.getElementById("enviarReseña");
const textareaReseña = document.getElementById("textoReseña");
const divMostrarReseña = document.getElementById("mostrarReseña");

document.addEventListener("DOMContentLoaded", () => {
  const reseñaGuardada = localStorage.getItem("reseña");
  if (reseñaGuardada) {
    mostrarReseña(reseñaGuardada);
    textareaReseña.value = reseñaGuardada;
  }
});

btnEnviarReseña.addEventListener("click", () => {
  const texto = textareaReseña.value.trim();
  if (texto !== "") {
    localStorage.setItem("reseña", texto);
    mostrarReseña(texto);
    textareaReseña.value = "";

    Swal.fire({
      icon: 'success',
      title: '¡Reseña enviada!',
      text: 'Gracias por dejarnos tu opinión.'
    });
  } else {
    Swal.fire({
      icon: 'warning',
      title: 'Campo vacío',
      text: 'Por favor escribí una reseña.'
    });
  }
});

function mostrarReseña(texto) {
  divMostrarReseña.innerHTML = `
    <h3>Tu reseña</h3>
    <p>${texto}</p>
  `;
}

mostrarProductos(productos);
