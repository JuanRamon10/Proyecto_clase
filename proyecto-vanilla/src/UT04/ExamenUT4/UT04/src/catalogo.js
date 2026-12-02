"use strict"
import {conmutarFavorito}from"./interacciones.js"
const renderizarCatalogo = (eventos, identificador)=>{
    
    if(Array.isArray(eventos)){
      const elementoIdentificado = document.getElementById(identificador)
        vaciarElementosHijos() 
 
      if(elementoIdentificado === null){
            console.log("No se a encotrado el elemento a identificar en el DOM") 
            return
        }
            //como no se el contenedor indicado lo he puesto antes del elemento del identificador
        else if(eventos.length === 0){
            
                  const zonaMensajes = document.getElementById("zonaMensajes")

            zonaMensajes.insertAdjacentHTML("afterbegin","<p>Este array esta vacio</p>")
        }else{
            mostrarTarjeta(eventos) 
 
        }


    }else{

        return
    }

}

const vaciarElementosHijos = () =>{
      const catalogosEvento = document.getElementById("catalogoEventos")
      //Asi cuento los hijos que tiene y los elimino con el removeChild(y en el parametro digo el hijo de catalogosEvento
      // pense poner catalogosEvento.children pero este me muestra los hijos y me daba error por lo que
      //(catalogosEvento.firstChild ) seguro que funcionara porque eliminare el primero sucesivamente
      // no resulta que tiene que ser firstElementChild porque sino me pone los saltos de linea
      // otro error si son vivas i < catalogosEvento.childElementCount se eliminara a tiempo real

      /* No me sale como esperba solo lo recorre una vez al ser 1 catalogo eventos
        const catalogosEventoPro = document.querySelectorAll("#catalogoEventos")
        catalogosEventoPro.forEach((v)=>{
            console.log(v.removeChild(v.firstElementChild))
        })
     */   //<= asi completa todo y no hace la mitad
     if(catalogosEvento.childElementCount > 0){
        const nunHijos = catalogosEvento.childElementCount
             for(let i= 0; i < nunHijos ;i++) {
            catalogosEvento.removeChild(catalogosEvento.firstElementChild)
      } 
     }
    /*  version mejorada
     while(catalogosEvento.firstChild){
        catalogosEvento.removeChild(catalogosEvento.firstElementChild)
     } 
     */

}



const mostrarTarjeta = (eventos)=>{
    if(Array.isArray(eventos)){
        //He hecho el foreach ya que el map me devuelve un array y de esta forma me ahorro dolor de cabeza
        const catalogosEvento = document.getElementById("catalogoEventos")
        let elemento ="";
        eventos.forEach(v=>{
            catalogosEvento.insertAdjacentHTML("beforeend",`<div id=${v.id}><p>${v.id}</p>
                <p>Nombre: ${v.nombre}</p>
                <p>Municipio: ${v.municipio}</p>
                <p>Recinto: ${v.recinto}</p>
                <p>Categoria: ${v.categoria}</p>
                <p>Fecha: ${v.fecha}</p>
                <p>Precio: ${v.precio > 0 ? `${v.precio}€` : "Entrada Gratuita"}</p>
                <p>Entradas disponibles: ${v.entradasDisponibles}</p>
                <p>Destacado: ${v.destacado}</p>
                <p>Servicios: </p>
                <ul>
                ${v.servicios.map((s,i,array)=>{
                    elemento += `<li>${s}</li>`
                })}
                    ${elemento} 
                </ul>
                <div>
                <button>Marcar Favorito</button>
                <button>Archivar/Eliminar</button>
                </div>
                </div>
                `)
                if(v.destacado=== true){
                   const elemetoId= document.getElementById(v.id)
                    elemetoId.classList.add("destacado")
                }
                //opcion A si ya le asigno las funciones me ahorro el dolor de cabeza de ver como sacar la id
               // se suponia que al hacer esto pasaria a aplicarse la funcion a todas las targetas
               //pero al tocar click no cambia nada hay desbordamiento no entiendo eso
               /* const botones = catalogosEvento.getElementsByTagName("div")[1]
        
                    botones.firstElementChild.onclick=()=>{conmutarFavorito(v.id)}
                * */
                })


    }


} 

const mostrarServicios =(eventos)=>{
    let elemento = ""
    if(Array.isArray(eventos)){
    
    eventos.forEach((v)=>{
        v.servicios.map((s,i,array)=>{
            elemento += `<li>${s}<li>`
        })
    })
   return elemento
/* He intentado sacarlo on toString y de varias maneras pero no he caido en como resolverlo correctamente
la extracion a p de servicios
      eventos.forEach((v)=>{
        console.log(v.servicios.forEach(s=>{
            s =`${s} ,`
            
        }))
    })
        */
/* eventos.forEach((v)=>{
        console.log(v.servicios.forEach(s=>{
            s =`${s} ,`
            
        }))
    })
/*
 const catalogosEvento = document.getElementById("catalogoEventos")
        eventos.forEach(v=>{
            catalogosEvento.insertAdjacentHTML("beforeend",`
                
                <li>${v.servicios.foreach((s)=>{
                   catalogosEvento.appendChild(s)
                })}</li>
                
    
   
                
                `)
        })Complicacion en resolver esta parte

/*/

    }
}

export{renderizarCatalogo}