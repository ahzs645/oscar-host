import type { HostPatient } from './types';
/** Screenshots predate the inspected main branch; keep that distinction visible. */
export declare const OSCAR_INTERFACE_VERSIONS: readonly [{
    readonly value: "current-source";
    readonly label: "Current CARLOS source (inferred)";
}, {
    readonly value: "classic-2026-01-16";
    readonly label: "Classic · screenshots Jan 16, 2026";
}];
export declare const OSCAR_SEARCH_MODES: {
    value: string;
    label: string;
    disabled: boolean;
}[];
export declare function matchesOscarPatient(patient: HostPatient, query: string, mode: string, scope: string): boolean;
