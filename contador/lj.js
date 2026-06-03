let boton=document.getElementById("conta")
let boton2=document.getElementById("hl")
let p=document.getElementById("pd")

let contador=0

boton.addEventListener("click", suma)

function suma (){
    contador++
    p.textContent=(contador)
    
}

boton2.addEventListener("click", resta)

function resta (){

    window.location.href="/cd.html"
}