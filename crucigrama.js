document.addEventListener("DOMContentLoaded", async () => {
    const tableroSize = 15;
    const tablero = Array.from({ length: tableroSize }, () => new Array(tableroSize).fill(null));
    const contenedor = document.getElementById("tablero");
    const pistasDiv = document.getElementById("listaPistas");


    async function obtenerPalabras() {
        const res = await fetch("/api/Crucigrama/generar");
        if (!res.ok) throw new Error("Error al obtener palabras: " + res.status);
        const data = await res.json();
        const raw = data.palabras || data.Palabras || data.PalabrasList || [];
        return raw.map(p => ({
            texto: (p.texto || p.Texto || p.Palabra || p.palabra || "").toString().toUpperCase(),
            pista: (p.pista || p.Pista || "").toString()
        }));
    }

    function colocarPrimeraPalabra(palabra) {
        const fila = Math.floor(tableroSize / 2);
        const inicio = Math.floor((tableroSize - palabra.texto.length) / 2);
        for (let i = 0; i < palabra.texto.length; i++) {
            tablero[fila][inicio + i] = {
                letra: palabra.texto[i],
                palabra: palabra.texto,
                index: i,
                orientation: "H"
            };
        }
        palabra.pos = { fila, col: inicio, orientation: "H" };
    }

    function puedeColocarHorizontal(texto, fila, col) {
        for (let i = 0; i < texto.length; i++) {
            const c = tablero[fila][col + i];
            if (c && c.letra !== texto[i]) return false;
        }
        return true;
    }

    function puedeColocarVertical(texto, fila, col) {
        for (let i = 0; i < texto.length; i++) {
            const c = tablero[fila + i][col];
            if (c && c.letra !== texto[i]) return false;
        }
        return true;
    }

    function ponerHorizontal(texto, fila, col, palabra) {
        for (let i = 0; i < texto.length; i++) {
            tablero[fila][col + i] = {
                letra: texto[i],
                palabra: texto,
                index: i,
                orientation: "H"
            };
        }
        palabra.pos = { fila, col, orientation: "H" };
    }

    function ponerVertical(texto, fila, col, palabra) {
        for (let i = 0; i < texto.length; i++) {
            tablero[fila + i][col] = {
                letra: texto[i],
                palabra: texto,
                index: i,
                orientation: "V"
            };
        }
        palabra.pos = { fila, col, orientation: "V" };
    }

    function colocarPalabra(palabra) {
        const texto = palabra.texto;
        for (let p = 0; p < texto.length; p++) {
            const letra = texto[p];
            for (let fila = 0; fila < tableroSize; fila++) {
                for (let col = 0; col < tableroSize; col++) {
                    const celda = tablero[fila][col];
                    if (celda && celda.letra === letra) {
                        if (fila - p >= 0 && fila - p + texto.length <= tableroSize) {
                            if (puedeColocarVertical(texto, fila - p, col)) {
                                ponerVertical(texto, fila - p, col, palabra);
                                return;
                            }
                        }
                        if (col - p >= 0 && col - p + texto.length <= tableroSize) {
                            if (puedeColocarHorizontal(texto, fila, col - p)) {
                                ponerHorizontal(texto, fila, col - p, palabra);
                                return;
                            }
                        }
                    }
                }
            }
        }

        for (let fila = 0; fila <= tableroSize - texto.length; fila++) {
            for (let col = 0; col < tableroSize; col++) {
                if (puedeColocarVertical(texto, fila, col)) {
                    ponerVertical(texto, fila, col, palabra);
                    return;
                }
            }
        }
        for (let fila = 0; fila < tableroSize; fila++) {
            for (let col = 0; col <= tableroSize - texto.length; col++) {
                if (puedeColocarHorizontal(texto, fila, col)) {
                    ponerHorizontal(texto, fila, col, palabra);
                    return;
                }
            }
        }
    }

    function dibujarTablero() {
        contenedor.innerHTML = "";
        contenedor.style.display = "grid";
        contenedor.style.gridTemplateColumns = `repeat(${tableroSize}, 34px)`;
        contenedor.style.gridAutoRows = `34px`;
        contenedor.style.gap = "2px";
        contenedor.style.justifyContent = "center";

        const palabraIniciadas = new Set();

        for (let fila = 0; fila < tableroSize; fila++) {
            for (let col = 0; col < tableroSize; col++) {
                const celda = tablero[fila][col];
                const cellDiv = document.createElement("div");
                cellDiv.className = "cell";
                cellDiv.style.position = "relative";
                cellDiv.style.width = "34px";
                cellDiv.style.height = "34px";
                cellDiv.style.display = "flex";
                cellDiv.style.alignItems = "center";
                cellDiv.style.justifyContent = "center";
                cellDiv.style.background = "#ffffff";

                if (!celda) {
                    cellDiv.classList.add("vacio");
                    cellDiv.style.background = "#222";
                } else {
                    const input = document.createElement("input");
                    input.type = "text";
                    input.maxLength = 1;
                    input.className = "celda-input";
                    input.style.width = "100%";
                    input.style.height = "100%";
                    input.style.border = "none";
                    input.style.textAlign = "center";
                    input.style.fontSize = "16px";
                    input.style.textTransform = "uppercase";
                    input.dataset.fila = fila;
                    input.dataset.col = col;
                    input.dataset.palabra = celda.palabra;
                    input.dataset.index = celda.index;

                    input.addEventListener("input", (e) => {
                        let v = e.target.value.toUpperCase();
                        if (!/^[A-Z]$/.test(v)) {
                            e.target.value = v.replace(/[^A-Z]/g, "").slice(0, 1);
                        } else {
                            e.target.value = v;
                        }
                        validarPalabraDeInput(e.target);
                    });

                    input.addEventListener("paste", (e) => {
                        e.preventDefault();
                        const text = (e.clipboardData || window.clipboardData).getData('text').toUpperCase();
                        const char = text.replace(/[^A-Z]/g, "").charAt(0) || "";
                        e.target.value = char;
                        validarPalabraDeInput(e.target);
                    });

                    cellDiv.appendChild(input);

                    if (celda.index === 0) {
                        const key = `${celda.palabra}_${fila}_${col}`;
                        if (!palabraIniciadas.has(key)) {
                            palabraIniciadas.add(key);
                            const num = document.createElement("span");
                            num.textContent = (getNumeroDePalabra(celda.palabra) || "");
                            num.style.position = "absolute";
                            num.style.top = "1px";
                            num.style.left = "2px";
                            num.style.fontSize = "9px";
                            num.style.color = "#333";
                            num.style.userSelect = "none";
                            cellDiv.appendChild(num);
                        }
                    }
                }

                contenedor.appendChild(cellDiv);
            }
        }
    }

    function mostrarPistas(palabras) {
        pistasDiv.innerHTML = "";
        palabras.forEach((p, i) => {
            const div = document.createElement("div");
            div.className = "pista-item";
            div.innerHTML = `<strong>${i + 1}.</strong> ${p.pista}`;
            pistasDiv.appendChild(div);
            palabraNumeroMap.set(p.texto, i + 1);
        });
    }

    const palabraNumeroMap = new Map();
    function getNumeroDePalabra(texto) {
        return palabraNumeroMap.get(texto) || "";
    }

    function revelarLetrasIniciales(palabras) {
        palabras.forEach(p => {
            const len = p.texto.length;
            if (len <= 2) {
                marcarCasillaComoFija(p.texto, 0);
            } else {
                let i = Math.floor(Math.random() * len);
                let j;
                do {
                    j = Math.floor(Math.random() * len);
                } while (j === i || Math.abs(j - i) === 1);
                marcarCasillaComoFija(p.texto, i);
                marcarCasillaComoFija(p.texto, j);
            }
        });
    }

    function marcarCasillaComoFija(palabraTexto, index) {
        const input = document.querySelector(`input[data-palabra='${palabraTexto}'][data-index='${index}']`);
        if (input) {
            input.value = palabraTexto[index];
            input.disabled = true;
            input.classList.add("fija");
            input.style.background = "#e6f7ff";
        }
    }

    function validarPalabraDeInput(inputElem) {
        const palabra = inputElem.dataset.palabra;
        const celdas = Array.from(document.querySelectorAll(`input[data-palabra='${palabra}']`))
            .sort((a, b) => Number(a.dataset.index) - Number(b.dataset.index));

        let completa = true;
        for (let i = 0; i < celdas.length; i++) {
            const expected = tablero[Number(celdas[i].dataset.fila)][Number(celdas[i].dataset.col)].letra;
            if ((celdas[i].value || "").toUpperCase() !== expected) {
                completa = false;
                break;
            }
        }

        if (completa) {
            celdas.forEach(c => {
                c.disabled = true;
                c.classList.add("correcta");
                c.style.background = "#87CEEB";
            });
            comprobarTodasCorrectas();
        } else {
            celdas.forEach(c => {
                if (!c.classList.contains("fija")) {
                    c.disabled = false;
                    c.classList.remove("correcta");
                    c.style.background = "";
                }
            });
        }
    }

    function comprobarTodasCorrectas() {
        const totalPalabras = palabraNumeroMap.size;
        const correctas = Array.from(document.querySelectorAll("input.correcta"))
            .map(i => i.dataset.palabra)
            .filter((v, idx, arr) => arr.indexOf(v) === idx).length;

        if (totalPalabras > 0 && correctas === totalPalabras) {
            mostrarMensajeCompletado();
        }
    }

    function mostrarMensajeCompletado() {
        if (document.getElementById("mensajeCompletado")) return; // no duplicar
        const msg = document.createElement("div");
        msg.id = "mensajeCompletado";
        msg.textContent = "Felicidades, lograste adivinar las palabras";
        msg.style.position = "fixed";
        msg.style.top = "50%";
        msg.style.left = "50%";
        msg.style.transform = "translate(-50%, -50%)";
        msg.style.padding = "15px 25px";
        msg.style.background = "#0b7dda";
        msg.style.color = "#fff";
        msg.style.fontSize = "18px";
        msg.style.borderRadius = "8px";
        msg.style.zIndex = 9999;
        document.body.appendChild(msg);

        setTimeout(() => {
            window.location.href = "index.html";
        }, 5000);
    }

    try {
        const palabras = await obtenerPalabras();
        if (!palabras || palabras.length === 0) {
            pistasDiv.textContent = "No hay palabras disponibles.";
            return;
        }

        palabraNumeroMap.clear();

        colocarPrimeraPalabra(palabras[0]);
        for (let i = 1; i < palabras.length; i++) {
            colocarPalabra(palabras[i]);
        }

        mostrarPistas(palabras);

        dibujarTablero();
        revelarLetrasIniciales(palabras);

        document.querySelectorAll("input.celda-input").forEach(inp => {
            inp.addEventListener("input", (e) => { });
        });

    } catch (err) {
        console.error("Error inicializando crucigrama:", err);
    }
});