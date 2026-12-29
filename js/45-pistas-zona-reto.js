// ===== PISTAS =====

const PISTAS_MUNICIPIO = [
    { tipo: "detalle", coste: 250 },
    { tipo: "comunidad", coste: 500 },
    { tipo: "provincia", coste: 1000 }
];
const PISTAS_OTROS = [
    { tipo: "comunidad", coste: 500 },
    { tipo: "provincia", coste: 1000 },
    { tipo: "cercano", coste: 1500 }
];

let pistasRonda = 0;
let pistasPartida = 0;
let penalizacionPistas = 0;

// Los aeropuertos y hospitales no llevan comunidad: se toma la del municipio más próximo
function municipioDeReferencia(lugar) {
    if (lugar.com) return lugar;
    let mejor = null;
    let minima = Infinity;
    for (const m of MUNICIPIOS) {
        const d = distanceInKm(lugar.lat, lugar.lng, m.lat, m.lng);
        if (d < minima) {
            minima = d;
            mejor = m;
        }
    }
    return mejor;
}

function siguientePista() {
    const { hintsEnabled, hintsMax } = window.gameSettings || loadSettings();
    if (!hintsEnabled || currentMode === "diario" || pistasPartida >= hintsMax || !currentTarget) return null;
    const lista = (currentTarget.com ? PISTAS_MUNICIPIO : PISTAS_OTROS).filter(({ tipo }) =>
        // Si ya se juega en una zona, decirla otra vez no ayuda
        !(tipo === "comunidad" && zonaActual) && !(tipo === "provincia" && zonaActual.startsWith("prov:")));
    return lista[pistasRonda] || null;
}

function actualizarBotonPista() {
    const btn = document.getElementById("btn-pista");
    const pista = roundFinished ? null : siguientePista();
    btn.hidden = !pista;
    if (pista) btn.textContent = formatI18n("hint.button", { points: pista.coste });
}

function pedirPista() {
    const pista = roundFinished ? null : siguientePista();
    if (!pista) return;
    const ref = municipioDeReferencia(currentTarget);
    const textos = {
        detalle: () => formatI18n(ref.alt === null ? "hint.detailNoAlt" : "hint.detail", {
            hab: ref.hab.toLocaleString(currentLanguage),
            alt: ref.alt
        }),
        comunidad: () => formatI18n("hint.region", { name: ref.com }),
        provincia: () => formatI18n("hint.province", { name: ref.prov }),
        cercano: () => formatI18n("hint.near", { name: ref.nombre })
    };
    pistasRonda++;
    pistasPartida++;
    penalizacionPistas += pista.coste;
    const li = document.createElement("li");
    li.textContent = textos[pista.tipo]();
    document.getElementById("pistas-lista").appendChild(li);
    actualizarBotonPista();
}

function reiniciarPistasRonda() {
    pistasRonda = 0;
    penalizacionPistas = 0;
    document.getElementById("pistas-lista").replaceChildren();
    actualizarBotonPista();
}

// ===== ZONA DE JUEGO =====

// "" = toda España, "com:Galicia" o "prov:Lugo"
let zonaActual = "";
const MODOS_CON_ZONA = ["clasico", "rapido", "maraton"];

function municipiosDeZona(lista, zona = zonaActual) {
    if (!zona) return lista;
    const corte = zona.indexOf(":");
    const campo = zona.slice(0, corte);
    const valor = zona.slice(corte + 1);
    return lista.filter((m) => m[campo] === valor);
}

// Km en los que la puntuación cae a un tercio: más exigente cuanto menor es la zona
function escalaPuntos() {
    if (!MODOS_CON_ZONA.includes(currentMode) || !zonaActual) return 100;
    return zonaActual.startsWith("prov:") ? 20 : 50;
}

function rellenarSelectorZona() {
    const select = document.getElementById("zona-select");
    const orden = (a, b) => a.localeCompare(b, "es");
    const unicos = (campo) => [...new Set(MUNICIPIOS.map((m) => m[campo]))].sort(orden);
    const opcion = (valor, texto) => new Option(texto, valor, false, valor === zonaActual);
    const grupo = (titulo, prefijo, valores) => {
        const og = document.createElement("optgroup");
        og.label = titulo;
        valores.forEach((v) => og.append(opcion(`${prefijo}:${v}`, v)));
        return og;
    };
    // Ceuta y Melilla tienen un solo municipio: no dan para una partida
    const provincias = unicos("prov").filter((p) => p !== "Ceuta" && p !== "Melilla");
    const comunidades = unicos("com").filter((c) => c !== "Ceuta y Melilla");
    select.replaceChildren(
        opcion("", t("zone.all")),
        grupo(t("zone.regions"), "com", comunidades),
        grupo(t("zone.provinces"), "prov", provincias)
    );
}

