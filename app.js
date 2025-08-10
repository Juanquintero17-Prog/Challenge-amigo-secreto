// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//Comenzamos generando una arraay que se usara para mantener la lista de amigos
let listaNombreAmigos = [];


// la funcion agregar amigos es utilizada por la entrada numerica que te solicita ingresar un nombre de un amigo
function agregarAmigo() {

    // Obtenemos el valor del input con id "amigo"
    let nombre = document.getElementById("amigo").value;

    if (/\d/.test(nombre) ) {
        alert("El nombre no puede contener números");
        LimpiarTerminal();
    }else {
        // Agregamos el nombre a la lista de amigos
        listaNombreAmigos.push(nombre);
        console.log(listaNombreAmigos);
        LimpiarTerminal();
        mostrarAmigos(); // Llamamos a la función para mostrar la lista actualizada
        return listaNombreAmigos;
    }
 
}

function mostrarAmigos() {

    // Esta función se encarga de mostrar la lista de amigos en el HTML
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpia la lista antes de llenarla de nuevo
    listaNombreAmigos.forEach((amigo) => {
        lista.innerHTML += "<li>" + amigo + "</li>";
    });
}

function sortearAmigo() {
    // Esta función se encarga de sortear un amigo secreto
    if (listaNombreAmigos.length < 2) {
        alert("Necesitas al menos dos amigos para hacer un sorteo.");
        return;
    }

    // Elegir un ganador aleatorio
    const indiceGanador = Math.floor(Math.random() * listaNombreAmigos.length);
    const ganador = listaNombreAmigos[indiceGanador];

    // Limpiar la lista de amigos en pantalla y el array
    listaNombreAmigos = [];
    document.getElementById("listaAmigos").innerHTML = "";

    // Mostrar solo el ganador
    let resultadoLista = document.getElementById("resultado");
    resultadoLista.innerHTML = `<li>¡El ganador es: <strong>${ganador}</strong>!</li>`;
}


function LimpiarTerminal () {
    document.querySelector("#amigo").value = "";
}