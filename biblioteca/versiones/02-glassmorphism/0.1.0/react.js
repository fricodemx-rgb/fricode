import { c as e, d as t, s as n } from "./core-CzeudOFX.js";
import { createElement as r } from "react";
// nucleo/react.ts
var i = {
	class: "className",
	for: "htmlFor",
	tabindex: "tabIndex",
	readonly: "readOnly",
	maxlength: "maxLength",
	viewbox: "viewBox"
}, a = /* @__PURE__ */ new Set([
	"disabled",
	"hidden",
	"required",
	"checked",
	"readOnly",
	"multiple",
	"open"
]), o = (e) => i[e] ? i[e] : e.startsWith("aria-") || e.startsWith("data-") ? e : e.replace(/-([a-z])/g, (e, t) => t.toUpperCase());
function s(e, n, i, c, l) {
	if (typeof e == "string") return e;
	let u = i === void 0 ? {} : { key: i };
	for (let [n, r] of Object.entries(e.attrs)) {
		let e = t(r);
		if (e === null) continue;
		let i = o(n);
		u[i] = a.has(i) ? !0 : e;
	}
	let d = l?.(e, u) === !0;
	n && Object.assign(u, n);
	let f = d ? [] : e.hijos.map((e, t) => s(e, void 0, t, c, l));
	return c !== void 0 && t(e.attrs["data-fc-ranura"]) !== null && f.push(c), r(e.tag, u, ...f);
}
// modulos/02-glassmorphism/react/Vidrio.tsx
function c({ children: t, ref: r, ...i }) {
	return s(n(e(i)), r ? { ref: r } : void 0, void 0, t);
}
export { c as Vidrio };
