"use strict"


const annadir = ()=>{
  const pendiente = document.getElementById("pendientes")
  const elemento=  crearElementoAnnadir()
  if(elemento=== null){
    alert("No has puesto nada,melón")
    return
  }
  pendiente.insertAdjacentHTML("beforeend",elemento)
}

const crearElementoAnnadir = ()=>{
    const textarea = document.getElementsByTagName("textarea")[0]
    const texto =textarea.value
    const id = crypto.randomUUID();
    if(texto === ""){
       return null;
    } 

   let textoHTML = `<div class="tarea" id=${id}>`
      textoHTML +=        `<p>${texto}</p>`
      textoHTML +=        `<p class="botones">`
      textoHTML +=         `<input type="button" value="Borrar" class="del" />`
      textoHTML +=         `<input type="button" value="Acabar" class="end" />`
      textoHTML +=         `</p>`
      textoHTML +=      `</div>`
      return textoHTML

}



const eliminarElementosPrevios = ()=>{
const tareas =document.querySelectorAll(".tarea")
    tareas.forEach((v)=>{
        v.remove()
    })
const acabada =document.querySelectorAll(".acabada")
 acabada.forEach((v)=>{
    v.remove()
 })    
}


const borrarPendiente = (id)=>{
   const elemetoBorrar =document.getElementById(id)
   elemetoBorrar.parentElement.removeChild(elemetoBorrar)
}

const pasartAcabadas=(id)=>{
    const elemetoPendiente =document.getElementById(id)
    const acabadas =document.getElementById("acabadas")
    console.log(elemetoPendiente)
    elemetoPendiente.classList.replace("tarea","acabada")
  const  boton1= elemetoPendiente.getElementsByTagName("input")[0]
        boton1.value="Archivar"
   const  boton2=    elemetoPendiente.getElementsByTagName("input")[1]        
        boton2.value="Volver"
    acabadas.appendChild(elemetoPendiente)

}

const archivar = (id)=>{    
       const elemeto =document.getElementById(id)
        elemeto.classList.add("oculto")
}


const volver = (id)=>{
    const elemetoAcabado =document.getElementById(id)
    const pendientes =document.getElementById("pendientes")
    console.log(pendientes)
    elemetoAcabado.classList.replace("acabada","tarea")

  const  boton1= elemetoAcabado.getElementsByTagName("input")[0]
        boton1.value="Borrar"

   const  boton2=    elemetoAcabado.getElementsByTagName("input")[1]        
        boton2.value="Acabar"
          
    pendientes.appendChild(elemetoAcabado)

}

const mostrar= ()=>{
  const ocultos= document.querySelectorAll(".oculto")
    ocultos.forEach(v=>{
        v.classList.remove("oculto")
    })
}

export{eliminarElementosPrevios,annadir,borrarPendiente,pasartAcabadas,archivar,volver,mostrar}