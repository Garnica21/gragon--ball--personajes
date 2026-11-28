const lista = document.querySelector("#personajes");
const estado = document.querySelector("#estado");
const indicadorPagina = document.querySelector("#pagina");
const botonAnterior = document.querySelector("#anterior");
const botonSiguiente = document.querySelector("#siguiente");

let paginaActual = 1;
let totalPaginas = 1;

function actualizarBotones() {
  botonAnterior.disabled = paginaActual <= 1;
  botonSiguiente.disabled = paginaActual >= totalPaginas;
}

function crearTarjeta(personaje) {
  const tarjeta = document.createElement("article");

  const imagen = document.createElement("img");
  imagen.src = personaje.image;
  imagen.alt = personaje.name;
  imagen.width = 160;
  imagen.loading = "lazy";

  const nombre = document.createElement("h2");
  nombre.textContent = personaje.name;

  const ki = document.createElement("p");
  ki.textContent = `KI: ${personaje.ki}`;

  const descripcion = document.createElement("p");
  descripcion.textContent = personaje.description;

  tarjeta.append(imagen, nombre, ki, descripcion);
  return tarjeta;
}

async function cargarPersonajes(pagina) {
  estado.textContent = "Cargando personajes…";
  botonAnterior.disabled = true;
  botonSiguiente.disabled = true;

  try {
    const url = `https://dragonball-api.com/api/characters?page=${pagina}&limit=10`;
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    lista.replaceChildren(...datos.items.map(crearTarjeta));
    paginaActual = datos.meta.currentPage;
    totalPaginas = datos.meta.totalPages;

    indicadorPagina.textContent = `Página ${paginaActual} de ${totalPaginas}`;
    estado.textContent = `${datos.items.length} personajes en esta página.`;
  } catch (error) {
    estado.textContent = "No se pudo cargar la página solicitada.";
    console.error(error);
  } finally {
    actualizarBotones();
  }
}

botonAnterior.addEventListener("click", () => {
  cargarPersonajes(paginaActual - 1);
});

botonSiguiente.addEventListener("click", () => {
  cargarPersonajes(paginaActual + 1);
});

cargarPersonajes(1);