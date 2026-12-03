import { c as e, l as t, s as n, t as r, u as i } from "./core-B-8lUzCd.js";
// modulos/14-premium-buttons/html/fc-boton.ts
var a = [
	"variante",
	"icono",
	"href",
	"deshabilitado",
	"magnetico",
	"tipo",
	"etiqueta",
	"etiqueta-accesible"
], o = class extends HTMLElement {
	static observedAttributes = [...a];
	#e = null;
	#t = null;
	get control() {
		return this.querySelector(":scope > .fc-boton");
	}
	connectedCallback() {
		this.#e ??= (this.textContent ?? "").trim(), this.#n();
	}
	disconnectedCallback() {
		this.#t?.(), this.#t = null;
	}
	attributeChangedCallback() {
		this.isConnected && this.#e !== null && this.#n();
	}
	#n() {
		this.#t?.(), this.#t = null;
		let a = e(t((e) => this.getAttribute(e), this.#e ?? "")), o = i(n(a));
		a.deshabilitado && o.addEventListener("click", s), this.replaceChildren(o), a.magnetico > 0 && !a.deshabilitado && (this.#t = r(o));
	}
};
function s(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function c(e = "fc-boton") {
	customElements.get(e) || customElements.define(e, class extends o {});
}
// modulos/14-premium-buttons/html/index.ts
c();
export { o as FcBoton, c as registrarFcBoton };
