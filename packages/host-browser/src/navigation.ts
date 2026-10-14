/** Browser navigation contains host views; records and form drafts belong to the host. */
export interface BrowserTab<View> {
  id: string;
  view: View;
  opener: string | null;
  seq: number;
  history?: { entries: View[]; index: number };
  reload?: number;
}
export interface BrowserState<View> { tabs: BrowserTab<View>[]; activeTab: string }
export function createTab<View>(id: string, view: View, opener: string | null = null, seq = 0): BrowserTab<View> {
  return { id, view, opener, seq, history: { entries: [view], index: 0 }, reload: 0 };
}
/** Optional history supports host sessions saved before history was introduced. */
export function historyOf<View>(tab: BrowserTab<View>) {
  return tab.history ?? { entries: [tab.view], index: 0 };
}
export function updateTab<View>(tab: BrowserTab<View>, view: View, routeKey: (view: View) => string): BrowserTab<View> {
  const history = historyOf(tab);
  if (routeKey(tab.view) === routeKey(view)) {
    const entries = history.entries.map((entry, index) => index === history.index ? view : entry);
    return { ...tab, view, history: { ...history, entries } };
  }
  const entries = [...history.entries.slice(0, history.index + 1), view];
  return { ...tab, view, history: { entries, index: entries.length - 1 } };
}
export function travelTab<View>(tab: BrowserTab<View>, delta: -1 | 1): BrowserTab<View> {
  const history = historyOf(tab);
  const index = history.index + delta;
  if (index < 0 || index >= history.entries.length) return tab;
  return { ...tab, view: history.entries[index], history: { ...history, index } };
}
export function reloadTab<View>(tab: BrowserTab<View>): BrowserTab<View> {
  return { ...tab, reload: (tab.reload ?? 0) + 1 };
}
/** A named window is reused; new windows follow their opener and its siblings. */
export function openTab<View>(state: BrowserState<View>, id: string, view: View): BrowserState<View> {
  if (state.tabs.some(tab => tab.id === id)) return { ...state, activeTab: id };
  let at = state.tabs.findIndex(tab => tab.id === state.activeTab) + 1;
  while (state.tabs[at]?.opener === state.activeTab) at += 1;
  const tab = createTab(id, view, state.activeTab, Math.max(0, ...state.tabs.map(entry => entry.seq)) + 1);
  return { tabs: [...state.tabs.slice(0, at), tab, ...state.tabs.slice(at)], activeTab: id };
}
export function switchTab<View>(state: BrowserState<View>, id: string): BrowserState<View> {
  return state.tabs.some(tab => tab.id === id) ? { ...state, activeTab: id } : state;
}
/** Keep a usable last tab; close the active one back to its opener or neighbour. */
export function closeTab<View>(state: BrowserState<View>, id: string): BrowserState<View> {
  const index = state.tabs.findIndex(tab => tab.id === id);
  if (index < 0 || state.tabs.length < 2) return state;
  const tabs = state.tabs.filter(tab => tab.id !== id);
  const target = tabs.find(tab => tab.id === state.tabs[index].opener) ?? tabs[index] ?? tabs[index - 1];
  return { tabs, activeTab: id === state.activeTab ? target.id : state.activeTab };
}
