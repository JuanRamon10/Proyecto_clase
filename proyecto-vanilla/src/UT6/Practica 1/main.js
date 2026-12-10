"use strict"


window.onload= ()=>{


console.log("A Cargando ejercicio 1");

const promesaEjercicio1 = new Promise((resolver,rechazar)=>{
     let numRand=0
    setTimeout(()=>{
        numRand= Math.trunc(Math.random(101));
    },1000)
    if(numRand%2=== 0){
        resolver(numRand)
    }else{
        rechazar(numRand)
    }
})
promesaEjercicio1.then((dato)=>{
    
})















};