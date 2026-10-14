'use client';

import { useId, useRef, type ReactNode, type KeyboardEvent } from 'react';
const CONTROL_FOCUS = 'host-browser-focus';
import './browser.css';

export interface BrowserTabItem { id: string; anchorId: string; title: string }
export interface BrowserFrameProps {
  tabs: BrowserTabItem[];
  active: string;
  url: string;
  namespace: string;
  favicon?: string;
  /** Compatibility classes let existing host captures and selectors keep working. */
  legacyClass?: string;
  className?: string;
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
  onReload: () => void;
  onSwitch: (tab: string) => void;
  onClose: (tab: string) => void;
  children: ReactNode;
}
function Icon({ name }: { name: 'back' | 'forward' | 'reload' | 'close' | 'lock' }) {
  const paths = { back: 'M19 12H5m7-7-7 7 7 7', forward: 'M5 12h14m-7-7 7 7-7 7', reload: 'M20 7v5h-5M20 12a8 8 0 1 0-2 5M20 7l-3-3', close: 'm6 6 12 12M18 6 6 18', lock: 'M7 10V7a5 5 0 0 1 10 0v3M6 10h12v11H6Z' };
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
/** Neutral simulated browser chrome; URLs describe the view and never navigate the real browser. */
export function BrowserFrame({ tabs, active, url, namespace, favicon = '•', legacyClass, className, canGoBack, canGoForward, onBack, onForward, onReload, onSwitch, onClose, children }: BrowserFrameProps) {
  const strip = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const tabId = (id: string) => `${panelId}-tab-${id}`;
  const cls = (part = '') => `host-browser${part ? `__${part}` : ''}${legacyClass ? ` ${legacyClass}${part ? `__${part}` : ''}` : ''}`;
  const anchor = (part: string) => ({ 'data-tutorial-id': `${namespace}.browser.${part}` });
  function keydown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length
      : event.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length
        : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
    if (next === null) return;
    event.preventDefault(); onSwitch(tabs[next].id);
    strip.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }
  return <div className={`${cls()}${className ? ` ${className}` : ''}`}>
    <div ref={strip} className={cls('strip')} role="tablist" aria-label="Browser tabs">
      {tabs.map((tab, index) => <div key={tab.id} className={`${cls('tab')}${tab.id === active ? ' is-active' : ''}`}>
        <button type="button" role="tab" id={tabId(tab.id)} aria-controls={panelId} aria-selected={tab.id === active} tabIndex={tab.id === active ? 0 : -1}
          className={`${cls('tab-main')} ${CONTROL_FOCUS}`} title={tab.title} onClick={() => onSwitch(tab.id)} onKeyDown={event => keydown(event, index)} {...anchor(`tab.${tab.anchorId}`)}>
          <span className={cls('favicon')} aria-hidden="true">{favicon}</span><span className={cls('title')}>{tab.title}</span>
        </button>
        {tabs.length > 1 && <button type="button" className={`${cls('close')} ${CONTROL_FOCUS}`} aria-label={`Close ${tab.title}`} onClick={() => onClose(tab.id)} {...anchor(`close.${tab.anchorId}`)}><Icon name="close" /></button>}
      </div>)}
    </div>
    <div className={cls('toolbar')}><div className={cls('nav')}>
      <button type="button" className={CONTROL_FOCUS} aria-label="Back" disabled={!canGoBack} onClick={onBack} {...anchor('back')}><Icon name="back" /></button>
      <button type="button" className={CONTROL_FOCUS} aria-label="Forward" disabled={!canGoForward} onClick={onForward} {...anchor('forward')}><Icon name="forward" /></button>
      <button type="button" className={CONTROL_FOCUS} aria-label="Reload" onClick={onReload} {...anchor('reload')}><Icon name="reload" /></button>
    </div><div className={cls('omnibox')} role="group" aria-label="Simulated address"><Icon name="lock" /><span>{url}</span></div></div>
    <div className={cls('page')} id={panelId} role="tabpanel" aria-labelledby={tabId(active)}>{children}</div>
  </div>;
}
