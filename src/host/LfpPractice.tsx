import { useState, type Dispatch, type SetStateAction } from 'react';
import { bills, clock, initialPractice, serviceDate, type Day, type Practice } from './lfp';
import { useOscarUi } from './ui';
import './lfp.css';

const dollars = (n: number) => '$' + n.toFixed(2);
type View = 'day' | 'time' | 'bill' | 'review' | 'history' | 'panel';
const pages = {
  day: 'Appointments',
  time: 'Time record',
  review: 'Review bills',
  history: 'Billing History',
  panel: 'Panel review',
};
const fields = ['clinic', 'phone', 'results', 'review'] as const;

// Render inside a separate browser tab. The session stays with the owning shell.
// No active chart, typed content, billing detail or selection enters tutorial state.
export function LfpPractice({
  practice,
  update,
}: {
  practice: Practice;
  update: Dispatch<SetStateAction<Practice>>;
}) {
  const { Button, Input } = useOscarUi();
  const [view, setView] = useState<View>(practice.held ? 'history' : 'day');
  const [selected, select] = useState('');
  const [fault, setFault] = useState(false);
  const { held, panel, annual } = practice;
  const day = held ?? practice.day;
  const { provider, time, lines, interactions, units, amount } = bills(day);
  const row = lines.find((r) => r.fee === selected) ?? lines[0];
  const change = (patch: Partial<Day>) =>
    update((old) => (old.held ? old : { ...old, day: { ...old.day, ...patch } }));
  const show = (next: View) => {
    setView(next);
    setFault(false);
  };
  const invoice = (fee: string) => {
    select(fee);
    show('bill');
  };
  const save = () => {
    update((old) => (old.held ? old : { ...old, held: { ...old.day } }));
    show('history');
  };
  const labels = [
    'Clinic visit',
    day.report ? 'ICBC report' : 'Phone visit',
    'Results review',
    day.supplies ? 'Ordering supplies' : 'Prevention review',
  ];
  const starts = [540, 540 + day.clinic, 780, 900];
  const status = (
    <strong aria-live="polite">
      {units} time {units === 1 ? 'unit' : 'units'} + {interactions.length}{' '}
      {interactions.length === 1 ? 'interaction' : 'interactions'} = {dollars(amount)}
    </strong>
  );
  return (
    <section className="ob" aria-label="LFP Practice Day">
      <header>
        <b>OSCAR</b>
        <h1>LFP Practice Day</h1>
        <span>BC clinic · {serviceDate}</span>
        <strong>Training only</strong>
      </header>
      <nav aria-label="Practice workflow">
        {(Object.keys(pages) as (keyof typeof pages)[]).map((key) => (
          <Button
            key={key}
            className="oscar-link"
            aria-current={key === view ? 'page' : undefined}
            onClick={() => show(key)}
          >
            {pages[key]}
            {key === 'history' && ' (' + (held ? lines.length : 0) + ')'}
          </Button>
        ))}
      </nav>
      <div className="ob-body">
        <div className="ob-provider">
          <strong>{provider.name}</strong>
          <span>
            MSP {provider.msp} · Payee {provider.payee}
          </span>
          <span>Facility 00001 · Location L</span>
          <span>{day.locum ? 'Locum 98005' : 'Regular FP 98000'} · Clinic 98002</span>
        </div>
        {view === 'day' && (
          <>
            <div className="ob-row">
              <h2>Training schedule</h2>
              <div className="ob-options">
                {['Regular FP', 'Locum'].map((s, i) => (
                  <Button
                    key={s}
                    disabled={!!held}
                    aria-pressed={day.locum === !!i}
                    onClick={() => change({ locum: !!i })}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>
            <p>
              Use B to inspect a visit bill.{' '}
              {day.report
                ? 'The ICBC report earns no LFP time or interaction.'
                : 'The two visits also contribute to one direct time total.'}{' '}
              Adjust the minutes to match the MOIS exercise.
            </p>
            <div className="ob-table">
              <table aria-label="Practice appointments">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Activity</th>
                    <th>Patient or task</th>
                    <th>Minutes</th>
                    <th>Record</th>
                  </tr>
                </thead>
                <tbody>
                  {fields.map((key, i) => {
                    const visit = interactions[i];
                    const excluded = (i === 1 && day.report) || (i === 3 && day.supplies);
                    return (
                      <tr key={key}>
                        <td>
                          {clock(starts[i])}–{clock(starts[i] + day[key])}
                        </td>
                        <td>{labels[i]}</td>
                        <td>
                          {visit?.patient.name ??
                            (excluded
                              ? 'Outside LFP'
                              : i === 2
                                ? 'Patient-specific results'
                                : 'Clinical panel work')}
                        </td>
                        <td>
                          <label>
                            <Input
                              type="range"
                              min={i < 2 ? 5 : 0}
                              max={60}
                              step={5}
                              value={day[key]}
                              disabled={!!held}
                              aria-label={labels[i] + ' minutes'}
                              onChange={(e) => change({ [key]: e.currentTarget.valueAsNumber })}
                            />{' '}
                            <b>{day[key]}</b>
                          </label>
                        </td>
                        <td>
                          {visit ? (
                            <Button aria-label={'B · ' + labels[i]} onClick={() => invoice(visit.fee)}>
                              B
                            </Button>
                          ) : excluded || !day[key] ? (
                            'No LFP line'
                          ) : (
                            <Button className="oscar-link" onClick={() => show('time')}>
                              Time record
                            </Button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="ob-row">
              <label>
                <Input
                  type="checkbox"
                  checked={day.report}
                  disabled={!!held}
                  onChange={(e) => change({ report: e.currentTarget.checked })}
                />
                Replace phone visit with an ICBC report
              </label>
              <label>
                <Input
                  type="checkbox"
                  checked={day.supplies}
                  disabled={!!held}
                  onChange={(e) => change({ supplies: e.currentTarget.checked })}
                />
                Replace clinical review with ordering supplies
              </label>
            </div>
            <p>
              Assume active enrolment and clinic registration. These fictional appointments are separate from
              the open chart. Only the physician’s eligible work counts.
            </p>
            <div className="ob-row">
              <Button disabled={!!held} onClick={() => update(initialPractice)}>
                Reset example
              </Button>
              <Button className="ob-next" onClick={() => show('time')}>
                Review time
              </Button>
            </div>
          </>
        )}
        {view === 'time' && (
          <>
            <h2>Time record · TIME, LFP</h2>
            <p>
              Use the generic time identity only for time. Pool eligible minutes by date and fee item. Leave
              partial units out of the claim.
            </p>
            <div className="ob-table">
              <table>
                <thead>
                  <tr>
                    <th>Activity</th>
                    <th>Fee item</th>
                    <th>Minutes</th>
                    <th>15-min units</th>
                    <th>Left over</th>
                    <th>Amount</th>
                    <th>Invoice</th>
                  </tr>
                </thead>
                <tbody>
                  {time.map((r) => (
                    <tr key={r.fee}>
                      <td>{r.activity}</td>
                      <td>{r.fee}</td>
                      <td>{r.minutes}</td>
                      <td>{r.units}</td>
                      <td>{r.minutes % 15} min</td>
                      <td>{dollars(r.units * r.rate)}</td>
                      <td>
                        {r.units ? (
                          <Button className="oscar-link" onClick={() => invoice(r.fee)}>
                            Open {r.fee}
                          </Button>
                        ) : (
                          'No line'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The results review is a separate afternoon block. Only clinical panel work requiring physician
              expertise belongs in administration. Do not count the same minutes twice.
            </p>
            <Button className="ob-next" onClick={() => show('review')}>
              Review all bills
            </Button>
          </>
        )}
        {view === 'bill' && (
          <>
            <h2>
              {held ? 'Held bill' : 'Create Invoice'} · {row.activity}
            </h2>
            <div className="ob-grid">
              {[
                ['Patient', row.patient.name],
                ['Chart', row.patient.chart],
                ['PHN', fault ? (row.isTime ? 'Visit chart' : 'Generic time PHN') : row.patient.phn],
                ['Birth date', row.patient.dob],
                ['Service date', serviceDate],
                ['Start and end', row.from + '–' + row.to],
                ['Service code', row.fee],
                ['Diagnostic code', row.dx],
                ['Units', row.units],
                ['Rate', dollars(row.rate)],
                ['Referred by', row.host || '—'],
                ['Bill total', dollars(row.rate * row.units)],
              ].map(([k, v]) => (
                <div key={k}>
                  <span>{k}</span>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
            <p>
              {row.isTime
                ? 'Use TIME, LFP and L23. Locum time requires the host practitioner in Referred by.'
                : 'Use the patient chart and supported diagnosis. The sample PHN is masked. The interval shows when this visit took place.'}
            </p>
            {!held && (
              <Button onClick={() => setFault(!fault)}>
                {fault ? 'Restore correct PHN' : 'Try the wrong PHN'}
              </Button>
            )}
            {fault && (
              <p role="alert">
                Practice check failed.{' '}
                {row.isTime
                  ? 'A visit PHN cannot be used on a time line. Check the nightly Edit report if already sent.'
                  : 'The generic time PHN cannot identify a patient visit.'}{' '}
                Restore the PHN to continue. Leaving this page discards the error.
              </p>
            )}
            <div className="ob-row">
              <Button onClick={() => show('day')}>Back to appointments</Button>
              <Button className="ob-next" disabled={fault} onClick={() => show(held ? 'history' : 'review')}>
                {held ? 'Back to Billing History' : 'Check bill and review day'}
              </Button>
            </div>
          </>
        )}
        {(view === 'review' || view === 'history') && (
          <>
            <h2>
              {view === 'history' ? 'Billing History' : 'Review bills'} · {serviceDate}
            </h2>
            {view === 'history' && !held ? (
              <>
                <p>No held bills yet. Review the appointment and time records first.</p>
                <Button onClick={() => show('review')}>Review all bills</Button>
              </>
            ) : (
              <>
                <p>
                  {held
                    ? 'Open a fee item to inspect its held bill. Restart the simulator for another batch.'
                    : 'Inspect each fee item. Save Bill holds this whole practice set once. The quarterly panel payment stays separate.'}
                </p>
                <div className="ob-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Fee item</th>
                        <th>Chart</th>
                        <th>Time</th>
                        <th>Dx</th>
                        <th>Units</th>
                        <th>Referred by</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lines.map((r) => (
                        <tr key={r.fee}>
                          <td>
                            <Button className="oscar-link" onClick={() => invoice(r.fee)}>
                              {r.fee}
                            </Button>
                          </td>
                          <td>{r.patient.name}</td>
                          <td>
                            {r.from}–{r.to}
                          </td>
                          <td>{r.dx}</td>
                          <td>{r.units}</td>
                          <td>{r.host || '—'}</td>
                          <td>{dollars(r.rate * r.units)}</td>
                          <td>{held ? 'Held' : 'Draft'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="ob-row">
                  <Button onClick={() => show('panel')}>Check panel separately</Button>
                  <Button className="ob-next" disabled={!!held} onClick={save}>
                    {held ? lines.length + ' bills held' : 'Save Bill · Hold ' + lines.length + ' drafts'}
                  </Button>
                </div>
              </>
            )}
          </>
        )}
        {view === 'panel' && (
          <>
            <h2>Panel review · outside the daily claim</h2>
            {day.locum ? (
              <p>
                The eligible host reviews the panel. A locum-only physician receives no direct panel payment.
              </p>
            ) : (
              <>
                <p>
                  Rehearse these checks outside the bill. This checklist has no connection to the Provincial
                  Attachment System (PAS).
                </p>
                <label>
                  <Input
                    type="checkbox"
                    checked={panel}
                    onChange={() => update((prev) => ({ ...prev, panel: !prev.panel }))}
                  />
                  Review attachments and departures in PAS
                </label>
                <label>
                  <Input
                    type="checkbox"
                    checked={annual}
                    onChange={() => update((prev) => ({ ...prev, annual: !prev.annual }))}
                  />
                  Verify the annual claim form and payee
                </label>
                <p>
                  {panel && annual
                    ? 'Compare the quarterly statement with the expected payee.'
                    : 'Check both items before reconciling the quarterly payment.'}
                </p>
              </>
            )}
            <Button onClick={() => show('review')}>Review daily bills</Button>
          </>
        )}
        <div className="ob-total">
          {status}
          <span>
            {held ? 'Held in this session only' : 'Before limits and adjustments'} · No MSP submission or
            payment
          </span>
        </div>
        <p className="ob-source">
          Training extension · BC LFP schedule, 1 Sep 2026, §§30–33, 45–47 and 54. OSCAR configurations vary.
          This example assumes two different patients unless the phone visit is replaced.
        </p>
      </div>
    </section>
  );
}
