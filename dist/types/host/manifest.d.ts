import type { HostEmulatorManifest, HostRecord } from './types';
/** Source evidence is pinned; this does not certify an installed OSCAR fork. */
export declare const CARLOS_SOURCE_REVISION: string;
export declare const OSCAR_TRAINING_FORM = "oscar-training-intake";
export declare const OSCAR_PAGES: {
    readonly schedule: "Schedule";
    readonly search: "Search";
    readonly 'master-record': "Master Record";
    readonly echart: "eChart";
    readonly eforms: "eForms";
    readonly 'add-eform': "Add eForm";
    readonly 'manage-eforms': "Manage eForms";
    readonly lfp: "LFP Practice Day";
};
export type OscarPage = keyof typeof OSCAR_PAGES;
export declare function oscarInitialState(page: OscarPage): HostRecord;
export declare const oscarHostManifest: HostEmulatorManifest;
