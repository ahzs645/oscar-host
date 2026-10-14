import type { ReactNode } from 'react';
import type { OscarUi } from './ui';
export type HostValue = string | number | boolean | null | HostValue[] | {
    [key: string]: HostValue;
};
export type HostRecord = Record<string, HostValue>;
export interface HostActionSpec {
    label: string;
    description?: string;
    /**
     * Anchor template with `{arg}` placeholders filled from the action's
     * payload — `host.mois.tree.{node}`. Omitted for actions without a single
     * control to ring.
     */
    anchor?: string;
    /**
     * The snapshot path the action changes and the payload key holding its new
     * value, so the studio can propose an outcome check and know when that
     * outcome already holds.
     */
    outcome?: {
        path: string;
        arg: string;
    };
    /**
     * A learner doing this by hand reports this same action, with the same
     * args (a command-row button, a menu item). Practice uses it for a step
     * whose check already holds when the step opens: with no `outcome` there is
     * nothing on screen that would show the step being done, so the player waits
     * for the learner's own press instead of calling the step "already done".
     */
    learner?: boolean;
}
export interface HostPatient {
    chart: string;
    /** Synthetic opening-chart workflow reminders shown by MOIS. */
    reminders?: {
        code: string;
        reminder: string;
        level: string;
        note: string;
        due: string;
        stopped?: boolean;
    }[];
    status?: string;
    first: string;
    middle?: string;
    last: string;
    alias?: string;
    /** YYYY.MM.DD */
    dob?: string;
    gender?: string;
    home?: string;
    insurance?: string;
    insuranceBy?: string;
    dep?: string;
    bchn?: string;
    note?: string;
    location?: string;
    provider?: string;
    registered?: string;
    encounter?: string;
    address?: string;
    address2?: string;
    city?: string;
    province?: string;
    postal?: string;
    country?: string;
    work?: string;
    workExt?: string;
    cell?: string;
    fax?: string;
    emailHome?: string;
    emailWork?: string;
    /** the contact method the chart is flagged to prefer, as displayed */
    preferredPhone?: string;
    /** MOIS's "Leave Message" flags, one per number */
    homeMessage?: boolean;
    workMessage?: boolean;
    lastContact?: string;
    pharmacy?: {
        name?: string;
        address?: string;
        phone?: string;
        fax?: string;
    };
    /** `YYYY.MM.DD  HH:MM  USER`, the window's Created / Last Modified line */
    created?: string;
    modified?: string;
    /** the chart's coded flags, as the Selected Items grid lists them */
    selectedItems?: {
        code: string;
        value: string;
    }[];
}
export interface HostFixtureSpec {
    id: string;
    label: string;
    description?: string;
    /** The `host.*` snapshot the shell reports before any action. */
    initialState: HostRecord;
    /**
     * The chart a tutorial on this fixture needs open, as the emulator's chart
     * number. The stage opens it for the run instead of the learner's active
     * patient (which it leaves untouched), because a lesson written against a
     * populated chart cannot be taught on one that has no records.
     */
    chart?: string;
}
export interface HostEmulatorManifest {
    contractVersion: 1;
    /** Slug; also the stage route segment: /tutorial/host/<id>/. */
    id: string;
    label: string;
    description: string;
    fixtures: HostFixtureSpec[];
    defaultFixture: string;
    /** Snapshot paths checks may grade, shown as hints in the studio. */
    snapshotPaths: string[];
    actions: Record<string, HostActionSpec>;
    /** Every anchor the shell can stamp, as `{slug}` templates (drift guard input). */
    anchors: string[];
    /**
     * The size the target system's own window is painted at.
     *
     * These systems are painted, not laid out — widening a MOIS window shows
     * more window face and longer coloured bands, never another column or row —
     * so a stage opens the emulator's *desktop* full screen and sets its
     * *window* to this, centred on it, rather than stretching the window to the
     * browser. Without it, the emulator fills the stage as before.
     */
    windowSize?: {
        width: number;
        height: number;
    };
}
/** Imperative surface the stage drives for autoplay and resume. */
export interface HostShellApi {
    perform(actionId: string, args?: HostRecord): Promise<HostValue | undefined>;
    getState(): HostRecord;
}
export interface HostEncounterForm {
    presetKey?: string;
    type: string;
    name: string;
    version: string;
}
export type HostOscarEFormValues = Record<string, string[]>;
/** A generated eForm package retained locally, outside tutorial telemetry. */
export interface HostOscarEFormTemplate {
    name: string;
    htmlFilename: string;
    html: string;
}
export interface HostOscarEFormSlot {
    /** The owning tab’s chart, independent of the currently focused scenario. */
    chart: string;
    presetKey: string;
    formId: string;
    /** Imported package body, rendered only in the isolated OSCAR frame. */
    html?: string;
    initialValues: HostOscarEFormValues;
    onSubmit: (values: HostOscarEFormValues) => void;
    registerSubmit: (submit: (() => Promise<boolean>) | null) => void;
}
export interface HostShellProps {
    fixture?: string;
    patients?: HostPatient[];
    chart?: string;
    className?: string;
    ui?: OscarUi;
    loadEncounterForms?: () => Promise<HostEncounterForm[]>;
    oscarEFormSlot?: (slot: HostOscarEFormSlot) => ReactNode;
    importOscarEForm?: (file: File) => Promise<HostOscarEFormTemplate>;
    onChartChange?: (chart: string) => void;
    onAction?: (id: string, payload?: HostRecord, result?: HostValue, source?: 'user' | 'derived') => void;
    onStateChange?: (state: HostRecord) => void;
    onReady?: (api: HostShellApi) => void;
}
