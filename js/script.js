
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
    },
    {
        texto: " 4. ¿Es normal sentir tristeza o enojo ante situaciones dificiles? ",
        respuesta: true,
        explicacion: "Todas las emociones son naturales, validas y cumplen una funcion en nuestra vida."
    },
    {
        texto: " 5. ¿Reprimir o ignorar nuestras emociones hacen que desaparezcan por completo?",
        respuesta: false,
        explicacion: "Guardar las emociones sin procesarlas suele generar mas estres o malestar a largo plazo."
    },
    {
        texto: " 6. ¿La empatia es la capacidad de comprender y compartir los sentimientos de los demas?",
        respuesta: true,
        explicacion: "Ser empatico nos ayuda a ponernos en el lugar del otro y mejorar nuestras relaciones."
    },
    {
        texto: " 7. ¿El miedo siempre es una emocion negativa que debemos evitar?",
        respuesta: false,
        explicacion: "El miedo es una emocion de supervivencia que nos alerta sobre posobles peligros."
    },
    {
        texto: " 8. ¿Respirar profundamente puede ayudar a calmar el cuerpo cuando sentimos ansiedad o ira?",
        respuesta: true,
        explicacion: "La respiracion lenta envia señales al cerebro para relajar el sistema nervioso."
    },
    {
        texto: "9 . ¿ Todas las personas reaccionan emocionalmente igual ante un mismo problema?",
        respuesta: false,
        explicacion: "Cada persona siente y reacciona distinto segun sus exxperiencias y personalidad"
    },
    {
        texto: " 10. ¿Identificar y ponerle nombre a lo que sentimos ayuda a manejar mejor nuestras emociones?",
        respuesta: true,
        explicacion: "Reconocer lo que sentimos es el primer paso para regularlo de forma saludable."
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

// ========================================
// CUESTIONARIO DE BIENESTAR EMOCIONAL
// ========================================

// CALCULAR LOS RESULTADOS
function calcularTestBienestar() {

    let puntajeTotal = 0;

    // Contadores de respuestas por columna
    let subtotales = [0, 0, 0, 0];

    // Revisar las 10 preguntas
    for (let i = 1; i <= 10; i++) {

        let respuesta = document.querySelector(
            'input[name="q' + i + '"]:checked'
        );

        // Comprobar que todas estén contestadas
        if (respuesta === null) {
            alert("Por favor, responde todas las preguntas antes de continuar.");
            return;
        }

        let valor = parseInt(respuesta.value);

        // Sumar puntos
        puntajeTotal += valor;

        // Contar respuestas de cada columna
        subtotales[valor]++;
    }

    // Mostrar subtotales
    for (let i = 0; i <= 3; i++) {

        document.getElementById("subtotal" + i).textContent =
            subtotales[i];

    }

    // Mostrar puntaje total
    document.getElementById("puntajeTotal").textContent =
        puntajeTotal + " / 30";

    let nivel = "";
    let interpretacion = "";

    // Interpretar el resultado
    if (puntajeTotal <= 7) {

        nivel = "Experiencias poco frecuentes";

        interpretacion =
            "Las experiencias mencionadas aparecieron con poca frecuencia. " +
            "Continúa cuidando tus hábitos y realizando actividades que disfrutes.";

    } else if (puntajeTotal <= 14) {

        nivel = "Algunas experiencias frecuentes";

        interpretacion =
            "Algunas situaciones pudieron generar cansancio o preocupación. " +
            "Puede ser útil descansar, organizar tus actividades y hablar " +
            "con alguien de confianza.";

    } else if (puntajeTotal <= 21) {

        nivel = "Varias experiencias frecuentes";

        interpretacion =
            "Varias de las experiencias señaladas aparecieron con frecuencia. " +
            "Considera conversar con una persona adulta de confianza o buscar " +
            "orientación profesional.";

    } else {

        nivel = "Muchas experiencias frecuentes";

        interpretacion =
            "Las experiencias señaladas aparecieron con mucha frecuencia. " +
            "Es importante buscar apoyo de una persona adulta de confianza " +
            "y de un profesional de salud.";

    }

    // Colocar la interpretación en pantalla
    document.getElementById("nivelResultado").textContent = nivel;

    document.getElementById("interpretacionResultado").textContent =
        interpretacion;

    // Mostrar la sección de resultados
    document.getElementById("seccionResultado").style.display = "block";

    // Llevar al usuario hasta el resultado
    document.getElementById("seccionResultado").scrollIntoView({
        behavior: "smooth"
    });

}


// ========================================
// REINICIAR EL CUESTIONARIO
// ========================================

function reiniciarTestBienestar() {

    // Ocultar resultados
    document.getElementById("seccionResultado").style.display = "none";

    // Reiniciar puntaje
    document.getElementById("puntajeTotal").textContent = "0 / 30";

    // Reiniciar subtotales
    for (let i = 0; i <= 3; i++) {

        document.getElementById("subtotal" + i).textContent = "0";

    }

    // Limpiar textos
    document.getElementById("nivelResultado").textContent = "";

    document.getElementById("interpretacionResultado").textContent = "";

}
