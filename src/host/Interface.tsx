'use client';

import { useRef, useState, type ReactNode } from 'react';
import { useOscarUi } from './ui';
import type { HostEncounterForm, HostPatient, HostRecord } from './types';
import { OSCAR_PAGES, type OscarPage } from './manifest';
import { matchesOscarPatient, OSCAR_INTERFACE_VERSIONS, OSCAR_SEARCH_MODES } from './interface-evidence';
import upstream from './upstream.generated.json';

export type OscarSavedForm = { id: string; chart: string; name: string; subject: string; date: string };
type Props = {
  state: HostRecord; roster: HostPatient[]; forms: HostEncounterForm[];
  savedForms: OscarSavedForm[]; notes: Record<string, string[]>; note: string;
  query: string; searched: string | null; notice: string; formError: string; loadingForms: boolean;
  onQuery: (value: string) => void; onNote: (value: string) => void;
  perform: (id: string, args?: HostRecord) => Promise<boolean>;
  onImport?: (file: File) => Promise<void>;
  children?: ReactNode; className?: string;
};

/** Layout comes from JSP/CSS; the older screenshot profile is explicitly dated. */
export function OscarInterface(props: Props) {
  const { Button, Input, Textarea, Select: BuilderSelect } = useOscarUi();
  const { state, roster, perform } = props;
  const page = state.page as OscarPage;
  const patient = roster.find(item => item.chart === state.patient);
  const classic = state.interface === 'classic-2026-01-16';
  const name = (item: HostPatient) => `${item.last}, ${item.first}${item.middle ? ` ${item.middle}` : ''}`;
  const date = (value: string | undefined) => value?.replaceAll('.', '-') || '—';
  const link = (target: OscarPage, label: string = OSCAR_PAGES[target]) => <Button variant="ghost" size="sm" className="oscar-link"
    data-tutorial-id={`host.oscar.nav.${target}`} aria-current={page === target ? 'page' : undefined}
    onClick={() => void perform('host.oscar.navigate', { page: target })}>{label}</Button>;
  const unavailable = (label: string) => <Button key={label} variant="ghost" size="sm" disabled className="oscar-link oscar-unavailable" title="This workflow is outside the current emulator">{label}</Button>;
  const patientLink = (item: HostPatient, label = name(item)) => <Button variant="ghost" size="sm" className="oscar-link"
    data-tutorial-id={`host.oscar.patient.${item.chart}`} onClick={() => void perform('host.oscar.openPatient', { patient: item.chart })}>{label}</Button>;
  const search = <form className="oscar-search" onSubmit={event => { event.preventDefault(); void perform('host.oscar.search'); }}>
    <span data-tutorial-id="host.oscar.search-mode"><BuilderSelect aria-label="Patient search field" value={String(state.searchMode)} options={classic ? OSCAR_SEARCH_MODES.filter(mode => !mode.disabled) : OSCAR_SEARCH_MODES}
      onChange={mode => void perform('host.oscar.selectSearchMode', { mode })} controlClassName="oscar-search-mode" /></span>
    <Input aria-label="Search Patient" id="oscar-patient-search" type="search" placeholder="Search Patient" value={props.query}
      data-tutorial-id="host.oscar.search-query" onChange={event => props.onQuery(event.target.value)} />
    <Button type="submit" aria-label="Search active patients" data-tutorial-id="host.oscar.search" className={`oscar-search-filter ${state.patientStatus === 'active' ? 'selected' : ''}`}>Active</Button>
    {(['inactive', 'all'] as const).map(status => <Button key={status} className={`oscar-search-filter ${state.patientStatus === status ? 'selected' : ''}`}
      data-tutorial-id={`host.oscar.filter.${status}`} onClick={() => void perform('host.oscar.filterPatients', { status })}>{status === 'all' ? 'All' : 'Inactive'}</Button>)}
  </form>;
  const rows = roster.filter(item => matchesOscarPatient(item, props.searched ?? '', String(state.searchMode), String(state.patientStatus)));
  const now = new Date();
  const scheduleDate = now.toLocaleDateString('en-CA', { weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'America/Vancouver' });

  return <div className={`oscar-host ${props.className ?? ''}`} data-tutorial-id="host.oscar.desktop" data-interface-version={state.interface}>
    <div className={`oscar-screen oscar-screen-${page}`} data-oscar-screen={page}>
      {page === 'schedule' && <>
        <nav className="oscar-top-nav" aria-label="OSCAR main navigation"><span className="oscar-wordmark">OSCAR</span>{classic ? <>{link('schedule')}
          {classic && <>{unavailable('Caseload')}{unavailable('Resources')}</>}{link('search')}{unavailable('Report')}
          {classic && link('lfp')}{unavailable('Inbox')}{unavailable('Msg')}{unavailable('Consultations')}
          {unavailable('eDoc')}{unavailable('Tickler')}{unavailable('Administration')}</> : upstream.navigation.filter(row => !['global.menu', 'provider.appointmentProviderAdminDay.viewLabReports'].includes(row.key)).map(row => <span key={row.key}>{row.target ? link(row.target as OscarPage, row.label) : unavailable(row.label)}</span>)}
        </nav>
        <div className="oscar-schedule-date"><strong>{scheduleDate}</strong><span>Calendar</span><span>All</span><strong>Today</strong><span>Month</span><span className="oscar-schedule-group">Group: Training clinic</span></div>
        <section className="oscar-schedule"><div className="oscar-provider-heading"><h1>Schedule</h1><strong>Training provider</strong><span>Sample appointments</span>{!classic && link('lfp')}</div>
          <table aria-label="Provider appointment schedule" className="oscar-schedule-grid"><tbody>
            {Array.from({ length: 44 }, (_, index) => {
              const item = index >= 4 ? roster[index - 4] : undefined;
              return <tr key={index}><th scope="row" className={index % 4 === 0 ? 'oscar-hour' : 'oscar-quarter'}>{`${8 + Math.floor(index / 4)}`.padStart(2, '0')}:{`${index % 4 * 15}`.padStart(2, '0')}</th><td>
                {item && <div className="oscar-appointment">{patientLink(item)}<span>Training visit</span><span>Booked</span></div>}
              </td></tr>;
            })}
          </tbody></table>
        </section>
      </>}

      {page === 'search' && <section className="oscar-search-page"><h1><span aria-hidden="true">⌕</span> Search Patient</h1>{search}
        <div className="oscar-search-links">{link('schedule', 'Back')}<Button variant="ghost" size="sm" className="oscar-link" data-tutorial-id="host.oscar.recent-patients" onClick={() => { props.onQuery(''); void perform('host.oscar.search', { recent: true }); }}>Most Recent Patients</Button></div>
        {props.searched !== null && <><p className="oscar-search-summary"><em>Results based on keyword(s):</em> {props.searched}</p>
          <table className="oscar-search-results"><thead><tr><th>Demographic No.</th><th>Shortcuts</th><th>Name</th><th>Chart No.</th><th>Sex</th><th>DOB<br />yyyy-mm-dd</th><th>Doctor</th><th>Enrolment Status</th><th>Patient Status</th><th>Phone</th></tr></thead><tbody>
            {rows.map(item => <tr key={item.chart}><td>{patientLink(item, item.chart)}</td><td><Button variant="ghost" size="sm" className="oscar-link" onClick={() => { void perform('host.oscar.openPatient', { patient: item.chart }).then(() => perform('host.oscar.navigate', { page: 'echart' })); }}>E</Button><span className="oscar-unavailable">Rx T C</span></td>
              <td>{name(item)}</td><td>{item.chart}</td><td>{item.gender || '—'}</td><td>{date(item.dob)}</td><td>{item.provider || '—'}</td><td>—</td><td>{item.status || 'A'}</td><td>{item.home || '—'}</td></tr>)}
            {!rows.length && <tr><td colSpan={10}>No matching patients.</td></tr>}
          </tbody></table></>}
      </section>}

      {patient && page !== 'schedule' && page !== 'search' && page !== 'manage-eforms' && <section className="oscar-patient-banner" aria-label="Active patient">
        {page === 'master-record' && <h1>Master Record</h1>}<div><strong>{name(patient)}</strong><span>DOB: {date(patient.dob)}</span><span>Sex: {patient.gender || '—'}</span><span>Demographic #: {patient.chart}</span></div>
      </section>}

      {patient && page === 'master-record' && <div className="oscar-master-layout">
        <nav className="oscar-master-sidebar" aria-label="Patient chart navigation"><h2>Appointment</h2>{unavailable('Appointment History')}<h2>Billing</h2>
          {['Billing History', 'Create Invoice', 'Flu Billing', 'Hospital Billing', 'Add Batch Billing'].map(unavailable)}
          <h2>Clinical Modules</h2>{unavailable('Consultations')}{unavailable('Prescriptions')}{link('echart', 'E-Chart +')}{unavailable('Preventions')}{unavailable('Tickler')}
          <h2>Resources</h2>{unavailable('Documents')}{unavailable('Add Document')}{link('eforms', 'Current eForms')}{link('add-eform')}
        </nav>
        <section className="oscar-master-content">{search}<div className="oscar-master-number">{patient.chart}</div>
          <div className="oscar-demographic-columns">{(['left', 'right'] as const).map(column => <div key={column}>
            {upstream.panels.filter(panel => panel.column === column).filter((panel, index, rows) => rows.findIndex(row => row.title === panel.title) === index)
              .filter(panel => !classic || !['consent', 'patientClinicStatus', 'msgInternalProviders', 'programs'].includes(panel.id)).map(panel =>
                <DemographicPanel key={panel.id} title={panel.title} fields={demographicFields(patient, panel.id)} />)}
          </div>)}</div>
        </section>
      </div>}

      {patient && page === 'echart' && <section className="oscar-echart"><h1>eChart</h1><div className="oscar-encounter">
        <aside className="oscar-echart-left"><h2>CPP</h2>{['Social History', 'Medical History', 'Family History', 'Ongoing Concerns', 'Reminders'].map(title => <DemographicPanel key={title} title={title} fields={{ Entries: undefined }} />)}{link('master-record')}</aside>
        <div className="oscar-encounter-notes"><h2>Encounter Notes</h2>{(props.notes[patient.chart] ?? []).map((text, index) => <article className="oscar-note" key={index}><strong>Training encounter {index + 1}</strong><p>{text}</p></article>)}
          <label htmlFor="oscar-note">New encounter note</label><Textarea id="oscar-note" rows={10} value={props.note} data-tutorial-id="host.oscar.note" onChange={event => props.onNote(event.target.value)} />
          <Button disabled={!props.note.trim()} data-tutorial-id="host.oscar.save-note" onClick={() => void perform('host.oscar.saveNote')}>Save note locally</Button>
        </div><aside className="oscar-echart-right"><h2>Issues</h2><p>—</p><h2>eForms</h2>{link('eforms', 'Current eForms')}{link('add-eform')}</aside>
      </div></section>}

      {patient && (page === 'eforms' || page === 'add-eform') && !state.form && <section className="oscar-eforms-page">
        <h1>{page === 'add-eform' ? 'Add eForm' : 'eForm Library'}</h1>
        <div className="oscar-form-library"><aside>{link('master-record', 'Master File')}{link('add-eform')}{link('eforms', 'Current eForms')}{unavailable('Deleted eForms')}{link('manage-eforms')}</aside><div>
          <div className="oscar-library-controls"><span>Available training forms</span></div>
          {page === 'add-eform' ? <>
            {props.loadingForms && <p role="status">Loading available eForms…</p>}{props.formError && <p role="alert">{props.formError}</p>}
            <table><thead><tr>{upstream.eformColumns.map(column => <th key={column.key}>{column.label}</th>)}</tr></thead><tbody>{props.forms.map(item => <tr key={item.presetKey}>
              {upstream.eformColumns.map(column => <td key={column.key}>{column.key === 'eform.showmyform.btnFormName'
                ? <Button className="oscar-link" variant="ghost" size="sm" data-tutorial-id={`host.oscar.eform.${item.presetKey}`} onClick={() => void perform('host.oscar.openEForm', { form: item.presetKey ?? '' })}>{item.name}</Button> : '—'}</td>)}
            </tr>)}</tbody></table>
          </> : <table><thead><tr>{upstream.eformColumns.map(column => <th key={column.key}>{column.label}</th>)}</tr></thead><tbody>
            {props.savedForms.filter(item => item.chart === patient.chart).map(item => <tr key={item.id}>{upstream.eformColumns.map(column => <td key={column.key}>
              {column.key === 'eform.showmyform.btnFormName' ? <Button className="oscar-link" variant="ghost" size="sm" data-tutorial-id={`host.oscar.saved.${item.id}`} onClick={() => void perform('host.oscar.reopenEForm', { record: item.id })}>{item.name}</Button>
                : column.key === 'eform.showmyform.btnSubject' ? item.subject || '—' : column.key === 'eform.showmyform.formDate' ? item.date.slice(0, 10) : '—'}
            </td>)}</tr>)}
            {!props.savedForms.some(item => item.chart === patient.chart) && <tr><td colSpan={upstream.eformColumns.length}>No saved eForms. Choose Add eForm to start one.</td></tr>}
          </tbody></table>}
        </div></div>
      </section>}
      {page === 'manage-eforms' && <OscarEFormManager forms={props.forms} onImport={props.onImport} />}
      {props.notice && <p className="oscar-notice" role="status">{props.notice}</p>}
      {props.children}
      {!roster.length && <p role="status">No synthetic patients are available.</p>}
    </div>
    <footer className="oscar-footer"><div>Synthetic data · Local saves reset when the stage restarts · {page !== 'schedule' && page !== 'search' && <>{link('schedule')}{link('search')}</>}{page === 'schedule' && link('manage-eforms')}</div>
      <span data-tutorial-id="host.oscar.interface"><BuilderSelect aria-label="OSCAR interface reference" value={String(state.interface)} options={OSCAR_INTERFACE_VERSIONS}
        onChange={value => void perform('host.oscar.selectInterface', { interface: value })} /></span>
    </footer>
  </div>;
}

