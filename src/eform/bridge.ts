import type { HostOscarEFormValues } from '../host/types';

const scriptJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
export const OSCAR_FRAME_CHANNEL = 'webforms.oscar-emulator.v1';

/** Validate the opaque-origin frame's message before retaining named values. */
export function isOscarEFormValues(value: unknown): value is HostOscarEFormValues {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const entries = Object.entries(value);
  if (entries.length > 4096) return false;
  let size = 0;
  for (const [name, values] of entries) {
    if (!name || name.length > 256 || !Array.isArray(values) || values.length > 1024 || values.some(item => typeof item !== 'string')) return false;
    size += name.length + values.reduce((total, item) => total + item.length, 0);
    if (size > 2_000_000) return false;
  }
  return true;
}

/**
 * Adapt generated Webforms HTML, including ZIP imports. No JSPs are executed.
 * Prefill and saved inputs are applied before the existing runtime boots.
 * Its submission guards remain responsible for validation and answer carriers.
 */
export function buildOscarEmulatorFrame(html: string, token: string, prefill: Record<string, string>, saved: HostOscarEFormValues): string {
  const setup = `<script>(function(){
    var prefill=${scriptJson(prefill)},saved=${scriptJson(saved)};
    Array.from(document.querySelectorAll('[oscarDB]')).forEach(function(control){
      var tag=control.getAttribute('oscarDB');
      if(Object.prototype.hasOwnProperty.call(prefill,tag)) {
        control.setAttribute('value',prefill[tag]);control.value=prefill[tag];
      }
    });
    Array.from(document.getElementById('inputForm').elements).forEach(function(control){
      if(!Object.prototype.hasOwnProperty.call(saved,control.name)) return;
      var values=saved[control.name];
      if(control.type==='checkbox'||control.type==='radio') control.checked=values.indexOf(control.value)!==-1;
      else if(control.tagName==='SELECT'&&control.multiple) Array.from(control.options).forEach(function(option){option.selected=values.indexOf(option.value)!==-1;});
      else control.value=values[0]||'';
    });
  })();</script>`;
  const bridge = `<script>(function(){
    var token=${scriptJson(token)},channel=${scriptJson(OSCAR_FRAME_CHANNEL)},form=document.getElementById('inputForm'),request=null,sent=false;
    function post(kind,extra){parent.postMessage(Object.assign({channel:channel,token:token,kind:kind},extra||{}),'*');}
    function submit(){
      var values=Object.create(null);new FormData(form).forEach(function(value,name){if(typeof value==='string')(values[name]||(values[name]=[])).push(value);});
      sent=true;post('saved',{values:values,request:request});
    }
    // Runtime wraps this prototype and calls it only after its save guards pass.
    // Native submit events are intercepted below instead of posting to a server.
    window.addEventListener('message',function(event){
      var data=event.data;if(event.source!==parent||!data||data.channel!==channel||data.token!==token||data.kind!=='submit')return;
      // Dispatch through the runtime's submit guards without asking the
      // sandbox to perform a native navigation to a nonexistent server.
      request=data.request;sent=false;form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));
      if(!sent)post('blocked',{request:request});request=null;
    });
    form.addEventListener('submit',function(event){if(event.defaultPrevented)return;event.preventDefault();submit();});
    post('ready');
  })();</script>`;
  // Set the base native submit implementation BEFORE the runtime wraps it.
  const direct = `<script>HTMLFormElement.prototype.submit=function(){this.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));};</script>`;
  const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'">`;
  // The policy must precede any package markup, including scripts in <head>.
  return html.replace(/<head>/i, `<head>${policy}<style>#wf-toolbar input[type=submit],#wf-print{display:none!important}</style>`)
    .replace('<script>', `${setup}${direct}<script>`)
    .replace('</body>', `${bridge}</body>`);
}
