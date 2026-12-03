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
// modulos/15-responsive-layouts/core/layout.ts
var i = "data-fc-ranura", a = [
	"section",
	"div",
	"header",
	"footer",
	"article",
	"aside"
], o = [
	"normal",
	"estrecho",
	"amplio"
], s = ["auto", "pantalla"], c = [
	"div",
	"ul",
	"ol"
], l = [
	"1:1",
	"5:7",
	"7:5",
	"4:8",
	"8:4"
], u = [
	"centro",
	"inicio",
	"estirar"
], d = [
	"s",
	"m",
	"l",
	"xl"
], f = [
	"baja",
	"media",
	"alta"
], p = [
	"normal",
	"ancho",
	"alto",
	"grande"
], m = {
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
	}
}, h = {
	seccion: {
		...m,
		etiqueta: {
			tipo: "enum",
			valores: a,
			defecto: "section",
			atributo: "etiqueta",
			descripcion: "Elemento HTML."
		},
		ancho: {
			tipo: "enum",
			valores: o,
			defecto: "normal",
			atributo: "ancho",
			descripcion: "Ancho del contenido."
		},
		alto: {
			tipo: "enum",
			valores: s,
			defecto: "auto",
			atributo: "alto",
			descripcion: "\"pantalla\": al menos 100svh."
		}
	},
	rejilla: {
		...m,
		etiqueta: {
			tipo: "enum",
			valores: c,
			defecto: "div",
			atributo: "etiqueta",
			descripcion: "Elemento HTML (ul/ol exigen hijos li)."
		},
		columnas: {
			tipo: "number",
			min: 1,
			max: 6,
			defecto: 3,
			atributo: "columnas",
			descripcion: "Máximo de columnas."
		},
		minimo: {
			tipo: "enum",
			valores: d,
			defecto: "m",
			atributo: "minimo",
			descripcion: "Ancho mínimo de columna: s 13rem · m 16rem · l 20rem · xl 24rem."
		},
		separadores: {
			tipo: "boolean",
			defecto: !1,
			atributo: "separadores",
			descripcion: "Líneas finas entre celdas."
		}
	},
	bento: {
		...m,
		etiqueta: {
			tipo: "enum",
			valores: c,
			defecto: "div",
			atributo: "etiqueta",
			descripcion: "Elemento HTML (ul/ol exigen hijos li)."
		},
		fila: {
			tipo: "enum",
			valores: f,
			defecto: "media",
			atributo: "fila",
			descripcion: "Alto mínimo de fila: baja 9rem · media 11rem · alta 14rem."
		}
	},
	dividido: {
		...m,
		proporcion: {
			tipo: "enum",
			valores: l,
			defecto: "1:1",
			atributo: "proporcion",
			descripcion: "Proporción de las dos columnas."
		},
		invertir: {
			tipo: "boolean",
			defecto: !1,
			atributo: "invertir",
			descripcion: "Segundo hijo a la izquierda (solo visual)."
		},
		alinear: {
			tipo: "enum",
			valores: u,
			defecto: "centro",
			atributo: "alinear",
			descripcion: "Alineación vertical."
		}
	}
}, g = (e, t, n) => console.warn(`[fc-${e}] Valor inválido para "${t}": ${JSON.stringify(n)}. Se usa el valor por defecto.`), _ = (e, t, n, r, i) => r == null || r === "" ? i : typeof r == "string" && n.includes(r) ? r : (g(e, t, r), i), v = (e, t, n, r, i, a) => {
	if (n == null || n === "") return a;
	let o = Number(n);
	return Number.isFinite(o) && o >= r && o <= i ? o : (g(e, t, n), a);
}, y = (e) => typeof e == "string" && e.trim() ? e.trim() : void 0, b = (e) => ({
	id: y(e.id),
	clase: y(e.clase),
	etiquetaAccesible: y(e.etiquetaAccesible),
	tituladoPor: y(e.tituladoPor)
});
function x(e) {
	return {
		...b(e),
		etiqueta: _("seccion", "etiqueta", a, e.etiqueta, "section"),
		ancho: _("seccion", "ancho", o, e.ancho, "normal"),
		alto: _("seccion", "alto", s, e.alto, "auto")
	};
}
function S(e) {
	return {
		...b(e),
		etiqueta: _("rejilla", "etiqueta", c, e.etiqueta, "div"),
		columnas: Math.round(v("rejilla", "columnas", e.columnas, 1, 6, 3)),
		minimo: _("rejilla", "minimo", d, e.minimo, "m"),
		separadores: !!e.separadores
	};
}
function C(e) {
	return {
		...b(e),
		etiqueta: _("bento", "etiqueta", c, e.etiqueta, "div"),
		fila: _("bento", "fila", f, e.fila, "media")
	};
}
function w(e) {
	return {
		...b(e),
		proporcion: _("dividido", "proporcion", l, e.proporcion, "1:1"),
		invertir: !!e.invertir,
		alinear: _("dividido", "alinear", u, e.alinear, "centro")
	};
}
function T(e, t) {
	let n = {};
	for (let [r, i] of Object.entries(h[e])) {
		let e = t(i.atributo);
		e !== null && (n[r] = i.tipo === "boolean" ? e !== "false" : e);
	}
	return n;
}
var E = (e, t, n = {}) => ({
	id: t.id,
	class: t.clase ? `${e} ${t.clase}` : e,
	"aria-label": t.etiquetaAccesible,
	"aria-labelledby": t.tituladoPor,
	...n
});
function D(e) {
	return t(e.etiqueta, E(`fc-seccion fc-seccion--${e.ancho}${e.alto === "pantalla" ? " fc-seccion--pantalla" : ""}`, e, { [i]: !0 }));
}
function O(e) {
	return t(e.etiqueta, E(`fc-rejilla fc-rejilla--${e.columnas} fc-rejilla--min-${e.minimo}${e.separadores ? " fc-rejilla--separadores" : ""}`, e, { [i]: !0 }));
}
function k(e) {
	return t("div", E(`fc-bento fc-bento--fila-${e.fila}`, e), t(e.etiqueta, {
		class: "fc-bento__rejilla",
		[i]: !0
	}));
}
function A(e) {
	return t("div", E(`fc-dividido fc-dividido--${e.proporcion.replace(":", "-")} fc-dividido--${e.alinear}${e.invertir ? " fc-dividido--invertido" : ""}`, e), t("div", {
		class: "fc-dividido__rejilla",
		[i]: !0
	}));
}
var j = {
	seccion: {
		normalizar: x,
		describir: D
	},
	rejilla: {
		normalizar: S,
		describir: O
	},
	bento: {
		normalizar: C,
		describir: k
	},
	dividido: {
		normalizar: w,
		describir: A
	}
};
export { n as C, r as S, C as _, c as a, x as b, d as c, i as d, p as f, D as g, O as h, j as i, h as l, A as m, s as n, a as o, k as p, o as r, f as s, u as t, l as u, w as v, T as x, S as y };
