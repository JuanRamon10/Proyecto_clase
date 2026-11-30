"use strict"
import {eventosIniciales} from "./data/eventos.js"
import {renderizarCatalogo} from "./catalogo.js"
import {calcularYMostrarEstadisticas} from "./estadisticas.js"


      const catalogosEvento = document.getElementById("catalogoEventos")
 
     const botonMostrar = document.getElementById("botoneraAcciones")
    botonMostrar.firstElementChild.onclick=()=>{renderizarCatalogo(eventosIniciales,"botoneraAcciones")}


    calcularYMostrarEstadisticas(eventosIniciales)