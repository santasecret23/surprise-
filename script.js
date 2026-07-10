// ==========================================
// CONFIGURACIÓN DE TEXTOS
// ==========================================
const CONFIG = {
    saludoPrincipal: "¡Hola Amor!",
    preguntaInicial: "¿Estás lista para ver tu sorpresa?",
    
    carta: "¡Feliz cumpleaños, Bebe! 🎂\n\nConfieso que al principio no estaba muy seguro de hacia dónde iba lo nuestro. Empezaste siendo esa chica increíble e impredecible con la que podía hablar por horas y desahogarme de todo (gracias por tanta paciencia, por cierto). Pero sin darme cuenta, me fui enamorando de ti poco a poco. Entre tus chistes, tu forma de ser y esa risa tuya que oficialmente se volvió mi sonido favorito, me atrapaste por completo.\n\nY es muy loco, porque ahora cada vez que nos vemos y toca despedirnos, siempre me quedo con las ganas de seguir viéndote un rato más, de robarte otro beso y de darte uno de esos abrazos largos donde el tiempo simplemente deja de importar. Como buena diseñadora gráfica, parece que supiste exactamente qué paleta de colores usar para darle vida a mi mundo cuando más lo necesitaba.\n\nMe encanta todo lo que compartimos y nuestras dinámicas. Disfruto muchísimo que podamos ser el mejor dúo carreando en LoL.\n\nA veces te miro y me sale decírtelo: llegaste así, sin avisar, a ponerle pausa a mi mundo. Yo no lo buscaba, pero de repente te convertiste en mi \"algo bonito\". Contigo me di cuenta de que a veces el amor llega despacio, pero cuando te das cuenta, ya no quieres ir a ningún otro lado.\n\nEspero que hoy tengas un día tan increíble y hermoso como tú. Que celebremos muchísimo este cumpleaños y que me sigas dejando quedarme un ratito más para robarte todos los besos que se me antojen. ¡Loviu! ❤",
    
    mensajesCorazon: [
        "Eres la única persona por la que dejaría mi jungla abandonada en plena partida.",
        "Cuidado, que me estás gustando muchísimo más de lo que planeaba.",
        "Me tienes coleccionando excusas absurdas solo para poder escribirte.",
        "Aún me pregunto cuántas sorpresas más esconde esa mente tuya.",
        "Tienes la vibra más bonita que he sentido en mucho tiempo.",
        "Si fueras un color, definitivamente serías mi favorito.",
        "Me haces querer aprender mucho de ti, aunque no lo creas."
    ],

    textosBotonNo: [
        "¿Segura?", 
        "¡Ándale di que sí!", 
        "No seas así...", 
        "Esa no es una opción...", 
        "¡Loviu ❤!"
    ],

    textosPokebolaFalsa: [
        "¡Oh no! Solo es un Pidgey salvaje.",
        "Mmm... esta Pokébola está vacía.",
        "¡Casi! Pero tu sorpresa está en otra.",
        "Aquí solo hay un Magikarp saltando."
    ]
};

