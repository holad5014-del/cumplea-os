
// ELEMENTOS DE LA PÁGINA
const portada = document.getElementById("portada");
const carta = document.getElementById("carta");

const abrirCarta = document.getElementById("abrirCarta");
const volverPortada = document.getElementById("volverPortada");

// MOSTRAR LA CARTA
abrirCarta.addEventListener("click", () => {
    portada.classList.remove("activa");
    carta.classList.add("activa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    crearCorazones();
});

// VOLVER A LA PORTADA
volverPortada.addEventListener("click", () => {
    carta.classList.remove("activa");
    portada.classList.add("activa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// REPRODUCTOR DE MÚSICA
const musica = document.getElementById("musica");
const botonMusica = document.getElementById("botonMusica");
const disco = document.getElementById("disco");

botonMusica.addEventListener("click", async () => {
    if (musica.paused) {
        try {
            await musica.play();

            botonMusica.textContent = "Ⅱ";
            botonMusica.setAttribute("aria-label", "Pausar música");
            disco.classList.add("reproduciendo");

        } catch (error) {
            alert("No se pudo reproducir la música. Comprueba que el archivo MP3 esté en la carpeta musica.");
        }

    } else {
        musica.pause();

        botonMusica.textContent = "▶";
        botonMusica.setAttribute("aria-label", "Reproducir música");
        disco.classList.remove("reproduciendo");
    }
});

// ACTUALIZAR EL REPRODUCTOR SI LA CANCIÓN TERMINA O SE DETIENE
musica.addEventListener("pause", () => {
    botonMusica.textContent = "▶";
    botonMusica.setAttribute("aria-label", "Reproducir música");
    disco.classList.remove("reproduciendo");
});

musica.addEventListener("play", () => {
    botonMusica.textContent = "Ⅱ";
    botonMusica.setAttribute("aria-label", "Pausar música");
    disco.classList.add("reproduciendo");
});

// CREAR CORAZONES FLOTANTES
function crearCorazones() {
    const simbolos = ["💗", "💕", "💖", "♡", "🌸"];

    for (let i = 0; i < 18; i++) {
        setTimeout(() => {
            const corazon = document.createElement("span");

            corazon.classList.add("corazon-flotante");
            corazon.textContent =
                simbolos[Math.floor(Math.random() * simbolos.length)];

            corazon.style.left = Math.random() * 100 + "vw";
            corazon.style.fontSize = (16 + Math.random() * 20) + "px";
            corazon.style.animationDuration = (4 + Math.random() * 4) + "s";

            document.body.appendChild(corazon);

            corazon.addEventListener("animationend", () => {
                corazon.remove();
            });

        }, i * 180);
    }
}

// CORAZONES AUTOMÁTICOS
setInterval(() => {
    const corazon = document.createElement("span");
    const simbolos = ["♡", "💗", "🌸"];

    corazon.classList.add("corazon-flotante");
    corazon.textContent =
        simbolos[Math.floor(Math.random() * simbolos.length)];

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = (14 + Math.random() * 15) + "px";
    corazon.style.animationDuration = (6 + Math.random() * 5) + "s";

    document.body.appendChild(corazon);

    corazon.addEventListener("animationend", () => {
        corazon.remove();
    });

}, 1400);
