import { c as e, d as t, s as n, t as r } from "./core-B-8lUzCd.js";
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
function d(e, n, r) {
	if (typeof e == "string") return e;
	let a = r === void 0 ? {} : { key: r };
	for (let [n, r] of Object.entries(e.attrs)) {
		let e = t(r);
		if (e === null) continue;
		let i = u(n);
		a[i] = l.has(i) ? !0 : e;
	}
	n && Object.assign(a, n);
	let o = e.hijos.map((e, t) => d(e, void 0, t));
	return i(e.tag, a, ...o);
}
// modulos/14-premium-buttons/react/Boton.tsx
function f({ onClick: t, ref: i, ...c }) {
	let l = e(c), u = s(null), f = a((e) => {
		u.current = e, typeof i == "function" ? i(e) : i && (i.current = e);
	}, [i]), p = l.magnetico > 0 && !l.deshabilitado;
	o(() => {
		if (p && u.current) return r(u.current);
	}, [p]);
	let m = l.deshabilitado ? (e) => {
		e.preventDefault(), e.stopPropagation();
	} : t;
	return d(n(l), {
		ref: f,
		onClick: m
	});
}
export { f as Boton };