function mostrarSelectorZona(mode) {
    const visible = MODOS_CON_ZONA.includes(mode);
    document.getElementById("zona-ajuste").hidden = !visible;
    if (visible) rellenarSelectorZona();
}

// Encuadra el minimapa en la zona elegida al empezar
function encuadrarMinimapa() {
    if (MODOS_CON_ZONA.includes(currentMode) && zonaActual) {
        const puntos = municipiosDeZona(MUNICIPIOS).map((m) => [m.lat, m.lng]);
        guessMap.fitBounds(L.latLngBounds(puntos), { animate: false, padding: [4, 4] });
    } else {
        guessMap.setView(centroEspaña, 5, { animate: false });
    }
}

// ===== RETO DIARIO =====

const CLAVE_RETO = "geodesafio_reto";
const URL_JUEGO = "https://mirallessole1998freginals.github.io/geodesafio/";

// La fecha es la de la península para todos, estén donde estén
function fechaReto(desplazamiento = 0) {
    const dia = new Date(Date.now() + desplazamiento * 86400000);
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(dia);
}

function generadorConSemilla(texto) {
    let h = 2166136261;
    for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619);
    return () => {
        h = (h + 0x6d2b79f5) | 0;
        let x = Math.imul(h ^ (h >>> 15), 1 | h);
        x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
        return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
}

// Mismos 5 municipios para todo el mundo, de más a menos conocidos
function lugaresDelReto(fecha = fechaReto()) {
    const azar = generadorConSemilla(`geodesafio-${fecha}`);
    const elegidos = [];
    [[100000, Infinity], [20000, 100000], [5000, 20000], [1000, 5000], [0, 1000]].forEach(([min, max]) => {
        const grupo = MUNICIPIOS.filter((m) => m.hab >= min && m.hab < max);
        elegidos.push(grupo[Math.floor(azar() * grupo.length)]);
    });
    return elegidos;
}

function leerReto() {
    try {
        const r = JSON.parse(localStorage.getItem(CLAVE_RETO));
        const valido = r && /^\d{4}-\d{2}-\d{2}$/.test(r.fecha) && Number.isInteger(r.racha) && r.racha > 0 &&
            Array.isArray(r.puntos) && r.puntos.length === 5 &&
            r.puntos.every((p) => Number.isInteger(p) && p >= 0 && p <= 5000);
        return valido ? r : null;
    } catch (e) {
        return null;
    }
}

function guardarReto(fecha, puntos) {
    const anterior = leerReto();
    if (anterior && anterior.fecha === fecha) return anterior;
    const racha = anterior && anterior.fecha === fechaReto(-1) ? anterior.racha + 1 : 1;
    const reto = { fecha, puntos, racha };
    try {
        localStorage.setItem(CLAVE_RETO, JSON.stringify(reto));
    } catch (e) {
        // Sin almacenamiento no hay racha, pero el resultado se enseña igual
    }
    return reto;
}

function textoReto({ fecha, puntos }) {
    const total = puntos.reduce((a, b) => a + b, 0);
    const casilla = (p) => (p >= 4000 ? "🟩" : p >= 2000 ? "🟨" : p >= 500 ? "🟧" : "🟥");
    const [a, m, d] = fecha.split("-");
    return `GeoDesafío ${d}/${m}/${a}\n${total} / 25000\n${puntos.map(casilla).join("")}\n${URL_JUEGO}`;
}

async function compartirReto(reto, boton) {
    const texto = textoReto(reto);
    const tactil = window.matchMedia("(pointer: coarse)").matches;
    try {
        if (tactil && navigator.share) {
            await navigator.share({ text: texto });
            return;
        }
        await navigator.clipboard.writeText(texto);
        boton.textContent = t("daily.copied");
    } catch (e) {
        if (e.name !== "AbortError") prompt(t("daily.copyManually"), texto);
    }
}
