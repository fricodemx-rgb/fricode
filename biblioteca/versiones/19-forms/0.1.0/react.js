import { _ as e, d as t, f as n, g as r, h as i, m as a, p as o, t as s, v as c, x as l } from "./core-Dz-d6cbC.js";
import { createElement as u, useCallback as d, useEffect as f, useRef as p } from "react";
// nucleo/react.ts
var m = {
	class: "className",
	for: "htmlFor",
	tabindex: "tabIndex",
	readonly: "readOnly",
	maxlength: "maxLength",
	viewbox: "viewBox"
}, h = /* @__PURE__ */ new Set([
	"disabled",
	"hidden",
	"required",
	"checked",
	"readOnly",
	"multiple",
	"open"
]), g = (e) => m[e] ? m[e] : e.startsWith("aria-") || e.startsWith("data-") ? e : e.replace(/-([a-z])/g, (e, t) => t.toUpperCase());
function _(e, t, n, r, i) {
	if (typeof e == "string") return e;
	let a = n === void 0 ? {} : { key: n };
	for (let [t, n] of Object.entries(e.attrs)) {
		let e = l(n);
		if (e === null) continue;
		let r = g(t);
		a[r] = h.has(r) ? !0 : e;
	}
	let o = i?.(e, a) === !0;
	t && Object.assign(a, t);
	let s = o ? [] : e.hijos.map((e, t) => _(e, void 0, t, r, i));
	return r !== void 0 && l(e.attrs["data-fc-ranura"]) !== null && s.push(r), u(e.tag, a, ...s);
}
// modulos/19-forms/react/noControlado.ts
var v = {
	minlength: "minLength",
	autocomplete: "autoComplete",
	inputmode: "inputMode",
	novalidate: "noValidate"
}, y = (e, t) => {
	if (Object.keys(t).some((e) => e in v)) {
		let e = Object.entries(t).map(([e, t]) => [v[e] ?? e, e === "novalidate" || t]);
		for (let e of Object.keys(t)) delete t[e];
		for (let [n, r] of e) t[n] = r;
	}
	if (e.tag === "input" || e.tag === "textarea") {
		if ("value" in t && (t.defaultValue = t.value, delete t.value), "checked" in t && (t.defaultChecked = !0, delete t.checked), e.tag === "textarea") return t.defaultValue = e.hijos.filter((e) => typeof e == "string").join(""), !0;
	} else if (e.tag === "option") delete t.selected;
	else if (e.tag === "select") {
		let n = e.hijos.find((e) => typeof e != "string" && e.tag === "option" && l(e.attrs.selected) !== null);
		n && (t.defaultValue = String(n.attrs.value ?? ""));
	}
};
// modulos/19-forms/react/Formularios.tsx
function b({ children: e, ref: t, onSubmit: i, ...a }) {
	let o = p(null);
	f(() => o.current ? s(o.current) : void 0, []);
	let c = d((e) => {
		o.current = e, typeof t == "function" ? t(e) : t && (t.current = e);
	}, [t]);
	return _(n(r(a)), {
		ref: c,
		onSubmit: i
	}, void 0, e, y);
}
var x = (e) => e ? { ref: e } : void 0;
function S({ ref: e, ...n }) {
	return _(t(i(n)), x(e), void 0, void 0, y);
}
function C({ ref: e, ...t }) {
	return _(a(c(t)), x(e), void 0, void 0, y);
}
function w({ ref: t, ...n }) {
	return _(o(e(n)), x(t), void 0, void 0, y);
}
export { S as Campo, b as Formulario, w as Interruptor, C as Opciones };
