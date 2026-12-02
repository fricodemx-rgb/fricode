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
// modulos/14-premium-buttons/core/boton.ts
var i = [
	"solido",
	"fantasma",
	"enlace",
	"orbita"
], a = [
	"ninguno",
	"flecha",
	"abajo",
	"reproducir"
], o = [
	"button",
	"submit",
	"reset"
], s = {
	etiqueta: {
		tipo: "string",
		requerido: !0,
		atributo: "(contenido de texto) o etiqueta",
		descripcion: "Texto visible."
	},
	variante: {
		tipo: "enum",
		valores: i,
		defecto: "solido",
		atributo: "variante",
		descripcion: "Estilo visual del botón."
	},
	icono: {
		tipo: "enum",
		valores: a,
		defecto: "según variante",
		atributo: "icono",
		descripcion: "Icono al final (o dentro del círculo en órbita)."
	},
	href: {
		tipo: "string",
		atributo: "href",
		descripcion: "Convierte el botón en enlace <a>."
	},
	deshabilitado: {
		tipo: "boolean",
		defecto: !1,
		atributo: "deshabilitado",
		descripcion: "Estado deshabilitado (disabled o aria-disabled)."
	},
	magnetico: {
		tipo: "number",
		min: 0,
		max: 1,
		defecto: 0,
		atributo: "magnetico",
		descripcion: "Fuerza del efecto magnético; 0 lo apaga."
	},
	tipo: {
		tipo: "enum",
		valores: o,
		defecto: "button",
		atributo: "tipo",
		descripcion: "type del <button> (sin efecto con href)."
	},
	etiquetaAccesible: {
		tipo: "string",
		atributo: "etiqueta-accesible",
		descripcion: "aria-label alternativo."
	}
}, c = (e, t) => typeof t == "string" && e.includes(t);
function l(e) {
	let t = (e, t) => console.warn(`[fc-boton] Valor inválido para "${e}": ${JSON.stringify(t)}. Se usa el valor por defecto.`), n = "solido";
	e.variante !== void 0 && (c(i, e.variante) ? n = e.variante : t("variante", e.variante));
	let r = n === "enlace" || n === "orbita" ? "flecha" : "ninguno";
	e.icono !== void 0 && (c(a, e.icono) ? r = e.icono : t("icono", e.icono));
	let s = "button";
	e.tipo !== void 0 && (c(o, e.tipo) ? s = e.tipo : t("tipo", e.tipo));
	let l = 0;
	if (e.magnetico !== void 0) {
		let n = Number(e.magnetico);
		Number.isFinite(n) ? l = Math.min(1, Math.max(0, n)) : t("magnetico", e.magnetico);
	}
	let u = (e.etiqueta ?? "").trim();
	return !u && !e.etiquetaAccesible && console.warn("[fc-boton] Botón sin etiqueta ni etiquetaAccesible: no tendrá nombre accesible."), {
		etiqueta: u,
		variante: n,
		icono: r,
		href: e.href || void 0,
		deshabilitado: !!e.deshabilitado,
		magnetico: l,
		tipo: s,
		etiquetaAccesible: e.etiquetaAccesible || void 0
	};
}
function u(e, t) {
	let n = (t) => e(t) ?? void 0, r = e("deshabilitado");
	return {
		etiqueta: n("etiqueta") ?? t,
		variante: n("variante"),
		icono: n("icono"),
		href: n("href"),
		deshabilitado: r !== null && r !== "false",
		magnetico: e("magnetico") === null ? void 0 : e("magnetico") === "" ? .3 : Number(e("magnetico")),
		tipo: n("tipo"),
		etiquetaAccesible: n("etiqueta-accesible")
	};
}
var d = {
	flecha: t("path", { d: "M5 12h14M13 6l6 6-6 6" }),
	abajo: t("path", { d: "M12 4v14M6 12l6 6 6-6" }),
	reproducir: t("path", {
		d: "M9 7l8 5-8 5z",
		fill: "currentColor",
		stroke: "none"
	})
};
function f(e) {
	return e === "ninguno" ? null : t("svg", {
		class: "fc-boton__icono",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": 1.5,
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"aria-hidden": "true",
		focusable: "false"
	}, d[e]);
}
function p(e) {
	let n = !!e.href, r = t("span", { class: "fc-boton__label" }, t("span", e.variante === "solido" || e.variante === "fantasma" ? { "data-text": e.etiqueta } : {}, e.etiqueta)), i = {
		class: `fc-boton fc-boton--${e.variante}`,
		...n ? {
			href: e.deshabilitado ? void 0 : e.href,
			"aria-disabled": e.deshabilitado ? "true" : void 0,
			role: e.deshabilitado ? "link" : void 0
		} : {
			type: e.tipo,
			disabled: e.deshabilitado
		},
		"aria-label": e.etiquetaAccesible,
		"data-magnetico": e.magnetico > 0 && !e.deshabilitado ? e.magnetico : void 0
	};
	return e.variante === "orbita" ? t(n ? "a" : "button", i, t("span", { class: "fc-boton__circulo" }, f(e.icono), t("span", {
		class: "fc-boton__revelado",
		"aria-hidden": "true"
	}, f(e.icono))), r) : t(n ? "a" : "button", i, r, f(e.icono));
}
// modulos/14-premium-buttons/core/magnetico.ts
var m = {
	selectorEtiqueta: ".fc-boton__label",
	paralajeEtiqueta: .5,
	radio: 40,
	suavizado: .15
}, h = /* @__PURE__ */ new Set(), g = -1e5, _ = -1e5, v = 0, y = !1, b = null, x = null, S = () => !(!b?.matches || x?.matches), C = (e) => e.matches(":disabled, [aria-disabled=\"true\"]");
function w(e) {
	let t = e.x === 0 && e.y === 0;
	if (e.el.style.translate = t ? "" : `${e.x.toFixed(2)}px ${e.y.toFixed(2)}px`, e.etiqueta) {
		let n = e.o.paralajeEtiqueta;
		e.etiqueta.style.translate = t ? "" : `${(e.x * n).toFixed(2)}px ${(e.y * n).toFixed(2)}px`;
	}
}
function T() {
	v = 0;
	let e = S();
	for (let t of h) {
		let n = t.el.getBoundingClientRect(), r = n.left - t.x + n.width / 2, i = n.top - t.y + n.height / 2, a = g - r, o = _ - i, s = Math.abs(a) < n.width / 2 + t.o.radio && Math.abs(o) < n.height / 2 + t.o.radio, c = Number(t.el.dataset.magnetico) || 0, l = e && s && c > 0 && !C(t.el);
		t.objetivoX = l ? a * c : 0, t.objetivoY = l ? o * c : 0;
	}
	let t = !1;
	for (let e of h) e.x += (e.objetivoX - e.x) * e.o.suavizado, e.y += (e.objetivoY - e.y) * e.o.suavizado, Math.abs(e.objetivoX - e.x) < .05 && Math.abs(e.objetivoY - e.y) < .05 ? (e.x = e.objetivoX, e.y = e.objetivoY) : t = !0, w(e);
	t && E();
}
function E() {
	v ||= requestAnimationFrame(T);
}
function D(e) {
	e.pointerType === "mouse" && S() && (g = e.clientX, _ = e.clientY, E());
}
function O() {
	g = _ = -1e5, E();
}
function k() {
	if (!S()) for (let e of h) e.x = e.y = e.objetivoX = e.objetivoY = 0, w(e);
}
function A() {
	y ||= (b = window.matchMedia("(hover: hover) and (pointer: fine)"), x = window.matchMedia("(prefers-reduced-motion: reduce)"), window.addEventListener("pointermove", D, { passive: !0 }), document.documentElement.addEventListener("pointerleave", O), b.addEventListener("change", k), x.addEventListener("change", k), !0);
}
function j() {
	y && !h.size && (window.removeEventListener("pointermove", D), document.documentElement.removeEventListener("pointerleave", O), b?.removeEventListener("change", k), x?.removeEventListener("change", k), v && cancelAnimationFrame(v), v = 0, y = !1);
}
function M(e, t = {}) {
	let n = {
		el: e,
		etiqueta: null,
		o: {
			...m,
			...t
		},
		x: 0,
		y: 0,
		objetivoX: 0,
		objetivoY: 0
	};
	return n.etiqueta = e.querySelector(n.o.selectorEtiqueta), h.add(n), A(), () => {
		h.delete(n), n.x = n.y = 0, w(n), j();
	};
}
function N(e = document, t = {}) {
	let n = Array.from(e.querySelectorAll("[data-magnetico]")).map((e) => M(e, t));
	return () => n.forEach((e) => e());
}
export { o as a, l as c, n as d, s as i, u as l, N as n, i as o, a as r, p as s, M as t, r as u };
