import { C as e, _ as t, b as n, g as r, h as i, m as a, p as o, v as s, y as c } from "./core-BTuuNLV-.js";
import { createElement as l } from "react";
// nucleo/react.ts
var u = {
	class: "className",
	for: "htmlFor",
	tabindex: "tabIndex",
	readonly: "readOnly",
	maxlength: "maxLength",
	viewbox: "viewBox"
}, d = /* @__PURE__ */ new Set([
	"disabled",
	"hidden",
	"required",
	"checked",
	"readOnly",
	"multiple",
	"open"
]), f = (e) => u[e] ? u[e] : e.startsWith("aria-") || e.startsWith("data-") ? e : e.replace(/-([a-z])/g, (e, t) => t.toUpperCase());
function p(t, n, r, i) {
	if (typeof t == "string") return t;
	let a = r === void 0 ? {} : { key: r };
	for (let [n, r] of Object.entries(t.attrs)) {
		let t = e(r);
		if (t === null) continue;
		let i = f(n);
		a[i] = d.has(i) ? !0 : t;
	}
	n && Object.assign(a, n);
	let o = t.hijos.map((e, t) => p(e, void 0, t, i));
	return i !== void 0 && e(t.attrs["data-fc-ranura"]) !== null && o.push(i), l(t.tag, a, ...o);
}
// modulos/15-responsive-layouts/react/Layouts.tsx
var m = (e) => e ? { ref: e } : void 0;
function h({ children: e, ref: t, ...i }) {
	return p(r(n(i)), m(t), void 0, e);
}
function g({ children: e, ref: t, ...n }) {
	return p(i(c(n)), m(t), void 0, e);
}
function _({ children: e, ref: n, ...r }) {
	return p(o(t(r)), m(n), void 0, e);
}
function v({ children: e, ref: t, ...n }) {
	return p(a(s(n)), m(t), void 0, e);
}
export { _ as Bento, v as Dividido, g as Rejilla, h as Seccion };
