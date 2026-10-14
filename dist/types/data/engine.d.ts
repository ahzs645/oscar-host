import type { HostOscarEFormTemplate, HostOscarEFormValues, HostPatient } from '../host/types';
export interface OscarSavedForm {
    id: string;
    chart: string;
    presetKey: string;
    name: string;
    subject: string;
    date: string;
    values: HostOscarEFormValues;
}
export interface OscarDataState {
    saved: OscarSavedForm[];
    templates: Record<string, HostOscarEFormTemplate>;
    notes: Record<string, string[]>;
}
/** Reviewed in-memory workflow model, not generated SQL/database emulation. */
export declare function createOscarDataEngine(initialPatients: HostPatient[]): {
    getSnapshot: () => OscarDataState;
    subscribe: (listener: () => void) => () => void;
    replacePatients: (next: HostPatient[]) => void;
    queryPatients: ({ query, mode, status }?: {
        query?: string | undefined;
        mode?: string | undefined;
        status?: string | undefined;
    }) => HostPatient[];
    getPatient: (chart: string) => HostPatient | null;
    listSavedForms: (chart: string) => OscarSavedForm[];
    getSavedForm: (chart: string, id: string) => OscarSavedForm | null;
    reserveFormId: () => string;
    saveEForm(input: {
        windowId: string;
        chart: string;
        presetKey: string;
        name: string;
        values: HostOscarEFormValues;
    }): OscarSavedForm;
    installTemplate(template: HostOscarEFormTemplate, reservedNames?: string[]): string;
    getTemplate: (id: string) => HostOscarEFormTemplate;
    listNotes: (chart: string) => string[];
    addNote(chart: string, text: string): void;
};
export type OscarDataEngine = ReturnType<typeof createOscarDataEngine>;
