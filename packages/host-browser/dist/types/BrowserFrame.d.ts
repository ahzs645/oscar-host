import { type ReactNode } from 'react';
import './browser.css';
export interface BrowserTabItem {
    id: string;
    anchorId: string;
    title: string;
}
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
/** Neutral simulated browser chrome; URLs describe the view and never navigate the real browser. */
export declare function BrowserFrame({ tabs, active, url, namespace, favicon, legacyClass, className, canGoBack, canGoForward, onBack, onForward, onReload, onSwitch, onClose, children }: BrowserFrameProps): import("react").JSX.Element;
