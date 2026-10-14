'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { HostOscarEFormSlot } from '../host/types';
import { buildOscarEmulatorFrame, isOscarEFormValues, OSCAR_FRAME_CHANNEL } from './bridge';
import { useLatestRef } from '../host/use-latest-ref';

export function OscarEFormFrame({ slot, html, prefill }: { slot: HostOscarEFormSlot; html: string; prefill: Record<string, string> }) {
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  const [token] = useState(() => crypto.randomUUID());
  const frame = useRef<HTMLIFrameElement>(null);
  const slotRef = useLatestRef(slot);
  const request = useRef(0);
  const pending = useRef<{ id: number; resolve: (saved: boolean) => void; timer: ReturnType<typeof setTimeout> } | null>(null);
  // Remounting on chart/form identity fixes the opening values; reporting a
  // save must not rebuild the frame and erase the learner's current edits.
  const [initial] = useState(() => ({ values: slot.initialValues, prefill }));
  const srcDoc = useMemo(() => buildOscarEmulatorFrame(html, token, initial.prefill, initial.values), [html, initial, token]);

  useEffect(() => {
    const receive = (event: MessageEvent) => {
      const data = event.data;
      if (event.source !== frame.current?.contentWindow || !data || data.channel !== OSCAR_FRAME_CHANNEL || data.token !== token) return;
      if (data.kind === 'ready') { setReady(true); return; }
      if (data.kind !== 'saved' && data.kind !== 'blocked') return;
      if (data.request !== null && data.request !== pending.current?.id) return;
      const saved = data.kind === 'saved' && isOscarEFormValues(data.values);
      if (pending.current && data.request === pending.current.id) {
        clearTimeout(pending.current.timer); pending.current.resolve(saved); pending.current = null;
      }
      // Resolve before the shell closes this frame after a successful save.
      if (saved) { setError(''); slotRef.current.onSubmit(data.values); }
      else setError('The eForm was not saved. Complete the required fields and resolve the validation messages.');
    };
    window.addEventListener('message', receive);
    return () => {
      window.removeEventListener('message', receive);
      if (pending.current) { clearTimeout(pending.current.timer); pending.current.resolve(false); pending.current = null; }
    };
  }, [slotRef, token]);

  useEffect(() => {
    if (!ready) return;
    const registerSubmit = slotRef.current.registerSubmit;
    registerSubmit(() => new Promise<boolean>(resolve => {
      if (pending.current || !frame.current?.contentWindow) { resolve(false); return; }
      const id = ++request.current;
      const timer = setTimeout(() => {
        if (pending.current?.id !== id) return;
        pending.current = null; setError('The eForm did not respond. Close and reopen it to try again.'); resolve(false);
      }, 10_000);
      pending.current = { id, resolve, timer };
      frame.current.contentWindow.postMessage({ channel: OSCAR_FRAME_CHANNEL, token, kind: 'submit', request: id }, '*');
    }));
    return () => registerSubmit(null);
  }, [ready, slotRef, token]);

  return <div>
    {error && <p role="alert">{error}</p>}
    <iframe ref={frame} title="OSCAR eForm" sandbox="allow-scripts" srcDoc={srcDoc} className="oscar-eform-frame" />
  </div>;
}
