import { type ReactNode } from 'react';
import type { HostEncounterForm, HostPatient, HostRecord } from './types';
export type OscarSavedForm = {
    id: string;
    chart: string;
    name: string;
    subject: string;
    date: string;
};
type Props = {
    state: HostRecord;
    roster: HostPatient[];
    forms: HostEncounterForm[];
    savedForms: OscarSavedForm[];
    notes: Record<string, string[]>;
    note: string;
    query: string;
    searched: string | null;
    notice: string;
    formError: string;
    loadingForms: boolean;
    onQuery: (value: string) => void;
    onNote: (value: string) => void;
    perform: (id: string, args?: HostRecord) => Promise<boolean>;
    onImport?: (file: File) => Promise<void>;
    children?: ReactNode;
    className?: string;
};
/** Layout comes from JSP/CSS; the older screenshot profile is explicitly dated. */
export declare function OscarInterface(props: Props): import("react").JSX.Element;
export {};
