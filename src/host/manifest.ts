import type { HostEmulatorManifest, HostRecord } from './types';
import upstream from './upstream.generated.json';

/** Source evidence is pinned; this does not certify an installed OSCAR fork. */
export const CARLOS_SOURCE_REVISION = upstream.source.revision;
export const OSCAR_TRAINING_FORM = 'oscar-training-intake';
export const OSCAR_PAGES = {
  schedule: 'Schedule', search: 'Search', 'master-record': 'Master Record',
  echart: 'eChart', eforms: 'eForms', 'add-eform': 'Add eForm',
  'manage-eforms': 'Manage eForms', lfp: 'LFP Practice Day',
} as const;
export type OscarPage = keyof typeof OSCAR_PAGES;

export function oscarInitialState(page: OscarPage): HostRecord {
  const hasPatient = ['master-record', 'echart', 'eforms', 'add-eform'].includes(page);
  return { page, patient: hasPatient ? 'oscar-1001' : null, patientBanner: hasPatient, form: null, saved: 0, notes: 0, searchResults: 0,
    browserTab: 'main', browserTabs: 1, browserCanGoBack: false, browserCanGoForward: false, interface: 'current-source', searchMode: 'name', patientStatus: 'active' };
}

export const oscarHostManifest: HostEmulatorManifest = {
  contractVersion: 1,
  id: 'oscar',
  label: 'OSCAR / CARLOS',
  description: 'OSCAR / CARLOS workflows with a source-inferred current interface and a January 2026 screenshot reference: schedule, patient search, Master Record, eChart, local eForms and a fictional BC LFP practice day.',
  defaultFixture: 'schedule',
  fixtures: Object.entries(OSCAR_PAGES).map(([id, label]) => ({
    id, label, initialState: oscarInitialState(id as OscarPage),
  })),
  snapshotPaths: ['host.page', 'host.patient', 'host.patientBanner', 'host.form', 'host.saved', 'host.notes', 'host.searchResults', 'host.interface', 'host.searchMode', 'host.patientStatus', 'host.browserTab', 'host.browserTabs', 'host.browserCanGoBack', 'host.browserCanGoForward'],
  actions: {
    'host.oscar.switchBrowserTab': { label: 'Switch browser tab', anchor: 'host.oscar.browser.tab.{tab}', learner: true },
    'host.oscar.closeBrowserTab': { label: 'Close browser tab', anchor: 'host.oscar.browser.close.{tab}', learner: true },
    'host.oscar.browserBack': { label: 'Browser back', anchor: 'host.oscar.browser.back', learner: true },
    'host.oscar.browserForward': { label: 'Browser forward', anchor: 'host.oscar.browser.forward', learner: true },
    'host.oscar.browserReload': { label: 'Reload this browser tab', anchor: 'host.oscar.browser.reload', learner: true },
    'host.oscar.navigate': {
      label: 'Open an OSCAR page', anchor: 'host.oscar.nav.{page}',
      outcome: { path: 'host.page', arg: 'page' },
    },
    'host.oscar.search': { label: 'Search the synthetic patient roster', anchor: 'host.oscar.search', learner: true },
    'host.oscar.selectInterface': { label: 'Select the dated interface reference', anchor: 'host.oscar.interface', outcome: { path: 'host.interface', arg: 'interface' } },
    'host.oscar.selectSearchMode': { label: 'Select the patient search field', anchor: 'host.oscar.search-mode', outcome: { path: 'host.searchMode', arg: 'mode' } },
    'host.oscar.filterPatients': { label: 'Search by patient status', anchor: 'host.oscar.filter.{status}', outcome: { path: 'host.patientStatus', arg: 'status' } },
    'host.oscar.openPatient': {
      label: 'Open a patient Master Record', anchor: 'host.oscar.patient.{patient}',
      outcome: { path: 'host.patient', arg: 'patient' },
    },
    'host.oscar.openEForm': {
      label: 'Start an eForm', anchor: 'host.oscar.eform.{form}',
      outcome: { path: 'host.form', arg: 'form' },
    },
    'host.oscar.submitEForm': { label: 'Submit the open eForm locally', anchor: 'host.oscar.submit', learner: true },
    'host.oscar.importEForm': { label: 'Import an eForm ZIP locally', anchor: 'host.oscar.import', learner: true },
    'host.oscar.reopenEForm': { label: 'Reopen a saved eForm', anchor: 'host.oscar.saved.{record}', learner: true },
    'host.oscar.closeEForm': { label: 'Close the eForm', anchor: 'host.oscar.close', learner: true },
    'host.oscar.saveNote': { label: 'Save an encounter note locally', anchor: 'host.oscar.save-note', learner: true },
  },
  anchors: [
    'host.oscar.browser.tab.{tab}', 'host.oscar.browser.close.{tab}', 'host.oscar.browser.back', 'host.oscar.browser.forward', 'host.oscar.browser.reload',
    'host.oscar.desktop', 'host.oscar.nav.{page}', 'host.oscar.search', 'host.oscar.search-query',
    'host.oscar.patient.{patient}', 'host.oscar.eform.{form}', 'host.oscar.saved.{record}',
    'host.oscar.submit', 'host.oscar.close', 'host.oscar.save-note', 'host.oscar.note',
    'host.oscar.interface', 'host.oscar.search-mode', 'host.oscar.filter.{status}', 'host.oscar.recent-patients',
    'host.oscar.import', 'host.oscar.import-file',
  ],
};
