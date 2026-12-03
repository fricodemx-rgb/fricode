import { c as e, l as t, o as n, s as r, t as i } from "./core-DuUtiHnx.js";
// modulos/16-background-effects/html/fc-fondo.ts
var a = [
	"capas",
	"intensidad",
	"mascara",
	"animado"
], o = class extends HTMLElement {
	static observedAttributes = [...a];
	#e = null;
	get fondo() {
		return this.querySelector(":scope > .fc-fondo");
	}
	connectedCallback() {
		this.#t();
	}
	disconnectedCallback() {
		this.#e?.(), this.#e = null;
	}
	attributeChangedCallback() {
		this.isConnected && this.#t();
	}
	#t() {
		this.#e?.();
		let a = t(n(r(e((e) => this.getAttribute(e)))));
		this.replaceChildren(a), this.#e = i(a);
	}
};
function s(e = "fc-fondo") {
	customElements.get(e) || customElements.define(e, class extends o {});
}
// modulos/16-background-effects/html/index.ts
s();
export { o as FcFondo, s as registrarFcFondo };
