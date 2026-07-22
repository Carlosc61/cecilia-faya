// ========================================
// MÚSICA
// ========================================

const musica =
    document.getElementById("musica");

const btnMusica =
    document.getElementById("btnMusica");

const btnComenzar =
    document.getElementById("btnComenzar");


// ========================================
// INICIAR MÚSICA
// AL PRESIONAR DESCUBRIR
// ========================================

btnComenzar.addEventListener(
    "click",
    function () {

        musica.volume = 0.4;

        musica.play()
            .then(() => {

                btnMusica.innerHTML = "🎵";

            })
            .catch(error => {

                console.log(
                    "No se pudo reproducir la música"
                );

            });

    }
);


// ========================================
// BOTÓN PLAY / PAUSA
// ========================================

btnMusica.addEventListener(
    "click",
    function () {

        if (
            musica.paused
        ) {

            musica.play();

            btnMusica.innerHTML =
                "🎵";

        } else {

            musica.pause();

            btnMusica.innerHTML =
                "🔇";

        }

    }
);

// ========================================
// CAMBIO DE PANTALLAS
// ========================================

const pantallas =
    document.querySelectorAll(".pantalla");


function cambiarPantalla(id) {

    pantallas.forEach(
        pantalla => {

            pantalla.classList.remove(
                "activa"
            );

        }
    );


    document
        .getElementById(id)
        .classList.add("activa");

}


// ========================================
// BOTÓN COMENZAR
// ========================================

document
    .getElementById("btnComenzar")
    .addEventListener(
        "click",
        function () {

            cambiarPantalla(
                "mensaje"
            );

            crearParticulas();

        }
    );


// ========================================
// BOTÓN CARTA
// ========================================

document
    .getElementById("btnCarta")
    .addEventListener(
        "click",
        function () {

            cambiarPantalla(
                "carta"
            );

        }
    );


// ========================================
// BOTÓN FLORES
// ========================================

document
    .getElementById("btnFlores")
    .addEventListener(
        "click",
        function () {

            cambiarPantalla(
                "jardin"
            );

            crearParticulas();

        }
    );


// ========================================
// BOTÓN FINAL
// ========================================

document
    .getElementById("btnFinal")
    .addEventListener(
        "click",
        function () {

            cambiarPantalla(
                "final"
            );

            crearParticulas();

            setInterval(
                crearParticula,
                500
            );

        }
    );


// ========================================
// CREAR PARTÍCULAS
// ========================================

function crearParticulas() {

    for (
        let i = 0;
        i < 20;
        i++
    ) {

        setTimeout(
            crearParticula,
            i * 200
        );

    }

}


// ========================================
// UNA PARTÍCULA
// ========================================

function crearParticula() {

    const particula =
        document.createElement(
            "div"
        );


    const emojis = [

        "💜",
        "✨",
        "💖",
        "🌸",
        "🌷",
        "⭐"

    ];


    particula.className =
        "particula";


    particula.innerText =

        emojis[
            Math.floor(
                Math.random()
                *
                emojis.length
            )
        ];


    particula.style.left =

        Math.random()
        *
        100
        +
        "vw";


    particula.style.animationDuration =

        (
            3
            +
            Math.random()
            *
            4
        )
        +
        "s";


    document
        .getElementById(
            "particles"
        )
        .appendChild(
            particula
        );


    setTimeout(
        () => {

            particula.remove();

        },

        7000

    );

}