import { useInsertionEffect as e, useRef as t } from "react";
//#region src/host/use-latest-ref.ts
function n(n) {
	let r = t(n);
	return e(() => {
		r.current = n;
	}), r;
}
//#endregion
export { n as t };
