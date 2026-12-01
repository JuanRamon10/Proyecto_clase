"use strict"
import {eventosIniciales} from "./data/eventos.js"
import {renderizarCatalogo} from "./catalogo.js"
import {calcularYMostrarEstadisticas,auditarEventos} from "./estadisticas.js"
import {conmutarFavorito,eliminarEvento} from "./interacciones.js"


      const catalogosEvento = document.getElementById("catalogoEventos")
 
     const botontonera = document.getElementById("botoneraAcciones")
    botontonera.firstElementChild.onclick=()=>{renderizarCatalogo(eventosIniciales,"botoneraAcciones")}


    calcularYMostrarEstadisticas(eventosIniciales)
     const botAuditar= botontonera.lastElementChild
    botAuditar.addEventListener("click",()=>{
      auditarEventos(eventosIniciales)
    },false)
let arrayNuevo=[]
catalogosEvento.addEventListener("click",(e)=>{
           if(e.target.textContent==="Marcar Favorito" || e.target.textContent==="Quitar favorito"){
                 conmutarFavorito(e.target.parentElement.parentElement.id)
            }
            if(e.target.textContent==="Archivar/Eliminar"){
                arrayNuevo= eliminarEvento(e.target.parentElement.parentElement.id)
               
            }
},false)





//Una forma de poner los botones aunque mejor seria hacerlo en el insertAbjacentHTML de la tarjetas asi no recorrer tanto el DOM
     /* eventosIniciales.forEach((v)=>{
            console.log(v.id)
        const targetero= document.getElementById(v.id);
        console.log(targetero);
        const botonMarcarFavorito= document.createElement("button");
            botonMarcarFavorito.textContent= `Marcar Favorito`
            targetero.appendChild(botonMarcarFavorito)
       const botonEliminar= document.createElement("button");
            botonEliminar.textContent= `Archivar/Eliminar`
              targetero.appendChild(botonEliminar)   
        
        
      })*/

              