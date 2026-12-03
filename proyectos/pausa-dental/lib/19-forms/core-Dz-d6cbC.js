// nucleo/vnodo.ts
var e = /* @__PURE__ */ new Set([
	"svg",
	"path",
	"circle",
	"rect",
	"line",
	"polyline",
	"polygon",
	"g"
]);
function t(e, t = {}, ...n) {
	return {
		tag: e,
		attrs: t,
		hijos: n.filter((e) => e !== !1 && e != null)
	};
}
function n(e) {
	return e === !0 ? "" : e === !1 || e == null ? null : String(e);
}
function r(t) {
	if (typeof t == "string") return document.createTextNode(t);
	let i = e.has(t.tag) ? document.createElementNS("http://www.w3.org/2000/svg", t.tag) : document.createElement(t.tag);
	for (let [e, r] of Object.entries(t.attrs)) {
		let t = n(r);
		t !== null && i.setAttribute(e, t);
	}
	for (let e of t.hijos) i.appendChild(r(e));
	return i;
}
// modulos/19-forms/core/formulario.ts
var i = "data-fc-ranura", a = [
	"texto",
	"correo",
	"telefono",
	"numero",
	"fecha",
	"url",
	"contrasena",
	"area",
	"lista"
], o = [
	"contorno",
	"subrayado",
	"flotante"
], s = ["unica", "multiple"], c = ["get", "post"], l = {
	texto: "text",
	correo: "email",
	telefono: "tel",
	numero: "number",
	fecha: "date",
	url: "url",
	contrasena: "password"
}, u = {
	correo: "email",
	telefono: "tel",
	url: "url"
}, d = {
	nombre: {
		tipo: "string",
		requerido: !0,
		atributo: "nombre",
		descripcion: "name del control."
	},
	etiqueta: {
		tipo: "string",
		requerido: !0,
		atributo: "etiqueta",
		descripcion: "Texto de la etiqueta, siempre visible."
	},
	id: {
		tipo: "string",
		atributo: "id",
		descripcion: "id del control (por defecto fc-<nombre>)."
	},
	clase: {
		tipo: "string",
		atributo: "clase",
		descripcion: "Clases extra del proyecto."
	},
	ayuda: {
		tipo: "string",
		atributo: "ayuda",
		descripcion: "Texto de ayuda bajo el control."
	},
	requerido: {
		tipo: "boolean",
		defecto: !1,
		atributo: "requerido",
		descripcion: "Obligatorio. Los opcionales se marcan con \"opcional\"."
	},
	deshabilitado: {
		tipo: "boolean",
		defecto: !1,
		atributo: "deshabilitado",
		descripcion: "Deshabilitado."
	},
	mensaje: {
		tipo: "string",
		atributo: "mensaje",
		descripcion: "Mensaje de error propio (reemplaza los de por defecto)."
	}
}, f = {
	formulario: {
		id: {
			tipo: "string",
			atributo: "id",
			descripcion: "id del form."
		},
		clase: {
			tipo: "string",
			atributo: "clase",
			descripcion: "Clases extra del proyecto."
		},
		etiquetaAccesible: {
			tipo: "string",
			atributo: "etiqueta-accesible",
			descripcion: "aria-label."
		},
		tituladoPor: {
			tipo: "string",
			atributo: "titulado-por",
			descripcion: "aria-labelledby (id del titular)."
		},
		accion: {
			tipo: "string",
			atributo: "accion",
			descripcion: "action del form."
		},
		metodo: {
			tipo: "enum",
			valores: c,
			defecto: "post",
			atributo: "metodo",
			descripcion: "method del form."
		}
	},
	campo: {
		...d,
		tipo: {
			tipo: "enum",
			valores: a,
			defecto: "texto",
			atributo: "tipo",
			descripcion: "Tipo de dato: define el control, el teclado móvil y el mensaje de error."
		},
		variante: {
			tipo: "enum",
			valores: o,
			defecto: "contorno",
			atributo: "variante",
			descripcion: "contorno · subrayado · flotante."
		},
		marcador: {
			tipo: "string",
			atributo: "marcador",
			descripcion: "placeholder (un ejemplo, no la etiqueta)."
		},
		valor: {
			tipo: "string",
			atributo: "valor",
			descripcion: "Valor inicial."
		},
		autocompletar: {
			tipo: "string",
			atributo: "autocompletar",
			descripcion: "autocomplete (por defecto: email, tel o url según el tipo)."
		},
		largoMin: {
			tipo: "number",
			min: 0,
			max: 1e4,
			atributo: "largo-min",
			descripcion: "minlength."
		},
		largoMax: {
			tipo: "number",
			min: 1,
			max: 1e5,
			atributo: "largo-max",
			descripcion: "maxlength."
		},
		min: {
			tipo: "string",
			atributo: "min",
			descripcion: "Mínimo de número o fecha (AAAA-MM-DD)."
		},
		max: {
			tipo: "string",
			atributo: "max",
			descripcion: "Máximo de número o fecha (AAAA-MM-DD)."
		},
		patron: {
			tipo: "string",
			atributo: "patron",
			descripcion: "pattern (expresión regular)."
		},
		filas: {
			tipo: "number",
			min: 2,
			max: 20,
			defecto: 4,
			atributo: "filas",
			descripcion: "Filas del área de texto."
		},
		opciones: {
			tipo: "Opcion[]",
			defecto: [],
			atributo: "(hijos <option>)",
			descripcion: "Opciones de la lista."
		}
	},
	opciones: {
		...d,
		tipo: {
			tipo: "enum",
			valores: s,
			defecto: "unica",
			atributo: "tipo",
			descripcion: "unica (radio) · multiple (checkbox)."
		},
		opciones: {
			tipo: "Opcion[]",
			requerido: !0,
			atributo: "(hijos <option>)",
			descripcion: "Las píldoras."
		}
	},
	interruptor: {
		...d,
		activo: {
			tipo: "boolean",
			defecto: !1,
			atributo: "activo",
			descripcion: "Encendido al cargar."
		},
		valor: {
			tipo: "string",
			defecto: "si",
			atributo: "valor",
			descripcion: "value que se envía encendido."
		}
	}
}, p = (e, t, n, r = "Se usa el valor por defecto.") => console.warn(`[fc-${e}] Valor inválido para "${t}": ${JSON.stringify(n)}. ${r}`), m = (e, t, n, r, i) => r == null || r === "" ? i : typeof r == "string" && n.includes(r) ? r : (p(e, t, r), i), h = (e, t, n, r, i, a) => {
	if (n == null || n === "") return a;
	let o = Number(n);
	return Number.isFinite(o) && o >= r && o <= i ? Math.round(o) : (p(e, t, n), a);
}, g = (e) => typeof e == "string" && e.trim() ? e.trim() : void 0, _ = (e, t) => g(t) || (p(e, "nombre", t, "Sin nombre el dato no viaja con el formulario; se usa \"campo\"."), "campo"), v = (e, t) => g(t) || (p(e, "etiqueta", t, "Todo control necesita una etiqueta visible; se usa \"Campo sin etiqueta\"."), "Campo sin etiqueta"), y = (e, t, n) => {
	let r = Array.isArray(t) ? t.filter((e) => !!e && typeof e == "object" && typeof e.texto == "string").map((e) => ({
		valor: String(e.valor ?? e.texto),
		texto: e.texto.trim(),
		seleccionada: !!e.seleccionada
	})) : [];
	return n && !r.length && p(e, "opciones", t, "El grupo queda vacío."), r;
}, b = (e, t) => ({
	nombre: _(e, t.nombre),
	etiqueta: v(e, t.etiqueta),
	id: g(t.id),
	clase: g(t.clase),
	ayuda: g(t.ayuda),
	requerido: !!t.requerido,
	deshabilitado: !!t.deshabilitado,
	mensaje: g(t.mensaje)
});
function x(e) {
	return {
		id: g(e.id),
		clase: g(e.clase),
		etiquetaAccesible: g(e.etiquetaAccesible),
		tituladoPor: g(e.tituladoPor),
		accion: g(e.accion),
		metodo: m("formulario", "metodo", c, e.metodo, "post")
	};
}
function S(e) {
	let t = m("campo", "tipo", a, e.tipo, "texto");
	return {
		...b("campo", e),
		tipo: t,
		variante: m("campo", "variante", o, e.variante, "contorno"),
		marcador: g(e.marcador),
		valor: typeof e.valor == "string" || typeof e.valor == "number" ? String(e.valor) : void 0,
		autocompletar: g(e.autocompletar) ?? u[t],
		largoMin: h("campo", "largoMin", e.largoMin, 0, 1e4),
		largoMax: h("campo", "largoMax", e.largoMax, 1, 1e5),
		min: g(e.min),
		max: g(e.max),
		patron: g(e.patron),
		filas: h("campo", "filas", e.filas, 2, 20, 4) ?? 4,
		opciones: y("campo", e.opciones, t === "lista")
	};
}
function C(e) {
	return {
		...b("opciones", e),
		tipo: m("opciones", "tipo", s, e.tipo, "unica"),
		opciones: y("opciones", e.opciones, !0)
	};
}
function w(e) {
	return {
		...b("interruptor", e),
		activo: !!e.activo,
		valor: g(e.valor) ?? "si"
	};
}
function T(e, t) {
	let n = {};
	for (let [r, i] of Object.entries(f[e])) {
		if (i.atributo.startsWith("(")) continue;
		let e = t(i.atributo);
		e !== null && (n[r] = i.tipo === "boolean" ? e !== "false" : e);
	}
	return n;
}
var E = (e) => e.id ?? `fc-${e.nombre}`, D = (e, t) => ({
	...e,
	...t
}), O = (...e) => e.filter(Boolean).join(" "), k = (e, n = !0) => [e.etiqueta, n && !e.requerido && t("span", { class: "fc-campo__opcional" }, "opcional")], A = (e, n) => [e.ayuda && t("p", {
	class: "fc-campo__ayuda",
	id: `${n}-ayuda`
}, e.ayuda), t("div", { class: "fc-campo__aviso" }, t("p", {
	class: "fc-campo__error",
	id: `${n}-error`,
	"aria-live": "polite"
}))], j = (e, t) => e.ayuda ? `${t}-ayuda ${t}-error` : `${t}-error`;
function M(e) {
	return t("form", {
		id: e.id,
		class: O("fc-formulario", e.clase),
		action: e.accion,
		method: e.metodo,
		novalidate: !0,
		"aria-label": e.etiquetaAccesible,
		"aria-labelledby": e.tituladoPor
	}, t("div", {
		class: "fc-formulario__campos",
		[i]: !0
	}), t("p", {
		class: "fc-formulario__resumen",
		role: "status"
	}));
}
function N(e) {
	let n = E(e), r = {
		class: "fc-campo__control",
		id: n,
		required: e.requerido,
		disabled: e.deshabilitado,
		autocomplete: e.autocompletar,
		"aria-describedby": j(e, n),
		"data-fc-mensaje": e.mensaje
	}, i = e.marcador ?? (e.variante === "flotante" ? " " : void 0), a;
	if (e.tipo === "lista") {
		let n = e.valor ?? e.opciones.find((e) => e.seleccionada)?.valor;
		a = t("select", {
			...r,
			name: e.nombre
		}, t("option", {
			value: "",
			selected: n === void 0
		}, e.marcador ?? "Elige una opción"), ...e.opciones.map((e) => t("option", {
			value: e.valor,
			selected: e.valor === n
		}, e.texto)));
	} else a = e.tipo === "area" ? t("textarea", {
		...r,
		name: e.nombre,
		rows: e.filas,
		placeholder: i,
		minlength: e.largoMin,
		maxlength: e.largoMax
	}, e.valor ?? "") : t("input", D({
		...r,
		placeholder: e.tipo === "fecha" ? void 0 : i,
		minlength: e.largoMin,
		maxlength: e.largoMax,
		min: e.min,
		max: e.max,
		pattern: e.patron,
		inputmode: e.tipo === "telefono" ? "tel" : void 0
	}, {
		type: l[e.tipo],
		value: e.valor,
		name: e.nombre
	}));
	return t("div", {
		class: O("fc-campo", `fc-campo--${e.variante}`, `fc-campo--${e.tipo}`, e.clase),
		"data-fc-campo": e.tipo
	}, t("label", {
		class: "fc-campo__etiqueta",
		for: n
	}, ...k(e)), t("div", { class: "fc-campo__caja" }, a), ...A(e, n));
}
function P(e) {
	let n = E(e), r = e.tipo === "unica" ? "radio" : "checkbox";
	return t("fieldset", {
		class: O("fc-campo", "fc-campo--opciones", `fc-campo--${e.tipo}`, e.clase),
		id: n,
		disabled: e.deshabilitado,
		"aria-describedby": j(e, n),
		"data-fc-campo": "opciones",
		"data-fc-requerido": e.tipo === "multiple" && e.requerido ? !0 : void 0,
		"data-fc-mensaje": e.mensaje
	}, t("legend", { class: "fc-campo__etiqueta" }, ...k(e)), t("div", { class: "fc-opciones" }, ...e.opciones.map((n) => t("label", { class: "fc-opcion" }, t("input", D({
		class: "fc-opcion__control",
		required: r === "radio" && e.requerido
	}, {
		type: r,
		value: n.valor,
		checked: n.seleccionada,
		name: e.nombre
	})), t("span", { class: "fc-opcion__texto" }, n.texto)))), ...A(e, n));
}
function F(e) {
	let n = E(e);
	return t("div", {
		class: O("fc-campo", "fc-campo--interruptor", e.clase),
		"data-fc-campo": "interruptor"
	}, t("label", { class: "fc-interruptor" }, t("span", { class: "fc-interruptor__texto" }, ...k(e, !1)), t("input", D({
		class: "fc-interruptor__control",
		role: "switch",
		id: n,
		required: e.requerido,
		disabled: e.deshabilitado,
		"aria-describedby": j(e, n),
		"data-fc-mensaje": e.mensaje
	}, {
		type: "checkbox",
		value: e.valor,
		checked: e.activo,
		name: e.nombre
	}))), ...A(e, n));
}
var I = {
	formulario: {
		normalizar: x,
		describir: M
	},
	campo: {
		normalizar: S,
		describir: N
	},
	opciones: {
		normalizar: C,
		describir: P
	},
	interruptor: {
		normalizar: w,
		describir: F
	}
}, L = "input, select, textarea", R = (e) => [...e.querySelectorAll(L)], z = (e) => {
	let [t, n, r] = e.split("-").map(Number);
	return !t || !n || !r ? e : new Date(t, n - 1, r).toLocaleDateString("es-MX", {
		day: "numeric",
		month: "long",
		year: "numeric"
	});
};
function B(e) {
	let t = e.validity;
	if (t.valid) return "";
	let n = e.closest("[data-fc-mensaje]")?.getAttribute("data-fc-mensaje") ?? e.getAttribute("data-fc-mensaje");
	if (n) return n;
	let r = e instanceof HTMLInputElement ? e.type : e.tagName.toLowerCase();
	if (t.customError) return e.validationMessage;
	if (t.valueMissing) return r === "select-one" || r === "select" || r === "radio" ? "Elige una opción." : r === "checkbox" ? "Activa esta opción para continuar." : r === "date" ? "Elige una fecha." : "Completa este campo.";
	if (t.typeMismatch) return r === "email" ? "Escribe un correo completo, como nombre@dominio.com." : "Escribe una dirección completa, que empiece con https://.";
	if (t.badInput) return r === "date" ? "Completa la fecha." : "Escribe solo números.";
	if (t.tooShort) {
		let t = e;
		return `Escribe al menos ${t.minLength} caracteres; llevas ${t.value.length}.`;
	}
	if (t.patternMismatch) return "Revisa el formato.";
	if (t.rangeUnderflow) {
		let t = e;
		return r === "date" ? `Elige una fecha a partir del ${z(t.min)}.` : `El mínimo es ${t.min}.`;
	}
	if (t.rangeOverflow) {
		let t = e;
		return r === "date" ? `Elige una fecha hasta el ${z(t.max)}.` : `El máximo es ${t.max}.`;
	}
	return t.stepMismatch ? "Escribe un número entero." : "Revisa este campo.";
}
function V(e) {
	if (!e.hasAttribute("data-fc-requerido")) return;
	let t = R(e), n = t.some((e) => e.checked);
	t.forEach((e, t) => e.setCustomValidity(t === 0 && !n ? "Elige al menos una opción." : ""));
}
function H(e, t = !0) {
	V(e);
	let n = R(e).filter((e) => !e.disabled), r = n.find((e) => !e.validity.valid) ?? null;
	if (t) {
		let t = r ? B(r) : "", i = e.querySelector(".fc-campo__error");
		i && i.textContent !== t && (i.textContent = t), r ? e.setAttribute("data-fc-estado", "error") : e.removeAttribute("data-fc-estado");
		for (let e of n) r ? e.setAttribute("aria-invalid", "true") : e.removeAttribute("aria-invalid");
	}
	return r;
}
var U = (e) => {
	let t = e.querySelector(".fc-campo__etiqueta, .fc-interruptor__texto");
	if (!t) return "";
	let n = t.cloneNode(!0);
	return n.querySelector(".fc-campo__opcional")?.remove(), (n.textContent ?? "").trim();
}, W = (e) => e.length < 2 ? e.join("") : `${e.slice(0, -1).join(", ")} y ${e.at(-1)}`;
function G(e) {
	for (let t of e.querySelectorAll("[data-fc-campo]")) {
		t.removeAttribute("data-fc-estado"), t.removeAttribute("data-fc-editado");
		let e = t.querySelector(".fc-campo__error");
		e && (e.textContent = "");
		for (let e of R(t)) e.removeAttribute("aria-invalid");
	}
	let t = e.querySelector(".fc-formulario__resumen");
	t && (t.textContent = "");
}
function K(e) {
	e.noValidate = !0;
	let t = (e) => e instanceof Element ? e.closest("[data-fc-campo]") : null, n = (e) => {
		let n = t(e.target);
		n && (n.setAttribute("data-fc-editado", ""), n.hasAttribute("data-fc-estado") && H(n));
	}, r = (e) => {
		let n = t(e.target);
		n && (e.relatedTarget instanceof Node && n.contains(e.relatedTarget) || (n.hasAttribute("data-fc-editado") || n.hasAttribute("data-fc-estado")) && H(n));
	}, i = (t) => {
		let n = [...e.querySelectorAll("[data-fc-campo]")].map((e) => [e, H(e)]).filter(([, e]) => e), r = e.querySelector(".fc-formulario__resumen");
		if (!n.length) {
			r && (r.textContent = "");
			return;
		}
		t.preventDefault(), t.stopImmediatePropagation();
		let i = n.map(([e]) => U(e)).filter(Boolean);
		r && (r.textContent = n.length === 1 ? `Revisa 1 campo: ${W(i)}.` : `Revisa ${n.length} campos: ${W(i)}.`), n[0][1].focus();
	}, a = () => {
		setTimeout(() => G(e), 0);
	};
	return e.addEventListener("input", n), e.addEventListener("change", n), e.addEventListener("focusout", r), e.addEventListener("submit", i), e.addEventListener("reset", a), () => {
		e.removeEventListener("input", n), e.removeEventListener("change", n), e.removeEventListener("focusout", r), e.removeEventListener("submit", i), e.removeEventListener("reset", a);
	};
}
export { w as _, c as a, r as b, a as c, N as d, M as f, x as g, S as h, I as i, s as l, P as m, B as n, f as o, F as p, H as r, i as s, K as t, o as u, C as v, n as x, T as y };
