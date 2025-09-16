// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación.
//  Aquí deberás desarrollar la lógica para resolver el problema.

let nombres = [];

//Permite sustituir texto del html
function asignarTextoElemeno(elemento, texto) {
  let elementoHTML = document.querySelector(elemento);
  elementoHTML.innerHTML = texto;
  return;
}

//Agrega nombres desde el boton añadir se vincula el html
function agregarAmigo() {
  let nombreAmigo = document.getElementById("amigo").value;

  if (nombreAmigo === "") {
    alert("Ingresa un nombre valido");
  } else {
    nombres.push(nombreAmigo);
    console.log(nombres);
  }

  const lista = document.getElementById("listaAmigos");
  const nuevoElemento = document.createElement("li");
  nuevoElemento.textContent = nombreAmigo;
  lista.appendChild(nuevoElemento);
  limpiarCaja();
}

//Para limpiar el campo despues de añadir cada nombre
function limpiarCaja() {
  document.querySelector("#amigo").value = "";
}

function sortearAmigo() {
  if (nombres.length === 0) {
    alert("Ya se sortearon todos los nombres. Reinicia el juego para comenzar de nuevo.");
    return;
  }

  let sortear = Math.floor(Math.random() * nombres.length);
  let nombreSeleccionado = nombres[sortear];

  // Mostrar el nombre seleccionado
  asignarTextoElemeno("h2", `Tu amigo secreto es: ${nombreSeleccionado}`);

  // Eliminar el nombre sorteado para que no se repita
  nombres.splice(sortear, 1);

  console.log("Restantes:", nombres);

  // Si ya no quedan más nombres después del sorteo
  if (nombres.length === 0) {
    asignarTextoElemeno("h2", `Se sortearon todos los nombres 🎉. Presiona "Reiniciar Juego" para volver a empezar.`);
  }
}

function reiniciarJuego() {
  // Vaciar el array
  nombres = [];

  // Limpiar la lista en pantalla
  document.getElementById("listaAmigos").innerHTML = "";

  // Borrar el resultado del sorteo
  asignarTextoElemeno("h2", "");

  // Limpiar caja de texto
  limpiarCaja();

  console.log("Juego reiniciado");
}

