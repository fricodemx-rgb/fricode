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
// modulos/16-background-effects/core/fondo.ts
var i = [
	"aurora",
	"halo",
	"rejilla",
	"puntos",
	"haz",
	"grano"
], a = [
	"sutil",
	"media",
	"alta"
], o = [
	"radial",
	"superior",
	"ninguna"
], s = {
	capas: {
		tipo: "lista",
		valores: i,
		defecto: "aurora grano",
		atributo: "capas",
		descripcion: "Capas separadas por espacios; se apilan en orden fijo."
	},
	intensidad: {
		tipo: "enum",
		valores: a,
		defecto: "media",
		atributo: "intensidad",
		descripcion: "Cuánto se notan las capas."
	},
	mascara: {
		tipo: "enum",
		valores: o,
		defecto: "radial",
		atributo: "mascara",
		descripcion: "Desvanecido de rejilla y puntos hacia los bordes."
	},
	animado: {
		tipo: "boolean",
		defecto: !0,
		atributo: "animado",
		descripcion: "Movimiento ambiental; \"false\" lo apaga. Se detiene con movimiento reducido y fuera de pantalla."
	}
}, c = ["aurora", "grano"], l = (e, t) => typeof t == "string" && e.includes(t);
function u(e) {
	let t = (e, t) => console.warn(`[fc-fondo] Valor inválido para "${e}": ${JSON.stringify(t)}. Se ignora.`), n = c;
	if (e.capas !== void 0) {
		let r = typeof e.capas == "string" ? e.capas.split(/[\s,]+/).filter(Boolean) : e.capas, a = /* @__PURE__ */ new Set();
		for (let e of r) l(i, e) ? a.add(e) : t("capas", e);
		n = i.filter((e) => a.has(e));
	}
	let r = "media";
	e.intensidad !== void 0 && (l(a, e.intensidad) ? r = e.intensidad : t("intensidad", e.intensidad));
	let s = "radial";
	return e.mascara !== void 0 && (l(o, e.mascara) ? s = e.mascara : t("mascara", e.mascara)), {
		capas: n,
		intensidad: r,
		mascara: s,
		animado: e.animado === void 0 || !!e.animado
	};
}
function d(e) {
	let t = e("animado");
	return {
		capas: e("capas") ?? void 0,
		intensidad: e("intensidad") ?? void 0,
		mascara: e("mascara") ?? void 0,
		animado: t === null ? void 0 : t !== "false"
	};
}
function f(e) {
	return t("div", {
		class: `fc-fondo fc-fondo--${e.intensidad} fc-fondo--mascara-${e.mascara}`,
		"aria-hidden": "true",
		"data-animado": e.animado ? "true" : "false"
	}, ...e.capas.map((e) => {
		let n = `fc-fondo__capa fc-fondo__capa--${e}`;
		return e === "aurora" ? t("span", { class: n }, t("span", { class: "fc-fondo__mancha" }), t("span", { class: "fc-fondo__mancha" })) : e === "halo" ? t("span", { class: n }, t("span", { class: "fc-fondo__linea" })) : t("span", { class: n });
	}));
}
// modulos/16-background-effects/core/visibilidad.ts
var p = null, m = /* @__PURE__ */ new Set();
function h() {
	return typeof IntersectionObserver > "u" ? null : (p ??= new IntersectionObserver((e) => {
		for (let t of e) t.target.dataset.visible = t.isIntersecting ? "true" : "false";
	}, { rootMargin: "120px 0px" }), p);
}
function g(e) {
	let t = h();
	return t ? (t.observe(e), m.add(e), () => {
		t.unobserve(e), m.delete(e), m.size || (t.disconnect(), p = null);
	}) : () => {};
}
export { s as a, d as c, o as i, r as l, i as n, f as o, a as r, u as s, g as t, n as u };
