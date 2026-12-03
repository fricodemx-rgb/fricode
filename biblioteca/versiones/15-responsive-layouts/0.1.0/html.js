import { S as e, d as t, i as n, x as r } from "./core-BTuuNLV-.js";
// modulos/15-responsive-layouts/html/fc-layout.ts
function i(i, a) {
	if (!i.isConnected || !i.parentNode) return null;
	let o = n[a], s = o.normalizar(r(a, (e) => i.getAttribute(e))), c = e(o.describir(s));
	return (c.hasAttribute("data-fc-ranura") ? c : c.querySelector(`[${t}]`)).append(...i.childNodes), i.replaceWith(c), c;
}
var a = (e) => class extends HTMLElement {
	connectedCallback() {
		i(this, e);
	}
}, o = a("seccion"), s = a("rejilla"), c = a("bento"), l = a("dividido");
function u() {
	let e = [
		["fc-seccion", o],
		["fc-rejilla", s],
		["fc-bento", c],
		["fc-dividido", l]
	];
	for (let [t, n] of e) customElements.get(t) || customElements.define(t, class extends n {});
}
// modulos/15-responsive-layouts/html/index.ts
u();
export { c as FcBento, l as FcDividido, s as FcRejilla, o as FcSeccion, i as expandir, u as registrarFcLayouts };
