/** Browser navigation contains host views; records and form drafts belong to the host. */
export interface BrowserTab<View> {
    id: string;
    view: View;
    opener: string | null;
    seq: number;
    history?: {
        entries: View[];
        index: number;
    };
    reload?: number;
}
export interface BrowserState<View> {
    tabs: BrowserTab<View>[];
    activeTab: string;
}
export declare function createTab<View>(id: string, view: View, opener?: string | null, seq?: number): BrowserTab<View>;
/** Optional history supports host sessions saved before history was introduced. */
export declare function historyOf<View>(tab: BrowserTab<View>): {
    entries: View[];
    index: number;
};
export declare function updateTab<View>(tab: BrowserTab<View>, view: View, routeKey: (view: View) => string): BrowserTab<View>;
export declare function travelTab<View>(tab: BrowserTab<View>, delta: -1 | 1): BrowserTab<View>;
export declare function reloadTab<View>(tab: BrowserTab<View>): BrowserTab<View>;
/** A named window is reused; new windows follow their opener and its siblings. */
export declare function openTab<View>(state: BrowserState<View>, id: string, view: View): BrowserState<View>;
export declare function switchTab<View>(state: BrowserState<View>, id: string): BrowserState<View>;
/** Keep a usable last tab; close the active one back to its opener or neighbour. */
export declare function closeTab<View>(state: BrowserState<View>, id: string): BrowserState<View>;
