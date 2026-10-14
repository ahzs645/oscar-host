import { t as e } from "./use-latest-ref-rFe5haIr.js";
import { useEffect as t, useMemo as n, useRef as r, useState as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/eform/bridge.ts
var s = (e) => JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029"), c = "webforms.oscar-emulator.v1";
function l(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let t = Object.entries(e);
	if (t.length > 4096) return !1;
	let n = 0;
	for (let [e, r] of t) if (!e || e.length > 256 || !Array.isArray(r) || r.length > 1024 || r.some((e) => typeof e != "string") || (n += e.length + r.reduce((e, t) => e + t.length, 0), n > 2e6)) return !1;
	return !0;
}
function u(e, t, n, r) {
	let i = `<script>(function(){
    var prefill=${s(n)},saved=${s(r)};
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
  })();<\/script>`, a = `<script>(function(){
    var token=${s(t)},channel=${s(c)},form=document.getElementById('inputForm'),request=null,sent=false;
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
  })();<\/script>`;
	return e.replace(/<head>/i, "<head><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'\"><style>#wf-toolbar input[type=submit],#wf-print{display:none!important}</style>").replace("<script>", `${i}<script>HTMLFormElement.prototype.submit=function(){this.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));};<\/script><script>`).replace("</body>", `${a}</body>`);
}
//#endregion
//#region src/eform/Frame.tsx
function d({ slot: s, html: d, prefill: f }) {
	let [p, m] = i(""), [h, g] = i(!1), [_] = i(() => crypto.randomUUID()), v = r(null), y = e(s), b = r(0), x = r(null), [S] = i(() => ({
		values: s.initialValues,
		prefill: f
	})), C = n(() => u(d, _, S.prefill, S.values), [
		d,
		S,
		_
	]);
	return t(() => {
		let e = (e) => {
			let t = e.data;
			if (e.source !== v.current?.contentWindow || !t || t.channel !== "webforms.oscar-emulator.v1" || t.token !== _) return;
			if (t.kind === "ready") {
				g(!0);
				return;
			}
			if (t.kind !== "saved" && t.kind !== "blocked" || t.request !== null && t.request !== x.current?.id) return;
			let n = t.kind === "saved" && l(t.values);
			x.current && t.request === x.current.id && (clearTimeout(x.current.timer), x.current.resolve(n), x.current = null), n ? (m(""), y.current.onSubmit(t.values)) : m("The eForm was not saved. Complete the required fields and resolve the validation messages.");
		};
		return window.addEventListener("message", e), () => {
			window.removeEventListener("message", e), x.current &&= (clearTimeout(x.current.timer), x.current.resolve(!1), null);
		};
	}, [y, _]), t(() => {
		if (!h) return;
		let e = y.current.registerSubmit;
		return e(() => new Promise((e) => {
			if (x.current || !v.current?.contentWindow) {
				e(!1);
				return;
			}
			let t = ++b.current, n = setTimeout(() => {
				x.current?.id === t && (x.current = null, m("The eForm did not respond. Close and reopen it to try again."), e(!1));
			}, 1e4);
			x.current = {
				id: t,
				resolve: e,
				timer: n
			}, v.current.contentWindow.postMessage({
				channel: c,
				token: _,
				kind: "submit",
				request: t
			}, "*");
		})), () => e(null);
	}, [
		h,
		y,
		_
	]), /* @__PURE__ */ o("div", { children: [p && /* @__PURE__ */ a("p", {
		role: "alert",
		children: p
	}), /* @__PURE__ */ a("iframe", {
		ref: v,
		title: "OSCAR eForm",
		sandbox: "allow-scripts",
		srcDoc: C,
		className: "oscar-eform-frame"
	})] });
}
//#endregion
export { c as OSCAR_FRAME_CHANNEL, d as OscarEFormFrame, u as buildOscarEmulatorFrame, l as isOscarEFormValues };
