let paginaActual = 0;

function verResultados() {
  mostrarPantalla("pantalla-resultados");

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = "";

  const correctas = { p1: "b", p2: "a", p3: "b" };

  for (let p in correctas) {
    const sel = document.querySelector(`input[name="${p}"]:checked`);
    if (sel && sel.value === correctas[p]) {
      resultado.innerHTML += `<p>✅ Pregunta ${p.slice(1)} correcta</p>`;
    } else {
      resultado.innerHTML += `<p>❌ Pregunta ${p.slice(1)} incorrecta</p>`;
    }
  }

  const checks = document.querySelectorAll('input[type="checkbox"]:checked');
  const cantidad = checks.length;
  let pixeles = cantidad === 2 ? 1 : cantidad === 3 ? 2 : cantidad === 4 ? 5 : 0;

  resultado.innerHTML += `<p>🎮 Juegos elegidos: ${[...checks].map(c=>c.value).join(", ")}</p>`;
  resultado.innerHTML += `<p>🧩 Ganaste <strong>${pixeles} píxeles</strong></p>`;
}

function irAPortada() {
  mostrarPantalla("pantalla-portada");
  document.getElementById("juego").style.display = "none";
  document.getElementById("portadaCarta").style.display = "flex";
}

function abrirCarta() {
  mostrarPantalla("pantalla-carta");
  document.getElementById("portadaCarta").style.display = "none";
  document.getElementById("carta").style.display = "flex";
}

function siguientePagina() {
  let paginas = document.querySelectorAll(".pagina");
  let btnSiguiente = document.getElementById("btn-siguiente");

  paginas[paginaActual].classList.add("oculto");
  paginaActual++;

  if (paginas[paginaActual]) {
    paginas[paginaActual].classList.remove("oculto");
  }

  // ocultar botón en última página
  if (paginaActual === paginas.length - 1) {
    btnSiguiente.style.display = "none";
  }
}

function mostrarPantalla(id) {
  document.querySelectorAll(".pantalla").forEach(p => p.classList.add("oculto"));
  document.getElementById(id).classList.remove("oculto");
}

function mostrarCheque() {
  document.getElementById("cheque").classList.remove("oculto");
  document.getElementById("btn-volver").classList.remove("oculto");

  // ocultar el botón siguiente
  document.getElementById("btn-siguiente").classList.add("oculto");
}

function ocultarCheque() {
  document.getElementById("cheque").classList.add("oculto");
  document.getElementById("btn-volver").classList.add("oculto");

  // volver a mostrar el botón siguiente
  document.getElementById("btn-siguiente").classList.remove("oculto");
}

function ocultarCheque() {
  document.getElementById("cheque").classList.add("oculto");
}
function empezarJuego() {
  const musica = document.getElementById("musica");
  musica.play();

  document.getElementById("pantalla-intro").classList.add("oculto");
  document.getElementById("pantalla-juego").classList.remove("oculto");
}

