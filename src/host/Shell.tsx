'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { BrowserFrame, createTab, openTab, closeTab, switchTab, updateTab, travelTab, reloadTab, historyOf, type BrowserState, type BrowserTab } from '@webforms/host-browser';
import { useLatestRef } from './use-latest-ref';
import { OscarUiProvider, useOscarUi } from './ui';
import { createOscarDataEngine, type OscarSavedForm } from '../data/engine';
import type { HostEncounterForm, HostOscarEFormSlot, HostOscarEFormValues, HostPatient, HostRecord, HostShellProps } from './types';
import { OSCAR_PAGES, OSCAR_TRAINING_FORM, type OscarPage } from './manifest';
import { LfpPractice } from './LfpPractice';
import { initialPractice } from './lfp';
import { OscarInterface } from './Interface';
import { matchesOscarPatient, OSCAR_INTERFACE_VERSIONS, OSCAR_SEARCH_MODES } from './interface-evidence';
import './oscar.css';
import './upstream.generated.css';

const SAMPLE_PATIENTS: HostPatient[] = [
  { chart: 'oscar-1001', first: 'Alex', last: 'Training', dob: '1984.06.15', gender: 'F', home: '250-555-0101', address: '100 Example Street', city: 'Prince George', province: 'BC', postal: 'V2L 0A1' },
  { chart: 'oscar-1002', first: 'Sam', last: 'Example', dob: '1968.02.03', gender: 'M', home: '250-555-0102' },
];
const SAMPLE_FORMS: HostEncounterForm[] = [{ presetKey: OSCAR_TRAINING_FORM, type: 'eForm', name: 'Training intake', version: '' }];
type SavedForm = OscarSavedForm;
type OpenForm = { id: string; chart: string; presetKey: string; name: string; html?: string; initialValues: HostOscarEFormValues };
type View = { page: OscarPage; patient: string | null; form: OpenForm | null; searchMode: string; patientStatus: string };
type Draft = { query: string; searched: string | null; note: string; notice: string };
const EMPTY_DRAFT: Draft = { query: '', searched: null, note: '', notice: '' };
const slug = (value: unknown): value is string => typeof value === 'string' && /^[a-z0-9][a-z0-9_-]*$/i.test(value);
const patientPages = new Set<OscarPage>(['master-record', 'echart', 'eforms', 'add-eform']);
const routeKey = (view: View) => `${view.page}:${view.patient ?? ''}:${view.form?.id ?? ''}`;
const viewFor = (page: OscarPage, patient: string | null = null): View => ({ page, patient, form: null, searchMode: 'name', patientStatus: 'active' });
const activeTab = (browser: BrowserState<View>) => browser.tabs.find(tab => tab.id === browser.activeTab)!;
function formFor(tab: BrowserTab<View>) { return tab.view.form ?? historyOf(tab).entries.findLast(view => view.form)?.form ?? null; }
function titleFor(view: View) { return `${view.form?.name ?? OSCAR_PAGES[view.page]}${view.patient ? ` (${view.patient})` : ''} | OSCAR`; }
function urlFor(view: View, saved: SavedForm[]) {
  const chart = encodeURIComponent(view.patient ?? '');
  const route = view.form ? (saved.some(record => record.id === view.form!.id) ? `eform/efmshowform_data?fdid=${encodeURIComponent(view.form.id)}` : `eform/efmformadd_data?demographic_no=${chart}&fid=${encodeURIComponent(view.form.presetKey)}`)
    : view.page === 'lfp' ? 'training/lfp-practice-day'
    : view.page === 'schedule' ? 'provider/providercontrol.jsp?displaymode=day'
      : view.page === 'search' ? 'demographic/search.jsp'
        : view.page === 'manage-eforms' ? 'eform/efmformmanager'
        : view.page === 'master-record' ? `demographic/demographiccontrol.jsp?displaymode=edit&demographic_no=${chart}`
          : view.page === 'echart' ? `oscarEncounter/IncomingEncounter.do?demographicNo=${chart}`
            : `${view.page === 'add-eform' ? 'eform/efmformslistadd.jsp' : 'eform/efmpatientformlist.jsp'}?demographic_no=${chart}`;
  return `oscar.training.invalid/carlos/${route}`;
}

