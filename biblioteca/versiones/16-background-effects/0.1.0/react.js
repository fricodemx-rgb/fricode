import { o as e, s as t, t as n, u as r } from "./core-DuUtiHnx.js";
import { createElement as i, useCallback as a, useEffect as o, useRef as s } from "react";
// nucleo/react.ts
var c = {
	class: "className",
	for: "htmlFor",
	tabindex: "tabIndex",
	readonly: "readOnly",
	maxlength: "maxLength",
	viewbox: "viewBox"
}, l = /* @__PURE__ */ new Set([
	"disabled",
	"hidden",
	"required",
	"checked",
	"readOnly",
	"multiple",
	"open"
]), u = (e) => c[e] ? c[e] : e.startsWith("aria-") || e.startsWith("data-") ? e : e.replace(/-([a-z])/g, (e, t) => t.toUpperCase());
function d(e, t, n) {
	if (typeof e == "string") return e;
	let a = n === void 0 ? {} : { key: n };
	for (let [t, n] of Object.entries(e.attrs)) {
		let e = r(n);
		if (e === null) continue;
		let i = u(t);
		a[i] = l.has(i) ? !0 : e;
	}
	t && Object.assign(a, t);
	let o = e.hijos.map((e, t) => d(e, void 0, t));
	return i(e.tag, a, ...o);
}
// modulos/16-background-effects/react/Fondo.tsx
function f({ ref: r, ...i }) {
	let c = t(i), l = s(null), u = a((e) => {
		l.current = e, typeof r == "function" ? r(e) : r && (r.current = e);
	}, [r]);
	return o(() => {
		if (l.current) return n(l.current);
	}, []), d(e(c), { ref: u });
}
export { f as Fondo };