// ==========================================
// LÓGICA DEL JUEGO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        document.getElementById("loader").classList.add("hidden");
        iniciarJuego();
    }, 1500);

    function iniciarJuego() {
        document.getElementById("main-greeting").innerText = CONFIG.saludoPrincipal;
        
        let textoPre = CONFIG.preguntaInicial;
        let i = 0;
        let pElement = document.getElementById("question-text");
        
        function typeWriter() {
            if (i < textoPre.length) {
                pElement.innerHTML += textoPre.charAt(i);
                i++;
                setTimeout(typeWriter, 60);
            }
        }
        setTimeout(typeWriter, 500);

        let btnNo = document.getElementById("btn-no");
        let noClicks = 0;
        btnNo.addEventListener("click", () => {
            if(noClicks < CONFIG.textosBotonNo.length) {
                btnNo.innerText = CONFIG.textosBotonNo[noClicks];
            }
            noClicks++;
            btnNo.style.transform = `scale(${1 - (noClicks * 0.1)})`;
        });

        document.getElementById("btn-yes").addEventListener("click", () => {
            document.getElementById("screen-start").classList.add("hidden");
            document.getElementById("screen-gifts").classList.remove("hidden");
        });

        // Variables del cuadro de diálogo declaradas arriba para poder cerrarlo desde otros botones
        let dialogBox = document.getElementById("rpg-dialog");
        let dialogText = document.getElementById("rpg-text");
        let dialogIndex = 0;
        let currentDialogType = ""; 
        let isTyping = false;

        document.getElementById("btn-letter").addEventListener("click", () => {
            // Ocultar el cuadro de diálogo si estaba abierto por el corazón o la pokébola
            dialogBox.classList.add("hidden");

            document.getElementById("screen-gifts").classList.add("hidden");
            document.getElementById("screen-letter").classList.remove("hidden");
            
            let cartaFinal = CONFIG.carta;
            let c = 0;
            let textCarta = document.getElementById("letter-text");
            let paperSheet = document.querySelector(".paper-sheet"); 
            
            textCarta.innerHTML = "";
            
            function typeCarta() {
                if (c < cartaFinal.length) {
                    textCarta.innerHTML += cartaFinal.charAt(c) === '\n' ? '<br>' : cartaFinal.charAt(c);
                    c++;
                    
                    if(paperSheet) {
                        paperSheet.scrollTop = paperSheet.scrollHeight;
                    }
                    
                    setTimeout(typeCarta, 40);
                }
            }
            setTimeout(typeCarta, 500);
        });

        document.getElementById("btn-close-letter").addEventListener("click", () => {
            document.getElementById("screen-letter").classList.add("hidden");
            document.getElementById("screen-gifts").classList.remove("hidden");
        });

        document.getElementById("btn-heart").addEventListener("click", () => {
            dialogBox.classList.remove("hidden");
            currentDialogType = "heart";
            dialogIndex = 0;
            mostrarMensaje(CONFIG.mensajesCorazon[dialogIndex]);
        });

        dialogBox.addEventListener("click", () => {
            if (isTyping) return; 

            if (currentDialogType === "heart") {
                dialogIndex++;
                if (dialogIndex < CONFIG.mensajesCorazon.length) {
                    mostrarMensaje(CONFIG.mensajesCorazon[dialogIndex]);
                } else {
                    dialogBox.classList.add("hidden");
                    dialogIndex = 0;
                }
            } else if (currentDialogType === "pokeball") {
                dialogBox.classList.add("hidden");
            }
        });

        function mostrarMensaje(mensaje) {
            dialogText.innerHTML = "";
            let m = 0;
            isTyping = true;
            function typeMensaje() {
                if (m < mensaje.length) {
                    dialogText.innerHTML += mensaje.charAt(m);
                    m++;
                    setTimeout(typeMensaje, 35);
                } else {
                    isTyping = false;
                }
            }
            typeMensaje();
        }

        document.getElementById("btn-pokeball").addEventListener("click", () => {
            // Ocultar el cuadro de diálogo si estaba abierto
            dialogBox.classList.add("hidden");

            document.getElementById("screen-gifts").classList.add("hidden");
            document.getElementById("screen-minigame").classList.remove("hidden");
            crearPokebolas();
        });

        document.getElementById("btn-close-minigame").addEventListener("click", () => {
            document.getElementById("screen-minigame").classList.add("hidden");
            document.getElementById("screen-gifts").classList.remove("hidden");
        });
        
        document.getElementById("btn-close-card").addEventListener("click", () => {
            document.getElementById("screen-card").classList.add("hidden");
            document.getElementById("screen-gifts").classList.remove("hidden");
        });

        function crearPokebolas() {
            let container = document.getElementById("pokeballs-container");
            if (!container) return;
            container.innerHTML = ""; 

            let totalPokebolas = 15;
            let pokebolaGanadora = Math.floor(Math.random() * totalPokebolas);

            for (let i = 0; i < totalPokebolas; i++) {
                let poke = document.createElement("div");
                poke.className = "mini-pokeball";
                
                poke.style.left = (Math.random() * 80 + 5) + "%";
                poke.style.top = (Math.random() * 80 + 5) + "%";
                
                let color = (i === pokebolaGanadora) ? '#ff77a8' : '#E3350D';
                
                poke.innerHTML = `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><path fill="#000" d="M5 1h6v1H5zM3 2h2v1H3zM2 3h1v2H2zM1 5h1v6H1zM11 2h2v1h-2zM13 3h1v2h-1zM14 5h1v6h-1zM2 11h1v2H2zM3 13h2v1H3zM13 11h1v2h-1zM11 13h2v1h-2zM5 14h6v1H5zM2 7h12v2H2zM6 6h4v4H6z"/><path fill="${color}" d="M5 2h6v1H5zM3 3h10v2H3zM2 5h12v1H2zM2 6h4v1H2zM10 6h4v1h-4z"/><path fill="#FFF" d="M2 9h4v1H2zM10 9h4v1h-4zM2 10h12v1H2zM3 11h10v2H3zM5 13h6v1H5zM7 7h2v2H7z"/></svg>`;

                poke.addEventListener("click", () => {
                    if (i === pokebolaGanadora) {
                        document.getElementById("screen-minigame").classList.add("hidden");
                        document.getElementById("screen-card").classList.remove("hidden");
                    } else {
                        currentDialogType = "pokeball";
                        dialogBox.classList.remove("hidden");
                        let msjRandom = CONFIG.textosPokebolaFalsa[Math.floor(Math.random() * CONFIG.textosPokebolaFalsa.length)];
                        mostrarMensaje(msjRandom);
                    }
                });

                container.appendChild(poke);
            }
        }
    }
});