import { c as e, i as t, l as n, s as r, u as i } from "./core-CzeudOFX.js";
// modulos/02-glassmorphism/html/fc-vidrio.ts
function a(a) {
	if (!a.isConnected || !a.parentNode) return null;
	let o = i(r(e(n((e) => a.getAttribute(e)))));
	return (o.hasAttribute("data-fc-ranura") ? o : o.querySelector(`[${t}]`)).append(...a.childNodes), a.replaceWith(o), o;
}
var o = class extends HTMLElement {
	connectedCallback() {
		a(this);
	}
};
function s() {
	customElements.get("fc-vidrio") || customElements.define("fc-vidrio", class extends o {});
}
// modulos/02-glassmorphism/html/index.ts
s();
export { o as FcVidrio, a as expandir, s as registrarFcVidrio };
