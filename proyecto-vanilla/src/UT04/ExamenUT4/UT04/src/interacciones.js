"use strict"
import {eventosIniciales} from "./data/eventos.js"

const conmutarFavorito=(eventoId)=>{
   const evento= document.getElementById(eventoId);
   const botFav = evento.getElementsByTagName("button")[0];

   if(evento.classList.contains("evento-favorito")){
        botFav.textContent=`Marcar Favorito`
        evento.classList.remove("evento-favorito")
   }else{
        
        botFav.textContent=`Quitar favorito`
        evento.classList.add("evento-favorito")
   }
/* con error Tonto
   evento.classList.toggle("evento-favorito")
   if(evento.classList.contains("evento-favorito")){
        botFav.textContent=`Quitar favorito`
   }else{
        
        botFav.textContent=`Marcar Favorito`
   }
     
*/ 
}

const eliminarEvento =(eventoId)=>{
const evento= document.getElementById(eventoId);
    evento.classList.add("oculto");
    const catalogo =document.querySelectorAll("#catalogoEventos")
    let arrayNuevo = []
    catalogo.forEach((v)=>{
            if(!v.classList.contains("oculto")){
                arrayNuevo=[...arrayNuevo,v]
            }
    })

    return arrayNuevo

}

export {conmutarFavorito,eliminarEvento}