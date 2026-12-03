import { b as e, i as t, s as n, t as r, y as i } from "./core-Dz-d6cbC.js";
// modulos/19-forms/html/fc-formulario.ts
var a = (e) => [...e.querySelectorAll("option")].map((e) => ({
	valor: e.value,
	texto: (e.textContent ?? "").trim(),
	seleccionada: e.hasAttribute("selected")
}));
function o(o, s) {
	if (!o.isConnected || !o.parentNode) return null;
	let c = t[s], l = i(s, (e) => o.getAttribute(e));
	(s === "campo" || s === "opciones") && (l.opciones = a(o));
	let u = e(c.describir(c.normalizar(l)));
	return s === "formulario" && (u.querySelector(`[${n}]`).append(...o.childNodes), r(u)), o.replaceWith(u), u;
}
var s = (e) => class extends HTMLElement {
	connectedCallback() {
		o(this, e);
	}
}, c = s("formulario"), l = s("campo"), u = s("opciones"), d = s("interruptor");
function f() {
	let e = [
		["fc-campo", l],
		["fc-opciones", u],
		["fc-interruptor", d],
		["fc-formulario", c]
	];
	for (let [t, n] of e) customElements.get(t) || customElements.define(t, class extends n {});
}
// modulos/19-forms/html/index.ts
f();
export { l as FcCampo, c as FcFormulario, d as FcInterruptor, u as FcOpciones, r as conectarFormulario, o as expandir, f as registrarFcFormularios };
