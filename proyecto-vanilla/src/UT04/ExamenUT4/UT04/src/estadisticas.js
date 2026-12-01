"use strict"


const calcularYMostrarEstadisticas=(eventosVisibles)=>{
    const numEventos=eventosVisibles.length
    console.log(numEventos)
    const totalEntradas =sacarTotal(eventosVisibles)
        console.log(totalEntradas)

    const mediaPrecio =sacarMediaPrecios(eventosVisibles)
        console.log(mediaPrecio)

   const panelEstadistacas= document.getElementById("panelEstadisticas")
    panelEstadistacas.insertAdjacentHTML("beforeend",`<p>Número de eventos: ${numEventos}</p>
        <p>Entradas totales disponibles: ${totalEntradas}</p>
        <p>Precio medio de las entradas: ${mediaPrecio.toFixed(2)}€ </p>`
    )

}


const sacarTotal=(eventosVisibles)=>{
  let total = 0;
    if(Array.isArray(eventosVisibles)){
        eventosVisibles.forEach(v=>{ //acumulo la suma =+
            total +=  v.entradasDisponibles
        })
        
   }

   return total
}

const sacarMediaPrecios = (eventosVisibles)=>{
    let total=0;   
    if(Array.isArray(eventosVisibles)){
        eventosVisibles.forEach(v=>{ //acumulo la suma += NO =+
            total +=  v.precio //precio no precios 
        })
      
   }
   return total/eventosVisibles.length

}



const auditarEventos= (arrayEventos)=>{
    const elemento= `<span class= badge-aforo>¡ÚLTIMAS PLAZAS DISPONIBLES!</span >`
    const acabado = `<p class= alerta-error>AGOTADO</p>`
    if(Array.isArray(arrayEventos)){
        arrayEventos.forEach((v)=>{
            const id= document.getElementById(v.id);
            if(v.entradasDisponibles < 10 && v.entradasDisponibles > 0){
               const primerBoton= id.getElementsByTagName("ul")[0]
               primerBoton.insertAdjacentHTML("beforeend",elemento)
            }
            if(v.entradasDisponibles === 0){
               const divBotones=  id.getElementsByTagName("div")[0]
                divBotones.innerHTML= acabado;
            }
        })
        

    }

}
    





export{calcularYMostrarEstadisticas,auditarEventos}