// Fictional clinic, 2026-09-15. BC LFP schedule §§30–33, 54. All records
// belong to this teaching case, independent of the host's active chart.
export const clinicDay = {
  clinic: 20,
  phone: 30,
  results: 25,
  review: 15,
  report: false,
  supplies: false,
  locum: false,
};
export type Day = typeof clinicDay;
export const timeChart = { name: 'TIME, LFP', chart: 'Generic', phn: '9646191917', dob: '2005-01-01' };
const patients = [
  { name: 'ADAM, GEORGE', chart: '10012', phn: '••••••1882', dob: '1978-02-04' },
  { name: 'HALE, MARGARET', chart: '10041', phn: '••••••3340', dob: '1955-07-19' },
];
export const serviceDate = '2026-09-15';
export function clock(min: number) {
  return [Math.floor(min / 60), min % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

export function bills(day: Day) {
  const provider = day.locum
    ? { name: 'HOWSER, DOOGIE', msp: '30117', payee: '54321' }
    : { name: 'BEARDWOOD, WALTER', msp: '40881', payee: '40881' };
  const direct = day.clinic + (day.report ? 0 : day.phone);
  const times = [
    ['Direct care', direct, 540, '98010', '98040'],
    ['Indirect care', day.results, 780, '98011', '98041'],
    ['Clinical administration', day.supplies ? 0 : day.review, 900, '98012', '98042'],
  ] as const;
  const visits = [
    ['In clinic', day.clinic, 540, '98031', '98061', '401'],
    ['Phone', day.report ? 0 : day.phone, 540 + day.clinic, '98032', '98062', '250'],
  ] as const;
  const time = times.map(([activity, minutes, start, regular, locum]) => ({
    activity,
    minutes,
    units: Math.floor(minutes / 15),
    from: clock(start),
    to: clock(start + minutes),
    patient: timeChart,
    fee: day.locum ? locum : regular,
    dx: 'L23',
    rate: 32.5,
    host: day.locum ? '40881' : '',
    isTime: true,
  }));
  const interactions = visits
    .map(([activity, minutes, start, regular, locum, dx], i) => ({
      activity,
      minutes,
      units: 1,
      from: clock(start),
      to: clock(start + minutes),
      patient: patients[i],
      fee: day.locum ? locum : regular,
      dx,
      rate: 25,
      host: '',
      isTime: false,
    }))
    .filter((r) => r.minutes > 0);
  const lines = [...time.filter((r) => r.units > 0), ...interactions];
  const units = time.reduce((n, r) => n + r.units, 0);
  const amount = lines.reduce((n, r) => n + r.rate * r.units, 0);
  return { provider, time, interactions, lines, units, amount };
}

export type Bill = ReturnType<typeof bills>['lines'][number];
export type Practice = { day: Day; held: Day | null; panel: boolean; annual: boolean };
export const initialPractice: Practice = { day: clinicDay, held: null, panel: false, annual: false };
