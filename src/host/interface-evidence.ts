import type { HostPatient } from './types';
import upstream from './upstream.generated.json';

/** Screenshots predate the inspected main branch; keep that distinction visible. */
export const OSCAR_INTERFACE_VERSIONS = [
  { value: 'current-source', label: 'Current CARLOS source (inferred)' },
  { value: 'classic-2026-01-16', label: 'Classic · screenshots Jan 16, 2026' },
] as const;
export const OSCAR_SEARCH_MODES = upstream.searchModes.map(mode => ({
  value: mode.value ?? mode.sourceValue, label: mode.label, disabled: mode.value === null,
}));

export function matchesOscarPatient(patient: HostPatient, query: string, mode: string, scope: string): boolean {
  const active = !patient.status || patient.status === 'A' || patient.status === 'AC';
  if ((scope === 'active' && !active) || (scope === 'inactive' && active)) return false;
  const value = mode === 'phone' ? [patient.home, patient.cell, patient.work].join(' ')
    : mode === 'dob' ? patient.dob?.replaceAll('.', '-') ?? ''
      : mode === 'address' ? [patient.address, patient.address2, patient.city, patient.postal].join(' ')
        : mode === 'hin' ? patient.bchn ?? patient.insurance ?? ''
          : mode === 'chart' || mode === 'demographic' ? patient.chart
            : [patient.last, patient.first, patient.middle].join(' ');
  return value.toLowerCase().includes(query.trim().toLowerCase());
}
