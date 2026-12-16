import { describe, expect, it } from 'vitest';
import { bills, clinicDay } from '../../src/host/lfp';

describe('BC clinic training case', () => {
  it('separates time identity, visits and panel work', () => {
    const { lines, units, amount } = bills(clinicDay);
    expect(lines.map((r) => [r.fee, r.patient.chart, r.from, r.to, r.units, r.dx])).toEqual([
      ['98010', 'Generic', '09:00', '09:50', 3, 'L23'],
      ['98011', 'Generic', '13:00', '13:25', 1, 'L23'],
      ['98012', 'Generic', '15:00', '15:15', 1, 'L23'],
      ['98031', '10012', '09:00', '09:20', 1, '401'],
      ['98032', '10041', '09:20', '09:50', 1, '250'],
    ]);
    expect([units, amount]).toEqual([5, 212.5]);
  });
  it('counts complete units by code, omitting zero units and excluded work', () => {
    const mixed = bills({ ...clinicDay, report: true, supplies: true });
    expect(mixed.lines.map((r) => r.fee)).toEqual(['98010', '98011', '98031']);
    expect(mixed.amount).toBe(90);
    expect(bills({ ...clinicDay, clinic: 10, phone: 10, results: 10, review: 0 }).amount).toBe(82.5);
    expect(bills({ ...clinicDay, clinic: 5, phone: 5, results: 0, review: 0 }).lines.map((r) => r.fee)).toEqual(
      ['98031', '98032'],
    );
  });
  it('places the host practitioner on locum time only', () => {
    const { lines, amount } = bills({ ...clinicDay, locum: true });
    expect(lines.map((r) => r.host)).toEqual(['40881', '40881', '40881', '', '']);
    expect(lines.map((r) => r.fee)).toEqual(['98040', '98041', '98042', '98061', '98062']);
    expect(amount).toBe(212.5);
  });
});
