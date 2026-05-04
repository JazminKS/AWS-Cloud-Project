document.getElementById("btnEnviar").addEventListener("click", mostrarMensaje);
document.getElementById("btnFinal").addEventListener("click", mostrarMensajeFinal);

function mostrarMensaje() {
    const nombre = document.getElementById("nombre").value;
    const respuesta = document.getElementById("respuesta");
    const mensajeFinal = document.getElementById("mensajeFinal");

    respuesta.classList.remove("visible");
    mensajeFinal.classList.remove("visible");

    if (!nombre) {
        respuesta.textContent = "Por favor, selecciona un nombre.";
        respuesta.classList.add("visible");
        return;
    }

    const datos = {
        "Elena": "Elena, enhorabuena por llegar hasta el final del bootcamp. Has demostrado una fuerza increíble. Te deseo toda la suerte del mundo en tu camino, tanto dentro del tech como fuera de él. Sigue adelante con esa energía.",
        "Irina": "Irina, felicidades por haber llegado hasta aquí. No ha sido fácil, pero lo has conseguido. Te deseo lo mejor en tu futuro profesional y personal. Que este sea solo el comienzo de grandes cosas.",
        "Irene": "Irene, llegar al final del bootcamp ya dice mucho de ti. Ojalá encuentres oportunidades que te hagan brillar dentro y fuera del mundo tech. Mucho ánimo en lo que venga.",
        "Clara": "Clara, enhorabuena por haber superado este reto. Has demostrado constancia y valentía. Te deseo éxito en todo lo que te propongas, en tecnología y en la vida.",
        "Noemi": "Noemi, felicidades por haber llegado hasta el final. No todo el mundo aguanta este ritmo, y tú lo has hecho. Te deseo suerte en tu camino, sea tech o no. Sigue adelante con confianza.",
        "Jazmin": "Jazmín, enhorabuena por completar el bootcamp. Has demostrado una fuerza enorme. Te deseo lo mejor en tu futuro, dentro y fuera del mundo tech. Que sigas creciendo siempre.",
        "Marina": "Marina, felicidades por llegar hasta aquí. Ha sido un camino intenso, pero lo has logrado. Te deseo mucha suerte en lo que venga, tanto en tecnología como en cualquier proyecto personal.",
        "Neyde": "Neyde, enhorabuena por haber llegado al final del bootcamp. Tu esfuerzo ha dado frutos. Te deseo éxito en tu futuro, ya sea en tech o donde tú decidas brillar. Mucho ánimo.",
        "Marianela": "Marianela, felicidades por completar este camino. No ha sido fácil, pero aquí estás. Te deseo lo mejor en tu futuro profesional y personal. Que sigas avanzando con esa fuerza.",
        "Cristina": "Cristina, enhorabuena por llegar viva al final del bootcamp. Has demostrado una constancia enorme. Te deseo suerte en todo lo que venga, dentro y fuera del mundo tech. Sigue confiando en ti.",
        "Paula": "Paula, felicidades por haber llegado hasta el final. Has demostrado que puedes con todo. Te deseo lo mejor en tu futuro, tanto en tecnología como en cualquier camino que elijas.",
        "Nuria": "Nuria, enhorabuena por completar el bootcamp. Ha sido un reto grande, pero lo has superado. Te deseo mucha suerte en tu futuro profesional y personal. Sigue adelante con fuerza.",
        "Sara": "Sara, felicidades por llegar al final. No todo el mundo lo consigue, y tú sí. Te deseo lo mejor en tu camino, dentro y fuera del tech. Mucho ánimo para lo que venga.",
        "Gina": "Gina, enhorabuena por haber llegado hasta aquí. Has demostrado una gran capacidad de esfuerzo. Te deseo suerte en tu futuro, sea en tecnología o donde tú decidas estar.",
        "María": "María, felicidades por completar este reto. Ha sido un camino intenso, pero lo has logrado. Te deseo lo mejor en tu futuro, tanto profesional como personal.",
        "Jessica": "Jessica, enhorabuena por llegar al final del bootcamp. Has demostrado una gran dedicación. Te deseo mucha suerte en lo que venga, dentro y fuera del mundo tech.",
        "Almudena": "Almudena, felicidades por haber llegado hasta aquí. No ha sido fácil, pero lo has conseguido. Te deseo lo mejor en tu futuro, sea tech o no. Mucho ánimo.",
        "Magdala": "Magdala, enhorabuena por completar el bootcamp. Tu esfuerzo ha dado frutos. Te deseo suerte en tu camino, dentro y fuera del mundo tecnológico.",
        "Ana": "Ana, felicidades por haber llegado al final. Has demostrado una gran fortaleza. Te deseo lo mejor en tu futuro profesional y personal. Sigue avanzando con confianza.",
        "Andrea": "Andrea, enhorabuena por completar este camino. Ha sido un reto grande, pero lo has superado. Te deseo mucha suerte en lo que venga, en tech y en la vida.",
        "Maribel": "Maribel, ¡Gracias por habernos aguantado más de un mes!, por tu paciencia y comprensión.(Quedas oficialmente liberada)😁"
    };

    respuesta.textContent = datos[nombre] || "No hay mensaje para ese nombre.";
    respuesta.classList.add("visible");
}

function mostrarMensajeFinal() {
    crearOverlay();

    const overlay = document.querySelector(".overlay");
    const audio = document.getElementById("champion");


    overlay.querySelector("p").textContent =
        "Gracias por este mes lleno de esfuerzo, risas, retos y compañerismo. Habéis demostrado una fuerza increíble. Este no es el final, es el comienzo de todo lo que podéis llegar a ser. Estoy muy orgullosa de vosotras 💛";

    overlay.classList.add("visible");

    lanzarConfeti();

    // Reproducir aplausos
    audio.currentTime = 0;
    audio.play();
}


function crearOverlay() {
    if (document.querySelector(".overlay")) return;

    const overlay = document.createElement("div");
    overlay.classList.add("overlay");

    const texto = document.createElement("p");
    overlay.appendChild(texto);

    document.body.appendChild(overlay);
}

function lanzarConfeti() {
    for (let i = 0; i < 150; i++) {
        const confeti = document.createElement("div");
        confeti.classList.add("confeti");
        confeti.style.left = Math.random() * 100 + "vw";
        confeti.style.animationDuration = 2 + Math.random() * 3 + "s";
        confeti.style.backgroundColor = randomColor();
        document.body.appendChild(confeti);

        setTimeout(() => confeti.remove(), 5000);
    }
}

function randomColor() {
    const colores = ["#ffcc00", "#ff6699", "#66ccff", "#99ff66", "#ff9966"];
    return colores[Math.floor(Math.random() * colores.length)];
}

