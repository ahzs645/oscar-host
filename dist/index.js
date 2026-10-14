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
function ee(e, t, n) {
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
function te(e, t) {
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
function ne(e) {
	return {
		...e,
		reload: (e.reload ?? 0) + 1
	};
}
function D(e, t, n) {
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
function re(e, t) {
	return e.tabs.some((e) => e.id === t) ? {
		...e,
		activeTab: t
	} : e;
}
function ie(e, t) {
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
var O = ({ variant: e, size: t, className: n = "", type: r = "button", ...i }) => /* @__PURE__ */ b("button", {
	type: r,
	className: `oscar-control ${n}`,
	...i
}), ae = u((e, t) => /* @__PURE__ */ b("input", {
	...e,
	ref: t,
	className: `oscar-control ${e.className ?? ""}`
})), oe = (e) => /* @__PURE__ */ b("textarea", {
	...e,
	className: `oscar-control ${e.className ?? ""}`
});
function k(e) {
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
		children: [/* @__PURE__ */ x(O, {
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
			children: e.options.map((t, n) => /* @__PURE__ */ b(O, {
				role: "option",
				"aria-selected": e.value === t.value,
				disabled: t.disabled,
				onClick: () => s(n),
				children: t.label
			}, t.value))
		})]
	});
}
var A = {
	Button: O,
	Input: ae,
	Textarea: oe,
	Select: k
}, j = l(A);
function M({ value: e, children: t }) {
	return /* @__PURE__ */ b(j.Provider, {
		value: e ?? A,
		children: t
	});
}
var N = () => f(j);
//#endregion
//#region src/host/Interface.tsx
function se(e) {
	let { Button: a, Input: s, Textarea: c, Select: l } = N(), { state: u, roster: d, perform: f } = e, p = u.page, m = d.find((e) => e.chart === u.patient), h = u.interface === "classic-2026-01-16", g = (e) => `${e.last}, ${e.first}${e.middle ? ` ${e.middle}` : ""}`, _ = (e) => e?.replaceAll(".", "-") || "—", v = (e, t = o[e]) => /* @__PURE__ */ b(a, {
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
							h && S("Billing"),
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
								/* @__PURE__ */ b("span", { children: "Sample appointments" })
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
								].includes(e.id)).map((e) => /* @__PURE__ */ b(F, {
									title: e.title,
									fields: ce(m, e.id)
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
									].map((e) => /* @__PURE__ */ b(F, {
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
				p === "manage-eforms" && /* @__PURE__ */ b(P, {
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
function P({ forms: e, onImport: t }) {
	let { Button: n, Input: r } = N(), i = g(null), [a, o] = _(null), [s, c] = _(!1), [l, u] = _(""), [d, f] = _(""), p = async () => {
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
function F({ title: e, fields: t }) {
	return /* @__PURE__ */ x("section", {
		className: "oscar-demographic-panel",
		children: [/* @__PURE__ */ b("h2", { children: e }), /* @__PURE__ */ b("dl", { children: Object.entries(t).map(([e, t]) => /* @__PURE__ */ x("div", { children: [/* @__PURE__ */ x("dt", { children: [e, ":"] }), /* @__PURE__ */ b("dd", { children: t || "—" })] }, e)) })]
	});
}
function ce(e, t) {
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
var le = [{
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
}], ue = [{
	presetKey: s,
	type: "eForm",
	name: "Training intake",
	version: ""
}], I = {
	query: "",
	searched: null,
	note: "",
	notice: ""
}, de = (e) => typeof e == "string" && /^[a-z0-9][a-z0-9_-]*$/i.test(e), L = /* @__PURE__ */ new Set([
	"master-record",
	"echart",
	"eforms",
	"add-eform"
]), fe = (e) => `${e.page}:${e.patient ?? ""}:${e.form?.id ?? ""}`, R = (e, t = null) => ({
	page: e,
	patient: t,
	form: null,
	searchMode: "name",
	patientStatus: "active"
}), z = (e) => e.tabs.find((t) => t.id === e.activeTab);
function B(e) {
	return e.view.form ?? E(e).entries.findLast((e) => e.form)?.form ?? null;
}
function pe(e) {
	return `${e.form?.name ?? o[e.page]}${e.patient ? ` (${e.patient})` : ""} | OSCAR`;
}
function me(e, t) {
	let n = encodeURIComponent(e.patient ?? "");
	return `oscar.training.invalid/carlos/${e.form ? t.some((t) => t.id === e.form.id) ? `eform/efmshowform_data?fdid=${encodeURIComponent(e.form.id)}` : `eform/efmformadd_data?demographic_no=${n}&fid=${encodeURIComponent(e.form.presetKey)}` : e.page === "schedule" ? "provider/providercontrol.jsp?displaymode=day" : e.page === "search" ? "demographic/search.jsp" : e.page === "manage-eforms" ? "eform/efmformmanager" : e.page === "master-record" ? `demographic/demographiccontrol.jsp?displaymode=edit&demographic_no=${n}` : e.page === "echart" ? `oscarEncounter/IncomingEncounter.do?demographicNo=${n}` : `${e.page === "add-eform" ? "eform/efmformslistadd.jsp" : "eform/efmpatientformlist.jsp"}?demographic_no=${n}`}`;
}
function he(e, t, r, i, a, o) {
	let s = z(e), c = s.view, l = a[s.id] ?? I, u = E(s);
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
function V(e) {
	return /* @__PURE__ */ b(M, {
		value: e.ui,
		children: /* @__PURE__ */ b(ge, { ...e })
	});
}
function ge(t) {
	let { loadEncounterForms: n, onReady: s, onStateChange: c } = t, l = t.patients ?? le, u = l.find((e) => e.chart === t.chart) ?? l[0], [f, m] = _(() => {
		let e = t.fixture && Object.hasOwn(o, t.fixture) ? t.fixture : "schedule";
		return {
			tabs: [T("main", R(e, L.has(e) ? u?.chart ?? null : null))],
			activeTab: "main"
		};
	}), y = g(f), x = e(t), S = e(l), C = e(l.find((e) => e.chart === t.chart) ?? u), [O, ae] = _("current-source"), oe = g(O), [k, A] = _({}), j = g(k), [M, N] = _(ue), [P] = _(() => a(l));
	p(() => P.replacePatients(l), [P, l]);
	let F = v(P.subscribe, P.getSnapshot, P.getSnapshot), ce = F.templates, V = h(() => [...M, ...Object.entries(ce).map(([e, t]) => ({
		presetKey: e,
		type: "eForm",
		name: t.name,
		version: ""
	}))], [M, ce]), [ge, ve] = _(!!n), [ye, be] = _(""), H = F.saved, xe = F.notes, U = g(/* @__PURE__ */ new Map()), W = z(f), Se = W.view, G = k[W.id] ?? I, Ce = E(W), we = he(f, l, H, xe, k, O), Te = e(we), Ee = d(() => he(y.current, S.current, P.getSnapshot().saved, P.getSnapshot().notes, j.current, oe.current), [P, S]), K = d((e, t) => x.current.onAction?.(e, t, !0), [x]), q = d((e) => {
		y.current = e, m(e);
		let t = z(e).view.patient;
		t && x.current.onChartChange?.(t);
	}, [x]), J = d((e) => {
		let t = y.current;
		q({
			...t,
			tabs: t.tabs.map((n) => n.id === t.activeTab ? ee(n, {
				...n.view,
				...e
			}, fe) : n)
		});
	}, [q]), Y = d((e, t = y.current.activeTab) => {
		let n = {
			...j.current,
			[t]: {
				...j.current[t] ?? I,
				...e
			}
		};
		j.current = n, A(n);
	}, []);
	p(() => {
		let e = !0;
		if (n) return n().then((t) => {
			e && (N(t), be(""));
		}).catch(() => {
			e && be("The eForm catalogue could not be loaded. Try reopening this stage.");
		}).finally(() => {
			e && ve(!1);
		}), () => {
			e = !1;
		};
	}, [n]);
	let X = d((e) => {
		q(D(y.current, `chart-${e}`, R("master-record", e))), J({
			page: "master-record",
			patient: e,
			form: null
		});
	}, [q, J]), De = g(t.chart);
	p(() => {
		De.current !== t.chart && (De.current = t.chart, t.chart && z(y.current).view.patient !== t.chart && S.current.some((e) => e.chart === t.chart) && X(t.chart));
	}, [
		t.chart,
		S,
		X
	]);
	let Oe = d((e, t, n) => {
		n ? U.current.set(e, {
			form: t,
			submit: n
		}) : U.current.get(e)?.form === t && U.current.delete(e);
	}, []), ke = d((e) => {
		J({
			page: "eforms",
			form: null
		}), q(D(y.current, e.id, {
			...R("eforms", e.chart),
			form: e
		}));
		let t = z(y.current);
		J({
			page: "eforms",
			patient: e.chart,
			form: B(t) ?? e
		});
	}, [q, J]), Z = d((e) => {
		let t = y.current.tabs;
		return e === "form" ? t.filter((e) => B(e)).sort((e, t) => t.seq - e.seq)[0]?.id : typeof e == "string" && t.some((t) => t.id === e) ? e : void 0;
	}, []), Q = d((e) => {
		let t = y.current, n = ie(t, e);
		if (n === t) return !1;
		U.current.delete(e);
		let r = { ...j.current };
		return delete r[e], j.current = r, A(r), q(n), !0;
	}, [q]), Ae = d((e, t, n) => {
		let r = z(y.current);
		r.id === e && r.view.form === t && r.view.patient === t.chart && (P.saveEForm({
			windowId: t.id,
			chart: t.chart,
			presetKey: t.presetKey,
			name: t.name,
			values: n
		}), Q(e) || J({
			page: "eforms",
			form: null
		}), Y({ notice: "eForm saved locally. The previous saved copy is preserved." }), K("host.oscar.submitEForm"));
	}, [
		Q,
		P,
		K,
		Y,
		J
	]), je = d(async (e) => {
		let t = x.current.importOscarEForm;
		if (!t) throw Error("ZIP import is available in the Webforms host stage.");
		let n = await t(e);
		P.installTemplate(n, M.map((e) => e.name)), K("host.oscar.importEForm");
	}, [
		P,
		M,
		x,
		K
	]), $ = d(async (e, t = {}) => {
		let n = z(y.current), a = j.current[n.id] ?? I;
		switch (e) {
			case "host.oscar.navigate": {
				if (typeof t.page != "string" || !Object.hasOwn(o, t.page)) return !1;
				let r = t.page, i = L.has(r) ? n.view.patient ?? C.current?.chart ?? null : null;
				return L.has(r) && !i ? !1 : (r === "manage-eforms" ? (q(D(y.current, "eform-manager", R(r))), J({
					page: r,
					patient: null,
					form: null
				})) : r === "schedule" || r === "search" ? (q(D(y.current, "main", R(r))), J({
					page: r,
					patient: null,
					form: null
				})) : r === "echart" ? (q(D(y.current, `echart-${i}`, R(r, i))), J({
					page: r,
					patient: i,
					form: null
				})) : (n.view.form && q(D(y.current, `chart-${i}`, R(r, i))), J({
					page: r,
					patient: i,
					form: null
				})), K(e, { page: r }), !0);
			}
			case "host.oscar.selectInterface": return typeof t.interface != "string" || !r.some((e) => e.value === t.interface) ? !1 : (oe.current = t.interface, ae(t.interface), K(e, { interface: t.interface }), !0);
			case "host.oscar.selectSearchMode": return typeof t.mode != "string" || !i.some((e) => e.value === t.mode && !e.disabled) ? !1 : (J({ searchMode: t.mode }), Y({ searched: null }), K(e, { mode: t.mode }), !0);
			case "host.oscar.filterPatients":
			case "host.oscar.search": {
				let n = e === "host.oscar.search" ? "active" : t.status;
				return typeof n != "string" || ![
					"active",
					"inactive",
					"all"
				].includes(n) ? !1 : (J({
					page: "search",
					patient: null,
					form: null,
					patientStatus: n
				}), Y({ searched: t.recent === !0 ? "" : a.query.trim().toLowerCase() }), K(e, e === "host.oscar.filterPatients" ? { status: n } : void 0), !0);
			}
			case "host.oscar.openPatient": {
				let n = t.patient === "active" ? C.current?.chart : t.patient;
				return !de(n) || !S.current.some((e) => e.chart === n) ? !1 : (X(n), K(e, { patient: n }), !0);
			}
			case "host.oscar.openEForm": {
				let r = V.find((e) => e.presetKey === t.form), i = n.view.patient;
				if (!r?.presetKey || !de(r.presetKey) || !i || n.view.form) return !1;
				let a = y.current.tabs.find((e) => {
					let t = B(e);
					return t?.chart === i && t.presetKey === r.presetKey && !P.getSnapshot().saved.some((e) => e.id === t.id);
				});
				return a ? (q(re(y.current, a.id)), J({
					page: "eforms",
					patient: i,
					form: B(a)
				})) : ke({
					id: P.reserveFormId(),
					chart: i,
					presetKey: r.presetKey,
					name: r.name,
					html: P.getSnapshot().templates[r.presetKey]?.html,
					initialValues: {}
				}), K(e, { form: r.presetKey }), !0;
			}
			case "host.oscar.reopenEForm": {
				let r = P.getSnapshot().saved.find((e) => e.id === t.record && e.chart === n.view.patient);
				return !r || n.view.form ? !1 : (ke({
					id: r.id,
					chart: r.chart,
					presetKey: r.presetKey,
					name: r.name,
					html: P.getSnapshot().templates[r.presetKey]?.html,
					initialValues: r.values
				}), K(e, { record: r.id }), !0);
			}
			case "host.oscar.submitEForm": {
				let e = U.current.get(n.id);
				return e?.form === n.view.form && await e.submit();
			}
			case "host.oscar.closeEForm": return !n.view.form || !Q(n.id) ? !1 : (K(e), !0);
			case "host.oscar.switchBrowserTab": {
				let n = Z(t.tab);
				return n ? (q(re(y.current, n)), K(e, { tab: t.tab }), !0) : !1;
			}
			case "host.oscar.closeBrowserTab": {
				let n = Z(t.tab);
				return !n || !Q(n) ? !1 : (K(e, { tab: t.tab }), !0);
			}
			case "host.oscar.browserBack":
			case "host.oscar.browserForward": {
				let t = te(n, e === "host.oscar.browserBack" ? -1 : 1);
				return t !== n && (q({
					...y.current,
					tabs: y.current.tabs.map((e) => e.id === n.id ? t : e)
				}), K(e), !0);
			}
			case "host.oscar.browserReload": {
				let t = n.view.form, r = t ? {
					...t,
					initialValues: P.getSnapshot().saved.find((e) => e.id === t.id)?.values ?? {}
				} : null, i = ee(ne(n), {
					...n.view,
					form: r
				}, fe);
				return U.current.delete(n.id), Y({ ...I }), q({
					...y.current,
					tabs: y.current.tabs.map((e) => e.id === n.id ? i : e)
				}), K(e), !0;
			}
			case "host.oscar.saveNote": {
				let t = n.view.patient;
				return n.view.page !== "echart" || !t || !a.note.trim() ? !1 : (P.addNote(t, a.note), Y({ note: "" }), K(e), !0);
			}
			default: return !1;
		}
	}, [
		C,
		ke,
		V,
		Q,
		q,
		P,
		X,
		K,
		Z,
		S,
		Y,
		J
	]);
	p(() => {
		s?.({
			perform: $,
			getState: Ee
		});
	}, [
		$,
		s,
		Ee
	]);
	let Me = JSON.stringify(we);
	p(() => {
		c?.(Te.current);
	}, [
		c,
		Me,
		Te
	]);
	let Ne = f.tabs.filter((e) => B(e)).sort((e, t) => t.seq - e.seq)[0]?.id;
	return /* @__PURE__ */ b(w, {
		namespace: "host.oscar",
		favicon: "O",
		className: t.className,
		tabs: f.tabs.map((e) => ({
			id: e.id,
			anchorId: e.id === Ne ? "form" : e.id,
			title: pe(e.view)
		})),
		active: W.id,
		url: me(Se, H),
		canGoBack: Ce.index > 0,
		canGoForward: Ce.index < Ce.entries.length - 1,
		onBack: () => void $("host.oscar.browserBack"),
		onForward: () => void $("host.oscar.browserForward"),
		onReload: () => void $("host.oscar.browserReload"),
		onSwitch: (e) => void $("host.oscar.switchBrowserTab", { tab: e }),
		onClose: (e) => void $("host.oscar.closeBrowserTab", { tab: e }),
		children: /* @__PURE__ */ b(se, {
			state: we,
			roster: l,
			forms: V,
			savedForms: H,
			notes: xe,
			note: G.note,
			query: G.query,
			searched: G.searched,
			notice: G.notice,
			formError: ye,
			loadingForms: ge,
			onQuery: (e) => Y({ query: e }),
			onNote: (e) => Y({ note: e }),
			perform: $,
			onImport: t.importOscarEForm ? je : void 0,
			children: f.tabs.map((e) => {
				let n = B(e);
				return n && /* @__PURE__ */ b(_e, {
					tabId: e.id,
					form: n,
					hidden: e.id !== W.id || !Se.form,
					render: t.oscarEFormSlot,
					save: Ae,
					register: Oe,
					perform: $
				}, `${e.id}:${e.reload ?? 0}`);
			})
		})
	});
}
function _e({ tabId: e, form: t, hidden: n, render: r, save: i, register: a, perform: o }) {
	let { Button: s } = N(), [c, l] = _(!1), u = d((n) => i(e, t, n), [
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
		}), r ? /* @__PURE__ */ b(ve, {
			render: r,
			slot: p
		}) : /* @__PURE__ */ b(ye, {
			initial: t.initialValues,
			onSubmit: u,
			registerSubmit: f
		})]
	});
}
function ve({ render: e, slot: t }) {
	return e(t);
}
function ye({ initial: e, onSubmit: t, registerSubmit: n }) {
	let { Input: r, Textarea: i } = N(), [a, o] = _(e.subject?.[0] ?? ""), [s, c] = _(e.reason?.[0] ?? ""), l = d(async () => (t({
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
export { V as OscarShell, c as oscarHostManifest };
