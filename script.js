let campo = document.querySelector("#tarea");
let boton = document.querySelector("#anadir");
let lista = document.querySelector("#lista");
let contador = 0;
let textoContador = document.querySelector("#contador");


function actualizarContador(){
    if(contador === 1){
        textoContador.textContent = `Tienes ${contador} tarea`;
    } else {
        textoContador.textContent = `Tienes ${contador} tareas`;
    }
}

function crearTarea(texto){
    let nuevo = document.createElement("li");
    nuevo.textContent = texto;
    lista.appendChild(nuevo);

    contador ++;
    //actualizar texto
    actualizarContador();

    //click en tarea
    nuevo.addEventListener("click", function(){
        //se activa .hecha y tacha
        nuevo.classList.toggle("hecha");
    });

    //dobleclick
    nuevo.addEventListener("dblclick", function(){
        //desaparece
        nuevo.remove();
        guardar();
        //contador baja
        contador--;
        //texto baja
        actualizarContador();
    });
    guardar();
}

function guardar(){
    //Crear un array vacío textos.
    let textos = [];
    //Recorrer lista.children con un for 
    //y meter en textos el texto de cada li (push).
    for(let i = 0; i < lista.children.length; i++){
        textos.push(lista.children[i].textContent);
    }
    localStorage.setItem("tareas", JSON.stringify(textos));
}

boton.addEventListener("click", function() {
    if (campo.value === "") return;
    crearTarea(campo.value);
    campo.value = "";
});