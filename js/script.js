
// PREGUNTAS DE VERDADERO O FALSO
let preguntas = [
    {
        texto: "1. ¿Podemos sentir dos emociones al mismo tiempo?",
        respuesta: true,
        explicacion: "¡Correcto! Podemos sentir, por ejemplo, alegría y nervios al mismo tiempo."
    },
    {
        texto: "2. ¿Llorar siempre significa que estamos tristes?",
        respuesta: false,
        explicacion: "¡Muy bien! También podemos llorar de alegría, emoción o alivio."
    },
    {
        texto: "3. ¿Dormir bien puede influir en nuestro estado de ánimo?",
        respuesta: true,
        explicacion: "¡Exacto! El descanso es importante para nuestro cerebro y nuestras emociones."
    }
];

// VARIABLES DE LA ACTIVIDAD
let numeroPregunta = 0;
let puntos = 0;
let respondida = false;

// COMPROBAR LA RESPUESTA ELEGIDA
function comprobarRespuesta(eleccion) {

    if (respondida) {
        return;
    }

    respondida = true;

    let resultado = document.getElementById("resultado");

    if (eleccion === preguntas[numeroPregunta].respuesta) {

        resultado.textContent = "¡Correcto! " + preguntas[numeroPregunta].explicacion;
        resultado.style.color = "green";
        puntos++;

    } else {

        resultado.textContent = "¡Casi! " + preguntas[numeroPregunta].explicacion;
        resultado.style.color = "red";

    }

    document.getElementById("siguiente").style.display = "inline-block";
}

// PASAR A LA SIGUIENTE PREGUNTA
function siguientePregunta() {

    numeroPregunta++;
    respondida = false;

    if (numeroPregunta < preguntas.length) {

        document.getElementById("pregunta").textContent =
            preguntas[numeroPregunta].texto;

        document.getElementById("resultado").textContent = "";

        document.getElementById("siguiente").style.display = "none";

    } else {

        document.getElementById("pregunta").textContent =
            "¡Terminaste la actividad! 🎉";

        document.getElementById("resultado").textContent =
            "Obtuviste " + puntos + " de 3 respuestas correctas.";

        document.getElementById("siguiente").style.display = "none";

        document.getElementById("puntuacion").textContent =
            "¡Gracias por participar! Sigue aprendiendo sobre tus emociones. 💗";

    }
}
