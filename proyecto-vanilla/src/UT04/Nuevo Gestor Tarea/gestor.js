"use strict"

import{eliminarElementosPrevios,annadir,borrarPendiente,pasartAcabadas,archivar,volver,mostrar} from "./funciones.js"

eliminarElementosPrevios()

const botonAdd =document.getElementsByClassName("add")[0]

botonAdd.addEventListener("click",()=>{
    annadir()
},false)

const botonSho =document.getElementsByClassName("sho")[0]

botonSho.addEventListener("click",()=>{
    mostrar()
},false)
const botoneDel =document.getElementsByClassName("del")
const pendientes =document.getElementById("pendientes")
pendientes.addEventListener("click",(v)=>{
    if(v.target.value==="Borrar"){
        borrarPendiente(v.target.parentElement.parentElement.id)
    }
        if(v.target.value==="Acabar"){
        pasartAcabadas(v.target.parentElement.parentElement.id)
    }

},false)

const acabadas =document.getElementById("acabadas")
    acabadas.addEventListener("click",(e)=>{
                if(e.target.value==="Archivar"){
                archivar(e.target.parentElement.parentElement.id)
    }
    if(e.target.value==="Volver"){
                volver(e.target.parentElement.parentElement.id)
    }

    },false)

 

