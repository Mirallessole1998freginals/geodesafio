// Comprueba los datos del juego. Uso: node tests/validar-datos.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const DATA = path.join(__dirname, "..", "data");
const ctx = vm.createContext({});
for (const f of fs.readdirSync(DATA).filter((f) => f.endsWith(".js"))) {
    vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8").replace(/^const /gm, "var "), ctx);
}
const repetidos = (lista, clave) => {
    const vistos = new Set();
    return Array.from(lista, clave).filter((k) => vistos.has(k) || !vistos.add(k));
};
const enEspana = (lat, lng) => lat > 27.5 && lat < 43.9 && lng > -18.3 && lng < 4.4;

const M = ctx.MUNICIPIOS_DATA;
assert.strictEqual(M.length, 8132, "deben ser 8.132 municipios");
assert.deepStrictEqual(repetidos(M, (m) => m.cod), [], "códigos INE repetidos");
assert.deepStrictEqual(repetidos(M, (m) => `${m.nombre}|${m.prov}`), [], "municipios repetidos");
assert.deepStrictEqual(repetidos(M, (m) => `${m.lat},${m.lng}`), [], "municipios en el mismo punto");
assert.ok(M.every((m) => enEspana(m.lat, m.lng) && m.hab > 0 && m.prov && m.com), "municipio con datos inválidos");

const A = ctx.AIRPORTS_DATA;
assert.deepStrictEqual(repetidos(A, (a) => a.icao), [], "aeropuertos repetidos");
assert.ok(A.every((a) => enEspana(a.lat, a.lng)), "aeropuerto fuera de España");
assert.ok(ctx.HOSPITALES.every((h) => enEspana(h.lat, h.lon)), "hospital fuera de España");

const P = ctx.PAISES_DATA;
const porIso = new Map(P.map((p) => [p.iso2, p]));
for (const p of P) {
    assert.ok(p.capital && !/^(La|El|San|Saint|Santo|Port|Porto|Puerto|Nueva|Ciudad)$/.test(p.capital), `capital de ${p.nombre}`);
    assert.ok(p.vecinos.every((v) => v !== p.iso2 && porIso.get(v).vecinos.includes(p.iso2)), `vecinos de ${p.nombre}`);
    assert.ok(fs.existsSync(path.join(DATA, "..", "assets", "flags", `${p.iso2}.png`)), `bandera de ${p.nombre}`);
}

const bancos = { aleatorio: ctx.TRIVIA_ALEATORIO_50, ...ctx.TRIVIA_MODES };
for (const [nombre, preguntas] of Object.entries(bancos)) {
    assert.ok(preguntas.length >= 10, `${nombre}: menos de 10 preguntas`);
    assert.deepStrictEqual(repetidos(preguntas, (q) => q.question), [], `${nombre}: preguntas repetidas`);
    for (const q of preguntas) {
        assert.ok(q.correctIndex in q.options && new Set(q.options).size === q.options.length, q.question);
    }
}
console.log(`OK: ${M.length} municipios, ${A.length} aeropuertos, ${ctx.HOSPITALES.length} hospitales, ${P.length} países`);
