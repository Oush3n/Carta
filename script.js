const mensajes = [

    "De Alan\npara Darling",

    "Yo sé que no soy el mejor novio\nni el más inteligente\nni quizás el más lindo",

    "Pero si hay algo que puedo asegurarte\nes que por siempre te voy a amar\ncon todo mi ser",

    "Que sos y siempre vas a ser\nlo más importante de mi vida\ny lo más hermoso que me pasó",

    "Y que a pesar de las diferencias\nque podamos llegar a tener\nsiempre te voy a poner por encima de todo",

    "Tu felicidad siempre va a ser\nmi prioridad número uno\nporque si vos no sos feliz\nyo tampoco lo soy",

    "Te amo en serio, te amo\ncon todo mi ser\ngracias por ser mi todo Darling",

    "Feliz día a la novia más\nHERMOSA\ndel mundo"

];



const texto = document.querySelector("#texto");

const boton = document.querySelector(".boton-flecha");

const musica = document.querySelector("#musica");


let paginaActual = 0;

let escribiendo = false;

let musicaIniciada = false;






// ESCRIBIR TEXTO


function escribirMensaje(){


    escribiendo = true;


    texto.innerHTML = "";


    let mensaje = mensajes[paginaActual];

    let indice = 0;



    function escribir(){


        if(indice < mensaje.length){



            let caracter = mensaje.charAt(indice);



            if(caracter === "\n"){


                texto.appendChild(document.createElement("br"));



            }else{



                let letra = document.createElement("span");


                letra.innerHTML =
                caracter === " " ? "&nbsp;" : caracter;



                letra.classList.add("letra");



                texto.appendChild(letra);



            }



            indice++;


            setTimeout(escribir,80);



        }else{


            escribiendo = false;



            // Corazón final

            if(paginaActual === mensajes.length - 1){


                let corazon = document.createElement("span");


                corazon.innerHTML = " ❤️";


                corazon.classList.add("corazon-final");


                texto.appendChild(corazon);



                lluviaCorazones(60);



            }


        }


    }



    escribir();


}






// INICIO


escribirMensaje();








// CORAZONES ALREDEDOR


const zonaCorazones = document.querySelector(".corazones");



for(let i = 0; i < 15; i++){


    let corazon = document.createElement("span");


    corazon.innerHTML = "❤";


    corazon.classList.add("corazon");



    corazon.style.left = Math.random()*600+"px";


    corazon.style.top = Math.random()*300+"px";


    corazon.style.fontSize =
    (15 + Math.random()*25)+"px";



    corazon.style.animationDelay =
    Math.random()*5+"s";



    zonaCorazones.appendChild(corazon);



}









// LLUVIA DE CORAZONES


function lluviaCorazones(cantidad){


    const contenedor =
    document.querySelector(".lluvia-corazones");



    for(let i=0;i<cantidad;i++){



        let corazon=document.createElement("span");



        corazon.innerHTML="❤";



        corazon.classList.add("corazon-caida");



        corazon.style.left =
        Math.random()*100+"vw";



        corazon.style.fontSize =
        (15+Math.random()*35)+"px";



        corazon.style.animationDuration =
        (3+Math.random()*3)+"s";



        contenedor.appendChild(corazon);



        setTimeout(()=>{


            corazon.remove();


        },6000);



    }


}








// MUSICA FADE IN


function iniciarMusica(){


    if(!musicaIniciada){


        musica.volume = 0;


        musica.play();



        let volumen = 0;



        let fade = setInterval(()=>{


            if(volumen < 0.35){


                volumen += 0.02;


                musica.volume = volumen;



            }else{


                clearInterval(fade);


            }


        },200);



        musicaIniciada = true;


    }


}









// BOTON CUPIDO


boton.addEventListener("click",()=>{


    iniciarMusica();



    if(escribiendo) return;



    if(paginaActual < mensajes.length - 1){



        lluviaCorazones(25);



        texto.classList.add("cambio-salida");



        setTimeout(()=>{


            paginaActual++;



            texto.classList.remove("cambio-salida");



            escribirMensaje();



            texto.classList.add("cambio-entrada");



        },800);



    }


});








// LOOP GIFS CINNAMOROLL


const cinna = document.querySelector("#cinna");

const cina2 = document.querySelector("#cina2");



setInterval(()=>{


    cinna.src = "cinnamoroll.gif?" + new Date().getTime();


    cina2.src = "cina2.gif?" + new Date().getTime();



},4000);