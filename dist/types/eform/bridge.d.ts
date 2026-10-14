import type { HostOscarEFormValues } from '../host/types';
export declare const OSCAR_FRAME_CHANNEL = "webforms.oscar-emulator.v1";
/** Validate the opaque-origin frame's message before retaining named values. */
export declare function isOscarEFormValues(value: unknown): value is HostOscarEFormValues;
/**
 * Adapt generated Webforms HTML, including ZIP imports. No JSPs are executed.
 * Prefill and saved inputs are applied before the existing runtime boots.
 * Its submission guards remain responsible for validation and answer carriers.
 */
export declare function buildOscarEmulatorFrame(html: string, token: string, prefill: Record<string, string>, saved: HostOscarEFormValues): string;
