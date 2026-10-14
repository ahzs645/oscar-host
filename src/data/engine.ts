import type { HostOscarEFormTemplate, HostOscarEFormValues, HostPatient } from '../host/types';
import { matchesOscarPatient } from '../host/interface-evidence';

export interface OscarSavedForm { id: string; chart: string; presetKey: string; name: string; subject: string; date: string; values: HostOscarEFormValues }
export interface OscarDataState { saved: OscarSavedForm[]; templates: Record<string, HostOscarEFormTemplate>; notes: Record<string, string[]> }

/** Reviewed in-memory workflow model, not generated SQL/database emulation. */
export function createOscarDataEngine(initialPatients: HostPatient[]) {
  let patients = structuredClone(initialPatients);
  let sequence = 0;
  let state: OscarDataState = { saved: [], templates: {}, notes: {} };
  const listeners = new Set<() => void>();
  const commit = (next: OscarDataState) => { state = next; listeners.forEach(listener => listener()); };
  const requirePatient = (chart: string) => { if (!patients.some(patient => patient.chart === chart)) throw new Error('Unknown synthetic patient.'); };
  const reserveFormId = () => { let id: string; do { id = `eform-${++sequence}`; } while (state.saved.some(record => record.id === id)); return id; };
  return {
    getSnapshot: () => state,
    subscribe: (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    replacePatients: (next: HostPatient[]) => { patients = structuredClone(next); },
    queryPatients: ({ query = '', mode = 'name', status = 'active' } = {}) => structuredClone(patients.filter(patient => matchesOscarPatient(patient, query, mode, status))),
    getPatient: (chart: string) => structuredClone(patients.find(patient => patient.chart === chart) ?? null),
    listSavedForms: (chart: string) => structuredClone(state.saved.filter(record => record.chart === chart)),
    getSavedForm: (chart: string, id: string) => structuredClone(state.saved.find(record => record.chart === chart && record.id === id) ?? null),
    reserveFormId,
    saveEForm(input: { windowId: string; chart: string; presetKey: string; name: string; values: HostOscarEFormValues }) {
      requirePatient(input.chart);
      const id = state.saved.some(record => record.id === input.windowId) ? reserveFormId() : input.windowId;
      const record: OscarSavedForm = { id, chart: input.chart, presetKey: input.presetKey, name: input.name, date: new Date().toISOString(), subject: input.values.subject?.[0] ?? '', values: structuredClone(input.values) };
      commit({ ...state, saved: [...state.saved, record] });
      return structuredClone(record);
    },
    installTemplate(template: HostOscarEFormTemplate, reservedNames: string[] = []) {
      if (reservedNames.includes(template.name) || Object.values(state.templates).some(item => item.name === template.name || item.htmlFilename === template.htmlFilename)) {
        throw new Error('An eForm with this name or HTML filename is already installed. Import a package with a new name and filename.');
      }
      const id = `imported-${crypto.randomUUID()}`;
      commit({ ...state, templates: { ...state.templates, [id]: structuredClone(template) } }); return id;
    },
    getTemplate: (id: string) => structuredClone(state.templates[id] ?? null),
    listNotes: (chart: string) => [...(state.notes[chart] ?? [])],
    addNote(chart: string, text: string) { requirePatient(chart); if (!text.trim()) return; commit({ ...state, notes: { ...state.notes, [chart]: [...(state.notes[chart] ?? []), text] } }); },
  };
}
export type OscarDataEngine = ReturnType<typeof createOscarDataEngine>;
