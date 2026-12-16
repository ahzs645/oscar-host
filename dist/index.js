'use client';
import './oscar.css';
import { t as e } from "./use-latest-ref-rFe5haIr.js";
import { t } from "./upstream.generated-CRGBj90H.js";
import { i as n, n as r, r as i, t as a } from "./engine-chtlgLPw.js";
import { OSCAR_PAGES as o, OSCAR_TRAINING_FORM as s, oscarHostManifest as c } from "./manifest.js";
import { createContext as l, forwardRef as u, useCallback as d, useContext as f, useEffect as p, useId as m, useMemo as h, useRef as g, useState as _, useSyncExternalStore as v } from "react";
import { Fragment as y, jsx as b, jsxs as x } from "react/jsx-runtime";
//#region packages/host-browser/dist/index.js
var S = "host-browser-focus";
function C({ name: e }) {
	return /* @__PURE__ */ b("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ b("path", { d: {
			back: "M19 12H5m7-7-7 7 7 7",
			forward: "M5 12h14m-7-7 7 7-7 7",
			reload: "M20 7v5h-5M20 12a8 8 0 1 0-2 5M20 7l-3-3",
			close: "m6 6 12 12M18 6 6 18",
			lock: "M7 10V7a5 5 0 0 1 10 0v3M6 10h12v11H6Z"
		}[e] })
	});
}
function w({ tabs: e, active: t, url: n, namespace: r, favicon: i = "•", legacyClass: a, className: o, canGoBack: s, canGoForward: c, onBack: l, onForward: u, onReload: d, onSwitch: f, onClose: p, children: h }) {
	let _ = g(null), v = m(), y = (e) => `${v}-tab-${e}`, w = (e = "") => `host-browser${e ? `__${e}` : ""}${a ? ` ${a}${e ? `__${e}` : ""}` : ""}`, T = (e) => ({ "data-tutorial-id": `${r}.browser.${e}` });
	function E(t, n) {
		let r = t.key === "ArrowRight" ? (n + 1) % e.length : t.key === "ArrowLeft" ? (n + e.length - 1) % e.length : t.key === "Home" ? 0 : t.key === "End" ? e.length - 1 : null;
		r !== null && (t.preventDefault(), f(e[r].id), _.current?.querySelectorAll("[role=\"tab\"]")[r]?.focus());
	}
	return /* @__PURE__ */ x("div", {
		className: `${w()}${o ? ` ${o}` : ""}`,
		children: [
			/* @__PURE__ */ b("div", {
				ref: _,
				className: w("strip"),
				role: "tablist",
				"aria-label": "Browser tabs",
				children: e.map((n, r) => /* @__PURE__ */ x("div", {
					className: `${w("tab")}${n.id === t ? " is-active" : ""}`,
					children: [/* @__PURE__ */ x("button", {
						type: "button",
						role: "tab",
						id: y(n.id),
						"aria-controls": v,
						"aria-selected": n.id === t,
						tabIndex: n.id === t ? 0 : -1,
						className: `${w("tab-main")} ${S}`,
						title: n.title,
						onClick: () => f(n.id),
						onKeyDown: (e) => E(e, r),
						...T(`tab.${n.anchorId}`),
						children: [/* @__PURE__ */ b("span", {
							className: w("favicon"),
							"aria-hidden": "true",
							children: i
						}), /* @__PURE__ */ b("span", {
							className: w("title"),
							children: n.title
						})]
					}), e.length > 1 && /* @__PURE__ */ b("button", {
						type: "button",
						className: `${w("close")} ${S}`,
						"aria-label": `Close ${n.title}`,
						onClick: () => p(n.id),
						...T(`close.${n.anchorId}`),
						children: /* @__PURE__ */ b(C, { name: "close" })
					})]
				}, n.id))
			}),
			/* @__PURE__ */ x("div", {
				className: w("toolbar"),
				children: [/* @__PURE__ */ x("div", {
					className: w("nav"),
					children: [
						/* @__PURE__ */ b("button", {
							type: "button",
							className: S,
							"aria-label": "Back",
							disabled: !s,
							onClick: l,
							...T("back"),
							children: /* @__PURE__ */ b(C, { name: "back" })
						}),
						/* @__PURE__ */ b("button", {
							type: "button",
							className: S,
							"aria-label": "Forward",
							disabled: !c,
							onClick: u,
							...T("forward"),
							children: /* @__PURE__ */ b(C, { name: "forward" })
						}),
						/* @__PURE__ */ b("button", {
							type: "button",
							className: S,
							"aria-label": "Reload",
							onClick: d,
							...T("reload"),
							children: /* @__PURE__ */ b(C, { name: "reload" })
						})
					]
				}), /* @__PURE__ */ x("div", {
					className: w("omnibox"),
					role: "group",
					"aria-label": "Simulated address",
					children: [/* @__PURE__ */ b(C, { name: "lock" }), /* @__PURE__ */ b("span", { children: n })]
				})]
			}),
			/* @__PURE__ */ b("div", {
				className: w("page"),
				id: v,
				role: "tabpanel",
				"aria-labelledby": y(t),
				children: h
			})
		]
	});
}
function T(e, t, n = null, r = 0) {
	return {
		id: e,
		view: t,
		opener: n,
		seq: r,
		history: {
			entries: [t],
			index: 0
		},
		reload: 0
	};
}
function E(e) {
	return e.history ?? {
		entries: [e.view],
		index: 0
	};
}
function D(e, t, n) {
	let r = E(e);
	if (n(e.view) === n(t)) {
		let n = r.entries.map((e, n) => n === r.index ? t : e);
		return {
			...e,
			view: t,
			history: {
				...r,
				entries: n
			}
		};
	}
	let i = [...r.entries.slice(0, r.index + 1), t];
	return {
		...e,
		view: t,
		history: {
			entries: i,
			index: i.length - 1
		}
	};
}
function ee(e, t) {
	let n = E(e), r = n.index + t;
	return r < 0 || r >= n.entries.length ? e : {
		...e,
		view: n.entries[r],
		history: {
			...n,
			index: r
		}
	};
}
function O(e) {
	return {
		...e,
		reload: (e.reload ?? 0) + 1
	};
}
function k(e, t, n) {
	if (e.tabs.some((e) => e.id === t)) return {
		...e,
		activeTab: t
	};
	let r = e.tabs.findIndex((t) => t.id === e.activeTab) + 1;
	for (; e.tabs[r]?.opener === e.activeTab;) r += 1;
	let i = T(t, n, e.activeTab, Math.max(0, ...e.tabs.map((e) => e.seq)) + 1);
	return {
		tabs: [
			...e.tabs.slice(0, r),
			i,
			...e.tabs.slice(r)
		],
		activeTab: t
	};
}
function te(e, t) {
	return e.tabs.some((e) => e.id === t) ? {
		...e,
		activeTab: t
	} : e;
}
function ne(e, t) {
	let n = e.tabs.findIndex((e) => e.id === t);
	if (n < 0 || e.tabs.length < 2) return e;
	let r = e.tabs.filter((e) => e.id !== t), i = r.find((t) => t.id === e.tabs[n].opener) ?? r[n] ?? r[n - 1];
	return {
		tabs: r,
		activeTab: t === e.activeTab ? i.id : e.activeTab
	};
}
//#endregion
//#region src/host/ui.tsx
var A = ({ variant: e, size: t, className: n = "", type: r = "button", ...i }) => /* @__PURE__ */ b("button", {
	type: r,
	className: `oscar-control ${n}`,
	...i
}), re = u((e, t) => /* @__PURE__ */ b("input", {
	...e,
	ref: t,
	className: `oscar-control ${e.className ?? ""}`
})), ie = (e) => /* @__PURE__ */ b("textarea", {
	...e,
	className: `oscar-control ${e.className ?? ""}`
});
function ae(e) {
	let [t, n] = _(!1), [r, i] = _(0), a = m(), o = g(null), s = (t) => {
		let r = e.options[t];
		r && !r.disabled && (e.onChange(r.value), n(!1));
	};
	return /* @__PURE__ */ x("div", {
		className: "oscar-select",
		ref: o,
		onBlur: (e) => {
			o.current?.contains(e.relatedTarget) || n(!1);
		},
		children: [/* @__PURE__ */ x(A, {
			"aria-label": e["aria-label"],
			"aria-haspopup": "listbox",
			"aria-expanded": t,
			"aria-controls": t ? a : void 0,
			className: e.controlClassName,
			onClick: () => n(!t),
			onKeyDown: (a) => {
				a.key === "Escape" && n(!1), (a.key === "ArrowDown" || a.key === "ArrowUp") && (a.preventDefault(), n(!0), i((t) => (t + (a.key === "ArrowDown" ? 1 : -1) + e.options.length) % e.options.length)), t && a.key === "Enter" && (a.preventDefault(), s(r));
			},
			children: [e.options.find((t) => t.value === e.value)?.label, " ▾"]
		}), t && /* @__PURE__ */ b("div", {
			id: a,
			role: "listbox",
			"aria-label": e["aria-label"],
			className: "oscar-select-menu",
			children: e.options.map((t, n) => /* @__PURE__ */ b(A, {
				role: "option",
				"aria-selected": e.value === t.value,
				disabled: t.disabled,
				onClick: () => s(n),
				children: t.label
			}, t.value))
		})]
	});
}
var j = {
	Button: A,
	Input: re,
	Textarea: ie,
	Select: ae
}, M = l(j);
function N({ value: e, children: t }) {
	return /* @__PURE__ */ b(M.Provider, {
		value: e ?? j,
		children: t
	});
}
var P = () => f(M), oe = {
	clinic: 20,
	phone: 30,
	results: 25,
	review: 15,
	report: !1,
	supplies: !1,
	locum: !1
}, F = {
	name: "TIME, LFP",
	chart: "Generic",
	phn: "9646191917",
	dob: "2005-01-01"
}, se = [{
	name: "ADAM, GEORGE",
	chart: "10012",
	phn: "••••••1882",
	dob: "1978-02-04"
}, {
	name: "HALE, MARGARET",
	chart: "10041",
	phn: "••••••3340",
	dob: "1955-07-19"
}], I = "2026-09-15";
function L(e) {
	return [Math.floor(e / 60), e % 60].map((e) => String(e).padStart(2, "0")).join(":");
}
function ce(e) {
	let t = e.locum ? {
		name: "HOWSER, DOOGIE",
		msp: "30117",
		payee: "54321"
	} : {
		name: "BEARDWOOD, WALTER",
		msp: "40881",
		payee: "40881"
	}, n = [
		[
			"Direct care",
			e.clinic + (e.report ? 0 : e.phone),
			540,
			"98010",
			"98040"
		],
		[
			"Indirect care",
			e.results,
			780,
			"98011",
			"98041"
		],
		[
			"Clinical administration",
			e.supplies ? 0 : e.review,
			900,
			"98012",
			"98042"
		]
	], r = [[
		"In clinic",
		e.clinic,
		540,
		"98031",
		"98061",
		"401"
	], [
		"Phone",
		e.report ? 0 : e.phone,
		540 + e.clinic,
		"98032",
		"98062",
		"250"
	]], i = n.map(([t, n, r, i, a]) => ({
		activity: t,
		minutes: n,
		units: Math.floor(n / 15),
		from: L(r),
		to: L(r + n),
		patient: F,
		fee: e.locum ? a : i,
		dx: "L23",
		rate: 32.5,
		host: e.locum ? "40881" : "",
		isTime: !0
	})), a = r.map(([t, n, r, i, a, o], s) => ({
		activity: t,
		minutes: n,
		units: 1,
		from: L(r),
		to: L(r + n),
		patient: se[s],
		fee: e.locum ? a : i,
		dx: o,
		rate: 25,
		host: "",
		isTime: !1
	})).filter((e) => e.minutes > 0), o = [...i.filter((e) => e.units > 0), ...a];
	return {
		provider: t,
		time: i,
		interactions: a,
		lines: o,
		units: i.reduce((e, t) => e + t.units, 0),
		amount: o.reduce((e, t) => e + t.rate * t.units, 0)
	};
}
var le = {
	day: oe,
	held: null,
	panel: !1,
	annual: !1
}, R = (e) => "$" + e.toFixed(2), ue = {
	day: "Appointments",
	time: "Time record",
	review: "Review bills",
	history: "Billing History",
	panel: "Panel review"
}, de = [
	"clinic",
	"phone",
	"results",
	"review"
];
function fe({ practice: e, update: t }) {
	let { Button: n, Input: r } = P(), [i, a] = _(e.held ? "history" : "day"), [o, s] = _(""), [c, l] = _(!1), { held: u, panel: d, annual: f } = e, p = u ?? e.day, { provider: m, time: h, lines: g, interactions: v, units: S, amount: C } = ce(p), w = g.find((e) => e.fee === o) ?? g[0], T = (e) => t((t) => t.held ? t : {
		...t,
		day: {
			...t.day,
			...e
		}
	}), E = (e) => {
		a(e), l(!1);
	}, D = (e) => {
		s(e), E("bill");
	}, ee = () => {
		t((e) => e.held ? e : {
			...e,
			held: { ...e.day }
		}), E("history");
	}, O = [
		"Clinic visit",
		p.report ? "ICBC report" : "Phone visit",
		"Results review",
		p.supplies ? "Ordering supplies" : "Prevention review"
	], k = [
		540,
		540 + p.clinic,
		780,
		900
	], te = /* @__PURE__ */ x("strong", {
		"aria-live": "polite",
		children: [
			S,
			" time ",
			S === 1 ? "unit" : "units",
			" + ",
			v.length,
			" ",
			v.length === 1 ? "interaction" : "interactions",
			" = ",
			R(C)
		]
	});
	return /* @__PURE__ */ x("section", {
		className: "ob",
		"aria-label": "LFP Practice Day",
		children: [
			/* @__PURE__ */ x("header", { children: [
				/* @__PURE__ */ b("b", { children: "OSCAR" }),
				/* @__PURE__ */ b("h1", { children: "LFP Practice Day" }),
				/* @__PURE__ */ x("span", { children: ["BC clinic · ", I] }),
				/* @__PURE__ */ b("strong", { children: "Training only" })
			] }),
			/* @__PURE__ */ b("nav", {
				"aria-label": "Practice workflow",
				children: Object.keys(ue).map((e) => /* @__PURE__ */ x(n, {
					className: "oscar-link",
					"aria-current": e === i ? "page" : void 0,
					onClick: () => E(e),
					children: [ue[e], e === "history" && " (" + (u ? g.length : 0) + ")"]
				}, e))
			}),
			/* @__PURE__ */ x("div", {
				className: "ob-body",
				children: [
					/* @__PURE__ */ x("div", {
						className: "ob-provider",
						children: [
							/* @__PURE__ */ b("strong", { children: m.name }),
							/* @__PURE__ */ x("span", { children: [
								"MSP ",
								m.msp,
								" · Payee ",
								m.payee
							] }),
							/* @__PURE__ */ b("span", { children: "Facility 00001 · Location L" }),
							/* @__PURE__ */ x("span", { children: [p.locum ? "Locum 98005" : "Regular FP 98000", " · Clinic 98002"] })
						]
					}),
					i === "day" && /* @__PURE__ */ x(y, { children: [
						/* @__PURE__ */ x("div", {
							className: "ob-row",
							children: [/* @__PURE__ */ b("h2", { children: "Training schedule" }), /* @__PURE__ */ b("div", {
								className: "ob-options",
								children: ["Regular FP", "Locum"].map((e, t) => /* @__PURE__ */ b(n, {
									disabled: !!u,
									"aria-pressed": p.locum === !!t,
									onClick: () => T({ locum: !!t }),
									children: e
								}, e))
							})]
						}),
						/* @__PURE__ */ x("p", { children: [
							"Use B to inspect a visit bill.",
							" ",
							p.report ? "The ICBC report earns no LFP time or interaction." : "The two visits also contribute to one direct time total.",
							" ",
							"Adjust the minutes to match the MOIS exercise."
						] }),
						/* @__PURE__ */ b("div", {
							className: "ob-table",
							children: /* @__PURE__ */ x("table", {
								"aria-label": "Practice appointments",
								children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ x("tr", { children: [
									/* @__PURE__ */ b("th", { children: "Time" }),
									/* @__PURE__ */ b("th", { children: "Activity" }),
									/* @__PURE__ */ b("th", { children: "Patient or task" }),
									/* @__PURE__ */ b("th", { children: "Minutes" }),
									/* @__PURE__ */ b("th", { children: "Record" })
								] }) }), /* @__PURE__ */ b("tbody", { children: de.map((e, t) => {
									let i = v[t], a = t === 1 && p.report || t === 3 && p.supplies;
									return /* @__PURE__ */ x("tr", { children: [
										/* @__PURE__ */ x("td", { children: [
											L(k[t]),
											"–",
											L(k[t] + p[e])
										] }),
										/* @__PURE__ */ b("td", { children: O[t] }),
										/* @__PURE__ */ b("td", { children: i?.patient.name ?? (a ? "Outside LFP" : t === 2 ? "Patient-specific results" : "Clinical panel work") }),
										/* @__PURE__ */ b("td", { children: /* @__PURE__ */ x("label", { children: [
											/* @__PURE__ */ b(r, {
												type: "range",
												min: t < 2 ? 5 : 0,
												max: 60,
												step: 5,
												value: p[e],
												disabled: !!u,
												"aria-label": O[t] + " minutes",
												onChange: (t) => T({ [e]: t.currentTarget.valueAsNumber })
											}),
											" ",
											/* @__PURE__ */ b("b", { children: p[e] })
										] }) }),
										/* @__PURE__ */ b("td", { children: i ? /* @__PURE__ */ b(n, {
											"aria-label": "B · " + O[t],
											onClick: () => D(i.fee),
											children: "B"
										}) : a || !p[e] ? "No LFP line" : /* @__PURE__ */ b(n, {
											className: "oscar-link",
											onClick: () => E("time"),
											children: "Time record"
										}) })
									] }, e);
								}) })]
							})
						}),
						/* @__PURE__ */ x("div", {
							className: "ob-row",
							children: [/* @__PURE__ */ x("label", { children: [/* @__PURE__ */ b(r, {
								type: "checkbox",
								checked: p.report,
								disabled: !!u,
								onChange: (e) => T({ report: e.currentTarget.checked })
							}), "Replace phone visit with an ICBC report"] }), /* @__PURE__ */ x("label", { children: [/* @__PURE__ */ b(r, {
								type: "checkbox",
								checked: p.supplies,
								disabled: !!u,
								onChange: (e) => T({ supplies: e.currentTarget.checked })
							}), "Replace clinical review with ordering supplies"] })]
						}),
						/* @__PURE__ */ b("p", { children: "Assume active enrolment and clinic registration. These fictional appointments are separate from the open chart. Only the physician’s eligible work counts." }),
						/* @__PURE__ */ x("div", {
							className: "ob-row",
							children: [/* @__PURE__ */ b(n, {
								disabled: !!u,
								onClick: () => t(le),
								children: "Reset example"
							}), /* @__PURE__ */ b(n, {
								className: "ob-next",
								onClick: () => E("time"),
								children: "Review time"
							})]
						})
					] }),
					i === "time" && /* @__PURE__ */ x(y, { children: [
						/* @__PURE__ */ b("h2", { children: "Time record · TIME, LFP" }),
						/* @__PURE__ */ b("p", { children: "Use the generic time identity only for time. Pool eligible minutes by date and fee item. Leave partial units out of the claim." }),
						/* @__PURE__ */ b("div", {
							className: "ob-table",
							children: /* @__PURE__ */ x("table", { children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ x("tr", { children: [
								/* @__PURE__ */ b("th", { children: "Activity" }),
								/* @__PURE__ */ b("th", { children: "Fee item" }),
								/* @__PURE__ */ b("th", { children: "Minutes" }),
								/* @__PURE__ */ b("th", { children: "15-min units" }),
								/* @__PURE__ */ b("th", { children: "Left over" }),
								/* @__PURE__ */ b("th", { children: "Amount" }),
								/* @__PURE__ */ b("th", { children: "Invoice" })
							] }) }), /* @__PURE__ */ b("tbody", { children: h.map((e) => /* @__PURE__ */ x("tr", { children: [
								/* @__PURE__ */ b("td", { children: e.activity }),
								/* @__PURE__ */ b("td", { children: e.fee }),
								/* @__PURE__ */ b("td", { children: e.minutes }),
								/* @__PURE__ */ b("td", { children: e.units }),
								/* @__PURE__ */ x("td", { children: [e.minutes % 15, " min"] }),
								/* @__PURE__ */ b("td", { children: R(e.units * e.rate) }),
								/* @__PURE__ */ b("td", { children: e.units ? /* @__PURE__ */ x(n, {
									className: "oscar-link",
									onClick: () => D(e.fee),
									children: ["Open ", e.fee]
								}) : "No line" })
							] }, e.fee)) })] })
						}),
						/* @__PURE__ */ b("p", { children: "The results review is a separate afternoon block. Only clinical panel work requiring physician expertise belongs in administration. Do not count the same minutes twice." }),
						/* @__PURE__ */ b(n, {
							className: "ob-next",
							onClick: () => E("review"),
							children: "Review all bills"
						})
					] }),
					i === "bill" && /* @__PURE__ */ x(y, { children: [
						/* @__PURE__ */ x("h2", { children: [
							u ? "Held bill" : "Create Invoice",
							" · ",
							w.activity
						] }),
						/* @__PURE__ */ b("div", {
							className: "ob-grid",
							children: [
								["Patient", w.patient.name],
								["Chart", w.patient.chart],
								["PHN", c ? w.isTime ? "Visit chart" : "Generic time PHN" : w.patient.phn],
								["Birth date", w.patient.dob],
								["Service date", "2026-09-15"],
								["Start and end", w.from + "–" + w.to],
								["Service code", w.fee],
								["Diagnostic code", w.dx],
								["Units", w.units],
								["Rate", R(w.rate)],
								["Referred by", w.host || "—"],
								["Bill total", R(w.rate * w.units)]
							].map(([e, t]) => /* @__PURE__ */ x("div", { children: [/* @__PURE__ */ b("span", { children: e }), /* @__PURE__ */ b("strong", { children: t })] }, e))
						}),
						/* @__PURE__ */ b("p", { children: w.isTime ? "Use TIME, LFP and L23. Locum time requires the host practitioner in Referred by." : "Use the patient chart and supported diagnosis. The sample PHN is masked. The interval shows when this visit took place." }),
						!u && /* @__PURE__ */ b(n, {
							onClick: () => l(!c),
							children: c ? "Restore correct PHN" : "Try the wrong PHN"
						}),
						c && /* @__PURE__ */ x("p", {
							role: "alert",
							children: [
								"Practice check failed.",
								" ",
								w.isTime ? "A visit PHN cannot be used on a time line. Check the nightly Edit report if already sent." : "The generic time PHN cannot identify a patient visit.",
								" ",
								"Restore the PHN to continue. Leaving this page discards the error."
							]
						}),
						/* @__PURE__ */ x("div", {
							className: "ob-row",
							children: [/* @__PURE__ */ b(n, {
								onClick: () => E("day"),
								children: "Back to appointments"
							}), /* @__PURE__ */ b(n, {
								className: "ob-next",
								disabled: c,
								onClick: () => E(u ? "history" : "review"),
								children: u ? "Back to Billing History" : "Check bill and review day"
							})]
						})
					] }),
					(i === "review" || i === "history") && /* @__PURE__ */ x(y, { children: [/* @__PURE__ */ x("h2", { children: [
						i === "history" ? "Billing History" : "Review bills",
						" · ",
						"2026-09-15"
					] }), i === "history" && !u ? /* @__PURE__ */ x(y, { children: [/* @__PURE__ */ b("p", { children: "No held bills yet. Review the appointment and time records first." }), /* @__PURE__ */ b(n, {
						onClick: () => E("review"),
						children: "Review all bills"
					})] }) : /* @__PURE__ */ x(y, { children: [
						/* @__PURE__ */ b("p", { children: u ? "Open a fee item to inspect its held bill. Restart the simulator for another batch." : "Inspect each fee item. Save Bill holds this whole practice set once. The quarterly panel payment stays separate." }),
						/* @__PURE__ */ b("div", {
							className: "ob-table",
							children: /* @__PURE__ */ x("table", { children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ x("tr", { children: [
								/* @__PURE__ */ b("th", { children: "Fee item" }),
								/* @__PURE__ */ b("th", { children: "Chart" }),
								/* @__PURE__ */ b("th", { children: "Time" }),
								/* @__PURE__ */ b("th", { children: "Dx" }),
								/* @__PURE__ */ b("th", { children: "Units" }),
								/* @__PURE__ */ b("th", { children: "Referred by" }),
								/* @__PURE__ */ b("th", { children: "Total" }),
								/* @__PURE__ */ b("th", { children: "Status" })
							] }) }), /* @__PURE__ */ b("tbody", { children: g.map((e) => /* @__PURE__ */ x("tr", { children: [
								/* @__PURE__ */ b("td", { children: /* @__PURE__ */ b(n, {
									className: "oscar-link",
									onClick: () => D(e.fee),
									children: e.fee
								}) }),
								/* @__PURE__ */ b("td", { children: e.patient.name }),
								/* @__PURE__ */ x("td", { children: [
									e.from,
									"–",
									e.to
								] }),
								/* @__PURE__ */ b("td", { children: e.dx }),
								/* @__PURE__ */ b("td", { children: e.units }),
								/* @__PURE__ */ b("td", { children: e.host || "—" }),
								/* @__PURE__ */ b("td", { children: R(e.rate * e.units) }),
								/* @__PURE__ */ b("td", { children: u ? "Held" : "Draft" })
							] }, e.fee)) })] })
						}),
						/* @__PURE__ */ x("div", {
							className: "ob-row",
							children: [/* @__PURE__ */ b(n, {
								onClick: () => E("panel"),
								children: "Check panel separately"
							}), /* @__PURE__ */ b(n, {
								className: "ob-next",
								disabled: !!u,
								onClick: ee,
								children: u ? g.length + " bills held" : "Save Bill · Hold " + g.length + " drafts"
							})]
						})
					] })] }),
					i === "panel" && /* @__PURE__ */ x(y, { children: [
						/* @__PURE__ */ b("h2", { children: "Panel review · outside the daily claim" }),
						p.locum ? /* @__PURE__ */ b("p", { children: "The eligible host reviews the panel. A locum-only physician receives no direct panel payment." }) : /* @__PURE__ */ x(y, { children: [
							/* @__PURE__ */ b("p", { children: "Rehearse these checks outside the bill. This checklist has no connection to the Provincial Attachment System (PAS)." }),
							/* @__PURE__ */ x("label", { children: [/* @__PURE__ */ b(r, {
								type: "checkbox",
								checked: d,
								onChange: () => t((e) => ({
									...e,
									panel: !e.panel
								}))
							}), "Review attachments and departures in PAS"] }),
							/* @__PURE__ */ x("label", { children: [/* @__PURE__ */ b(r, {
								type: "checkbox",
								checked: f,
								onChange: () => t((e) => ({
									...e,
									annual: !e.annual
								}))
							}), "Verify the annual claim form and payee"] }),
							/* @__PURE__ */ b("p", { children: d && f ? "Compare the quarterly statement with the expected payee." : "Check both items before reconciling the quarterly payment." })
						] }),
						/* @__PURE__ */ b(n, {
							onClick: () => E("review"),
							children: "Review daily bills"
						})
					] }),
					/* @__PURE__ */ x("div", {
						className: "ob-total",
						children: [te, /* @__PURE__ */ x("span", { children: [u ? "Held in this session only" : "Before limits and adjustments", " · No MSP submission or payment"] })]
					}),
					/* @__PURE__ */ b("p", {
						className: "ob-source",
						children: "Training extension · BC LFP schedule, 1 Sep 2026, §§30–33, 45–47 and 54. OSCAR configurations vary. This example assumes two different patients unless the phone visit is replaced."
					})
				]
			})
		]
	});
}
//#endregion
//#region src/host/Interface.tsx
function pe(e) {
	let { Button: a, Input: s, Textarea: c, Select: l } = P(), { state: u, roster: d, perform: f } = e, p = u.page, m = d.find((e) => e.chart === u.patient), h = u.interface === "classic-2026-01-16", g = (e) => `${e.last}, ${e.first}${e.middle ? ` ${e.middle}` : ""}`, _ = (e) => e?.replaceAll(".", "-") || "—", v = (e, t = o[e]) => /* @__PURE__ */ b(a, {
		variant: "ghost",
		size: "sm",
		className: "oscar-link",
		"data-tutorial-id": `host.oscar.nav.${e}`,
		"aria-current": p === e ? "page" : void 0,
		onClick: () => void f("host.oscar.navigate", { page: e }),
		children: t
	}), S = (e) => /* @__PURE__ */ b(a, {
		variant: "ghost",
		size: "sm",
		disabled: !0,
		className: "oscar-link oscar-unavailable",
		title: "This workflow is outside the current emulator",
		children: e
	}, e), C = (e, t = g(e)) => /* @__PURE__ */ b(a, {
		variant: "ghost",
		size: "sm",
		className: "oscar-link",
		"data-tutorial-id": `host.oscar.patient.${e.chart}`,
		onClick: () => void f("host.oscar.openPatient", { patient: e.chart }),
		children: t
	}), w = /* @__PURE__ */ x("form", {
		className: "oscar-search",
		onSubmit: (e) => {
			e.preventDefault(), f("host.oscar.search");
		},
		children: [
			/* @__PURE__ */ b("span", {
				"data-tutorial-id": "host.oscar.search-mode",
				children: /* @__PURE__ */ b(l, {
					"aria-label": "Patient search field",
					value: String(u.searchMode),
					options: h ? i.filter((e) => !e.disabled) : i,
					onChange: (e) => void f("host.oscar.selectSearchMode", { mode: e }),
					controlClassName: "oscar-search-mode"
				})
			}),
			/* @__PURE__ */ b(s, {
				"aria-label": "Search Patient",
				id: "oscar-patient-search",
				type: "search",
				placeholder: "Search Patient",
				value: e.query,
				"data-tutorial-id": "host.oscar.search-query",
				onChange: (t) => e.onQuery(t.target.value)
			}),
			/* @__PURE__ */ b(a, {
				type: "submit",
				"aria-label": "Search active patients",
				"data-tutorial-id": "host.oscar.search",
				className: `oscar-search-filter ${u.patientStatus === "active" ? "selected" : ""}`,
				children: "Active"
			}),
			["inactive", "all"].map((e) => /* @__PURE__ */ b(a, {
				className: `oscar-search-filter ${u.patientStatus === e ? "selected" : ""}`,
				"data-tutorial-id": `host.oscar.filter.${e}`,
				onClick: () => void f("host.oscar.filterPatients", { status: e }),
				children: e === "all" ? "All" : "Inactive"
			}, e))
		]
	}), T = d.filter((t) => n(t, e.searched ?? "", String(u.searchMode), String(u.patientStatus))), E = (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA", {
		weekday: "short",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		timeZone: "America/Vancouver"
	});
	return /* @__PURE__ */ x("div", {
		className: `oscar-host ${e.className ?? ""}`,
		"data-tutorial-id": "host.oscar.desktop",
		"data-interface-version": u.interface,
		children: [/* @__PURE__ */ x("div", {
			className: `oscar-screen oscar-screen-${p}`,
			"data-oscar-screen": p,
			children: [
				p === "schedule" && /* @__PURE__ */ x(y, { children: [
					/* @__PURE__ */ x("nav", {
						className: "oscar-top-nav",
						"aria-label": "OSCAR main navigation",
						children: [/* @__PURE__ */ b("span", {
							className: "oscar-wordmark",
							children: "OSCAR"
						}), h ? /* @__PURE__ */ x(y, { children: [
							v("schedule"),
							h && /* @__PURE__ */ x(y, { children: [S("Caseload"), S("Resources")] }),
							v("search"),
							S("Report"),
							h && v("lfp"),
							S("Inbox"),
							S("Msg"),
							S("Consultations"),
							S("eDoc"),
							S("Tickler"),
							S("Administration")
						] }) : t.navigation.filter((e) => !["global.menu", "provider.appointmentProviderAdminDay.viewLabReports"].includes(e.key)).map((e) => /* @__PURE__ */ b("span", { children: e.target ? v(e.target, e.label) : S(e.label) }, e.key))]
					}),
					/* @__PURE__ */ x("div", {
						className: "oscar-schedule-date",
						children: [
							/* @__PURE__ */ b("strong", { children: E }),
							/* @__PURE__ */ b("span", { children: "Calendar" }),
							/* @__PURE__ */ b("span", { children: "All" }),
							/* @__PURE__ */ b("strong", { children: "Today" }),
							/* @__PURE__ */ b("span", { children: "Month" }),
							/* @__PURE__ */ b("span", {
								className: "oscar-schedule-group",
								children: "Group: Training clinic"
							})
						]
					}),
					/* @__PURE__ */ x("section", {
						className: "oscar-schedule",
						children: [/* @__PURE__ */ x("div", {
							className: "oscar-provider-heading",
							children: [
								/* @__PURE__ */ b("h1", { children: "Schedule" }),
								/* @__PURE__ */ b("strong", { children: "Training provider" }),
								/* @__PURE__ */ b("span", { children: "Sample appointments" }),
								!h && v("lfp")
							]
						}), /* @__PURE__ */ b("table", {
							"aria-label": "Provider appointment schedule",
							className: "oscar-schedule-grid",
							children: /* @__PURE__ */ b("tbody", { children: Array.from({ length: 44 }, (e, t) => {
								let n = t >= 4 ? d[t - 4] : void 0;
								return /* @__PURE__ */ x("tr", { children: [/* @__PURE__ */ x("th", {
									scope: "row",
									className: t % 4 == 0 ? "oscar-hour" : "oscar-quarter",
									children: [
										`${8 + Math.floor(t / 4)}`.padStart(2, "0"),
										":",
										`${t % 4 * 15}`.padStart(2, "0")
									]
								}), /* @__PURE__ */ b("td", { children: n && /* @__PURE__ */ x("div", {
									className: "oscar-appointment",
									children: [
										C(n),
										/* @__PURE__ */ b("span", { children: "Training visit" }),
										/* @__PURE__ */ b("span", { children: "Booked" })
									]
								}) })] }, t);
							}) })
						})]
					})
				] }),
				p === "search" && /* @__PURE__ */ x("section", {
					className: "oscar-search-page",
					children: [
						/* @__PURE__ */ x("h1", { children: [/* @__PURE__ */ b("span", {
							"aria-hidden": "true",
							children: "⌕"
						}), " Search Patient"] }),
						w,
						/* @__PURE__ */ x("div", {
							className: "oscar-search-links",
							children: [v("schedule", "Back"), /* @__PURE__ */ b(a, {
								variant: "ghost",
								size: "sm",
								className: "oscar-link",
								"data-tutorial-id": "host.oscar.recent-patients",
								onClick: () => {
									e.onQuery(""), f("host.oscar.search", { recent: !0 });
								},
								children: "Most Recent Patients"
							})]
						}),
						e.searched !== null && /* @__PURE__ */ x(y, { children: [/* @__PURE__ */ x("p", {
							className: "oscar-search-summary",
							children: [
								/* @__PURE__ */ b("em", { children: "Results based on keyword(s):" }),
								" ",
								e.searched
							]
						}), /* @__PURE__ */ x("table", {
							className: "oscar-search-results",
							children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ x("tr", { children: [
								/* @__PURE__ */ b("th", { children: "Demographic No." }),
								/* @__PURE__ */ b("th", { children: "Shortcuts" }),
								/* @__PURE__ */ b("th", { children: "Name" }),
								/* @__PURE__ */ b("th", { children: "Chart No." }),
								/* @__PURE__ */ b("th", { children: "Sex" }),
								/* @__PURE__ */ x("th", { children: [
									"DOB",
									/* @__PURE__ */ b("br", {}),
									"yyyy-mm-dd"
								] }),
								/* @__PURE__ */ b("th", { children: "Doctor" }),
								/* @__PURE__ */ b("th", { children: "Enrolment Status" }),
								/* @__PURE__ */ b("th", { children: "Patient Status" }),
								/* @__PURE__ */ b("th", { children: "Phone" })
							] }) }), /* @__PURE__ */ x("tbody", { children: [T.map((e) => /* @__PURE__ */ x("tr", { children: [
								/* @__PURE__ */ b("td", { children: C(e, e.chart) }),
								/* @__PURE__ */ x("td", { children: [/* @__PURE__ */ b(a, {
									variant: "ghost",
									size: "sm",
									className: "oscar-link",
									onClick: () => {
										f("host.oscar.openPatient", { patient: e.chart }).then(() => f("host.oscar.navigate", { page: "echart" }));
									},
									children: "E"
								}), /* @__PURE__ */ b("span", {
									className: "oscar-unavailable",
									children: "Rx T C"
								})] }),
								/* @__PURE__ */ b("td", { children: g(e) }),
								/* @__PURE__ */ b("td", { children: e.chart }),
								/* @__PURE__ */ b("td", { children: e.gender || "—" }),
								/* @__PURE__ */ b("td", { children: _(e.dob) }),
								/* @__PURE__ */ b("td", { children: e.provider || "—" }),
								/* @__PURE__ */ b("td", { children: "—" }),
								/* @__PURE__ */ b("td", { children: e.status || "A" }),
								/* @__PURE__ */ b("td", { children: e.home || "—" })
							] }, e.chart)), !T.length && /* @__PURE__ */ b("tr", { children: /* @__PURE__ */ b("td", {
								colSpan: 10,
								children: "No matching patients."
							}) })] })]
						})] })
					]
				}),
				m && p !== "schedule" && p !== "search" && p !== "manage-eforms" && /* @__PURE__ */ x("section", {
					className: "oscar-patient-banner",
					"aria-label": "Active patient",
					children: [p === "master-record" && /* @__PURE__ */ b("h1", { children: "Master Record" }), /* @__PURE__ */ x("div", { children: [
						/* @__PURE__ */ b("strong", { children: g(m) }),
						/* @__PURE__ */ x("span", { children: ["DOB: ", _(m.dob)] }),
						/* @__PURE__ */ x("span", { children: ["Sex: ", m.gender || "—"] }),
						/* @__PURE__ */ x("span", { children: ["Demographic #: ", m.chart] })
					] })]
				}),
				m && p === "master-record" && /* @__PURE__ */ x("div", {
					className: "oscar-master-layout",
					children: [/* @__PURE__ */ x("nav", {
						className: "oscar-master-sidebar",
						"aria-label": "Patient chart navigation",
						children: [
							/* @__PURE__ */ b("h2", { children: "Appointment" }),
							S("Appointment History"),
							/* @__PURE__ */ b("h2", { children: "Billing" }),
							[
								"Billing History",
								"Create Invoice",
								"Flu Billing",
								"Hospital Billing",
								"Add Batch Billing"
							].map(S),
							/* @__PURE__ */ b("h2", { children: "Clinical Modules" }),
							S("Consultations"),
							S("Prescriptions"),
							v("echart", "E-Chart +"),
							S("Preventions"),
							S("Tickler"),
							/* @__PURE__ */ b("h2", { children: "Resources" }),
							S("Documents"),
							S("Add Document"),
							v("eforms", "Current eForms"),
							v("add-eform")
						]
					}), /* @__PURE__ */ x("section", {
						className: "oscar-master-content",
						children: [
							w,
							/* @__PURE__ */ b("div", {
								className: "oscar-master-number",
								children: m.chart
							}),
							/* @__PURE__ */ b("div", {
								className: "oscar-demographic-columns",
								children: ["left", "right"].map((e) => /* @__PURE__ */ b("div", { children: t.panels.filter((t) => t.column === e).filter((e, t, n) => n.findIndex((t) => t.title === e.title) === t).filter((e) => !h || ![
									"consent",
									"patientClinicStatus",
									"msgInternalProviders",
									"programs"
								].includes(e.id)).map((e) => /* @__PURE__ */ b(z, {
									title: e.title,
									fields: B(m, e.id)
								}, e.id)) }, e))
							})
						]
					})]
				}),
				m && p === "echart" && /* @__PURE__ */ x("section", {
					className: "oscar-echart",
					children: [/* @__PURE__ */ b("h1", { children: "eChart" }), /* @__PURE__ */ x("div", {
						className: "oscar-encounter",
						children: [
							/* @__PURE__ */ x("aside", {
								className: "oscar-echart-left",
								children: [
									/* @__PURE__ */ b("h2", { children: "CPP" }),
									[
										"Social History",
										"Medical History",
										"Family History",
										"Ongoing Concerns",
										"Reminders"
									].map((e) => /* @__PURE__ */ b(z, {
										title: e,
										fields: { Entries: void 0 }
									}, e)),
									v("master-record")
								]
							}),
							/* @__PURE__ */ x("div", {
								className: "oscar-encounter-notes",
								children: [
									/* @__PURE__ */ b("h2", { children: "Encounter Notes" }),
									(e.notes[m.chart] ?? []).map((e, t) => /* @__PURE__ */ x("article", {
										className: "oscar-note",
										children: [/* @__PURE__ */ x("strong", { children: ["Training encounter ", t + 1] }), /* @__PURE__ */ b("p", { children: e })]
									}, t)),
									/* @__PURE__ */ b("label", {
										htmlFor: "oscar-note",
										children: "New encounter note"
									}),
									/* @__PURE__ */ b(c, {
										id: "oscar-note",
										rows: 10,
										value: e.note,
										"data-tutorial-id": "host.oscar.note",
										onChange: (t) => e.onNote(t.target.value)
									}),
									/* @__PURE__ */ b(a, {
										disabled: !e.note.trim(),
										"data-tutorial-id": "host.oscar.save-note",
										onClick: () => void f("host.oscar.saveNote"),
										children: "Save note locally"
									})
								]
							}),
							/* @__PURE__ */ x("aside", {
								className: "oscar-echart-right",
								children: [
									/* @__PURE__ */ b("h2", { children: "Issues" }),
									/* @__PURE__ */ b("p", { children: "—" }),
									/* @__PURE__ */ b("h2", { children: "eForms" }),
									v("eforms", "Current eForms"),
									v("add-eform")
								]
							})
						]
					})]
				}),
				m && (p === "eforms" || p === "add-eform") && !u.form && /* @__PURE__ */ x("section", {
					className: "oscar-eforms-page",
					children: [/* @__PURE__ */ b("h1", { children: p === "add-eform" ? "Add eForm" : "eForm Library" }), /* @__PURE__ */ x("div", {
						className: "oscar-form-library",
						children: [/* @__PURE__ */ x("aside", { children: [
							v("master-record", "Master File"),
							v("add-eform"),
							v("eforms", "Current eForms"),
							S("Deleted eForms"),
							v("manage-eforms")
						] }), /* @__PURE__ */ x("div", { children: [/* @__PURE__ */ b("div", {
							className: "oscar-library-controls",
							children: /* @__PURE__ */ b("span", { children: "Available training forms" })
						}), p === "add-eform" ? /* @__PURE__ */ x(y, { children: [
							e.loadingForms && /* @__PURE__ */ b("p", {
								role: "status",
								children: "Loading available eForms…"
							}),
							e.formError && /* @__PURE__ */ b("p", {
								role: "alert",
								children: e.formError
							}),
							/* @__PURE__ */ x("table", { children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ b("tr", { children: t.eformColumns.map((e) => /* @__PURE__ */ b("th", { children: e.label }, e.key)) }) }), /* @__PURE__ */ b("tbody", { children: e.forms.map((e) => /* @__PURE__ */ b("tr", { children: t.eformColumns.map((t) => /* @__PURE__ */ b("td", { children: t.key === "eform.showmyform.btnFormName" ? /* @__PURE__ */ b(a, {
								className: "oscar-link",
								variant: "ghost",
								size: "sm",
								"data-tutorial-id": `host.oscar.eform.${e.presetKey}`,
								onClick: () => void f("host.oscar.openEForm", { form: e.presetKey ?? "" }),
								children: e.name
							}) : "—" }, t.key)) }, e.presetKey)) })] })
						] }) : /* @__PURE__ */ x("table", { children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ b("tr", { children: t.eformColumns.map((e) => /* @__PURE__ */ b("th", { children: e.label }, e.key)) }) }), /* @__PURE__ */ x("tbody", { children: [e.savedForms.filter((e) => e.chart === m.chart).map((e) => /* @__PURE__ */ b("tr", { children: t.eformColumns.map((t) => /* @__PURE__ */ b("td", { children: t.key === "eform.showmyform.btnFormName" ? /* @__PURE__ */ b(a, {
							className: "oscar-link",
							variant: "ghost",
							size: "sm",
							"data-tutorial-id": `host.oscar.saved.${e.id}`,
							onClick: () => void f("host.oscar.reopenEForm", { record: e.id }),
							children: e.name
						}) : t.key === "eform.showmyform.btnSubject" ? e.subject || "—" : t.key === "eform.showmyform.formDate" ? e.date.slice(0, 10) : "—" }, t.key)) }, e.id)), !e.savedForms.some((e) => e.chart === m.chart) && /* @__PURE__ */ b("tr", { children: /* @__PURE__ */ b("td", {
							colSpan: t.eformColumns.length,
							children: "No saved eForms. Choose Add eForm to start one."
						}) })] })] })] })]
					})]
				}),
				p === "manage-eforms" && /* @__PURE__ */ b(me, {
					forms: e.forms,
					onImport: e.onImport
				}),
				e.notice && /* @__PURE__ */ b("p", {
					className: "oscar-notice",
					role: "status",
					children: e.notice
				}),
				e.children,
				!d.length && /* @__PURE__ */ b("p", {
					role: "status",
					children: "No synthetic patients are available."
				})
			]
		}), /* @__PURE__ */ x("footer", {
			className: "oscar-footer",
			children: [/* @__PURE__ */ x("div", { children: [
				"Synthetic data · Local saves reset when the stage restarts · ",
				p !== "schedule" && p !== "search" && /* @__PURE__ */ x(y, { children: [v("schedule"), v("search")] }),
				p === "schedule" && v("manage-eforms")
			] }), /* @__PURE__ */ b("span", {
				"data-tutorial-id": "host.oscar.interface",
				children: /* @__PURE__ */ b(l, {
					"aria-label": "OSCAR interface reference",
					value: String(u.interface),
					options: r,
					onChange: (e) => void f("host.oscar.selectInterface", { interface: e })
				})
			})]
		})]
	});
}
function me({ forms: e, onImport: t }) {
	let { Button: n, Input: r } = P(), i = g(null), [a, o] = _(null), [s, c] = _(!1), [l, u] = _(""), [d, f] = _(""), p = async () => {
		if (a && t && !s) {
			c(!0), u(""), f("");
			try {
				await t(a), f("eForm imported locally. Choose Add eForm in a patient chart to open it."), o(null), i.current && (i.current.value = "");
			} catch (e) {
				u(e instanceof Error ? e.message : "The eForm could not be imported.");
			} finally {
				c(!1);
			}
		}
	};
	return /* @__PURE__ */ x("section", {
		className: "oscar-eform-manager",
		children: [
			/* @__PURE__ */ b("h1", { children: "E-Form Library" }),
			/* @__PURE__ */ x("div", {
				className: "oscar-manager-tabs",
				role: "tablist",
				"aria-label": "Install eForms",
				children: [/* @__PURE__ */ b(n, {
					role: "tab",
					"aria-selected": !1,
					disabled: !0,
					title: "HTML upload is outside this emulator",
					children: "Upload"
				}), /* @__PURE__ */ b(n, {
					role: "tab",
					"aria-selected": !0,
					children: "Import"
				})]
			}),
			/* @__PURE__ */ x("form", {
				className: "oscar-import-panel",
				onSubmit: (e) => {
					e.preventDefault(), p();
				},
				children: [
					/* @__PURE__ */ b("p", { children: "Choose an OSCAR eForm ZIP exported from Webforms. Imported forms are available for every synthetic patient." }),
					/* @__PURE__ */ b("label", {
						htmlFor: "oscar-import-file",
						children: "eForm ZIP"
					}),
					/* @__PURE__ */ b(r, {
						ref: i,
						id: "oscar-import-file",
						type: "file",
						accept: ".zip,application/zip",
						disabled: s || !t,
						"data-tutorial-id": "host.oscar.import-file",
						onChange: (e) => {
							o(e.target.files?.[0] ?? null), u(""), f("");
						}
					}),
					/* @__PURE__ */ b(n, {
						type: "submit",
						disabled: !a || s || !t,
						"data-tutorial-id": "host.oscar.import",
						children: s ? "Importing…" : "Import eForm"
					}),
					l && /* @__PURE__ */ b("p", {
						role: "alert",
						children: l
					}),
					d && /* @__PURE__ */ b("p", {
						role: "status",
						children: d
					})
				]
			}),
			/* @__PURE__ */ x("table", {
				"aria-label": "Installed eForms",
				children: [/* @__PURE__ */ b("thead", { children: /* @__PURE__ */ x("tr", { children: [
					/* @__PURE__ */ b("th", { children: "Form Name" }),
					/* @__PURE__ */ b("th", { children: "Additional Information" }),
					/* @__PURE__ */ b("th", { children: "Role Type" }),
					/* @__PURE__ */ b("th", { children: "Action" })
				] }) }), /* @__PURE__ */ b("tbody", { children: e.map((e) => /* @__PURE__ */ x("tr", { children: [
					/* @__PURE__ */ b("td", { children: e.name }),
					/* @__PURE__ */ b("td", { children: "—" }),
					/* @__PURE__ */ b("td", { children: "eForm" }),
					/* @__PURE__ */ b("td", { children: "—" })
				] }, e.presetKey)) })]
			})
		]
	});
}
function z({ title: e, fields: t }) {
	return /* @__PURE__ */ x("section", {
		className: "oscar-demographic-panel",
		children: [/* @__PURE__ */ b("h2", { children: e }), /* @__PURE__ */ b("dl", { children: Object.entries(t).map(([e, t]) => /* @__PURE__ */ x("div", { children: [/* @__PURE__ */ x("dt", { children: [e, ":"] }), /* @__PURE__ */ b("dd", { children: t || "—" })] }, e)) })]
	});
}
function B(e, t) {
	let n = (e) => e?.replaceAll(".", "-");
	switch (t) {
		case "demographic": return {
			Title: void 0,
			"Last Name": e.last,
			"First Name": e.first,
			"Middle Name(s)": e.middle,
			Sex: e.gender,
			DOB: n(e.dob),
			Language: void 0,
			"Spoken Language": void 0
		};
		case "clinicStatus": return {
			"Enrolment Status": void 0,
			"Patient Status": e.status,
			"Date Joined": n(e.registered)
		};
		case "contactInformation": return {
			"Phone(H)": e.home,
			"Phone(W)": e.work,
			"Cell Phone": e.cell,
			Address: [e.address, e.address2].filter(Boolean).join(", "),
			City: e.city,
			Province: e.province,
			Postal: e.postal,
			"Residential Country": e.country,
			Email: e.emailHome
		};
		case "healthInsurance": return {
			"Health Ins. #": e.bchn || e.insurance,
			"Health Card Type": e.insuranceBy
		};
		case "healthCareTeam":
		case "internalProviders":
		case "patientClinicStatus": return {
			MRP: e.provider,
			Nurse: void 0,
			Midwife: void 0
		};
		case "notes": return { Notes: e.note };
		case "custom": return { "Preferred Name": e.alias };
		case "paperChartIndicator": return {
			Archived: void 0,
			"Archive Date": void 0
		};
		case "rxInteractionWarningLevelDisplay": return { "Rx Interaction Warning Level": void 0 };
		default: return { Entries: void 0 };
	}
}
//#endregion
//#region src/host/Shell.tsx
var he = [{
	chart: "oscar-1001",
	first: "Alex",
	last: "Training",
	dob: "1984.06.15",
	gender: "F",
	home: "250-555-0101",
	address: "100 Example Street",
	city: "Prince George",
	province: "BC",
	postal: "V2L 0A1"
}, {
	chart: "oscar-1002",
	first: "Sam",
	last: "Example",
	dob: "1968.02.03",
	gender: "M",
	home: "250-555-0102"
}], ge = [{
	presetKey: s,
	type: "eForm",
	name: "Training intake",
	version: ""
}], V = {
	query: "",
	searched: null,
	note: "",
	notice: ""
}, _e = (e) => typeof e == "string" && /^[a-z0-9][a-z0-9_-]*$/i.test(e), ve = /* @__PURE__ */ new Set([
	"master-record",
	"echart",
	"eforms",
	"add-eform"
]), ye = (e) => `${e.page}:${e.patient ?? ""}:${e.form?.id ?? ""}`, H = (e, t = null) => ({
	page: e,
	patient: t,
	form: null,
	searchMode: "name",
	patientStatus: "active"
}), U = (e) => e.tabs.find((t) => t.id === e.activeTab);
function W(e) {
	return e.view.form ?? E(e).entries.findLast((e) => e.form)?.form ?? null;
}
function be(e) {
	return `${e.form?.name ?? o[e.page]}${e.patient ? ` (${e.patient})` : ""} | OSCAR`;
}
function xe(e, t) {
	let n = encodeURIComponent(e.patient ?? "");
	return `oscar.training.invalid/carlos/${e.form ? t.some((t) => t.id === e.form.id) ? `eform/efmshowform_data?fdid=${encodeURIComponent(e.form.id)}` : `eform/efmformadd_data?demographic_no=${n}&fid=${encodeURIComponent(e.form.presetKey)}` : e.page === "lfp" ? "training/lfp-practice-day" : e.page === "schedule" ? "provider/providercontrol.jsp?displaymode=day" : e.page === "search" ? "demographic/search.jsp" : e.page === "manage-eforms" ? "eform/efmformmanager" : e.page === "master-record" ? `demographic/demographiccontrol.jsp?displaymode=edit&demographic_no=${n}` : e.page === "echart" ? `oscarEncounter/IncomingEncounter.do?demographicNo=${n}` : `${e.page === "add-eform" ? "eform/efmformslistadd.jsp" : "eform/efmpatientformlist.jsp"}?demographic_no=${n}`}`;
}
function Se(e, t, r, i, a, o) {
	let s = U(e), c = s.view, l = a[s.id] ?? V, u = E(s);
	return {
		page: c.page,
		patient: c.patient,
		patientBanner: !!c.patient,
		form: c.form?.presetKey ?? null,
		saved: r.filter((e) => e.chart === c.patient).length,
		notes: c.patient ? (i[c.patient] ?? []).length : 0,
		searchResults: l.searched === null ? 0 : t.filter((e) => n(e, l.searched, c.searchMode, c.patientStatus)).length,
		interface: o,
		searchMode: c.searchMode,
		patientStatus: c.patientStatus,
		browserTab: s.id,
		browserTabs: e.tabs.length,
		browserCanGoBack: u.index > 0,
		browserCanGoForward: u.index < u.entries.length - 1
	};
}
function Ce(e) {
	return /* @__PURE__ */ b(N, {
		value: e.ui,
		children: /* @__PURE__ */ b(G, { ...e })
	});
}
function G(t) {
	let { loadEncounterForms: n, onReady: s, onStateChange: c } = t, l = t.patients ?? he, u = l.find((e) => e.chart === t.chart) ?? l[0], [f, m] = _(() => {
		let e = t.fixture && Object.hasOwn(o, t.fixture) ? t.fixture : "schedule";
		return {
			tabs: [T("main", H(e, ve.has(e) ? u?.chart ?? null : null))],
			activeTab: "main"
		};
	}), y = g(f), S = e(t), C = e(l), A = e(l.find((e) => e.chart === t.chart) ?? u), [re, ie] = _("current-source"), ae = g(re), [j, M] = _({}), N = g(j), [P, oe] = _(le), [F, se] = _(ge), [I] = _(() => a(l));
	p(() => I.replacePatients(l), [I, l]);
	let L = v(I.subscribe, I.getSnapshot, I.getSnapshot), ce = L.templates, R = h(() => [...F, ...Object.entries(ce).map(([e, t]) => ({
		presetKey: e,
		type: "eForm",
		name: t.name,
		version: ""
	}))], [F, ce]), [ue, de] = _(!!n), [me, z] = _(""), B = L.saved, Ce = L.notes, G = g(/* @__PURE__ */ new Map()), K = U(f), q = K.view, Te = j[K.id] ?? V, Ee = E(K), De = Se(f, l, B, Ce, j, re), Oe = e(De), ke = d(() => Se(y.current, C.current, I.getSnapshot().saved, I.getSnapshot().notes, N.current, ae.current), [I, C]), J = d((e, t) => S.current.onAction?.(e, t, !0), [S]), Y = d((e) => {
		y.current = e, m(e);
		let t = U(e).view.patient;
		t && S.current.onChartChange?.(t);
	}, [S]), X = d((e) => {
		let t = y.current;
		Y({
			...t,
			tabs: t.tabs.map((n) => n.id === t.activeTab ? D(n, {
				...n.view,
				...e
			}, ye) : n)
		});
	}, [Y]), Z = d((e, t = y.current.activeTab) => {
		let n = {
			...N.current,
			[t]: {
				...N.current[t] ?? V,
				...e
			}
		};
		N.current = n, M(n);
	}, []);
	p(() => {
		let e = !0;
		if (n) return n().then((t) => {
			e && (se(t), z(""));
		}).catch(() => {
			e && z("The eForm catalogue could not be loaded. Try reopening this stage.");
		}).finally(() => {
			e && de(!1);
		}), () => {
			e = !1;
		};
	}, [n]);
	let Ae = d((e) => {
		Y(k(y.current, `chart-${e}`, H("master-record", e))), X({
			page: "master-record",
			patient: e,
			form: null
		});
	}, [Y, X]), je = g(t.chart);
	p(() => {
		je.current !== t.chart && (je.current = t.chart, t.chart && U(y.current).view.patient !== t.chart && C.current.some((e) => e.chart === t.chart) && Ae(t.chart));
	}, [
		t.chart,
		C,
		Ae
	]);
	let Me = d((e, t, n) => {
		n ? G.current.set(e, {
			form: t,
			submit: n
		}) : G.current.get(e)?.form === t && G.current.delete(e);
	}, []), Ne = d((e) => {
		X({
			page: "eforms",
			form: null
		}), Y(k(y.current, e.id, {
			...H("eforms", e.chart),
			form: e
		}));
		let t = U(y.current);
		X({
			page: "eforms",
			patient: e.chart,
			form: W(t) ?? e
		});
	}, [Y, X]), Pe = d((e) => {
		let t = y.current.tabs;
		return e === "form" ? t.filter((e) => W(e)).sort((e, t) => t.seq - e.seq)[0]?.id : typeof e == "string" && t.some((t) => t.id === e) ? e : void 0;
	}, []), Q = d((e) => {
		let t = y.current, n = ne(t, e);
		if (n === t) return !1;
		G.current.delete(e);
		let r = { ...N.current };
		return delete r[e], N.current = r, M(r), Y(n), !0;
	}, [Y]), Fe = d((e, t, n) => {
		let r = U(y.current);
		r.id === e && r.view.form === t && r.view.patient === t.chart && (I.saveEForm({
			windowId: t.id,
			chart: t.chart,
			presetKey: t.presetKey,
			name: t.name,
			values: n
		}), Q(e) || X({
			page: "eforms",
			form: null
		}), Z({ notice: "eForm saved locally. The previous saved copy is preserved." }), J("host.oscar.submitEForm"));
	}, [
		Q,
		I,
		J,
		Z,
		X
	]), Ie = d(async (e) => {
		let t = S.current.importOscarEForm;
		if (!t) throw Error("ZIP import is available in the Webforms host stage.");
		let n = await t(e);
		I.installTemplate(n, F.map((e) => e.name)), J("host.oscar.importEForm");
	}, [
		I,
		F,
		S,
		J
	]), $ = d(async (e, t = {}) => {
		let n = U(y.current), a = N.current[n.id] ?? V;
		switch (e) {
			case "host.oscar.navigate": {
				if (typeof t.page != "string" || !Object.hasOwn(o, t.page)) return !1;
				let r = t.page, i = ve.has(r) ? n.view.patient ?? A.current?.chart ?? null : null;
				return ve.has(r) && !i ? !1 : (r === "lfp" ? (Y(k(y.current, "billing", H(r))), X({
					page: r,
					patient: null,
					form: null
				})) : r === "manage-eforms" ? (Y(k(y.current, "eform-manager", H(r))), X({
					page: r,
					patient: null,
					form: null
				})) : r === "schedule" || r === "search" ? (Y(k(y.current, "main", H(r))), X({
					page: r,
					patient: null,
					form: null
				})) : r === "echart" ? (Y(k(y.current, `echart-${i}`, H(r, i))), X({
					page: r,
					patient: i,
					form: null
				})) : (n.view.form && Y(k(y.current, `chart-${i}`, H(r, i))), X({
					page: r,
					patient: i,
					form: null
				})), J(e, { page: r }), !0);
			}
			case "host.oscar.selectInterface": return typeof t.interface != "string" || !r.some((e) => e.value === t.interface) ? !1 : (ae.current = t.interface, ie(t.interface), J(e, { interface: t.interface }), !0);
			case "host.oscar.selectSearchMode": return typeof t.mode != "string" || !i.some((e) => e.value === t.mode && !e.disabled) ? !1 : (X({ searchMode: t.mode }), Z({ searched: null }), J(e, { mode: t.mode }), !0);
			case "host.oscar.filterPatients":
			case "host.oscar.search": {
				let n = e === "host.oscar.search" ? "active" : t.status;
				return typeof n != "string" || ![
					"active",
					"inactive",
					"all"
				].includes(n) ? !1 : (X({
					page: "search",
					patient: null,
					form: null,
					patientStatus: n
				}), Z({ searched: t.recent === !0 ? "" : a.query.trim().toLowerCase() }), J(e, e === "host.oscar.filterPatients" ? { status: n } : void 0), !0);
			}
			case "host.oscar.openPatient": {
				let n = t.patient === "active" ? A.current?.chart : t.patient;
				return !_e(n) || !C.current.some((e) => e.chart === n) ? !1 : (Ae(n), J(e, { patient: n }), !0);
			}
			case "host.oscar.openEForm": {
				let r = R.find((e) => e.presetKey === t.form), i = n.view.patient;
				if (!r?.presetKey || !_e(r.presetKey) || !i || n.view.form) return !1;
				let a = y.current.tabs.find((e) => {
					let t = W(e);
					return t?.chart === i && t.presetKey === r.presetKey && !I.getSnapshot().saved.some((e) => e.id === t.id);
				});
				return a ? (Y(te(y.current, a.id)), X({
					page: "eforms",
					patient: i,
					form: W(a)
				})) : Ne({
					id: I.reserveFormId(),
					chart: i,
					presetKey: r.presetKey,
					name: r.name,
					html: I.getSnapshot().templates[r.presetKey]?.html,
					initialValues: {}
				}), J(e, { form: r.presetKey }), !0;
			}
			case "host.oscar.reopenEForm": {
				let r = I.getSnapshot().saved.find((e) => e.id === t.record && e.chart === n.view.patient);
				return !r || n.view.form ? !1 : (Ne({
					id: r.id,
					chart: r.chart,
					presetKey: r.presetKey,
					name: r.name,
					html: I.getSnapshot().templates[r.presetKey]?.html,
					initialValues: r.values
				}), J(e, { record: r.id }), !0);
			}
			case "host.oscar.submitEForm": {
				let e = G.current.get(n.id);
				return e?.form === n.view.form && await e.submit();
			}
			case "host.oscar.closeEForm": return !n.view.form || !Q(n.id) ? !1 : (J(e), !0);
			case "host.oscar.switchBrowserTab": {
				let n = Pe(t.tab);
				return n ? (Y(te(y.current, n)), J(e, { tab: t.tab }), !0) : !1;
			}
			case "host.oscar.closeBrowserTab": {
				let n = Pe(t.tab);
				return !n || !Q(n) ? !1 : (J(e, { tab: t.tab }), !0);
			}
			case "host.oscar.browserBack":
			case "host.oscar.browserForward": {
				let t = ee(n, e === "host.oscar.browserBack" ? -1 : 1);
				return t !== n && (Y({
					...y.current,
					tabs: y.current.tabs.map((e) => e.id === n.id ? t : e)
				}), J(e), !0);
			}
			case "host.oscar.browserReload": {
				let t = n.view.form, r = t ? {
					...t,
					initialValues: I.getSnapshot().saved.find((e) => e.id === t.id)?.values ?? {}
				} : null, i = D(O(n), {
					...n.view,
					form: r
				}, ye);
				return G.current.delete(n.id), Z({ ...V }), Y({
					...y.current,
					tabs: y.current.tabs.map((e) => e.id === n.id ? i : e)
				}), J(e), !0;
			}
			case "host.oscar.saveNote": {
				let t = n.view.patient;
				return n.view.page !== "echart" || !t || !a.note.trim() ? !1 : (I.addNote(t, a.note), Z({ note: "" }), J(e), !0);
			}
			default: return !1;
		}
	}, [
		A,
		Ne,
		R,
		Q,
		Y,
		I,
		Ae,
		J,
		Pe,
		C,
		Z,
		X
	]);
	p(() => {
		s?.({
			perform: $,
			getState: ke
		});
	}, [
		$,
		s,
		ke
	]);
	let Le = JSON.stringify(De);
	p(() => {
		c?.(Oe.current);
	}, [
		c,
		Le,
		Oe
	]);
	let Re = f.tabs.filter((e) => W(e)).sort((e, t) => t.seq - e.seq)[0]?.id;
	return /* @__PURE__ */ b(w, {
		namespace: "host.oscar",
		favicon: "O",
		className: t.className,
		tabs: f.tabs.map((e) => ({
			id: e.id,
			anchorId: e.id === Re ? "form" : e.id,
			title: be(e.view)
		})),
		active: K.id,
		url: xe(q, B),
		canGoBack: Ee.index > 0,
		canGoForward: Ee.index < Ee.entries.length - 1,
		onBack: () => void $("host.oscar.browserBack"),
		onForward: () => void $("host.oscar.browserForward"),
		onReload: () => void $("host.oscar.browserReload"),
		onSwitch: (e) => void $("host.oscar.switchBrowserTab", { tab: e }),
		onClose: (e) => void $("host.oscar.closeBrowserTab", { tab: e }),
		children: /* @__PURE__ */ x(pe, {
			state: De,
			roster: l,
			forms: R,
			savedForms: B,
			notes: Ce,
			note: Te.note,
			query: Te.query,
			searched: Te.searched,
			notice: Te.notice,
			formError: me,
			loadingForms: ue,
			onQuery: (e) => Z({ query: e }),
			onNote: (e) => Z({ note: e }),
			perform: $,
			onImport: t.importOscarEForm ? Ie : void 0,
			children: [q.page === "lfp" && /* @__PURE__ */ b(fe, {
				practice: P,
				update: oe
			}), f.tabs.map((e) => {
				let n = W(e);
				return n && /* @__PURE__ */ b(we, {
					tabId: e.id,
					form: n,
					hidden: e.id !== K.id || !q.form,
					render: t.oscarEFormSlot,
					save: Fe,
					register: Me,
					perform: $
				}, `${e.id}:${e.reload ?? 0}`);
			})]
		})
	});
}
function we({ tabId: e, form: t, hidden: n, render: r, save: i, register: a, perform: o }) {
	let { Button: s } = P(), [c, l] = _(!1), u = d((n) => i(e, t, n), [
		t,
		i,
		e
	]), f = d((n) => {
		a(e, t, n), l(!!n);
	}, [
		t,
		a,
		e
	]), p = {
		chart: t.chart,
		presetKey: t.presetKey,
		formId: t.id,
		html: t.html,
		initialValues: t.initialValues,
		onSubmit: u,
		registerSubmit: f
	};
	return /* @__PURE__ */ x("section", {
		className: "oscar-open-form",
		hidden: n,
		children: [/* @__PURE__ */ x("div", {
			className: "oscar-form-heading",
			children: [/* @__PURE__ */ b("h1", { children: t.name }), /* @__PURE__ */ x("div", { children: [/* @__PURE__ */ b(s, {
				disabled: !c,
				"data-tutorial-id": "host.oscar.submit",
				onClick: () => void o("host.oscar.submitEForm"),
				children: "Save"
			}), /* @__PURE__ */ b(s, {
				"data-tutorial-id": "host.oscar.close",
				onClick: () => void o("host.oscar.closeEForm"),
				children: "Close"
			})] })]
		}), r ? /* @__PURE__ */ b(K, {
			render: r,
			slot: p
		}) : /* @__PURE__ */ b(q, {
			initial: t.initialValues,
			onSubmit: u,
			registerSubmit: f
		})]
	});
}
function K({ render: e, slot: t }) {
	return e(t);
}
function q({ initial: e, onSubmit: t, registerSubmit: n }) {
	let { Input: r, Textarea: i } = P(), [a, o] = _(e.subject?.[0] ?? ""), [s, c] = _(e.reason?.[0] ?? ""), l = d(async () => (t({
		subject: [a],
		reason: [s]
	}), !0), [
		t,
		s,
		a
	]);
	return p(() => (n(l), () => n(null)), [n, l]), /* @__PURE__ */ x("div", {
		className: "oscar-sample-form",
		children: [/* @__PURE__ */ x("label", { children: ["Subject", /* @__PURE__ */ b(r, {
			value: a,
			onChange: (e) => o(e.target.value)
		})] }), /* @__PURE__ */ x("label", { children: ["Reason for visit", /* @__PURE__ */ b(i, {
			value: s,
			onChange: (e) => c(e.target.value)
		})] })]
	});
}
//#endregion
export { Ce as OscarShell, c as oscarHostManifest };