function snapshotOf(browser: BrowserState<View>, roster: HostPatient[], saved: SavedForm[], notes: Record<string, string[]>, drafts: Record<string, Draft>, appearance: string): HostRecord {
  const tab = activeTab(browser);
  const view = tab.view;
  const draft = drafts[tab.id] ?? EMPTY_DRAFT;
  const history = historyOf(tab);
  return {
    page: view.page, patient: view.patient, patientBanner: !!view.patient, form: view.form?.presetKey ?? null,
    saved: saved.filter(item => item.chart === view.patient).length, notes: view.patient ? (notes[view.patient] ?? []).length : 0,
    searchResults: draft.searched === null ? 0 : roster.filter(item => matchesOscarPatient(item, draft.searched!, view.searchMode, view.patientStatus)).length,
    interface: appearance, searchMode: view.searchMode, patientStatus: view.patientStatus,
    browserTab: tab.id, browserTabs: browser.tabs.length, browserCanGoBack: history.index > 0, browserCanGoForward: history.index < history.entries.length - 1,
  };
}

/** Browser views are local; records are shared across tabs and never enter tutorial telemetry. */
export function OscarShell(props: HostShellProps) {
  return <OscarUiProvider value={props.ui}><OscarShellBody {...props} /></OscarUiProvider>;
}
function OscarShellBody(props: HostShellProps) {
  const { loadEncounterForms, onReady, onStateChange } = props;
  const roster = props.patients ?? SAMPLE_PATIENTS;
  const first = roster.find(patient => patient.chart === props.chart) ?? roster[0];
  const [browser, setBrowser] = useState<BrowserState<View>>(() => {
    const page = props.fixture && Object.hasOwn(OSCAR_PAGES, props.fixture) ? props.fixture as OscarPage : 'schedule';
    return { tabs: [createTab('main', viewFor(page, patientPages.has(page) ? first?.chart ?? null : null))], activeTab: 'main' };
  });
  const browserRef = useRef(browser);
  const propsRef = useLatestRef(props);
  const rosterRef = useLatestRef(roster);
  const activeRef = useLatestRef(roster.find(item => item.chart === props.chart) ?? first);
  const [appearance, setAppearance] = useState('current-source');
  const appearanceRef = useRef(appearance);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const draftsRef = useRef(drafts);
  const [practice, setPractice] = useState(initialPractice);
  const [forms, setForms] = useState(SAMPLE_FORMS);
  const [engine] = useState(() => createOscarDataEngine(roster));
  useEffect(() => engine.replacePatients(roster), [engine, roster]);
  const data = useSyncExternalStore(engine.subscribe, engine.getSnapshot, engine.getSnapshot);
  const imported = data.templates;
  const catalogue = useMemo(() => [...forms, ...Object.entries(imported).map(([presetKey, template]) => ({ presetKey, type: 'eForm', name: template.name, version: '' }))], [forms, imported]);
  const [loadingForms, setLoadingForms] = useState(!!loadEncounterForms);
  const [formError, setFormError] = useState('');
  const savedForms = data.saved;
  const notes = data.notes;
  const submits = useRef(new Map<string, { form: OpenForm; submit: () => Promise<boolean> }>());
  const tab = activeTab(browser);
  const view = tab.view;
  const draft = drafts[tab.id] ?? EMPTY_DRAFT;
  const history = historyOf(tab);
  const snapshot = snapshotOf(browser, roster, savedForms, notes, drafts, appearance);
  const snapshotRef = useLatestRef(snapshot);
  const getState = useCallback(() => snapshotOf(browserRef.current, rosterRef.current,
    engine.getSnapshot().saved, engine.getSnapshot().notes, draftsRef.current, appearanceRef.current), [engine, rosterRef]);
  const report = useCallback((id: string, payload?: HostRecord) => propsRef.current.onAction?.(id, payload, true), [propsRef]);
  const commit = useCallback((next: BrowserState<View>) => {
    browserRef.current = next; setBrowser(next);
    const selected = activeTab(next).view.patient;
    if (selected) propsRef.current.onChartChange?.(selected);
  }, [propsRef]);
  const updateView = useCallback((patch: Partial<View>) => {
    const was = browserRef.current;
    commit({ ...was, tabs: was.tabs.map(entry => entry.id === was.activeTab ? updateTab(entry, { ...entry.view, ...patch }, routeKey) : entry) });
  }, [commit]);
  const updateDraft = useCallback((patch: Partial<Draft>, id = browserRef.current.activeTab) => {
    const next = { ...draftsRef.current, [id]: { ...(draftsRef.current[id] ?? EMPTY_DRAFT), ...patch } };
    draftsRef.current = next; setDrafts(next);
  }, []);

  useEffect(() => {
    let live = true;
    if (!loadEncounterForms) return;
    loadEncounterForms().then(loaded => { if (live) { setForms(loaded); setFormError(''); } })
      .catch(() => { if (live) setFormError('The eForm catalogue could not be loaded. Try reopening this stage.'); })
      .finally(() => { if (live) setLoadingForms(false); });
    return () => { live = false; };
  }, [loadEncounterForms]);

  const openPatient = useCallback((chart: string) => {
    commit(openTab(browserRef.current, `chart-${chart}`, viewFor('master-record', chart)));
    updateView({ page: 'master-record', patient: chart, form: null });
  }, [commit, updateView]);
  // A scenario selected outside the emulator opens its own chart. Other windows retain their patient.
  const previousChart = useRef(props.chart);
  useEffect(() => {
    if (previousChart.current === props.chart) return;
    previousChart.current = props.chart;
    if (props.chart && activeTab(browserRef.current).view.patient !== props.chart && rosterRef.current.some(item => item.chart === props.chart)) openPatient(props.chart);
  }, [props.chart, rosterRef, openPatient]);

  const register = useCallback((tabId: string, form: OpenForm, submit: (() => Promise<boolean>) | null) => {
    if (submit) submits.current.set(tabId, { form, submit });
    else if (submits.current.get(tabId)?.form === form) submits.current.delete(tabId);
  }, []);
  const begin = useCallback((form: OpenForm) => {
    // The opener refreshes its library; the generated form lives in its own window.
    updateView({ page: 'eforms', form: null });
    commit(openTab(browserRef.current, form.id, { ...viewFor('eforms', form.chart), form }));
    const opened = activeTab(browserRef.current);
    updateView({ page: 'eforms', patient: form.chart, form: formFor(opened) ?? form });
  }, [commit, updateView]);
  const resolveTab = useCallback((requested: unknown) => {
    const tabs = browserRef.current.tabs;
    if (requested === 'form') return tabs.filter(entry => formFor(entry)).sort((a, b) => b.seq - a.seq)[0]?.id;
    return typeof requested === 'string' && tabs.some(entry => entry.id === requested) ? requested : undefined;
  }, []);
  const closeWindow = useCallback((id: string) => {
    const was = browserRef.current;
    const next = closeTab(was, id);
    if (next === was) return false;
    submits.current.delete(id);
    const remainingDrafts = { ...draftsRef.current }; delete remainingDrafts[id];
    draftsRef.current = remainingDrafts; setDrafts(remainingDrafts);
    commit(next); return true;
  }, [commit]);
  const save = useCallback((tabId: string, identity: OpenForm, values: HostOscarEFormValues) => {
    const current = activeTab(browserRef.current);
    if (current.id !== tabId || current.view.form !== identity || current.view.patient !== identity.chart) return;
    engine.saveEForm({ windowId: identity.id, chart: identity.chart, presetKey: identity.presetKey, name: identity.name, values });
    if (!closeWindow(tabId)) updateView({ page: 'eforms', form: null });
    updateDraft({ notice: 'eForm saved locally. The previous saved copy is preserved.' });
    report('host.oscar.submitEForm');
  }, [closeWindow, engine, report, updateDraft, updateView]);
  const importPackage = useCallback(async (file: File) => {
    const read = propsRef.current.importOscarEForm;
    if (!read) throw new Error('ZIP import is available in the Webforms host stage.');
    const template = await read(file);
    engine.installTemplate(template, forms.map(form => form.name));
    report('host.oscar.importEForm');
  }, [engine, forms, propsRef, report]);

  const perform = useCallback(async (id: string, args: HostRecord = {}) => {
    const current = activeTab(browserRef.current);
    const localDraft = draftsRef.current[current.id] ?? EMPTY_DRAFT;
    switch (id) {
      case 'host.oscar.navigate': {
        if (typeof args.page !== 'string' || !Object.hasOwn(OSCAR_PAGES, args.page)) return false;
        const page = args.page as OscarPage;
        const chart = patientPages.has(page) ? current.view.patient ?? activeRef.current?.chart ?? null : null;
        if (patientPages.has(page) && !chart) return false;
        if (page === 'lfp') {
          commit(openTab(browserRef.current, 'billing', viewFor(page)));
          updateView({ page, patient: null, form: null });
        } else if (page === 'manage-eforms') {
          commit(openTab(browserRef.current, 'eform-manager', viewFor(page)));
          updateView({ page, patient: null, form: null });
        } else if (page === 'schedule' || page === 'search') {
          commit(openTab(browserRef.current, 'main', viewFor(page)));
          updateView({ page, patient: null, form: null });
        } else if (page === 'echart') {
          commit(openTab(browserRef.current, `echart-${chart}`, viewFor(page, chart)));
          updateView({ page, patient: chart, form: null });
        }
        else if (current.view.form) {
          commit(openTab(browserRef.current, `chart-${chart}`, viewFor(page, chart)));
          updateView({ page, patient: chart, form: null });
        } else updateView({ page, patient: chart, form: null });
        report(id, { page }); return true;
      }
      case 'host.oscar.selectInterface': {
        if (typeof args.interface !== 'string' || !OSCAR_INTERFACE_VERSIONS.some(item => item.value === args.interface)) return false;
        appearanceRef.current = args.interface; setAppearance(args.interface); report(id, { interface: args.interface }); return true;
      }
      case 'host.oscar.selectSearchMode': {
        if (typeof args.mode !== 'string' || !OSCAR_SEARCH_MODES.some(item => item.value === args.mode && !item.disabled)) return false;
        updateView({ searchMode: args.mode }); updateDraft({ searched: null }); report(id, { mode: args.mode }); return true;
      }
      case 'host.oscar.filterPatients':
      case 'host.oscar.search': {
        const scope = id === 'host.oscar.search' ? 'active' : args.status;
        if (typeof scope !== 'string' || !['active', 'inactive', 'all'].includes(scope)) return false;
        updateView({ page: 'search', patient: null, form: null, patientStatus: scope });
        updateDraft({ searched: args.recent === true ? '' : localDraft.query.trim().toLowerCase() });
        report(id, id === 'host.oscar.filterPatients' ? { status: scope } : undefined); return true;
      }
      case 'host.oscar.openPatient': {
        const chart = args.patient === 'active' ? activeRef.current?.chart : args.patient;
        if (!slug(chart) || !rosterRef.current.some(item => item.chart === chart)) return false;
        openPatient(chart); report(id, { patient: chart }); return true;
      }
      case 'host.oscar.openEForm': {
        const selected = catalogue.find(item => item.presetKey === args.form);
        const chart = current.view.patient;
        if (!selected?.presetKey || !slug(selected.presetKey) || !chart || current.view.form) return false;
        // CARLOS names an unsaved window by form + demographic, so reuse that window.
        const existing = browserRef.current.tabs.find(entry => { const form = formFor(entry); return form?.chart === chart && form.presetKey === selected.presetKey && !engine.getSnapshot().saved.some(record => record.id === form.id); });
        if (existing) {
          commit(switchTab(browserRef.current, existing.id));
          updateView({ page: 'eforms', patient: chart, form: formFor(existing) });
        }
        else begin({ id: engine.reserveFormId(), chart, presetKey: selected.presetKey, name: selected.name, html: engine.getSnapshot().templates[selected.presetKey]?.html, initialValues: {} });
        report(id, { form: selected.presetKey }); return true;
      }
      case 'host.oscar.reopenEForm': {
        const record = engine.getSnapshot().saved.find(item => item.id === args.record && item.chart === current.view.patient);
        if (!record || current.view.form) return false;
        begin({ id: record.id, chart: record.chart, presetKey: record.presetKey, name: record.name, html: engine.getSnapshot().templates[record.presetKey]?.html, initialValues: record.values });
        report(id, { record: record.id }); return true;
      }
      case 'host.oscar.submitEForm': {
        const registered = submits.current.get(current.id);
        return registered?.form === current.view.form ? await registered.submit() : false;
      }
      case 'host.oscar.closeEForm': {
        if (!current.view.form || !closeWindow(current.id)) return false;
        report(id); return true;
      }
      case 'host.oscar.switchBrowserTab': {
        const target = resolveTab(args.tab); if (!target) return false;
        commit(switchTab(browserRef.current, target)); report(id, { tab: args.tab }); return true;
      }
      case 'host.oscar.closeBrowserTab': {
        const target = resolveTab(args.tab); if (!target || !closeWindow(target)) return false;
        report(id, { tab: args.tab }); return true;
      }
      case 'host.oscar.browserBack':
      case 'host.oscar.browserForward': {
        const target = travelTab(current, id === 'host.oscar.browserBack' ? -1 : 1);
        if (target === current) return false;
        commit({ ...browserRef.current, tabs: browserRef.current.tabs.map(entry => entry.id === current.id ? target : entry) });
        report(id); return true;
      }
      case 'host.oscar.browserReload': {
        const form = current.view.form;
        const refreshed = form ? { ...form, initialValues: engine.getSnapshot().saved.find(record => record.id === form.id)?.values ?? {} } : null;
        const target = updateTab(reloadTab(current), { ...current.view, form: refreshed }, routeKey);
        submits.current.delete(current.id);
        updateDraft({ ...EMPTY_DRAFT });
        commit({ ...browserRef.current, tabs: browserRef.current.tabs.map(entry => entry.id === current.id ? target : entry) });
        report(id); return true;
      }
      case 'host.oscar.saveNote': {
        const chart = current.view.patient;
        if (current.view.page !== 'echart' || !chart || !localDraft.note.trim()) return false;
        engine.addNote(chart, localDraft.note); updateDraft({ note: '' }); report(id); return true;
      }
      default: return false;
    }
  }, [activeRef, begin, catalogue, closeWindow, commit, engine, openPatient, report, resolveTab, rosterRef, updateDraft, updateView]);

  useEffect(() => { onReady?.({ perform, getState }); }, [perform, onReady, getState]);
  // Only the structural snapshot crosses the tutorial boundary.
  const snapshotKey = JSON.stringify(snapshot);
  useEffect(() => { onStateChange?.(snapshotRef.current); }, [onStateChange, snapshotKey, snapshotRef]);
  const newestForm = browser.tabs.filter(entry => formFor(entry)).sort((a, b) => b.seq - a.seq)[0]?.id;
  return <BrowserFrame namespace="host.oscar" favicon="O" className={props.className} tabs={browser.tabs.map(entry => ({ id: entry.id,
    anchorId: entry.id === newestForm ? 'form' : entry.id, title: titleFor(entry.view) }))} active={tab.id} url={urlFor(view, savedForms)}
    canGoBack={history.index > 0} canGoForward={history.index < history.entries.length - 1}
    onBack={() => void perform('host.oscar.browserBack')} onForward={() => void perform('host.oscar.browserForward')}
    onReload={() => void perform('host.oscar.browserReload')} onSwitch={id => void perform('host.oscar.switchBrowserTab', { tab: id })}
    onClose={id => void perform('host.oscar.closeBrowserTab', { tab: id })}>
    <OscarInterface state={snapshot} roster={roster} forms={catalogue} savedForms={savedForms} notes={notes} note={draft.note}
      query={draft.query} searched={draft.searched} notice={draft.notice} formError={formError} loadingForms={loadingForms}
      onQuery={query => updateDraft({ query })} onNote={note => updateDraft({ note })} perform={perform}
      onImport={props.importOscarEForm ? importPackage : undefined}>
      {view.page === 'lfp' && <LfpPractice practice={practice} update={setPractice} />}
      {browser.tabs.map(entry => { const form = formFor(entry); return form && <OscarFormWindow key={`${entry.id}:${entry.reload ?? 0}`}
        tabId={entry.id} form={form} hidden={entry.id !== tab.id || !view.form} render={props.oscarEFormSlot} save={save} register={register} perform={perform} />; })}
    </OscarInterface>
  </BrowserFrame>;
}

