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

boton.addEventListener("click", function() {
    if (campo.value === "") {
        return;
    }
    let nuevo = document.createElement("li");
    nuevo.textContent = campo.value;
    lista.appendChild(nuevo);
    campo.value = "";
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
        //contador baja
        contador--;
        //texto baja
        actualizarContador();
    });
});
