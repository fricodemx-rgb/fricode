// nucleo/vnodo.ts
var e = /* @__PURE__ */ new Set([
	"svg",
	"path",
	"circle",
	"rect",
	"line",
	"polyline",
	"polygon",
	"g"
]);
function t(e, t = {}, ...n) {
	return {
		tag: e,
		attrs: t,
		hijos: n.filter((e) => e !== !1 && e != null)
	};
}
function n(e) {
	return e === !0 ? "" : e === !1 || e == null ? null : String(e);
}
function r(t) {
	if (typeof t == "string") return document.createTextNode(t);
	let i = e.has(t.tag) ? document.createElementNS("http://www.w3.org/2000/svg", t.tag) : document.createElement(t.tag);
	for (let [e, r] of Object.entries(t.attrs)) {
		let t = n(r);
		t !== null && i.setAttribute(e, t);
	}
	for (let e of t.hijos) i.appendChild(r(e));
	return i;
}
// modulos/02-glassmorphism/core/vidrio.ts
var i = "data-fc-ranura", a = [
	"div",
	"section",
	"nav",
	"header",
	"aside",
	"article",
	"form",
	"figure"
], o = ["claro", "oscuro"], s = [
	"tarjeta",
	"pildora",
	"control",
	"recta"
], c = [
	"ninguno",
	"compacto",
	"normal",
	"amplio"
], l = {
	id: {
		tipo: "string",
		atributo: "id",
		descripcion: "id del elemento."
	},
	clase: {
		tipo: "string",
		atributo: "clase",
		descripcion: "Clases extra del proyecto."
	},
	etiquetaAccesible: {
		tipo: "string",
		atributo: "etiqueta-accesible",
		descripcion: "aria-label."
	},
	tituladoPor: {
		tipo: "string",
		atributo: "titulado-por",
		descripcion: "aria-labelledby (id del titular)."
	},
	etiqueta: {
		tipo: "enum",
		valores: a,
		defecto: "div",
		atributo: "etiqueta",
		descripcion: "Elemento HTML."
	},
	tono: {
		tipo: "enum",
		valores: o,
		defecto: "claro",
		atributo: "tono",
		descripcion: "claro (texto oscuro) · oscuro (texto claro)."
	},
	forma: {
		tipo: "enum",
		valores: s,
		defecto: "tarjeta",
		atributo: "forma",
		descripcion: "Radio de las esquinas."
	},
	relleno: {
		tipo: "enum",
		valores: c,
		defecto: "normal",
		atributo: "relleno",
		descripcion: "Espacio interior."
	},
	grano: {
		tipo: "boolean",
		defecto: !1,
		atributo: "grano",
		descripcion: "Textura de grano SVG."
	},
	sombra: {
		tipo: "boolean",
		defecto: !1,
		atributo: "sombra",
		descripcion: "Sombra de elevación."
	}
}, u = (e, t) => console.warn(`[fc-vidrio] Valor inválido para "${e}": ${JSON.stringify(t)}. Se usa el valor por defecto.`), d = (e, t, n, r) => n == null || n === "" ? r : typeof n == "string" && t.includes(n) ? n : (u(e, n), r), f = (e) => typeof e == "string" && e.trim() ? e.trim() : void 0;
function p(e) {
	return {
		id: f(e.id),
		clase: f(e.clase),
		etiquetaAccesible: f(e.etiquetaAccesible),
		tituladoPor: f(e.tituladoPor),
		etiqueta: d("etiqueta", a, e.etiqueta, "div"),
		tono: d("tono", o, e.tono, "claro"),
		forma: d("forma", s, e.forma, "tarjeta"),
		relleno: d("relleno", c, e.relleno, "normal"),
		grano: !!e.grano,
		sombra: !!e.sombra
	};
}
function m(e) {
	let t = {};
	for (let [n, r] of Object.entries(l)) {
		let i = e(r.atributo);
		i !== null && (t[n] = r.tipo === "boolean" ? i !== "false" : i);
	}
	return t;
}
function h(e) {
	let n = [
		"fc-vidrio",
		`fc-vidrio--${e.tono}`,
		`fc-vidrio--${e.forma}`,
		`fc-vidrio--relleno-${e.relleno}`,
		e.grano && "fc-vidrio--grano",
		e.sombra && "fc-vidrio--sombra",
		e.clase
	].filter(Boolean).join(" ");
	return t(e.etiqueta, {
		id: e.id,
		class: n,
		"aria-label": e.etiquetaAccesible,
		"aria-labelledby": e.tituladoPor,
		[i]: !0
	});
}
export { c as a, p as c, n as d, i, m as l, s as n, o, l as r, h as s, a as t, r as u };