function OscarEFormManager({ forms, onImport }: { forms: HostEncounterForm[]; onImport?: (file: File) => Promise<void> }) {
  const { Button, Input } = useOscarUi();
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const submit = async () => {
    if (!file || !onImport || busy) return;
    setBusy(true); setError(''); setNotice('');
    try {
      await onImport(file);
      setNotice('eForm imported locally. Choose Add eForm in a patient chart to open it.');
      setFile(null); if (input.current) input.current.value = '';
    } catch (failure) { setError(failure instanceof Error ? failure.message : 'The eForm could not be imported.'); }
    finally { setBusy(false); }
  };
  return <section className="oscar-eform-manager">
    <h1>E-Form Library</h1>
    <div className="oscar-manager-tabs" role="tablist" aria-label="Install eForms">
      <Button role="tab" aria-selected={false} disabled title="HTML upload is outside this emulator">Upload</Button>
      <Button role="tab" aria-selected={true}>Import</Button>
    </div>
    <form className="oscar-import-panel" onSubmit={event => { event.preventDefault(); void submit(); }}>
      <p>Choose an OSCAR eForm ZIP exported from Webforms. Imported forms are available for every synthetic patient.</p>
      <label htmlFor="oscar-import-file">eForm ZIP</label>
      <Input ref={input} id="oscar-import-file" type="file" accept=".zip,application/zip" disabled={busy || !onImport}
        data-tutorial-id="host.oscar.import-file" onChange={event => { setFile(event.target.files?.[0] ?? null); setError(''); setNotice(''); }} />
      <Button type="submit" disabled={!file || busy || !onImport} data-tutorial-id="host.oscar.import">{busy ? 'Importing…' : 'Import eForm'}</Button>
      {error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
    </form>
    <table aria-label="Installed eForms"><thead><tr><th>Form Name</th><th>Additional Information</th><th>Role Type</th><th>Action</th></tr></thead>
      <tbody>{forms.map(form => <tr key={form.presetKey}><td>{form.name}</td><td>—</td><td>eForm</td><td>—</td></tr>)}</tbody>
    </table>
  </section>;
}

function DemographicPanel({ title, fields }: { title: string; fields: Record<string, string | undefined> }) {
  return <section className="oscar-demographic-panel"><h2>{title}</h2><dl>{Object.entries(fields).map(([label, value]) => <div key={label}><dt>{label}:</dt><dd>{value || '—'}</dd></div>)}</dl></section>;
}

function demographicFields(patient: HostPatient, section: string): Record<string, string | undefined> {
  const date = (value: string | undefined) => value?.replaceAll('.', '-');
  switch (section) {
    case 'demographic': return { Title: undefined, 'Last Name': patient.last, 'First Name': patient.first, 'Middle Name(s)': patient.middle, Sex: patient.gender, DOB: date(patient.dob), Language: undefined, 'Spoken Language': undefined };
    case 'clinicStatus': return { 'Enrolment Status': undefined, 'Patient Status': patient.status, 'Date Joined': date(patient.registered) };
    case 'contactInformation': return { 'Phone(H)': patient.home, 'Phone(W)': patient.work, 'Cell Phone': patient.cell, Address: [patient.address, patient.address2].filter(Boolean).join(', '), City: patient.city, Province: patient.province, Postal: patient.postal, 'Residential Country': patient.country, Email: patient.emailHome };
    case 'healthInsurance': return { 'Health Ins. #': patient.bchn || patient.insurance, 'Health Card Type': patient.insuranceBy };
    case 'healthCareTeam': case 'internalProviders': case 'patientClinicStatus': return { MRP: patient.provider, Nurse: undefined, Midwife: undefined };
    case 'notes': return { Notes: patient.note };
    case 'custom': return { 'Preferred Name': patient.alias };
    case 'paperChartIndicator': return { Archived: undefined, 'Archive Date': undefined };
    case 'rxInteractionWarningLevelDisplay': return { 'Rx Interaction Warning Level': undefined };
    default: return { Entries: undefined };
  }
}
