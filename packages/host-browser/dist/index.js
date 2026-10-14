'use client';
import './browser.css';
import { useId as e, useRef as t } from "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/BrowserFrame.tsx
var i = "host-browser-focus";
function a({ name: e }) {
	return /* @__PURE__ */ n("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ n("path", { d: {
			back: "M19 12H5m7-7-7 7 7 7",
			forward: "M5 12h14m-7-7 7 7-7 7",
			reload: "M20 7v5h-5M20 12a8 8 0 1 0-2 5M20 7l-3-3",
			close: "m6 6 12 12M18 6 6 18",
			lock: "M7 10V7a5 5 0 0 1 10 0v3M6 10h12v11H6Z"
		}[e] })
	});
}
function o({ tabs: o, active: s, url: c, namespace: l, favicon: u = "•", legacyClass: d, className: f, canGoBack: p, canGoForward: m, onBack: h, onForward: g, onReload: _, onSwitch: v, onClose: y, children: b }) {
	let x = t(null), S = e(), C = (e) => `${S}-tab-${e}`, w = (e = "") => `host-browser${e ? `__${e}` : ""}${d ? ` ${d}${e ? `__${e}` : ""}` : ""}`, T = (e) => ({ "data-tutorial-id": `${l}.browser.${e}` });
	function E(e, t) {
		let n = e.key === "ArrowRight" ? (t + 1) % o.length : e.key === "ArrowLeft" ? (t + o.length - 1) % o.length : e.key === "Home" ? 0 : e.key === "End" ? o.length - 1 : null;
		n !== null && (e.preventDefault(), v(o[n].id), x.current?.querySelectorAll("[role=\"tab\"]")[n]?.focus());
	}
	return /* @__PURE__ */ r("div", {
		className: `${w()}${f ? ` ${f}` : ""}`,
		children: [
			/* @__PURE__ */ n("div", {
				ref: x,
				className: w("strip"),
				role: "tablist",
				"aria-label": "Browser tabs",
				children: o.map((e, t) => /* @__PURE__ */ r("div", {
					className: `${w("tab")}${e.id === s ? " is-active" : ""}`,
					children: [/* @__PURE__ */ r("button", {
						type: "button",
						role: "tab",
						id: C(e.id),
						"aria-controls": S,
						"aria-selected": e.id === s,
						tabIndex: e.id === s ? 0 : -1,
						className: `${w("tab-main")} ${i}`,
						title: e.title,
						onClick: () => v(e.id),
						onKeyDown: (e) => E(e, t),
						...T(`tab.${e.anchorId}`),
						children: [/* @__PURE__ */ n("span", {
							className: w("favicon"),
							"aria-hidden": "true",
							children: u
						}), /* @__PURE__ */ n("span", {
							className: w("title"),
							children: e.title
						})]
					}), o.length > 1 && /* @__PURE__ */ n("button", {
						type: "button",
						className: `${w("close")} ${i}`,
						"aria-label": `Close ${e.title}`,
						onClick: () => y(e.id),
						...T(`close.${e.anchorId}`),
						children: /* @__PURE__ */ n(a, { name: "close" })
					})]
				}, e.id))
			}),
			/* @__PURE__ */ r("div", {
				className: w("toolbar"),
				children: [/* @__PURE__ */ r("div", {
					className: w("nav"),
					children: [
						/* @__PURE__ */ n("button", {
							type: "button",
							className: i,
							"aria-label": "Back",
							disabled: !p,
							onClick: h,
							...T("back"),
							children: /* @__PURE__ */ n(a, { name: "back" })
						}),
						/* @__PURE__ */ n("button", {
							type: "button",
							className: i,
							"aria-label": "Forward",
							disabled: !m,
							onClick: g,
							...T("forward"),
							children: /* @__PURE__ */ n(a, { name: "forward" })
						}),
						/* @__PURE__ */ n("button", {
							type: "button",
							className: i,
							"aria-label": "Reload",
							onClick: _,
							...T("reload"),
							children: /* @__PURE__ */ n(a, { name: "reload" })
						})
					]
				}), /* @__PURE__ */ r("div", {
					className: w("omnibox"),
					role: "group",
					"aria-label": "Simulated address",
					children: [/* @__PURE__ */ n(a, { name: "lock" }), /* @__PURE__ */ n("span", { children: c })]
				})]
			}),
			/* @__PURE__ */ n("div", {
				className: w("page"),
				id: S,
				role: "tabpanel",
				"aria-labelledby": C(s),
				children: b
			})
		]
	});
}
//#endregion
//#region src/navigation.ts
function s(e, t, n = null, r = 0) {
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
function c(e) {
	return e.history ?? {
		entries: [e.view],
		index: 0
	};
}
function l(e, t, n) {
	let r = c(e);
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
function u(e, t) {
	let n = c(e), r = n.index + t;
	return r < 0 || r >= n.entries.length ? e : {
		...e,
		view: n.entries[r],
		history: {
			...n,
			index: r
		}
	};
}
function d(e) {
	return {
		...e,
		reload: (e.reload ?? 0) + 1
	};
}
function f(e, t, n) {
	if (e.tabs.some((e) => e.id === t)) return {
		...e,
		activeTab: t
	};
	let r = e.tabs.findIndex((t) => t.id === e.activeTab) + 1;
	for (; e.tabs[r]?.opener === e.activeTab;) r += 1;
	let i = s(t, n, e.activeTab, Math.max(0, ...e.tabs.map((e) => e.seq)) + 1);
	return {
		tabs: [
			...e.tabs.slice(0, r),
			i,
			...e.tabs.slice(r)
		],
		activeTab: t
	};
}
function p(e, t) {
	return e.tabs.some((e) => e.id === t) ? {
		...e,
		activeTab: t
	} : e;
}
function m(e, t) {
	let n = e.tabs.findIndex((e) => e.id === t);
	if (n < 0 || e.tabs.length < 2) return e;
	let r = e.tabs.filter((e) => e.id !== t), i = r.find((t) => t.id === e.tabs[n].opener) ?? r[n] ?? r[n - 1];
	return {
		tabs: r,
		activeTab: t === e.activeTab ? i.id : e.activeTab
	};
}
//#endregion
export { o as BrowserFrame, m as closeTab, s as createTab, c as historyOf, f as openTab, d as reloadTab, p as switchTab, u as travelTab, l as updateTab };
