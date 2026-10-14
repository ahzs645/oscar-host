import { t as e } from "./upstream.generated-CRGBj90H.js";
//#region src/host/interface-evidence.ts
var t = [{
	value: "current-source",
	label: "Current CARLOS source (inferred)"
}, {
	value: "classic-2026-01-16",
	label: "Classic · screenshots Jan 16, 2026"
}], n = e.searchModes.map((e) => ({
	value: e.value ?? e.sourceValue,
	label: e.label,
	disabled: e.value === null
}));
function r(e, t, n, r) {
	let i = !e.status || e.status === "A" || e.status === "AC";
	return r === "active" && !i || r === "inactive" && i ? !1 : (n === "phone" ? [
		e.home,
		e.cell,
		e.work
	].join(" ") : n === "dob" ? e.dob?.replaceAll(".", "-") ?? "" : n === "address" ? [
		e.address,
		e.address2,
		e.city,
		e.postal
	].join(" ") : n === "hin" ? e.bchn ?? e.insurance ?? "" : n === "chart" || n === "demographic" ? e.chart : [
		e.last,
		e.first,
		e.middle
	].join(" ")).toLowerCase().includes(t.trim().toLowerCase());
}
//#endregion
//#region src/data/engine.ts
function i(e) {
	let t = structuredClone(e), n = 0, i = {
		saved: [],
		templates: {},
		notes: {}
	}, a = /* @__PURE__ */ new Set(), o = (e) => {
		i = e, a.forEach((e) => e());
	}, s = (e) => {
		if (!t.some((t) => t.chart === e)) throw Error("Unknown synthetic patient.");
	}, c = () => {
		let e;
		do
			e = `eform-${++n}`;
		while (i.saved.some((t) => t.id === e));
		return e;
	};
	return {
		getSnapshot: () => i,
		subscribe: (e) => (a.add(e), () => {
			a.delete(e);
		}),
		replacePatients: (e) => {
			t = structuredClone(e);
		},
		queryPatients: ({ query: e = "", mode: n = "name", status: i = "active" } = {}) => structuredClone(t.filter((t) => r(t, e, n, i))),
		getPatient: (e) => structuredClone(t.find((t) => t.chart === e) ?? null),
		listSavedForms: (e) => structuredClone(i.saved.filter((t) => t.chart === e)),
		getSavedForm: (e, t) => structuredClone(i.saved.find((n) => n.chart === e && n.id === t) ?? null),
		reserveFormId: c,
		saveEForm(e) {
			s(e.chart);
			let t = {
				id: i.saved.some((t) => t.id === e.windowId) ? c() : e.windowId,
				chart: e.chart,
				presetKey: e.presetKey,
				name: e.name,
				date: (/* @__PURE__ */ new Date()).toISOString(),
				subject: e.values.subject?.[0] ?? "",
				values: structuredClone(e.values)
			};
			return o({
				...i,
				saved: [...i.saved, t]
			}), structuredClone(t);
		},
		installTemplate(e, t = []) {
			if (t.includes(e.name) || Object.values(i.templates).some((t) => t.name === e.name || t.htmlFilename === e.htmlFilename)) throw Error("An eForm with this name or HTML filename is already installed. Import a package with a new name and filename.");
			let n = `imported-${crypto.randomUUID()}`;
			return o({
				...i,
				templates: {
					...i.templates,
					[n]: structuredClone(e)
				}
			}), n;
		},
		getTemplate: (e) => structuredClone(i.templates[e] ?? null),
		listNotes: (e) => [...i.notes[e] ?? []],
		addNote(e, t) {
			s(e), t.trim() && o({
				...i,
				notes: {
					...i.notes,
					[e]: [...i.notes[e] ?? [], t]
				}
			});
		}
	};
}
//#endregion
export { r as i, t as n, n as r, i as t };