/** Keep generated runtimes mounted when their browser tab loses focus. */
function OscarFormWindow({ tabId, form, hidden, render, save, register, perform }: {
  tabId: string; form: OpenForm; hidden: boolean; render: HostShellProps['oscarEFormSlot'];
  save: (tabId: string, form: OpenForm, values: HostOscarEFormValues) => void;
  register: (tabId: string, form: OpenForm, submit: (() => Promise<boolean>) | null) => void;
  perform: (id: string, args?: HostRecord) => Promise<unknown>;
}) {
  const { Button } = useOscarUi();
  const [ready, setReady] = useState(false);
  const onSubmit = useCallback((values: HostOscarEFormValues) => save(tabId, form, values), [form, save, tabId]);
  const registerSubmit = useCallback((submit: (() => Promise<boolean>) | null) => {
    register(tabId, form, submit); setReady(!!submit);
  }, [form, register, tabId]);
  const slot: HostOscarEFormSlot = { chart: form.chart, presetKey: form.presetKey, formId: form.id, html: form.html, initialValues: form.initialValues, onSubmit, registerSubmit };
  return <section className="oscar-open-form" hidden={hidden}><div className="oscar-form-heading"><h1>{form.name}</h1>
    <div><Button disabled={!ready} data-tutorial-id="host.oscar.submit" onClick={() => void perform('host.oscar.submitEForm')}>Save</Button>
      <Button data-tutorial-id="host.oscar.close" onClick={() => void perform('host.oscar.closeEForm')}>Close</Button></div></div>
    {render ? <OscarEFormBody render={render} slot={slot} /> : <SampleEForm initial={form.initialValues} onSubmit={onSubmit} registerSubmit={registerSubmit} />}
  </section>;
}
function OscarEFormBody({ render, slot }: { render: NonNullable<HostShellProps['oscarEFormSlot']>; slot: HostOscarEFormSlot }) { return render(slot); }
/** Standalone fallback; the application supplies its generated OSCAR runtime. */
function SampleEForm({ initial, onSubmit, registerSubmit }: {
  initial: HostOscarEFormValues; onSubmit: (values: HostOscarEFormValues) => void;
  registerSubmit: (submit: (() => Promise<boolean>) | null) => void;
}) {
  const { Input, Textarea } = useOscarUi();
  const [subject, setSubject] = useState(initial.subject?.[0] ?? '');
  const [reason, setReason] = useState(initial.reason?.[0] ?? '');
  const submit = useCallback(async () => { onSubmit({ subject: [subject], reason: [reason] }); return true; }, [onSubmit, reason, subject]);
  useEffect(() => { registerSubmit(submit); return () => registerSubmit(null); }, [registerSubmit, submit]);
  return <div className="oscar-sample-form"><label>Subject<Input value={subject} onChange={event => setSubject(event.target.value)} /></label>
    <label>Reason for visit<Textarea value={reason} onChange={event => setReason(event.target.value)} /></label></div>;
}
