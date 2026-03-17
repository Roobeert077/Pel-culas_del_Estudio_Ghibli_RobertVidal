const url = "https://ghibliapi.vercel.app/films";

const contenedorPeliculas = document.getElementById("peliculas");

function cargarPeliculas() {
  contenedorPeliculas.innerHTML = "";

  fetch(url)
    .then((respuesta) => {
      console.log(respuesta);
      return respuesta.json();
    })
    .then((datos) => {
      console.log(datos);

      datos.forEach((pelicula) => {
        contenedorPeliculas.innerHTML += `
          <div class="col-md-6 col-lg-4">
            <div class="card tarjeta-pelicula">
              <img src="${pelicula.image}" class="card-img-top" alt="${pelicula.title}">
              <div class="card-body">
                <h5 class="card-title">${pelicula.title}</h5>
                <p class="card-text"><strong>Director:</strong> ${pelicula.director}</p>
                <p class="card-text"><strong>Ano de estreno:</strong> ${pelicula.release_date}</p>
                <p class="card-text"><strong>Puntuacion:</strong> ${pelicula.rt_score}</p>
                <p class="card-text"><strong>Productor:</strong> ${pelicula.producer}</p>
              </div>
            </div>
          </div>
        `;
      });
    })
    .catch((error) => {
      console.error("Error al cargar las peliculas:", error);
      contenedorPeliculas.innerHTML = "<p class='text-center'>No se han podido cargar las peliculas.</p>";
    });
}

cargarPeliculas();
