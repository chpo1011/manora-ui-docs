const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AspectRatio.stories-CBCtdkn0.js","assets/Image-CcwmCf5m.js","assets/Button.stories-ZYMawCx7.js","assets/picture-COLeR6RZ.js","assets/ButtonGroup.stories-BcccYXI9.js","assets/Menu-CWogIFke.js","assets/Chart.stories-Bdujs3oB.js","assets/BarChart-BrZMjHYl.js","assets/Combobox.stories-B0nL1yyh.js","assets/CommandPalette.stories-BU7woLDT.js","assets/Modal-fNWTtcZn.js","assets/ConfirmDialog.stories-BPaYW2GY.js","assets/ConfirmDialog-D6XwSr_h.js","assets/DatePicker.stories-C6zFC6fc.js","assets/DateRangePicker.stories-BxJh-4TY.js","assets/EmptyState.stories-BPapiHyX.js","assets/EmptyState-BWBT4W0x.js","assets/IconButton.stories-BcUKzEIf.js","assets/Image.stories-X2bSS9Wz.js","assets/Menu.stories-BPqsYupF.js","assets/Modal.stories-D5Sr-Bd1.js","assets/NumberInput.stories-ThyANzCv.js","assets/PinInput.stories-BDlVHgJH.js","assets/Select.stories-Diir1jqK.js","assets/Table.stories-D78QtSvr.js","assets/useTable-Co2cxZLK.js","assets/TextField.stories-CiBcmzMO.js","assets/Textarea.stories-COlUrNGx.js","assets/TimePicker.stories-PWn-pgOa.js","assets/Toast.stories-Tc4nM0Xg.js","assets/Toast-B4ZI1muG.js","assets/settings-R8IVpASQ.js","assets/shop-dashboard-BSWe-z3T.js"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var O=/\/+/g;function k(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function A(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function j(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,j(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+k(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(O,`$&/`)+`/`),j(o,r,i,``,function(e){return e})):o!=null&&(D(o)&&(o=function(e,t){return E(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(O,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+k(a,u),c+=j(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+k(a,u++),c+=j(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return j(A(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function M(e,t,n){if(e==null)return e;var r=[],i=0;return j(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ee(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var N=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function P(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,N)}catch(e){N(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function te(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else P(te.bind(null,e))}var F={map:M,forEach:function(e,t,n){M(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return M(e,function(){t++}),t},toArray:function(e){return M(e,function(e){return e})||[]},only:function(e){if(!D(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=F,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=te,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=D,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ee}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=P,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function u(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=u(e))!==null)return t;e=e.sibling}return null}function f(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&f(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=m(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var b=null,x=null;function S(e,t,n){return e===n||e===t&&(b=e,!0)}function C(e,t,n){return e===n?(x=e,!1):e===t&&(x!==null&&(b=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function T(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var E=Object.assign,D=Symbol.for(`react.element`),O=Symbol.for(`react.transitional.element`),k=Symbol.for(`react.portal`),A=Symbol.for(`react.fragment`),j=Symbol.for(`react.strict_mode`),M=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),N=Symbol.for(`react.context`),P=Symbol.for(`react.forward_ref`),te=Symbol.for(`react.suspense`),F=Symbol.for(`react.suspense_list`),ne=Symbol.for(`react.memo`),re=Symbol.for(`react.lazy`),ie=Symbol.for(`react.activity`),ae=Symbol.for(`react.legacy_hidden`),oe=Symbol.for(`react.memo_cache_sentinel`),se=Symbol.for(`react.view_transition`),ce=Symbol.for(`react.recoverable`),le=Symbol.iterator;function ue(e){return typeof e!=`object`||!e?null:typeof(e=le&&e[le]||e[`@@iterator`])==`function`?e:null}var de=Symbol.for(`react.client.reference`);function fe(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===de?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case A:return`Fragment`;case M:return`Profiler`;case j:return`StrictMode`;case te:return`Suspense`;case F:return`SuspenseList`;case ie:return`Activity`;case se:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case k:return`Portal`;case N:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case P:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case ne:return(t=e.displayName||null)===null?fe(e.type)||`Memo`:t;case re:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}var pe=Array.isArray,I=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me={pending:!1,data:null,method:null,action:null},he=[],ge=-1;function _e(e){return{current:e}}function R(e){0>ge||(e.current=he[ge],he[ge]=null,ge--)}function z(e,t){ge++,he[ge]=e.current,e.current=t}var ve=_e(null),ye=_e(null),be=_e(null),xe=_e(null);function Se(e,t){switch(z(be,t),z(ye,e),z(ve,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}R(ve),z(ve,e)}function Ce(){R(ve),R(ye),R(be)}function we(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,z(xe,e)),t=ve.current;var n=ab(t,e.type);t!==n&&(z(ye,e),z(ve,n))}function Te(e){ye.current===e&&(R(ve),R(ye)),xe.current===e&&(R(xe),_5._currentValue=me)}var Ee,et;function tt(e){if(Ee===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ee=t&&t[1]||``,et=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ee+e+et}var nt=!1;function rt(e,t){if(!e||nt)return``;nt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{nt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?tt(n):``}function it(e,t){switch(e.tag){case 26:case 27:case 5:return tt(e.type);case 16:return tt(`Lazy`);case 13:return e.child!==t&&t!==null?tt(`Suspense Fallback`):tt(`Suspense`);case 19:return tt(`SuspenseList`);case 0:case 15:return rt(e.type,!1);case 11:return rt(e.type.render,!1);case 1:return rt(e.type,!0);case 31:return tt(`Activity`);case 30:return tt(`ViewTransition`);default:return``}}function at(e){try{var t=``,n=null;do t+=it(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ot=Object.prototype.hasOwnProperty,st=t.unstable_scheduleCallback,ct=t.unstable_cancelCallback,lt=t.unstable_shouldYield,ut=t.unstable_requestPaint,dt=t.unstable_now,ft=t.unstable_getCurrentPriorityLevel,pt=t.unstable_ImmediatePriority,mt=t.unstable_UserBlockingPriority,ht=t.unstable_NormalPriority,gt=t.unstable_LowPriority,_t=t.unstable_IdlePriority,vt=t.log,yt=t.unstable_setDisableYieldValue,bt=null,xt=null;function St(e){if(typeof vt==`function`&&yt(e),xt&&typeof xt.setStrictMode==`function`)try{xt.setStrictMode(bt,e)}catch{}}var Ct=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(wt(e)/Tt|0)|0},wt=Math.log,Tt=Math.LN2,Et=256,en=262144,tn=4194304;function nn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function rn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=nn(n)):i=nn(o):i=nn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=nn(n)):i=nn(o):i=nn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function an(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function on(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Ct(n),i=1<<r;t|=e[r],n&=~i}return t}function sn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function cn(){var e=tn;return!((tn<<=1)&62914560)&&(tn=4194304),e}function ln(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function un(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function dn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ct(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&fn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function fn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ct(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function pn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ct(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function mn(e,t){var n=t&-t;return((n=n&42?1:hn(n))&(e.suspendedLanes|t))===0?n:0}function hn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function gn(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function _n(){var e=L.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function vn(e,t){var n=L.p;try{return L.p=e,t()}finally{L.p=n}}var yn=Math.random().toString(36).slice(2),bn=`__reactFiber$`+yn,xn=`__reactProps$`+yn,Sn=`__reactContainer$`+yn,Cn=`__reactEvents$`+yn,wn=`__reactListeners$`+yn,Tn=`__reactHandles$`+yn,En=`__reactResources$`+yn,er=`__reactMarker$`+yn,tr=`__reactLoad$`+yn;function nr(e){delete e[bn],delete e[xn],delete e[wn],delete e[Tn]}function B(e){var t;if(t=e[bn])return t;for(var n=e.parentNode;n;){if(t=n[Sn]||n[bn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[bn])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function rr(e){if(e=e[bn]||e[Sn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ir(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function ar(e){var t=e[En];return t||=e[En]={hoistableStyles:new Map,hoistableScripts:new Map}}function or(e){e[er]=!0}function sr(e){e[tr]=void 0}var cr=new Set,lr={};function ur(e,t){dr(e,t),dr(e+`Capture`,t)}function dr(e,t){for(lr[e]=t,e=0;e<t.length;e++)cr.add(t[e])}var fr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),pr={},mr={};function hr(e){return ot.call(mr,e)?!0:ot.call(pr,e)?!1:fr.test(e)?mr[e]=!0:(pr[e]=!0,!1)}var V=!1;function gr(){var e=V;return V=!1,e}function _r(e,t,n){if(hr(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function vr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function yr(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function br(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function xr(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Sr(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Cr(e){if(!e._valueTracker){var t=xr(e)?`checked`:`value`;e._valueTracker=Sr(e,t,``+e[t])}}function wr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=xr(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var Tr=/[\n"\\]/g;function Er(e){return e.replace(Tr,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ei(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+br(t)):e.value!==``+br(t)&&(e.value=``+br(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):ni(e,br(n)):o===`number`&&e.value==t?ni(e,br(e.value)):ni(e,br(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+br(s):e.removeAttribute(`name`)}function ti(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Cr(e);return}n=n==null?``:``+br(n),t=t==null?n:``+br(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Cr(e)}function ni(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function ri(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+br(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ii(e,t,n){t!=null&&((t=``+br(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+br(n)}function ai(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(pe(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=br(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),Cr(e)}function oi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var si=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function ci(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||si.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function li(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,V=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(ci(e,a,r),V=!0)}else for(var o in t)t.hasOwnProperty(o)&&ci(e,o,t[o])}function ui(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var di=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),fi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function pi(e){return fi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function mi(){}var hi=null;function gi(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _i=null,vi=null;function yi(e){var t=rr(e);if(t&&(e=t.stateNode)){var n=e[xn]||null;switch(e=t.stateNode,t.type){case`input`:if(ei(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Er(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[xn]||null;if(!a)throw Error(i(90));ei(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&wr(r)}break;case`textarea`:ii(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&ri(e,!!n.multiple,t,!1)}}}var bi=!1;function xi(e,t,n){if(bi)return e(t,n);bi=!0;try{return e(t)}finally{if(bi=!1,(_i!==null||vi!==null)&&(s4(),_i&&(t=_i,e=vi,vi=_i=null,yi(t),e)))for(t=0;t<e.length;t++)yi(e[t])}}function Si(e,t){var n=e.stateNode;if(n===null)return null;var r=n[xn]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Ci=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,wi=!1;if(Ci)try{var Ti={};Object.defineProperty(Ti,"passive",{get:function(){wi=!0}}),window.addEventListener(`test`,Ti,Ti),window.removeEventListener(`test`,Ti,Ti)}catch{wi=!1}var Ei=null,ea=null,ta=null;function na(){if(ta)return ta;var e,t=ea,n=t.length,r,i=`value`in Ei?Ei.value:Ei.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return ta=i.slice(e,1<r?1-r:void 0)}function ra(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ia(){return!0}function H(){return!1}function aa(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ia:H,this.isPropagationStopped=H,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ia)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ia)},persist:function(){},isPersistent:ia}),t}var oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sa=aa(oa),ca=E({},oa,{view:0,detail:0}),la=aa(ca),ua,da,fa,pa=E({},ca,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==fa&&(fa&&e.type===`mousemove`?(ua=e.screenX-fa.screenX,da=e.screenY-fa.screenY):da=ua=0,fa=e),ua)},movementY:function(e){return`movementY`in e?e.movementY:da}}),ma=aa(pa),ha=aa(E({},pa,{dataTransfer:0})),ga=aa(E({},ca,{relatedTarget:0})),_a=aa(E({},oa,{animationName:0,elapsedTime:0,pseudoElement:0})),va=aa(E({},oa,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ya=aa(E({},oa,{data:0})),ba={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},xa={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Sa={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Ca(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Sa[e])?!!t[e]:!1}function wa(){return Ca}var Ta=aa(E({},ca,{key:function(e){if(e.key){var t=ba[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=ra(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?xa[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wa,charCode:function(e){return e.type===`keypress`?ra(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?ra(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Ea=aa(E({},pa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),eo=aa(E({},oa,{submitter:0})),to=aa(E({},ca,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wa})),no=aa(E({},oa,{propertyName:0,elapsedTime:0,pseudoElement:0})),ro=aa(E({},pa,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),io=aa(E({},oa,{newState:0,oldState:0,source:0})),ao=[9,13,27,32],oo=Ci&&`CompositionEvent`in window,so=null;Ci&&`documentMode`in document&&(so=document.documentMode);var co=Ci&&`TextEvent`in window&&!so,lo=Ci&&(!oo||so&&8<so&&11>=so),uo=` `,fo=!1;function po(e,t){switch(e){case`keyup`:return ao.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function U(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var mo=!1;function ho(e,t){switch(e){case`compositionend`:return U(t);case`keypress`:return t.which===32?(fo=!0,uo):null;case`textInput`:return(e=t.data)===uo&&fo?null:e;default:return null}}function go(e,t){if(mo)return e===`compositionend`||!oo&&po(e,t)?(e=na(),ta=ea=Ei=null,mo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return lo&&t.locale!==`ko`?null:t.data;default:return null}}var _o={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!_o[e.type]:t===`textarea`}function yo(e,t,n,r){_i?vi?vi.push(r):vi=[r]:_i=r,t=m6(t,`onChange`),0<t.length&&(n=new sa(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var bo=null,xo=null;function So(e){s6(e,0)}function Co(e){if(wr(ir(e)))return e}function wo(e,t){if(e===`change`)return t}var To=!1;if(Ci){var Eo;if(Ci){var es=`oninput`in document;if(!es){var ts=document.createElement(`div`);ts.setAttribute(`oninput`,`return;`),es=typeof ts.oninput==`function`}Eo=es}else Eo=!1;To=Eo&&(!document.documentMode||9<document.documentMode)}function ns(){bo&&(bo.detachEvent(`onpropertychange`,rs),xo=bo=null)}function rs(e){if(e.propertyName===`value`&&Co(xo)){var t=[];yo(t,xo,e,gi(e)),xi(So,t)}}function is(e,t,n){e===`focusin`?(ns(),bo=t,xo=n,bo.attachEvent(`onpropertychange`,rs)):e===`focusout`&&ns()}function as(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Co(xo)}function os(e,t){if(e===`click`)return Co(t)}function ss(e,t){if(e===`input`||e===`change`)return Co(t)}var cs=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function ls(e,t){if(cs(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ot.call(t,i)||!cs(e[i],t[i]))return!1}return!0}function us(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ds(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function fs(e,t){var n=ds(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ds(n)}}function ps(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ps(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ms(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=us(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=us(e.document)}return t}function hs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var gs=Ci&&`documentMode`in document&&11>=document.documentMode,_s=null,vs=null,ys=null,bs=!1;function xs(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;bs||_s==null||_s!==us(r)||(r=_s,`selectionStart`in r&&hs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ys&&ls(ys,r)||(ys=r,r=m6(vs,`onSelect`),0<r.length&&(t=new sa(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=_s)))}function Ss(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Cs={animationend:Ss(`Animation`,`AnimationEnd`),animationiteration:Ss(`Animation`,`AnimationIteration`),animationstart:Ss(`Animation`,`AnimationStart`),transitionrun:Ss(`Transition`,`TransitionRun`),transitionstart:Ss(`Transition`,`TransitionStart`),transitioncancel:Ss(`Transition`,`TransitionCancel`),transitionend:Ss(`Transition`,`TransitionEnd`)},ws={},Ts={};Ci&&(Ts=document.createElement(`div`).style,`AnimationEvent`in window||(delete Cs.animationend.animation,delete Cs.animationiteration.animation,delete Cs.animationstart.animation),`TransitionEvent`in window||delete Cs.transitionend.transition);function Es(e){if(ws[e])return ws[e];if(!Cs[e])return e;var t=Cs[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ts)return ws[e]=t[n];return e}var ec=Es(`animationend`),tc=Es(`animationiteration`),nc=Es(`animationstart`),rc=Es(`transitionrun`),ic=Es(`transitionstart`),ac=Es(`transitioncancel`),oc=Es(`transitionend`),sc=new Map,cc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);cc.push(`scrollEnd`);function lc(e,t){sc.set(e,t),ur(t,[e])}var uc=0;function dc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=h2.identifierPrefix;var n=uc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function fc(e){if(e==null||typeof e==`string`)return e;var t=null,n=C2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function pc(e,t){return e=fc(e),(t=fc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var mc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},hc=[],gc=0,_c=0;function vc(){for(var e=gc,t=_c=gc=0;t<e;){var n=hc[t];hc[t++]=null;var r=hc[t];hc[t++]=null;var i=hc[t];hc[t++]=null;var a=hc[t];if(hc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Sc(n,i,a)}}function yc(e,t,n,r){hc[gc++]=e,hc[gc++]=t,hc[gc++]=n,hc[gc++]=r,_c|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function bc(e,t,n,r){return yc(e,t,n,r),Cc(e)}function xc(e,t){return yc(e,null,null,t),Cc(e)}function Sc(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ct(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Cc(e){if(50<w2)throw w2=0,T2=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var wc={};function Tc(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ec(e,t,n,r){return new Tc(e,t,n,r)}function el(e){return!(!(e=e.prototype)||!e.isReactComponent)}function tl(e,t){var n=e.alternate;return n===null?(n=Ec(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function nl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function rl(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)el(r)&&(s=1);else if(typeof r==`string`)s=r5(e,n,ve.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ie:return e=Ec(31,n,t,a),e.elementType=ie,e.lanes=o,e;case A:return il(n.children,a,o,t);case j:s=8,a|=24;break;case M:return e=Ec(12,n,t,a|2),e.elementType=M,e.lanes=o,e;case te:return e=Ec(13,n,t,a),e.elementType=te,e.lanes=o,e;case F:return e=Ec(19,n,t,a),e.elementType=F,e.lanes=o,e;case ae:case se:return e=a|32,e=Ec(30,n,t,e),e.elementType=se,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case N:s=10;break e;case ee:s=9;break e;case P:s=11;break e;case ne:s=14;break e;case re:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ec(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function il(e,t,n,r){return e=Ec(7,e,r,t),e.lanes=n,e}function al(e,t,n){return e=Ec(6,e,null,t),e.lanes=n,e}function ol(e){var t=Ec(18,null,null,0);return t.stateNode=e,t}function sl(e,t,n){return t=Ec(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var cl=new WeakMap;function ll(e,t){if(typeof e==`object`&&e){var n=cl.get(e);return n===void 0?(t={value:e,source:t,stack:at(t)},cl.set(e,t),t):n}return{value:e,source:t,stack:at(t)}}var ul=[],dl=0,fl=null,pl=0,ml=[],hl=0,gl=null,_l=1,vl=``;function yl(e,t){ul[dl++]=pl,ul[dl++]=fl,fl=e,pl=t}function bl(e,t,n){ml[hl++]=_l,ml[hl++]=vl,ml[hl++]=gl,gl=e;var r=_l;e=vl;var i=32-Ct(r)-1;r&=~(1<<i),n+=1;var a=32-Ct(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,_l=1<<32-Ct(t)+i|n<<i|r,vl=a+e}else _l=1<<a|n<<i|r,vl=e}function xl(e){e.return!==null&&(yl(e,1),bl(e,1,0))}function Sl(e){for(;e===fl;)fl=ul[--dl],ul[dl]=null,pl=ul[--dl],ul[dl]=null;for(;e===gl;)gl=ml[--hl],ml[hl]=null,vl=ml[--hl],ml[hl]=null,_l=ml[--hl],ml[hl]=null}function Cl(e,t){ml[hl++]=_l,ml[hl++]=vl,ml[hl++]=gl,_l=t.id,vl=t.overflow,gl=e}var wl=null,Tl=null,W=!1,El=null,eu=!1,tu=Error(i(519));function nu(e){throw cu(ll(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),tu}function ru(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[bn]=e,t[xn]=r,n){case`dialog`:$(`cancel`,t),$(`close`,t);break;case`iframe`:case`object`:case`embed`:$(`load`,t);break;case`video`:case`audio`:for(n=0;n<a6.length;n++)$(a6[n],t);break;case`source`:$(`error`,t);break;case`img`:case`image`:case`link`:$(`error`,t),$(`load`,t);break;case`details`:$(`toggle`,t);break;case`input`:$(`invalid`,t),ti(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:$(`invalid`,t);break;case`textarea`:$(`invalid`,t),ai(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||b6(t.textContent,n)?(r.popover!=null&&($(`beforetoggle`,t),$(`toggle`,t)),r.onScroll!=null&&$(`scroll`,t),r.onScrollEnd!=null&&$(`scrollend`,t),r.onClick!=null&&(t.onclick=mi),t=!0):t=!1,t||nu(e,!0)}function iu(e){for(wl=e.return;wl;)switch(wl.tag){case 5:case 31:case 13:eu=!1;return;case 27:case 3:eu=!0;return;default:wl=wl.return}}function au(e){if(e!==wl)return!1;if(!W)return iu(e),W=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&Tl&&nu(e),iu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));Tl=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));Tl=ix(e)}else t===27?(t=Tl,hb(e.type)?(e=rx,rx=null,Tl=e):Tl=t):Tl=wl?nx(e.stateNode.nextSibling):null;return!0}function ou(){Tl=wl=null,W=!1}function su(){var e=El;return e!==null&&(s2===null?s2=e:s2.push.apply(s2,e),El=null),e}function cu(e){El===null?El=[e]:El.push(e)}var lu=_e(null),uu=null,du=null;function fu(e,t,n){z(lu,t._currentValue),t._currentValue=n}function pu(e){e._currentValue=lu.current,R(lu)}function mu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function hu(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),mu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),mu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),mu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function gu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;cs(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===xe.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}a=a.return}return e!==null&&hu(t,e,n,r),t.flags|=262144,e!==null}function _u(e){for(e=e.firstContext;e!==null;){if(!cs(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function vu(e){uu=e,du=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function yu(e){return xu(uu,e)}function bu(e,t){return uu===null&&vu(e),xu(e,t)}function xu(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},du===null){if(e===null)throw Error(i(308));du=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else du=du.next=t;return n}var Su=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Cu=t.unstable_scheduleCallback,wu=t.unstable_NormalPriority,Tu={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Eu(){return{controller:new Su,data:new Map,refCount:0}}function ed(e){e.refCount--,e.refCount===0&&Cu(wu,function(){e.controller.abort()})}function td(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var nd=null,rd=null,id=0,ad=0,od=null;function sd(e,t){if(rd===null){var n=rd=[];id=0,ad=e6(),od={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return id++,t.then(cd,cd),t}function cd(){if(--id===0&&(nd=null,rd!==null)){od!==null&&(od.status=`fulfilled`);var e=rd;rd=null,ad=0,od=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ld(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ud=I.S;I.S=function(e,t){if(u2=dt(),typeof t==`object`&&t&&typeof t.then==`function`&&sd(e,t),nd!==null)for(var n=m3;n!==null;)td(n,nd),n=n.next;if((n=e.types)!==null){for(var r=m3;r!==null;)td(r,n),r=r.next;if(ad!==0){(r=nd)===null&&(r=nd=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}ud!==null&&ud(e,t)};var dd=_e(null);function fd(){var e=dd.current;return e===null?xy.pooledCache:e}function pd(e,t){t===null?z(dd,dd.current):z(dd,t.pool)}function md(){var e=fd();return e===null?null:{parent:Tu._currentValue,pool:e}}var hd=Error(i(460)),gd=Error(i(474)),_d=Error(i(542)),vd={then:function(){}};function yd(e){return(e=e.status)===`fulfilled`||e===`rejected`}function bd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(mi,mi),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,wd(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(mi,mi);else{if((e=xy)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,wd(e),e}throw Sd=t,hd}}function xd(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Sd=e,hd):e}}var Sd=null;function Cd(){if(Sd===null)throw Error(i(459));var e=Sd;return Sd=null,e}function wd(e){if(e===hd||e===_d)throw Error(i(483))}var Td=null,Ed=0;function ef(e){var t=Ed;return Ed+=1,Td===null&&(Td=[]),bd(Td,e,t)}function tf(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function nf(e,t){throw t.$$typeof===D?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function rf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=tl(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=al(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===A?(e=d(e,t,n.props.children,r,n.key),tf(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===re&&xd(i)===t.type)?(t=a(t,n.props),tf(t,n),t.return=e,t):(t=rl(n.type,n.key,n.props,null,e.mode,r),tf(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=sl(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=il(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=al(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case O:return n=rl(t.type,t.key,t.props,null,e.mode,n),tf(n,t),n.return=e,n;case k:return t=sl(t,e.mode,n),t.return=e,t;case re:return t=xd(t),f(e,t,n)}if(pe(t)||ue(t))return t=il(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ef(t),n);if(t.$$typeof===N)return f(e,bu(e,t),n);nf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case O:return n.key===i?l(e,t,n,r):null;case k:return n.key===i?u(e,t,n,r):null;case re:return n=xd(n),p(e,t,n,r)}if(pe(n)||ue(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ef(n),r);if(n.$$typeof===N)return p(e,t,bu(e,n),r);nf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case O:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case k:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case re:return r=xd(r),m(e,t,n,r,i)}if(pe(r)||ue(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ef(r),i);if(r.$$typeof===N)return m(e,t,n,bu(t,r),i);nf(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),W&&yl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return W&&yl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),W&&yl(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),W&&yl(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return W&&yl(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),W&&yl(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===A&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case O:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===A){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),tf(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===re&&xd(l)===r.type){n(e,r.sibling),c=a(r,o.props),tf(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===A?(c=il(o.props.children,e.mode,c,o.key),tf(c,o),c.return=e,e=c):(c=rl(o.type,o.key,o.props,null,e.mode,c),tf(c,o),c.return=e,e=c)}return s(e);case k:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=sl(o,e.mode,c),c.return=e,e=c}return s(e);case re:return o=xd(o),_(e,r,o,c)}if(pe(o))return h(e,r,o,c);if(ue(o)){if(typeof(l=ue(o))!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,ef(o),c);if(o.$$typeof===N)return _(e,r,bu(e,o),c);nf(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=al(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Ed=0;var i=_(e,t,n,r);return Td=null,i}catch(t){if(t===hd||t===_d)throw t;var a=Ec(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var af=rf(!0),of=rf(!1),sf=!1;function cf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function uf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function df(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Y&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Cc(e),Sc(e,null,n),t}return yc(e,r,t,n),Cc(e)}function ff(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,pn(e,n)}}function pf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var mf=!1;function hf(){if(mf){var e=od;if(e!==null)throw e}}function gf(e,t,n,r){mf=!1;var i=e.updateQueue;sf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Z&f)===f:(r&f)===f){f!==0&&f===ad&&(mf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=E({},d,f);break e;case 2:sf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),t2|=o,e.lanes=o,e.memoizedState=d}}function _f(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function vf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)_f(n[e],t)}var yf=_e(null),bf=_e(0);function xf(e,t){e=Ey,z(bf,e),z(yf,t),Ey=e|t.baseLanes}function Sf(){z(bf,Ey),z(yf,yf.current)}function Cf(){Ey=bf.current,R(yf),R(bf)}var wf=_e(null),Tf=null;function Ef(e){var t=e.alternate;z(ip,ip.current&1),z(wf,e),Tf===null&&(t===null||yf.current!==null||t.memoizedState!==null)&&(Tf=e)}function ep(e){z(ip,ip.current),z(wf,e),Tf===null&&(Tf=e)}function tp(e){e.tag===22?(z(ip,ip.current),z(wf,e),Tf===null&&(Tf=e)):np()}function np(){z(ip,ip.current),z(wf,wf.current)}function rp(e){R(wf),Tf===e&&(Tf=null),R(ip)}var ip=_e(0);function ap(e,t){z(wf,wf.current),z(ip,t)}function op(e){R(ip),R(wf),Tf===e&&(Tf=null)}function sp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var cp=0,G=null,lp=null,up=null,dp=!1,fp=!1,pp=!1,mp=0,hp=0,gp=null,_p=0;function K(){throw Error(i(321))}function vp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!cs(e[n],t[n]))return!1;return!0}function yp(e,t,n,r,i,a){return cp=a,G=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,I.H=e===null||e.memoizedState===null?cg:lg,pp=!1,a=n(r,i),pp=!1,fp&&(a=xp(t,n,r,i)),bp(e),a}function bp(e){I.H=sg;var t=lp!==null&&lp.next!==null;if(cp=0,up=lp=G=null,dp=!1,hp=0,gp=null,t)throw Error(i(300));e===null||Eg||(e=e.dependencies)!==null&&_u(e)&&(Eg=!0)}function xp(e,t,n,r){G=e;var a=0;do{if(fp&&(gp=null),hp=0,fp=!1,25<=a)throw Error(i(301));if(a+=1,up=lp=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}I.H=ug,o=t(n,r)}while(fp);return o}function Sp(){var e=I.H,t=e.useState()[0];return t=typeof t.then==`function`?nm(t):t,e=e.useState()[0],(lp===null?null:lp.memoizedState)!==e&&(G.flags|=1024),t}function Cp(){var e=mp!==0;return mp=0,e}function wp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Tp(e){if(dp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}dp=!1}cp=0,up=lp=G=null,fp=!1,hp=mp=0,gp=null}function Ep(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return up===null?G.memoizedState=up=e:up=up.next=e,up}function em(){if(lp===null){var e=G.alternate;e=e===null?null:e.memoizedState}else e=lp.next;var t=up===null?G.memoizedState:up.next;if(t!==null)up=t,lp=e;else{if(e===null)throw G.alternate===null?Error(i(467)):Error(i(310));lp=e,e={memoizedState:lp.memoizedState,baseState:lp.baseState,baseQueue:lp.baseQueue,queue:lp.queue,next:null},up===null?G.memoizedState=up=e:up=up.next=e}return up}function tm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function nm(e){var t=hp;return hp+=1,gp===null&&(gp=[]),e=bd(gp,e,t),t=G,(up===null?t.memoizedState:up.next)===null&&(t=t.alternate,I.H=t===null||t.memoizedState===null?cg:lg),e}function q(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return nm(e);if(e.$$typeof===ce)return;if(e.$$typeof===N)return yu(e)}throw Error(i(438,String(e)))}function rm(e){var t=null,n=G.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=G.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=tm(),G.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=oe;return t.index++,n}function im(e,t){return typeof t==`function`?t(e):t}function am(e){return om(em(),lp,e)}function om(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(cp&f)===f:(Z&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ad&&(d=!0);else if((cp&p)===p){u=u.next,p===ad&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,G.lanes|=p,t2|=p;f=u.action,pp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,G.lanes|=f,t2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!cs(o,e.memoizedState)&&(Eg=!0,d&&(n=od)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function sm(e){var t=em(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);cs(o,t.memoizedState)||(Eg=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function cm(e,t,n){var r=G,a=em(),o=W;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!cs((lp||a).memoizedState,n);if(s&&(a.memoizedState=n,Eg=!0),a=a.queue,oh(dm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||up!==null&&!!(up.memoizedState.tag&1),th(e?9:8,{destroy:void 0},um.bind(null,r,a,n,t),null),e){if(r.flags|=2048,xy===null)throw Error(i(349));o||cp&127||lm(r,t,n)}return n}function lm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=G.updateQueue)===null?(t=tm(),G.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function um(e,t,n,r){t.value=n,t.getSnapshot=r,fm(t)&&pm(e)}function dm(e,t,n){return n(function(){fm(t)&&pm(e)})}function fm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!cs(e,n)}catch{return!0}}function pm(e){var t=xc(e,2);t!==null&&n4(t,e,2)}function mm(e){var t=Ep();if(typeof e==`function`){var n=e;if(e=n(),pp){St(!0);try{n()}finally{St(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:im,lastRenderedState:e},t}function hm(e,t,n,r){return e.baseState=n,om(e,lp,typeof r==`function`?r:im)}function gm(e,t,n,r,a){if(ig(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};I.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,_m(t,o)):(o.next=n.next,t.pending=n.next=o)}}function _m(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=I.T,o={};o.types=a===null?null:a.types,I.T=o;try{var s=n(i,r),c=I.S;c!==null&&c(o,s),vm(e,t,s)}catch(n){bm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),I.T=a}}else try{a=n(i,r),vm(e,t,a)}catch(n){bm(e,t,n)}}function vm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ym(e,t,n)},function(n){return bm(e,t,n)}):ym(e,t,n)}function ym(e,t,n){t.status=`fulfilled`,t.value=n,xm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,_m(e,n)))}function bm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,xm(t),t=t.next;while(t!==r)}e.action=null}function xm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Sm(e,t){return t}function Cm(e,t){if(W){var n=xy.formState;if(n!==null){e:{var r=G;if(W){if(Tl){t:{for(var i=Tl,a=eu;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Tl=nx(i.nextSibling),r=i.data===`F!`;break e}}nu(r)}r=!1}r&&(t=n[0])}}return n=Ep(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sm,lastRenderedState:t},n.queue=r,n=tg.bind(null,G,r),r.dispatch=n,r=mm(!1),a=rg.bind(null,G,!1,r.queue),r=Ep(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=gm.bind(null,G,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function wm(e){return Tm(em(),lp,e)}function Tm(e,t,n){if(t=om(e,t,Sm)[0],e=am(im)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=nm(t)}catch(e){throw e===hd?_d:e}else r=t;t=em();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(G.flags|=2048,th(9,{destroy:void 0},Em.bind(null,i,n),null)),[r,a,e]}function Em(e,t){e.action=t}function eh(e){var t=em(),n=lp;if(n!==null)return Tm(t,n,e);em(),t=t.memoizedState,n=em();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function th(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=G.updateQueue)===null&&(t=tm(),G.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function nh(){return em().memoizedState}function rh(e,t,n,r){var i=Ep();G.flags|=e,i.memoizedState=th(1|t,{destroy:void 0},n,r===void 0?null:r)}function ih(e,t,n,r){var i=em();r=r===void 0?null:r;var a=i.memoizedState.inst;lp!==null&&r!==null&&vp(r,lp.memoizedState.deps)?i.memoizedState=th(t,a,n,r):(G.flags|=e,i.memoizedState=th(1|t,a,n,r))}function ah(e,t){rh(8390656,8,e,t)}function oh(e,t){ih(2048,8,e,t)}function sh(e){G.flags|=4;var t=G.updateQueue;if(t===null)t=tm(),G.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ch(e){var t=em().memoizedState;return sh({ref:t,nextImpl:e}),function(){if(Y&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function lh(e,t){return ih(4,2,e,t)}function uh(e,t){return ih(4,4,e,t)}function dh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function fh(e,t,n){n=n==null?null:n.concat([e]),ih(4,4,dh.bind(null,t,e),n)}function ph(){}function mh(e,t){var n=em();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&vp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function hh(e,t){var n=em();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&vp(t,r[1]))return r[0];if(r=e(),pp){St(!0);try{e()}finally{St(!1)}}return n.memoizedState=[r,t],r}function gh(e,t,n){return n===void 0||cp&0x40000000&&!(Z&261930)?e.memoizedState=t:(e.memoizedState=n,e=e4(),G.lanes|=e,t2|=e,n)}function _h(e,t,n,r){return cs(n,t)?n:yf.current===null?!(cp&106)||cp&0x40000000&&!(Z&261930)?(Eg=!0,e.memoizedState=n):(e=e4(),G.lanes|=e,t2|=e,t):(e=gh(e,n,r),cs(e,t)||(Eg=!0),e)}function vh(e,t,n,r,i){var a=L.p;L.p=a!==0&&8>a?a:8;var o=I.T,s={};s.types=o===null?null:o.types,I.T=s,rg(e,!1,t,n);try{var c=i(),l=I.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ng(e,t,ld(c,r),E2(e)):ng(e,t,r,E2(e))}catch(n){ng(e,t,{then:function(){},status:`rejected`,reason:n},E2())}finally{L.p=a,o!==null&&s.types!==null&&(o.types=s.types),I.T=o}}function yh(){}function bh(e,t,n,r){if(e.tag!==5)throw Error(i(476));vh(e,xh(e).queue,t,me,n===null?yh:function(){return Sh(e),n(r)})}function xh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:me,baseState:me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:im,lastRenderedState:me},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:im,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function Sh(e){var t=xh(e);t.next===null&&(t=e.alternate.memoizedState),ng(e,t.next.queue,{},E2())}function Ch(){return yu(_5)}function wh(){return em().memoizedState}function Th(){return em().memoizedState}function Eh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=E2();e=uf(n);var r=df(t,e,n);r!==null&&(n4(r,t,n),ff(r,t,n)),t={cache:Eu()},e.payload=t;return}t=t.return}}function eg(e,t,n){var r=E2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ig(e)?ag(t,n):(n=bc(e,t,n,r))!==null&&(n4(n,e,r),og(n,t,r))}function tg(e,t,n){ng(e,t,n,E2())}function ng(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ig(e))ag(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,cs(s,o))return yc(e,t,i,0),xy===null&&vc(),!1}catch{}if((n=bc(e,t,i,r))!==null)return n4(n,e,r),og(n,t,r),!0}return!1}function rg(e,t,n,r){if(r={lane:2,revertLane:e6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ig(e)){if(t)throw Error(i(479))}else(t=bc(e,n,r,2))!==null&&n4(t,e,2)}function ig(e){var t=e.alternate;return e===G||t!==null&&t===G}function ag(e,t){fp=dp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function og(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,pn(e,n)}}var sg={readContext:yu,use:q,useCallback:K,useContext:K,useEffect:K,useImperativeHandle:K,useLayoutEffect:K,useInsertionEffect:K,useMemo:K,useReducer:K,useRef:K,useState:K,useDebugValue:K,useDeferredValue:K,useTransition:K,useSyncExternalStore:K,useId:K,useHostTransitionStatus:K,useFormState:K,useActionState:K,useOptimistic:K,useMemoCache:K,useCacheRefresh:K,useEffectEvent:K},cg={readContext:yu,use:q,useCallback:function(e,t){return Ep().memoizedState=[e,t===void 0?null:t],e},useContext:yu,useEffect:ah,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),rh(4194308,4,dh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return rh(4194308,4,e,t)},useInsertionEffect:function(e,t){rh(4,2,e,t)},useMemo:function(e,t){var n=Ep();t=t===void 0?null:t;var r=e();if(pp){St(!0);try{e()}finally{St(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Ep();if(n!==void 0){var i=n(t);if(pp){St(!0);try{n(t)}finally{St(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=eg.bind(null,G,e),[r.memoizedState,e]},useRef:function(e){var t=Ep();return e={current:e},t.memoizedState=e},useState:function(e){e=mm(e);var t=e.queue,n=tg.bind(null,G,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ph,useDeferredValue:function(e,t){return gh(Ep(),e,t)},useTransition:function(){var e=mm(!1);return e=vh.bind(null,G,e.queue,!0,!1),Ep().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=G,a=Ep();if(W){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),xy===null)throw Error(i(349));Z&127||lm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ah(dm.bind(null,r,o,e),[e]),r.flags|=2048,th(9,{destroy:void 0},um.bind(null,r,o,n,t),null),n},useId:function(){var e=Ep(),t=xy.identifierPrefix;if(W){var n=vl,r=_l;n=(r&~(1<<32-Ct(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=mp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=_p++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ch,useFormState:Cm,useActionState:Cm,useOptimistic:function(e){var t=Ep();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=rg.bind(null,G,!0,n),n.dispatch=t,[e,t]},useMemoCache:rm,useCacheRefresh:function(){return Ep().memoizedState=Eh.bind(null,G)},useEffectEvent:function(e){var t=Ep(),n={impl:e};return t.memoizedState=n,function(){if(Y&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},lg={readContext:yu,use:q,useCallback:mh,useContext:yu,useEffect:oh,useImperativeHandle:fh,useInsertionEffect:lh,useLayoutEffect:uh,useMemo:hh,useReducer:am,useRef:nh,useState:function(){return am(im)},useDebugValue:ph,useDeferredValue:function(e,t){return _h(em(),lp.memoizedState,e,t)},useTransition:function(){var e=am(im)[0],t=em().memoizedState;return[typeof e==`boolean`?e:nm(e),t]},useSyncExternalStore:cm,useId:wh,useHostTransitionStatus:Ch,useFormState:wm,useActionState:wm,useOptimistic:function(e,t){return hm(em(),lp,e,t)},useMemoCache:rm,useCacheRefresh:Th,useEffectEvent:ch},ug={readContext:yu,use:q,useCallback:mh,useContext:yu,useEffect:oh,useImperativeHandle:fh,useInsertionEffect:lh,useLayoutEffect:uh,useMemo:hh,useReducer:sm,useRef:nh,useState:function(){return sm(im)},useDebugValue:ph,useDeferredValue:function(e,t){var n=em();return lp===null?gh(n,e,t):_h(n,lp.memoizedState,e,t)},useTransition:function(){var e=sm(im)[0],t=em().memoizedState;return[typeof e==`boolean`?e:nm(e),t]},useSyncExternalStore:cm,useId:wh,useHostTransitionStatus:Ch,useFormState:eh,useActionState:eh,useOptimistic:function(e,t){var n=em();return lp===null?(n.baseState=e,[e,n.queue.dispatch]):hm(n,lp,e,t)},useMemoCache:rm,useCacheRefresh:Th,useEffectEvent:ch};function dg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var fg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=E2(),i=uf(r);i.payload=t,n!=null&&(i.callback=n),(t=df(e,i,r))!==null&&(n4(t,e,r),ff(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=E2(),i=uf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=df(e,i,r))!==null&&(n4(t,e,r),ff(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=E2(),r=uf(n);r.tag=2,t!=null&&(r.callback=t),(t=df(e,r,n))!==null&&(n4(t,e,n),ff(t,e,n))}};function pg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!ls(n,r)||!ls(i,a):!0}function mg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&fg.enqueueReplaceState(t,t.state,null)}function hg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=E({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function gg(e){mc(e)}function _g(e){console.error(e)}function vg(e){mc(e)}function yg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function bg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function xg(e,t,n){return n=uf(n),n.tag=3,n.payload={element:null},n.callback=function(){yg(e,t)},n}function Sg(e){return e=uf(e),e.tag=3,e}function Cg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){bg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){bg(t,n,r),typeof i!=`function`&&(p2===null?p2=new Set([this]):p2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function wg(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&gu(t,n,a,!0),(n=wf.current)!==null){switch(n.tag){case 31:case 13:case 19:return Tf===null?m4():n.alternate===null&&e2===0&&(e2=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===vd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),l3(e,r,a)),!1;case 22:return n.flags|=65536,r===vd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),l3(e,r,a)),!1}throw Error(i(435,n.tag))}return l3(e,r,a),m4(),!1}if(W)return(t=wf.current)===null?(r!==tu&&(t=Error(i(423),{cause:r}),cu(ll(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=ll(r,n),a=xg(e.stateNode,r,a),pf(e,a),e2!==4&&(e2=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==tu&&(e=Error(i(422),{cause:r}),cu(ll(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=ll(o,n),o2===null?o2=[o]:o2.push(o),e2!==4&&(e2=2),t===null)return!0;r=ll(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=xg(n.stateNode,r,e),pf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(p2===null||!p2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Sg(a),Cg(a,e,n,r),pf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Tg=Error(i(461)),Eg=!1;function e_(e,t,n,r){t.child=e===null?of(t,null,n,r):af(t,e.child,n,r)}function t_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return vu(t),r=yp(e,t,n,o,a,i),s=Cp(),e!==null&&!Eg?(wp(e,t,i),n1(e,t,i)):(W&&s&&xl(t),t.flags|=1,e_(e,t,r,i),t.child)}function n_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!el(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,r_(e,t,a,r,i)):(e=rl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!r1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?ls:n,n(o,r)&&e.ref===t.ref)return n1(e,t,i)}return t.flags|=1,e=tl(a,r),e.ref=t.ref,e.return=t,t.child=e}function r_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(ls(a,r)&&e.ref===t.ref){if(Eg=!1,t.pendingProps=r=a,r1(e,i))e.flags&131072&&(Eg=!0);else return t.lanes=e.lanes,n1(e,t,i)}}return d_(e,t,n,r,i)}function i_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return o_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&pd(t,a===null?null:a.cachePool),a===null?Sf():xf(t,a),tp(t);else return r=t.lanes=536870912,o_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&pd(t,null),Sf(),np()):(pd(t,a.cachePool),xf(t,a),np(),t.memoizedState=null);return e_(e,t,i,n),t.child}function a_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function o_(e,t,n,r,i){var a=fd();return a=a===null?null:{parent:Tu._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&pd(t,null),Sf(),tp(t),e!==null&&gu(e,t,r,!0),t.childLanes=i,null}function s_(e,t){return t=b_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function c_(e,t,n){return af(t,e.child,null,n),e=s_(t,t.pendingProps),e.flags|=2,rp(t),t.memoizedState=null,e}function l_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(W){if(r.mode===`hidden`)return e=s_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},a_(null,e);if(ep(t),(e=Tl)?(e=T8(e,eu),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:gl===null?null:{id:_l,overflow:vl},retryLane:536870912,hydrationErrors:null},n=ol(e),n.return=t,t.child=n,wl=t,Tl=null)):e=null,e===null)throw nu(t);return t.lanes=536870912,null}return s_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(ep(t),a){if(t.flags&256)t.flags&=-257,t=c_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Eg||gu(e,t,n,!1),a=(n&e.childLanes)!==0,Eg||a){if(yf.current===null){if((r=xy)!==null&&(s=mn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,xc(e,s),n4(r,e,s),Tg;m4()}t=c_(e,t,n)}else e=o.treeContext,Tl=nx(s.nextSibling),wl=t,W=!0,El=null,eu=!1,e!==null&&Cl(t,e),t=s_(t,r),t.flags|=0x8001000;return t}return e=tl(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function u_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function d_(e,t,n,r,i){return vu(t),n=yp(e,t,n,r,void 0,i),r=Cp(),e!==null&&!Eg?(wp(e,t,i),n1(e,t,i)):(W&&r&&xl(t),t.flags|=1,e_(e,t,n,i),t.child)}function f_(e,t,n,r,i,a){return vu(t),t.updateQueue=null,n=xp(t,r,n,i),bp(e),r=Cp(),e!==null&&!Eg?(wp(e,t,a),n1(e,t,a)):(W&&r&&xl(t),t.flags|=1,e_(e,t,n,a),t.child)}function p_(e,t,n,r,i){if(vu(t),t.stateNode===null){var a=wc,o=n.contextType;typeof o==`object`&&o&&(a=yu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=fg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},cf(t),o=n.contextType,a.context=typeof o==`object`&&o?yu(o):wc,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(dg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&fg.enqueueReplaceState(a,a.state,null),gf(t,r,a,i),hf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=hg(n,s);a.props=c;var l=a.context,u=n.contextType;o=wc,typeof u==`object`&&u&&(o=yu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&mg(t,a,r,o),sf=!1;var f=t.memoizedState;a.state=f,gf(t,r,a,i),hf(),l=t.memoizedState,s||f!==l||sf?(typeof d==`function`&&(dg(t,n,d,r),l=t.memoizedState),(c=sf||pg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,lf(e,t),o=t.memoizedProps,u=hg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=wc,typeof l==`object`&&l&&(c=yu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&mg(t,a,r,c),sf=!1,f=t.memoizedState,a.state=f,gf(t,r,a,i),hf();var p=t.memoizedState;o!==d||f!==p||sf||e!==null&&e.dependencies!==null&&_u(e.dependencies)?(typeof s==`function`&&(dg(t,n,s,r),p=t.memoizedState),(u=sf||pg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&_u(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,u_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=af(t,e.child,null,i),t.child=af(t,null,n,i)):e_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=n1(e,t,i),e}function m_(e,t,n,r){return ou(),t.flags|=256,e_(e,t,n,r),t.child}var h_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function g_(e){return{baseLanes:e,cachePool:md()}}function __(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=i2),e}function v_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(ip.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(W){if(i?Ef(t):np(),(e=Tl)?(e=T8(e,eu),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:gl===null?null:{id:_l,overflow:vl},retryLane:536870912,hydrationErrors:null},n=ol(e),n.return=t,t.child=n,wl=t,Tl=null)):e=null,e===null)throw nu(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(np(),i=t.mode,a=b_({mode:`hidden`,children:a},i),r=il(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=g_(n),r.childLanes=__(e,o,n),t.memoizedState=h_,a_(null,r)):(Ef(t),y_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return S_(e,t,a,o,r,c,s,n)}return i?(np(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=tl(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=il(i,a,n,null),i.flags|=2):i=tl(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,a_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=g_(n):((a=i.cachePool)===null?a=md():(s=Tu._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=__(e,o,n),t.memoizedState=h_,a_(e.child,r)):(Ef(t),n=e.child,e=n.sibling,n=tl(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function y_(e,t){return t=b_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function b_(e,t){return e=Ec(22,e,null,t),e.lanes=0,e}function x_(e,t,n){return af(t,e.child,null,n),e=y_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function S_(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Ef(t),t.flags&=-257,x_(e,t,c)):t.memoizedState===null?(np(),o=a.fallback,s=t.mode,a=b_({mode:`visible`,children:a.children},s),o=il(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,af(t,e.child,null,c),a=t.child,a.memoizedState=g_(c),a.childLanes=__(e,r,c),t.memoizedState=h_,a_(null,a)):(np(),t.child=e.child,t.flags|=128,null);if(Ef(t),ex(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,cu({value:a,source:null,stack:null})),x_(e,t,c)}if(Eg||gu(e,t,c,!1),r=(c&e.childLanes)!==0,Eg||r){if(yf.current!==null)return x_(e,t,c);if((r=xy)!==null&&(a=mn(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,xc(e,a),n4(r,e,a),Tg;return E8(o)||m4(),x_(e,t,c)}return E8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Tl=nx(o.nextSibling),wl=t,W=!0,El=null,eu=!1,e!==null&&Cl(t,e),t=y_(t,a.children),t.flags|=0x8001000,t)}function C_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),mu(e.return,t,n)}function w_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&sp(n)===null&&(t=e),e=e.sibling}return t}function T_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function E_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function e1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=ip.current;if(t.flags&128)return ap(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,ap(t,o),i===`backwards`&&e!==null?(E_(e),e_(e,t,r,n),E_(e)):e_(e,t,r,n),r=W?pl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&C_(e,n,t);else if(e.tag===19)C_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=w_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,E_(t)),T_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&sp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}T_(t,!0,n,null,a,r);break;case`together`:T_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=w_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),T_(t,!1,i,n,a,r)}return t.child}function t1(e,t,n){var r=t.pendingProps;return fu(t,t.type,r.value),e_(e,t,r.children,n),t.child}function n1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),t2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(gu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=tl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=tl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function r1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&_u(e))}function i1(e,t,n){switch(t.tag){case 3:Se(t,t.stateNode.containerInfo),fu(t,Tu,e.memoizedState.cache),ou();break;case 27:case 5:we(t);break;case 4:Se(t,t.stateNode.containerInfo);break;case 10:fu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ep(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ef(t),t.flags|=128,null;r=gu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?v_(e,t,n):(Ef(t),(e=n1(e,t,n))===null?null:e.sibling)}Ef(t);break;case 19:if(t.flags&128)return e1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(gu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return e1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ap(t,ip.current),r)break;return null;case 22:return t.lanes=0,i_(e,t,n,t.pendingProps);case 24:fu(t,Tu,e.memoizedState.cache)}return n1(e,t,n)}function a1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Eg=!0;else{if(!r1(e,n)&&!(t.flags&128))return Eg=!1,i1(e,t,n);Eg=!!(e.flags&131072)}}else Eg=!1,W&&t.flags&1048576&&bl(t,pl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=xd(t.elementType),t.type=e,typeof e==`function`)el(e)?(r=hg(e,r),t.tag=1,t=p_(null,t,e,r,n)):(t.tag=0,t=d_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===P){t.tag=11,t=t_(null,t,e,r,n);break e}if(a===ne){t.tag=14,t=n_(null,t,e,r,n);break e}if(a===N){t.tag=10,t.type=e,t=t1(null,t,n);break e}}throw t=fe(e)||e,Error(i(306,t,``))}}return t;case 0:return d_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=hg(r,t.pendingProps),p_(e,t,r,a,n);case 3:e:{if(Se(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,lf(e,t),gf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,fu(t,Tu,r),r!==o.cache&&hu(t,[Tu],n,!0),hf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=m_(e,t,r,n);break e}if(r!==a){a=ll(Error(i(424)),t),cu(a),t=m_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,Tl=nx(e.firstChild),wl=t,W=!0,El=null,eu=!0,n=of(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ou(),r===a){t=n1(e,t,n);break e}e_(e,t,r,n)}t=t.child}return t;case 26:return u_(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:W||(t.stateNode=ob(t.type,t.pendingProps,be.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return we(t),e===null&&W&&(r=t.stateNode=sx(t.type,t.pendingProps,be.current),wl=t,eu=!0,a=Tl,hb(t.type)?(rx=a,Tl=nx(r.firstChild)):Tl=a),e_(e,t,t.pendingProps.children,n),u_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&W&&((a=r=Tl)&&((r=C8(r,t.type,t.pendingProps,eu))===null?a=!1:(t.stateNode=r,wl=t,Tl=nx(r.firstChild),eu=!1,a=!0)),a||nu(t)),we(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,sb(a,o)?r=null:s!==null&&sb(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=yp(e,t,Sp,null,null,n),_5._currentValue=a),u_(e,t),e_(e,t,r,n),t.child;case 6:return e===null&&W&&((e=n=Tl)&&((n=w8(n,t.pendingProps,eu))===null?e=!1:(t.stateNode=n,wl=t,Tl=null,e=!0)),e||nu(t)),null;case 13:return v_(e,t,n);case 4:return Se(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=af(t,null,r,n):e_(e,t,r,n),t.child;case 11:return t_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,u_(e,t),e_(e,t,r,n),t.child;case 8:case 12:return e_(e,t,t.pendingProps.children,n),t.child;case 10:return t1(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,vu(t),a=yu(a),r=r(a),t.flags|=1,e_(e,t,r,n),t.child;case 14:return n_(e,t,t.type,t.pendingProps,n);case 15:return r_(e,t,t.type,t.pendingProps,n);case 19:return e1(e,t,n);case 31:return l_(e,t,n);case 22:return i_(e,t,n,t.pendingProps);case 24:return vu(t),r=yu(Tu),e===null?((a=fd())===null&&(a=xy,o=Eu(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},cf(t),fu(t,Tu,a)):((e.lanes&n)!==0&&(lf(e,t),gf(t,null,null,n),hf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,fu(t,Tu,r),r!==a.cache&&hu(t,[Tu],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),fu(t,Tu,r))),e_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:W&&xl(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:u_(e,t),e_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function o1(e){e.flags|=4}function s1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(d4())e.flags|=8192;else throw Sd=vd,gd}}else e.flags&=-16777217}function c1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(d4())e.flags|=8192;else throw Sd=vd,gd}}function l1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:cn(),e.lanes|=t,a2|=t)}function u1(e,t){if(!W)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function d1(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function f1(e,t,n){var r=t.pendingProps;switch(Sl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return d1(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),pu(Tu),Ce(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(au(t)?o1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,su())),d1(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(o1(t),o===null?(d1(t),s1(t,a,null,r,n)):(d1(t),c1(t,o))):o?o===e.memoizedState?(d1(t),t.flags&=-16777217):(o1(t),d1(t),c1(t,o)):((e=e.memoizedProps)!==r&&o1(t),d1(t),s1(t,a,e,r,n)),null;case 27:if(Te(t),n=be.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&o1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return d1(t),t.subtreeFlags&=-33554433,null}e=ve.current,au(t)?ru(t,e):(e=sx(a,r,n),t.stateNode=e,o1(t))}return d1(t),t.subtreeFlags&=-33554433,null;case 5:if(Te(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&o1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return d1(t),t.subtreeFlags&=-33554433,null}if(o=ve.current,au(t))ru(t,o);else{var s=rb(be.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[bn]=t,o[xn]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,C6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&o1(t)}}return d1(t),t.subtreeFlags&=-33554433,s1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&o1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=be.current,au(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=wl)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[bn]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||b6(e.nodeValue,n)))||nu(t,!0)}else e=rb(e).createTextNode(r),e[bn]=t,t.stateNode=e}return d1(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=au(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[bn]=t}else ou(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;d1(t),e=!1}else n=su(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(rp(t),t):(rp(t),null);if(t.flags&128)throw Error(i(558))}return d1(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=au(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[bn]=t}else ou(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;d1(t),a=!1}else a=su(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(rp(t),t):(rp(t),null)}return rp(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),l1(t,t.updateQueue),d1(t),null);case 4:return Ce(),e===null&&u6(t.stateNode.containerInfo),t.flags|=67108864,d1(t),null;case 10:return pu(t.type),d1(t),null;case 19:if(op(t),(r=t.memoizedState)===null)return d1(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)u1(r,!1);else{if(e2!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=sp(e))!==null){for(t.flags|=128,u1(r,!1),e=o.updateQueue,t.updateQueue=e,l1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)nl(n,e),n=n.sibling;return ap(t,ip.current&1|2),W&&yl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&dt()>d2&&(t.flags|=128,a=!0,u1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=sp(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,l1(t,e),u1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!W)return d1(t),null}else 2*dt()-r.renderingStartTime>d2&&n!==536870912&&(t.flags|=128,a=!0,u1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=dt(),e.sibling=null,o=ip.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||W?ap(t,o):(n=o,z(wf,t),z(ip,n),Tf===null&&(Tf=t)),W&&yl(t,r.treeForkCount),e}return d1(t),null;case 22:case 23:return rp(t),Cf(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(d1(t),t.subtreeFlags&6&&(t.flags|=8192)):d1(t),(n=t.updateQueue)!==null&&l1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&R(dd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),pu(Tu),d1(t),null;case 25:return null;case 30:return t.flags|=33554432,d1(t),null}throw Error(i(156,t.tag))}function p1(e,t){switch(Sl(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return pu(Tu),Ce(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Te(t),null;case 31:if(t.memoizedState!==null){if(rp(t),t.alternate===null)throw Error(i(340));ou()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(rp(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ou()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return op(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ce(),null;case 10:return pu(t.type),null;case 22:case 23:return rp(t),Cf(),e!==null&&R(dd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return pu(Tu),null;default:return null}}function m1(e,t){switch(Sl(t),t.tag){case 3:pu(Tu),Ce();break;case 26:case 27:case 5:Te(t);break;case 4:Ce();break;case 31:t.memoizedState!==null&&rp(t);break;case 13:rp(t);break;case 19:op(t);break;case 10:pu(t.type);break;case 22:case 23:rp(t),Cf(),e!==null&&R(dd);break;case 24:pu(Tu)}}function h1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){c3(t,t.return,e)}}function g1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){c3(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){c3(t,t.return,e)}}function _1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{vf(t,n)}catch(t){c3(e,e.return,t)}}}function v1(e,t,n){n.props=hg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){c3(e,t,n)}}function y1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=dc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);f(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){c3(e,t,n)}}function b1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){c3(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){c3(e,t,n)}else n.current=null}}function x1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function S1(e){for(var t=e.return;t!==null&&(T1(t)&&b8(e.stateNode,t.stateNode),!w1(t));)t=t.return}function C1(e){for(var t=e.return;t!==null&&(T1(t)&&x8(e.stateNode,t.stateNode),!w1(t));)t=t.return}function w1(e){return e.tag===5||e.tag===3||e.tag===27}function T1(e){return e&&e.tag===7&&e.stateNode!==null}function E1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){c3(e,e.return,t)}}function e0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[xn]=t}catch(t){c3(e,e.return,t)}}function t0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function n0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||t0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function r0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=mi)),x1(e,r),V=!0;else if(i!==4&&(i===27&&(x1(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(r0(e,t,n,r),e=e.sibling;e!==null;)r0(e,t,n,r),e=e.sibling}function i0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),x1(e,r),V=!0;else if(i!==4&&(i===27&&(x1(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(i0(e,t,n,r),e=e.sibling;e!==null;)i0(e,t,n,r),e=e.sibling}function a0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[bn]=e,t[xn]=n}catch(t){c3(e,e.return,t)}}var o0=!1,s0=null;function c0(e){(e.tag===30||e.subtreeFlags&33554432)&&(o0=!0)}var l0=null;function u0(){var e=l0;return l0=null,e}var d0=0;function f0(e,t,n,r,i){return d0=0,p0(e.child,t,n,r,i)}function p0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);o0=!0,vb(o,d0===0?t:t+`_`+d0,n),d0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||p0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function m0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||m0(e.child,t),e=e.sibling}function h0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(h0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=pc(t.default,t.share))!==`none`&&(f0(e,n,t,null,!1)||m0(e.child,!1))}e=e.sibling}}function g0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=dc(r,n),a=pc(r.default,n.paired?r.share:r.enter);a===`none`?h0(e):f0(e,i,a,null,!1)?(h0(e),n.paired||t||t4(e,r.onEnter)):m0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)g0(e,t),e=e.sibling;else h0(e)}function _0(e){if(s0!==null&&s0.size!==0){var t=s0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=pc(n.default,n.share);if(a!==`none`&&(f0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,t4(e,n.onShare)):m0(e.child,!1)),t.delete(r),t.size===0)break}}}_0(e)}e=e.sibling}}}function v0(e){if(e.tag===30){var t=e.memoizedProps,n=dc(t,e.stateNode),r=s0===null?void 0:s0.get(n),i=pc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(f0(e,n,i,null,!1)?r===void 0?t4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,s0.delete(n),t4(e,t.onShare)):m0(e.child,!1)),s0!==null&&_0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)v0(e),e=e.sibling;else s0!==null&&_0(e)}function y0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=dc(t,e.stateNode);t=pc(t.default,t.update),e.flags&=-5,t!==`none`&&f0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&y0(e);e=e.sibling}}function b0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,m0(e.child,!1))}b0(e)}e=e.sibling}}function x0(e){if(e.tag===30)e.stateNode.paired=null,m0(e.child,!1),b0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)x0(e),e=e.sibling;else b0(e)}function S0(e){for(e=e.child;e!==null;)e.tag===30?m0(e.child,!1):e.subtreeFlags&33554432&&S0(e),e=e.sibling}function C0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&d0<a.length){var l=a[d0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,d0===0?n:n+`_`+d0,i),s&&e.flags&4||(l0===null&&(l0=[]),l0.push(c,d0===0?r:r+`_`+d0,t.memoizedProps)),d0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:C0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function w0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=dc(n,r),a=pc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;d0=0,i=C0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||t4(e,n.onUpdate))}else e.subtreeFlags&33554432&&w0(e,t);e=e.sibling}}var T0=!1,J=!1,E0=!1,ev=!1,tv=typeof WeakSet==`function`?WeakSet:Set,nv=null,rv=!1,iv=!1,av=!1,ov=!1;function sv(e,t,n){if(e=e.containerInfo,tb=T5,e=ms(e),hs(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,nv=t,t=n?9270:1024;nv!==null;){if(e=nv,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&v0(r[a]);if(e.alternate===null&&e.flags&2)n&&c0(e),cv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&v0(r),cv(n);continue}if(r!==null&&r.memoizedState!==null){n&&c0(e),cv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,nv=r):(n&&y0(e),cv(n))}}s0=null}function cv(e){for(;nv!==null;){var t=nv,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=hg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){c3(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=dc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=pc(a.default,a.update))!==`none`&&f0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,nv=r;break}nv=t.return}}function lv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ny(e,n),r&4&&h1(5,n);break;case 1:if(ny(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){c3(n,n.return,e)}else{var i=hg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){c3(n,n.return,e)}}}r&64&&_1(n),r&512&&y1(n,n.return);break;case 3:if(ny(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{vf(e,t)}catch(e){c3(n,n.return,e)}}break;case 27:t===null&&r&4&&a0(n);case 26:case 5:ny(e,n),t===null&&r&4&&E1(n),r&512&&y1(n,n.return);break;case 12:ny(e,n);break;case 31:ny(e,n),r&4&&vv(e,n);break;case 13:ny(e,n),r&4&&yv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=f3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||T0)){var a=t!==null&&t.memoizedState!==null||J;t=T0,i=J,T0=r,(J=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),iy(e,n,r)):ny(e,n),T0=t,J=i}break;case 30:ny(e,n),r&512&&y1(n,n.return);break;case 7:r&512&&y1(n,n.return);default:ny(e,n)}}function uv(e,t){for(e=e.child;e!==null;)dv(e,t),e=e.sibling}function dv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){c3(e,e.return,t)}fv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,V=!0}catch(t){c3(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){c3(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&uv(e,t);break;default:uv(e,t)}}function fv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:dv(n,r);break e;case 22:n.memoizedState===null&&fv(n,r);break e;default:fv(n,r)}}e=e.sibling}}function pv(e){var t=e.alternate;t!==null&&(e.alternate=null,pv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&nr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var mv=null,hv=!1;function gv(e,t,n){for(n=n.child;n!==null;)_v(e,t,n),n=n.sibling}function _v(e,t,n){if(xt&&typeof xt.onCommitFiberUnmount==`function`)try{xt.onCommitFiberUnmount(bt,n)}catch{}switch(n.tag){case 26:J||b1(n,t),gv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!J&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:J||b1(n,t),C1(n);var r=mv,i=hv;hb(n.type)&&(mv=n.stateNode,hv=!1),gv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),mv=r,hv=i;break;case 5:J||b1(n,t),C1(n);case 6:if(n.tag===6&&C1(n),r=mv,i=hv,mv=null,gv(e,t,n),mv=r,hv=i,mv!==null){if(hv)try{(mv.nodeType===9?mv.body:mv.nodeName===`HTML`?mv.ownerDocument.body:mv).removeChild(n.stateNode),V=!0}catch(e){c3(n,t,e)}else try{mv.removeChild(n.stateNode),V=!0}catch(e){c3(n,t,e)}}break;case 18:mv!==null&&(hv?(e=mv,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(mv,n.stateNode));break;case 4:r=mv,i=hv,mv=n.stateNode.containerInfo,hv=!0,gv(e,t,n),mv=r,hv=i;break;case 0:case 11:case 14:case 15:g1(2,n,t),J||g1(4,n,t),gv(e,t,n);break;case 1:J||(b1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&v1(n,t,r)),gv(e,t,n);break;case 21:gv(e,t,n);break;case 22:J=(r=J)||n.memoizedState!==null,gv(e,t,n),J=r;break;case 30:b1(n,t),gv(e,t,n);break;case 7:J||b1(n,t),gv(e,t,n);break;default:gv(e,t,n)}}function vv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){c3(t,t.return,e)}}}function yv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){c3(t,t.return,e)}}function bv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new tv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new tv),t;default:throw Error(i(435,e.tag))}}function xv(e,t){var n=bv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=p3.bind(null,e,t);t.then(r,r)}})}function Sv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){mv=l.stateNode,hv=!1;break e}break;case 5:mv=l.stateNode,hv=!1;break e;case 3:case 4:mv=l.stateNode.containerInfo,hv=!0;break e}l=l.return}if(mv===null)throw Error(i(160));_v(s,c,o),mv=null,hv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)wv(t,e,n),t=t.sibling}var Cv=null;function wv(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Sv(t,e,n),Tv(e),a&4&&(g1(3,e,e.return),h1(3,e),g1(5,e,e.return));break;case 1:Sv(t,e,n),Tv(e),a&512&&(J||r===null||b1(r,r.return)),a&64&&T0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=Cv,Sv(t,e,n),Tv(e),a&512&&(J||r===null||b1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(T0)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[er]||r[bn]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),C6(r,t,n),r[bn]=e,or(r),t=r;break e;case`link`:if(o=t5(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=t5(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[bn]=e,or(r),t=r}e.stateNode=t}}else T0||n5(o,e.type,e.stateNode)}else e.stateNode=Cx(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&e0(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||J||t.parentNode.removeChild(t):a.count--,n===null?T0||n5(o,e.type,e.stateNode):Cx(o,n,e.memoizedProps))}break;case 27:Sv(t,e,n),Tv(e),a&512&&(J||r===null||b1(r,r.return)),r!==null&&a&4&&e0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=E0,E0=!1,Sv(t,e,n),E0=o,Tv(e),a&512&&(J||r===null||b1(r,r.return)),e.flags&32){t=e.stateNode;try{oi(t,``),V=!0}catch(t){c3(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,e0(e,t,r===null?t:r.memoizedProps)),a&1024&&(ev=!0);break;case 6:if(Sv(t,e,n),Tv(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,V=!0}catch(t){c3(e,e.return,t)}}break;case 3:if(V=!1,e5=null,o=Cv,Cv=fx(t.containerInfo),Sv(t,e,n),Cv=o,Tv(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){c3(e,e.return,t)}ev&&(ev=!1,Ev(e)),V=!1;break;case 4:a=E0,E0=T0,r=gr(),o=Cv,Cv=fx(e.stateNode.containerInfo),Sv(t,e,n),Tv(e),Cv=o,V&&iv&&(av=!0),V=r,E0=a;break;case 12:Sv(t,e,n),Tv(e);break;case 31:Sv(t,e,n),Tv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,xv(e,t));break;case 13:Sv(t,e,n),Tv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(l2=dt()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,xv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=T0,l=J,u=E0;T0=c||o,E0=u||o,J=l||s,Sv(t,e,n),J=l,E0=u,T0=c,Tv(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||T0||J||(t=s||J,n=T0,r=J,T0=o||T0,J=t,ry(e,2),T0=n,J=r),!o&&E0||uv(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,xv(e,n));break;case 19:Sv(t,e,n),Tv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,xv(e,t));break;case 30:a&512&&(J||r===null||b1(r,r.return)),a=gr(),o=iv,s=(n&335544064)===n,c=e.memoizedProps,iv=s&&pc(c.default,c.update)!==`none`,Sv(t,e,n),Tv(e),s&&r!==null&&V&&(e.flags|=4),iv=o,V=a;break;case 21:break;case 7:a&512&&(J||r===null||b1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Sv(t,e,n),Tv(e)}}function Tv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(t0(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(T1(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(w1(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;i0(e,n0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(oi(l,``),n.flags&=-33),i0(e,n0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;r0(e,n0(e),u,s);break;default:throw Error(i(161))}}catch(t){c3(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ev(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Ev(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ey(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ty(t,e),t=t.sibling;else w0(t,!1)}function ty(e,t){var n=e.alternate;if(n===null)g0(e,!1);else switch(e.tag){case 3:if(ov=rv=!1,u0(),ey(t,e),!rv&&!av){if((e=l0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),ov=!0}l0=null;break;case 5:ey(t,e);break;case 4:r=rv,rv=!1,ey(t,e),rv&&(av=!0),rv=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ey(t,e):g0(e,!1));break;case 30:r=rv,i=u0(),rv=!1,ey(t,e),rv&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=dc(a,o),o=dc(n.memoizedProps,o);var s=pc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,d0=0,t=C0(e,n,t,o,s,a,!0),d0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(t4(e,e.memoizedProps.onUpdate),l0=i):i!==null&&(i.push.apply(i,l0),l0=i),rv=e.flags&32?!0:r;break;default:ey(t,e)}}function ny(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)lv(e,t.alternate,t),t=t.sibling}function ry(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:g1(4,n,n.return),ry(n,r);break;case 1:b1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&v1(n,n.return,i),ry(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:b1(n,n.return),n.tag!==5&&n.tag!==27||C1(n),ry(n,r);break;case 6:C1(n);break;case 26:b1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||J||i.parentNode.removeChild(i),ry(n,r);break;case 22:n.memoizedState===null&&ry(n,r);break;case 30:b1(n,n.return),ry(n,r);break;case 7:b1(n,n.return);default:ry(n,r)}e=e.sibling}}function iy(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:iy(i,a,n),h1(4,a);break;case 1:if(iy(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){c3(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)_f(l[i],c)}catch(e){c3(r,r.return,e)}}s&&o&64&&_1(a),y1(a,a.return);break;case 27:n&2&&a0(a);case 5:a.tag!==5&&a.tag!==27||S1(a),iy(i,a,n),s&&r===null&&o&4&&E1(a),y1(a,a.return);break;case 6:S1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||T0||n5(fx(c.ownerDocument),a.type,c),iy(i,a,n),s&&r===null&&o&4&&E1(a),y1(a,a.return);break;case 12:iy(i,a,n);break;case 31:iy(i,a,n),s&&o&4&&vv(i,a);break;case 13:iy(i,a,n),s&&o&4&&yv(i,a);break;case 22:a.memoizedState===null&&iy(i,a,n),y1(a,a.return);break;case 30:iy(i,a,n),y1(a,a.return);break;case 7:y1(a,a.return);default:iy(i,a,n)}t=t.sibling}}function ay(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ed(n))}function oy(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&ed(e))}function sy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)cy(e,t,n,r),t=t.sibling;else i&&S0(t)}function cy(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&x0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:sy(e,t,n,r),a&2048&&h1(9,t);break;case 1:sy(e,t,n,r);break;case 3:sy(e,t,n,r),i&&ov&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&ed(a)));break;case 12:if(a&2048){sy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){c3(t,t.return,e)}}else sy(e,t,n,r);break;case 31:case 13:sy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&x0(t),o._visibility&2?sy(e,t,n,r):(o._visibility|=2,ly(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&x0(s),o._visibility&2?sy(e,t,n,r):uy(e,t)),a&2048&&ay(s,t);break;case 24:sy(e,t,n,r),a&2048&&oy(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(m0(a.child,!0),m0(t.child,!0)),sy(e,t,n,r);break;default:sy(e,t,n,r)}}function ly(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:ly(a,o,s,c,i),h1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,ly(a,o,s,c,i)):u._visibility&2?ly(a,o,s,c,i):uy(a,o),i&&l&2048&&ay(o.alternate,o);break;case 24:ly(a,o,s,c,i),i&&l&2048&&oy(o.alternate,o);break;default:ly(a,o,s,c,i)}t=t.sibling}}function uy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:uy(n,r),i&2048&&ay(r.alternate,r);break;case 24:uy(n,r),i&2048&&oy(r.alternate,r);break;default:uy(n,r)}t=t.sibling}}var dy=8192;function fy(e,t,n){if(e.subtreeFlags&dy)for(e=e.child;e!==null;)py(e,t,n),e=e.sibling}function py(e,t,n){switch(e.tag){case 26:fy(e,t,n),e.flags&dy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,Cv,e.memoizedState,e.memoizedProps));break;case 5:fy(e,t,n),e.flags&dy&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=Cv;Cv=fx(e.stateNode.containerInfo),fy(e,t,n),Cv=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=dy,dy=16777216,fy(e,t,n),dy=r):fy(e,t,n));break;case 30:if((e.flags&dy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,s0===null&&(s0=new Map),s0.set(r,i)}fy(e,t,n);break;default:fy(e,t,n)}}function my(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function hy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nv=r,vy(r,e)}my(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)gy(e),e=e.sibling}function gy(e){switch(e.tag){case 0:case 11:case 15:hy(e),e.flags&2048&&g1(9,e,e.return);break;case 3:case 12:hy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,_y(e)):hy(e);break;default:hy(e)}}function _y(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nv=r,vy(r,e)}my(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:g1(8,t,t.return),_y(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,_y(t));break;default:_y(t)}e=e.sibling}}function vy(e,t){for(;nv!==null;){var n=nv;switch(n.tag){case 0:case 11:case 15:g1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ed(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,nv=r;else for(n=e;nv!==null;){r=nv;var i=r.sibling,a=r.return;if(pv(r),r===n){nv=null;break}if(i!==null){i.return=a,nv=i;break}nv=a}}}var yy={getCacheForType:function(e){var t=yu(Tu),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return yu(Tu).controller.signal}},by=typeof WeakMap==`function`?WeakMap:Map,Y=0,xy=null,X=null,Z=0,Q=0,Sy=null,Cy=!1,wy=!1,Ty=!1,Ey=0,e2=0,t2=0,n2=0,r2=0,i2=0,a2=0,o2=null,s2=null,c2=!1,l2=0,u2=0,d2=1/0,f2=null,p2=null,m2=0,h2=null,g2=null,_2=0,v2=0,y2=null,b2=null,x2=null,S2=null,C2=null,w2=0,T2=null;function E2(){return Y&2&&Z!==0?Z&-Z:I.T===null?_n():e6()}function e4(){if(i2===0){if(!(Z&536870912)||W){var e=en;!((en<<=1)&3932160)&&(en=262144),i2=e}else i2=536870912}return(e=wf.current)!==null&&(e.flags|=32),i2}function t4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(dc(e.memoizedProps,n))),S2===null&&(S2=[]),S2.push(t.bind(null,r))}}function n4(e,t,n){(e===xy&&(Q===2||Q===9)||e.cancelPendingCommit!==null)&&(l4(e,0),o4(e,Z,i2,!1)),un(e,n),Y&2&&e===xy||(e===xy&&(!(Y&2)&&(n2|=n),e2===4&&o4(e,Z,i2,!1)),b3(e))}function r4(e,t,n){if(Y&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||an(e,t),a=r?_4(e,t):h4(e,t,!0),o=r;do{if(a===0){wy&&!r&&o4(e,t,0,!1);break}if(n=e.current.alternate,o&&!a4(n))a=h4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=o2;var l=c.current.memoizedState.isDehydrated;if(l&&(l4(c,s).flags|=256),(s=h4(c,s,!1))!==2&&s!==6){if(Ty&&!l){c.errorRecoveryDisabledLanes|=o,n2|=o,a=4;break e}o=s2,s2=a,o!==null&&(s2===null?s2=o:s2.push.apply(s2,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){l4(e,0),o4(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:o4(r,t,i2,!Cy);break e;case 2:s2=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=l2+300-dt(),10<a)){if(o4(r,t,i2,!Cy),rn(r,0,!0)!==0)break e;_2=t,r.timeoutHandle=lb(i4.bind(null,r,n,s2,f2,c2,t,i2,n2,a2,Cy,o,`Throttled`,-0,0),a);break e}i4(r,n,s2,f2,c2,t,i2,n2,a2,Cy,o,null,-0,0)}break}}while(1);b3(e)}function i4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:mi},s0=null,py(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?l2-dt():(a&4194048)===a?u2-dt():0,(m=u5(d,m))!==null)?(_2=a,e.cancelPendingCommit=m(w4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),o4(e,a,o,!l)):w4(e,t,a,n,r,i,o,s,c,l,u,d)}function a4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!cs(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function o4(e,t,n,r){t=on(e,t),t&=~r2,t&=~n2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ct(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&fn(e,n,t)}function s4(){return Y&6?!0:(x3(0,!1),!1)}function c4(){if(X!==null){if(Q===0)var e=X.return;else e=X,du=uu=null,Tp(e),Td=null,Ed=0,e=X;for(;e!==null;)m1(e.alternate,e),e=e.return;X=null}}function l4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),_2=0,c4(),xy=e,X=n=tl(e.current,null),Z=t,Q=0,Sy=null,Cy=!1,wy=an(e,t),Ty=!1,a2=i2=r2=n2=t2=e2=0,s2=o2=null,c2=!1,Ey=on(e,t),vc(),n}function u4(e,t){G=null,I.H=sg,t===hd||t===_d?(t=Cd(),Q=3):t===gd?(t=Cd(),Q=4):Q=t===Tg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Sy=t,X===null&&(e2=1,yg(e,ll(t,e.current)))}function d4(){var e=wf.current;return e===null?!0:(Z&4194048)===Z?Tf===null:(Z&62914560)===Z||Z&536870912?e===Tf:!1}function f4(){var e=I.H;return I.H=sg,e===null?sg:e}function p4(){var e=I.A;return I.A=yy,e}function m4(){e2=4,Cy||(Z&4194048)!==Z&&wf.current!==null||(wy=!0),!(t2&0x7ffffff)&&!(n2&0x7ffffff)||xy===null||o4(xy,Z,i2,!1)}function h4(e,t,n){var r=Y;Y|=2;var i=f4(),a=p4();(xy!==e||Z!==t)&&(f2=null,l4(e,t)),t=!1;var o=e2;e:do try{if(Q!==0&&X!==null){var s=X,c=Sy;switch(Q){case 8:c4(),o=6;break e;case 3:case 2:case 9:case 6:wf.current===null&&(t=!0);var l=Q;if(Q=0,Sy=null,x4(e,s,c,l),n&&wy){o=0;break e}break;default:l=Q,Q=0,Sy=null,x4(e,s,c,l)}}g4(),o=e2;break}catch(t){u4(e,t)}while(1);return t&&e.shellSuspendCounter++,du=uu=null,Y=r,I.H=i,I.A=a,X===null&&(xy=null,Z=0,vc()),o}function g4(){for(;X!==null;)y4(X)}function _4(e,t){var n=Y;Y|=2;var r=f4(),a=p4();xy!==e||Z!==t?(f2=null,d2=dt()+500,l4(e,t)):wy=an(e,t);e:do try{if(Q!==0&&X!==null){t=X;var o=Sy;t:switch(Q){case 1:Q=0,Sy=null,x4(e,t,o,1);break;case 2:case 9:if(yd(o)){Q=0,Sy=null,b4(t);break}t=function(){Q!==2&&Q!==9||xy!==e||(Q=7),b3(e)},o.then(t,t);break e;case 3:Q=7;break e;case 4:Q=5;break e;case 7:yd(o)?(Q=0,Sy=null,b4(t)):(Q=0,Sy=null,x4(e,t,o,7));break;case 5:var s=null;switch(X.tag){case 26:s=X.memoizedState;case 5:case 27:var c=X;if(s?a5(s):c.stateNode.complete){Q=0,Sy=null;var l=c.sibling;if(l!==null)X=l;else{var u=c.return;u===null?X=null:(X=u,S4(u))}break t}}Q=0,Sy=null,x4(e,t,o,5);break;case 6:Q=0,Sy=null,x4(e,t,o,6);break;case 8:c4(),e2=6;break e;default:throw Error(i(462))}}v4();break}catch(t){u4(e,t)}while(1);return du=uu=null,I.H=r,I.A=a,Y=n,X===null?(xy=null,Z=0,vc(),e2):0}function v4(){for(;X!==null&&!lt();)y4(X)}function y4(e){var t=a1(e.alternate,e,Ey);e.memoizedProps=e.pendingProps,t===null?S4(e):X=t}function b4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=f_(n,t,t.pendingProps,t.type,void 0,Z);break;case 11:t=f_(n,t,t.pendingProps,t.type.render,t.ref,Z);break;case 5:Tp(t);var r=t;r===wl&&(W?(iu(r),r.tag===5&&r.stateNode!=null&&(Tl=r.stateNode)):(iu(r),W=!0));default:m1(n,t),t=X=nl(t,Ey),t=a1(n,t,Ey)}e.memoizedProps=e.pendingProps,t===null?S4(e):X=t}function x4(e,t,n,r){du=uu=null,Tp(t),Td=null,Ed=0;var i=t.return;try{if(wg(e,i,t,n,Z)){e2=1,yg(e,ll(n,e.current)),X=null;return}}catch(t){if(i!==null)throw X=i,t;e2=1,yg(e,ll(n,e.current)),X=null;return}t.flags&32768?(W||r===1?e=!0:wy||Z&536870912?e=!1:(Cy=e=!0,(r===2||r===9||r===3||r===6)&&(r=wf.current)!==null&&r.tag===13&&(r.flags|=16384)),C4(t,e)):S4(t)}function S4(e){var t=e;do{if(t.flags&32768){C4(t,Cy);return}e=t.return;var n=f1(t.alternate,t,Ey);if(n!==null){X=n;return}if((t=t.sibling)!==null){X=t;return}X=t=e}while(t!==null);e2===0&&(e2=5)}function C4(e,t){do{var n=p1(e.alternate,e);if(n!==null){n.flags&=32767,X=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){X=e;return}X=e=n}while(e!==null);e2=6,X=null}function w4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do a3();while(m2!==0);if(Y&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===xy&&(X=xy=null,Z=0),g2=t,h2=e,_2=n,y2=a,b2=r,T4(e,t,n,s,c,l,f)}}function T4(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(v2=s,s|=_c,dn(e,n,s,r,i,a),S2=null,(n&335544064)===n?(C2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(C2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return st(e,t)}(ht,function(){return o3(),null})):(e.callbackNode=null,e.callbackPriority=0),o0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=I.T,I.T=null,i=L.p,L.p=2,a=Y,Y|=4;try{sv(e,t,n)}finally{Y=a,L.p=i,I.T=r}}m2=1,o0?x2=Tb(o,e.containerInfo,C2,t3,n3,e3,r3,o3,E4,null,null):(t3(),n3(),r3())}function E4(e){m2!==0&&(0,h2.onRecoverableError)(e,{componentStack:null})}function e3(){m2===3&&(m2=0,ty(g2,h2),m2=4)}function t3(){if(m2===1){m2=0;var e=h2,t=g2,n=_2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=I.T,I.T=null;var i=L.p;L.p=2;var a=Y;Y|=4;try{iv=av=!1,wv(t,e,n),n=nb;var o=ms(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ps(s.ownerDocument.documentElement,s)){if(c!==null&&hs(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=fs(s,h),v=fs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{Y=a,L.p=i,I.T=r}}e.current=t,m2=2}}function n3(){if(m2===2){m2=0;var e=h2,t=g2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=I.T,I.T=null;var r=L.p;L.p=2;var i=Y;Y|=4;try{lv(e,t.alternate,t)}finally{Y=i,L.p=r,I.T=n}}m2=3}}function r3(){if(m2===4||m2===3){m2=0;var e=x2;x2=null,ut();var t=h2,n=g2,r=_2,i=b2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?m2=5:(m2=0,g2=h2=null,i3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(p2=null),gn(r),n=n.stateNode,xt&&typeof xt.onCommitFiberRoot==`function`)try{xt.onCommitFiberRoot(bt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=I.T,a=L.p,L.p=2,I.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{I.T=n,L.p=a}}if(i=S2,o=C2,C2=null,i!==null&&(S2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);_2&3&&a3(),b3(t),a=t.pendingLanes,r&261930&&a&42?t===T2?w2++:(w2=0,T2=t):(w2=0,T2=null),x3(0,!1)}}function i3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,ed(t))}function a3(){return x2!==null&&(x2.skipTransition(),x2=null),t3(),n3(),r3(),o3()}function o3(){if(m2!==5)return!1;var e=h2,t=v2;v2=0;var n=gn(_2),r=I.T,a=L.p;try{L.p=32>n?32:n,I.T=null,n=y2,y2=null;var o=h2,s=_2;if(m2=0,g2=h2=null,_2=0,Y&6)throw Error(i(331));var c=Y;if(Y|=4,gy(o.current),cy(o,o.current,s,n),Y=c,x3(0,!1),xt&&typeof xt.onPostCommitFiberRoot==`function`)try{xt.onPostCommitFiberRoot(bt,o)}catch{}return!0}finally{L.p=a,I.T=r,i3(e,t)}}function s3(e,t,n){t=ll(n,t),t=xg(e.stateNode,t,2),(e=df(e,t,2))!==null&&(un(e,2),b3(e))}function c3(e,t,n){if(e.tag===3)s3(e,e,n);else for(;t!==null;){if(t.tag===3){s3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(p2===null||!p2.has(r))){e=ll(n,e),n=Sg(2),(r=df(t,n,2))!==null&&(Cg(n,r,t,e),un(r,2),b3(r));break}}t=t.return}}function l3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new by;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ty=!0,i.add(n),e=u3.bind(null,e,t,n),t.then(e,e))}function u3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,xy===e&&(Z&n)===n&&(e2===4||e2===3&&(Z&62914560)===Z&&300>dt()-l2?Y&2?r2|=n:l4(e,0):r2|=n,a2===Z&&(a2=0)),b3(e)}function d3(e,t){t===0&&(t=cn()),(e=xc(e,t))!==null&&(un(e,t),b3(e))}function f3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),d3(e,n)}function p3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),d3(e,n)}var m3=null,h3=null,g3=!1,_3=!1,v3=!1,y3=0;function b3(e){e!==h3&&e.next===null&&(h3===null?m3=h3=e:h3=h3.next=e),_3=!0,g3||(g3=!0,pb(function(){Y&6?st(pt,S3):C3()}))}function x3(e,t){if(!v3&&_3){v3=!0;do for(var n=!1,r=m3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ct(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,E3(r,a))}else a=Z,!((a=rn(r,r===xy?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||an(r,a)||(n=!0,E3(r,a))}r=r.next}while(n);v3=!1}}function S3(){C3()}function C3(){_3=g3=!1;var e=0;y3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=y3);for(var t=dt(),n=null,r=m3;r!==null;){var i=r.next,a=w3(r,t);a===0?(r.next=null,n===null?m3=i:n.next=i,i===null&&(h3=n)):(n=r,(e!==0||a&3)&&(_3=!0)),r=i}m2!==0&&m2!==5||x3(e,!1),y3!==0&&(y3=0)}function w3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ct(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=sn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=xy,n=Z,n=rn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Q===2||Q===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&ct(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||an(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&ct(r),gn(n)){case 2:case 8:n=mt;break;case 32:n=ht;break;case 268435456:n=_t;break;default:n=ht}return r=T3.bind(null,e),n=st(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&ct(r),e.callbackPriority=2,e.callbackNode=null,2}function T3(e,t){if(m2!==0&&m2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(a3()&&e.callbackNode!==n)return null;var r=Z;return(r=rn(e,e===xy?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(r4(e,r,t),w3(e,dt()),e.callbackNode!=null&&e.callbackNode===n?T3.bind(null,e):null)}function E3(e,t){if(a3())return null;r4(e,t,!0)}function e6(){if(y3===0){var e=ad;e===0&&(e=Et,!((Et<<=1)&261888)&&(Et=256)),y3=e}return y3}function t6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:pi(e)}function n6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=t6((i[xn]||null).action),o=r.submitter;o&&(t=(t=o[xn]||null)?t6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new sa(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(y3!==0){var e=new FormData(i,o);bh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),bh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var r6=0;r6<cc.length;r6++){var i6=cc[r6];lc(i6.toLowerCase(),`on`+(i6[0].toUpperCase()+i6.slice(1)))}lc(ec,`onAnimationEnd`),lc(tc,`onAnimationIteration`),lc(nc,`onAnimationStart`),lc(`dblclick`,`onDoubleClick`),lc(`focusin`,`onFocus`),lc(`focusout`,`onBlur`),lc(rc,`onTransitionRun`),lc(ic,`onTransitionStart`),lc(ac,`onTransitionCancel`),lc(oc,`onTransitionEnd`),dr(`onMouseEnter`,[`mouseout`,`mouseover`]),dr(`onMouseLeave`,[`mouseout`,`mouseover`]),dr(`onPointerEnter`,[`pointerout`,`pointerover`]),dr(`onPointerLeave`,[`pointerout`,`pointerover`]),ur(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),ur(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),ur(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),ur(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),ur(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),ur(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var a6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),o6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(a6));function s6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){mc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){mc(e)}i.currentTarget=null,a=c}}}}function $(e,t){var n=t[Cn];n===void 0&&(n=t[Cn]=new Set);var r=e+`__bubble`;n.has(r)||(d6(t,e,2,!1),n.add(r))}function c6(e,t,n){var r=0;t&&(r|=4),d6(n,e,r,t)}var l6=`_reactListening`+Math.random().toString(36).slice(2);function u6(e){if(!e[l6]){e[l6]=!0,cr.forEach(function(t){t!==`selectionchange`&&(o6.has(t)||c6(t,!1,e),c6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[l6]||(t[l6]=!0,c6(`selectionchange`,!1,t))}}function d6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!wi||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function f6(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=B(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}xi(function(){var r=o,i=gi(n),s=[];e:{var c=sc.get(e);if(c!==void 0){var l=sa,u=e;switch(e){case`keypress`:if(ra(n)===0)break e;case`keydown`:case`keyup`:l=Ta;break;case`focusin`:u=`focus`,l=ga;break;case`focusout`:u=`blur`,l=ga;break;case`beforeblur`:case`afterblur`:l=ga;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=ma;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ha;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=to;break;case ec:case tc:case nc:l=_a;break;case oc:l=no;break;case`scroll`:case`scrollend`:l=la;break;case`wheel`:l=ro;break;case`copy`:case`cut`:case`paste`:l=va;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Ea;break;case`submit`:l=eo;break;case`toggle`:case`beforetoggle`:l=io}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=Si(m,p))!=null&&d.push(p6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==hi&&(u=n.relatedTarget||n.fromElement)&&(B(u)||u[Sn]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?B(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=ma,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Ea,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:ir(c),h=l==null?u:ir(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,B(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?T(c,l,h6):null,c!==null&&g6(s,u,c,d,!1),l!==null&&f!==null&&g6(s,f,l,d,!0)))}e:{if(c=r?ir(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=wo;else if(vo(c)){if(To)_=ss;else{_=as;var v=is}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&ui(r.elementType)&&(_=wo):_=os;if(_&&=_(e,r)){yo(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?ir(r):window,e){case`focusin`:(vo(v)||v.contentEditable===`true`)&&(_s=v,vs=r,ys=null);break;case`focusout`:ys=vs=_s=null;break;case`mousedown`:bs=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:bs=!1,xs(s,n,i);break;case`selectionchange`:if(gs)break;case`keydown`:case`keyup`:xs(s,n,i)}var y;if(oo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else mo?po(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(lo&&n.locale!==`ko`&&(mo||b!==`onCompositionStart`?b===`onCompositionEnd`&&mo&&(y=na()):(Ei=i,ea=`value`in Ei?Ei.value:Ei.textContent,mo=!0)),v=m6(r,b),0<v.length&&(b=new ya(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=U(n))!==null)&&(b.data=y))),(y=co?ho(e,n):go(e,n))&&(b=m6(r,`onBeforeInput`),0<b.length&&(v=new ya(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),n6(s,e,r,n,i)}s6(s,t)})}function p6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function m6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=Si(e,n))!=null&&r.unshift(p6(e,i,a)),(i=Si(e,t))!=null&&r.push(p6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function h6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function g6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Si(n,a))!=null&&o.unshift(p6(n,l,c)):i||(l=Si(n,a))!=null&&o.push(p6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var _6=/\r\n?/g,v6=/\u0000|\uFFFD/g;function y6(e){return(typeof e==`string`?e:``+e).replace(_6,`
`).replace(v6,``)}function b6(e,t){return t=y6(t),y6(e)===t}function x6(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||oi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&oi(e,``+r);else return;break;case`className`:vr(e,`class`,r);break;case`tabIndex`:vr(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:vr(e,n,r);break;case`style`:li(e,r,o);return;case`data`:if(t!==`object`){vr(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=pi(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&x6(e,t,`name`,a.name,a,null),x6(e,t,`formEncType`,a.formEncType,a,null),x6(e,t,`formMethod`,a.formMethod,a,null),x6(e,t,`formTarget`,a.formTarget,a,null)):(x6(e,t,`encType`,a.encType,a,null),x6(e,t,`method`,a.method,a,null),x6(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=pi(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=mi);return;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=pi(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:$(`beforetoggle`,e),$(`toggle`,e),_r(e,`popover`,r);break;case`xlinkActuate`:yr(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:yr(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:yr(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:yr(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:yr(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:yr(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:yr(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:yr(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:yr(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:_r(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=di.get(n)||n,_r(e,n,r);else return}V=!0}function S6(e,t,n,r,a,o){switch(n){case`style`:li(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)oi(e,r);else if(typeof r==`number`||typeof r==`bigint`)oi(e,``+r);else return;break;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=mi);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!lr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[xn]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}V=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):_r(e,n,r)}return}V=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:$(`error`,e),$(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:x6(e,t,o,s,n,null)}}a&&x6(e,t,`srcSet`,n.srcSet,n,null),r&&x6(e,t,`src`,n.src,n,null);return;case`input`:$(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:x6(e,t,r,d,n,null)}}ti(e,o,c,l,u,s,a,!1);return;case`select`:for(a in $(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:x6(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&ri(e,!!r,n,!0):ri(e,!!r,t,!1);return;case`textarea`:for(s in $(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:x6(e,t,s,c,n,null)}ai(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:x6(e,t,l,r,n,null));return;case`dialog`:$(`beforetoggle`,e),$(`toggle`,e),$(`cancel`,e),$(`close`,e);break;case`iframe`:case`object`:$(`load`,e);break;case`video`:case`audio`:for(r=0;r<a6.length;r++)$(a6[r],e);break;case`image`:$(`error`,e),$(`load`,e);break;case`details`:$(`toggle`,e);break;case`embed`:case`source`:case`link`:$(`error`,e),$(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:x6(e,t,u,r,n,null)}return;default:if(ui(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&x6(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||x6(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(V=!0),o=m;break;case`name`:m!==f&&(V=!0),a=m;break;case`checked`:m!==f&&(V=!0),u=m;break;case`defaultChecked`:m!==f&&(V=!0),d=m;break;case`value`:m!==f&&(V=!0),s=m;break;case`defaultValue`:m!==f&&(V=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&x6(e,t,p,m,r,f)}}ei(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||x6(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(V=!0),p=o;break;case`defaultValue`:o!==l&&(V=!0),c=o;break;case`multiple`:o!==l&&(V=!0),s=o;default:o!==l&&x6(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?ri(e,!!n,n?[]:``,!1):ri(e,!!n,t,!0)):ri(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:x6(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(V=!0),p=a;break;case`defaultValue`:a!==o&&(V=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&x6(e,t,s,a,r,o)}ii(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:x6(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(V=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):x6(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&x6(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:x6(e,t,u,p,r,m)}return;default:if(ui(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&x6(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||x6(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[bn]=r,n[xn]=t,C6(n,e,t),or(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[er]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:E({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),f(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){f(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=y(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=y(e),(e=rb(e).activeElement)!==null&&f(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];f(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=B(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=T(n,a,w))===null?t=!1:(f(t,!0,S,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=T(r,a,w))===null?t=!1:(f(t,!0,C,a,r),a=b,x=b=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];f(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),_8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=y(a),_8(a,n)):y(a).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=y(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),nr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[er])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&x6(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===mi&&(e.onclick=null),nr(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);nr(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=L.d;L.d={f:function(){var e=px.f(),t=s4();return e||t},r:function(e){var t=rr(e);t!==null&&t.tag===5&&t.type===`form`?Sh(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+Er(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Er(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Er(n.imageSizes)+`"]`)):i+=`[href="`+Er(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=E({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[tr]=!0,o.onload=o.onerror=function(){sr(o)}),or(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Er(r)+`"][href="`+Er(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=E({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),or(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=ar(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=E({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),or(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=ar(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=E({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);or(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=ar(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=E({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),or(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=Er(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),or(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var a=(a=be.current)?fx(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=ar(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var o=ar(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(vx(e)))?o._p||(s.instance=o,s.state.loading=5):((o=ux.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,o)),bx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=ar(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function _x(e){return`href="`+Er(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[tr]){r.loading=1;return}}else t=e.createElement(`link`),t[tr]=!0,t.onload=t.onerror=sr.bind(null,t),C6(t,`link`,n),or(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+Er(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Er(n.href)+`"]`);if(r)return t.instance=r,or(r),r;var a=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),or(r),C6(r,`style`,a),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:a=_x(n.href);var o=e.querySelector(vx(a));if(o)return t.state.loading|=4,t.instance=o,or(o),o;r=yx(n),(a=ux.get(a))&&Tx(r,a),o=(e.ownerDocument||e).createElement(`link`),or(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),C6(o,`link`,r),t.state.loading|=4,wx(o,n.precedence,e),t.instance=o;case`script`:return o=xx(n.src),(a=e.querySelector(Sx(o)))?(t.instance=a,or(a),a):(r=n,(a=ux.get(o))&&(r=E({},n),Ex(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),or(a),C6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[er]||a[bn]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,or(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),or(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:N,Provider:null,Consumer:null,_currentValue:me,_currentValue2:me,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ln(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ln(0),this.hiddenUpdates=ln(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ec(3,null,null,t),e.current=a,a.stateNode=e,t=Eu(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},cf(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=wc:wc}(i),r.context===null?r.context=i:r.pendingContext=i,r=uf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=df(e,r,t))!==null&&(n4(n,e,t),ff(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=xc(e,67108864);t!==null&&n4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=E2();t=hn(t);var n=xc(e,t);n!==null&&n4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=I.T;I.T=null;var a=L.p;try{L.p=2,t7(e,t,n,r)}finally{L.p=a,I.T=i}}function e7(e,t,n,r){var i=I.T;I.T=null;var a=L.p;try{L.p=8,t7(e,t,n,r)}finally{L.p=a,I.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)f6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=rr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=nn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ct(o);s.entanglements[1]|=c,o&=~c}b3(a),!(Y&6)&&(d2=dt()+500,x3(0,!1))}}break;case 31:case 13:(s=xc(a,2))!==null&&n4(s,a,2),s4(),S5(a,2)}if((a=n7(r))===null&&f6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else f6(e,t,r,null,n)}}function n7(e){return e=gi(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=B(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(ft()){case pt:return 2;case mt:return 8;case ht:case gt:return 32;case _t:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=rr(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=B(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,vn(e.priority,function(){w5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,vn(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);hi=r,n.target.dispatchEvent(r),hi=null}else return(t=rr(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=rr(n);a!==null&&(e.splice(t,3),t-=3,bh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[xn]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[xn]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));b5(t.current,E2(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),s4(),t[Sn]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=_n();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=n.version;if(t9!==`19.3.1`)throw Error(i(527,t9,`19.3.1`));L.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=l(t),e=e===null?null:u(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:I,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{bt=r9.inject(n9),xt=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=gg,o=_g,s=vg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,a,o,s,T7),e[Sn]=t.current,u6(e),new E7(t)}})),_=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),y=o(((e,t)=>{t.exports=v()})),b=l(d(),1),x=y();function S(e,t){return typeof e==`number`?{style:{borderRadius:e,...t}}:{style:t,"data-radius":e}}function C(e,t){if(!e)return t;let n=e=>`${Math.round(e*1e3)/10}%`,{blur:r,opacity:i,tint:a}=e;return{...r!==void 0&&{"--manora-glass-blur":`${r}px`},...i!==void 0&&{"--manora-glass-opacity":n(i)},...a!==void 0&&{"--manora-glass-tint":n(a)},...t}}var w=(...e)=>e.filter(Boolean).join(` `),T={info:x.jsxs(x.Fragment,{children:[x.jsx(`circle`,{cx:`10`,cy:`10`,r:`8`}),x.jsx(`path`,{d:`M10 9.5v4M10 6.5v.01`})]}),success:x.jsxs(x.Fragment,{children:[x.jsx(`circle`,{cx:`10`,cy:`10`,r:`8`}),x.jsx(`path`,{d:`m6.5 10.5 2.5 2.5 4.5-5.5`})]}),warning:x.jsxs(x.Fragment,{children:[x.jsx(`path`,{d:`M10 2.5 18.5 17h-17z`}),x.jsx(`path`,{d:`M10 8v4M10 14.5v.01`})]}),danger:x.jsxs(x.Fragment,{children:[x.jsx(`circle`,{cx:`10`,cy:`10`,r:`8`}),x.jsx(`path`,{d:`m7 7 6 6M13 7l-6 6`})]}),close:x.jsx(`path`,{d:`m5 5 10 10M15 5 5 15`}),check:x.jsx(`path`,{d:`m4 10.5 4 4 8-9`}),chevron:x.jsx(`path`,{d:`m5 7.5 5 5 5-5`}),external:x.jsx(`path`,{d:`M8 4H4v12h12v-4M11 3h6v6M17 3l-8 8`}),arrow:x.jsx(`path`,{d:`M4 10h12M11 5l5 5-5 5`}),calendar:x.jsxs(x.Fragment,{children:[x.jsx(`rect`,{x:`3`,y:`4.5`,width:`14`,height:`12.5`,rx:`2`}),x.jsx(`path`,{d:`M3 9h14M7 2.5v4M13 2.5v4`})]}),clock:x.jsxs(x.Fragment,{children:[x.jsx(`circle`,{cx:`10`,cy:`10`,r:`7.5`}),x.jsx(`path`,{d:`M10 5.5V10l3 2`})]}),up:x.jsx(`path`,{d:`M10 16V4M5 9l5-5 5 5`}),down:x.jsx(`path`,{d:`M10 4v12M5 11l5 5 5-5`}),upload:x.jsx(`path`,{d:`M10 13V3.5M6 7l4-4 4 4M3.5 13v3.5h13V13`}),search:x.jsxs(x.Fragment,{children:[x.jsx(`circle`,{cx:`9`,cy:`9`,r:`5.5`}),x.jsx(`path`,{d:`m13 13 4 4`})]}),file:x.jsx(`path`,{d:`M11.5 2.5h-7v15h11v-11zM11.5 2.5v4h4`})};function E({name:e}){return x.jsx(`svg`,{className:`manora-icon`,viewBox:`0 0 20 20`,width:`1em`,height:`1em`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:T[e]})}function D({label:e,onClick:t}){return x.jsx(`button`,{type:`button`,className:`manora-close`,"aria-label":e,onClick:t,children:x.jsx(E,{name:`close`})})}var O=typeof document>`u`?b.useEffect:b.useLayoutEffect;function k(e){if(e)return`showPopover`in e?(e.showPopover(),()=>{e.isConnected&&e.hidePopover()}):e.removeAttribute(`popover`)}var A=b.createContext(null),j=b.forwardRef(function({value:e,defaultValue:t=[],onChange:n,multiple:r=!1,variant:i=`line`,size:a=`md`,headingLevel:o=3,className:s,children:c,...l},u){let[d,f]=b.useState(t),p=e??d,m=e=>{let t;t=p.includes(e)?p.filter(t=>t!==e):r?[...p,e]:[e],f(t),n?.(t)};return x.jsx(`div`,{...l,ref:u,className:w(`manora-accordion`,s),"data-variant":i,"data-size":a,children:x.jsx(A.Provider,{value:{open:p,toggle:m,headingLevel:o},children:c})})}),M=b.forwardRef(function({title:e,value:t,disabled:n,className:r,children:i,...a},o){let s=b.useContext(A);if(!s)throw Error(`AccordionItem must be inside Accordion.`);let c=b.useId(),l=t??c,u=s.open.includes(l),d=`h${s.headingLevel}`;return x.jsxs(`div`,{...a,ref:o,className:w(`manora-accordion-item`,r),children:[x.jsx(d,{className:`manora-accordion-heading`,children:x.jsxs(`button`,{type:`button`,className:`manora-accordion-button`,"aria-expanded":u,"aria-controls":`${c}-content`,disabled:n,onClick:()=>s.toggle(l),children:[x.jsx(`span`,{className:`manora-accordion-title`,children:e}),x.jsx(E,{name:`chevron`})]})}),x.jsx(`div`,{id:`${c}-content`,className:`manora-accordion-content`,hidden:!u,children:i})]})}),ee={primary:`info`,neutral:`info`,success:`success`,warning:`warning`,danger:`danger`},N=b.forwardRef(function({title:e,variant:t=`subtle`,radius:n=`lg`,color:r=`neutral`,icon:i,onClose:a,closeLabel:o=`Close`,role:s=r===`danger`||r===`warning`?`alert`:`status`,className:c,style:l,children:u,...d},f){let p=i===void 0?x.jsx(E,{name:ee[r]}):i;return x.jsxs(`div`,{...d,ref:f,role:s,className:w(`manora-alert`,c),...S(n,l),"data-variant":t,"data-color":r,children:[p&&x.jsx(`span`,{className:`manora-alert-icon`,children:p}),x.jsxs(`div`,{className:`manora-alert-content`,children:[e&&x.jsx(`div`,{className:`manora-alert-title`,children:e}),u]}),a&&x.jsx(`button`,{type:`button`,className:`manora-alert-close`,"aria-label":o,onClick:a,children:x.jsx(E,{name:`close`})})]})});function P(e){let t=e.trim().split(/\s+/);return(t.length>1?[t[0],t[t.length-1]]:t).map(e=>Array.from(e??``)[0]??``).join(``).toLocaleUpperCase()}var te=b.forwardRef(function({name:e,src:t,size:n=`md`,variant:r=`solid`,color:i=`neutral`,radius:a,className:o,style:s,...c},l){let[u,d]=b.useState();return x.jsxs(`span`,{...c,...S(a,s),ref:l,role:`img`,"aria-label":e,className:w(`manora-avatar`,o),"data-size":n,"data-variant":r,"data-color":i,children:[x.jsx(`span`,{"aria-hidden":`true`,children:P(e)}),t&&t!==u&&x.jsx(`img`,{className:`manora-avatar-image`,src:t,alt:``,onError:()=>d(t)})]})}),F=b.forwardRef(function({max:e=1/0,className:t,children:n,...r},i){let a=b.Children.toArray(n),o=a.length-e;return x.jsxs(`div`,{...r,ref:i,className:w(`manora-avatar-group`,t),children:[o>0?a.slice(0,e):a,o>0&&x.jsxs(`span`,{className:`manora-avatar-more`,children:[`+`,o]})]})}),ne=b.forwardRef(function({variant:e=`subtle`,color:t=`neutral`,radius:n,className:r,style:i,...a},o){return x.jsx(`span`,{...a,...S(n,i),ref:o,className:w(`manora-badge`,r),"data-variant":e,"data-color":t})}),re=b.forwardRef(function({variant:e=`underline`,color:t=`primary`,external:n=!1,externalLabel:r=`(opens in a new tab)`,className:i,children:a,...o},s){return x.jsxs(`a`,{...n&&{target:`_blank`,rel:`noopener noreferrer`},...o,ref:s,className:w(`manora-link`,i),"data-variant":e,"data-color":t,children:[a,n&&x.jsxs(x.Fragment,{children:[` `,x.jsx(E,{name:`external`}),x.jsx(`span`,{className:`manora-visually-hidden`,children:r})]})]})}),ie=b.forwardRef(function({className:e,...t},n){return x.jsx(`div`,{...t,ref:n,className:w(`manora-link-box`,e)})}),ae=b.forwardRef(function({variant:e=`plain`,color:t=`neutral`,className:n,...r},i){return x.jsx(re,{...r,ref:i,variant:e,color:t,className:w(`manora-link-overlay`,n)})}),oe=b.createContext(`/`),se=b.forwardRef(function({label:e=`Breadcrumb`,variant:t=`plain`,separator:n=`/`,className:r,children:i,...a},o){return x.jsx(`nav`,{...a,ref:o,"aria-label":e,className:w(`manora-breadcrumb`,r),"data-variant":t,children:x.jsx(`ol`,{role:`list`,className:`manora-breadcrumb-list`,children:x.jsx(oe.Provider,{value:n,children:i})})})}),ce=b.forwardRef(function({href:e,current:t=!1,className:n,children:r,...i},a){let o=t?`page`:void 0;return x.jsxs(`li`,{...i,ref:a,className:w(`manora-breadcrumb-item`,n),children:[x.jsx(`span`,{className:`manora-breadcrumb-separator`,"aria-hidden":`true`,children:b.useContext(oe)}),e===void 0?x.jsx(`span`,{className:`manora-breadcrumb-text`,"aria-current":o,children:r}):x.jsx(re,{className:`manora-breadcrumb-text`,variant:`plain`,color:`neutral`,href:e,"aria-current":o,children:r})]})}),le=b.createContext({}),ue=b.forwardRef(function({variant:e,color:t,size:n,radius:r,disabled:i,icon:a,iconPosition:o,count:s,selected:c,glass:l,className:u,style:d,type:f=`button`,...p},m){let h=b.useContext(le),g=e??h.variant??`solid`,_=a??(g===`chip`?x.jsx(`span`,{className:`manora-button-arrow`,children:x.jsx(E,{name:`arrow`})}):null),v=_&&x.jsx(`span`,{className:`manora-button-icon`,"aria-hidden":`true`,children:_}),y=g!==`chip`&&(o??(g===`pill`?`start`:`end`))===`start`,w=s!=null;return x.jsx(`button`,{...p,...S(r??h.radius,C(l,d)),ref:m,type:f,...c!==void 0&&{"aria-pressed":c},disabled:i??h.disabled,"data-variant":g,"data-color":t??h.color??`primary`,"data-size":n??h.size??`md`,className:u?`manora-button ${u}`:`manora-button`,...(v||w)&&{children:x.jsxs(x.Fragment,{children:[y&&v,p.children,w&&x.jsxs(x.Fragment,{children:[` `,x.jsx(`span`,{className:`manora-button-count`,children:s})]}),!y&&v]})}})}),de=b.forwardRef(function({attached:e=!1,orientation:t=`horizontal`,variant:n,color:r,size:i,radius:a,disabled:o,glass:s,className:c,style:l,children:u,...d},f){let p=n===`pill`;return x.jsx(`div`,{role:`group`,...d,...S(p?a:void 0,C(s,l)),ref:f,className:w(`manora-button-group`,c),"data-variant":n,"data-color":r??`primary`,"data-attached":e&&!p||void 0,"data-orientation":t,children:x.jsx(le.Provider,{value:{variant:n,color:r,size:i,radius:a,disabled:o},children:u})})}),fe=b.forwardRef(function({variant:e=`elevated`,color:t=`primary`,size:n=`md`,radius:r,className:i,style:a,...o},s){return x.jsx(`div`,{...o,...S(r,a),ref:s,className:w(`manora-card`,i),"data-variant":e,"data-color":t,"data-size":n})}),pe=b.forwardRef(function({className:e,...t},n){return x.jsx(`div`,{...t,ref:n,className:w(`manora-card-header`,e)})}),I=b.forwardRef(function({className:e,...t},n){return x.jsx(`div`,{...t,ref:n,className:w(`manora-card-body`,e)})}),L=b.forwardRef(function({className:e,...t},n){return x.jsx(`div`,{...t,ref:n,className:w(`manora-card-footer`,e)})}),me=e=>`var(--manora-color-chart-${e})`;function he({color:e,dash:t,line:n}){return x.jsx(`svg`,{className:`manora-chart-key`,viewBox:`0 0 16 10`,width:`16`,height:`10`,"aria-hidden":`true`,children:n?x.jsx(`line`,{x1:`0`,x2:`16`,y1:`5`,y2:`5`,stroke:e,strokeWidth:`2.5`,strokeDasharray:t?`4 2`:void 0}):x.jsx(`rect`,{x:`3`,width:`10`,height:`10`,rx:`2`,fill:e})})}var ge=(e,t)=>e===`floating`?t||` `:t;function _e(e){let t=b.useId(),n=e.id??t,r=e.description?`${n}-description`:void 0,i=e.error?`${n}-error`:void 0;return{id:n,labelId:`${n}-label`,descriptionId:r,errorId:i,invalid:e.error?!0:e[`aria-invalid`],describedBy:[e[`aria-describedby`],i,r].filter(Boolean).join(` `)||void 0}}function R({field:e,description:t,error:n}){return x.jsxs(x.Fragment,{children:[n&&x.jsx(`div`,{id:e.errorId,className:`manora-field-error`,children:n}),t&&x.jsx(`div`,{id:e.descriptionId,className:`manora-field-description`,children:t})]})}function z(){return x.jsx(`span`,{className:`manora-field-required`,"aria-hidden":`true`,children:` *`})}var ve=b.forwardRef(function({field:e,component:t,label:n,description:r,error:i,size:a=`md`,variant:o,radius:s,required:c,group:l=!1,labelEnd:u,className:d,style:f,children:p,...m},h){let g=x.jsxs(x.Fragment,{children:[n,c&&x.jsx(z,{})]}),_=l?x.jsx(`span`,{id:e.labelId,className:`manora-field-label`,children:g}):x.jsx(`label`,{id:e.labelId,className:`manora-field-label`,htmlFor:e.id,children:g});return x.jsxs(`div`,{...m,ref:h,id:l?e.id:void 0,className:[`manora-field`,t,d].filter(Boolean).join(` `),"data-size":a,style:s===void 0?f:{"--manora-field-radius":typeof s==`number`?`${s}px`:s===`none`?`0px`:`var(--manora-radius-${s})`,...f},...o&&{"data-variant":o},"data-radius":typeof s==`number`?void 0:s,children:[u?x.jsxs(`div`,{className:`manora-field-label-row`,children:[_,u]}):_,p,x.jsx(R,{field:e,description:r,error:i})]})}),ye=(e,t)=>({variant:e.variant??t?.variant,color:e.color??t?.color,boxed:e.boxed??t?.boxed});function be({field:e,component:t,label:n,description:r,error:i,size:a=`md`,variant:o=`solid`,color:s=`primary`,boxed:c,required:l,className:u,style:d,children:f}){return x.jsxs(`div`,{className:[`manora-choice`,t,u].filter(Boolean).join(` `),style:d,"data-size":a,"data-variant":o,"data-color":s,"data-boxed":c||void 0,children:[f,x.jsxs(`div`,{className:`manora-choice-text`,children:[x.jsxs(`label`,{className:`manora-choice-label`,htmlFor:e.id,children:[n,l&&x.jsx(z,{})]}),x.jsx(R,{field:e,description:r,error:i})]})]})}function xe(e,t){return b.useCallback(n=>{t.current=n,typeof e==`function`?e(n):e&&(e.current=n)},[e,t])}function Se(e,t){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`)?.set?.call(e,t),Ce(e)}function Ce(e){e.dispatchEvent(new Event(`input`,{bubbles:!0}))}var we=b.createContext(null),Te=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i,color:a,boxed:o,className:s,style:c,id:l,indeterminate:u=!1,onChange:d,"aria-describedby":f,"aria-invalid":p,...m},h){let g=b.useContext(we),_=_e({id:l,description:t,error:n,"aria-describedby":f,"aria-invalid":p}),v=b.useRef(null),y=xe(h,v);b.useEffect(()=>{v.current&&(v.current.indeterminate=u)});let S=String(m.value??``),C=g&&{name:m.name??g.name,disabled:m.disabled??g.disabled,...g.value?{checked:g.value.includes(S)}:{defaultChecked:g.defaultValue?.includes(S)??m.defaultChecked}};return x.jsx(be,{field:_,label:e,description:t,error:n,className:s,style:c,...ye({variant:i,color:a,boxed:o},g?.look),size:r??g?.size,component:`manora-checkbox`,required:m.required,children:x.jsx(`input`,{...m,...C,ref:y,id:_.id,type:`checkbox`,className:`manora-checkbox-input`,"aria-invalid":_.invalid,"aria-describedby":_.describedBy,onChange:e=>{d?.(e),g?.onItemChange(e)}})})}),Ee=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i,color:a,boxed:o,id:s,name:c,value:l,defaultValue:u,onChange:d,disabled:f,orientation:p=`vertical`,children:m,"aria-describedby":h,...g},_){let v=_e({id:s,description:t,error:n,"aria-describedby":h}),y=b.useRef(null),S=({target:e})=>{if(d){if(l)d(e.checked?[...l,e.value]:l.filter(t=>t!==e.value));else{let e=y.current?.querySelectorAll(`input[type="checkbox"]:checked`)??[];d(Array.from(e,e=>e.value))}}};return x.jsx(ve,{...g,ref:_,field:v,label:e,description:t,error:n,size:r,component:`manora-checkbox-group`,group:!0,role:`group`,"aria-labelledby":v.labelId,"aria-describedby":v.describedBy,children:x.jsx(`div`,{ref:y,className:`manora-choice-items`,"data-orientation":p,children:x.jsx(we.Provider,{value:{name:c,size:r,look:{variant:i,color:a,boxed:o},disabled:f,value:l,defaultValue:u,onItemChange:S},children:m})})})}),et=b.forwardRef(function({variant:e=`solid`,color:t=`neutral`,className:n,...r},i){return x.jsx(`code`,{...r,ref:i,className:w(`manora-code`,n),"data-variant":e,"data-color":t})}),tt=8;function nt(e,t,n,r,i,a){let[o,s]=r.split(`-`),c=(e,t,n)=>Math.max(tt,Math.min(e,n-t-tt));if(o===`top`||o===`bottom`){let r=e.top-a-tt,l=n.height-e.top-e.height-a-tt,[u,d]=o===`top`?[r,l]:[l,r],f=t.height>u&&d>u,p=o===`top`!==f,m=Math.max(f?d:u,0),h=Math.min(t.height,m),g=e.left,_=e.left+e.width-t.width;return{left:c(s?s===`start`===i?_:g:(g+_)/2,t.width,n.width),top:p?e.top-a-h:e.top+e.height+a,maxHeight:m}}let l=e.left-a-tt,u=n.width-e.left-e.width-a-tt,d=o===`start`!==i,[f,p]=d?[l,u]:[u,l],m=d!==(t.width>f&&p>f),h=n.height-16,g=Math.min(t.height,h);return{left:c(m?e.left-a-t.width:e.left+e.width+a,t.width,n.width),top:c(e.top+(e.height-g)/2,g,n.height),maxHeight:h}}var rt=b.forwardRef(function(e,t){return x.jsx(`span`,{...e,ref:t,className:`manora-anchor`})});function it(e){let t=e.current;for(;t?.classList.contains(`manora-anchor`);)t=t.firstElementChild;return t}function at(e,t){let[n,r]=b.useState(!1),i=e??n;return[i,e=>{e!==i&&(r(e),t?.(e))}]}function ot(e,t,n,r){b.useEffect(()=>k(t.current),[t]),b.useEffect(()=>{let i=t.current;if(!i)return;let a=0,o=()=>{let t=it(e);if(!t)return;let{scrollTop:a}=i;i.style.maxHeight=``;let{left:o,top:s,maxHeight:c}=nt(t.getBoundingClientRect(),{width:i.offsetWidth,height:i.offsetHeight},{width:document.documentElement.clientWidth,height:window.innerHeight},n,getComputedStyle(t).direction===`rtl`,r);Object.assign(i.style,{left:`${o}px`,top:`${s}px`,maxHeight:`${c}px`}),i.scrollTop=a},s=e=>{e?.target instanceof Node&&i.contains(e.target)||(cancelAnimationFrame(a),a=requestAnimationFrame(o))};o(),window.addEventListener(`scroll`,s,!0),window.addEventListener(`resize`,s);let c=typeof ResizeObserver>`u`?void 0:new ResizeObserver(()=>s());c?.observe(i);let l=it(e);return l&&c?.observe(l),()=>{cancelAnimationFrame(a),window.removeEventListener(`scroll`,s,!0),window.removeEventListener(`resize`,s),c?.disconnect()}},[e,t,n,r])}var st=b.forwardRef(function({anchor:e,placement:t,close:n,focusFirst:r,className:i,onKeyDown:a,onBlur:o,children:s,...c},l){let u=b.useRef(null),d=xe(l,u),f=b.useRef(n);b.useEffect(()=>{f.current=n}),ot(e,u,t,4),b.useEffect(()=>{u.current&&r(u.current)},[]);let p=t=>t instanceof Node&&(u.current?.contains(t)||e.current?.contains(t));return b.useEffect(()=>{let e=e=>{p(e.target)||f.current(!1)};return document.addEventListener(`pointerdown`,e,!0),()=>document.removeEventListener(`pointerdown`,e,!0)},[]),x.jsx(`div`,{...c,ref:d,popover:`manual`,tabIndex:-1,className:w(`manora-popup`,i),onKeyDown:e=>{a?.(e),ct(e,n)},onBlur:e=>{o?.(e),e.relatedTarget&&!p(e.relatedTarget)&&n(!1)},children:x.jsx(le.Provider,{value:{},children:s})})});function ct(e,t){e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),t(!0))}var lt={open:`Show options`,clear:`Clear`,noResults:`No results`,remove:`Remove`,chosen:e=>`${e} chosen`,results:e=>e===1?`1 result`:`${e} results`},ut={open:`Optionen anzeigen`,clear:`Löschen`,noResults:`Keine Ergebnisse`,remove:`Entfernen`,chosen:e=>`${e} ausgewählt`,results:e=>e===1?`1 Ergebnis`:`${e} Ergebnisse`},dt=(e,t)=>({.../^de\b/i.test(e)?ut:lt,...t}),ft=e=>e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase().replace(/ß/g,`ss`).replace(/\s+/g,` `).trim();function pt(e,t){let n=ft(t).split(` `).filter(Boolean);return n.length?e.filter(({label:e,description:t=``})=>{let r=ft(`${e} ${t}`);return n.every(e=>r.includes(e))}):e}function mt(e){let t=new Map;for(let n of e){let e=n.group??``,r=t.get(e);r?r.push(n):t.set(e,[n])}return[...t].map(([e,t])=>({name:e,items:t}))}var ht=e=>e.preventDefault(),gt=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`outline`,radius:a,className:o,style:s,id:c,name:l,options:u,multiple:d=!1,value:f,defaultValue:p,onChange:m,locale:h=`en-GB`,labels:g,onBlur:_,onClick:v,onKeyDown:y,"aria-describedby":S,"aria-invalid":C,...w},T){let[D,O]=b.useState(p),k=f??D??``,A=typeof k==`string`?k?[k]:[]:k,j=typeof k==`string`&&!d?k:void 0,[M,ee]=b.useState(null),[N,P]=b.useState(!1),[te,F]=b.useState(),[ne,re]=b.useState(!1),ie=b.useRef(null),ae=xe(T,ie),oe=b.useRef(null),se=_e({id:c,description:t,error:n,"aria-describedby":S,"aria-invalid":C}),ce=dt(h,g),le=b.useMemo(()=>u.map(e=>typeof e==`string`?{value:e,label:e}:e),[u]),ue=b.useMemo(()=>mt(pt(le,M??``)),[le,M]),de=ue.flatMap(e=>e.items),fe=de.filter(e=>!e.disabled),pe=le.find(e=>e.value===j),I=e=>d?A.includes(e.value):e.value===j,L=e=>le.find(t=>t.value===e)?.label??e,me=d&&A.length?`${se.id}-chosen`:void 0,he=!!(w.disabled||w.readOnly),R=N&&!he,z=[te,M===null?j:void 0].find(e=>fe.some(t=>t.value===e))??(M?.trim()?fe[0]?.value:void 0),ye=e=>`${se.id}-option-${le.findIndex(t=>t.value===e)}`,be=e=>{F(e),P(!0)},Se=()=>{ee(null),F(void 0),P(!1)},Ce=e=>{re(!0);let t=d?e:e[0]??``;O(t),m?.(t)},we=e=>Ce(A.includes(e)?A.filter(t=>t!==e):[...A,e]),Te=()=>{Se(),A.length&&Ce([])},Ee=e=>{d?(ee(null),F(e),we(e)):(Se(),e!==j&&Ce([e]))},et=()=>{if(M===null)return Se();let e=ft(M),t=le.find(t=>!t.disabled&&ft(t.label)===e);d?(Se(),t&&!A.includes(t.value)&&we(t.value)):e?t&&ft(pe?.label??``)!==e?Ee(t.value):Se():Te()},tt=e=>{if(y?.(e),e.defaultPrevented||he||e.nativeEvent.isComposing||(R&&ct(e,Se),e.key===`Enter`&&R&&(e.preventDefault(),z===void 0?et():Ee(z)),d&&e.key===`Backspace`&&!M&&A.length&&!e.repeat&&Ce(A.slice(0,-1)),e.key!==`ArrowDown`&&e.key!==`ArrowUp`))return;e.preventDefault();let t=fe.findIndex(e=>e.value===z),n=fe.length-1,r=e.key===`ArrowDown`?0:n;if(!R)return be(fe[t===-1?r:t]?.value);let i=e.key===`ArrowDown`?t+1:t-1;F(fe[t===-1||i<0||i>n?r:i]?.value)},nt=x.jsx(`input`,{type:`text`,autoComplete:`off`,autoCapitalize:`none`,spellCheck:!1,...w,ref:ae,id:se.id,className:d?`manora-combobox-input`:`manora-field-control`,role:`combobox`,placeholder:d&&A.length?void 0:ge(i,w.placeholder),required:d&&A.length?!1:w.required,"aria-required":d&&w.required||void 0,"aria-autocomplete":`list`,"aria-expanded":R&&de.length>0,"aria-controls":R&&de.length>0?`${se.id}-list`:void 0,"aria-activedescendant":R&&z!==void 0?ye(z):void 0,"aria-invalid":se.invalid,"aria-describedby":[me,se.describedBy].filter(Boolean).join(` `)||void 0,value:M??pe?.label??``,onChange:e=>{ee(e.currentTarget.value),be()},onClick:e=>{v?.(e),e.defaultPrevented||he||R||(e.currentTarget.select(),be())},onBlur:e=>{_?.(e),document.activeElement!==e.currentTarget&&et()},onKeyDown:tt});return x.jsxs(ve,{field:se,label:e,description:t,error:n,size:r,variant:i,radius:a,className:o,style:s,component:`manora-combobox`,required:w.required,children:[x.jsxs(`div`,{ref:oe,className:`manora-combobox-box`,children:[d?x.jsxs(`div`,{className:`manora-field-control manora-combobox-control`,onMouseDown:e=>e.target===e.currentTarget&&ht(e),onClick:e=>{e.target!==e.currentTarget||he||(ie.current?.focus(),R||be())},children:[A.map(e=>x.jsxs(`span`,{className:`manora-combobox-tag`,children:[x.jsx(`span`,{className:`manora-combobox-tag-text`,"aria-hidden":`true`,children:L(e)}),!he&&x.jsx(`button`,{type:`button`,tabIndex:-1,className:`manora-combobox-remove`,"aria-label":`${ce.remove} ${L(e)}`,onMouseDown:ht,onClick:()=>{we(e),ie.current?.focus()},children:x.jsx(E,{name:`close`})})]},e)),nt]}):nt,A.length>0&&!w.required&&!he&&x.jsx(`button`,{type:`button`,tabIndex:-1,className:`manora-combobox-button`,"aria-label":ce.clear,onMouseDown:ht,onClick:()=>{Te(),ie.current?.focus()},children:x.jsx(E,{name:`close`})}),x.jsx(`button`,{type:`button`,tabIndex:-1,className:`manora-combobox-button`,"data-open":R||void 0,"aria-label":ce.open,"aria-expanded":R,disabled:he,onMouseDown:ht,onClick:()=>{ie.current?.focus(),R?et():be()},children:x.jsx(E,{name:`chevron`})})]}),x.jsx(`div`,{role:`status`,className:`manora-visually-hidden`,children:R&&M?.trim()?de.length?ce.results(de.length):ce.noResults:d&&ne&&ce.chosen(A.length)}),me&&x.jsxs(`div`,{id:me,className:`manora-visually-hidden`,children:[ce.chosen(A.length),`: `,A.map(L).join(`, `)]}),R&&x.jsxs(_t,{box:oe,text:M,activeId:z===void 0?void 0:ye(z),children:[!de.length&&x.jsx(`div`,{className:`manora-combobox-empty`,"aria-hidden":`true`,children:ce.noResults}),de.length>0&&x.jsx(`div`,{role:`listbox`,id:`${se.id}-list`,"aria-labelledby":se.labelId,"aria-multiselectable":d||void 0,children:ue.map((e,t)=>{let n=e.items.map(e=>x.jsxs(`div`,{id:ye(e.value),role:`option`,className:`manora-combobox-option`,"aria-selected":I(e),"aria-disabled":e.disabled||void 0,"data-active":e.value===z||void 0,onPointerMove:()=>!e.disabled&&e.value!==z&&F(e.value),onClick:()=>!e.disabled&&Ee(e.value),children:[e.icon&&x.jsx(`span`,{className:`manora-combobox-icon`,"aria-hidden":`true`,children:e.icon}),x.jsxs(`span`,{className:`manora-combobox-text`,children:[e.label,e.description&&x.jsxs(x.Fragment,{children:[` `,x.jsx(`span`,{className:`manora-combobox-description`,children:e.description})]})]}),I(e)&&x.jsx(E,{name:`check`})]},e.value));if(!e.name)return x.jsx(`div`,{role:`presentation`,children:n},e.name);let r=`${se.id}-group-${t}`;return x.jsxs(`div`,{role:`group`,"aria-labelledby":r,children:[x.jsx(`div`,{id:r,role:`presentation`,className:`manora-combobox-title`,children:e.name}),n]},e.name)})})]}),l&&(d?A:[j??``]).map(e=>x.jsx(`input`,{type:`hidden`,name:l,value:e,disabled:w.disabled,form:w.form},e))]})});function _t({box:e,activeId:t,text:n,children:r}){let i=b.useRef(null);return O(()=>{let t=e.current;if(!t)return;let n=()=>{i.current&&(i.current.style.width=`${t.offsetWidth}px`)};n();let r=typeof ResizeObserver>`u`?void 0:new ResizeObserver(n);return r?.observe(t),()=>r?.disconnect()},[e]),ot(e,i,`bottom-start`,4),b.useEffect(()=>{(t===void 0?null:document.getElementById(t))?.scrollIntoView?.({block:`nearest`})},[t,n]),x.jsx(`div`,{ref:i,popover:`manual`,className:`manora-popup manora-combobox-popup`,onMouseDown:ht,children:x.jsx(`div`,{className:`manora-combobox-list`,children:r})})}var vt=b.forwardRef(function({variant:e=`raised`,className:t,...n},r){return x.jsx(`kbd`,{...n,ref:r,className:w(`manora-kbd`,t),"data-variant":e})}),yt=b.forwardRef(function({open:e,...t},n){return e?x.jsx(bt,{...t,ref:n}):null}),bt=b.forwardRef(function({onClose:e,title:t,variant:n=`plain`,color:r=`primary`,backdrop:i=`dim`,footer:a,role:o=`dialog`,closeOnOutsideClick:s=o===`dialog`,initialFocus:c,closeButton:l=!0,closeLabel:u=`Close`,className:d,children:f,...p},m){let h=b.useId(),g=b.useRef(null),_=xe(m,g),v=b.useRef({onClose:e,closeOnOutsideClick:s});return b.useEffect(()=>{v.current={onClose:e,closeOnOutsideClick:s}}),O(()=>{let e=g.current;if(!e)return;let t=`showModal`in e;t?e.showModal():e.setAttribute(`open`,``),(c?.current??e).focus();let n=!1,r=t=>t.target===e,i={cancel(e){r(e)&&(e.preventDefault(),v.current.onClose())},close(t){r(t)&&!e.open&&v.current.onClose()},pointerdown(e){n=r(e)},click(e){r(e)&&n&&v.current.closeOnOutsideClick&&v.current.onClose()}};for(let[t,n]of Object.entries(i))e.addEventListener(t,n);return()=>{for(let[t,n]of Object.entries(i))e.removeEventListener(t,n);t&&e.close()}},[]),x.jsx(`dialog`,{"aria-labelledby":`${h}-title`,tabIndex:-1,...p,ref:_,role:o===`alertdialog`?o:void 0,className:w(`manora-dialog`,d),"data-variant":n,"data-color":r,"data-backdrop":i,children:x.jsx(le.Provider,{value:{},children:x.jsxs(`div`,{className:`manora-dialog-content`,children:[x.jsxs(`div`,{className:`manora-dialog-header`,children:[x.jsx(`h2`,{id:`${h}-title`,className:`manora-dialog-title`,children:t}),l&&x.jsx(D,{label:u,onClick:e})]}),x.jsx(`div`,{className:`manora-dialog-body`,children:f}),a&&x.jsx(`div`,{className:`manora-dialog-footer`,children:a})]})})})}),xt=b.forwardRef(function({variant:e=`ring`,color:t,size:n=`md`,label:r=`Loading`,className:i,...a},o){return x.jsx(`span`,{role:`status`,...a,ref:o,className:w(`manora-spinner`,i),"data-variant":e,"data-color":t,"data-size":n,children:x.jsx(`span`,{className:`manora-visually-hidden`,children:r})})}),St=864e5,Ct=e=>Date.parse(`${e}T00:00:00Z`),wt=e=>new Date(e).toISOString().slice(0,10);function Tt(e,t,n){let r=[String(e).padStart(4,`0`),String(t).padStart(2,`0`),String(n).padStart(2,`0`)].join(`-`),i=/^\d{4}-\d{2}-\d{2}$/.test(r)?Ct(r):NaN;return!Number.isNaN(i)&&wt(i)===r?r:``}function Et(e){let[t=0,n=0,r=0]=e.split(`-`).map(Number);return{year:t,month:n,day:r}}function en(){let e=new Date;return Tt(e.getFullYear(),e.getMonth()+1,e.getDate())}var tn=(e,t)=>wt(Ct(e)+t*St);function nn(e,t){let{year:n,month:r,day:i}=Et(e),a=n*12+r-1+t,o=Math.floor(a/12),s=a-o*12+1;return Tt(o,s,Math.min(i,rn(o,s)))}var rn=(e,t)=>new Date(Date.UTC(e,t,0)).getUTCDate(),an=(e,t)=>(new Date(Ct(e)).getUTCDay()-t+7)%7,on=(e,t,n)=>e<t?t:e>n?n:e;function sn(e,t,n){let r=[...Array(an(Tt(e,t,1),n)).fill(``),...Array.from({length:rn(e,t)},(n,r)=>Tt(e,t,r+1))];for(;r.length%7;)r.push(``);return Array.from({length:r.length/7},(e,t)=>r.slice(t*7,t*7+7))}function cn(e,t){let n=new Intl.DateTimeFormat(e,{calendar:`gregory`,numberingSystem:`latn`,timeZone:`UTC`,...t});return{format:e=>n.format(Ct(e)),parts:e=>n.formatToParts(Ct(e))}}var ln=e=>cn(e,{day:`2-digit`,month:`2-digit`,year:`numeric`}),un=(e,t)=>e?ln(t).format(e):``;function dn(e,t){return ln(e).parts(`2026-12-24`).map(({type:e,value:n})=>e===`day`?t.day.repeat(2):e===`month`?t.month.repeat(2):e===`year`?t.year.repeat(4):n).join(``)}function fn(e,t){let n=e.match(/\d+/g)??[];if(/\p{L}/u.test(e)||n.length<2||n.length>3)return``;let r=ln(t).parts(`2026-12-24`).map(e=>e.type).filter(e=>e===`day`||e===`month`||e===`year`);n.length===2?r=r.filter(e=>e!==`year`):n[0]?.length===4&&(r=[`year`,`month`,`day`]);let i=e=>n[r.indexOf(e)]??``;if(n.length===3&&![2,4].includes(i(`year`).length))return``;let a=new Date().getFullYear(),o=n.length===2?a:Number(i(`year`));return n.length===3&&i(`year`).length===2&&(o+=2e3)>a+20&&(o-=100),Tt(o,Number(i(`month`)),Number(i(`day`)))}function pn({start:e,end:t,pending:n=``,range:r=!1,onPick:i,isAllowed:a,min:o,max:s,locale:c,labels:l,weekStartsOn:u,showWeekNumbers:d,footer:f}){let p=en(),[m,h]=b.useState(()=>on(e||t||p,o,s)),[g,_]=b.useState(``),v=b.useRef(null),y=b.useRef(!1);b.useEffect(()=>{y.current&&(y.current=!1,v.current?.querySelector(`[data-date="${m}"]`)?.focus())},[m]);let{year:S,month:C}=Et(m),T=e=>h(on(e,o,s)),D=o<Tt(S,C,1),O=s>=nn(Tt(S,C,1),1),k=g||m,A=n?n<k?n:k:e,j=n?n<k?k:n:t,M=e=>{_(``),h(e),a(e)&&i(e)},ee=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=getComputedStyle(e.currentTarget).direction===`rtl`?-1:1,n=an(m,u),r;switch(e.key){case`ArrowRight`:r=tn(m,t);break;case`ArrowLeft`:r=tn(m,-t);break;case`ArrowDown`:r=tn(m,7);break;case`ArrowUp`:r=tn(m,-7);break;case`Home`:r=tn(m,-n);break;case`End`:r=tn(m,6-n);break;case`PageDown`:r=nn(m,e.shiftKey?12:1);break;case`PageUp`:r=nn(m,e.shiftKey?-12:-1);break;case`Enter`:case` `:e.preventDefault(),e.repeat||M(m);return;default:return}e.preventDefault(),r=on(r,o,s),_(``),r!==m&&(y.current=!0,h(r))},N=cn(c,{month:`long`}),P=cn(c,{month:`long`,year:`numeric`}).format(m),te=cn(c,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`}),F=cn(c,{weekday:`short`}),ne=cn(c,{weekday:`long`}),re=Array.from({length:7},(e,t)=>tn(`1970-01-04`,u+t)),ie=Et(o).year,ae=Et(s).year,oe=(e,t)=>x.jsx(`button`,{type:`button`,className:`manora-calendar-arrow`,"data-direction":e,"aria-label":e===`next`?l.nextMonth:l.previousMonth,"aria-disabled":!t||void 0,onClick:()=>t&&T(nn(m,e===`next`?1:-1)),children:x.jsx(E,{name:`chevron`})});return x.jsxs(`div`,{className:`manora-calendar`,children:[x.jsxs(`div`,{className:`manora-calendar-header`,children:[oe(`previous`,D),x.jsx(`select`,{className:`manora-calendar-select`,"aria-label":l.month,value:C,onChange:e=>T(nn(m,Number(e.currentTarget.value)-C)),children:Array.from({length:12},(e,t)=>{let n=Tt(S,t+1,1);return x.jsx(`option`,{value:t+1,disabled:tn(nn(n,1),-1)<o||n>s,children:N.format(n)},t)})}),x.jsx(`select`,{className:`manora-calendar-select`,"aria-label":l.year,value:S,onChange:e=>T(nn(m,(Number(e.currentTarget.value)-S)*12)),children:Array.from({length:ae-ie+1},(e,t)=>x.jsx(`option`,{children:ie+t},t))}),oe(`next`,O)]}),x.jsx(`div`,{className:`manora-visually-hidden`,"aria-live":`polite`,children:P}),x.jsx(`div`,{className:`manora-calendar-month`,children:x.jsxs(`table`,{ref:v,role:`grid`,"aria-label":P,"aria-multiselectable":r||void 0,onPointerLeave:()=>_(``),children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[d&&x.jsx(`th`,{scope:`col`,children:x.jsx(`span`,{className:`manora-visually-hidden`,children:l.week})}),re.map(e=>x.jsxs(`th`,{scope:`col`,children:[x.jsx(`span`,{"aria-hidden":`true`,children:F.format(e)}),x.jsx(`span`,{className:`manora-visually-hidden`,children:ne.format(e)})]},e))]})}),x.jsx(`tbody`,{children:sn(S,C,u).map(e=>{let t=e.find(Boolean)??m,r=tn(t,(4-u+7)%7-an(t,u));return x.jsxs(`tr`,{children:[d&&x.jsxs(`th`,{scope:`row`,className:`manora-calendar-week`,children:[x.jsxs(`span`,{className:`manora-visually-hidden`,children:[l.week,` `]}),function(e){let t=tn(e,3-an(e,1));return 1+Math.floor((Ct(t)-Ct(`${t.slice(0,4)}-01-01`))/St/7)}(r)]}),e.map((e,t)=>{if(!e)return x.jsx(`td`,{},t);let r=w(e===A?`start`:void 0,e===j?`end`:void 0),i=A!==``&&j!==``&&e>A&&e<j;return x.jsx(`td`,{role:`gridcell`,className:`manora-calendar-day`,tabIndex:e===m?0:-1,"data-date":e,"data-edge":r||void 0,"data-in-range":i||void 0,"aria-label":te.format(e),"aria-selected":r!==``||i,"aria-current":e===p?`date`:void 0,"aria-disabled":!a(e)||void 0,onClick:()=>M(e),onKeyDown:ee,onPointerEnter:()=>n&&_(e),children:Et(e).day},t)})]},t)})})]})}),f&&x.jsx(`div`,{className:`manora-calendar-footer`,children:f})]})}var mn={openCalendar:`Open calendar`,previousMonth:`Previous month`,nextMonth:`Next month`,month:`Month`,year:`Year`,week:`Week`,today:`Today`,clear:`Clear`,start:`Start date`,end:`End date`,chooseStart:`Choose the start date.`,chooseEnd:`Choose the end date.`,invalid:e=>`Enter a date like ${e}.`,unavailable:`This date is not available.`,endBeforeStart:`The end date is before the start date.`,letters:{day:`d`,month:`m`,year:`y`}},hn={openCalendar:`Kalender öffnen`,previousMonth:`Vorheriger Monat`,nextMonth:`Nächster Monat`,month:`Monat`,year:`Jahr`,week:`Woche`,today:`Heute`,clear:`Löschen`,start:`Startdatum`,end:`Enddatum`,chooseStart:`Startdatum wählen.`,chooseEnd:`Enddatum wählen.`,invalid:e=>`Datum im Format ${e} eingeben.`,unavailable:`Dieses Datum ist nicht verfügbar.`,endBeforeStart:`Das Enddatum liegt vor dem Startdatum.`,letters:{day:`T`,month:`M`,year:`J`}},gn=(e,t)=>({.../^de\b/i.test(e)?hn:mn,...t});function _n({min:e=`1900-01-01`,max:t=`2100-12-31`,isDateDisabled:n,locale:r=`en-GB`,labels:i,weekStartsOn:a=1,showWeekNumbers:o=!1}){return{min:e,max:t,locale:r,weekStartsOn:a,showWeekNumbers:o,labels:gn(r,i),isAllowed:r=>r>=e&&r<=t&&!n?.(r)}}function vn({locale:e,labels:t,isAllowed:n},r,i,a){return yn({format:t=>un(t,e),parse:t=>fn(t,e),placeholder:dn(e,t.letters),check:e=>n(e)?a?.(e)??``:t.unavailable,invalid:()=>t.invalid(un(en(),e))},r,i)}function yn({format:e,parse:t,placeholder:n,check:r,invalid:i},a,o){let s=b.useRef(null),[c,l]=b.useState(null),[u,d]=b.useState(``),f=()=>{l(null),d(``)},[p,m]=b.useState(a);p!==a&&(m(a),f()),b.useEffect(()=>s.current?.setCustomValidity(u),[u]);let h=()=>{if(c===null)return!0;let e=t(c),n=``;return c.trim()!==``&&(n=e?r(e):i()),n?(d(n),!1):(f(),e!==a&&o(e),!0)};return{input:s,problem:u,reset:f,props:{type:`text`,autoComplete:`off`,placeholder:n,value:c??e(a),onChange:e=>{l(e.currentTarget.value),d(``)},onBlur:()=>void h(),onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing&&!h()&&e.preventDefault()}}}}var bn=e=>e.querySelector(`.manora-calendar-day[tabindex="0"]`)?.focus({preventScroll:!0});function xn({id:e,labelId:t,label:n,icon:r=`calendar`,disabled:i,placement:a=`bottom-start`,children:o,calendar:s,focusFirst:c=bn,boxProps:l}){let u=b.useRef(null),d=b.useRef(null),[f,p]=at(void 0,void 0),m=f&&!i,h=e=>{e&&d.current?.focus(),p(!1)};return x.jsxs(x.Fragment,{children:[x.jsx(`span`,{ref:u,className:`manora-anchor`,onKeyDown:e=>{m&&ct(e,h),e.altKey&&e.key===`ArrowDown`&&!i&&(e.preventDefault(),p(!0))},children:x.jsxs(`div`,{...l,className:`manora-date-box`,children:[o,x.jsx(`button`,{ref:d,type:`button`,id:`${e}-button`,className:`manora-date-button`,disabled:i,"aria-label":n,"aria-labelledby":`${e}-button ${t}`,"aria-haspopup":`dialog`,"aria-expanded":m,"aria-controls":m?`${e}-calendar`:void 0,onClick:()=>p(!m),children:x.jsx(E,{name:r})})]})}),m&&x.jsx(st,{id:`${e}-calendar`,role:`dialog`,"aria-labelledby":t,className:`manora-date-popup`,anchor:u,placement:a,close:h,focusFirst:c,children:s(()=>h(!0))})]})}var Sn=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`outline`,radius:a,className:o,style:s,id:c,name:l,value:u,defaultValue:d=``,onChange:f,min:p,max:m,isDateDisabled:h,locale:g,labels:_,weekStartsOn:v,showWeekNumbers:y,placement:S,onBlur:C,onKeyDown:w,"aria-describedby":T,"aria-invalid":E,...D},O){let[k,A]=b.useState(d),j=u??k,M=e=>{e!==j&&(A(e),f?.(e))},ee=_n({min:p,max:m,isDateDisabled:h,locale:g,labels:_,weekStartsOn:v,showWeekNumbers:y}),N=vn(ee,j,M),P=xe(O,N.input),te=n||N.problem,F=_e({id:c,description:t,error:te,"aria-describedby":T,"aria-invalid":E}),ne=en();return x.jsxs(ve,{field:F,label:e,description:t,error:te,size:r,variant:i,radius:a,className:o,style:s,component:`manora-date-picker`,required:D.required,children:[x.jsx(xn,{id:F.id,labelId:F.labelId,label:ee.labels.openCalendar,disabled:D.disabled||D.readOnly,placement:S,calendar:e=>{let t=t=>{N.reset(),M(t),e()};return x.jsx(pn,{...ee,start:j,end:j,onPick:t,footer:x.jsxs(x.Fragment,{children:[x.jsx(ue,{variant:`ghost`,size:`sm`,disabled:!ee.isAllowed(ne),onClick:()=>t(ne),children:ee.labels.today}),j&&!D.required&&x.jsx(ue,{variant:`ghost`,color:`neutral`,size:`sm`,onClick:()=>t(``),children:ee.labels.clear})]})},j)},children:x.jsx(`input`,{...N.props,...D,ref:P,id:F.id,className:`manora-field-control`,"aria-invalid":F.invalid,"aria-describedby":F.describedBy,onBlur:e=>{C?.(e),N.props.onBlur()},onKeyDown:e=>{w?.(e),e.defaultPrevented||N.props.onKeyDown(e)}})}),l&&x.jsx(`input`,{type:`hidden`,name:l,value:j,disabled:D.disabled,form:D.form})]})}),Cn={start:``,end:``},wn=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`outline`,radius:a,id:o,startName:s,endName:c,required:l,disabled:u,value:d,defaultValue:f=Cn,onChange:p,min:m,max:h,isDateDisabled:g,locale:_,labels:v,weekStartsOn:y,showWeekNumbers:S,placement:C,"aria-describedby":w,"aria-invalid":T,...E},D){let[O,k]=b.useState(f),{start:A,end:j}=d??O,M=e=>{(e.start!==A||e.end!==j)&&(k(e),p?.(e))},ee=_n({min:m,max:h,isDateDisabled:g,locale:_,labels:v,weekStartsOn:y,showWeekNumbers:S}),N=ee.labels,P=vn(ee,A,e=>M({start:e,end:e&&j<e?``:j})),te=vn(ee,j,e=>M({start:A,end:e}),e=>e<A?N.endBeforeStart:``),F=n||P.problem||te.problem,ne=_e({id:o,description:t,error:F,"aria-describedby":w,"aria-invalid":T}),re=(e,t)=>x.jsx(`input`,{...t.props,ref:t.input,className:`manora-field-control`,required:l,disabled:u,"aria-label":N[e],"aria-invalid":n||t.problem?!0:T,"aria-describedby":ne.describedBy});return x.jsxs(ve,{...E,field:ne,label:e,description:t,error:F,size:r,variant:i,radius:a,required:l,ref:D,component:`manora-date-range-picker`,group:!0,children:[x.jsxs(xn,{id:ne.id,labelId:ne.labelId,label:N.openCalendar,disabled:u,placement:C,boxProps:{role:`group`,"aria-labelledby":ne.labelId},calendar:e=>x.jsx(Tn,{settings:ee,start:A,end:j,canClear:!l,onChoose:t=>{P.reset(),te.reset(),M(t),e()}},`${A} ${j}`),children:[re(`start`,P),x.jsx(`span`,{className:`manora-date-dash`,"aria-hidden":`true`,children:`–`}),re(`end`,te)]}),s&&x.jsx(`input`,{type:`hidden`,name:s,value:A,disabled:u}),c&&x.jsx(`input`,{type:`hidden`,name:c,value:j,disabled:u})]})});function Tn({settings:e,start:t,end:n,canClear:r,onChoose:i}){let[a,o]=b.useState(``),{labels:s}=e;return x.jsx(pn,{...e,start:t,end:n,pending:a,range:!0,onPick:e=>{a?i(e<a?{start:e,end:a}:{start:a,end:e}):o(e)},footer:x.jsxs(x.Fragment,{children:[x.jsx(`span`,{className:`manora-calendar-hint`,"aria-live":`polite`,children:a?s.chooseEnd:s.chooseStart}),r&&(t||n)&&x.jsx(ue,{variant:`ghost`,color:`neutral`,size:`sm`,onClick:()=>i(Cn),children:s.clear})]})})}var En=b.forwardRef(function({variant:e=`solid`,orientation:t=`horizontal`,className:n,...r},i){return x.jsx(`hr`,{...r,ref:i,className:w(`manora-divider`,n),"aria-orientation":t,"data-variant":e,"data-orientation":t})}),er=b.forwardRef(function({placement:e=`end`,size:t=`sm`,floating:n=!1,className:r,...i},a){let o={"data-placement":e,"data-size":t,"data-floating":n||void 0};return x.jsx(yt,{...i,...o,ref:a,className:w(`manora-drawer`,r)})}),tr=b.forwardRef(function({label:e,description:t,error:n,size:r,id:i,value:a,defaultValue:o=``,onSave:s,onCancel:c,saveOnBlur:l=!0,placeholder:u,name:d,disabled:f,"aria-describedby":p,"aria-invalid":m,...h},g){let _=_e({id:i,description:t,error:n,"aria-describedby":p,"aria-invalid":m}),[v,y]=b.useState(o),[S,C]=b.useState(null),w=a??v,T=S!==null&&!f,E=`${_.id}-text`,D=b.useRef(null),O=b.useRef(null),k=b.useRef(!1),A=b.useRef(!0);b.useEffect(()=>{T?(D.current?.focus(),D.current?.select()):k.current&&(k.current=!1,O.current?.focus())},[T]);let j=(e,t)=>{A.current||(A.current=!0,k.current=t,C(null),e?S!==null&&S!==w&&(y(S),s?.(S)):c?.())};return x.jsxs(ve,{...h,field:_,label:e,description:t,error:n,size:r,ref:g,component:`manora-editable`,group:!0,children:[T?x.jsx(`input`,{ref:D,type:`text`,className:`manora-field-control`,value:S,placeholder:u,"aria-labelledby":_.labelId,"aria-invalid":_.invalid,"aria-describedby":_.describedBy,onChange:e=>C(e.currentTarget.value),onBlur:()=>j(l,!1),onKeyDown:e=>{e.nativeEvent.isComposing||(e.key===`Enter`||e.key===`Escape`)&&(e.preventDefault(),e.stopPropagation(),j(e.key===`Enter`,!0))}}):x.jsx(`button`,{ref:O,type:`button`,className:`manora-editable-preview`,"data-empty":w===``||void 0,disabled:f,"aria-labelledby":`${_.labelId} ${E}`,"aria-describedby":_.describedBy,onClick:()=>{A.current=!1,C(w)},children:x.jsx(`span`,{id:E,children:w||u})}),d&&x.jsx(`input`,{type:`hidden`,name:d,value:w,disabled:f})]})}),nr={1:`2xl`,2:`xl`,3:`lg`,4:`md`,5:`sm`,6:`sm`},B=b.forwardRef(function({level:e=2,size:t=nr[e],className:n,...r},i){let a=`h${e}`;return x.jsx(a,{...r,ref:i,className:w(`manora-heading`,n),"data-size":t})}),rr=b.forwardRef(function({as:e,size:t,label:n,className:r,...i},a){let o={width:`1em`,height:`1em`,...n?{role:`img`,"aria-label":n}:{"aria-hidden":!0},...i,...a&&{ref:a},className:w(`manora-icon`,r),"data-size":t};return e?x.jsx(e,{...o}):x.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,...o})}),ir=b.forwardRef(function({label:e,className:t,...n},r){return x.jsx(ue,{...n,ref:r,"aria-label":e,className:w(`manora-icon-button`,t)})});function ar(e,t,n,r){let{as:i=`div`,padding:a,direction:o,align:s,justify:c,gap:l,wrap:u,className:d,style:f,...p}=t;return x.jsx(i,{role:i===`ul`||i===`ol`?`list`:void 0,...p,ref:n,className:w(`manora-layout`,`manora-${e}`,d),style:r?{...r,...f}:f,"data-padding":a,"data-direction":o,"data-align":s,"data-justify":c,"data-gap":l,"data-wrap":u||void 0})}var or=b.forwardRef(function(e,t){return ar(`box`,e,t)}),sr=b.forwardRef(function(e,t){return ar(`flex`,e,t)}),cr=b.forwardRef(function(e,t){return ar(`spacer`,e,t)}),lr=b.forwardRef(function({direction:e=`column`,gap:t=2,...n},r){return ar(`stack`,{...n,direction:e,gap:t},r)}),ur=b.forwardRef(function({align:e=`center`,gap:t=2,...n},r){return ar(`stack`,{...n,align:e,gap:t,direction:`row`},r)}),dr=b.forwardRef(function({align:e=`center`,gap:t=2,...n},r){return ar(`stack`,{...n,align:e,gap:t,direction:`column`},r)}),fr=b.forwardRef(function({gap:e=2,...t},n){return ar(`wrap`,{...t,gap:e},n)}),pr=b.forwardRef(function(e,t){return ar(`center`,e,t)}),mr=b.forwardRef(function({size:e=`md`,...t},n){return ar(`container`,{...t,"data-size":e},n)}),hr=b.forwardRef(function({columns:e,minChildWidth:t,...n},r){let i=typeof e==`number`?`repeat(${e}, minmax(0, 1fr))`:e;return t!==void 0&&(i=`repeat(auto-fit, minmax(min(${typeof t==`number`?`${t}px`:t}, 100%), 1fr))`),ar(`grid`,n,r,i===void 0?void 0:{gridTemplateColumns:i})}),V=b.forwardRef(function({colSpan:e,rowSpan:t,...n},r){let i={};return e!==void 0&&(i.gridColumn=e===`full`?`1 / -1`:`span ${e}`),t!==void 0&&(i.gridRow=`span ${t}`),ar(`grid-item`,n,r,i)}),gr=b.forwardRef(function({ratio:e=4/3,...t},n){return ar(`aspect-ratio`,t,n,{aspectRatio:String(e)})}),_r=b.forwardRef(function({marker:e=`bullet`,variant:t=`plain`,className:n,...r},i){let a={...r,className:w(`manora-list`,n),"data-marker":e,"data-variant":t};return e===`number`?x.jsx(`ol`,{...a,ref:i}):x.jsx(`ul`,{role:e===`none`?`list`:void 0,...a,ref:i})}),vr=b.forwardRef(function({icon:e,className:t,children:n,...r},i){return x.jsx(`li`,{...r,ref:i,className:w(`manora-list-item`,t),"data-icon":e?!0:void 0,children:e?x.jsxs(x.Fragment,{children:[x.jsx(`span`,{className:`manora-list-icon`,children:e}),x.jsx(`div`,{children:n})]}):n})}),yr=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`outline`,radius:a,className:o,style:s,id:c,clampOnBlur:l=!0,onBlur:u,incrementLabel:d=`Increase`,decrementLabel:f=`Decrease`,"aria-describedby":p,"aria-invalid":m,...h},g){let _=_e({id:c,description:t,error:n,"aria-describedby":p,"aria-invalid":m}),v=b.useRef(null),y=xe(g,v),S=h.disabled||h.readOnly,C=(e,t)=>e.max!==``&&t>Number(e.max)?Number(e.max):e.min!==``&&t<Number(e.min)?Number(e.min):t,w=e=>{let t=v.current;if(!t)return;if(t.step===`any`){Se(t,String(C(t,(t.valueAsNumber||0)+e)));return}let n=t.value;e===1?t.stepUp():t.stepDown(),t.value!==n&&Ce(t)},T=(e,t)=>x.jsx(`button`,{type:`button`,tabIndex:-1,className:`manora-number-input-step`,"data-direction":e===1?`up`:`down`,"aria-label":t,"aria-controls":_.id,disabled:S,onMouseDown:e=>e.preventDefault(),onClick:()=>w(e)});return x.jsx(ve,{field:_,label:e,description:t,error:n,size:r,variant:i,radius:a,className:o,style:s,component:`manora-number-input`,required:h.required,children:x.jsxs(`div`,{className:`manora-number-input-box`,children:[x.jsx(`input`,{...h,placeholder:ge(i,h.placeholder),ref:y,id:_.id,type:`number`,className:`manora-field-control`,"aria-invalid":_.invalid,"aria-describedby":_.describedBy,onBlur:e=>{let t=e.currentTarget,n=t.valueAsNumber;if(l&&!S&&!Number.isNaN(n)){let e=C(t,n);e!==n&&Se(t,String(e))}u?.(e)}}),T(-1,f),T(1,d)]})})}),br={navigation:`Pages`,previous:`Previous page`,next:`Next page`,page:e=>`Page ${e}`,pageOf:(e,t)=>`Page ${e} of ${t}`,range:(e,t,n)=>`${e}–${t} of ${n}`,pageSize:`Rows per page`},xr={navigation:`Seiten`,previous:`Vorherige Seite`,next:`Nächste Seite`,page:e=>`Seite ${e}`,pageOf:(e,t)=>`Seite ${e} von ${t}`,range:(e,t,n)=>`${e}–${t} von ${n}`,pageSize:`Zeilen pro Seite`},Sr=(e,t)=>({.../^de\b/i.test(e)?xr:br,...t});function Cr(e,t,n){let r=2*n+1;if(t<=r+4)return Array.from({length:t},(e,t)=>t+1);let i=Math.min(Math.max(e-n,3),t-1-r),a=i+r-1;return[1,i>3?null:2,...Array.from({length:r},(e,t)=>i+t),a<t-2?null:t-1,t]}var wr=b.forwardRef(function({page:e,defaultPage:t=1,total:n,pageSize:r=10,pageCount:i,onChange:a,getHref:o,variant:s=`plain`,color:c=`primary`,size:l=`md`,radius:u,compact:d=!1,siblings:f=1,showRange:p=!1,pageSizes:m,onPageSizeChange:h,locale:g=`en-GB`,labels:_,className:v,style:y,...S},C){let T=b.useId(),[D,O]=b.useState(t),k=Math.max(1,i??Math.ceil((n??0)/r)),A=Math.min(k,Math.max(1,e??D)),j=Sr(g,_),M=e=>new Intl.NumberFormat(g,{numberingSystem:`latn`}).format(e),ee=j.pageOf(M(A),M(k)),N=(e,t,n,r)=>{let i=e<1||e>k,s={className:`manora-page`,"aria-label":t,"aria-current":!r&&e===A?`page`:void 0,"aria-disabled":i||void 0,"data-step":r,onClick:t=>{i||e===A||(O(e),a?.(e,t))}};return o&&!i?x.jsx(`a`,{...s,href:o(e),children:n}):x.jsx(`button`,{...s,type:`button`,children:n})},P=typeof u==`number`?`${u}px`:u===`none`?`0px`:u&&`var(--manora-radius-${u})`;return x.jsxs(`nav`,{"aria-label":j.navigation,...S,ref:C,className:w(`manora-pagination`,v),style:P?{"--manora-page-radius":P,...y}:y,"data-variant":s,"data-color":c,"data-size":l,children:[p&&n!==void 0&&x.jsx(`span`,{className:`manora-pagination-text`,children:j.range(M(n===0?0:(A-1)*r+1),M(Math.min(n,A*r)),M(n))}),m&&x.jsxs(`span`,{className:`manora-pagination-size`,children:[x.jsx(`label`,{htmlFor:T,className:`manora-pagination-text`,children:j.pageSize}),x.jsx(`select`,{id:T,className:`manora-pagination-select`,value:r,onChange:e=>h?.(Number(e.currentTarget.value)),children:[...new Set([...m,r])].sort((e,t)=>e-t).map(e=>x.jsx(`option`,{value:e,children:M(e)},e))})]}),x.jsxs(`ul`,{role:`list`,className:`manora-pagination-list`,children:[x.jsx(`li`,{children:N(A-1,j.previous,x.jsx(E,{name:`chevron`}),`previous`)}),d?x.jsx(`li`,{className:`manora-pagination-text`,"aria-hidden":`true`,children:ee}):Cr(A,k,f).map((e,t)=>e===null?x.jsx(`li`,{className:`manora-pagination-gap`,"aria-hidden":`true`,children:`…`},`gap-${t}`):x.jsx(`li`,{children:N(e,j.page(M(e)),M(e))},e)),x.jsx(`li`,{children:N(A+1,j.next,x.jsx(E,{name:`chevron`}),`next`)})]}),x.jsx(`span`,{role:`status`,className:`manora-visually-hidden`,children:ee})]})}),Tr={numeric:/[0-9]/,alphanumeric:/[a-z0-9]/i},Er=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`outline`,radius:a,id:o,length:s=4,value:c,defaultValue:l=``,onChange:u,onComplete:d,type:f=`numeric`,mask:p=!1,otp:m=!1,placeholder:h,name:g,disabled:_,readOnly:v,required:y,autoFocus:S,getBoxLabel:C=(e,t)=>`${e} of ${t}`,"aria-describedby":w,"aria-invalid":T,...E},D){let O=_e({id:o,description:t,error:n,"aria-describedby":w,"aria-invalid":T}),k=xe(D,b.useRef(null)),A=b.useRef([]),j=e=>Array.from(e).filter(e=>Tr[f].test(e)),[M,ee]=b.useState(()=>j(c??l)),N=c===void 0||c===M.join(``)?M:j(c),P=Array.from({length:s},(e,t)=>N[t]??``),te=e=>A.current[Math.max(0,Math.min(e,s-1))]?.focus(),F=e=>{let t=e.join(``);ee(e),t!==P.join(``)&&(u?.(t),e.every(Boolean)&&d?.(t))},ne=(e,t)=>{let n=t.slice(0,s-e);n.length!==0&&(F(P.map((t,r)=>n[r-e]??t)),te(e+n.length))},re=(e,t)=>{if(t===``){F(P.map((t,n)=>n===e?``:t));return}let n=j(t),r=P[e];r&&n.length===2&&n.splice(n.indexOf(r),1),ne(n.length>=s?0:e,n)},ie=(e,t)=>{if(!(t.ctrlKey||t.metaKey||t.altKey)){if(t.key===`ArrowLeft`)te(e-1);else if(t.key===`ArrowRight`)te(e+1);else if(t.key===`Backspace`&&!P[e]&&e>0&&!v)F(P.map((t,n)=>n===e-1?``:t)),te(e-1);else if(t.key===P[e])te(e+1);else return;t.preventDefault()}};return x.jsxs(ve,{...E,field:O,label:e,description:t,error:n,size:r,variant:i,radius:a,required:y,component:`manora-pin-input`,group:!0,role:`group`,"aria-labelledby":O.labelId,"aria-describedby":O.describedBy,children:[x.jsx(`div`,{className:`manora-pin-input-boxes`,dir:`ltr`,children:P.map((e,t)=>x.jsx(`input`,{ref:e=>{A.current[t]=e,t===0&&k(e)},type:p?`password`:`text`,inputMode:f===`numeric`?`numeric`:`text`,autoComplete:m?`one-time-code`:`off`,autoCapitalize:`none`,className:`manora-field-control`,"aria-label":C(t+1,s),"aria-invalid":O.invalid,value:e,autoFocus:S&&t===0,placeholder:h,disabled:_,readOnly:v,required:y,onFocus:e=>e.currentTarget.select(),onChange:e=>re(t,e.currentTarget.value),onKeyDown:e=>ie(t,e),onPaste:e=>{e.preventDefault(),v||ne(t,j(e.clipboardData.getData(`text`)))}},t))}),g&&x.jsx(`input`,{type:`hidden`,name:g,value:P.join(``),disabled:_})]})}),ei=b.forwardRef(function({trigger:e,title:t,children:n,variant:r=`elevated`,color:i=`neutral`,radius:a,placement:o=`bottom`,open:s,onOpenChange:c,initialFocus:l,closeLabel:u=`Close`,className:d,style:f,...p},m){let h=b.useId(),g=e.props.id??`${h}-trigger`,_=b.useRef(null),[v,y]=at(s,c),C=e=>{e&&it(_)?.focus(),y(!1)};return x.jsxs(x.Fragment,{children:[x.jsx(rt,{ref:_,onClick:e=>!e.defaultPrevented&&y(!v),onKeyDown:e=>v&&ct(e,C),children:b.cloneElement(e,{id:g,"aria-haspopup":`dialog`,"aria-expanded":v,"aria-controls":v?`${h}-popup`:void 0})}),v&&x.jsxs(st,{"aria-labelledby":p[`aria-label`]?void 0:t?`${h}-title`:g,...p,ref:m,id:`${h}-popup`,role:`dialog`,anchor:_,placement:o,close:C,focusFirst:e=>(l?.current??e).focus({preventScroll:!0}),...S(a,f),"data-variant":r,"data-color":i,className:w(`manora-popover`,d),children:[t&&x.jsxs(`div`,{className:`manora-popover-header`,children:[x.jsx(`div`,{id:`${h}-title`,className:`manora-popover-title`,children:t}),x.jsx(D,{label:u,onClick:()=>C(!0)})]}),typeof n==`function`?n(()=>C(!0)):n]})]})}),ti=b.forwardRef(function({label:e,value:t,max:n=100,variant:r=`solid`,color:i=`primary`,size:a=`md`,showValue:o=!1,formatValue:s=(e,t)=>`${Math.round(e/t*100)}%`,className:c,...l},u){let d=b.useId(),f=t===void 0?void 0:Math.min(n,Math.max(0,t)),p=f===void 0?void 0:s(f,n);return x.jsxs(`div`,{...l,ref:u,className:w(`manora-progress`,c),"data-variant":r,"data-color":i,"data-size":a,children:[x.jsxs(`div`,{className:`manora-progress-labels`,children:[x.jsx(`span`,{id:d,children:e}),o&&p!==void 0&&x.jsx(`span`,{className:`manora-progress-value`,"aria-hidden":`true`,children:p})]}),x.jsx(`div`,{role:`progressbar`,className:`manora-progress-track`,"aria-labelledby":d,"aria-valuemin":0,"aria-valuemax":n,"aria-valuenow":f,"aria-valuetext":p,children:x.jsx(`div`,{className:`manora-progress-bar`,"data-indeterminate":f===void 0||void 0,style:f===void 0?void 0:{width:`${f/n*100}%`}})})]})}),ni=b.createContext(null),ri=b.forwardRef(function({label:e,description:t,size:n,variant:r,color:i,boxed:a,className:o,style:s,id:c,onChange:l,value:u,"aria-describedby":d,...f},p){let m=b.useContext(ni),h=_e({id:c,description:t,"aria-describedby":d}),g=m&&{name:m.name,required:m.required,disabled:f.disabled??m.disabled,...m.value===void 0?{defaultChecked:m.defaultValue===u}:{checked:m.value===u}};return x.jsx(be,{field:h,label:e,description:t,className:o,style:s,...ye({variant:r,color:i,boxed:a},m?.look),size:n??m?.size,component:`manora-radio`,children:x.jsx(`input`,{...f,...g,ref:p,id:h.id,type:`radio`,value:u,className:`manora-radio-input`,"aria-describedby":h.describedBy,onChange:e=>{l?.(e),m?.onItemChange(e)}})})}),ii=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i,color:a,boxed:o,id:s,name:c,value:l,defaultValue:u,onChange:d,disabled:f,required:p,orientation:m=`vertical`,children:h,"aria-describedby":g,"aria-invalid":_,...v},y){let S=b.useId(),C=_e({id:s,description:t,error:n,"aria-describedby":g,"aria-invalid":_});return x.jsx(ve,{...v,ref:y,field:C,label:e,description:t,error:n,size:r,required:p,component:`manora-radio-group`,group:!0,role:`radiogroup`,"aria-labelledby":C.labelId,"aria-describedby":C.describedBy,"aria-invalid":C.invalid,"aria-required":p,children:x.jsx(`div`,{className:`manora-choice-items`,"data-orientation":m,children:x.jsx(ni.Provider,{value:{name:c??S,size:r,look:{variant:i,color:a,boxed:o},disabled:f,required:p,value:l,defaultValue:u,onItemChange:e=>d?.(e.target.value)},children:h})})})}),ai=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`outline`,radius:a,className:o,style:s,id:c,placeholder:l,children:u,"aria-describedby":d,"aria-invalid":f,...p},m){let h=_e({id:c,description:t,error:n,"aria-describedby":d,"aria-invalid":f});return x.jsx(ve,{field:h,label:e,description:t,error:n,size:r,variant:i,radius:a,className:o,style:s,component:`manora-select`,required:p.required,children:x.jsx(`div`,{className:`manora-select-box`,children:x.jsxs(`select`,{...p,ref:m,id:h.id,className:`manora-field-control`,"aria-invalid":h.invalid,"aria-describedby":h.describedBy,children:[l!==void 0&&x.jsx(`option`,{value:``,children:l}),u]})})})});function oi({label:e,children:t,variant:n=`solid`,color:r=`neutral`,placement:i=`top`,openDelay:a=300,...o}){let s=b.useId(),c=b.useRef(null),l=b.useRef(void 0),[u,d]=b.useState(!1),f=(e,t=0)=>{clearTimeout(l.current),t?l.current=setTimeout(()=>d(e),t):d(e)};b.useEffect(()=>()=>clearTimeout(l.current),[]),b.useEffect(()=>{if(!u)return;let e=e=>e.key===`Escape`&&d(!1);return document.addEventListener(`keydown`,e,!0),()=>document.removeEventListener(`keydown`,e,!0)},[u]);let p=[t.props[`aria-describedby`],u&&e?s:void 0].filter(Boolean).join(` `);return x.jsxs(rt,{ref:c,onPointerEnter:e=>e.pointerType!==`touch`&&f(!0,a),onPointerLeave:()=>f(!1,150),onPointerDown:()=>f(!1),onFocus:e=>e.target.matches(`:focus-visible`)&&f(!0),onBlur:()=>f(!1),children:[b.cloneElement(t,{...o,"aria-describedby":p||void 0}),u&&e&&x.jsx(si,{id:s,anchor:c,variant:n,color:r,placement:i,children:e})]})}function si({id:e,anchor:t,variant:n,color:r,placement:i,children:a}){let o=b.useRef(null);return ot(t,o,i,6),x.jsx(`span`,{ref:o,id:e,role:`tooltip`,popover:`manual`,className:`manora-tooltip`,"data-variant":n,"data-color":r,children:a})}var ci=b.createContext(!1),li=(e,t)=>typeof e==`function`?e(t):e,ui=b.forwardRef(function({label:e=`Main menu`,variant:t=`line`,size:n=`md`,header:r,footer:i,collapsible:a=!1,collapsed:o,defaultCollapsed:s=!1,onCollapsedChange:c,collapseLabel:l=`Collapse menu`,expandLabel:u=`Expand menu`,drawer:d=!1,open:f=!1,onClose:p,closeLabel:m,className:h,onClick:g,children:_,...v},y){let[S,C]=b.useState(s),T=!d&&(o??S),D=()=>{C(!T),c?.(!T)},O=T?u:l,k=x.jsx(ci.Provider,{value:T,children:x.jsxs(`nav`,{...v,ref:y,"aria-label":e,className:w(`manora-sidebar`,h),"data-variant":t,"data-size":n,"data-collapsed":T||void 0,"data-drawer":d||void 0,onClick:e=>{g?.(e),d&&e.target.closest(`a`)&&p?.()},children:[r&&!d&&x.jsx(`div`,{className:`manora-sidebar-header`,children:li(r,T)}),x.jsx(`ul`,{role:`list`,className:`manora-sidebar-list manora-sidebar-content`,children:_}),i&&x.jsx(`div`,{className:`manora-sidebar-footer`,children:li(i,T)}),a&&!d&&x.jsx(`div`,{className:`manora-sidebar-toggle`,children:x.jsx(oi,{label:T&&O,placement:`end`,children:x.jsxs(`button`,{type:`button`,className:`manora-sidebar-link`,onClick:D,children:[x.jsx(`span`,{className:`manora-sidebar-icon`,children:x.jsx(E,{name:`chevron`})}),x.jsx(`span`,{className:T?`manora-visually-hidden`:`manora-sidebar-text`,children:O})]})})})]})});return d?x.jsx(er,{open:f,onClose:()=>p?.(),placement:`start`,title:r?li(r,!1):e,className:`manora-sidebar-drawer`,...m&&{closeLabel:m},...r&&{"aria-label":e,"aria-labelledby":void 0},children:k}):k}),di=b.forwardRef(function({label:e,collapsible:t=!1,defaultOpen:n=!0,className:r,children:i,...a},o){let s=b.useId(),c=b.useContext(ci),[l,u]=b.useState(n),d=!t||c||l;return x.jsxs(`li`,{...a,ref:o,className:w(`manora-sidebar-group`,r),children:[t&&!c?x.jsxs(`button`,{type:`button`,className:`manora-sidebar-label`,"aria-expanded":l,"aria-controls":`${s}-list`,onClick:()=>u(!l),children:[x.jsx(`span`,{id:`${s}-label`,children:e}),x.jsx(E,{name:`chevron`})]}):x.jsx(`span`,{id:`${s}-label`,className:c?`manora-visually-hidden`:`manora-sidebar-label`,children:e}),x.jsx(`ul`,{id:`${s}-list`,role:`list`,className:`manora-sidebar-list`,"aria-labelledby":`${s}-label`,hidden:!d,children:i})]})}),fi=b.forwardRef(function({href:e,icon:t,current:n=!1,count:r,link:i,className:a,children:o,...s},c){let l=b.useContext(ci),u=l&&!t&&typeof o==`string`?o.trim().charAt(0):void 0,d=i??(e===void 0?x.jsx(`button`,{type:`button`}):x.jsx(`a`,{href:e}));return x.jsx(`li`,{className:`manora-sidebar-item`,children:x.jsx(oi,{label:l&&o,placement:`end`,children:b.cloneElement(d,{...s,ref:c,className:w(`manora-sidebar-link`,d.props.className,a),"aria-current":n?`page`:void 0},(t||u)&&x.jsx(`span`,{className:`manora-sidebar-icon`,"aria-hidden":`true`,children:t??u}),x.jsx(`span`,{className:l?`manora-visually-hidden`:`manora-sidebar-text`,children:o}),r!==void 0&&x.jsxs(x.Fragment,{children:[` `,x.jsx(`span`,{className:`manora-sidebar-count`,children:l?x.jsx(`span`,{className:`manora-visually-hidden`,children:r}):r})]}))})})}),pi=b.forwardRef(function({variant:e=`pulse`,loading:t=!0,lines:n,circle:r,className:i,children:a,...o},s){return t?n===void 0?x.jsx(`div`,{...o,ref:s,"aria-hidden":`true`,className:w(`manora-skeleton`,i),"data-variant":e,"data-circle":r||void 0,children:a}):x.jsx(`div`,{...o,ref:s,"aria-hidden":`true`,className:w(`manora-skeleton-lines`,i),children:Array.from({length:n},(t,n)=>x.jsx(`div`,{className:`manora-skeleton`,"data-variant":e},n))}):x.jsx(x.Fragment,{children:a})}),mi=`manora-skip-nav`,hi=b.forwardRef(function({contentId:e=mi,className:t,children:n=`Skip to content`,...r},i){return x.jsx(`a`,{...r,ref:i,href:`#${e}`,className:w(`manora-skip-nav`,t),children:n})}),gi=b.forwardRef(function({id:e=mi,className:t,...n},r){return x.jsx(`div`,{...n,ref:r,id:e,tabIndex:-1,className:w(`manora-skip-nav-content`,t)})}),_i=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`solid`,color:a=`primary`,className:o,style:s,id:c,value:l,defaultValue:u,min:d=0,max:f=100,showValue:p=!1,formatValue:m,onChange:h,"aria-describedby":g,"aria-invalid":_,...v},y){let S=_e({id:c,description:t,error:n,"aria-describedby":g,"aria-invalid":_}),C=Number(v.step)||1,[w,T]=b.useState(u??d+Math.round((f-d)/2/C)*C),E=Math.min(f,Math.max(d,l??w)),D=m?.(E),O=f>d?(E-d)/(f-d):0;return x.jsx(ve,{field:S,label:e,description:t,error:n,size:r,className:o,style:s,"data-variant":i,"data-color":a,component:`manora-slider`,labelEnd:p&&x.jsx(`span`,{className:`manora-slider-value`,"aria-hidden":`true`,children:D??E}),children:x.jsx(`input`,{...v,ref:y,id:S.id,type:`range`,min:d,max:f,value:E,className:`manora-slider-input`,style:{"--manora-slider-fill":O},"aria-valuetext":D,"aria-invalid":S.invalid,"aria-describedby":S.describedBy,onChange:e=>{T(e.currentTarget.valueAsNumber),h?.(e)}})})}),vi=b.forwardRef(function({label:e,value:t,variant:n=`plain`,color:r=`primary`,unit:i,change:a,trend:o,changeColor:s=`neutral`,description:c,size:l=`md`,className:u,...d},f){return x.jsxs(`dl`,{...d,ref:f,className:w(`manora-stat`,u),"data-variant":n,"data-color":r,"data-size":l,children:[x.jsx(`dt`,{className:`manora-stat-label`,children:e}),x.jsxs(`dd`,{className:`manora-stat-value`,children:[t,i&&x.jsxs(`span`,{className:`manora-stat-unit`,children:[` `,i]})]}),a&&x.jsxs(`dd`,{className:`manora-stat-change`,"data-color":s,children:[o&&x.jsx(E,{name:o}),a]}),c&&x.jsx(`dd`,{className:`manora-stat-description`,children:c})]})}),yi=b.createContext(null),bi=b.forwardRef(function({completed:e,variant:t=`solid`,color:n=`primary`,orientation:r=`horizontal`,size:i=`md`,completedLabel:a=`Completed`,className:o,children:s,...c},l){return x.jsx(`ol`,{role:`list`,...c,ref:l,className:w(`manora-stepper`,o),"data-variant":t,"data-color":n,"data-orientation":r,"data-size":i,children:b.Children.toArray(s).map((t,n)=>x.jsx(yi.Provider,{value:{index:n,completed:e,completedLabel:a},children:t},n))})}),xi=b.forwardRef(function({title:e,description:t,icon:n,className:r,...i},a){let o=b.useContext(yi);if(!o)throw Error(`Step must be inside Stepper.`);let{index:s,completed:c,completedLabel:l}=o,u=s<c?`done`:s===c?`current`:`next`;return x.jsxs(`li`,{...i,ref:a,className:w(`manora-step`,r),"aria-current":u===`current`?`step`:void 0,"data-status":u,children:[x.jsx(`span`,{className:`manora-step-circle`,"aria-hidden":`true`,children:u===`done`?x.jsx(E,{name:`check`}):n??s+1}),x.jsxs(`div`,{className:`manora-step-text`,children:[x.jsxs(`div`,{className:`manora-step-title`,children:[e,u===`done`&&x.jsxs(`span`,{className:`manora-visually-hidden`,children:[` `,l]})]}),t&&x.jsx(`div`,{className:`manora-step-description`,children:t})]})]})}),Si=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i,color:a,boxed:o,className:s,style:c,id:l,"aria-describedby":u,"aria-invalid":d,...f},p){let m=_e({id:l,description:t,error:n,"aria-describedby":u,"aria-invalid":d});return x.jsx(be,{field:m,label:e,description:t,error:n,size:r,variant:i,color:a,boxed:o,className:s,style:c,component:`manora-switch`,required:f.required,children:x.jsx(`input`,{...f,ref:p,id:m.id,type:`checkbox`,role:`switch`,className:`manora-switch-input`,"aria-invalid":m.invalid,"aria-describedby":m.describedBy})})}),Ci=b.forwardRef(function({caption:e,hideCaption:t=!1,variant:n=`simple`,size:r=`md`,className:i,children:a,...o},s){let c=b.useId(),l=b.useRef(null),[u,d]=b.useState(!1);return b.useEffect(()=>{let e=l.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>d(e.scrollWidth>e.clientWidth));return t.observe(e),e.firstElementChild&&t.observe(e.firstElementChild),()=>t.disconnect()},[]),x.jsx(`div`,{ref:l,className:`manora-table-area`,...u&&{role:`region`,tabIndex:0,"aria-labelledby":c},children:x.jsxs(`table`,{...o,ref:s,className:w(`manora-table`,i),"data-variant":n,"data-size":r,children:[x.jsx(`caption`,{id:c,className:t?`manora-visually-hidden`:void 0,children:e}),a]})})}),wi=b.createContext(null);function Ti(e){let t=b.useContext(wi);if(!t)throw Error(`${e} must be inside Tabs.`);return t}var Ei=(e,t,n)=>`${e.id}-${t}-${encodeURIComponent(n)}`,ea=b.forwardRef(function({value:e,defaultValue:t,onChange:n,variant:r=`line`,size:i=`md`,orientation:a=`horizontal`,fitted:o=!1,activation:s=`automatic`,lazy:c=!1,className:l,children:u,...d},f){let p=b.useId(),[m,h]=b.useState(t),g=e??m??``,_=e=>{e!==g&&(h(e),n?.(e))};return x.jsx(`div`,{...d,ref:f,className:w(`manora-tabs`,l),"data-variant":r,"data-size":i,"data-orientation":a,"data-fitted":o||void 0,children:x.jsx(wi.Provider,{value:{id:p,selected:g,select:_,vertical:a===`vertical`,manual:s===`manual`,lazy:c},children:u})})}),ta=b.forwardRef(function({label:e,className:t,onKeyDown:n,...r},i){let a=Ti(`TabList`),o=e=>{if(n?.(e),e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;let t=e.currentTarget,r=[...t.querySelectorAll(`[role="tab"]:not(:disabled)`)],i=r.indexOf(e.target);if(i<0)return;let o=!a.vertical&&getComputedStyle(t).direction===`rtl`,s=a.vertical?`ArrowDown`:o?`ArrowLeft`:`ArrowRight`,c=a.vertical?`ArrowUp`:o?`ArrowRight`:`ArrowLeft`,l;if(e.key===s)l=(i+1)%r.length;else if(e.key===c)l=(i-1+r.length)%r.length;else if(e.key===`Home`)l=0;else if(e.key===`End`)l=r.length-1;else return;e.preventDefault(),r[l]?.focus(),a.manual||r[l]?.click()};return x.jsx(`div`,{...r,ref:i,role:`tablist`,"aria-label":e,"aria-orientation":a.vertical?`vertical`:void 0,className:w(`manora-tab-list`,t),onKeyDown:o})}),na=b.forwardRef(function({value:e,icon:t,count:n,className:r,onClick:i,children:a,...o},s){let c=Ti(`Tab`),l=c.selected===e;return x.jsxs(`button`,{...o,ref:s,type:`button`,role:`tab`,id:Ei(c,`tab`,e),className:w(`manora-tab`,r),"aria-selected":l,"aria-controls":Ei(c,`panel`,e),tabIndex:l?0:-1,onClick:t=>{i?.(t),t.defaultPrevented||c.select(e)},children:[t&&x.jsx(`span`,{className:`manora-tab-icon`,"aria-hidden":`true`,children:t}),a,n!=null&&x.jsxs(x.Fragment,{children:[` `,x.jsx(`span`,{className:`manora-tab-count`,children:n})]})]})}),ra=b.forwardRef(function({value:e,className:t,children:n,...r},i){let a=Ti(`TabPanel`),o=a.selected===e;return x.jsx(`div`,{tabIndex:0,...r,ref:i,role:`tabpanel`,id:Ei(a,`panel`,e),"aria-labelledby":Ei(a,`tab`,e),className:w(`manora-tab-panel`,t),hidden:!o,children:(o||!a.lazy)&&n})}),ia=b.forwardRef(function({variant:e=`subtle`,color:t=`neutral`,size:n=`md`,radius:r,onRemove:i,removeLabel:a=`Remove`,className:o,style:s,children:c,...l},u){let d=b.useId();return x.jsxs(`span`,{...l,...S(r,s),ref:u,className:w(`manora-tag`,o),"data-variant":e,"data-color":t,"data-size":n,children:[x.jsx(`span`,{id:`${d}-text`,className:`manora-tag-text`,children:c}),i&&x.jsx(`button`,{type:`button`,id:`${d}-remove`,className:`manora-tag-remove`,"aria-label":a,"aria-labelledby":`${d}-remove ${d}-text`,onClick:i,children:x.jsx(E,{name:`close`})})]})}),H=b.forwardRef(function({as:e=`p`,size:t,weight:n,color:r,align:i,maxLines:a,className:o,style:s,...c},l){return x.jsx(e,{...c,ref:l,className:w(`manora-text`,o),style:a?{"--manora-text-lines":a,...s}:s,"data-size":t,"data-weight":n,"data-color":r,"data-align":i,"data-max-lines":a||void 0})}),aa=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`outline`,radius:a,className:o,style:s,id:c,type:l=`text`,"aria-describedby":u,"aria-invalid":d,...f},p){let m=_e({id:c,description:t,error:n,"aria-describedby":u,"aria-invalid":d});return x.jsx(ve,{field:m,label:e,description:t,error:n,size:r,variant:i,radius:a,className:o,style:s,component:`manora-text-field`,required:f.required,children:x.jsx(`input`,{...f,placeholder:ge(i,f.placeholder),ref:p,id:m.id,type:l,className:`manora-field-control`,"aria-invalid":m.invalid,"aria-describedby":m.describedBy})})}),oa=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`outline`,radius:a,className:o,style:s,id:c,rows:l=3,"aria-describedby":u,"aria-invalid":d,...f},p){let m=_e({id:c,description:t,error:n,"aria-describedby":u,"aria-invalid":d});return x.jsx(ve,{field:m,label:e,description:t,error:n,size:r,variant:i,radius:a,className:o,style:s,component:`manora-textarea`,required:f.required,children:x.jsx(`textarea`,{...f,placeholder:ge(i,f.placeholder),ref:p,id:m.id,rows:l,className:`manora-field-control`,"aria-invalid":m.invalid,"aria-describedby":m.describedBy})})}),sa={openTimes:`Open list of times`,hours:`Hours`,minutes:`Minutes`,now:`Now`,clear:`Clear`,invalid:e=>`Enter a time like ${e}.`,unavailable:`This time is not available.`},ca={openTimes:`Uhrzeiten öffnen`,hours:`Stunden`,minutes:`Minuten`,now:`Jetzt`,clear:`Löschen`,invalid:e=>`Uhrzeit im Format ${e} eingeben.`,unavailable:`Diese Uhrzeit ist nicht verfügbar.`},la=(e,t)=>({.../^de\b/i.test(e)?ca:sa,...t}),ua=e=>String(e).padStart(2,`0`),da=(e,t)=>e>=0&&e<24&&t>=0&&t<60?`${ua(e)}:${ua(t)}`:``;function fa(){let e=new Date;return da(e.getHours(),e.getMinutes())}function pa(e,t){return new Intl.DateTimeFormat(e,{hour:`numeric`,numberingSystem:`latn`,timeZone:`UTC`,...t})}var ma=e=>Date.parse(`1970-01-01T${e}:00Z`),ha=e=>e.replace(/\s+/g,` `),ga=e=>pa(e,{}).resolvedOptions().hour12===!0,_a=e=>pa(e,{hour:ga(e)?`numeric`:`2-digit`,minute:`2-digit`});function va(e,t){let n=ma(e);return Number.isNaN(n)?``:ha(_a(t).format(n))}function ya(e,t){let n=ha(e).trim().toLowerCase(),r=``,i=/([ap])\.? ?m?\.?$/.exec(n);if(i)r=i[1]??``,n=n.slice(0,i.index);else if(ga(t))for(let[e,i]of[[`a`,`09:00`],[`p`,`21:00`]]){let a=_a(t).formatToParts(ma(i)).find(e=>e.type===`dayPeriod`)?.value;if(a&&n.includes(ha(a).toLowerCase())){r=e,n=n.replace(ha(a).toLowerCase(),``);break}}n=n.trim();let a=/^(\d{1,2})(?: ?[:.h ] ?(\d{2}))?(?: ?(?:uhr|h))?$/.exec(n)??/^(\d{1,2})(\d{2})$/.exec(n);if(!a)return``;let o=Number(a[1]);if(r){if(o<1||o>12)return``;o=o%12+(r===`p`?12:0)}return da(o,Number(a[2]??0))}var ba=(e,t)=>e?.querySelector(`[data-value="${t}"]`)?.focus();function xa({label:e,options:t,selected:n,start:r,onPick:i}){let[a,o]=b.useState(),[s,c]=b.useState(n);s!==n&&(c(n),o(void 0));let l=[a,n,r].find(e=>t.some(t=>t.value===e))??(t.find(e=>!e.disabled)??t[0])?.value,u=(e,n)=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let r=e.currentTarget.parentElement,a=t.length-1,o=n;switch(e.key){case`ArrowDown`:o=n===a?0:n+1;break;case`ArrowUp`:o=n===0?a:n-1;break;case`Home`:o=0;break;case`End`:o=a;break;case`ArrowLeft`:case`ArrowRight`:e.preventDefault(),(e.key===`ArrowRight`==(getComputedStyle(e.currentTarget).direction!==`rtl`)?r?.nextElementSibling:r?.previousElementSibling)?.querySelector(`[tabindex="0"]`)?.focus();return;case`Enter`:case` `:{e.preventDefault();let r=t[n];!e.repeat&&r&&!r.disabled&&i(r.value);return}default:return}e.preventDefault();let s=t[o];s&&ba(r,s.value)};return x.jsx(`div`,{role:`listbox`,"aria-label":e,className:`manora-time-list`,children:t.map(({value:e,name:t,disabled:r},a)=>x.jsx(`div`,{role:`option`,className:`manora-time-option`,"data-value":e,tabIndex:e===l?0:-1,"aria-selected":e===n,"aria-disabled":r||void 0,onFocus:()=>o(e),onClick:()=>!r&&i(e),onKeyDown:e=>u(e,a),children:t},e))})}function Sa({time:e,min:t,max:n,step:r,locale:i,labels:a,isAllowed:o,onPick:s,footer:c}){let l=b.useRef(null),[u,d]=e?e.split(`:`).map(Number):[],f=Math.max(1,Math.floor(r)||1),p=Array.from({length:Math.ceil(60/f)},(e,t)=>t*f);d!==void 0&&!p.includes(d)&&p.push(d),p.sort((e,t)=>e-t);let m=e=>[d??0,...p].find(t=>o(da(e,t))),h=function(e){let t=ga(e),n=pa(e,{});return Array.from({length:24},(e,r)=>t?ha(n.format(ma(da(r,0)))):ua(r))}(i).map((e,t)=>({value:t,name:e,disabled:m(t)===void 0})).filter(({value:e})=>e===u||e>=Number(t.slice(0,2))&&e<=Number(n.slice(0,2)));return x.jsxs(`div`,{className:`manora-time`,children:[x.jsxs(`div`,{ref:l,className:`manora-time-columns`,children:[x.jsx(xa,{label:a.hours,options:h,selected:u,start:Number(fa().slice(0,2)),onPick:e=>{let t=m(e);t!==void 0&&(s(da(e,t),!1),ba(l.current?.lastElementChild,t))}}),x.jsx(xa,{label:a.minutes,options:p.map(e=>({value:e,name:String(e).padStart(2,`0`),disabled:u===void 0||!o(da(u,e))})),selected:d,onPick:e=>u!==void 0&&s(da(u,e),!0)})]}),x.jsx(`div`,{className:`manora-calendar-footer`,children:c})]})}var Ca=b.forwardRef(function({label:e,description:t,error:n,size:r,variant:i=`outline`,radius:a,className:o,style:s,id:c,name:l,value:u,defaultValue:d=``,onChange:f,min:p=`00:00`,max:m=`23:59`,step:h=15,isTimeDisabled:g,locale:_=`en-GB`,labels:v,placement:y,onBlur:S,onKeyDown:C,"aria-describedby":w,"aria-invalid":T,...E},D){let[O,k]=b.useState(d),A=(u??O).slice(0,5),j=e=>{e!==A&&(k(e),f?.(e))},M=la(_,v),ee=e=>e>=p&&e<=m&&!g?.(e),N=yn({format:e=>va(e,_),parse:e=>ya(e,_),placeholder:function(e){let t=t=>_a(e).formatToParts(ma(t)),n=t(`21:00`);return ha(t(`09:00`).map(({type:e,value:t},r)=>e===`hour`?`hh`:e===`minute`?`mm`:e===`dayPeriod`?`${t}/${n[r]?.value}`:t).join(``))}(_),check:e=>ee(e)?``:M.unavailable,invalid:()=>M.invalid(va(`14:30`,_))},A,j),P=xe(D,N.input),te=n||N.problem,F=_e({id:c,description:t,error:te,"aria-describedby":w,"aria-invalid":T});return x.jsxs(ve,{field:F,label:e,description:t,error:te,size:r,variant:i,radius:a,className:o,style:s,component:`manora-time-picker`,required:E.required,children:[x.jsx(xn,{id:F.id,labelId:F.labelId,label:M.openTimes,icon:`clock`,disabled:E.disabled||E.readOnly,placement:y,focusFirst:e=>{for(let t of e.querySelectorAll(`.manora-time-option[tabindex="0"]`)){let e=t.parentElement;e&&(e.scrollTop=t.offsetTop-(e.clientHeight-t.offsetHeight)/2)}e.querySelector(`.manora-time-option[tabindex="0"]`)?.focus({preventScroll:!0})},calendar:e=>{let t=(t,n)=>{N.reset(),j(t),n&&e()};return x.jsx(Sa,{time:A,min:p,max:m,step:h,locale:_,labels:M,isAllowed:ee,onPick:t,footer:x.jsxs(x.Fragment,{children:[x.jsx(ue,{variant:`ghost`,size:`sm`,disabled:!ee(fa()),onClick:()=>{let e=fa();ee(e)&&t(e,!0)},children:M.now}),A&&!E.required&&x.jsx(ue,{variant:`ghost`,color:`neutral`,size:`sm`,onClick:()=>t(``,!0),children:M.clear})]})})},children:x.jsx(`input`,{...N.props,...E,ref:P,id:F.id,className:`manora-field-control`,"aria-invalid":F.invalid,"aria-describedby":F.describedBy,onBlur:e=>{S?.(e),N.props.onBlur()},onKeyDown:e=>{C?.(e),e.defaultPrevented||N.props.onKeyDown(e)}})}),l&&x.jsx(`input`,{type:`hidden`,name:l,value:A,disabled:E.disabled,form:E.form})]})}),wa=_();function Ta(e){let[t,n,r]=[1,3,5].map(t=>{let n=parseInt(e.slice(t,t+2),16)/255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*r}function Ea(e,t){let[n,r]=[Ta(e),Ta(t)].sort((e,t)=>t-e);return(n+.05)/(r+.05)}function eo(e,t,n){return`#${[1,3,5].map(r=>{let i=parseInt(e.slice(r,r+2),16),a=parseInt(t.slice(r,r+2),16);return Math.round(i+(a-i)*n).toString(16).padStart(2,`0`)}).join(``)}`}function to(e){let[t,n,r]=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),i=Math.max(t,n,r),a=Math.min(t,n,r),o=i-a;if(!o)return e;let s=(i+a)/2,c=Math.min(1,o/(1-Math.abs(2*s-1))*1.5)*Math.min(s,1-s),l=(60*(i===t?(n-r)/o:i===n?(r-t)/o+2:(t-n)/o+4)+360)%360,u=l<70||l>330?-30:l<190?75:45,d=e=>{let t=(e+(l+u+360)/30)%12,n=s-c*Math.max(-1,Math.min(t-3,9-t,1));return Math.round(n*255).toString(16).padStart(2,`0`)};return`#${d(0)}${d(8)}${d(4)}`}function no(e,t){return Math.max(...[1,3,5].map(n=>Math.abs(parseInt(e.slice(n,n+2),16)-parseInt(t.slice(n,n+2),16))))}var ro=`#ffffff`,io=`#000000`;function ao(e,t){let n=Array.from({length:20},(e,t)=>(t+1)/20),r=r=>n.every(n=>Ea(t,eo(e,r,n))>=4.5),i=to(e),a=Ea(t,ro)>Ea(t,io)?ro:io,o=t=>no(t,e)<40,s=o(i),c=eo(i,t,.3);if(s&&r(c))return c;let l=eo(i,a,s?.45:.1);for(let e=3;e<=20&&(!r(l)||o(l));e++)l=eo(i,a,e/20);return l}function oo(e,t,n,r){let i=Ea(ro,e)>=4.5?ro:io,a=eo(t.surface,e,n),o=e;for(let n=1;[t.background,t.surface,a].some(e=>Ea(o,e)<4.5);n++)o=eo(e,r,n/20);return{primary:e,primaryHover:eo(e,i===ro?io:ro,.16),onPrimary:i,primaryText:o,primarySurface:a,primaryGradient:ao(e,i),focusRing:o}}function so(e){let t=eo(e,io,.6),n=e;for(let r=1;Ea(n,t)<4.5;r++)n=eo(e,ro,r/20);return{light:{primaryStrong:t,onPrimaryStrong:ro,primaryAccent:n,onPrimaryAccent:t},dark:{primaryStrong:n,onPrimaryStrong:t,primaryAccent:t,onPrimaryAccent:n}}}function co(e){if(!/^#[0-9a-f]{6}$/i.test(e))throw Error(`Expected a color like #537740, got "${e}"`);let t=e.toLowerCase(),n=t;for(let e=1;Ea(n,fo.surface)<4.5;e++)n=eo(t,ro,e/20);let r=so(t);return{light:{...oo(t,uo,.08,io),...r.light},dark:{...oo(n,fo,.12,ro),...r.dark}}}function lo(e){let t=co(e),n=e=>Object.entries(e).map(([e,t])=>`--manora-color-${e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}: ${t};`).join(` `);return[`:root, [data-theme=light] { ${n(t.light)} }`,`@media (prefers-color-scheme: dark) { :root:not([data-theme]) { ${n(t.dark)} } }`,`[data-theme=dark] { ${n(t.dark)} }`].join(`
`)}var uo={background:`#f7f7f7`,surface:`#ffffff`,surfaceHover:`#edf2f7`,neutral:`#e2e8f0`,neutralHover:`#cbd5e0`,neutralGradient:`#a0aec0`,text:`#1a202c`,textMuted:`#4a5568`,border:`#7b889c`,primary:`#537740`,primaryHover:`#456336`,onPrimary:`#ffffff`,primaryGradient:`#2d7871`,primaryText:`#4c6d3b`,primarySurface:`#f3faec`,primaryStrong:`#1d2b17`,onPrimaryStrong:`#ffffff`,primaryAccent:`#c8f169`,onPrimaryAccent:`#1d2b17`,danger:`#c53030`,dangerHover:`#9b2c2c`,onDanger:`#ffffff`,dangerGradient:`#d30a6f`,dangerSurface:`#fff0f0`,success:`#2b7a3d`,onSuccess:`#ffffff`,successSurface:`#eaf7ed`,warning:`#995200`,onWarning:`#ffffff`,warningSurface:`#fff4e0`,focusRing:`#4c6d3b`},fo={background:`#171923`,surface:`#222a38`,surfaceHover:`#2d3748`,neutral:`#2d3748`,neutralHover:`#4a5568`,neutralGradient:`#5a667a`,text:`#edf2f7`,textMuted:`#a0aec0`,border:`#718096`,primary:`#9cc47f`,primaryHover:`#c4e3a8`,onPrimary:`#192414`,primaryGradient:`#7dd9ca`,primaryText:`#9cc47f`,primarySurface:`#26331e`,primaryStrong:`#c8f169`,onPrimaryStrong:`#1d2b17`,primaryAccent:`#1d2b17`,onPrimaryAccent:`#c8f169`,danger:`#fc8f8f`,dangerHover:`#feb2b2`,onDanger:`#3b0d0d`,dangerGradient:`#ff98cc`,dangerSurface:`#43212a`,success:`#7fd08f`,onSuccess:`#0f2a16`,successSurface:`#1d3a2b`,warning:`#ffb44d`,onWarning:`#2e1c00`,warningSurface:`#40301c`,focusRing:`#9cc47f`},po=e=>e.replace(/(?<=[a-z])(?=[A-Z])/g,`-`).toLowerCase(),U=(e,t,n,r=[t],i)=>({name:t,slug:po(t),category:e,description:n,parts:r,...i}),mo=[U(`Actions`,`Button`,`Starts an action, such as saving a form or opening a dialog.`),U(`Actions`,`IconButton`,`A button with only an icon. Its label is for screen readers.`),U(`Actions`,`ButtonGroup`,`Puts buttons that belong together side by side, or joins them into one shape.`),U(`Forms`,`TextField`,`One line of text, such as a name or an email address.`),U(`Forms`,`Textarea`,`Several lines of text.`),U(`Forms`,`Select`,`Choose one option from a short list.`),U(`Forms`,`Combobox`,`A select that people can search by typing. Good for long lists.`),U(`Forms`,`Checkbox`,`Turn an option on or off, or choose several from a group.`,[`Checkbox`,`CheckboxGroup`]),U(`Forms`,`RadioGroup`,`Choose exactly one option, with all of them visible.`,[`RadioGroup`,`Radio`]),U(`Forms`,`Switch`,`Turns a setting on or off right away.`),U(`Forms`,`NumberInput`,`A number, typed or changed with the plus and minus buttons.`),U(`Forms`,`PinInput`,`A short code with one box for each character.`),U(`Forms`,`Slider`,`Pick a value from a range by dragging.`),U(`Forms`,`TemperatureDial`,`A round control for the temperature of a room.`,void 0,{hidden:!0}),U(`Forms`,`Editable`,`Text that turns into an input when you click on it.`),U(`Forms`,`DatePicker`,`A date, typed or chosen from a calendar.`),U(`Forms`,`DateRangePicker`,`A start and an end date, chosen in one calendar.`),U(`Forms`,`TimePicker`,`A time of day, typed or chosen from a list.`),U(`Forms`,`FileUpload`,`Choose files, or drop them on the page.`),U(`Display`,`Card`,`A box for things that belong together.`,[`Card`,`CardHeader`,`CardBody`,`CardFooter`]),U(`Display`,`RoomCard`,`A room with its temperature, state and other readings.`,void 0,{hidden:!0}),U(`Display`,`Table`,`Rows and columns, with sorting and pages if you need them.`,[`Table`,`SortHeader`,`useTable`]),U(`Display`,`Chart`,`A frame and colors for the charts of Recharts.`,[`Chart`,`ChartTooltip`,`ChartLegend`]),U(`Display`,`Stat`,`One important number with its name.`),U(`Display`,`Badge`,`A small label that shows a state.`),U(`Display`,`Tag`,`A label for a category or a filter, which can be removed.`),U(`Display`,`Avatar`,`A picture of a person, or their initials.`,[`Avatar`,`AvatarGroup`]),U(`Display`,`List`,`Items below each other, with or without numbers.`,[`List`,`ListItem`]),U(`Display`,`Divider`,`A line between two parts.`),U(`Display`,`Code`,`A piece of code, in a sentence or as a block.`),U(`Display`,`Kbd`,`A key on the keyboard.`),U(`Layout`,`Stack`,`Puts things below or beside each other, with the same gap between them.`,[`Stack`,`HStack`,`VStack`,`Flex`,`Spacer`,`Box`]),U(`Layout`,`Wrap`,`Things in a row that move to the next line when there is no room.`),U(`Layout`,`Grid`,`Columns of the same width, which can adapt to the screen.`,[`Grid`,`GridItem`]),U(`Layout`,`Container`,`Keeps the content of a page in the middle and at a readable width.`,[`Container`,`Center`]),U(`Layout`,`AspectRatio`,`Keeps the proportions of what is inside, such as a map or a video.`),U(`Text and media`,`Heading`,`A title, at the right level of the page outline.`),U(`Text and media`,`Text`,`A paragraph or a short text in one of the sizes and colors.`),U(`Text and media`,`Link`,`Leads to another page or website.`),U(`Text and media`,`LinkOverlay`,`Makes a whole card clickable, while other buttons in it keep working.`,[`LinkOverlay`,`LinkBox`]),U(`Text and media`,`Image`,`A picture that can show something else until it is loaded.`),U(`Text and media`,`Icon`,`An SVG icon in one of three sizes.`),U(`Navigation`,`Sidebar`,`The main menu of an app, beside the page.`,[`Sidebar`,`SidebarGroup`,`SidebarItem`,`useSidebar`]),U(`Navigation`,`CommandPalette`,`A search for pages and actions that opens with ⌘K.`,[`CommandPalette`,`useCommandPalette`],{types:[`Command`]}),U(`Navigation`,`Tabs`,`Switches between parts of a page.`,[`Tabs`,`TabList`,`Tab`,`TabPanel`]),U(`Navigation`,`Accordion`,`Sections that open and close.`,[`Accordion`,`AccordionItem`]),U(`Navigation`,`Breadcrumb`,`Shows where the page is, and leads back up.`,[`Breadcrumb`,`BreadcrumbItem`]),U(`Navigation`,`Stepper`,`Shows how far somebody is in a process.`,[`Stepper`,`Step`]),U(`Navigation`,`Pagination`,`Moves between the pages of a long list.`),U(`Navigation`,`SkipNav`,`Lets keyboard users jump over the menu.`,[`SkipNavLink`,`SkipNavContent`]),U(`Feedback`,`Alert`,`A message that stays on the page.`),U(`Feedback`,`Toast`,`A short message that goes away by itself.`,[`toast`,`Toaster`],{single:!0}),U(`Feedback`,`Progress`,`Shows how much is done.`),U(`Feedback`,`Spinner`,`Shows that something is loading.`),U(`Feedback`,`Skeleton`,`Takes the place of content while it loads.`),U(`Feedback`,`EmptyState`,`Says that there is nothing here yet, and what to do about it.`),U(`Popups`,`Modal`,`A dialog on top of the page.`),U(`Popups`,`ConfirmDialog`,`Asks before something important happens.`),U(`Popups`,`Drawer`,`A dialog that comes from an edge of the screen.`),U(`Popups`,`Popover`,`A small box with more details, next to its button.`),U(`Popups`,`Menu`,`A list of actions behind a button.`,[`Menu`,`MenuItem`,`MenuGroup`,`MenuDivider`]),U(`Popups`,`Tooltip`,`A short explanation when somebody points at something.`)],ho=[{name:`Sign-in`,slug:`sign-in`,description:`A form that checks what people type, waits for the server and says what went wrong.`,hint:`Try it with any email address. The password is “banana”, and every other one is wrong.`},{name:`Settings`,slug:`settings`,description:`Tabs with a profile, notifications, and an account that can be deleted.`},{name:`Shop dashboard`,slug:`shop-dashboard`,description:`Numbers, a chart, and orders that can be searched and sorted.`,also:`Recharts for the chart`}],go=`identifier keyword string class property entity jsxliterals sign comment break space`.split(` `),[_o,vo,yo,bo,xo,So,Co,wo,To,Eo,es]=go.map((e,t)=>t),ts={TokenTypes:go,TokenMap:new Map(go.map((e,t)=>[e,t]))};function ns(e,t){let n=[],r=0,i=[],a=!1;function o(e){let t=``,i=Array(e.length);for(let n=0;n<e.length;n++){let[r,a]=e[n];t+=a,i[n]={type:go[r],value:a}}n.push({index:r++,value:t,tokens:i,annotations:[]})}for(let e=0;e<t.length;e++){let n=t[e],[r,s]=n;if(r!==Eo){if(s.includes(`
`)){let e=s.split(`
`);for(let t=0;t<e.length;t++){let n=t<e.length-1,a=e[t];i.push([r,n&&a.endsWith(`\r`)?a.slice(0,-1):a]),n&&(o(i),i.length=0)}}else i.push(n);a=!1}else{if(a)o([]);else{let e=i[i.length-1];s===`
`&&e&&e[1].endsWith(`\r`)&&(i[i.length-1]=[e[0],e[1].slice(0,-1)]),o(i),i.length=0}e===t.length-1&&o([]),a=!0}}return i.length&&o(i),{value:e,lines:n}}function rs(e){return`sh__line${e.annotations.map(e=>` sh__line--${e}`).join(``)}`}function is(e,t){return`sh__token--${e}${t?` ${t}`:``}`}function as({type:e,value:t},n,r){let i={type:e,value:t,className:is(e,n?.[e]),style:{color:`var(--sh-${e})`},properties:{}};return r?.(i),i}var os=e=>go.map(t=>`<span class="${ds(is(t,e?.[t]))}" style="color:var(--sh-${t})">`),ss=os(),cs=`<span class="sh__line">`;function ls(e){if(!e.length)return``;let t=cs;for(let n=0;n<e.length;n++){let[r,i]=e[n];if(r===Eo){t+=`</span>
`+cs;continue}let a=ss[r],o=e[n+1],s=ds(o?.[0]===Eo&&o[1]===`
`&&i.endsWith(`\r`)?i.slice(0,-1):i);s.includes(`
`)&&(s=s.replace(/\r?\n/g,`</span></span>
`+cs+a)),t+=a+s+`</span>`}return t+`</span>`}function us(e,t){let n=t?.cx,r=t?.mark,i=t?.markLine;if(!r&&!i){let t=n?os(n):ss,r=``;for(let n=0;n<e.lines.length;n++){let i=e.lines[n];n&&(r+=`
`),r+=i.annotations.length?`<span class="${ds(rs(i))}">`:cs;for(let{type:e,value:n}of i.tokens)r+=t[ts.TokenMap.get(e)]+ds(n)+`</span>`;r+=`</span>`}return r}return e.lines.map(e=>{let t=function(e,t){let n={index:e.index,value:e.value,tokens:e.tokens,annotations:e.annotations,className:rs(e),style:{},properties:{}};return t?.(n),n}(e,i),a=e.tokens.map(e=>{let t=as(e,n,r);return`<span ${fs({...t.properties,className:t.className,style:t.style})}>${ds(t.value)}</span>`}).join(``);return`<span ${fs({...t.properties,className:t.className,style:t.style})}>${a}</span>`}).join(`
`)}function ds(e){let t=``,n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);if(i>62)continue;let a=i===38?`&amp;`:i===60?`&lt;`:i===62?`&gt;`:i===34?`&quot;`:i===39?`&#039;`:null;a!==null&&(t+=e.slice(n,r)+a,n=r+1)}return n===0?e:t+e.slice(n)}function fs(e){let t=Object.entries(e.style||{}).map(([e,t])=>`${e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}:${t}`).join(`;`),n=Object.entries(e).filter(([e,t])=>/^[\w:-]+$/.test(e)&&e!==`className`&&e!==`style`&&t!==!1&&t!=null).map(([e,t])=>t===!0?e:`${e}="${ds(String(t))}"`).join(` `);return`class="${ds(e.className||``)}"${t?` style="${ds(t)}"`:``}${n?` ${n}`:``}`}var ps=new Set(`+-*/%=!&|^~?:.,;()[]{}<>#@\\`.split(``)),ms=()=>0,hs=e=>{let t=e.charCodeAt(0);return t<128?t>=97&&t<=122||t>=65&&t<=90||t>=48&&t<=57||t===95||t===36:/[\p{L}\p{N}]/u.test(e)},gs=e=>e>=48&&e<=57,_s=(e,t)=>{let n=e.charCodeAt(t);return n<128?n===32||n===9||n===11||n===12:/\s/.test(e[t])},vs=e=>{let t=e.charCodeAt(0);return t<128?t>=65&&t<=90:/^\p{Lu}/u.test(e)};function ys(e,t,n,r){for(;_s(e,t);)t++;let i=e[t+1];return e[t]===n&&(n===`=`?!`=>`.includes(i):!r||!i||/\s/.test(i))}function bs(e,t){if(typeof t?.tokenize==`function`)return t.tokenize(e,t);let n=t?.keywords||new Set,r=t?.typeKeywords||new Set,i=t?.onCommentStart||ms,a=t?.onCommentEnd||ms,o=t?.word?.sticky?t.word:void 0,s=t?.caseInsensitive?e=>e.toLowerCase():e=>e,c=[],l=``;function u(e,t){t&&(c.push([e,t]),e!==es&&e!==Eo&&(l=t))}for(let c=0;c<e.length;){let d=e[c],f=e[c+1],p=i(d,f,c,e);if(p){let t=c++;for(;c<e.length;){if(a(e[c-1],e[c],c,e,t)==p){c++;break}c++}u(To,e.slice(t,c));continue}let m=t?.onLiteral?.(d,c,e);if(m){u(yo,e.slice(c,c+m)),c+=m;continue}if(d===`
`||d===`\r`&&f===`
`){let e=d===`\r`?`\r
`:d;u(Eo,e),c+=e.length;continue}if(_s(e,c)){let t=c++;for(;c<e.length&&_s(e,c);)c++;u(es,e.slice(t,c));continue}o&&(o.lastIndex=c);let h=o?.test(e)?o.lastIndex:0;if(!h&&(d===`"`||d===`'`)){let n=d,r=c++;for(;c<e.length;){if(e[c]===`\\`)c++;else if(e[c]===n){c++;break}c++}let i=e.slice(r,c);u(t?.keys&&ys(e,c,t.keys)?xo:yo,i);continue}if(h||hs(d)){let i=c++;if(h)c=h;else for(;c<e.length&&hs(e[c]);)c++;if(gs(d.charCodeAt(0))&&e[c]===`.`&&gs(e.charCodeAt(c+1)))for(c++;c<e.length&&hs(e[c]);)c++;let a=e.slice(i,c),o=s(a);u(r.has(o)?bo:n.has(o)?vo:l===`.`||t?.keys&&ys(e,c,t.keys,!0)?xo:gs(a.charCodeAt(0))||a===`null`||vs(a)?bo:_o,a);continue}if(ps.has(d)){let t=c++;if(d===`.`)for(;e[c]===`.`;)c++;u(wo,e.slice(t,c));continue}let g=e.codePointAt(c)>65535?d+f:d;u(yo,g),c+=g.length}return c}function xs(e,t){let n=ns(e,bs(e,t));if(t?.annotateLine)for(let e of n.lines)t.annotateLine(e);return n}var Ss=e=>e===`/`?1:e===`*`?2:0,Cs=(e,t)=>e===`/`?Ss(t):0,ws=(e,t)=>e===`/`?Ss(t):+(e===`#`),Ts=(e,t)=>t===`
`?1:e===`*`&&t===`/`?2:0;function Es(e,t,n){return e!==`<`||!/^[ \t]*#[ \t]*include[ \t]*$/.test(n.slice(n.lastIndexOf(`
`,t-1)+1,t))?0:n.slice(t).match(/^<[^>\r\n]*>/)?.[0].length||0}var ec=s({keywords:()=>nc,onCommentEnd:()=>Ts,onCommentStart:()=>Cs,onLiteral:()=>Es,typeKeywords:()=>tc}),tc=new Set([`void`,`char`,`short`,`int`,`long`,`float`,`double`,`signed`,`unsigned`,`_Bool`,`_Complex`,`_Imaginary`]),nc=new Set(`auto.break.case.const.continue.default.do.else.enum.extern.for.goto.if.inline.register.restrict.return.sizeof.static.struct.switch.typedef.union.volatile.while._Alignas._Alignof._Atomic._Generic._Noreturn._Static_assert._Thread_local`.split(`.`)),rc=s({keywords:()=>ic,onCommentEnd:()=>Ts,onCommentStart:()=>Cs,onLiteral:()=>Es,typeKeywords:()=>ac}),ic=new Set(`alignas.alignof.and.and_eq.asm.auto.bitand.bitor.break.case.catch.class.compl.concept.const.consteval.constexpr.constinit.const_cast.continue.co_await.co_return.co_yield.decltype.default.delete.do.dynamic_cast.else.enum.explicit.export.extern.false.for.friend.goto.if.inline.mutable.namespace.new.noexcept.not.not_eq.nullptr.operator.or.or_eq.private.protected.public.register.reinterpret_cast.requires.return.sizeof.static.static_assert.static_cast.struct.switch.template.this.thread_local.throw.true.try.typedef.typeid.typename.union.using.virtual.volatile.while.xor.xor_eq`.split(`.`)),ac=new Set([`bool`,`char`,`char8_t`,`char16_t`,`char32_t`,`double`,`float`,`int`,`long`,`short`,`signed`,`unsigned`,`void`,`wchar_t`]),oc=(e,...t)=>{let n=new RegExp(t.map(e=>e.source).join(`|`),`y`);return(t,r,i)=>e.includes(t)?(n.lastIndex=r,n.test(i)?n.lastIndex-r:0):0},sc=s({keywords:()=>cc,onCommentEnd:()=>Ts,onCommentStart:()=>Cs,onLiteral:()=>uc,typeKeywords:()=>lc}),cc=new Set(`abstract.as.async.await.base.break.case.catch.checked.class.const.continue.default.delegate.do.else.enum.event.explicit.extern.false.finally.fixed.for.foreach.from.get.global.goto.if.implicit.in.init.interface.internal.into.is.join.let.lock.namespace.new.null.on.operator.orderby.out.override.params.partial.private.protected.public.readonly.record.ref.remove.required.return.sealed.select.set.sizeof.stackalloc.static.struct.switch.this.throw.true.try.typeof.unchecked.unsafe.using.value.virtual.volatile.when.where.while.with.yield`.split(`.`)),lc=new Set([`bool`,`byte`,`char`,`decimal`,`double`,`dynamic`,`float`,`int`,`long`,`nint`,`nuint`,`object`,`sbyte`,`short`,`string`,`uint`,`ulong`,`ushort`,`void`]),uc=oc(`$@"`,/\$*("{3,})[\s\S]*?(?:\1|$)/,/\$*@\$*"(?:""|[^"])*"?/),dc=s({keywords:()=>fc,onCommentEnd:()=>hc,onCommentStart:()=>mc,onLiteral:()=>gc,tokenize:()=>yc,word:()=>pc}),fc=new Set([`@media`,`@import`,`@keyframes`,`@font-face`,`@supports`,`@page`,`@counter-style`,`@font-feature-values`,`@viewport`,`@counter-style`,`@font-feature-values`,`@document`]),pc=/-*[\p{L}_$][\p{L}\p{N}_$]*(?:-+[\p{L}\p{N}_$]+)*/uy,mc=(e,t)=>+(e===`/`&&t===`*`),hc=(e,t)=>+(e===`*`&&t===`/`),gc=(e,t,n)=>e===`#`&&n.slice(t).match(/^#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{4}|[\da-f]{3})(?![\w-])/i)?.[0].length||0,_c=e=>e===es||e===Eo||e===To,vc=(e,t)=>{let n=0,r=0;for(let i=t;i<e.length;i++){let[t,a]=e[i];if(t===wo){if(a===`(`)n++;else if(a===`)`)n--;else if(a===`[`)r++;else if(a===`]`)r--;else if(!n&&!r&&a===`{`)return!0;else if(!n&&!r&&(a===`;`||a===`}`))return!1}}return!1},yc=(e,t)=>{let n=bs(e,{...t,tokenize:void 0}),r=0,i=!1;for(let e=0;e<n.length;e++){let t=n[e],[a,o]=t;if(a===wo&&(o===`{`||o===`}`||o===`;`)){o!==`;`&&(r+=o===`{`?1:-1),i=o===`{`||r>0;continue}if(!i||_c(a))continue;let s=e+1;for(;s<n.length&&_c(n[s][0]);)s++;a!==_o&&a!==bo||n[s]?.[1]!==`:`||n[s][0]!==wo||vc(n,s+1)||(t[0]=xo),i=!1}return n},bc=s({annotateLine:()=>Sc,keywords:()=>xc}),xc=new Set([]),Sc=e=>{let t=``;if(e.value.startsWith(`+`)&&!e.value.startsWith(`+++`))t=`diff-add`;else if(e.value.startsWith(`-`)&&!e.value.startsWith(`---`))t=`diff-remove`;else if(e.value.startsWith(`@@`))t=`diff-hunk`;else if(/^(diff --git|index |--- |\+\+\+ )/.test(e.value)){t=`diff-meta`;for(let t of e.tokens)t.type===`property`&&(t.type=`identifier`)}t&&e.annotations.push(t)},Cc=e=>+(e===`#`),wc=(e,t)=>+(t===`
`),Tc=s({caseInsensitive:()=>!0,keywords:()=>Ec,onCommentEnd:()=>wc,onCommentStart:()=>Cc}),Ec=new Set([`add`,`arg`,`cmd`,`copy`,`entrypoint`,`env`,`expose`,`from`,`healthcheck`,`label`,`maintainer`,`onbuild`,`run`,`shell`,`stopsignal`,`user`,`volume`,`workdir`]),el=s({keys:()=>`:`,keywords:()=>tl,onCommentEnd:()=>wc,onCommentStart:()=>Cc,onLiteral:()=>sl,word:()=>nl}),tl=new Set(`after.alias.and.case.catch.cond.def.defdelegate.defexception.defguard.defguardp.defimpl.defmacro.defmacrop.defmodule.defoverridable.defp.defprotocol.defstruct.do.else.end.false.fn.for.if.import.in.nil.not.or.quote.raise.receive.require.rescue.reraise.throw.true.try.unless.unquote.use.when.with`.split(`.`)),nl=/[A-Za-z_]\w*[?!](?!=)/y,rl=/~[A-Za-z]+("""|'''|[/|"'([{<])/y,il=/:(?:[A-Za-z_]\w*[?!]?|"(?:\\.|[^"\\])*")/y,al={"(":`)`,"[":`]`,"{":`}`,"<":`>`};function ol(e,t,n){for(;t<e.length;t++)if(e[t]===`\\`)t++;else if(e.startsWith(n,t))return t+n.length;return e.length}function sl(e,t,n){if(e===`"`||e===`'`){let r=e.repeat(3);return n.startsWith(r,t)?ol(n,t+3,r)-t:0}if(/\w/.test(n[t-1]||``))return 0;if(e===`~`){rl.lastIndex=t;let e=rl.exec(n)?.[1];if(!e)return 0;let r=ol(n,rl.lastIndex,e.length>1?e:al[e]||e);for(;/[A-Za-z]/.test(n[r]||``);)r++;return r-t}if(e===`:`&&n[t-1]!==`:`)return il.lastIndex=t,il.test(n)?il.lastIndex-t:0;let r=n[t+1];return e===`?`&&r&&!/\s/.test(r)?r===`\\`?3:2:0}var cl=s({keywords:()=>ul,onCommentEnd:()=>Ts,onCommentStart:()=>Cs,onLiteral:()=>dl,typeKeywords:()=>ll}),ll=new Set([`bool`,`byte`,`complex64`,`complex128`,`error`,`float32`,`float64`,`int`,`int8`,`int16`,`int32`,`int64`,`rune`,`string`,`uint`,`uint8`,`uint16`,`uint32`,`uint64`,`uintptr`]),ul=new Set([`break`,`case`,`chan`,`const`,`continue`,`default`,`defer`,`else`,`fallthrough`,`for`,`func`,`go`,`goto`,`if`,`import`,`interface`,`map`,`package`,`range`,`return`,`select`,`struct`,`switch`,`type`,`var`]),dl=oc("`",/`[^`]*`?/),fl=s({keywords:()=>pl,onCommentEnd:()=>Ts,onCommentStart:()=>Cs,typeKeywords:()=>ml}),pl=new Set(`attribute.varying.const.uniform.buffer.shared.coherent.volatile.restrict.readonly.writeonly.layout.centroid.flat.smooth.noperspective.patch.sample.invariant.precise.lowp.mediump.highp.precision.in.out.inout.subroutine.break.continue.do.for.while.switch.case.default.if.else.discard.return.struct.true.false`.split(`.`)),ml=new Set(`void.bool.int.uint.float.double.atomic_uint.vec2.vec3.vec4.bvec2.bvec3.bvec4.ivec2.ivec3.ivec4.uvec2.uvec3.uvec4.dvec2.dvec3.dvec4.mat2.mat3.mat4.mat2x2.mat2x3.mat2x4.mat3x2.mat3x3.mat3x4.mat4x2.mat4x3.mat4x4.dmat2.dmat3.dmat4.dmat2x2.dmat2x3.dmat2x4.dmat3x2.dmat3x3.dmat3x4.dmat4x2.dmat4x3.dmat4x4.sampler1D.sampler2D.sampler3D.samplerCube.sampler2DShadow.sampler2DArray.sampler2DArrayShadow.samplerCubeShadow.samplerCubeArray.samplerCubeArrayShadow.sampler2DMS.sampler2DMSArray.samplerBuffer.isampler2D.isampler3D.isamplerCube.isampler2DArray.usampler2D.usampler3D.usamplerCube.usampler2DArray.image2D.image3D.imageCube.image2DArray.iimage2D.iimage3D.iimageCube.iimage2DArray.uimage2D.uimage3D.uimageCube.uimage2DArray`.split(`.`)),hl=s({keywords:()=>gl,onCommentEnd:()=>wc,onCommentStart:()=>Cc,typeKeywords:()=>_l}),gl=new Set([`directive`,`enum`,`extend`,`fragment`,`implements`,`input`,`interface`,`mutation`,`on`,`query`,`repeatable`,`scalar`,`schema`,`subscription`,`type`,`union`]),_l=new Set([`Boolean`,`Float`,`ID`,`Int`,`String`]),vl=s({keys:()=>`=`,keywords:()=>yl,onCommentEnd:()=>Ts,onCommentStart:()=>ws}),yl=new Set([`data`,`false`,`for`,`if`,`in`,`locals`,`module`,`null`,`output`,`provider`,`resource`,`terraform`,`true`,`variable`]),bl=e=>new Set(e.split(` `)),xl=`for do while if else return function var let const true false undefined this new delete typeof in instanceof void break continue switch case default throw try catch finally debugger with yield async await class extends super import export from static`,Sl=bl(xl),Cl=bl(xl+` type interface enum implements readonly abstract declare namespace module private protected public override keyof infer is asserts satisfies as unknown never any number string boolean bigint symbol object`),wl=bl(`readonly static public private protected declare override abstract`),Tl=`<>{}[]`,W=`+-*%=!&|^~?:.,;'"()#@\\</>{}[]`,El=/[$\w-]*/y,eu=/[^"'\\]*/y,tu=/[^`$\\]*/y,nu=/[^ \n\r<>{}[\]]*/y,ru=/(?!\*)(?:\\.|\[(?:\\.|[^\\\]\r\n\u2028\u2029])*\]|[^\\/[\r\n\u2028\u2029])+\/[a-z]*/y,iu=/[\r\n\u2028\u2029]/;function au(e,t,n){if(n.has(t))return-1;let r=[],i=0;for(let n=t;n<e.length;n++){let t=e[n];if(t===`"`||t===`'`){let r=t;for(;++n<e.length&&e[n]!==r;)e[n]===`\\`&&n++}else if(t===`{`||t===`(`)i++;else if(t===`}`||t===`)`){if(!i)break;i--}else if(t===`;`&&!i)break;else if(t===`<`)r.push(n);else if(t===`>`&&e[n-1]!==`=`&&(r.pop(),r.length===0))return n+1}for(let e of r)n.add(e);return-1}function ou(e,t,n){let r=e.slice(n,n+320);return/^<[\w$]+[<>]/.test(e.slice(t,n))&&/^\s*[\w$(][\w$.()[\]]*\s*(?:;|\/[/*])/.test(r)&&!/^[^'"`]*<\//.test(r)}function su(e,t,n){if(/^<(?:const\s+)?[\w$]+\s*(?:,|\sextends\s+[^\s=/>])/.test(e.slice(t,n)))return!0;let r=n;for(;/\s/.test(e[r]);)r++;if(e[r]!==`(`)return!1;for(let t=0,i=Math.min(e.length,n+320);r<i;r++)if(e[r]===`(`)t++;else if(e[r]===`)`&&!--t)return/^\s*(?::[\s\S]{0,120}?)?=>/.test(e.slice(r+1,r+200));return!1}var cu=e=>{let t=e?e.charCodeAt(0):0;return t>96&&t<123||t>64&&t<91||t>47&&t<58||t===95||t===36||t>127},lu=e=>/^(?!\d)[\w$\x80-\uffff]+$/.test(e),uu=e=>e===`null`||/^[\dA-Z\p{Lu}]/u.test(e),du=e=>e&&!e.trim(),fu=e=>du(e)&&!e.includes(`\r`),pu=e=>e===`"`||e===`'`,mu=(e,t)=>e===`/`?`/*`.indexOf(t)+1:0,hu=(e,t)=>e===`*`&&t===`/`?2:+(t===`
`);function gu(e,t,n){let{keywords:r,typeKeywords:i,keys:a,caseInsensitive:o,onCommentStart:s=mu,onCommentEnd:c=hu,jsx:l=!0,regex:u=!0,templateStrings:d=!0}=t||{},f=t?.typescript,p=()=>f??=n?.(e),m=e=>r?r.has(e):Cl.has(e)&&(Sl.has(e)||p()),h=s===mu,g=0,_=``,v=[-1,``],y=[-2,``],b=[],x=[],S=0,C=0,w=0,T=new Set,E=e=>{x.push([S,C,w]),S=e,C=w=0},D=()=>{[S,C,w]=x.pop()||[0,0,0]},O=()=>x.length&&!C&&!S,k=``,A=0,j=[0],M=()=>j[j.length-1]===-1,ee=e=>{if(S){if(k)return yo;if(lu(e)){if(v[1]===`<`||v[1]===`</`)return So;if(!w&&du(b[b.length-1]?.[1]))return xo}}if(O())return Co;if(k||M())return yo;let t=o?e.toLowerCase():e,n=v[1]===`.`;return i?.has(t)?n?_o:bo:(r||cu(t))&&m(t)?n?_o:vo:(e<``?!cu(e):fu(e)||!lu(e))?W.includes(e)?wo:fu(e)?es:yo:uu(e)?S&&!w?_o:bo:n&&lu(y[1])?xo:_o},N=(e,t=_)=>{if(_=``,!t)return;let n=[e??ee(t),t];n[0]!==es&&n[0]!==Eo&&((v[0]!==To||n[0]===wo)&&(y=v),v=n),S&&n[0]===wo&&((t===`{`||t==="${")&&w++,t===`}`&&w--),b.push(n)},P=t=>{let n=t.lastIndex=g+1;return t.test(e)&&(g=t.lastIndex-1),e.slice(n,g+1)},te=([e,t])=>e===wo?t===`)`||t===`]`:e<wo&&e!==vo,F=()=>{let e=_.trim();return e?cu(e)&&(uu(e)||v[1]===`.`||!m(e)):v[1]&&v[0]!==yo&&te(v)},ne=()=>{let e=b.length;for(;e--;){let[t,n]=b[e];if(t!==es&&t!==To){let t=b[e-1]||v,r=t[1]+n;return te(b[e])||r===`++`||r===`--`||f&&n===`!`&&te(t)}if(iu.test(n))return!1}},re=()=>{if(!m(_)||_===`this`&&v[1]===`(`)return!1;let[e,t]=v[0]===To?y:v;if(_==="default"&&t!==`,`&&(t!==`{`||y[1]===`)`))return!1;if(e===wo&&`{(,;`.includes(t)||wl.has(t))return!0;if(e===wo&&!`})]>`.includes(t)||t===`case`)return!1;let n=b.length;for(;n--&&b[n][0]===es;);return b[n]?.[0]===Eo};for(;g<e.length;g++){let n=e[g],r=e[g+1],i=M(),o=O();if(!o&&!i&&pu(n)){N();let t=k===n;if(k||(A=b.length),k=t?``:k||n,N(yo,n),a&&t){let t=g+1;for(;/\s/.test(e[t]);)t++;if(e[t]===a)for(;A<b.length;)b[A++][0]=xo}continue}if(!o&&!k){let e=j.length-1;if(d&&n==="`"){N(),i?j.pop():j.push(-1),N(yo,n);continue}if(i){if(n===`$`&&r===`{`){N(),j[e]=0,N(wo,"${"),g++;continue}}else if(e&&(n===`{`&&j[e]++,n===`}`&&(N(),!j[e]--))){N(wo,n);continue}}if(k||i){_+=n,n===`\\`&&(_+=e[++g]||``),_+=P(k?eu:tu);continue}if(l&&n===`<`){let i=o?-1:au(e,g,T);if(i>g&&(F()||(_.trim()||v[1])===`function`||su(e,g,i)||f&&ou(e,g,i))){N();for(let[n,r]of gu(e.slice(g,i),{...t,jsx:!1,typescript:!!p()}))N(n,r);g=i-1;continue}if(r===`>`||e.startsWith(`</>`,g)){N(),r===`>`?E(0):D();let e=r===`>`?`<>`:`</>`;N(wo,e),g+=e.length-1;continue}let a,s=r&&r!==`/`;if(x.length){let e=S&&!w;s&&=lu(r)&&(!e||(_.trim()||v[1])===`=`),a=e||s||r===`/`}else if(!S&&/^[a-z/]$/i.test(r)){let t=g;for(;/\s/.test(e[--t]););a=!(F()||_===`true`||_===`false`)||t<0||!/[$\w\])]/.test(e[t])}if(a){N(),s?E(1):r===`/`&&(S=2,g++),N(wo,r===`/`?`</`:n);continue}}if(o&&n===`{`){N(),N(wo,n),C=1;continue}if(S&&x.length){if(!w){if(n===`>`&&!`/=`.includes(e[g-1])){N(),S>1?D():S=0,N(wo,n);continue}if(n===`/`&&r===`>`){N(),D(),N(wo,`/>`),g++;continue}}if(n===`-`&&_){N(xo,_+n+P(El));continue}if(r===`=`&&!fu(n)&&(fu(_)&&N(),lu(_+n))){N(xo,_+n);continue}}let m=(!o||!h)&&s(n,r,g,e);if(m){N();let t=g;for(;g<e.length&&c(e[g-1],e[g],g,e,t)!=m;)g++;N(To,e.slice(t,g+1))}else if(n===`/`&&u&&(!x.length||C||w>0)){N();let[e,t]=v,r=(e<0||e===To||e===wo&&t!==`)`||e===vo&&(t===`return`&&y[1]!==`.`&&y[1]!==`#`||t==="default"&&y[1]===`export`))&&!ne()&&P(ru);N(r?yo:void 0,n+(r||``))}else if(n===` `||n===`
`||n===`\r`&&r===`
`){if(n===` `&&(!_||o||fu(_))){let t=g;for(;e[g+1]===` `;)g++;_+=e.slice(t,g+1),e[g+1]===`<`&&N()}else N(),n===`\r`&&g++,N(o?Co:n===` `?es:Eo,n===`\r`?`\r
`:n)}else if(o)Tl.includes(n)?(N(),N(Co,n)):(_+=n,h&&(_+=P(nu)));else if((n===`:`||(n===`?`||n===`!`)&&r===`:`)&&re()&&N(_o),W.includes(n))N(),_=n,n===`<`&&r===`/`||n===`/`&&r===`>`?(g++,N(wo,n+r)):Tl.includes(n)&&N(),C&&(n===`{`&&C++,n===`}`&&C--);else{let t=cu(n);_&&t!==cu(_[_.length-1])&&N();let r=g;if(t&&!S&&h)for(;cu(e[g+1]);)g++;_+=e.slice(r,g+1)}}return N(),b}var _u=s({tokenize:()=>yu});function vu(e){let t=0;return/\binterface\s+[A-Za-z_$][\w$]*/.test(e)&&(t+=2),/\btype\s+[A-Za-z_$][\w$]*\s*=/.test(e)&&(t+=2),/\benum\s+[A-Za-z_$][\w$]*/.test(e)&&(t+=2),/\b(?:implements|readonly|declare|namespace|satisfies|infer|keyof|asserts)\b/.test(e)&&(t+=2),/:\s*[A-Za-z_$][\w$]*(?:<[^>\n]+>)?(?:\[\])?(?=\s*[,)=;{])/m.test(e)&&(t+=1),/\b(?:const|let|var)\s+[A-Za-z_$][\w$]*\s*:\s*/.test(e)&&(t+=1),/\)\s*:\s*[A-Za-z_$][\w$]*(?:<[^>\n]+>)?(?:\[\])?\s*(?:=>|\{)/.test(e)&&(t+=1),t>=2}var yu=(e,t)=>gu(e,t,vu),bu={keywords:new Set,jsx:!0,regex:!1,templateStrings:!1,onCommentStart:(e,t,n,r)=>r.startsWith(`<!--`,n)?2:0,onCommentEnd:(e,t,n,r)=>r.slice(n-2,n+1)===`-->`?2:0},xu=e=>yu(e,bu),Su=/^<\s*(script|style)\b(?![^]*\/>$)/i,Cu=e=>RegExp(`</\\s*${e}\\s*(?:>|$)`,`ig`);function wu(e,t){let n=``;for(let r=t;r<e.length;r++){let t=e[r];if(n)t===n&&(n=``);else if(t===`"`||t===`'`)n=t;else if(t===`>`)return r+1}return-1}function Tu(e){let t=[],n=0;for(;n<e.length;){if(e.startsWith(`<!--`,n)){let t=e.indexOf(`-->`,n+4);n=t===-1?e.length:t+3;continue}if(e[n]!==`<`){n++;continue}let r=wu(e,n);if(r===-1)break;let i=e.slice(n,r).match(Su);if(!i){n=r;continue}let a=i[1].toLowerCase(),o=Cu(a);o.lastIndex=r;let s=o.exec(e),c=s?o.lastIndex:e.length;t.push({start:n,openEnd:r,closeStart:s?s.index:c,end:c,tag:a}),n=c}return t}function Eu(e){let t=Tu(e);if(!t.length)return xu(e);let n=[],r=e=>{for(let t=0;t<e.length;t++)n.push(e[t])},i=0;for(let n of t){let{start:t,openEnd:a,closeStart:o,end:s,tag:c}=n;r(xu(e.slice(i,t))),r(xu(e.slice(t,a))),r(c===`style`?yc(e.slice(a,o),dc):yu(e.slice(a,o),{jsx:!1})),r(xu(e.slice(o,s))),i=s}return r(xu(e.slice(i))),n}var ed=s({jsx:()=>!0,keywords:()=>td,onCommentEnd:()=>id,onCommentStart:()=>rd,regex:()=>!1,templateStrings:()=>!1,tokenize:()=>nd}),td=new Set([]),nd=Eu,rd=(e,t,n,r)=>r.startsWith(`<!--`,n)?2:0,id=(e,t,n,r)=>r.slice(n-2,n+1)===`-->`?2:0,ad=s({keywords:()=>sd,onCommentEnd:()=>Ts,onCommentStart:()=>Cs,typeKeywords:()=>od}),od=new Set([`boolean`,`byte`,`char`,`double`,`float`,`int`,`long`,`short`,`void`]),sd=new Set(`abstract.assert.break.case.catch.class.const.continue.default.do.else.enum.extends.final.finally.for.goto.if.implements.import.instanceof.interface.native.new.package.private.protected.public.return.static.strictfp.super.switch.synchronized.this.throw.throws.transient.try.volatile.while`.split(`.`)),cd=s({keys:()=>`:`,keywords:()=>ld,onCommentEnd:()=>Ts,onCommentStart:()=>Cs}),ld=new Set([`true`,`false`,`null`]),ud=s({keywords:()=>dd,onCommentEnd:()=>Ts,onCommentStart:()=>Cs,onLiteral:()=>pd,typeKeywords:()=>fd}),dd=new Set(`as.break.by.catch.class.companion.const.constructor.continue.data.do.else.enum.false.finally.for.fun.get.if.import.in.infix.init.interface.internal.is.lateinit.noinline.null.object.open.operator.out.override.package.private.protected.public.reified.return.sealed.set.suspend.tailrec.this.throw.true.try.typealias.val.var.vararg.when.where.while`.split(`.`)),fd=new Set([`Any`,`Boolean`,`Byte`,`Char`,`Double`,`Float`,`Int`,`Long`,`Nothing`,`Short`,`String`,`Unit`]),pd=oc(`"`,/"""[\s\S]*?(?:"""|$)/),md=s({keywords:()=>hd,onCommentEnd:()=>_d,onCommentStart:()=>gd,onLiteral:()=>vd}),hd=new Set([`and`,`break`,`do`,`else`,`elseif`,`end`,`false`,`for`,`function`,`goto`,`if`,`in`,`local`,`nil`,`not`,`or`,`repeat`,`return`,`then`,`true`,`until`,`while`]);function gd(e,t,n,r){return e===`#`&&n===0&&t===`!`?1:e!==`-`||t!==`-`?0:/^--\[=*\[/.test(r.slice(n))?2:1}function _d(e,t,n,r,i){if(t===`
`)return 1;if(t!==`]`)return 0;let a=r.slice(i).match(/^--\[(=*)\[/);return a&&r.endsWith(`]${a[1]}]`,n+1)?2:0}function vd(e,t,n){if(e!==`[`)return 0;let r=n.slice(t).match(/^\[(=*)\[/);if(!r)return 0;let i=`]${r[1]}]`,a=n.indexOf(i,t+r[0].length);return a===-1?n.length-t:a+i.length-t}var yd=()=>0,bd=()=>0,xd=s({annotateLine:()=>Td,keywords:()=>Sd,onCommentEnd:()=>bd,onCommentStart:()=>yd,tokenize:()=>wd}),Sd=new Set([]),Cd=/^((?: {0,3}>[ \t]?)* {0,3})(`{3,}(?=[^`]*$)|~{3,})?/,wd=e=>{let t=[],n=``,r=0,i=(e,n)=>{if(!n)return;let r=t[t.length-1];r?.[0]===e?r[1]+=n:t.push([e,n])};for(let t of e.match(/[^\n]*(?:\n|$)/g)||[]){if(!t)continue;let e=t.match(/\r?\n$/)?.[0]||``,a=t.slice(0,t.length-e.length),o=[],[,s,c]=a.match(Cd)||[],l=s.length,u=0;for(let e=0;e<l;e++)s[e]===`>`&&(u++,!n||r)&&o.push([e,e+1]);if(u<r&&(n=``),n)u===r&&c?.[0]===n[0]&&c.length>=n.length&&/^\s*$/.test(a.slice(l+c.length))&&(o.push([l,l+c.length]),n=``);else if(c)o.push([l,l+c.length]),n=c,r=u;else{let e=a.slice(l).match(/^(#{1,6}(?=\s)|\s*(?:[-+*]|\d+[.)])(?=\s)|(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$)/)?.[1];if(e){let t=l+e.length;o.push([t-e.trimStart().length,t])}for(let e of a.matchAll(/(`+)(.*?)\1|(\*{1,3}|_{1,3}|~{2})(?=\S)(.*?\S)\3/g)){let t=e[1]||e[3];a[e.index-1]===`\\`||t[0]===`_`&&/\w/.test(a[e.index-1]||``)||o.push([e.index,e.index+t.length],[e.index+e[0].length-t.length,e.index+e[0].length])}}let d=0;for(let[e,t]of o.sort((e,t)=>e[0]-t[0]))e<d||(i(_o,a.slice(d,e)),i(wo,a.slice(e,t)),d=t);i(_o,a.slice(d)+e)}return t},Td=e=>{if(e.tokens.find(e=>e.value.trim())?.type!==`sign`)return;let t=``;/^#{1,6}\s/.test(e.value)?t=`markdown-heading`:/^\s*>/.test(e.value)?t=`markdown-quote`:/^\s*(?:[-*+] |\d+[.)] )/.test(e.value)?t=`markdown-list`:/^\s*`{3,}[^`]*$/.test(e.value)&&(t=`markdown-fence`),t&&e.annotations.push(t)},Ed=s({keywords:()=>ef,onCommentEnd:()=>Ts,onCommentStart:()=>ws,typeKeywords:()=>tf}),ef=new Set(`abstract.and.array.as.break.callable.case.catch.class.clone.const.continue.declare.default.do.echo.else.elseif.empty.enddeclare.endfor.endforeach.endif.endswitch.endwhile.enum.eval.exit.extends.false.final.finally.fn.for.foreach.from.function.global.goto.if.implements.include.include_once.instanceof.insteadof.interface.isset.list.match.namespace.new.null.or.print.private.protected.public.readonly.require.require_once.return.static.switch.throw.trait.true.try.unset.use.var.while.xor.yield`.split(`.`)),tf=new Set([`bool`,`float`,`int`,`iterable`,`mixed`,`never`,`object`,`string`,`void`]),nf=s({tokenize:()=>rf}),rf=e=>[[_o,e]],af=s({caseInsensitive:()=>!0,keywords:()=>of,onCommentEnd:()=>cf,onCommentStart:()=>sf}),of=new Set(`begin.break.catch.class.continue.data.define.do.dynamicparam.else.elseif.end.enum.exit.filter.finally.for.foreach.from.function.if.in.param.process.return.switch.throw.trap.try.until.using.while`.split(`.`)),sf=(e,t)=>e===`#`?1:e===`<`&&t===`#`?2:0,cf=(e,t)=>t===`
`?1:e===`#`&&t===`>`?2:0,lf=s({keywords:()=>uf,onCommentEnd:()=>wc,onCommentStart:()=>Cc,onLiteral:()=>df}),uf=new Set(`and.as.assert.async.await.break.class.continue.def.del.elif.else.except.finally.for.from.global.if.import.in.is.lambda.nonlocal.not.or.pass.raise.return.try.while.with.yield`.split(`.`));function df(e,t,n){if(e!==`"`&&e!==`'`||n[t+1]!==e||n[t+2]!==e)return 0;for(let r=t+3;r<n.length;r++)if(n[r]===`\\`)r++;else if(n[r]===e&&n[r+1]===e&&n[r+2]===e)return r+3-t;return n.length-t}var ff=s({keywords:()=>pf,onCommentEnd:()=>hf,onCommentStart:()=>mf}),pf=new Set(`BEGIN.END.__ENCODING__.__FILE__.__LINE__.alias.and.begin.break.case.class.def.defined.do.else.elsif.end.ensure.false.for.if.in.module.next.nil.not.or.redo.rescue.retry.return.self.super.then.true.undef.unless.until.when.while.yield`.split(`.`));function mf(e,t,n,r){return e===`#`?1:e===`=`&&function(e,t){return e>0&&t[e-1]!==`
`?!1:/^=begin(?:\s|$)/.test(t.slice(e))}(n,r)?2:0}function hf(e,t,n,r){if(t!==`
`)return 0;let i=r.lastIndexOf(`
`,n-1)+1,a=r.slice(i,n);return/^=end(?:\s|$)/.test(a)?2:1}var gf=s({keywords:()=>_f,onCommentEnd:()=>Ts,onCommentStart:()=>Cs,word:()=>vf}),_f=new Set(`as.break.const.continue.crate.else.enum.extern.false.fn.for.if.impl.in.let.loop.match.mod.move.mut.pub.ref.return.self.Self.static.struct.super.trait.true.type.unsafe.use.where.while.async.await.dyn.abstract.become.box.do.final.macro.override.priv.typeof.unsized.virtual.yield.try`.split(`.`)),vf=/'(?:\\.[^'\n]*'?|\w+'?)?/y,yf=s({keywords:()=>bf,onCommentEnd:()=>wc,onCommentStart:()=>xf}),bf=new Set([`case`,`coproc`,`do`,`done`,`elif`,`else`,`esac`,`export`,`fi`,`for`,`function`,`if`,`in`,`local`,`readonly`,`return`,`select`,`then`,`time`,`until`,`while`]),xf=(e,t,n,r)=>+(e===`#`&&r[n-1]!==`$`&&!r.endsWith("${",n)),Sf=s({caseInsensitive:()=>!0,keywords:()=>Cf,onCommentEnd:()=>Ts,onCommentStart:()=>Tf,typeKeywords:()=>wf}),Cf=new Set(`add.all.alter.and.as.asc.between.by.case.check.column.constraint.create.cross.database.default.delete.desc.distinct.drop.else.end.exists.foreign.from.full.group.having.in.index.inner.insert.into.is.join.key.left.like.limit.not.null.offset.on.or.order.outer.primary.references.right.select.set.table.then.union.unique.update.values.view.when.where.with`.split(`.`)),wf=new Set([`bigint`,`binary`,`bit`,`blob`,`boolean`,`char`,`date`,`datetime`,`decimal`,`double`,`float`,`int`,`integer`,`interval`,`json`,`numeric`,`real`,`smallint`,`text`,`time`,`timestamp`,`uuid`,`varchar`]),Tf=(e,t)=>e===`-`&&t===`-`?1:e===`/`&&t===`*`?2:0,Ef=s({keywords:()=>ep,onCommentEnd:()=>Ts,onCommentStart:()=>Cs,typeKeywords:()=>tp}),ep=new Set(`as.associatedtype.break.case.catch.class.continue.convenience.default.defer.deinit.didSet.do.dynamic.else.enum.extension.fallthrough.false.fileprivate.final.for.func.get.guard.if.import.in.indirect.infix.init.inout.internal.is.lazy.let.mutating.nil.nonmutating.open.operator.override.precedencegroup.private.protocol.public.repeat.required.rethrows.return.self.set.some.static.struct.subscript.super.switch.throw.throws.true.try.typealias.unowned.var.weak.where.while.willSet`.split(`.`)),tp=new Set([`Any`,`Bool`,`Character`,`Double`,`Float`,`Int`,`Never`,`String`,`UInt`,`Void`]),np=s({keys:()=>`=`,keywords:()=>rp,onCommentEnd:()=>wc,onCommentStart:()=>Cc}),rp=new Set([`false`,`true`]),ip=s({tokenize:()=>ap}),ap=(e,t)=>gu(e,{...t,typescript:!0}),op=s({jsx:()=>!0,keywords:()=>td,onCommentEnd:()=>id,onCommentStart:()=>rd,regex:()=>!1,templateStrings:()=>!1,tokenize:()=>Eu}),sp=s({jsx:()=>!0,keywords:()=>td,onCommentEnd:()=>id,onCommentStart:()=>rd,regex:()=>!1,templateStrings:()=>!1,tokenize:()=>Eu}),cp=s({keys:()=>`:`,keywords:()=>G,onCommentEnd:()=>wc,onCommentStart:()=>Cc,word:()=>lp}),G=new Set([`false`,`False`,`FALSE`,`no`,`No`,`NO`,`null`,`Null`,`NULL`,`off`,`Off`,`OFF`,`on`,`On`,`ON`,`true`,`True`,`TRUE`,`yes`,`Yes`,`YES`]),lp=/[\p{L}\p{N}_$]+(?:-[\p{L}\p{N}_$]+){1,15}(?=[^\S\r\n]*:(?:\s|$))|[\p{L}\p{N}_$]+(?:'[\p{L}\p{N}_$]*)*/uy,up=s({keywords:()=>dp,onCommentEnd:()=>wc,onCommentStart:()=>pp,onLiteral:()=>mp,typeKeywords:()=>fp}),dp=new Set(`addrspace.align.allowzero.and.anyframe.anytype.asm.async.await.break.callconv.catch.comptime.const.continue.defer.else.enum.errdefer.error.export.extern.false.fn.for.if.inline.linksection.noalias.noinline.nosuspend.null.opaque.or.orelse.packed.pub.resume.return.struct.suspend.switch.test.threadlocal.true.try.undefined.union.unreachable.usingnamespace.var.volatile.while`.split(`.`)),fp=new Set(`anyerror.anyopaque.bool.c_char.c_int.c_long.c_longdouble.c_longlong.c_short.c_uint.c_ulong.c_ulonglong.c_ushort.comptime_float.comptime_int.f16.f32.f64.f80.f128.i8.i16.i32.i64.i128.isize.noreturn.type.u8.u16.u32.u64.u128.usize.void`.split(`.`)),pp=(e,t)=>+(e===`/`&&t===`/`);function mp(e,t,n){if(e!==`\\`||n[t+1]!==`\\`)return 0;let r=n.lastIndexOf(`
`,t-1)+1;if(n.slice(r,t).trim())return 0;let i=n.indexOf(`
`,t+2);return(i===-1?n.length:i)-t}var hp={javascript:_u,typescript:ip,css:dc,python:lf,c:ec,go:cl,glsl:fl,java:ad,rust:gf,json:cd,diff:bc,shell:yf,cpp:rc,csharp:sc,sql:Sf,html:ed,vue:sp,svelte:op,yaml:cp,markdown:xd,plaintext:nf,ruby:ff,kotlin:ud,swift:Ef,php:Ed,toml:np,powershell:af,dockerfile:Tc,graphql:hl,hcl:vl,zig:up,lua:md,elixir:el};function gp(e,t){let{lang:n,cx:r,mark:i,markLine:a}=t||{},o=function(e){return hp[e||`javascript`]}(n);return!r&&!i&&!a&&!o?.annotateLine?ls(bs(e,o)):us(xs(e,o),{cx:r,mark:i,markLine:a})}function _p(){let[e,t]=b.useState();return b.useEffect(()=>{if(!e)return;let n=setTimeout(()=>t(void 0),2e3);return()=>clearTimeout(n)},[e]),{copy:async e=>{try{await navigator.clipboard.writeText(e),t(`yes`)}catch{t(`failed`)}},message:e===`yes`?`Copied`:e===`failed`?`Copying is blocked`:void 0}}function K({code:e,label:t=`Code`}){let n=b.useMemo(()=>gp(e),[e]),r=e.split(`
`).length,i=r>22,[a,o]=b.useState(!1),{copy:s,message:c}=_p();return x.jsxs(`div`,{className:`docs-code`,children:[x.jsx(`pre`,{"data-closed":i&&!a?``:void 0,tabIndex:0,role:`region`,"aria-label":t,children:x.jsx(`code`,{dangerouslySetInnerHTML:{__html:n}})}),x.jsx(`div`,{className:`docs-code-copy`,children:x.jsx(ue,{size:`sm`,variant:`ghost`,color:`neutral`,onClick:()=>s(e),children:x.jsx(`span`,{"aria-live":`polite`,children:c??`Copy`})})}),i&&x.jsx(`div`,{className:`docs-code-more`,children:x.jsx(ue,{size:`sm`,variant:`ghost`,color:`neutral`,"aria-expanded":a,onClick:()=>o(!a),children:a?`Show less`:`Show all ${r} lines`})})]})}function vp({children:e}){return e.split("`").map((e,t)=>t%2?x.jsx(et,{children:e},t):e)}var{examples:yp,props:bp}={examples:{Accordion:[{id:`Line`,name:`Line (default)`,code:`import { Accordion, AccordionItem } from '@manora-ui/react';

const items = [
  <AccordionItem key="delivery" value="delivery" title="Delivery">Arrives in two or three days.</AccordionItem>,
  <AccordionItem key="returns" value="returns" title="Returns">Free within 30 days.</AccordionItem>,
  <AccordionItem key="gift" value="gift" title="Gift wrap" disabled>Not available.</AccordionItem>,
];

<Accordion defaultValue={['delivery']} variant="line">{items}</Accordion>`,variant:`line`,isPlain:!0},{id:`Enclosed`,name:`Enclosed`,code:`import { Accordion, AccordionItem } from '@manora-ui/react';

const items = [
  <AccordionItem key="delivery" value="delivery" title="Delivery">Arrives in two or three days.</AccordionItem>,
  <AccordionItem key="returns" value="returns" title="Returns">Free within 30 days.</AccordionItem>,
  <AccordionItem key="gift" value="gift" title="Gift wrap" disabled>Not available.</AccordionItem>,
];

<Accordion defaultValue={['delivery']} variant="enclosed">{items}</Accordion>`,variant:`enclosed`,isPlain:!0},{id:`Separated`,name:`Separated`,code:`import { Accordion, AccordionItem } from '@manora-ui/react';

const items = [
  <AccordionItem key="delivery" value="delivery" title="Delivery">Arrives in two or three days.</AccordionItem>,
  <AccordionItem key="returns" value="returns" title="Returns">Free within 30 days.</AccordionItem>,
  <AccordionItem key="gift" value="gift" title="Gift wrap" disabled>Not available.</AccordionItem>,
];

<Accordion defaultValue={['delivery']} variant="separated">{items}</Accordion>`,variant:`separated`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Accordion, AccordionItem } from '@manora-ui/react';

const items = [
  <AccordionItem key="delivery" value="delivery" title="Delivery">Arrives in two or three days.</AccordionItem>,
  <AccordionItem key="returns" value="returns" title="Returns">Free within 30 days.</AccordionItem>,
  <AccordionItem key="gift" value="gift" title="Gift wrap" disabled>Not available.</AccordionItem>,
];

<Accordion defaultValue={['delivery']} variant="elevated">{items}</Accordion>`,variant:`elevated`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { Accordion, AccordionItem } from '@manora-ui/react';

const items = [
  <AccordionItem key="delivery" value="delivery" title="Delivery">Arrives in two or three days.</AccordionItem>,
  <AccordionItem key="returns" value="returns" title="Returns">Free within 30 days.</AccordionItem>,
  <AccordionItem key="gift" value="gift" title="Gift wrap" disabled>Not available.</AccordionItem>,
];

<Accordion defaultValue={['delivery']} variant="filled">{items}</Accordion>`,variant:`filled`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Accordion, AccordionItem, Heading, Stack } from '@manora-ui/react';

const items = [
  <AccordionItem key="delivery" value="delivery" title="Delivery">Arrives in two or three days.</AccordionItem>,
  <AccordionItem key="returns" value="returns" title="Returns">Free within 30 days.</AccordionItem>,
  <AccordionItem key="gift" value="gift" title="Gift wrap" disabled>Not available.</AccordionItem>,
];

<Stack gap={6} style={{ maxWidth: 560 }}>
  <Heading level={2} size="sm">Line, one open at a time</Heading>
  <Accordion defaultValue={['delivery']}>{items}</Accordion>
  <Heading level={2} size="sm">Enclosed, several open</Heading>
  <Accordion variant="enclosed" multiple defaultValue={['delivery', 'returns']}>{items}</Accordion>
  <Accordion variant="enclosed" size="sm">{items}</Accordion>
  <Accordion variant="enclosed" size="lg">{items}</Accordion>
  {(['separated', 'elevated', 'filled'] as const).map((variant) => (
    <Stack key={variant}>
      <Heading level={2} size="sm">{variant}</Heading>
      <Accordion variant={variant} defaultValue={['delivery']}>{items}</Accordion>
    </Stack>
  ))}
</Stack>`}],Alert:[{id:`Subtle`,name:`Subtle (default)`,code:`import { Alert } from '@manora-ui/react';

<Alert title="Storage almost full" color="warning" variant="subtle">
  You have used 90% of your space.
</Alert>`,variant:`subtle`,isPlain:!0},{id:`Solid`,name:`Solid`,code:`import { Alert } from '@manora-ui/react';

<Alert title="Storage almost full" color="warning" variant="solid">
  You have used 90% of your space.
</Alert>`,variant:`solid`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Alert } from '@manora-ui/react';

<Alert title="Storage almost full" color="warning" variant="outline">
  You have used 90% of your space.
</Alert>`,variant:`outline`,isPlain:!0},{id:`Surface`,name:`Surface`,code:`import { Alert } from '@manora-ui/react';

<Alert title="Storage almost full" color="warning" variant="surface">
  You have used 90% of your space.
</Alert>`,variant:`surface`,isPlain:!0},{id:`Inverted`,name:`Inverted`,code:`import { Alert } from '@manora-ui/react';

<Alert title="Storage almost full" color="warning" variant="inverted">
  You have used 90% of your space.
</Alert>`,variant:`inverted`,isPlain:!0},{id:`LeftAccent`,name:`Left accent`,code:`import { Alert } from '@manora-ui/react';

<Alert title="Storage almost full" color="warning" variant="left-accent">
  You have used 90% of your space.
</Alert>`,variant:`left-accent`,isPlain:!0},{id:`TopAccent`,name:`Top accent`,code:`import { Alert } from '@manora-ui/react';

<Alert title="Storage almost full" color="warning" variant="top-accent">
  You have used 90% of your space.
</Alert>`,variant:`top-accent`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Alert } from '@manora-ui/react';

const colors = ['primary', 'neutral', 'success', 'warning', 'danger'] as const;

<div style={{ display: 'grid', gap: 24, maxWidth: 560 }}>
  {(['subtle', 'solid', 'outline', 'surface', 'inverted', 'left-accent', 'top-accent'] as const).map((variant) => (
    <div key={variant} style={{ display: 'grid', gap: 8 }}>
      {colors.map((color) => (
        <Alert key={color} role="note" variant={variant} color={color} title={\`\${variant}, \${color}\`} onClose={() => {}}>
          This is what happened.
        </Alert>
      ))}
    </div>
  ))}
</div>`}],AspectRatio:[{id:`Default`,name:`Default`,code:`import { AspectRatio, Image } from '@manora-ui/react';

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320"><rect width="480" height="320" fill="#9cc47f"/><circle cx="360" cy="90" r="44" fill="#f5b942"/><path d="M0 320 160 130l110 120 70-70 140 140z" fill="#456336"/></svg>',
)}\`;

<AspectRatio ratio={16 / 9} style={{ maxWidth: 360 }}>
  <Image src={picture} alt="Hills" />
</AspectRatio>`},{id:`Overview`,name:`Overview`,code:`import { AspectRatio, Center, Grid, Image } from '@manora-ui/react';

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320"><rect width="480" height="320" fill="#9cc47f"/><circle cx="360" cy="90" r="44" fill="#f5b942"/><path d="M0 320 160 130l110 120 70-70 140 140z" fill="#456336"/></svg>',
)}\`;

<Grid minChildWidth={220} gap={5} align="start">
  <AspectRatio ratio={1}><Image src={picture} alt="Hills, square" /></AspectRatio>
  <AspectRatio><Image src={picture} alt="Hills, 4 to 3" /></AspectRatio>
  <AspectRatio ratio={16 / 9}>
    <Center style={{ background: 'var(--manora-color-neutral)' }}>16 / 9</Center>
  </AspectRatio>
</Grid>`}],Avatar:[{id:`Solid`,name:`Solid (default)`,code:`import { Avatar } from '@manora-ui/react';

<Avatar name="Nok Suwan" variant="solid" />`,variant:`solid`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Avatar } from '@manora-ui/react';

<Avatar name="Nok Suwan" variant="subtle" color="primary" />`,variant:`subtle`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Avatar } from '@manora-ui/react';

<Avatar name="Nok Suwan" variant="outline" color="primary" />`,variant:`outline`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Avatar, AvatarGroup } from '@manora-ui/react';

const picture =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23c4e3a8'/%3E%3Ccircle cx='4' cy='3' r='1.5' fill='%23537740'/%3E%3Cpath d='M1 8a3 3 0 0 1 6 0' fill='%23537740'/%3E%3C/svg%3E";

<div style={{ display: 'grid', gap: 24 }}>
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => <Avatar key={size} size={size} name="Nok Suwan" />)}
  </div>
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    <Avatar name="With picture" src={picture} />
    <Avatar name="Broken picture" src="/missing.png" />
  </div>
  {(['solid', 'subtle', 'outline'] as const).map((variant) => (
    <div key={variant} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Avatar key={color} variant={variant} color={color} name="Nok Suwan" />
      ))}
      <Avatar variant={variant} color="primary" name="With picture" src={picture} />
    </div>
  ))}
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    {(['none', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((radius) => (
      <Avatar key={radius} radius={radius} color="primary" size="lg" name="Nok Suwan" />
    ))}
  </div>
  <AvatarGroup max={3}>
    <Avatar name="Anna Berg" />
    <Avatar name="Somchai Dee" />
    <Avatar name="Lena Fuchs" />
    <Avatar name="Tom Hahn" />
    <Avatar name="Mia Koch" />
  </AvatarGroup>
</div>`}],Badge:[{id:`Subtle`,name:`Subtle (default)`,code:`import { Badge } from '@manora-ui/react';

<Badge variant="subtle">New</Badge>`,variant:`subtle`,isPlain:!0},{id:`Solid`,name:`Solid`,code:`import { Badge } from '@manora-ui/react';

<Badge variant="solid" color="primary">New</Badge>`,variant:`solid`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Badge } from '@manora-ui/react';

<Badge variant="outline" color="primary">New</Badge>`,variant:`outline`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Badge } from '@manora-ui/react';

<Badge variant="elevated" color="primary">New</Badge>`,variant:`elevated`,isPlain:!0},{id:`Inverted`,name:`Inverted`,code:`import { Badge } from '@manora-ui/react';

<Badge variant="inverted" color="primary">New</Badge>`,variant:`inverted`,isPlain:!0},{id:`Dot`,name:`Dot`,code:`import { Badge } from '@manora-ui/react';

<Badge variant="dot" color="primary">New</Badge>`,variant:`dot`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Badge } from '@manora-ui/react';

const colors = ['primary', 'neutral', 'success', 'warning', 'danger'] as const;

<div style={{ display: 'grid', gap: 16 }}>
  {(['subtle', 'solid', 'outline', 'elevated', 'inverted', 'dot'] as const).map((variant) => (
    <div key={variant} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {colors.map((color) => <Badge key={color} variant={variant} color={color}>{color}</Badge>)}
    </div>
  ))}
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    {(['none', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((radius) => (
      <Badge key={radius} radius={radius} color="primary">Radius {radius}</Badge>
    ))}
  </div>
</div>`}],Breadcrumb:[{id:`Plain`,name:`Plain (default)`,code:`import { Breadcrumb, BreadcrumbItem } from '@manora-ui/react';

const items = [
  <BreadcrumbItem key="home" href="#">Home</BreadcrumbItem>,
  <BreadcrumbItem key="recipes" href="#">Recipes</BreadcrumbItem>,
  <BreadcrumbItem key="pancakes" current>Pancakes</BreadcrumbItem>,
];

<Breadcrumb variant="plain">{items}</Breadcrumb>`,variant:`plain`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Breadcrumb, BreadcrumbItem } from '@manora-ui/react';

const items = [
  <BreadcrumbItem key="home" href="#">Home</BreadcrumbItem>,
  <BreadcrumbItem key="recipes" href="#">Recipes</BreadcrumbItem>,
  <BreadcrumbItem key="pancakes" current>Pancakes</BreadcrumbItem>,
];

<Breadcrumb variant="subtle">{items}</Breadcrumb>`,variant:`subtle`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Breadcrumb, BreadcrumbItem } from '@manora-ui/react';

const items = [
  <BreadcrumbItem key="home" href="#">Home</BreadcrumbItem>,
  <BreadcrumbItem key="recipes" href="#">Recipes</BreadcrumbItem>,
  <BreadcrumbItem key="pancakes" current>Pancakes</BreadcrumbItem>,
];

<Breadcrumb variant="outline">{items}</Breadcrumb>`,variant:`outline`,isPlain:!0},{id:`Pills`,name:`Pills`,code:`import { Breadcrumb, BreadcrumbItem } from '@manora-ui/react';

const items = [
  <BreadcrumbItem key="home" href="#">Home</BreadcrumbItem>,
  <BreadcrumbItem key="recipes" href="#">Recipes</BreadcrumbItem>,
  <BreadcrumbItem key="pancakes" current>Pancakes</BreadcrumbItem>,
];

<Breadcrumb variant="pills">{items}</Breadcrumb>`,variant:`pills`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Breadcrumb, BreadcrumbItem, Stack } from '@manora-ui/react';

const items = [
  <BreadcrumbItem key="home" href="#">Home</BreadcrumbItem>,
  <BreadcrumbItem key="recipes" href="#">Recipes</BreadcrumbItem>,
  <BreadcrumbItem key="pancakes" current>Pancakes</BreadcrumbItem>,
];

<Stack gap={5}>
  <Breadcrumb>{items}</Breadcrumb>
  <Breadcrumb label="Other separator" separator="›">{items}</Breadcrumb>
  <Breadcrumb label="Narrow" style={{ maxWidth: 160 }}>{items}</Breadcrumb>
</Stack>`},{id:`Designs`,name:`Designs`,code:`import { Breadcrumb, BreadcrumbItem, Stack } from '@manora-ui/react';

const items = [
  <BreadcrumbItem key="home" href="#">Home</BreadcrumbItem>,
  <BreadcrumbItem key="recipes" href="#">Recipes</BreadcrumbItem>,
  <BreadcrumbItem key="pancakes" current>Pancakes</BreadcrumbItem>,
];

<Stack gap={5}>
  {(['plain', 'subtle', 'outline', 'pills'] as const).map((variant) => (
    <Breadcrumb key={variant} label={variant} variant={variant}>{items}</Breadcrumb>
  ))}
</Stack>`}],Button:[{id:`Solid`,name:`Solid (default)`,code:`import { Button } from '@manora-ui/react';

<Button>Save changes</Button>`,variant:`solid`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Button } from '@manora-ui/react';

<Button variant="outline">Save changes</Button>`,variant:`outline`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { Button } from '@manora-ui/react';

<Button variant="ghost">Save changes</Button>`,variant:`ghost`,isPlain:!0},{id:`Link`,name:`Link`,code:`import { Button } from '@manora-ui/react';

<Button variant="link">Save changes</Button>`,variant:`link`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Button } from '@manora-ui/react';

<Button variant="subtle">Save changes</Button>`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Button } from '@manora-ui/react';

<Button variant="elevated">Save changes</Button>`,variant:`elevated`,isPlain:!0},{id:`Raised`,name:`Raised`,code:`import { Button } from '@manora-ui/react';

<Button variant="raised">Save changes</Button>`,variant:`raised`,isPlain:!0},{id:`Gradient`,name:`Gradient`,code:`import { Button } from '@manora-ui/react';

<Button variant="gradient">Save changes</Button>`,variant:`gradient`,isPlain:!0},{id:`Chip`,name:`Chip`,code:`import { Button } from '@manora-ui/react';

<Button variant="chip">Save changes</Button>`,variant:`chip`,isPlain:!0},{id:`Colors`,name:`Colors`,description:"Use `danger` for something that cannot be undone, and `neutral` for the less important button.",code:`import { Button, Wrap } from '@manora-ui/react';

<Wrap>
  <Button>Save</Button>
  <Button color="neutral">Cancel</Button>
  <Button color="danger">Delete</Button>
</Wrap>`},{id:`Pill`,name:`Pill`,code:`import { Button, Icon } from '@manora-ui/react';

const plus = <Icon size="sm"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
  <Button
    variant="pill"
    icon={<Icon><path d="M3 5h18v14H3zM3 7l9 6 9-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon>}
    count={12}
  >
    Inbox
  </Button>
  {(['primary', 'neutral', 'danger'] as const).map((color) => (
    <div key={color} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="pill" color={color} icon={plus} count={61}>Off</Button>
      <Button variant="pill" color={color} icon={plus} count={61} selected>Selected</Button>
      <Button variant="pill" color={color} disabled>Disabled</Button>
    </div>
  ))}
  <Button count={3}>Count, solid</Button>
  <Button variant="outline" icon={plus} iconPosition="start" count={3}>Icon first, outline</Button>
</div>`,variant:`pill`},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it. Move the sliders to adjust it.`,code:`import { useState } from 'react';
import { Button, Icon, Slider, Stack, Wrap } from '@manora-ui/react';
// Picture is only for this example.

const plus = <Icon size="sm"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

function Example() {
  const [blur, setBlur] = useState(10);
  const [opacity, setOpacity] = useState(0.45);
  const [tint, setTint] = useState(0.2);
  const glass = { blur, opacity, tint };
  const percent = (value: number) => \`\${Math.round(value * 100)}%\`;
  return (
    <Stack gap={5}>
      <Picture>
        <Button variant="glass" glass={glass}>Save changes</Button>
        <Wrap align="center">
          <Button variant="glass" glass={glass}>Primary</Button>
          <Button variant="glass" glass={glass} color="neutral">Neutral</Button>
          <Button variant="glass" glass={glass} color="danger">Danger</Button>
          <Button variant="glass" glass={glass} disabled>Disabled</Button>
          <Button variant="glass" glass={glass} size="sm">Small</Button>
          <Button variant="glass" glass={glass} size="lg" icon={plus}>Large</Button>
          <Button variant="glass" glass={glass} radius="md">Radius md</Button>
        </Wrap>
      </Picture>
      <Stack style={{ maxWidth: 320 }}>
        <Slider
          label="Blur" min={0} max={30} value={blur} showValue formatValue={(value) => \`\${value} px\`}
          onChange={(event) => setBlur(event.currentTarget.valueAsNumber)}
        />
        <Slider
          label="Opacity" min={0} max={1} step={0.05} value={opacity} showValue formatValue={percent}
          description="Below 45%, text can be hard to read on some pictures."
          onChange={(event) => setOpacity(event.currentTarget.valueAsNumber)}
        />
        <Slider
          label="Tint" min={0} max={1} step={0.05} value={tint} showValue formatValue={percent}
          description="Neutral has no tint."
          onChange={(event) => setTint(event.currentTarget.valueAsNumber)}
        />
      </Stack>
    </Stack>
  );
}`,variant:`glass`},{id:`Overview`,name:`Overview`,code:`import { Button, Icon, type ButtonProps } from '@manora-ui/react';
// Picture is only for this example.

const plus = <Icon size="sm"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

const row = (variant: ButtonProps['variant']) => (
  <div key={variant} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    <Button variant={variant}>Primary</Button>
    <Button variant={variant} color="neutral">Neutral</Button>
    <Button variant={variant} color="danger">Danger</Button>
    <Button variant={variant} disabled>Disabled</Button>
    <Button variant={variant} size="sm">Small</Button>
    <Button variant={variant} size="lg">Large</Button>
  </div>
);

<div style={{ display: 'grid', gap: 16 }}>
  {(['solid', 'outline', 'ghost', 'link', 'subtle', 'elevated', 'raised', 'gradient', 'chip', 'pill'] as const).map(row)}
  <Picture>{row('glass')}</Picture>
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    {(['none', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((radius) => (
      <Button key={radius} radius={radius}>Radius {radius}</Button>
    ))}
  </div>
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    <Button variant="chip" icon={plus}>Own icon</Button>
    <Button variant="chip" color="neutral" icon={plus}>Own icon</Button>
    <Button variant="chip" radius="md">Radius md</Button>
    <Button variant="chip" radius="none">Radius none</Button>
    <Button icon={plus}>Icon, solid</Button>
    <Button variant="outline" icon={plus}>Icon, outline</Button>
  </div>
</div>`}],ButtonGroup:[{id:`Separate`,name:`Separate (default)`,code:`import { Button, ButtonGroup } from '@manora-ui/react';

const buttons = [
  <Button key="day">Day</Button>,
  <Button key="week">Week</Button>,
  <Button key="month">Month</Button>,
];

<ButtonGroup aria-label="Period">{buttons}</ButtonGroup>`,variant:`separate`,isPlain:!0},{id:`Attached`,name:`Attached`,code:`import { Button, ButtonGroup } from '@manora-ui/react';

const buttons = [
  <Button key="day">Day</Button>,
  <Button key="week">Week</Button>,
  <Button key="month">Month</Button>,
];

<ButtonGroup aria-label="Period" attached>{buttons}</ButtonGroup>`},{id:`Vertical`,name:`Vertical`,code:`import { Button, ButtonGroup } from '@manora-ui/react';

const buttons = [
  <Button key="day">Day</Button>,
  <Button key="week">Week</Button>,
  <Button key="month">Month</Button>,
];

<ButtonGroup aria-label="Period" orientation="vertical">{buttons}</ButtonGroup>`},{id:`VerticalAttached`,name:`Vertical attached`,code:`import { Button, ButtonGroup } from '@manora-ui/react';

const buttons = [
  <Button key="day">Day</Button>,
  <Button key="week">Week</Button>,
  <Button key="month">Month</Button>,
];

<ButtonGroup aria-label="Period" orientation="vertical" attached>{buttons}</ButtonGroup>`},{id:`SplitButton`,name:`Split button`,code:`import { Button, ButtonGroup, Icon, IconButton, Menu, MenuItem } from '@manora-ui/react';

const more = <Icon><path d="M4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4z" /></Icon>;

<ButtonGroup attached aria-label="Save">
  <Button>Save</Button>
  <Menu trigger={<IconButton label="More ways to save" icon={more} />} placement="bottom-end">
    <MenuItem>Save as a copy</MenuItem>
    <MenuItem>Save and close</MenuItem>
  </Menu>
</ButtonGroup>`},{id:`Pill`,name:`Pill`,description:`Click to select.`,code:`import { useState } from 'react';
import { Button, ButtonGroup, Icon, IconButton, Stack } from '@manora-ui/react';

const sections = [
  { name: 'Inbox', count: 12, icon: <Icon><path d="M3 5h18v14H3zM3 7l9 6 9-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon> },
  { name: 'Drafts', count: 0, icon: <Icon><path d="M4 20l1-4L16 5l3 3L8 19z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon> },
  { name: 'Sent', count: 74, icon: <Icon><path d="M3 11l18-8-7 18-3-7zM11 14L21 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon> },
];

function Example() {
  const [selected, setSelected] = useState('Inbox');
  const items = sections.map(({ name, count, icon }) => (
    <Button key={name} icon={icon} count={count} selected={selected === name} onClick={() => setSelected(name)}>{name}</Button>
  ));
  const iconItems = sections.map(({ name, icon }) => (
    <IconButton key={name} label={name} icon={icon} selected={selected === name} onClick={() => setSelected(name)} />
  ));
  return (
    <Stack gap={5} align="start">
      <ButtonGroup variant="pill" aria-label="Section">{items}</ButtonGroup>
      <ButtonGroup variant="pill" size="sm" aria-label="Small">{items}</ButtonGroup>
      <ButtonGroup variant="pill" size="lg" aria-label="Large">{items}</ButtonGroup>
      <ButtonGroup variant="pill" color="neutral" aria-label="Neutral">{items}</ButtonGroup>
      <ButtonGroup variant="pill" color="danger" aria-label="Danger">{items}</ButtonGroup>
      <ButtonGroup variant="pill" radius="md" aria-label="Radius md">{items}</ButtonGroup>
      <ButtonGroup variant="pill" aria-label="Icons">{iconItems}</ButtonGroup>
      <ButtonGroup variant="pill" orientation="vertical" aria-label="Vertical">{items}</ButtonGroup>
    </Stack>
  );
}`,variant:`pill`},{id:`Glass`,name:`Glass`,description:"Glass needs something behind it. Change `glass` in the controls to adjust the first one.",code:`import { Button, ButtonGroup, Icon, IconButton } from '@manora-ui/react';
// Picture is only for this example.

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

const minus = <Icon><path d="M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

const buttons = [
  <Button key="day">Day</Button>,
  <Button key="week">Week</Button>,
  <Button key="month">Month</Button>,
];

<Picture>
  <ButtonGroup
    aria-label="Period"
    variant="glass"
    glass={{ blur: 10, opacity: 0.45, tint: 0.2 }}
  >
    {buttons}
  </ButtonGroup>
  <ButtonGroup variant="glass" color="neutral" attached aria-label="Attached">{buttons}</ButtonGroup>
  <ButtonGroup variant="glass" color="neutral" size="lg" attached aria-label="Zoom">
    <IconButton label="Zoom out" icon={minus} />
    <IconButton label="Zoom in" icon={plus} />
  </ButtonGroup>
</Picture>`,variant:`glass`},{id:`Overview`,name:`Overview`,code:`import {
  Button,
  ButtonGroup,
  Icon,
  IconButton,
  Stack,
  Wrap,
  type ButtonGroupProps,
} from '@manora-ui/react';
// Picture is only for this example.

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

const minus = <Icon><path d="M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

const buttons = [
  <Button key="day">Day</Button>,
  <Button key="week">Week</Button>,
  <Button key="month">Month</Button>,
];

const row = (variant: ButtonGroupProps['variant']) => (
  <Wrap key={variant} gap={6}>
    <ButtonGroup variant={variant} aria-label={\`\${variant}, separate\`}>{buttons}</ButtonGroup>
    <ButtonGroup variant={variant} attached aria-label={\`\${variant}, attached\`}>{buttons}</ButtonGroup>
    <ButtonGroup variant={variant} color="neutral" attached aria-label={\`\${variant}, icons\`}>
      <IconButton label="Zoom out" icon={minus} />
      <IconButton label="Zoom in" icon={plus} />
    </ButtonGroup>
  </Wrap>
);

<Stack gap={5}>
  {(['solid', 'outline', 'ghost', 'link', 'subtle', 'elevated', 'raised', 'gradient', 'chip', 'pill'] as const).map(row)}
  <Picture>{row('glass')}</Picture>
  <Wrap gap={6}>
    <ButtonGroup attached radius="full" aria-label="Round">{buttons}</ButtonGroup>
    <ButtonGroup attached radius={20} variant="outline" aria-label="Radius 20">{buttons}</ButtonGroup>
    <ButtonGroup attached size="sm" aria-label="Small">{buttons}</ButtonGroup>
    <ButtonGroup attached size="lg" aria-label="Large">{buttons}</ButtonGroup>
    <ButtonGroup attached disabled aria-label="Disabled">{buttons}</ButtonGroup>
  </Wrap>
</Stack>`}],Card:[{id:`Elevated`,name:`Elevated (default)`,code:`import { Card, CardBody, CardHeader } from '@manora-ui/react';

<Card variant="elevated">
  {[<CardHeader key="h">Pancakes</CardHeader>, <CardBody key="b">Ready in 20 minutes</CardBody>]}
</Card>`,variant:`elevated`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Card, CardBody, CardHeader } from '@manora-ui/react';

<Card variant="outline">
  {[<CardHeader key="h">Pancakes</CardHeader>, <CardBody key="b">Ready in 20 minutes</CardBody>]}
</Card>`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { Card, CardBody, CardHeader } from '@manora-ui/react';

<Card variant="filled">
  {[<CardHeader key="h">Pancakes</CardHeader>, <CardBody key="b">Ready in 20 minutes</CardBody>]}
</Card>`,variant:`filled`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Card, CardBody, CardHeader } from '@manora-ui/react';

<Card variant="subtle">
  {[<CardHeader key="h">Pancakes</CardHeader>, <CardBody key="b">Ready in 20 minutes</CardBody>]}
</Card>`,variant:`subtle`,isPlain:!0},{id:`LeftAccent`,name:`Left accent`,code:`import { Card, CardBody, CardHeader } from '@manora-ui/react';

<Card variant="left-accent">
  {[<CardHeader key="h">Pancakes</CardHeader>, <CardBody key="b">Ready in 20 minutes</CardBody>]}
</Card>`,variant:`left-accent`,isPlain:!0},{id:`TopAccent`,name:`Top accent`,code:`import { Card, CardBody, CardHeader } from '@manora-ui/react';

<Card variant="top-accent">
  {[<CardHeader key="h">Pancakes</CardHeader>, <CardBody key="b">Ready in 20 minutes</CardBody>]}
</Card>`,variant:`top-accent`,isPlain:!0},{id:`Gradient`,name:`Gradient`,code:`import { Card, CardBody, CardHeader } from '@manora-ui/react';

<Card variant="gradient">
  {[<CardHeader key="h">Pancakes</CardHeader>, <CardBody key="b">Ready in 20 minutes</CardBody>]}
</Card>`,variant:`gradient`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Button, Card, CardBody, CardFooter, CardHeader } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
  {(['elevated', 'outline', 'filled'] as const).map((variant) => (
    <Card key={variant} variant={variant}>
      <CardHeader>{variant}</CardHeader>
      <CardBody>Ready in 20 minutes, for two people.</CardBody>
      <CardFooter><Button size="sm">Open</Button></CardFooter>
    </Card>
  ))}
  {(['subtle', 'left-accent', 'top-accent', 'gradient'] as const).flatMap((variant) => (
    (['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
      <Card key={variant + color} variant={variant} color={color}>
        <CardHeader>{variant}, {color}</CardHeader>
        <CardBody>Ready in 20 minutes, for two people.</CardBody>
      </Card>
    ))
  ))}
  {(['none', 'sm', 'md', 'lg', 'xl', 20] as const).map((radius) => (
    <Card key={radius} radius={radius}><CardBody>Radius {radius}</CardBody></Card>
  ))}
  <Card size="sm"><CardBody>Small, body only</CardBody></Card>
  <Card size="lg"><CardBody>Large, body only</CardBody></Card>
</div>`}],Chart:[{id:`Lines`,name:`Lines`,code:`import { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Chart, chartColor, ChartLegend, ChartTooltip } from '@manora-ui/react';

const hours = Array.from({ length: 25 }, (_, hour) => ({
  hour,
  today: Math.round(190 + 130 * Math.sin((hour - 9) / 3.8) + (hour % 3) * 9),
  yesterday: Math.round(170 + 100 * Math.sin((hour - 8) / 3.8) + (hour % 4) * 6),
  messages: Math.round(520 + 640 * Math.exp(-((hour - 13) ** 2) / 14) + (hour % 4) * 18),
  open: (hour >= 8 && hour < 12) || (hour >= 14 && hour < 18) ? 1 : 0,
}));

const time = (hour: number) => \`\${String(hour).padStart(2, '0')}:00\`;

const timeAxis = {
  dataKey: 'hour', type: 'number', domain: [0, 24], ticks: [0, 4, 8, 12, 16, 20, 24], tickFormatter: time, tickLine: false,
} as const;

const valueAxis = { width: 44, axisLine: false, tickLine: false } as const;

const line = { strokeWidth: 2, dot: false, strokeLinecap: 'round' } as const;

function Visitors({ toggle = false }: { toggle?: boolean }) {
  const [hidden, setHidden] = useState<string[]>([]);
  const onToggle = (key: string) =>
    setHidden(hidden.includes(key) ? hidden.filter((other) => other !== key) : [...hidden, key]);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={hours} margin={{ top: 8, right: 16 }}>
        <CartesianGrid vertical={false} />
        <XAxis {...timeAxis} />
        <YAxis {...valueAxis} domain={[0, 400]} />
        <Tooltip content={<ChartTooltip />} labelFormatter={(hour) => time(Number(hour))} />
        <Legend content={<ChartLegend onToggle={toggle ? onToggle : undefined} />} />
        <Line {...line} dataKey="today" name="Today" type="monotone" stroke={chartColor(1)} hide={hidden.includes('today')} />
        <Line {...line} dataKey="yesterday" name="Yesterday" type="monotone" stroke={chartColor(2)} strokeDasharray="6 4" strokeLinecap="butt" hide={hidden.includes('yesterday')} />
      </LineChart>
    </ResponsiveContainer>
  );
}

<Chart title="Visitors per hour" description="Our website, today (example data)">
  <Visitors />
</Chart>`},{id:`HideLines`,name:`Hide lines`,code:`import { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Chart, chartColor, ChartLegend, ChartTooltip } from '@manora-ui/react';

const hours = Array.from({ length: 25 }, (_, hour) => ({
  hour,
  today: Math.round(190 + 130 * Math.sin((hour - 9) / 3.8) + (hour % 3) * 9),
  yesterday: Math.round(170 + 100 * Math.sin((hour - 8) / 3.8) + (hour % 4) * 6),
  messages: Math.round(520 + 640 * Math.exp(-((hour - 13) ** 2) / 14) + (hour % 4) * 18),
  open: (hour >= 8 && hour < 12) || (hour >= 14 && hour < 18) ? 1 : 0,
}));

const time = (hour: number) => \`\${String(hour).padStart(2, '0')}:00\`;

const timeAxis = {
  dataKey: 'hour', type: 'number', domain: [0, 24], ticks: [0, 4, 8, 12, 16, 20, 24], tickFormatter: time, tickLine: false,
} as const;

const valueAxis = { width: 44, axisLine: false, tickLine: false } as const;

const line = { strokeWidth: 2, dot: false, strokeLinecap: 'round' } as const;

function Visitors({ toggle = false }: { toggle?: boolean }) {
  const [hidden, setHidden] = useState<string[]>([]);
  const onToggle = (key: string) =>
    setHidden(hidden.includes(key) ? hidden.filter((other) => other !== key) : [...hidden, key]);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={hours} margin={{ top: 8, right: 16 }}>
        <CartesianGrid vertical={false} />
        <XAxis {...timeAxis} />
        <YAxis {...valueAxis} domain={[0, 400]} />
        <Tooltip content={<ChartTooltip />} labelFormatter={(hour) => time(Number(hour))} />
        <Legend content={<ChartLegend onToggle={toggle ? onToggle : undefined} />} />
        <Line {...line} dataKey="today" name="Today" type="monotone" stroke={chartColor(1)} hide={hidden.includes('today')} />
        <Line {...line} dataKey="yesterday" name="Yesterday" type="monotone" stroke={chartColor(2)} strokeDasharray="6 4" strokeLinecap="butt" hide={hidden.includes('yesterday')} />
      </LineChart>
    </ResponsiveContainer>
  );
}

<Chart
  title="Visitors per hour"
  description="Click a name to hide its line (example data)"
>
  <Visitors toggle />
</Chart>`},{id:`AreaWithLimit`,name:`Area with limit`,code:`import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Chart, chartColor, ChartTooltip } from '@manora-ui/react';

const hours = Array.from({ length: 25 }, (_, hour) => ({
  hour,
  today: Math.round(190 + 130 * Math.sin((hour - 9) / 3.8) + (hour % 3) * 9),
  yesterday: Math.round(170 + 100 * Math.sin((hour - 8) / 3.8) + (hour % 4) * 6),
  messages: Math.round(520 + 640 * Math.exp(-((hour - 13) ** 2) / 14) + (hour % 4) * 18),
  open: (hour >= 8 && hour < 12) || (hour >= 14 && hour < 18) ? 1 : 0,
}));

const time = (hour: number) => \`\${String(hour).padStart(2, '0')}:00\`;

const timeAxis = {
  dataKey: 'hour', type: 'number', domain: [0, 24], ticks: [0, 4, 8, 12, 16, 20, 24], tickFormatter: time, tickLine: false,
} as const;

const valueAxis = { width: 44, axisLine: false, tickLine: false } as const;

const messages = (
  <ResponsiveContainer width="100%" height="100%">
    <AreaChart data={hours} margin={{ top: 8, right: 16 }}>
      <CartesianGrid vertical={false} />
      <XAxis {...timeAxis} />
      <YAxis {...valueAxis} domain={[0, 1600]} ticks={[0, 400, 800, 1200, 1600]} />
      <Tooltip content={<ChartTooltip />} labelFormatter={(hour) => time(Number(hour))} />
      <ReferenceLine y={1000} label={{ value: 'Limit 1,000', position: 'insideTopLeft' }} />
      <Area dataKey="messages" name="Messages" type="monotone" stroke={chartColor(2)} strokeWidth={2} fill={chartColor(2)} fillOpacity={0.12} />
    </AreaChart>
  </ResponsiveContainer>
);

<Chart title="Messages per hour" description="Our website, today (example data)">
  {messages}
</Chart>`},{id:`Steps`,name:`Steps`,code:`import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Chart, chartColor, ChartTooltip } from '@manora-ui/react';

const hours = Array.from({ length: 25 }, (_, hour) => ({
  hour,
  today: Math.round(190 + 130 * Math.sin((hour - 9) / 3.8) + (hour % 3) * 9),
  yesterday: Math.round(170 + 100 * Math.sin((hour - 8) / 3.8) + (hour % 4) * 6),
  messages: Math.round(520 + 640 * Math.exp(-((hour - 13) ** 2) / 14) + (hour % 4) * 18),
  open: (hour >= 8 && hour < 12) || (hour >= 14 && hour < 18) ? 1 : 0,
}));

const time = (hour: number) => \`\${String(hour).padStart(2, '0')}:00\`;

const timeAxis = {
  dataKey: 'hour', type: 'number', domain: [0, 24], ticks: [0, 4, 8, 12, 16, 20, 24], tickFormatter: time, tickLine: false,
} as const;

const valueAxis = { width: 44, axisLine: false, tickLine: false } as const;

const openingHours = (
  <ResponsiveContainer width="100%" height="100%">
    <AreaChart data={hours} margin={{ top: 8, right: 16 }}>
      <XAxis {...timeAxis} />
      <YAxis {...valueAxis} width={60} ticks={[0, 1]} tickFormatter={(value) => (value ? 'Open' : 'Closed')} />
      <Tooltip content={<ChartTooltip />} labelFormatter={(hour) => time(Number(hour))} formatter={(value) => (value ? 'Open' : 'Closed')} />
      <Area dataKey="open" name="Shop" type="stepAfter" stroke={chartColor(4)} strokeWidth={2} fill={chartColor(4)} fillOpacity={0.12} />
    </AreaChart>
  </ResponsiveContainer>
);

<Chart
  title="Opening hours"
  description="Our website, today (example data)"
  height={130}
>
  {openingHours}
</Chart>`},{id:`Bars`,name:`Bars`,code:`import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Chart, chartColor, ChartLegend, ChartTooltip } from '@manora-ui/react';

const days = [
  { day: 'Mon', walking: 42, cycling: 14, swimming: 9 },
  { day: 'Tue', walking: 38, cycling: 15, swimming: 8 },
  { day: 'Wed', walking: 45, cycling: 13, swimming: 11 },
  { day: 'Thu', walking: 31, cycling: 16, swimming: 9 },
  { day: 'Fri', walking: 28, cycling: 12, swimming: 7 },
  { day: 'Sat', walking: 17, cycling: 6, swimming: 4 },
  { day: 'Sun', walking: 16, cycling: 5, swimming: 4 },
];

const valueAxis = { width: 44, axisLine: false, tickLine: false } as const;

const week = (stacked: boolean) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={days} margin={{ top: 8, right: 16 }} barGap={2}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="day" tickLine={false} />
      <YAxis {...valueAxis} />
      <Tooltip content={<ChartTooltip />} />
      {stacked && <Legend content={<ChartLegend />} />}
      {/* The line around the parts is a gap between them. */}
      <Bar dataKey="walking" name="Walking" unit="min" fill={chartColor(1)} maxBarSize={24} {...(stacked ? { stackId: 'all', stroke: 'var(--manora-color-surface)', strokeWidth: 2 } : { radius: [4, 4, 0, 0] })} />
      {stacked && <Bar dataKey="cycling" name="Cycling" unit="min" stackId="all" fill={chartColor(2)} maxBarSize={24} stroke="var(--manora-color-surface)" strokeWidth={2} />}
      {stacked && <Bar dataKey="swimming" name="Swimming" unit="min" stackId="all" fill={chartColor(3)} maxBarSize={24} stroke="var(--manora-color-surface)" strokeWidth={2} />}
    </BarChart>
  </ResponsiveContainer>
);

<Chart title="Walking in minutes" description="This week (example data)">
  {week(false)}
</Chart>`},{id:`StackedBars`,name:`Stacked bars`,code:`import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Chart, chartColor, ChartLegend, ChartTooltip } from '@manora-ui/react';

const days = [
  { day: 'Mon', walking: 42, cycling: 14, swimming: 9 },
  { day: 'Tue', walking: 38, cycling: 15, swimming: 8 },
  { day: 'Wed', walking: 45, cycling: 13, swimming: 11 },
  { day: 'Thu', walking: 31, cycling: 16, swimming: 9 },
  { day: 'Fri', walking: 28, cycling: 12, swimming: 7 },
  { day: 'Sat', walking: 17, cycling: 6, swimming: 4 },
  { day: 'Sun', walking: 16, cycling: 5, swimming: 4 },
];

const valueAxis = { width: 44, axisLine: false, tickLine: false } as const;

const week = (stacked: boolean) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={days} margin={{ top: 8, right: 16 }} barGap={2}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="day" tickLine={false} />
      <YAxis {...valueAxis} />
      <Tooltip content={<ChartTooltip />} />
      {stacked && <Legend content={<ChartLegend />} />}
      {/* The line around the parts is a gap between them. */}
      <Bar dataKey="walking" name="Walking" unit="min" fill={chartColor(1)} maxBarSize={24} {...(stacked ? { stackId: 'all', stroke: 'var(--manora-color-surface)', strokeWidth: 2 } : { radius: [4, 4, 0, 0] })} />
      {stacked && <Bar dataKey="cycling" name="Cycling" unit="min" stackId="all" fill={chartColor(2)} maxBarSize={24} stroke="var(--manora-color-surface)" strokeWidth={2} />}
      {stacked && <Bar dataKey="swimming" name="Swimming" unit="min" stackId="all" fill={chartColor(3)} maxBarSize={24} stroke="var(--manora-color-surface)" strokeWidth={2} />}
    </BarChart>
  </ResponsiveContainer>
);

<Chart title="Exercise in minutes" description="This week (example data)">
  {week(true)}
</Chart>`},{id:`WithTable`,name:`With table`,code:`import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Chart, chartColor, ChartLegend, ChartTooltip, Table } from '@manora-ui/react';

const days = [
  { day: 'Mon', walking: 42, cycling: 14, swimming: 9 },
  { day: 'Tue', walking: 38, cycling: 15, swimming: 8 },
  { day: 'Wed', walking: 45, cycling: 13, swimming: 11 },
  { day: 'Thu', walking: 31, cycling: 16, swimming: 9 },
  { day: 'Fri', walking: 28, cycling: 12, swimming: 7 },
  { day: 'Sat', walking: 17, cycling: 6, swimming: 4 },
  { day: 'Sun', walking: 16, cycling: 5, swimming: 4 },
];

const valueAxis = { width: 44, axisLine: false, tickLine: false } as const;

const week = (stacked: boolean) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={days} margin={{ top: 8, right: 16 }} barGap={2}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="day" tickLine={false} />
      <YAxis {...valueAxis} />
      <Tooltip content={<ChartTooltip />} />
      {stacked && <Legend content={<ChartLegend />} />}
      {/* The line around the parts is a gap between them. */}
      <Bar dataKey="walking" name="Walking" unit="min" fill={chartColor(1)} maxBarSize={24} {...(stacked ? { stackId: 'all', stroke: 'var(--manora-color-surface)', strokeWidth: 2 } : { radius: [4, 4, 0, 0] })} />
      {stacked && <Bar dataKey="cycling" name="Cycling" unit="min" stackId="all" fill={chartColor(2)} maxBarSize={24} stroke="var(--manora-color-surface)" strokeWidth={2} />}
      {stacked && <Bar dataKey="swimming" name="Swimming" unit="min" stackId="all" fill={chartColor(3)} maxBarSize={24} stroke="var(--manora-color-surface)" strokeWidth={2} />}
    </BarChart>
  </ResponsiveContainer>
);

<Chart
  title="Exercise in minutes"
  description="This week (example data)"
  table={(
    <Table caption="Exercise in minutes" hideCaption size="sm">
      <thead><tr><th>Day</th><th data-numeric>Walking</th><th data-numeric>Cycling</th><th data-numeric>Swimming</th></tr></thead>
      <tbody>
        {days.map((day) => (
          <tr key={day.day}>
            <td>{day.day}</td><td data-numeric>{day.walking}</td><td data-numeric>{day.cycling}</td><td data-numeric>{day.swimming}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )}
>
  {week(true)}
</Chart>`},{id:`Loading`,name:`Loading`,code:`import { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Chart, chartColor, ChartLegend, ChartTooltip } from '@manora-ui/react';

const hours = Array.from({ length: 25 }, (_, hour) => ({
  hour,
  today: Math.round(190 + 130 * Math.sin((hour - 9) / 3.8) + (hour % 3) * 9),
  yesterday: Math.round(170 + 100 * Math.sin((hour - 8) / 3.8) + (hour % 4) * 6),
  messages: Math.round(520 + 640 * Math.exp(-((hour - 13) ** 2) / 14) + (hour % 4) * 18),
  open: (hour >= 8 && hour < 12) || (hour >= 14 && hour < 18) ? 1 : 0,
}));

const time = (hour: number) => \`\${String(hour).padStart(2, '0')}:00\`;

const timeAxis = {
  dataKey: 'hour', type: 'number', domain: [0, 24], ticks: [0, 4, 8, 12, 16, 20, 24], tickFormatter: time, tickLine: false,
} as const;

const valueAxis = { width: 44, axisLine: false, tickLine: false } as const;

const line = { strokeWidth: 2, dot: false, strokeLinecap: 'round' } as const;

function Visitors({ toggle = false }: { toggle?: boolean }) {
  const [hidden, setHidden] = useState<string[]>([]);
  const onToggle = (key: string) =>
    setHidden(hidden.includes(key) ? hidden.filter((other) => other !== key) : [...hidden, key]);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={hours} margin={{ top: 8, right: 16 }}>
        <CartesianGrid vertical={false} />
        <XAxis {...timeAxis} />
        <YAxis {...valueAxis} domain={[0, 400]} />
        <Tooltip content={<ChartTooltip />} labelFormatter={(hour) => time(Number(hour))} />
        <Legend content={<ChartLegend onToggle={toggle ? onToggle : undefined} />} />
        <Line {...line} dataKey="today" name="Today" type="monotone" stroke={chartColor(1)} hide={hidden.includes('today')} />
        <Line {...line} dataKey="yesterday" name="Yesterday" type="monotone" stroke={chartColor(2)} strokeDasharray="6 4" strokeLinecap="butt" hide={hidden.includes('yesterday')} />
      </LineChart>
    </ResponsiveContainer>
  );
}

<Chart
  title="Visitors per hour"
  description="Our website, today (example data)"
  loading
>
  <Visitors />
</Chart>`},{id:`Colors`,name:`Colors`,code:`import { Chart, chartColor, Stack } from '@manora-ui/react';

<Stack>
  {([1, 2, 3, 4, 5, 6] as const).map((number) => (
    <div key={number} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ width: 120, height: 24, borderRadius: 4, background: chartColor(number) }} />
      <code>chartColor({number})</code>
    </div>
  ))}
</Stack>`}],Checkbox:[{id:`Solid`,name:`Solid (default)`,code:`import { Checkbox } from '@manora-ui/react';

<Checkbox label="Send me updates" variant="solid" defaultChecked />`,variant:`solid`},{id:`Subtle`,name:`Subtle`,code:`import { Checkbox } from '@manora-ui/react';

<Checkbox label="Send me updates" variant="subtle" defaultChecked />`,variant:`subtle`},{id:`Outline`,name:`Outline`,code:`import { Checkbox } from '@manora-ui/react';

<Checkbox label="Send me updates" variant="outline" defaultChecked />`,variant:`outline`},{id:`Overview`,name:`Overview`,code:`import { Checkbox, CheckboxGroup } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Checkbox label="Small" size="sm" defaultChecked />
  <Checkbox label="Medium" defaultChecked />
  <Checkbox label="Large" size="lg" defaultChecked />
  <Checkbox label="Required" required description="Help text" defaultChecked />
  <Checkbox label="Error" error="What went wrong" description="Help text" defaultChecked />
  <Checkbox label="Disabled" disabled defaultChecked />
  <Checkbox label="Not checked" />
  <Checkbox label="Some selected" indeterminate />
  <CheckboxGroup label="Vertical group" defaultValue={['mon']} description="Help text">
    <Checkbox label="Monday" value="mon" />
    <Checkbox label="Tuesday" value="tue" description="Help text for one box" />
  </CheckboxGroup>
  <CheckboxGroup label="Horizontal group" orientation="horizontal" error="Pick at least one">
    <Checkbox label="Monday" value="mon" />
    <Checkbox label="Tuesday" value="tue" />
  </CheckboxGroup>
</div>`},{id:`Designs`,name:`Designs`,code:`import { Checkbox } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
  {(['solid', 'subtle', 'outline'] as const).map((variant) => (
    <div key={variant} style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => <Checkbox key={color} label={color} variant={variant} color={color} defaultChecked />)}
    </div>
  ))}
  <Checkbox boxed label="Boxed" description="The whole box can be clicked." defaultChecked />
  <Checkbox boxed label="Boxed, off" description="The whole box can be clicked." />
  <Checkbox boxed variant="outline" color="danger" label="Boxed, outline" defaultChecked />
</div>`}],Code:[{id:`Solid`,name:`Solid (default)`,code:`import { Code } from '@manora-ui/react';

<Code variant="solid">pnpm dev</Code>`,variant:`solid`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Code } from '@manora-ui/react';

<Code variant="subtle" color="primary">pnpm dev</Code>`,variant:`subtle`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Code } from '@manora-ui/react';

<Code variant="outline" color="primary">pnpm dev</Code>`,variant:`outline`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Code } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 400 }}>
  <p style={{ margin: 0 }}>Run <Code>pnpm install</Code> first.</p>
  <pre style={{ margin: 0 }}><Code>{'pnpm install\\npnpm dev'}</Code></pre>
</div>`},{id:`Designs`,name:`Designs`,code:`import { Code } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
  {(['solid', 'subtle', 'outline'] as const).map((variant) => (
    <div key={variant} style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => <Code key={color} variant={variant} color={color}>{color}</Code>)}
    </div>
  ))}
  <pre style={{ margin: 0 }}><Code variant="outline">{'pnpm install\\npnpm dev'}</Code></pre>
</div>`}],Combobox:[{id:`Outline`,name:`Outline (default)`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="outline"
/>`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="filled"
/>`,variant:`filled`,isPlain:!0},{id:`Flushed`,name:`Flushed`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="flushed"
/>`,variant:`flushed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="subtle"
/>`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="elevated"
/>`,variant:`elevated`,isPlain:!0},{id:`Inset`,name:`Inset`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="inset"
/>`,variant:`inset`,isPlain:!0},{id:`Floating`,name:`Floating`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="floating"
/>`,variant:`floating`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="ghost"
/>`,variant:`ghost`,isPlain:!0},{id:`Accent`,name:`Accent`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="accent"
/>`,variant:`accent`,isPlain:!0},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it.`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';
// Picture is only for this example.

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Picture><Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  variant="glass"
/></Picture>`,variant:`glass`},{id:`Round`,name:`Round`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<Combobox
  label="Country"
  placeholder="Search a country"
  options={countries}
  style={{ maxWidth: 320 }}
  radius="full"
  defaultValue="th"
/>`},{id:`Groups`,name:`Groups`,code:`import { Combobox } from '@manora-ui/react';

<Combobox
  label="Country"
  placeholder="Search a country"
  options={[
    { value: 'fr', label: 'France', group: 'Europe' },
    { value: 'de', label: 'Germany', group: 'Europe' },
    { value: 'jp', label: 'Japan', group: 'Asia' },
    { value: 'th', label: 'Thailand', group: 'Asia' },
    { value: 'br', label: 'Brazil', group: 'South America' },
  ]}
  style={{ maxWidth: 320 }}
/>`},{id:`Descriptions`,name:`Descriptions`,code:`import { Combobox } from '@manora-ui/react';

<Combobox
  label="City"
  placeholder="City or country"
  options={[
    { value: '1', label: 'Bangkok', description: 'Thailand', icon: '🇹🇭' },
    { value: '2', label: 'Berlin', description: 'Germany', icon: '🇩🇪' },
    { value: '3', label: 'Paris', description: 'France', icon: '🇫🇷' },
    { value: '4', label: 'Tokyo', description: 'Japan', icon: '🇯🇵' },
  ]}
  style={{ maxWidth: 320 }}
/>`},{id:`German`,name:`German`,code:`import { Combobox } from '@manora-ui/react';

<Combobox
  label="Land"
  placeholder="Land suchen"
  options={['Deutschland', 'Frankreich', 'Japan', 'Österreich', 'Schweiz', 'Thailand']}
  style={{ maxWidth: 320 }}
  locale="de-DE"
/>`},{id:`Multiple`,name:`Multiple`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Combobox label="Empty" multiple placeholder="Search countries" options={countries} />
  <Combobox label="Small" multiple size="sm" options={countries} defaultValue={['de', 'th']} />
  <Combobox label="Medium" multiple options={countries} defaultValue={['de', 'jp', 'th', 'fr']} />
  <Combobox label="Large" multiple size="lg" options={countries} defaultValue={['de', 'th']} />
  <Combobox label="Filled" multiple variant="filled" options={countries} defaultValue={['de', 'th']} />
  <Combobox label="Flushed" multiple variant="flushed" options={countries} defaultValue={['de', 'th']} />
  <Combobox label="Round" multiple radius="full" options={countries} defaultValue={['de', 'jp', 'th']} />
  <Combobox label="Error" multiple error="What went wrong" options={countries} defaultValue={['de']} />
  <Combobox label="Disabled" multiple disabled options={countries} defaultValue={['de', 'th']} />
</div>`},{id:`LongList`,name:`Long list`,code:`import { Combobox } from '@manora-ui/react';

<Combobox
  label="Country"
  placeholder="Search a country"
  options={Array.from({ length: 300 }, (_, i) => \`Item \${i + 1}\`)}
  style={{ maxWidth: 320 }}
  defaultValue="Item 120"
/>`},{id:`Overview`,name:`Overview`,code:`import { Combobox, type ComboboxOption } from '@manora-ui/react';

const countries: ComboboxOption[] = [
  { value: 'at', label: 'Austria' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy', disabled: true },
  { value: 'jp', label: 'Japan' },
  { value: 'es', label: 'Spain' },
  { value: 'th', label: 'Thailand' },
  { value: 'gb', label: 'United Kingdom' },
];

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Combobox label="Empty" placeholder="Search a country" options={countries} />
  <Combobox label="Small" size="sm" options={countries} defaultValue="de" />
  <Combobox label="Medium" options={countries} defaultValue="de" />
  <Combobox label="Large" size="lg" options={countries} defaultValue="de" />
  <Combobox label="Required" required description="Help text" options={countries} defaultValue="de" />
  <Combobox label="Error" error="What went wrong" description="Help text" options={countries} />
  <Combobox label="Disabled" disabled options={countries} defaultValue="de" />
</div>`}],CommandPalette:[{id:`Subtle`,name:`Subtle (default)`,code:`import { useState } from 'react';
import {
  Button,
  CommandPalette,
  Icon,
  Stack,
  Text,
  type Command,
  type CommandPaletteProps,
} from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const book = <Icon {...stroke}><path d="M5 4h14v16H5zM9 4v16" /></Icon>;

const plus = <Icon {...stroke}><path d="M12 5v14M5 12h14" /></Icon>;

const moon = <Icon {...stroke}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></Icon>;

const commands: Command[] = [
  { id: 'home', label: 'Home', group: 'Pages', icon: home },
  { id: 'recipes', label: 'Recipes', description: 'Everything you have saved', group: 'Pages', icon: book },
  { id: 'list', label: 'Shopping list', group: 'Pages', icon: book, keywords: ['groceries', 'buy'] },
  { id: 'new', label: 'New recipe', group: 'Actions', icon: plus, shortcut: ['⌘', 'E'] },
  { id: 'dark', label: 'Use the dark theme', group: 'Actions', icon: moon, keywords: ['night', 'color'] },
  { id: 'print', label: 'Print', description: 'Open a recipe first', group: 'Actions', disabled: true },
];

function Example({ items = commands, ...props }: Partial<CommandPaletteProps> & { items?: Command[] }) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState('nothing yet');
  return (
    <Stack align="start">
      <Button onClick={() => setOpen(true)}>Search</Button>
      <Text>You chose: {chosen}</Text>
      <CommandPalette
        {...props} open={open} onClose={() => setOpen(false)}
        // In your app, \`onSelect\` opens a page or runs an action.
        commands={items.map((command) => ({ ...command, onSelect: () => setChosen(command.label) }))}
      />
    </Stack>
  );
}

<Example variant="subtle" />`,variant:`subtle`},{id:`Solid`,name:`Solid`,code:`import { useState } from 'react';
import {
  Button,
  CommandPalette,
  Icon,
  Stack,
  Text,
  type Command,
  type CommandPaletteProps,
} from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const book = <Icon {...stroke}><path d="M5 4h14v16H5zM9 4v16" /></Icon>;

const plus = <Icon {...stroke}><path d="M12 5v14M5 12h14" /></Icon>;

const moon = <Icon {...stroke}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></Icon>;

const commands: Command[] = [
  { id: 'home', label: 'Home', group: 'Pages', icon: home },
  { id: 'recipes', label: 'Recipes', description: 'Everything you have saved', group: 'Pages', icon: book },
  { id: 'list', label: 'Shopping list', group: 'Pages', icon: book, keywords: ['groceries', 'buy'] },
  { id: 'new', label: 'New recipe', group: 'Actions', icon: plus, shortcut: ['⌘', 'E'] },
  { id: 'dark', label: 'Use the dark theme', group: 'Actions', icon: moon, keywords: ['night', 'color'] },
  { id: 'print', label: 'Print', description: 'Open a recipe first', group: 'Actions', disabled: true },
];

function Example({ items = commands, ...props }: Partial<CommandPaletteProps> & { items?: Command[] }) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState('nothing yet');
  return (
    <Stack align="start">
      <Button onClick={() => setOpen(true)}>Search</Button>
      <Text>You chose: {chosen}</Text>
      <CommandPalette
        {...props} open={open} onClose={() => setOpen(false)}
        // In your app, \`onSelect\` opens a page or runs an action.
        commands={items.map((command) => ({ ...command, onSelect: () => setChosen(command.label) }))}
      />
    </Stack>
  );
}

<Example variant="solid" />`,variant:`solid`},{id:`WithKeyboard`,name:`With keyboard`,description:"`useCommandPalette` opens it with a key. That is ⌘K or Ctrl+K, unless you choose another letter, like here.",code:`import {
  Button,
  CommandPalette,
  Icon,
  Kbd,
  Stack,
  Text,
  useCommandPalette,
  type Command,
} from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const book = <Icon {...stroke}><path d="M5 4h14v16H5zM9 4v16" /></Icon>;

const plus = <Icon {...stroke}><path d="M12 5v14M5 12h14" /></Icon>;

const moon = <Icon {...stroke}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></Icon>;

const commands: Command[] = [
  { id: 'home', label: 'Home', group: 'Pages', icon: home },
  { id: 'recipes', label: 'Recipes', description: 'Everything you have saved', group: 'Pages', icon: book },
  { id: 'list', label: 'Shopping list', group: 'Pages', icon: book, keywords: ['groceries', 'buy'] },
  { id: 'new', label: 'New recipe', group: 'Actions', icon: plus, shortcut: ['⌘', 'E'] },
  { id: 'dark', label: 'Use the dark theme', group: 'Actions', icon: moon, keywords: ['night', 'color'] },
  { id: 'print', label: 'Print', description: 'Open a recipe first', group: 'Actions', disabled: true },
];

function Example() {
  const { show, palette } = useCommandPalette({ shortcutKey: 'j' });
  return (
    <Stack align="start">
      <Text>Press <Kbd>⌘</Kbd> <Kbd>J</Kbd> or <Kbd>Ctrl</Kbd> <Kbd>J</Kbd>.</Text>
      <Button variant="outline" onClick={show}>Search</Button>
      <CommandPalette {...palette} commands={commands} />
    </Stack>
  );
}`},{id:`BlurredPage`,name:`Blurred page`,code:`import { useState } from 'react';
import {
  Button,
  CommandPalette,
  Icon,
  Stack,
  Text,
  type Command,
  type CommandPaletteProps,
} from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const book = <Icon {...stroke}><path d="M5 4h14v16H5zM9 4v16" /></Icon>;

const plus = <Icon {...stroke}><path d="M12 5v14M5 12h14" /></Icon>;

const moon = <Icon {...stroke}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></Icon>;

const commands: Command[] = [
  { id: 'home', label: 'Home', group: 'Pages', icon: home },
  { id: 'recipes', label: 'Recipes', description: 'Everything you have saved', group: 'Pages', icon: book },
  { id: 'list', label: 'Shopping list', group: 'Pages', icon: book, keywords: ['groceries', 'buy'] },
  { id: 'new', label: 'New recipe', group: 'Actions', icon: plus, shortcut: ['⌘', 'E'] },
  { id: 'dark', label: 'Use the dark theme', group: 'Actions', icon: moon, keywords: ['night', 'color'] },
  { id: 'print', label: 'Print', description: 'Open a recipe first', group: 'Actions', disabled: true },
];

function Example({ items = commands, ...props }: Partial<CommandPaletteProps> & { items?: Command[] }) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState('nothing yet');
  return (
    <Stack align="start">
      <Button onClick={() => setOpen(true)}>Search</Button>
      <Text>You chose: {chosen}</Text>
      <CommandPalette
        {...props} open={open} onClose={() => setOpen(false)}
        // In your app, \`onSelect\` opens a page or runs an action.
        commands={items.map((command) => ({ ...command, onSelect: () => setChosen(command.label) }))}
      />
    </Stack>
  );
}

<Example backdrop="blur" />`},{id:`German`,name:`German`,description:`Without the keys at the bottom, and in German.`,code:`import { useState } from 'react';
import {
  Button,
  CommandPalette,
  Icon,
  Stack,
  Text,
  type Command,
  type CommandPaletteProps,
} from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const book = <Icon {...stroke}><path d="M5 4h14v16H5zM9 4v16" /></Icon>;

const plus = <Icon {...stroke}><path d="M12 5v14M5 12h14" /></Icon>;

const moon = <Icon {...stroke}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></Icon>;

const commands: Command[] = [
  { id: 'home', label: 'Home', group: 'Pages', icon: home },
  { id: 'recipes', label: 'Recipes', description: 'Everything you have saved', group: 'Pages', icon: book },
  { id: 'list', label: 'Shopping list', group: 'Pages', icon: book, keywords: ['groceries', 'buy'] },
  { id: 'new', label: 'New recipe', group: 'Actions', icon: plus, shortcut: ['⌘', 'E'] },
  { id: 'dark', label: 'Use the dark theme', group: 'Actions', icon: moon, keywords: ['night', 'color'] },
  { id: 'print', label: 'Print', description: 'Open a recipe first', group: 'Actions', disabled: true },
];

function Example({ items = commands, ...props }: Partial<CommandPaletteProps> & { items?: Command[] }) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState('nothing yet');
  return (
    <Stack align="start">
      <Button onClick={() => setOpen(true)}>Search</Button>
      <Text>You chose: {chosen}</Text>
      <CommandPalette
        {...props} open={open} onClose={() => setOpen(false)}
        // In your app, \`onSelect\` opens a page or runs an action.
        commands={items.map((command) => ({ ...command, onSelect: () => setChosen(command.label) }))}
      />
    </Stack>
  );
}

<Example
  locale="de-DE" hints={false}
  items={[
    { id: 'kitchen', label: 'Küche', group: 'Seiten' },
    { id: 'garden', label: 'Garten', group: 'Seiten' },
    { id: 'new', label: 'Neues Rezept', group: 'Aktionen' },
  ]}
/>`}],ConfirmDialog:[{id:`Plain`,name:`Plain (default)`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="primary" onClick={() => setOpen(true)}>Log out</Button>
      <ConfirmDialog
        onConfirm={() => {}}
        title="Log out?"
        confirmLabel="Log out"
        variant="plain"
        open={open}
        onClose={() => setOpen(false)}
      >
        You can log in again at any time.
      </ConfirmDialog>
    </>
  );
}`,variant:`plain`,isPlain:!0},{id:`Divided`,name:`Divided`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="primary" onClick={() => setOpen(true)}>Log out</Button>
      <ConfirmDialog
        onConfirm={() => {}}
        title="Log out?"
        confirmLabel="Log out"
        variant="divided"
        open={open}
        onClose={() => setOpen(false)}
      >
        You can log in again at any time.
      </ConfirmDialog>
    </>
  );
}`,variant:`divided`,isPlain:!0},{id:`ColoredHeader`,name:`Colored header`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="primary" onClick={() => setOpen(true)}>Log out</Button>
      <ConfirmDialog
        onConfirm={() => {}}
        title="Log out?"
        confirmLabel="Log out"
        variant="colored-header"
        open={open}
        onClose={() => setOpen(false)}
      >
        You can log in again at any time.
      </ConfirmDialog>
    </>
  );
}`,variant:`colored-header`,isPlain:!0},{id:`TopAccent`,name:`Top accent`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="primary" onClick={() => setOpen(true)}>Log out</Button>
      <ConfirmDialog
        onConfirm={() => {}}
        title="Log out?"
        confirmLabel="Log out"
        variant="top-accent"
        open={open}
        onClose={() => setOpen(false)}
      >
        You can log in again at any time.
      </ConfirmDialog>
    </>
  );
}`,variant:`top-accent`,isPlain:!0},{id:`Danger`,name:`Danger`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="danger" onClick={() => setOpen(true)}>Delete</Button>
      <ConfirmDialog
        onConfirm={() => {}}
        title="Delete recipe?"
        confirmLabel="Delete"
        color="danger"
        open={open}
        onClose={() => setOpen(false)}
      >
        This cannot be undone.
      </ConfirmDialog>
    </>
  );
}`},{id:`DangerColoredHeader`,name:`Danger colored header`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="danger" onClick={() => setOpen(true)}>Delete</Button>
      <ConfirmDialog
        onConfirm={() => {}}
        title="Delete recipe?"
        confirmLabel="Delete"
        color="danger"
        variant="colored-header"
        open={open}
        onClose={() => setOpen(false)}
      >
        This cannot be undone.
      </ConfirmDialog>
    </>
  );
}`,variant:`colored-header`},{id:`WithIcon`,name:`With icon`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="primary" onClick={() => setOpen(true)}>Log out</Button>
      <ConfirmDialog
        onConfirm={() => {}}
        title="Log out?"
        confirmLabel="Log out"
        icon="👋"
        open={open}
        onClose={() => setOpen(false)}
      >
        You can log in again at any time.
      </ConfirmDialog>
    </>
  );
}`},{id:`Waiting`,name:`Waiting`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1500));

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="danger" onClick={() => setOpen(true)}>Delete</Button>
      <ConfirmDialog
        onConfirm={wait}
        title="Delete recipe?"
        confirmLabel="Delete"
        color="danger"
        open={open}
        onClose={() => setOpen(false)}
      >
        This cannot be undone.
      </ConfirmDialog>
    </>
  );
}`},{id:`Failing`,name:`Failing`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1500));

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="danger" onClick={() => setOpen(true)}>Delete</Button>
      <ConfirmDialog
        onConfirm={() => wait().then(() => { throw new Error('offline'); })}
        title="Delete recipe?"
        confirmLabel="Delete"
        color="danger"
        errorMessage="The recipe could not be deleted. Check your connection and try again."
        open={open}
        onClose={() => setOpen(false)}
      >
        This cannot be undone.
      </ConfirmDialog>
    </>
  );
}`},{id:`German`,name:`German`,code:`import { useState } from 'react';
import { Button, ConfirmDialog } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="danger" onClick={() => setOpen(true)}>Löschen</Button>
      <ConfirmDialog
        onConfirm={() => {}}
        title="Rezept löschen?"
        confirmLabel="Löschen"
        color="danger"
        cancelLabel="Abbrechen"
        open={open}
        onClose={() => setOpen(false)}
      >
        Das kann nicht rückgängig gemacht werden.
      </ConfirmDialog>
    </>
  );
}`}],Container:[{id:`Default`,name:`Default`,code:`import { Card, CardBody, Container } from '@manora-ui/react';

<Container><Card><CardBody>Page content</CardBody></Card></Container>`},{id:`Overview`,name:`Overview`,code:`import { Card, CardBody, Center, Container, Stack } from '@manora-ui/react';

<Stack gap={5}>
  {(['sm', 'md', 'lg'] as const).map((size) => (
    <Container key={size} size={size}><Card><CardBody><Center>{size}</Center></CardBody></Card></Container>
  ))}
</Stack>`}],DatePicker:[{id:`Outline`,name:`Outline (default)`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="outline"
/>`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="filled"
/>`,variant:`filled`,isPlain:!0},{id:`Flushed`,name:`Flushed`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="flushed"
/>`,variant:`flushed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="subtle"
/>`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="elevated"
/>`,variant:`elevated`,isPlain:!0},{id:`Inset`,name:`Inset`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="inset"
/>`,variant:`inset`,isPlain:!0},{id:`Floating`,name:`Floating`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="floating"
/>`,variant:`floating`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="ghost"
/>`,variant:`ghost`,isPlain:!0},{id:`Accent`,name:`Accent`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="accent"
/>`,variant:`accent`,isPlain:!0},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it.`,code:`import { DatePicker } from '@manora-ui/react';
// Picture is only for this example.

<Picture><DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  variant="glass"
/></Picture>`,variant:`glass`},{id:`Round`,name:`Round`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  radius="full"
/>`},{id:`German`,name:`German`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Einzug"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  locale="de-DE"
  showWeekNumbers
/>`},{id:`WithLimits`,name:`With limits`,code:`import { DatePicker } from '@manora-ui/react';

<DatePicker
  label="Move-in"
  defaultValue="2026-12-24"
  style={{ maxWidth: 320 }}
  description="Weekdays in December 2026"
  min="2026-12-01"
  max="2026-12-31"
  isDateDisabled={(date) => [0, 6].includes(new Date(\`\${date}T00:00:00Z\`).getUTCDay())}
/>`},{id:`Overview`,name:`Overview`,code:`import { DatePicker } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <DatePicker label="Empty" />
  <DatePicker label="Small" size="sm" defaultValue="2026-12-24" />
  <DatePicker label="Medium" defaultValue="2026-12-24" />
  <DatePicker label="Large" size="lg" defaultValue="2026-12-24" />
  <DatePicker label="Required" required description="Help text" defaultValue="2026-12-24" />
  <DatePicker label="Error" error="What went wrong" description="Help text" defaultValue="2026-12-24" />
  <DatePicker label="Disabled" disabled defaultValue="2026-12-24" />
</div>`}],DateRangePicker:[{id:`Outline`,name:`Outline (default)`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  variant="outline"
/>`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  variant="filled"
/>`,variant:`filled`,isPlain:!0},{id:`Flushed`,name:`Flushed`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  variant="flushed"
/>`,variant:`flushed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  variant="subtle"
/>`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  variant="elevated"
/>`,variant:`elevated`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  variant="ghost"
/>`,variant:`ghost`,isPlain:!0},{id:`Accent`,name:`Accent`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  variant="accent"
/>`,variant:`accent`,isPlain:!0},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it.`,code:`import { DateRangePicker } from '@manora-ui/react';
// Picture is only for this example.

<Picture><DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  variant="glass"
/></Picture>`,variant:`glass`},{id:`Round`,name:`Round`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  radius="full"
/>`},{id:`German`,name:`German`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Zeitraum"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  locale="de-DE"
  showWeekNumbers
/>`},{id:`WithLimits`,name:`With limits`,code:`import { DateRangePicker } from '@manora-ui/react';

<DateRangePicker
  label="Period"
  defaultValue={{ start: '2026-12-21', end: '2026-12-31' }}
  style={{ maxWidth: 320 }}
  description="Only December 2026"
  min="2026-12-01"
  max="2026-12-31"
/>`},{id:`Overview`,name:`Overview`,code:`import { DateRangePicker } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <DateRangePicker label="Empty" />
  <DateRangePicker label="Small" size="sm" defaultValue={{ start: '2026-12-21', end: '2026-12-31' }} />
  <DateRangePicker label="Medium" defaultValue={{ start: '2026-12-21', end: '2026-12-31' }} />
  <DateRangePicker label="Large" size="lg" defaultValue={{ start: '2026-12-21', end: '2026-12-31' }} />
  <DateRangePicker label="Required" required description="Help text" defaultValue={{ start: '2026-12-21', end: '2026-12-31' }} />
  <DateRangePicker label="Error" error="What went wrong" defaultValue={{ start: '2026-12-21', end: '2026-12-31' }} />
  <DateRangePicker label="Disabled" disabled defaultValue={{ start: '2026-12-21', end: '2026-12-31' }} />
</div>`}],Divider:[{id:`Solid`,name:`Solid (default)`,code:`import { Divider } from '@manora-ui/react';

<Divider variant="solid" />`,variant:`solid`,isPlain:!0},{id:`Dashed`,name:`Dashed`,code:`import { Divider } from '@manora-ui/react';

<Divider variant="dashed" />`,variant:`dashed`,isPlain:!0},{id:`Dotted`,name:`Dotted`,code:`import { Divider } from '@manora-ui/react';

<Divider variant="dotted" />`,variant:`dotted`,isPlain:!0},{id:`Double`,name:`Double`,code:`import { Divider } from '@manora-ui/react';

<Divider variant="double" />`,variant:`double`,isPlain:!0},{id:`Thick`,name:`Thick`,code:`import { Divider } from '@manora-ui/react';

<Divider variant="thick" />`,variant:`thick`,isPlain:!0},{id:`Fade`,name:`Fade`,code:`import { Divider } from '@manora-ui/react';

<Divider variant="fade" />`,variant:`fade`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Divider } from '@manora-ui/react';

const variants = ['solid', 'dashed', 'dotted', 'double', 'thick', 'fade'] as const;

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  {variants.map((variant) => <Divider key={variant} variant={variant} />)}
  <div style={{ display: 'flex', gap: 12, height: 40, alignItems: 'center' }}>
    {variants.map((variant) => <Divider key={variant} orientation="vertical" variant={variant} />)}
  </div>
</div>`}],Drawer:[{id:`Plain`,name:`Plain (default)`,code:`import { useState } from 'react';
import { Button, Drawer } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Drawer title="Menu" variant="plain" open={open} onClose={() => setOpen(false)}>Recipes</Drawer>
    </>
  );
}`,variant:`plain`,isPlain:!0},{id:`Divided`,name:`Divided`,code:`import { useState } from 'react';
import { Button, Drawer } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Drawer title="Menu" variant="divided" open={open} onClose={() => setOpen(false)}>Recipes</Drawer>
    </>
  );
}`,variant:`divided`,isPlain:!0},{id:`ColoredHeader`,name:`Colored header`,code:`import { useState } from 'react';
import { Button, Drawer } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Drawer title="Menu" variant="colored-header" open={open} onClose={() => setOpen(false)}>Recipes</Drawer>
    </>
  );
}`,variant:`colored-header`,isPlain:!0},{id:`TopAccent`,name:`Top accent`,code:`import { useState } from 'react';
import { Button, Drawer } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Drawer title="Menu" variant="top-accent" open={open} onClose={() => setOpen(false)}>Recipes</Drawer>
    </>
  );
}`,variant:`top-accent`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { useState } from 'react';
import { Button, Drawer, Text, Wrap } from '@manora-ui/react';

function Example() {
  const [shown, setShown] = useState<string>();
  const close = () => setShown(undefined);
  return (
    <Wrap>
      {(['start', 'end', 'top', 'bottom'] as const).map((placement) => (
        <Button key={placement} variant="outline" onClick={() => setShown(placement)}>From the {placement}</Button>
      ))}
      <Button variant="outline" onClick={() => setShown('lg')}>Size lg</Button>
      {(['start', 'end', 'top', 'bottom'] as const).map((placement) => (
        <Drawer key={placement} open={shown === placement} onClose={close} placement={placement} title="Recipes">
          <Text>Pancakes</Text>
          <Text>Apple pie</Text>
        </Drawer>
      ))}
      <Drawer open={shown === 'lg'} onClose={close} size="lg" title="Settings" footer={<Button onClick={close}>Save</Button>}>
        Wide, with a footer.
      </Drawer>
    </Wrap>
  );
}`},{id:`Designs`,name:`Designs`,code:`import { Fragment, useState } from 'react';
import { Button, Drawer, Wrap } from '@manora-ui/react';

function Example() {
  const [shown, setShown] = useState<string>();
  const close = () => setShown(undefined);
  return (
    <Wrap>
      {(['plain', 'divided', 'colored-header', 'top-accent'] as const).map((variant) => (
        <Fragment key={variant}>
          <Button variant="outline" onClick={() => setShown(variant)}>{variant}</Button>
          <Drawer open={shown === variant} onClose={close} variant={variant} title={variant} footer={<Button onClick={close}>Save</Button>}>
            Ready in 20 minutes.
          </Drawer>
        </Fragment>
      ))}
      <Button variant="outline" color="danger" onClick={() => setShown('danger')}>colored-header, danger</Button>
      <Drawer open={shown === 'danger'} onClose={close} variant="colored-header" color="danger" title="Delete recipe?">
        This cannot be undone.
      </Drawer>
      <Button variant="outline" onClick={() => setShown('blur')}>backdrop blur</Button>
      <Drawer open={shown === 'blur'} onClose={close} backdrop="blur" title="Blur">The page behind is blurred.</Drawer>
      <Button variant="outline" onClick={() => setShown('floating')}>floating</Button>
      <Drawer open={shown === 'floating'} onClose={close} floating title="Floating">With a gap on all sides.</Drawer>
    </Wrap>
  );
}`}],Editable:[{id:`Default`,name:`Default`,code:`import { Editable } from '@manora-ui/react';

<Editable label="Recipe name" defaultValue="Pancakes" style={{ maxWidth: 320 }} />`},{id:`Overview`,name:`Overview`,code:`import { Editable } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Editable label="Small" size="sm" defaultValue="Click to edit" />
  <Editable label="Medium" defaultValue="Click to edit" />
  <Editable label="Large" size="lg" defaultValue="Click to edit" />
  <Editable label="Error" error="What went wrong" description="Help text" defaultValue="Click to edit" />
  <Editable label="Disabled" disabled defaultValue="Click to edit" />
  <Editable label="Empty" placeholder="Add a name" />
</div>`}],EmptyState:[{id:`Plain`,name:`Plain (default)`,code:`import { Button, EmptyState } from '@manora-ui/react';

const photo = (
  <svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4h14v12H3zM3 14l4-4 3 3 3-4 4 4M7 7v.01" />
  </svg>
);

<EmptyState
  title="No photos yet"
  description="Add a photo to start your album."
  icon={photo}
  actions={<Button>Add photo</Button>}
  variant="plain"
/>`,variant:`plain`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Button, EmptyState } from '@manora-ui/react';

const photo = (
  <svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4h14v12H3zM3 14l4-4 3 3 3-4 4 4M7 7v.01" />
  </svg>
);

<EmptyState
  title="No photos yet"
  description="Add a photo to start your album."
  icon={photo}
  actions={<Button>Add photo</Button>}
  variant="outline"
/>`,variant:`outline`,isPlain:!0},{id:`Dashed`,name:`Dashed`,code:`import { Button, EmptyState } from '@manora-ui/react';

const photo = (
  <svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4h14v12H3zM3 14l4-4 3 3 3-4 4 4M7 7v.01" />
  </svg>
);

<EmptyState
  title="No photos yet"
  description="Add a photo to start your album."
  icon={photo}
  actions={<Button>Add photo</Button>}
  variant="dashed"
/>`,variant:`dashed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Button, EmptyState } from '@manora-ui/react';

const photo = (
  <svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4h14v12H3zM3 14l4-4 3 3 3-4 4 4M7 7v.01" />
  </svg>
);

<EmptyState
  title="No photos yet"
  description="Add a photo to start your album."
  icon={photo}
  actions={<Button>Add photo</Button>}
  variant="subtle"
  color="primary"
/>`,variant:`subtle`,isPlain:!0},{id:`TwoActions`,name:`Two actions`,code:`import { Button, EmptyState } from '@manora-ui/react';

const photo = (
  <svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4h14v12H3zM3 14l4-4 3 3 3-4 4 4M7 7v.01" />
  </svg>
);

<EmptyState
  title="No results"
  description="No photo matches “sunst”."
  icon={photo}
  actions={<><Button variant="outline" color="neutral">Clear search</Button><Button>Add photo</Button></>}
/>`},{id:`Overview`,name:`Overview`,code:`import { EmptyState } from '@manora-ui/react';

const photo = (
  <svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4h14v12H3zM3 14l4-4 3 3 3-4 4 4M7 7v.01" />
  </svg>
);

<div style={{ display: 'grid', gap: 24 }}>
  {(['sm', 'md', 'lg'] as const).map((size) => (
    <EmptyState key={size} size={size} variant="outline" icon={photo} title={\`Size \${size}\`} description="Help text" />
  ))}
  {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
    <EmptyState key={color} size="sm" variant="subtle" color={color} icon={photo} title={color} description="Help text" />
  ))}
</div>`}],FileUpload:[{id:`Dashed`,name:`Dashed (default)`,code:`import { FileUpload } from '@manora-ui/react';

<FileUpload label="Document" style={{ maxWidth: 420 }} variant="dashed" />`,variant:`dashed`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { FileUpload } from '@manora-ui/react';

<FileUpload label="Document" style={{ maxWidth: 420 }} variant="filled" />`,variant:`filled`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { FileUpload } from '@manora-ui/react';

<FileUpload label="Document" style={{ maxWidth: 420 }} variant="subtle" />`,variant:`subtle`,isPlain:!0},{id:`Compact`,name:`Compact`,code:`import { FileUpload } from '@manora-ui/react';

<FileUpload label="Document" style={{ maxWidth: 420 }} variant="compact" />`,variant:`compact`,isPlain:!0},{id:`Multiple`,name:`Multiple`,code:`import { FileUpload } from '@manora-ui/react';

<FileUpload label="Documents" style={{ maxWidth: 420 }} multiple />`},{id:`Limits`,name:`Limits`,code:`import { FileUpload } from '@manora-ui/react';

<FileUpload
  label="Document"
  style={{ maxWidth: 420 }}
  multiple
  description="Up to 3 PDFs or pictures, 1 MB each"
  accept=".pdf,image/*"
  maxSize={1_000_000}
  maxFiles={3}
/>`},{id:`German`,name:`German`,code:`import { FileUpload } from '@manora-ui/react';

<FileUpload label="Dokument" style={{ maxWidth: 420 }} locale="de-DE" multiple />`},{id:`Overview`,name:`Overview`,code:`import { FileUpload } from '@manora-ui/react';

const files = [
  new File(['x'.repeat(24_000)], 'letter.pdf', { type: 'application/pdf', lastModified: 0 }),
  new File(['x'.repeat(1_250_000)], 'a-very-long-name-of-a-picture-of-the-mountains.png', { type: 'image/png', lastModified: 0 }),
];

<div style={{ display: 'grid', gap: 24, maxWidth: 420 }}>
  <FileUpload label="Small" size="sm" />
  <FileUpload label="Medium" />
  <FileUpload label="Large" size="lg" />
  <FileUpload label="With files" multiple value={files} />
  <FileUpload label="Compact, with files" variant="compact" multiple value={files} />
  <FileUpload label="Round" radius="full" value={files.slice(0, 1)} />
  <FileUpload label="Error" required error="What went wrong" description="Help text" />
  <FileUpload label="Disabled" disabled value={files.slice(0, 1)} />
</div>`}],Grid:[{id:`Default`,name:`Default`,code:`import { type ReactNode } from 'react';
import { Center, Grid } from '@manora-ui/react';

const Tile = ({ children }: { children?: ReactNode }) => (
  <Center padding={4} style={{ borderRadius: 10, background: 'var(--manora-color-primary-surface)' }}>{children}</Center>
);

const tiles = (n: number) => Array.from({ length: n }, (_, i) => <Tile key={i}>{i + 1}</Tile>);

<Grid columns={3} gap={4}>{tiles(6)}</Grid>`},{id:`Overview`,name:`Overview`,code:`import { type ReactNode } from 'react';
import { Center, Grid, GridItem, Heading, Stack } from '@manora-ui/react';

const Tile = ({ children }: { children?: ReactNode }) => (
  <Center padding={4} style={{ borderRadius: 10, background: 'var(--manora-color-primary-surface)' }}>{children}</Center>
);

const tiles = (n: number) => Array.from({ length: n }, (_, i) => <Tile key={i}>{i + 1}</Tile>);

<Stack gap={6}>
  <Heading level={3}>Three columns</Heading>
  <Grid columns={3} gap={4}>{tiles(6)}</Grid>
  <Heading level={3}>As many as fit, at least 160 pixels wide</Heading>
  <Grid minChildWidth={160} gap={4}>{tiles(8)}</Grid>
  <Heading level={3}>Spans</Heading>
  <Grid columns={4} gap={4}>
    <GridItem colSpan="full"><Tile>full</Tile></GridItem>
    <GridItem colSpan={3}><Tile>3</Tile></GridItem>
    <Tile>1</Tile>
  </Grid>
</Stack>`}],Heading:[{id:`Default`,name:`Default`,code:`import { Heading } from '@manora-ui/react';

<Heading>Good morning</Heading>`},{id:`Overview`,name:`Overview`,code:`import { Heading, Stack } from '@manora-ui/react';

<Stack gap={4}>
  {([1, 2, 3, 4, 5, 6] as const).map((level) => (
    <Heading key={level} level={level}>Level {level}: good morning</Heading>
  ))}
  <Heading level={2} size="sm">Level 2 with a small size</Heading>
</Stack>`}],Icon:[{id:`Default`,name:`Default`,code:`import { Icon } from '@manora-ui/react';

const home = <path d="M12 3 3 10.5V21h6v-6h6v6h6V10.5z" />;

<Icon>{home}</Icon>`},{id:`Overview`,name:`Overview`,code:`import { Button, HStack, Icon, Stack, Text } from '@manora-ui/react';

const home = <path d="M12 3 3 10.5V21h6v-6h6v6h6V10.5z" />;

<Stack gap={5}>
  <HStack gap={4}>
    <Icon size="sm">{home}</Icon>
    <Icon size="md">{home}</Icon>
    <Icon size="lg" label="Home">{home}</Icon>
    <Icon size="lg" fill="none" stroke="currentColor" strokeWidth={2}>{home}</Icon>
  </HStack>
  <Text size="xl" color="primary"><Icon>{home}</Icon> Takes the size and color of the text</Text>
  <HStack><Button><Icon>{home}</Icon>Home</Button></HStack>
</Stack>`}],IconButton:[{id:`Solid`,name:`Solid (default)`,code:`import { Icon, IconButton } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<IconButton label="Add photo" icon={plus} variant="solid" />`,variant:`solid`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Icon, IconButton } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<IconButton label="Add photo" icon={plus} variant="outline" />`,variant:`outline`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { Icon, IconButton } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<IconButton label="Add photo" icon={plus} variant="ghost" />`,variant:`ghost`,isPlain:!0},{id:`Link`,name:`Link`,code:`import { Icon, IconButton } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<IconButton label="Add photo" icon={plus} variant="link" />`,variant:`link`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Icon, IconButton } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<IconButton label="Add photo" icon={plus} variant="subtle" />`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Icon, IconButton } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<IconButton label="Add photo" icon={plus} variant="elevated" />`,variant:`elevated`,isPlain:!0},{id:`Raised`,name:`Raised`,code:`import { Icon, IconButton } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<IconButton label="Add photo" icon={plus} variant="raised" />`,variant:`raised`,isPlain:!0},{id:`Gradient`,name:`Gradient`,code:`import { Icon, IconButton } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<IconButton label="Add photo" icon={plus} variant="gradient" />`,variant:`gradient`,isPlain:!0},{id:`Chip`,name:`Chip`,code:`import { Icon, IconButton } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<IconButton label="Add photo" icon={plus} variant="chip" />`,variant:`chip`,isPlain:!0},{id:`Pill`,name:`Pill`,code:`import { Icon, IconButton, Wrap } from '@manora-ui/react';

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<Wrap align="center">
  <IconButton label="Add photo" icon={plus} variant="pill" />
  <IconButton variant="pill" selected label="Selected" icon={plus} />
  <IconButton variant="pill" color="neutral" label="Neutral" icon={plus} />
  <IconButton variant="pill" color="danger" label="Danger" icon={plus} />
</Wrap>`,variant:`pill`},{id:`Glass`,name:`Glass`,description:"Glass needs something behind it. Change `glass` in the controls to adjust the first one.",code:`import { Icon, IconButton, Wrap } from '@manora-ui/react';
// Picture is only for this example.

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

<Picture>
  <IconButton
    label="Add photo"
    icon={plus}
    variant="glass"
    glass={{ blur: 10, opacity: 0.45, tint: 0.2 }}
  />
  <Wrap align="center">
    <IconButton variant="glass" color="neutral" label="Neutral" icon={plus} />
    <IconButton variant="glass" color="danger" label="Danger" icon={plus} />
    <IconButton variant="glass" size="sm" label="Small" icon={plus} />
    <IconButton variant="glass" size="lg" label="Large" icon={plus} />
    <IconButton variant="glass" radius="md" label="Radius md" icon={plus} />
  </Wrap>
</Picture>`,variant:`glass`},{id:`Overview`,name:`Overview`,code:`import { Icon, IconButton, Stack, Tooltip, Wrap, type IconButtonProps } from '@manora-ui/react';
// Picture is only for this example.

const plus = <Icon><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></Icon>;

const row = (variant: IconButtonProps['variant']) => (
  <Wrap key={variant} align="center">
    <IconButton variant={variant} label="Primary" icon={plus} />
    <IconButton variant={variant} color="neutral" label="Neutral" icon={plus} />
    <IconButton variant={variant} color="danger" label="Danger" icon={plus} />
    <IconButton variant={variant} disabled label="Disabled" icon={plus} />
    <IconButton variant={variant} size="sm" label="Small" icon={plus} />
    <IconButton variant={variant} size="lg" label="Large" icon={plus} />
    <IconButton variant={variant} radius="full" label="Round" icon={plus} />
  </Wrap>
);

<Stack>
  {(['solid', 'outline', 'ghost', 'link', 'subtle', 'elevated', 'raised', 'gradient', 'chip', 'pill'] as const).map(row)}
  <Picture>{row('glass')}</Picture>
  <Wrap><Tooltip label="Add photo"><IconButton label="Add photo" icon={plus} /></Tooltip></Wrap>
</Stack>`}],Image:[{id:`Default`,name:`Default`,code:`import { Image } from '@manora-ui/react';

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320"><rect width="480" height="320" fill="#9cc47f"/><circle cx="360" cy="90" r="44" fill="#f5b942"/><path d="M0 320 160 130l110 120 70-70 140 140z" fill="#456336"/></svg>',
)}\`;

<Image src={picture} alt="Hills" width={240} height={160} />`},{id:`Overview`,name:`Overview`,code:`import { Center, Image, Wrap } from '@manora-ui/react';

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320"><rect width="480" height="320" fill="#9cc47f"/><circle cx="360" cy="90" r="44" fill="#f5b942"/><path d="M0 320 160 130l110 120 70-70 140 140z" fill="#456336"/></svg>',
)}\`;

<Wrap gap={5}>
  <Image src={picture} alt="Hills" width={240} height={160} />
  <Image src={picture} alt="Hills, rounded" width={240} height={160} rounded="lg" />
  <Image src={picture} alt="Hills, cut to a circle" width={160} height={160} fit="cover" rounded="full" />
  <Image src={picture} alt="Hills, whole picture in a square" width={160} height={160} fit="contain" />
  <Image
    src="data:image/png,broken"
    alt="Broken"
    fallback={<Center padding={5} style={{ background: 'var(--manora-color-neutral)' }}>No picture</Center>}
  />
</Wrap>`}],Kbd:[{id:`Raised`,name:`Raised (default)`,code:`import { Kbd } from '@manora-ui/react';

<Kbd variant="raised">Enter</Kbd>`,variant:`raised`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Kbd } from '@manora-ui/react';

<Kbd variant="outline">Enter</Kbd>`,variant:`outline`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Kbd } from '@manora-ui/react';

<Kbd variant="subtle">Enter</Kbd>`,variant:`subtle`,isPlain:!0},{id:`Inverted`,name:`Inverted`,code:`import { Kbd } from '@manora-ui/react';

<Kbd variant="inverted">Enter</Kbd>`,variant:`inverted`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Kbd } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24 }}>
  <p style={{ margin: 0 }}>Press <Kbd>Ctrl</Kbd> + <Kbd>C</Kbd> to stop.</p>
</div>`},{id:`Designs`,name:`Designs`,code:`import { Kbd } from '@manora-ui/react';

<div style={{ display: 'flex', gap: 16 }}>
  {(['raised', 'outline', 'subtle', 'inverted'] as const).map((variant) => <Kbd key={variant} variant={variant}>{variant}</Kbd>)}
</div>`}],Link:[{id:`Underline`,name:`Underline (default)`,code:`import { Link } from '@manora-ui/react';

<Link href="#" variant="underline">Account settings</Link>`,variant:`underline`,isPlain:!0},{id:`Plain`,name:`Plain`,code:`import { Link } from '@manora-ui/react';

<Link href="#" variant="plain">Account settings</Link>`,variant:`plain`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Link, Stack, Text } from '@manora-ui/react';

<Stack gap={4}>
  <Text>Change this in the <Link href="#">account settings</Link> at any time.</Text>
  <Text>Read more in <Link href="https://example.com" external>the manual</Link>.</Text>
  <Text>A <Link href="#" color="neutral">neutral link</Link> keeps the color of the text.</Text>
  <Link href="#" variant="plain">Plain: underlined on hover</Link>
  <Link href="#" variant="plain" color="neutral">Plain and neutral</Link>
</Stack>`}],LinkOverlay:[{id:`Default`,name:`Default`,code:`import { LinkOverlay } from '@manora-ui/react';

<LinkOverlay href="#">Pancakes</LinkOverlay>`},{id:`Overview`,name:`Overview`,code:`import {
  Button,
  Card,
  CardBody,
  CardFooter,
  Heading,
  LinkBox,
  LinkOverlay,
  Text,
} from '@manora-ui/react';

<LinkBox style={{ maxWidth: 320 }}>
  <Card>
    <CardBody>
      <Heading level={3} size="sm"><LinkOverlay href="#pancakes">Pancakes</LinkOverlay></Heading>
      <Text color="muted">The whole card opens the recipe. The button does something else.</Text>
    </CardBody>
    <CardFooter><Button size="sm" variant="outline">Save</Button></CardFooter>
  </Card>
</LinkBox>`},{id:`CardRadius`,name:`Card radius`,description:`Press Tab: the focus ring follows the corners of each card.`,code:`import { Card, CardBody, LinkBox, LinkOverlay } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  {(['none', 'lg', 'xl', 50] as const).map((radius) => (
    <LinkBox key={radius}>
      <Card radius={radius} size="lg">
        <CardBody><LinkOverlay href="#radius">Radius {radius}</LinkOverlay></CardBody>
      </Card>
    </LinkBox>
  ))}
</div>`}],List:[{id:`Plain`,name:`Plain (default)`,code:`import { List, ListItem } from '@manora-ui/react';

<List variant="plain">
  {[<ListItem key="1">Milk</ListItem>, <ListItem key="2">Bread</ListItem>]}
</List>`,variant:`plain`,isPlain:!0},{id:`Divided`,name:`Divided`,code:`import { List, ListItem } from '@manora-ui/react';

<List variant="divided">
  {[<ListItem key="1">Milk</ListItem>, <ListItem key="2">Bread</ListItem>]}
</List>`,variant:`divided`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { List, ListItem } from '@manora-ui/react';

<List variant="outline">
  {[<ListItem key="1">Milk</ListItem>, <ListItem key="2">Bread</ListItem>]}
</List>`,variant:`outline`,isPlain:!0},{id:`Striped`,name:`Striped`,code:`import { List, ListItem } from '@manora-ui/react';

<List variant="striped">
  {[<ListItem key="1">Milk</ListItem>, <ListItem key="2">Bread</ListItem>]}
</List>`,variant:`striped`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Badge, List, ListItem } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <List><ListItem>Bullet</ListItem><ListItem>Bullet</ListItem></List>
  <List marker="number"><ListItem>First</ListItem><ListItem>Second</ListItem></List>
  <List marker="none">
    <ListItem icon={<Badge color="success">Done</Badge>}>Milk</ListItem>
    <ListItem icon={<Badge>Open</Badge>}>Bread</ListItem>
  </List>
</div>`},{id:`Designs`,name:`Designs`,code:`import { List, ListItem } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
  {(['plain', 'divided', 'outline', 'striped'] as const).flatMap((variant) => (
    (['none', 'number'] as const).map((marker) => (
      <List key={variant + marker} variant={variant} marker={marker}>
        <ListItem>{variant}</ListItem>
        <ListItem>Milk</ListItem>
        <ListItem>Bread</ListItem>
      </List>
    ))
  ))}
</div>`}],Menu:[{id:`Subtle`,name:`Subtle (default)`,code:`import { Button, Icon, Menu, MenuDivider, MenuItem } from '@manora-ui/react';

const star = <Icon><path d="m12 2 3 7 7 .6-5.3 4.7 1.6 7.2L12 17.6l-6.3 3.9 1.6-7.2L2 9.6 9 9z" /></Icon>;

const items = [
  <MenuItem key="rename" hint="F2">Rename</MenuItem>,
  <MenuItem key="favorite" icon={star}>Add to favorites</MenuItem>,
  <MenuItem key="move" disabled>Move</MenuItem>,
  <MenuItem key="help" href="#help">Help</MenuItem>,
  <MenuDivider key="divider" />,
  <MenuItem key="delete" color="danger">Delete</MenuItem>,
];

<Menu trigger={<Button>Actions</Button>} variant="subtle">{items}</Menu>`,variant:`subtle`,isPlain:!0},{id:`Solid`,name:`Solid`,code:`import { Button, Icon, Menu, MenuDivider, MenuItem } from '@manora-ui/react';

const star = <Icon><path d="m12 2 3 7 7 .6-5.3 4.7 1.6 7.2L12 17.6l-6.3 3.9 1.6-7.2L2 9.6 9 9z" /></Icon>;

const items = [
  <MenuItem key="rename" hint="F2">Rename</MenuItem>,
  <MenuItem key="favorite" icon={star}>Add to favorites</MenuItem>,
  <MenuItem key="move" disabled>Move</MenuItem>,
  <MenuItem key="help" href="#help">Help</MenuItem>,
  <MenuDivider key="divider" />,
  <MenuItem key="delete" color="danger">Delete</MenuItem>,
];

<Menu trigger={<Button>Actions</Button>} variant="solid">{items}</Menu>`,variant:`solid`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { useState } from 'react';
import { Button, Icon, Menu, MenuDivider, MenuGroup, MenuItem, Wrap } from '@manora-ui/react';

const star = <Icon><path d="m12 2 3 7 7 .6-5.3 4.7 1.6 7.2L12 17.6l-6.3 3.9 1.6-7.2L2 9.6 9 9z" /></Icon>;

const items = [
  <MenuItem key="rename" hint="F2">Rename</MenuItem>,
  <MenuItem key="favorite" icon={star}>Add to favorites</MenuItem>,
  <MenuItem key="move" disabled>Move</MenuItem>,
  <MenuItem key="help" href="#help">Help</MenuItem>,
  <MenuDivider key="divider" />,
  <MenuItem key="delete" color="danger">Delete</MenuItem>,
];

function Example() {
  const [hidden, setHidden] = useState(true);
  const [archived, setArchived] = useState(false);
  return (
    <Wrap>
      <Menu trigger={<Button>Actions</Button>}>{items}</Menu>
      <Menu trigger={<Button variant="outline">Options</Button>}>
        <MenuGroup title="Show">
          <MenuItem checked={hidden} onClick={() => setHidden(!hidden)}>Hidden files</MenuItem>
          <MenuItem checked={archived} onClick={() => setArchived(!archived)}>Archived files</MenuItem>
        </MenuGroup>
      </Menu>
      <Menu trigger={<Button variant="outline">Long list</Button>}>
        {Array.from({ length: 40 }, (_, i) => <MenuItem key={i}>Item {i + 1}</MenuItem>)}
      </Menu>
    </Wrap>
  );
}`},{id:`Designs`,name:`Designs`,code:`import { Button, Icon, Menu, MenuDivider, MenuItem, Wrap } from '@manora-ui/react';

const star = <Icon><path d="m12 2 3 7 7 .6-5.3 4.7 1.6 7.2L12 17.6l-6.3 3.9 1.6-7.2L2 9.6 9 9z" /></Icon>;

const items = [
  <MenuItem key="rename" hint="F2">Rename</MenuItem>,
  <MenuItem key="favorite" icon={star}>Add to favorites</MenuItem>,
  <MenuItem key="move" disabled>Move</MenuItem>,
  <MenuItem key="help" href="#help">Help</MenuItem>,
  <MenuDivider key="divider" />,
  <MenuItem key="delete" color="danger">Delete</MenuItem>,
];

<Wrap>
  <Menu trigger={<Button>Subtle</Button>}>{items}</Menu>
  <Menu trigger={<Button>Solid</Button>} variant="solid">{items}</Menu>
</Wrap>`}],Modal:[{id:`Plain`,name:`Plain (default)`,code:`import { useState } from 'react';
import { Button, Modal } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Modal title="Pancakes" variant="plain" open={open} onClose={() => setOpen(false)}>Ready in 20 minutes.</Modal>
    </>
  );
}`,variant:`plain`,isPlain:!0},{id:`Divided`,name:`Divided`,code:`import { useState } from 'react';
import { Button, Modal } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Modal title="Pancakes" variant="divided" open={open} onClose={() => setOpen(false)}>Ready in 20 minutes.</Modal>
    </>
  );
}`,variant:`divided`,isPlain:!0},{id:`ColoredHeader`,name:`Colored header`,code:`import { useState } from 'react';
import { Button, Modal } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Modal
        title="Pancakes"
        variant="colored-header"
        open={open}
        onClose={() => setOpen(false)}
      >
        Ready in 20 minutes.
      </Modal>
    </>
  );
}`,variant:`colored-header`,isPlain:!0},{id:`TopAccent`,name:`Top accent`,code:`import { useState } from 'react';
import { Button, Modal } from '@manora-ui/react';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Modal title="Pancakes" variant="top-accent" open={open} onClose={() => setOpen(false)}>Ready in 20 minutes.</Modal>
    </>
  );
}`,variant:`top-accent`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { useRef, useState } from 'react';
import { Button, Modal, Stack, Text, TextField, Wrap } from '@manora-ui/react';

function Example() {
  const [shown, setShown] = useState<string>();
  const name = useRef<HTMLInputElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const close = () => setShown(undefined);
  return (
    <Wrap>
      {(['sm', 'md', 'lg', 'full'] as const).map((size) => (
        <Button key={size} variant="outline" onClick={() => setShown(size)}>Size {size}</Button>
      ))}
      <Button variant="outline" onClick={() => setShown('round')}>Radius xl</Button>
      <Button variant="outline" onClick={() => setShown('form')}>Form</Button>
      <Button variant="outline" onClick={() => setShown('long')}>Long text</Button>
      <Button color="danger" onClick={() => setShown('delete')}>Delete</Button>

      {(['sm', 'md', 'lg', 'full'] as const).map((size) => (
        <Modal key={size} open={shown === size} onClose={close} size={size} title={\`Size \${size}\`}>
          Escape, the button and a click outside close it.
        </Modal>
      ))}
      <Modal open={shown === 'round'} onClose={close} radius="xl" title="Radius xl">Very round corners.</Modal>
      <Modal
        open={shown === 'form'}
        onClose={close}
        title="Rename recipe"
        initialFocus={name}
        footer={<><Button variant="ghost" color="neutral" onClick={close}>Cancel</Button><Button onClick={close}>Save</Button></>}
      >
        <TextField ref={name} label="Name" defaultValue="Pancakes" />
      </Modal>
      <Modal open={shown === 'long'} onClose={close} title="Long text" footer={<Button onClick={close}>Agree</Button>}>
        <Stack>{Array.from({ length: 30 }, (_, i) => <Text key={i}>Line {i + 1}</Text>)}</Stack>
      </Modal>
      <Modal
        open={shown === 'delete'}
        onClose={close}
        role="alertdialog"
        size="sm"
        title="Delete recipe?"
        initialFocus={cancel}
        footer={
          <>
            <Button ref={cancel} variant="ghost" color="neutral" onClick={close}>Cancel</Button>
            <Button color="danger" onClick={close}>Delete</Button>
          </>
        }
      >
        This cannot be undone. A click outside does not close this one.
      </Modal>
    </Wrap>
  );
}`},{id:`Designs`,name:`Designs`,code:`import { Fragment, useState } from 'react';
import { Button, Modal, Wrap } from '@manora-ui/react';

function Example() {
  const [shown, setShown] = useState<string>();
  const close = () => setShown(undefined);
  return (
    <Wrap>
      {(['plain', 'divided', 'colored-header', 'top-accent'] as const).map((variant) => (
        <Fragment key={variant}>
          <Button variant="outline" onClick={() => setShown(variant)}>{variant}</Button>
          <Modal open={shown === variant} onClose={close} variant={variant} title={variant} footer={<Button onClick={close}>Save</Button>}>
            Ready in 20 minutes.
          </Modal>
        </Fragment>
      ))}
      <Button variant="outline" color="danger" onClick={() => setShown('danger')}>colored-header, danger</Button>
      <Modal open={shown === 'danger'} onClose={close} variant="colored-header" color="danger" title="Delete recipe?">
        This cannot be undone.
      </Modal>
      <Button variant="outline" onClick={() => setShown('blur')}>backdrop blur</Button>
      <Modal open={shown === 'blur'} onClose={close} backdrop="blur" title="Blur">The page behind is blurred.</Modal>
    </Wrap>
  );
}`}],NumberInput:[{id:`Outline`,name:`Outline (default)`,code:`import { NumberInput } from '@manora-ui/react';

<NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="outline"
/>`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { NumberInput } from '@manora-ui/react';

<NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="filled"
/>`,variant:`filled`,isPlain:!0},{id:`Flushed`,name:`Flushed`,code:`import { NumberInput } from '@manora-ui/react';

<NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="flushed"
/>`,variant:`flushed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { NumberInput } from '@manora-ui/react';

<NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="subtle"
/>`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { NumberInput } from '@manora-ui/react';

<NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="elevated"
/>`,variant:`elevated`,isPlain:!0},{id:`Inset`,name:`Inset`,code:`import { NumberInput } from '@manora-ui/react';

<NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="inset"
/>`,variant:`inset`,isPlain:!0},{id:`Floating`,name:`Floating`,code:`import { NumberInput } from '@manora-ui/react';

<NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="floating"
/>`,variant:`floating`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { NumberInput } from '@manora-ui/react';

<NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="ghost"
/>`,variant:`ghost`,isPlain:!0},{id:`Accent`,name:`Accent`,code:`import { NumberInput } from '@manora-ui/react';

<NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="accent"
/>`,variant:`accent`,isPlain:!0},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it.`,code:`import { NumberInput } from '@manora-ui/react';
// Picture is only for this example.

<Picture><NumberInput
  label="Hours of sleep"
  defaultValue={7.5}
  min={0}
  max={24}
  step={0.5}
  style={{ maxWidth: 320 }}
  variant="glass"
/></Picture>`,variant:`glass`},{id:`Overview`,name:`Overview`,code:`import { NumberInput } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <NumberInput label="Small" size="sm" defaultValue={3} />
  <NumberInput label="Medium" defaultValue={3} />
  <NumberInput label="Large" size="lg" defaultValue={3} />
  <NumberInput label="Required" required description="Help text" defaultValue={3} />
  <NumberInput label="Error" error="What went wrong" description="Help text" defaultValue={3} />
  <NumberInput label="Disabled" disabled defaultValue={3} />
</div>`},{id:`Variants`,name:`Variants`,code:`import { NumberInput } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <NumberInput label="Outline" variant="outline" defaultValue={21} />
  <NumberInput label="Filled" variant="filled" defaultValue={21} />
  <NumberInput label="Filled, error" variant="filled" defaultValue={21} error="What went wrong" />
  <NumberInput label="Flushed" variant="flushed" defaultValue={21} />
  <NumberInput label="Flushed, error" variant="flushed" defaultValue={21} error="What went wrong" />
</div>`}],Pagination:[{id:`Plain`,name:`Plain (default)`,code:`import { Pagination } from '@manora-ui/react';

<Pagination total={197} defaultPage={6} variant="plain" />`,variant:`plain`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Pagination } from '@manora-ui/react';

<Pagination total={197} defaultPage={6} variant="outline" />`,variant:`outline`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Pagination } from '@manora-ui/react';

<Pagination total={197} defaultPage={6} variant="subtle" />`,variant:`subtle`,isPlain:!0},{id:`Pill`,name:`Pill`,code:`import { Pagination } from '@manora-ui/react';

<Pagination total={197} defaultPage={6} variant="pill" />`,variant:`pill`,isPlain:!0},{id:`Compact`,name:`Compact`,code:`import { Pagination } from '@manora-ui/react';

<Pagination total={197} defaultPage={6} compact />`},{id:`WithRange`,name:`With range`,code:`import { Pagination } from '@manora-ui/react';

<Pagination total={197} defaultPage={6} showRange pageSizes={[10, 25, 50]} />`},{id:`German`,name:`German`,code:`import { Pagination } from '@manora-ui/react';

<Pagination
  total={12345}
  defaultPage={6}
  locale="de-DE"
  showRange
  pageSizes={[10, 25, 50]}
/>`},{id:`Links`,name:`Links`,code:"import { Pagination } from '@manora-ui/react';\n\n<Pagination total={197} defaultPage={6} getHref={(page) => `#page-${page}`} />"},{id:`Overview`,name:`Overview`,code:`import { Pagination } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24 }}>
  <Pagination labels={{ navigation: 'Small' }} size="sm" total={197} defaultPage={1} />
  <Pagination labels={{ navigation: 'Medium' }} total={197} defaultPage={6} />
  <Pagination labels={{ navigation: 'Large' }} size="lg" total={197} defaultPage={20} />
  <Pagination labels={{ navigation: 'Few pages' }} total={28} />
  <Pagination labels={{ navigation: 'One page' }} total={4} />
  <Pagination labels={{ navigation: 'Round' }} variant="outline" radius="full" total={197} defaultPage={6} />
  <Pagination labels={{ navigation: 'Neutral' }} variant="pill" color="neutral" total={197} defaultPage={6} />
  <Pagination labels={{ navigation: 'Compact pill' }} variant="pill" compact total={197} defaultPage={6} />
</div>`}],PinInput:[{id:`Outline`,name:`Outline (default)`,code:`import { PinInput } from '@manora-ui/react';

<PinInput label="Code" variant="outline" />`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { PinInput } from '@manora-ui/react';

<PinInput label="Code" variant="filled" />`,variant:`filled`,isPlain:!0},{id:`Flushed`,name:`Flushed`,code:`import { PinInput } from '@manora-ui/react';

<PinInput label="Code" variant="flushed" />`,variant:`flushed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { PinInput } from '@manora-ui/react';

<PinInput label="Code" variant="subtle" />`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { PinInput } from '@manora-ui/react';

<PinInput label="Code" variant="elevated" />`,variant:`elevated`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { PinInput } from '@manora-ui/react';

<PinInput label="Code" variant="ghost" />`,variant:`ghost`,isPlain:!0},{id:`Accent`,name:`Accent`,code:`import { PinInput } from '@manora-ui/react';

<PinInput label="Code" variant="accent" />`,variant:`accent`,isPlain:!0},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it.`,code:`import { PinInput } from '@manora-ui/react';
// Picture is only for this example.

<Picture><PinInput label="Code" variant="glass" /></Picture>`,variant:`glass`},{id:`Overview`,name:`Overview`,code:`import { PinInput } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <PinInput label="Small" size="sm" placeholder="○" />
  <PinInput label="Medium" placeholder="○" />
  <PinInput label="Large" size="lg" placeholder="○" />
  <PinInput label="Required" required description="Help text" placeholder="○" />
  <PinInput label="Error" error="What went wrong" description="Help text" placeholder="○" />
  <PinInput label="Disabled" disabled placeholder="○" />
  <PinInput label="Hidden characters" mask defaultValue="1234" />
  <PinInput label="Six characters" length={6} type="alphanumeric" />
</div>`},{id:`Variants`,name:`Variants`,code:`import { PinInput } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <PinInput label="Outline" variant="outline" placeholder="○" />
  <PinInput label="Filled" variant="filled" placeholder="○" />
  <PinInput label="Filled, error" variant="filled" placeholder="○" error="What went wrong" />
  <PinInput label="Flushed" variant="flushed" placeholder="○" />
  <PinInput label="Flushed, error" variant="flushed" placeholder="○" error="What went wrong" />
</div>`}],Popover:[{id:`Elevated`,name:`Elevated (default)`,code:`import { Button, Popover } from '@manora-ui/react';

<Popover trigger={<Button>Open</Button>} title="Pancakes" variant="elevated">
  Ready in 20 minutes.
</Popover>`,variant:`elevated`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Button, Popover } from '@manora-ui/react';

<Popover
  trigger={<Button>Open</Button>}
  title="Pancakes"
  variant="outline"
  color="primary"
>
  Ready in 20 minutes.
</Popover>`,variant:`outline`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Button, Popover } from '@manora-ui/react';

<Popover
  trigger={<Button>Open</Button>}
  title="Pancakes"
  variant="subtle"
  color="primary"
>
  Ready in 20 minutes.
</Popover>`,variant:`subtle`,isPlain:!0},{id:`TopAccent`,name:`Top accent`,code:`import { Button, Popover } from '@manora-ui/react';

<Popover
  trigger={<Button>Open</Button>}
  title="Pancakes"
  variant="top-accent"
  color="primary"
>
  Ready in 20 minutes.
</Popover>`,variant:`top-accent`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Button, Flex, Popover, Stack, Text, TextField, Wrap } from '@manora-ui/react';

<Stack gap={7}>
  <Wrap>
    <Popover trigger={<Button>With a title</Button>} title="Pancakes">Ready in 20 minutes.</Popover>
    <Popover trigger={<Button variant="outline">Without</Button>}>Only text.</Popover>
    <Popover trigger={<Button variant="outline">Form</Button>} title="Rename" placement="bottom-start">
      {(close) => (
        <Stack gap={3}>
          <TextField label="Name" defaultValue="Pancakes" />
          <Button size="sm" onClick={close}>Save</Button>
        </Stack>
      )}
    </Popover>
  </Wrap>
  <Wrap justify="center">
    {(['start', 'top', 'bottom', 'end'] as const).map((placement) => (
      <Popover key={placement} placement={placement} trigger={<Button variant="outline">{placement}</Button>}>
        Moves to the other side if there is no room.
      </Popover>
    ))}
  </Wrap>
  <Flex justify="between">
    <Popover trigger={<Button variant="outline">Left edge</Button>}><Text>Stays on the screen.</Text></Popover>
    <Popover trigger={<Button variant="outline">Right edge</Button>}><Text>Stays on the screen.</Text></Popover>
  </Flex>
</Stack>`},{id:`Designs`,name:`Designs`,code:`import { Button, Popover, Stack, Wrap } from '@manora-ui/react';

<Stack>
  {(['elevated', 'outline', 'subtle', 'top-accent'] as const).map((variant) => (
    <Wrap key={variant}>
      {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Popover key={color} variant={variant} color={color} title="Pancakes" trigger={<Button size="sm" variant="outline">{variant}, {color}</Button>}>
          Ready in 20 minutes.
        </Popover>
      ))}
    </Wrap>
  ))}
  <Wrap><Popover radius="xl" trigger={<Button variant="outline">Radius xl</Button>}>Very round corners.</Popover></Wrap>
</Stack>`}],Progress:[{id:`Solid`,name:`Solid (default)`,code:`import { Progress } from '@manora-ui/react';

<Progress label="Upload" value={60} showValue variant="solid" />`,variant:`solid`,isPlain:!0},{id:`Striped`,name:`Striped`,code:`import { Progress } from '@manora-ui/react';

<Progress label="Upload" value={60} showValue variant="striped" />`,variant:`striped`,isPlain:!0},{id:`Gradient`,name:`Gradient`,code:`import { Progress } from '@manora-ui/react';

<Progress label="Upload" value={60} showValue variant="gradient" />`,variant:`gradient`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Progress } from '@manora-ui/react';

<Progress label="Upload" value={60} showValue variant="outline" />`,variant:`outline`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Progress } from '@manora-ui/react';

const colors = ['primary', 'neutral', 'success', 'warning', 'danger'] as const;

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  {colors.map((color) => <Progress key={color} label={color} color={color} value={60} showValue />)}
  {(['striped', 'gradient', 'outline'] as const).flatMap((variant) => (
    colors.map((color) => (
      <Progress key={variant + color} label={\`\${variant}, \${color}\`} variant={variant} color={color} size="lg" value={60} />
    ))
  ))}
  <Progress label="Small" size="sm" value={30} />
  <Progress label="Large" size="lg" value={30} />
  <Progress label="Unknown time" />
  <Progress label="Own text" value={3} max={8} showValue formatValue={(value, max) => \`\${value} of \${max} photos\`} />
</div>`}],RadioGroup:[{id:`Solid`,name:`Solid (default)`,code:`import { Radio, RadioGroup } from '@manora-ui/react';

<RadioGroup label="Plan" defaultValue="free" variant="solid">
  {[<Radio key="f" label="Free" value="free" />, <Radio key="p" label="Pro" value="pro" />]}
</RadioGroup>`,variant:`solid`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Radio, RadioGroup } from '@manora-ui/react';

<RadioGroup label="Plan" defaultValue="free" variant="subtle">
  {[<Radio key="f" label="Free" value="free" />, <Radio key="p" label="Pro" value="pro" />]}
</RadioGroup>`,variant:`subtle`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Radio, RadioGroup } from '@manora-ui/react';

<RadioGroup label="Plan" defaultValue="free" variant="outline">
  {[<Radio key="f" label="Free" value="free" />, <Radio key="p" label="Pro" value="pro" />]}
</RadioGroup>`,variant:`outline`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Radio, RadioGroup } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <RadioGroup label="Small" size="sm" defaultValue="free">
    <Radio label="Free" value="free" />
    <Radio label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup label="Medium" defaultValue="free">
    <Radio label="Free" value="free" />
    <Radio label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup label="Large" size="lg" defaultValue="free">
    <Radio label="Free" value="free" />
    <Radio label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup label="Required" required description="Help text" defaultValue="free">
    <Radio label="Free" value="free" />
    <Radio label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup label="Error" error="What went wrong" description="Help text" defaultValue="free">
    <Radio label="Free" value="free" />
    <Radio label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup label="Disabled" disabled defaultValue="free">
    <Radio label="Free" value="free" />
    <Radio label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup label="Horizontal" orientation="horizontal">
    <Radio label="Free" value="free" />
    <Radio label="Pro" value="pro" />
  </RadioGroup>
</div>`},{id:`Designs`,name:`Designs`,code:`import { Radio, RadioGroup } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
  {(['solid', 'subtle', 'outline'] as const).flatMap((variant) => (
    (['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
      <RadioGroup key={variant + color} label={\`\${variant}, \${color}\`} variant={variant} color={color} orientation="horizontal" defaultValue="free">
        <Radio label="Free" value="free" />
        <Radio label="Pro" value="pro" />
      </RadioGroup>
    ))
  ))}
  <RadioGroup label="Boxed" boxed defaultValue="pro">
    <Radio label="Free" value="free" description="For one person" />
    <Radio label="Pro" value="pro" description="For the whole family" />
  </RadioGroup>
  <RadioGroup label="Boxed, nothing selected" boxed orientation="horizontal">
    <Radio label="Free" value="free" />
    <Radio label="Pro" value="pro" />
  </RadioGroup>
</div>`}],Select:[{id:`Outline`,name:`Outline (default)`,code:`import { Select } from '@manora-ui/react';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="outline"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select>`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { Select } from '@manora-ui/react';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="filled"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select>`,variant:`filled`,isPlain:!0},{id:`Flushed`,name:`Flushed`,code:`import { Select } from '@manora-ui/react';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="flushed"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select>`,variant:`flushed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Select } from '@manora-ui/react';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="subtle"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select>`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Select } from '@manora-ui/react';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="elevated"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select>`,variant:`elevated`,isPlain:!0},{id:`Inset`,name:`Inset`,code:`import { Select } from '@manora-ui/react';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="inset"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select>`,variant:`inset`,isPlain:!0},{id:`Floating`,name:`Floating`,code:`import { Select } from '@manora-ui/react';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="floating"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select>`,variant:`floating`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { Select } from '@manora-ui/react';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="ghost"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select>`,variant:`ghost`,isPlain:!0},{id:`Accent`,name:`Accent`,code:`import { Select } from '@manora-ui/react';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="accent"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select>`,variant:`accent`,isPlain:!0},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it.`,code:`import { Select } from '@manora-ui/react';
// Picture is only for this example.

<Picture><Select
  label="Fruit"
  placeholder="Choose a fruit"
  style={{ maxWidth: 320 }}
  variant="glass"
>
  {[<option key="k">Apple</option>, <option key="o">Banana</option>]}
</Select></Picture>`,variant:`glass`},{id:`Overview`,name:`Overview`,code:`import { Select } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Select label="Small" size="sm" placeholder="Choose a fruit">
    <option>Apple</option>
    <option>Banana</option>
  </Select>
  <Select label="Medium" placeholder="Choose a fruit">
    <option>Apple</option>
    <option>Banana</option>
  </Select>
  <Select label="Large" size="lg" placeholder="Choose a fruit">
    <option>Apple</option>
    <option>Banana</option>
  </Select>
  <Select label="Required" required description="Help text" placeholder="Choose a fruit">
    <option>Apple</option>
    <option>Banana</option>
  </Select>
  <Select label="Error" error="What went wrong" description="Help text" placeholder="Choose a fruit">
    <option>Apple</option>
    <option>Banana</option>
  </Select>
  <Select label="Disabled" disabled placeholder="Choose a fruit">
    <option>Apple</option>
    <option>Banana</option>
  </Select>
</div>`},{id:`Variants`,name:`Variants`,code:`import { Select } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Select label="Outline" variant="outline" placeholder="Choose a fruit">
    <option>Apple</option>
  </Select>
  <Select label="Filled" variant="filled" placeholder="Choose a fruit">
    <option>Apple</option>
  </Select>
  <Select label="Filled, error" variant="filled" placeholder="Choose a fruit" error="What went wrong">
    <option>Apple</option>
  </Select>
  <Select label="Flushed" variant="flushed" placeholder="Choose a fruit">
    <option>Apple</option>
  </Select>
  <Select label="Flushed, error" variant="flushed" placeholder="Choose a fruit" error="What went wrong">
    <option>Apple</option>
  </Select>
</div>`}],Sidebar:[{id:`Line`,name:`Line (default)`,code:`import { Icon, Sidebar, SidebarGroup, SidebarItem } from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const orders = <Icon {...stroke}><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></Icon>;

const products = <Icon {...stroke}><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" /></Icon>;

const people = <Icon {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></Icon>;

const mail = <Icon {...stroke}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>;

const items = (
  <>
    <SidebarItem href="#" icon={home} current>Home</SidebarItem>
    <SidebarItem href="#" icon={mail} count={3}>Messages</SidebarItem>
    <SidebarGroup label="Shop">
      <SidebarItem href="#" icon={orders} count={12}>Orders</SidebarItem>
      <SidebarItem href="#" icon={products}>Products</SidebarItem>
      <SidebarItem href="#" icon={people}>Customers</SidebarItem>
    </SidebarGroup>
  </>
);

<Sidebar style={{ height: 400 }} variant="line">{items}</Sidebar>`,variant:`line`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Icon, Sidebar, SidebarGroup, SidebarItem } from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const orders = <Icon {...stroke}><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></Icon>;

const products = <Icon {...stroke}><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" /></Icon>;

const people = <Icon {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></Icon>;

const mail = <Icon {...stroke}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>;

const items = (
  <>
    <SidebarItem href="#" icon={home} current>Home</SidebarItem>
    <SidebarItem href="#" icon={mail} count={3}>Messages</SidebarItem>
    <SidebarGroup label="Shop">
      <SidebarItem href="#" icon={orders} count={12}>Orders</SidebarItem>
      <SidebarItem href="#" icon={products}>Products</SidebarItem>
      <SidebarItem href="#" icon={people}>Customers</SidebarItem>
    </SidebarGroup>
  </>
);

<Sidebar style={{ height: 400 }} variant="subtle">{items}</Sidebar>`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Icon, Sidebar, SidebarGroup, SidebarItem } from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const orders = <Icon {...stroke}><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></Icon>;

const products = <Icon {...stroke}><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" /></Icon>;

const people = <Icon {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></Icon>;

const mail = <Icon {...stroke}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>;

const items = (
  <>
    <SidebarItem href="#" icon={home} current>Home</SidebarItem>
    <SidebarItem href="#" icon={mail} count={3}>Messages</SidebarItem>
    <SidebarGroup label="Shop">
      <SidebarItem href="#" icon={orders} count={12}>Orders</SidebarItem>
      <SidebarItem href="#" icon={products}>Products</SidebarItem>
      <SidebarItem href="#" icon={people}>Customers</SidebarItem>
    </SidebarGroup>
  </>
);

<Sidebar style={{ height: 400 }} variant="elevated">{items}</Sidebar>`,variant:`elevated`,isPlain:!0},{id:`Solid`,name:`Solid`,code:`import { Icon, Sidebar, SidebarGroup, SidebarItem } from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const orders = <Icon {...stroke}><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></Icon>;

const products = <Icon {...stroke}><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" /></Icon>;

const people = <Icon {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></Icon>;

const mail = <Icon {...stroke}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>;

const items = (
  <>
    <SidebarItem href="#" icon={home} current>Home</SidebarItem>
    <SidebarItem href="#" icon={mail} count={3}>Messages</SidebarItem>
    <SidebarGroup label="Shop">
      <SidebarItem href="#" icon={orders} count={12}>Orders</SidebarItem>
      <SidebarItem href="#" icon={products}>Products</SidebarItem>
      <SidebarItem href="#" icon={people}>Customers</SidebarItem>
    </SidebarGroup>
  </>
);

<Sidebar style={{ height: 400 }} variant="solid">{items}</Sidebar>`,variant:`solid`,isPlain:!0},{id:`Collapsible`,name:`Collapsible`,description:`The button at the bottom leaves only the icons. Their names show up under the mouse and with the keyboard.`,code:`import {
  Avatar,
  Flex,
  Heading,
  HStack,
  Icon,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  Stack,
  Text,
} from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const orders = <Icon {...stroke}><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></Icon>;

const products = <Icon {...stroke}><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" /></Icon>;

const people = <Icon {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></Icon>;

const mail = <Icon {...stroke}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>;

const items = (
  <>
    <SidebarItem href="#" icon={home} current>Home</SidebarItem>
    <SidebarItem href="#" icon={mail} count={3}>Messages</SidebarItem>
    <SidebarGroup label="Shop">
      <SidebarItem href="#" icon={orders} count={12}>Orders</SidebarItem>
      <SidebarItem href="#" icon={products}>Products</SidebarItem>
      <SidebarItem href="#" icon={people}>Customers</SidebarItem>
    </SidebarGroup>
  </>
);

<Flex style={{ height: 480 }}>
  <Sidebar
    collapsible
    header={(collapsed) => <Heading level={2} size="md">{collapsed ? 'B' : 'Bakery'}</Heading>}
    footer={(collapsed) => (
      <HStack gap={3} align="center">
        <Avatar name="Anna Berg" size="sm" />
        {!collapsed && <Text size="sm">Anna Berg</Text>}
      </HStack>
    )}
  >
    {items}
  </Sidebar>
  <Stack padding={5}>
    <Heading level={3}>Home</Heading>
    <Text>The page takes the space that is left.</Text>
  </Stack>
</Flex>`},{id:`SmallScreens`,name:`Small screens`,description:"`useSidebar` makes it a drawer on small screens, with a button that opens it. Make the window narrow to see it.",code:`import {
  Flex,
  Heading,
  Icon,
  IconButton,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  Stack,
  Text,
  useSidebar,
} from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const orders = <Icon {...stroke}><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></Icon>;

const products = <Icon {...stroke}><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" /></Icon>;

const people = <Icon {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></Icon>;

const mail = <Icon {...stroke}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>;

const lines = <Icon {...stroke}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>;

const items = (
  <>
    <SidebarItem href="#" icon={home} current>Home</SidebarItem>
    <SidebarItem href="#" icon={mail} count={3}>Messages</SidebarItem>
    <SidebarGroup label="Shop">
      <SidebarItem href="#" icon={orders} count={12}>Orders</SidebarItem>
      <SidebarItem href="#" icon={products}>Products</SidebarItem>
      <SidebarItem href="#" icon={people}>Customers</SidebarItem>
    </SidebarGroup>
  </>
);

function Example() {
  const { isDrawer, show, sidebar } = useSidebar();
  return (
    <Flex direction={isDrawer ? 'column' : 'row'} style={{ height: 400 }}>
      {isDrawer && <IconButton label="Open the menu" variant="ghost" color="neutral" icon={lines} onClick={show} />}
      <Sidebar {...sidebar} header="Bakery">{items}</Sidebar>
      <Stack padding={5}>
        <Heading level={3}>Home</Heading>
        <Text>{isDrawer ? 'The menu is behind the button.' : 'There is enough room for the menu.'}</Text>
      </Stack>
    </Flex>
  );
}`},{id:`CollapsibleGroups`,name:`Collapsible groups`,description:`Groups that open and close, for long menus.`,code:`import { Icon, Sidebar, SidebarGroup, SidebarItem } from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const orders = <Icon {...stroke}><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></Icon>;

const products = <Icon {...stroke}><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" /></Icon>;

const people = <Icon {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></Icon>;

const mail = <Icon {...stroke}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>;

<Sidebar style={{ height: 400 }}>
  <SidebarGroup label="Shop" collapsible>
    <SidebarItem href="#" icon={orders} current>Orders</SidebarItem>
    <SidebarItem href="#" icon={products}>Products</SidebarItem>
  </SidebarGroup>
  <SidebarGroup label="People" collapsible defaultOpen={false}>
    <SidebarItem href="#" icon={people}>Customers</SidebarItem>
    <SidebarItem href="#" icon={mail}>Messages</SidebarItem>
  </SidebarGroup>
</Sidebar>`},{id:`Buttons`,name:`Buttons`,description:"Without `href`, an item is a button.",code:`import { useState } from 'react';
import { Sidebar, SidebarItem } from '@manora-ui/react';

function Example() {
  const [page, setPage] = useState('Home');
  return (
    <Sidebar label="Pages" style={{ height: 240 }}>
      {['Home', 'Orders', 'Products'].map((name) => (
        <SidebarItem key={name} current={name === page} onClick={() => setPage(name)}>{name}</SidebarItem>
      ))}
    </Sidebar>
  );
}`},{id:`Sizes`,name:`Sizes`,code:`import { Icon, Sidebar, SidebarGroup, SidebarItem, Wrap } from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const orders = <Icon {...stroke}><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></Icon>;

const products = <Icon {...stroke}><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" /></Icon>;

const people = <Icon {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></Icon>;

const mail = <Icon {...stroke}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>;

const items = (
  <>
    <SidebarItem href="#" icon={home} current>Home</SidebarItem>
    <SidebarItem href="#" icon={mail} count={3}>Messages</SidebarItem>
    <SidebarGroup label="Shop">
      <SidebarItem href="#" icon={orders} count={12}>Orders</SidebarItem>
      <SidebarItem href="#" icon={products}>Products</SidebarItem>
      <SidebarItem href="#" icon={people}>Customers</SidebarItem>
    </SidebarGroup>
  </>
);

<Wrap gap={5} align="start">
  {(['sm', 'md', 'lg'] as const).map((size) => (
    <Sidebar key={size} label={size} size={size} variant="subtle" style={{ height: 360 }}>{items}</Sidebar>
  ))}
</Wrap>`},{id:`Variants`,name:`Variants`,code:`import { Icon, Sidebar, SidebarGroup, SidebarItem, Wrap } from '@manora-ui/react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const home = <Icon {...stroke}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Icon>;

const orders = <Icon {...stroke}><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></Icon>;

const products = <Icon {...stroke}><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" /></Icon>;

const people = <Icon {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" /></Icon>;

const mail = <Icon {...stroke}><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></Icon>;

const items = (
  <>
    <SidebarItem href="#" icon={home} current>Home</SidebarItem>
    <SidebarItem href="#" icon={mail} count={3}>Messages</SidebarItem>
    <SidebarGroup label="Shop">
      <SidebarItem href="#" icon={orders} count={12}>Orders</SidebarItem>
      <SidebarItem href="#" icon={products}>Products</SidebarItem>
      <SidebarItem href="#" icon={people}>Customers</SidebarItem>
    </SidebarGroup>
  </>
);

<Wrap gap={5} align="start">
  {(['line', 'subtle', 'elevated', 'solid'] as const).map((variant) => (
    <Sidebar key={variant} label={variant} variant={variant} style={{ height: 360 }}>{items}</Sidebar>
  ))}
</Wrap>`}],Skeleton:[{id:`Pulse`,name:`Pulse (default)`,code:`import { Skeleton } from '@manora-ui/react';

<Skeleton style={{ width: 200, height: 24 }} variant="pulse" />`,variant:`pulse`,isPlain:!0},{id:`Wave`,name:`Wave`,code:`import { Skeleton } from '@manora-ui/react';

<Skeleton style={{ width: 200, height: 24 }} variant="wave" />`,variant:`wave`,isPlain:!0},{id:`Still`,name:`Still`,code:`import { Skeleton } from '@manora-ui/react';

<Skeleton style={{ width: 200, height: 24 }} variant="still" />`,variant:`still`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Skeleton } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Skeleton lines={3} />
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    <Skeleton circle />
    <Skeleton style={{ flex: 1, height: 20 }} />
  </div>
  <Skeleton><p style={{ margin: 0 }}>As large as this text</p></Skeleton>
  <Skeleton loading={false}><p style={{ margin: 0 }}>Loaded</p></Skeleton>
</div>`},{id:`Designs`,name:`Designs`,code:`import { Skeleton } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
  {(['pulse', 'wave', 'still'] as const).map((variant) => <Skeleton key={variant} variant={variant} lines={3} />)}
  <Skeleton variant="wave" circle />
</div>`}],SkipNav:[{id:`Default`,name:`Default`,code:`import { SkipNavLink } from '@manora-ui/react';

<SkipNavLink />`},{id:`Overview`,name:`Overview`,code:`import { Link, SkipNavContent, SkipNavLink, Stack, Text } from '@manora-ui/react';

<Stack gap={4}>
  <SkipNavLink />
  <Text>Click on this text, then press Tab to see the skip link. Enter jumps over the three links.</Text>
  <Link href="#">Menu one</Link>
  <Link href="#">Menu two</Link>
  <Link href="#">Menu three</Link>
  <SkipNavContent><Text>Main content with a <Link href="#">link</Link>.</Text></SkipNavContent>
</Stack>`}],Slider:[{id:`Solid`,name:`Solid (default)`,code:`import { Slider } from '@manora-ui/react';

<Slider
  label="Volume"
  min={0}
  max={100}
  step={5}
  showValue
  formatValue={(value: number) => \`\${value}%\`}
  style={{ maxWidth: 320 }}
  variant="solid"
/>`,variant:`solid`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Slider } from '@manora-ui/react';

<Slider
  label="Volume"
  min={0}
  max={100}
  step={5}
  showValue
  formatValue={(value: number) => \`\${value}%\`}
  style={{ maxWidth: 320 }}
  variant="outline"
/>`,variant:`outline`,isPlain:!0},{id:`Thick`,name:`Thick`,code:`import { Slider } from '@manora-ui/react';

<Slider
  label="Volume"
  min={0}
  max={100}
  step={5}
  showValue
  formatValue={(value: number) => \`\${value}%\`}
  style={{ maxWidth: 320 }}
  variant="thick"
/>`,variant:`thick`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Slider } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Slider label="Small" size="sm" defaultValue={40} showValue />
  <Slider label="Medium" defaultValue={40} showValue />
  <Slider label="Large" size="lg" defaultValue={40} showValue />
  <Slider label="Error" error="What went wrong" description="Help text" defaultValue={40} showValue />
  <Slider label="Disabled" disabled defaultValue={40} showValue />
</div>`},{id:`Designs`,name:`Designs`,code:`import { Slider } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
  {(['solid', 'outline', 'thick'] as const).flatMap((variant) => (
    (['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
      <Slider key={variant + color} label={\`\${variant}, \${color}\`} variant={variant} color={color} defaultValue={40} />
    ))
  ))}
</div>`}],Spinner:[{id:`Ring`,name:`Ring (default)`,code:`import { Spinner } from '@manora-ui/react';

<Spinner variant="ring" />`,variant:`ring`,isPlain:!0},{id:`Dual`,name:`Dual`,code:`import { Spinner } from '@manora-ui/react';

<Spinner variant="dual" />`,variant:`dual`,isPlain:!0},{id:`Dots`,name:`Dots`,code:`import { Spinner } from '@manora-ui/react';

<Spinner variant="dots" />`,variant:`dots`,isPlain:!0},{id:`Bars`,name:`Bars`,code:`import { Spinner } from '@manora-ui/react';

<Spinner variant="bars" />`,variant:`bars`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Button, Spinner } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24 }}>
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => <Spinner key={size} size={size} />)}
  </div>
  <div><Button disabled><Spinner size="sm" /> Saving</Button></div>
</div>`},{id:`Designs`,name:`Designs`,code:`import { Spinner } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
  {(['ring', 'dual', 'dots', 'bars'] as const).map((variant) => (
    <div key={variant} style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => <Spinner key={size} variant={variant} size={size} />)}
      {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => <Spinner key={color} variant={variant} color={color} />)}
    </div>
  ))}
</div>`}],Stack:[{id:`Default`,name:`Default`,code:`import { type ReactNode } from 'react';
import { Stack, Center } from '@manora-ui/react';

const Tile = ({ children }: { children?: ReactNode }) => (
  <Center padding={4} style={{ borderRadius: 10, background: 'var(--manora-color-primary-surface)' }}>{children}</Center>
);

const tiles = (n: number) => Array.from({ length: n }, (_, i) => <Tile key={i}>{i + 1}</Tile>);

<Stack>{tiles(3)}</Stack>`},{id:`Overview`,name:`Overview`,code:`import { type ReactNode } from 'react';
import {
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  Spacer,
  Stack,
  Text,
  VStack,
  Center,
} from '@manora-ui/react';

const Tile = ({ children }: { children?: ReactNode }) => (
  <Center padding={4} style={{ borderRadius: 10, background: 'var(--manora-color-primary-surface)' }}>{children}</Center>
);

const tiles = (n: number) => Array.from({ length: n }, (_, i) => <Tile key={i}>{i + 1}</Tile>);

<Stack gap={6}>
  <Heading level={3}>Stack</Heading>
  <Stack>{tiles(3)}</Stack>
  <Heading level={3}>HStack, with a divider</Heading>
  <HStack gap={4}>{tiles(2)}<Divider orientation="vertical" />{tiles(1)}</HStack>
  <Heading level={3}>VStack</Heading>
  <VStack>{tiles(3)}</VStack>
  <Heading level={3}>Flex with a Spacer</Heading>
  <Flex align="center" gap={2}>
    <Text weight="semibold">Pancakes</Text>
    <Spacer />
    <Button variant="outline">Cancel</Button>
    <Button>Save</Button>
  </Flex>
</Stack>`}],Stat:[{id:`Plain`,name:`Plain (default)`,code:`import { Stat } from '@manora-ui/react';

<Stat
  label="Spending"
  value="120"
  unit="€"
  change="12% less than last week"
  trend="down"
  changeColor="success"
  variant="plain"
/>`,variant:`plain`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Stat } from '@manora-ui/react';

<Stat
  label="Spending"
  value="120"
  unit="€"
  change="12% less than last week"
  trend="down"
  changeColor="success"
  variant="elevated"
/>`,variant:`elevated`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Stat } from '@manora-ui/react';

<Stat
  label="Spending"
  value="120"
  unit="€"
  change="12% less than last week"
  trend="down"
  changeColor="success"
  variant="outline"
/>`,variant:`outline`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Stat } from '@manora-ui/react';

<Stat
  label="Spending"
  value="120"
  unit="€"
  change="12% less than last week"
  trend="down"
  changeColor="success"
  variant="subtle"
/>`,variant:`subtle`,isPlain:!0},{id:`LeftAccent`,name:`Left accent`,code:`import { Stat } from '@manora-ui/react';

<Stat
  label="Spending"
  value="120"
  unit="€"
  change="12% less than last week"
  trend="down"
  changeColor="success"
  variant="left-accent"
/>`,variant:`left-accent`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Card, CardBody, Stat } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Stat label="Small" size="sm" value="21.5" unit="km" />
  <Stat label="Medium" value="1,240" description="Since January" />
  <Stat label="Large" size="lg" value="98" unit="%" />
  <Card>
    <CardBody>
      <Stat label="Spending" value="120" unit="€" change="12% more than last week" trend="up" changeColor="danger" />
    </CardBody>
  </Card>
</div>`},{id:`Designs`,name:`Designs`,code:`import { Stat } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
  {(['plain', 'elevated', 'outline'] as const).map((variant) => (
    <Stat key={variant} variant={variant} label={variant} value="120" unit="€" change="12% less" trend="down" changeColor="success" />
  ))}
  {(['subtle', 'left-accent'] as const).flatMap((variant) => (
    (['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
      <Stat key={variant + color} variant={variant} color={color} label={\`\${variant}, \${color}\`} value="120" unit="€" />
    ))
  ))}
</div>`}],Stepper:[{id:`Solid`,name:`Solid (default)`,code:`import { Step, Stepper } from '@manora-ui/react';

const steps = [
  <Step key="account" title="Account" description="Name and email" />,
  <Step key="address" title="Address" description="Where to send it" />,
  <Step key="done" title="Finish" description="Check everything" />,
];

<Stepper completed={1} variant="solid">{steps}</Stepper>`,variant:`solid`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Step, Stepper } from '@manora-ui/react';

const steps = [
  <Step key="account" title="Account" description="Name and email" />,
  <Step key="address" title="Address" description="Where to send it" />,
  <Step key="done" title="Finish" description="Check everything" />,
];

<Stepper completed={1} variant="subtle">{steps}</Stepper>`,variant:`subtle`,isPlain:!0},{id:`Dots`,name:`Dots`,code:`import { Step, Stepper } from '@manora-ui/react';

const steps = [
  <Step key="account" title="Account" description="Name and email" />,
  <Step key="address" title="Address" description="Where to send it" />,
  <Step key="done" title="Finish" description="Check everything" />,
];

<Stepper completed={1} variant="dots">{steps}</Stepper>`,variant:`dots`,isPlain:!0},{id:`Bar`,name:`Bar`,code:`import { Step, Stepper } from '@manora-ui/react';

const steps = [
  <Step key="account" title="Account" description="Name and email" />,
  <Step key="address" title="Address" description="Where to send it" />,
  <Step key="done" title="Finish" description="Check everything" />,
];

<Stepper completed={1} variant="bar">{steps}</Stepper>`,variant:`bar`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { useState } from 'react';
import { Button, HStack, Stack, Step, Stepper } from '@manora-ui/react';

const steps = [
  <Step key="account" title="Account" description="Name and email" />,
  <Step key="address" title="Address" description="Where to send it" />,
  <Step key="done" title="Finish" description="Check everything" />,
];

function Example() {
  const [completed, setCompleted] = useState(1);
  return (
    <Stack gap={7}>
      <HStack>
        <Button variant="outline" disabled={completed === 0} onClick={() => setCompleted(completed - 1)}>Back</Button>
        <Button disabled={completed === 3} onClick={() => setCompleted(completed + 1)}>Next</Button>
      </HStack>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Stepper key={size} size={size} completed={completed}>{steps}</Stepper>
      ))}
      <Stepper orientation="vertical" completed={completed}>{steps}</Stepper>
    </Stack>
  );
}`},{id:`Designs`,name:`Designs`,code:`import { HStack, Stack, Step, Stepper } from '@manora-ui/react';

const steps = [
  <Step key="account" title="Account" description="Name and email" />,
  <Step key="address" title="Address" description="Where to send it" />,
  <Step key="done" title="Finish" description="Check everything" />,
];

<Stack gap={7}>
  {(['solid', 'subtle', 'dots', 'bar'] as const).map((variant) => (
    <Stepper key={variant} variant={variant} completed={1}>{steps}</Stepper>
  ))}
  <Stepper color="success" completed={1}>{steps}</Stepper>
  <Stepper color="neutral" completed={1}>{steps}</Stepper>
  <HStack align="start" gap={7}>
    {(['solid', 'subtle', 'dots', 'bar'] as const).map((variant) => (
      <Stepper key={variant} variant={variant} orientation="vertical" completed={1}>{steps}</Stepper>
    ))}
  </HStack>
</Stack>`}],Switch:[{id:`Solid`,name:`Solid (default)`,code:`import { Switch } from '@manora-ui/react';

<Switch label="Wi-Fi" variant="solid" defaultChecked />`,variant:`solid`},{id:`Subtle`,name:`Subtle`,code:`import { Switch } from '@manora-ui/react';

<Switch label="Wi-Fi" variant="subtle" defaultChecked />`,variant:`subtle`},{id:`Outline`,name:`Outline`,code:`import { Switch } from '@manora-ui/react';

<Switch label="Wi-Fi" variant="outline" defaultChecked />`,variant:`outline`},{id:`Overview`,name:`Overview`,code:`import { Switch } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Switch label="Small" size="sm" defaultChecked />
  <Switch label="Medium" defaultChecked />
  <Switch label="Large" size="lg" defaultChecked />
  <Switch label="Required" required description="Help text" defaultChecked />
  <Switch label="Error" error="What went wrong" description="Help text" defaultChecked />
  <Switch label="Disabled" disabled defaultChecked />
  <Switch label="Off" />
</div>`},{id:`Designs`,name:`Designs`,code:`import { Switch } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
  {(['solid', 'subtle', 'outline'] as const).map((variant) => (
    <div key={variant} style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => <Switch key={color} label={color} variant={variant} color={color} defaultChecked />)}
    </div>
  ))}
  <Switch boxed label="Boxed" description="The whole box can be clicked." defaultChecked />
  <Switch boxed label="Boxed, off" description="The whole box can be clicked." />
  <Switch boxed variant="outline" color="danger" label="Boxed, outline" defaultChecked />
</div>`}],Table:[{id:`Simple`,name:`Simple (default)`,code:`import { Table } from '@manora-ui/react';

const rows = (
  <>
    <thead>
      <tr><th scope="col">Product</th><th scope="col">Status</th><th scope="col" data-numeric>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Notebook</td><td>In stock</td><td data-numeric>4.50 €</td></tr>
      <tr><td>Backpack</td><td>Sold out</td><td data-numeric>39.00 €</td></tr>
      <tr><td>Water bottle</td><td>In stock</td><td data-numeric>12.90 €</td></tr>
    </tbody>
  </>
);

<Table caption="Products" variant="simple">{rows}</Table>`,variant:`simple`,isPlain:!0},{id:`Striped`,name:`Striped`,code:`import { Table } from '@manora-ui/react';

const rows = (
  <>
    <thead>
      <tr><th scope="col">Product</th><th scope="col">Status</th><th scope="col" data-numeric>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Notebook</td><td>In stock</td><td data-numeric>4.50 €</td></tr>
      <tr><td>Backpack</td><td>Sold out</td><td data-numeric>39.00 €</td></tr>
      <tr><td>Water bottle</td><td>In stock</td><td data-numeric>12.90 €</td></tr>
    </tbody>
  </>
);

<Table caption="Products" variant="striped">{rows}</Table>`,variant:`striped`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Table } from '@manora-ui/react';

const rows = (
  <>
    <thead>
      <tr><th scope="col">Product</th><th scope="col">Status</th><th scope="col" data-numeric>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Notebook</td><td>In stock</td><td data-numeric>4.50 €</td></tr>
      <tr><td>Backpack</td><td>Sold out</td><td data-numeric>39.00 €</td></tr>
      <tr><td>Water bottle</td><td>In stock</td><td data-numeric>12.90 €</td></tr>
    </tbody>
  </>
);

<Table caption="Products" variant="outline">{rows}</Table>`,variant:`outline`,isPlain:!0},{id:`Grid`,name:`Grid`,code:`import { Table } from '@manora-ui/react';

const rows = (
  <>
    <thead>
      <tr><th scope="col">Product</th><th scope="col">Status</th><th scope="col" data-numeric>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Notebook</td><td>In stock</td><td data-numeric>4.50 €</td></tr>
      <tr><td>Backpack</td><td>Sold out</td><td data-numeric>39.00 €</td></tr>
      <tr><td>Water bottle</td><td>In stock</td><td data-numeric>12.90 €</td></tr>
    </tbody>
  </>
);

<Table caption="Products" variant="grid">{rows}</Table>`,variant:`grid`,isPlain:!0},{id:`ColoredHeader`,name:`Colored header`,code:`import { Table } from '@manora-ui/react';

const rows = (
  <>
    <thead>
      <tr><th scope="col">Product</th><th scope="col">Status</th><th scope="col" data-numeric>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Notebook</td><td>In stock</td><td data-numeric>4.50 €</td></tr>
      <tr><td>Backpack</td><td>Sold out</td><td data-numeric>39.00 €</td></tr>
      <tr><td>Water bottle</td><td>In stock</td><td data-numeric>12.90 €</td></tr>
    </tbody>
  </>
);

<Table caption="Products" variant="colored-header">{rows}</Table>`,variant:`colored-header`,isPlain:!0},{id:`Sortable`,name:`Sortable`,code:`import {
  Badge,
  Pagination,
  SortHeader,
  Stack,
  Table,
  useTable,
  type TableProps,
} from '@manora-ui/react';

const status = ['In stock', 'Sold out', 'On sale'] as const;

const products = Array.from({ length: 57 }, (_, i) => ({
  name: \`Product \${i + 1}\`,
  status: status[(i * 7) % 3] ?? 'In stock',
  // Some products have no price yet.
  price: i % 9 === 4 ? undefined : 16 + ((i * 37) % 90) / 10,
}));

function SortedProducts({ pageSize, ...props }: Partial<TableProps> & { pageSize?: number }) {
  const table = useTable(pageSize ? products : products.slice(0, 8), {
    defaultSort: { key: 'name', direction: 'ascending' }, ...(pageSize && { pageSize }),
  });
  return (
    <Stack>
      <Table {...props} caption="Products">
        <thead>
          <tr>
            <SortHeader {...table.header('name')}>Product</SortHeader>
            <SortHeader {...table.header('status')}>Status</SortHeader>
            <SortHeader {...table.header('price')} data-numeric>Price</SortHeader>
          </tr>
        </thead>
        <tbody>
          {table.rows.map((product) => (
            <tr key={product.name}>
              <td>{product.name}</td>
              <td><Badge color={product.status === 'Sold out' ? 'neutral' : 'success'}>{product.status}</Badge></td>
              <td data-numeric>{product.price === undefined ? '–' : \`\${product.price.toFixed(2)} €\`}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      {pageSize && <Pagination {...table.pagination} size="sm" showRange pageSizes={[5, 10, 25]} />}
    </Stack>
  );
}

<SortedProducts variant="simple" size="md" />`},{id:`SortableColoredHeader`,name:`Sortable colored header`,code:`import {
  Badge,
  Pagination,
  SortHeader,
  Stack,
  Table,
  useTable,
  type TableProps,
} from '@manora-ui/react';

const status = ['In stock', 'Sold out', 'On sale'] as const;

const products = Array.from({ length: 57 }, (_, i) => ({
  name: \`Product \${i + 1}\`,
  status: status[(i * 7) % 3] ?? 'In stock',
  // Some products have no price yet.
  price: i % 9 === 4 ? undefined : 16 + ((i * 37) % 90) / 10,
}));

function SortedProducts({ pageSize, ...props }: Partial<TableProps> & { pageSize?: number }) {
  const table = useTable(pageSize ? products : products.slice(0, 8), {
    defaultSort: { key: 'name', direction: 'ascending' }, ...(pageSize && { pageSize }),
  });
  return (
    <Stack>
      <Table {...props} caption="Products">
        <thead>
          <tr>
            <SortHeader {...table.header('name')}>Product</SortHeader>
            <SortHeader {...table.header('status')}>Status</SortHeader>
            <SortHeader {...table.header('price')} data-numeric>Price</SortHeader>
          </tr>
        </thead>
        <tbody>
          {table.rows.map((product) => (
            <tr key={product.name}>
              <td>{product.name}</td>
              <td><Badge color={product.status === 'Sold out' ? 'neutral' : 'success'}>{product.status}</Badge></td>
              <td data-numeric>{product.price === undefined ? '–' : \`\${product.price.toFixed(2)} €\`}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      {pageSize && <Pagination {...table.pagination} size="sm" showRange pageSizes={[5, 10, 25]} />}
    </Stack>
  );
}

<SortedProducts variant="colored-header" />`},{id:`WithPages`,name:`With pages`,code:`import {
  Badge,
  Card,
  Pagination,
  SortHeader,
  Stack,
  Table,
  useTable,
  type TableProps,
} from '@manora-ui/react';

const status = ['In stock', 'Sold out', 'On sale'] as const;

const products = Array.from({ length: 57 }, (_, i) => ({
  name: \`Product \${i + 1}\`,
  status: status[(i * 7) % 3] ?? 'In stock',
  // Some products have no price yet.
  price: i % 9 === 4 ? undefined : 16 + ((i * 37) % 90) / 10,
}));

function SortedProducts({ pageSize, ...props }: Partial<TableProps> & { pageSize?: number }) {
  const table = useTable(pageSize ? products : products.slice(0, 8), {
    defaultSort: { key: 'name', direction: 'ascending' }, ...(pageSize && { pageSize }),
  });
  return (
    <Stack>
      <Table {...props} caption="Products">
        <thead>
          <tr>
            <SortHeader {...table.header('name')}>Product</SortHeader>
            <SortHeader {...table.header('status')}>Status</SortHeader>
            <SortHeader {...table.header('price')} data-numeric>Price</SortHeader>
          </tr>
        </thead>
        <tbody>
          {table.rows.map((product) => (
            <tr key={product.name}>
              <td>{product.name}</td>
              <td><Badge color={product.status === 'Sold out' ? 'neutral' : 'success'}>{product.status}</Badge></td>
              <td data-numeric>{product.price === undefined ? '–' : \`\${product.price.toFixed(2)} €\`}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      {pageSize && <Pagination {...table.pagination} size="sm" showRange pageSizes={[5, 10, 25]} />}
    </Stack>
  );
}

<Card style={{ padding: 16 }}><SortedProducts pageSize={10} /></Card>`},{id:`Overview`,name:`Overview`,code:`import { Card, Table } from '@manora-ui/react';

const rows = (
  <>
    <thead>
      <tr><th scope="col">Product</th><th scope="col">Status</th><th scope="col" data-numeric>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Notebook</td><td>In stock</td><td data-numeric>4.50 €</td></tr>
      <tr><td>Backpack</td><td>Sold out</td><td data-numeric>39.00 €</td></tr>
      <tr><td>Water bottle</td><td>In stock</td><td data-numeric>12.90 €</td></tr>
    </tbody>
  </>
);

<div style={{ display: 'grid', gap: 32, maxWidth: 640 }}>
  <Table caption="Simple">{rows}</Table>
  <Table caption="Striped" variant="striped">{rows}</Table>
  <Table caption="Outline" variant="outline">{rows}</Table>
  <Table caption="Grid" variant="grid">{rows}</Table>
  <Table caption="Colored header" variant="colored-header">{rows}</Table>
  <Table caption="Small" size="sm">{rows}</Table>
  <Card><Table caption="Inside a card">{rows}</Table></Card>
  <div style={{ width: 240 }}><Table caption="Scrolls when narrow">{rows}</Table></div>
</div>`}],Tabs:[{id:`Line`,name:`Line (default)`,code:`import { Tab, TabList, TabPanel, Tabs } from '@manora-ui/react';

const content = (
  <>
    <TabList label="Settings">
      <Tab value="profile">Profile</Tab>
      <Tab value="users">Users</Tab>
      <Tab value="messages">Messages</Tab>
      <Tab value="billing" disabled>Billing</Tab>
    </TabList>
    <TabPanel value="profile">Your name and picture.</TabPanel>
    <TabPanel value="users">Nok and Anna.</TabPanel>
    <TabPanel value="messages">No new messages.</TabPanel>
    <TabPanel value="billing">Nothing to pay.</TabPanel>
  </>
);

<Tabs defaultValue="profile" variant="line">{content}</Tabs>`,variant:`line`,isPlain:!0},{id:`Enclosed`,name:`Enclosed`,code:`import { Tab, TabList, TabPanel, Tabs } from '@manora-ui/react';

const content = (
  <>
    <TabList label="Settings">
      <Tab value="profile">Profile</Tab>
      <Tab value="users">Users</Tab>
      <Tab value="messages">Messages</Tab>
      <Tab value="billing" disabled>Billing</Tab>
    </TabList>
    <TabPanel value="profile">Your name and picture.</TabPanel>
    <TabPanel value="users">Nok and Anna.</TabPanel>
    <TabPanel value="messages">No new messages.</TabPanel>
    <TabPanel value="billing">Nothing to pay.</TabPanel>
  </>
);

<Tabs defaultValue="profile" variant="enclosed">{content}</Tabs>`,variant:`enclosed`,isPlain:!0},{id:`EnclosedColored`,name:`Enclosed colored`,code:`import { Tab, TabList, TabPanel, Tabs } from '@manora-ui/react';

const content = (
  <>
    <TabList label="Settings">
      <Tab value="profile">Profile</Tab>
      <Tab value="users">Users</Tab>
      <Tab value="messages">Messages</Tab>
      <Tab value="billing" disabled>Billing</Tab>
    </TabList>
    <TabPanel value="profile">Your name and picture.</TabPanel>
    <TabPanel value="users">Nok and Anna.</TabPanel>
    <TabPanel value="messages">No new messages.</TabPanel>
    <TabPanel value="billing">Nothing to pay.</TabPanel>
  </>
);

<Tabs defaultValue="profile" variant="enclosed-colored">{content}</Tabs>`,variant:`enclosed-colored`,isPlain:!0},{id:`SoftRounded`,name:`Soft rounded`,code:`import { Tab, TabList, TabPanel, Tabs } from '@manora-ui/react';

const content = (
  <>
    <TabList label="Settings">
      <Tab value="profile">Profile</Tab>
      <Tab value="users">Users</Tab>
      <Tab value="messages">Messages</Tab>
      <Tab value="billing" disabled>Billing</Tab>
    </TabList>
    <TabPanel value="profile">Your name and picture.</TabPanel>
    <TabPanel value="users">Nok and Anna.</TabPanel>
    <TabPanel value="messages">No new messages.</TabPanel>
    <TabPanel value="billing">Nothing to pay.</TabPanel>
  </>
);

<Tabs defaultValue="profile" variant="soft-rounded">{content}</Tabs>`,variant:`soft-rounded`,isPlain:!0},{id:`SolidRounded`,name:`Solid rounded`,code:`import { Tab, TabList, TabPanel, Tabs } from '@manora-ui/react';

const content = (
  <>
    <TabList label="Settings">
      <Tab value="profile">Profile</Tab>
      <Tab value="users">Users</Tab>
      <Tab value="messages">Messages</Tab>
      <Tab value="billing" disabled>Billing</Tab>
    </TabList>
    <TabPanel value="profile">Your name and picture.</TabPanel>
    <TabPanel value="users">Nok and Anna.</TabPanel>
    <TabPanel value="messages">No new messages.</TabPanel>
    <TabPanel value="billing">Nothing to pay.</TabPanel>
  </>
);

<Tabs defaultValue="profile" variant="solid-rounded">{content}</Tabs>`,variant:`solid-rounded`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Tab, TabList, TabPanel, Tabs } from '@manora-ui/react';

const content = (
  <>
    <TabList label="Settings">
      <Tab value="profile">Profile</Tab>
      <Tab value="users">Users</Tab>
      <Tab value="messages">Messages</Tab>
      <Tab value="billing" disabled>Billing</Tab>
    </TabList>
    <TabPanel value="profile">Your name and picture.</TabPanel>
    <TabPanel value="users">Nok and Anna.</TabPanel>
    <TabPanel value="messages">No new messages.</TabPanel>
    <TabPanel value="billing">Nothing to pay.</TabPanel>
  </>
);

<Tabs defaultValue="profile" variant="outline">{content}</Tabs>`,variant:`outline`,isPlain:!0},{id:`Segmented`,name:`Segmented`,code:`import { Tab, TabList, TabPanel, Tabs } from '@manora-ui/react';

const content = (
  <>
    <TabList label="Settings">
      <Tab value="profile">Profile</Tab>
      <Tab value="users">Users</Tab>
      <Tab value="messages">Messages</Tab>
      <Tab value="billing" disabled>Billing</Tab>
    </TabList>
    <TabPanel value="profile">Your name and picture.</TabPanel>
    <TabPanel value="users">Nok and Anna.</TabPanel>
    <TabPanel value="messages">No new messages.</TabPanel>
    <TabPanel value="billing">Nothing to pay.</TabPanel>
  </>
);

<Tabs defaultValue="profile" variant="segmented">{content}</Tabs>`,variant:`segmented`,isPlain:!0},{id:`Pill`,name:`Pill`,code:`import { Icon, Tab, TabList, TabPanel, Tabs } from '@manora-ui/react';

const inbox = <Icon><path d="M3 5h18v14H3zM3 7l9 6 9-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon>;

const drafts = <Icon><path d="M4 20l1-4L16 5l3 3L8 19z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon>;

const sent = <Icon><path d="M3 11l18-8-7 18-3-7zM11 14L21 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon>;

const withIcons = (
  <>
    <TabList label="Mail">
      <Tab value="inbox" icon={inbox} count={12}>Inbox</Tab>
      <Tab value="drafts" icon={drafts} count={0}>Drafts</Tab>
      <Tab value="sent" icon={sent} count={74}>Sent</Tab>
    </TabList>
    <TabPanel value="inbox">12 new messages.</TabPanel>
    <TabPanel value="drafts">No drafts.</TabPanel>
    <TabPanel value="sent">74 messages sent.</TabPanel>
  </>
);

<Tabs defaultValue="inbox" variant="pill">{withIcons}</Tabs>`,variant:`pill`},{id:`Overview`,name:`Overview`,code:`import { Heading, Icon, Stack, Tab, TabList, TabPanel, Tabs, Text } from '@manora-ui/react';

const content = (
  <>
    <TabList label="Settings">
      <Tab value="profile">Profile</Tab>
      <Tab value="users">Users</Tab>
      <Tab value="messages">Messages</Tab>
      <Tab value="billing" disabled>Billing</Tab>
    </TabList>
    <TabPanel value="profile">Your name and picture.</TabPanel>
    <TabPanel value="users">Nok and Anna.</TabPanel>
    <TabPanel value="messages">No new messages.</TabPanel>
    <TabPanel value="billing">Nothing to pay.</TabPanel>
  </>
);

const inbox = <Icon><path d="M3 5h18v14H3zM3 7l9 6 9-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon>;

const drafts = <Icon><path d="M4 20l1-4L16 5l3 3L8 19z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon>;

const sent = <Icon><path d="M3 11l18-8-7 18-3-7zM11 14L21 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></Icon>;

const withIcons = (
  <>
    <TabList label="Mail">
      <Tab value="inbox" icon={inbox} count={12}>Inbox</Tab>
      <Tab value="drafts" icon={drafts} count={0}>Drafts</Tab>
      <Tab value="sent" icon={sent} count={74}>Sent</Tab>
    </TabList>
    <TabPanel value="inbox">12 new messages.</TabPanel>
    <TabPanel value="drafts">No drafts.</TabPanel>
    <TabPanel value="sent">74 messages sent.</TabPanel>
  </>
);

<Stack gap={6}>
  {(['line', 'enclosed', 'enclosed-colored', 'soft-rounded', 'solid-rounded', 'outline', 'segmented', 'pill'] as const).map((variant) => (
    <Stack key={variant}>
      <Text weight="semibold">{variant}</Text>
      <Tabs variant={variant} defaultValue="profile">{content}</Tabs>
    </Stack>
  ))}
  <Heading level={3}>Vertical</Heading>
  {(['line', 'enclosed', 'enclosed-colored', 'soft-rounded', 'solid-rounded', 'outline', 'segmented', 'pill'] as const).map((variant) => (
    <Tabs key={variant} variant={variant} orientation="vertical" defaultValue="profile">{content}</Tabs>
  ))}
  <Heading level={3}>Icons and numbers</Heading>
  {(['line', 'solid-rounded', 'segmented', 'pill'] as const).map((variant) => (
    <Tabs key={variant} variant={variant} defaultValue="inbox">{withIcons}</Tabs>
  ))}
  <Tabs variant="pill" size="sm" defaultValue="inbox">{withIcons}</Tabs>
  <Tabs variant="pill" size="lg" defaultValue="inbox">{withIcons}</Tabs>
  <Heading level={3}>Sizes and full width</Heading>
  <Tabs size="sm" defaultValue="profile">{content}</Tabs>
  <Tabs size="lg" defaultValue="profile">{content}</Tabs>
  <Tabs fitted defaultValue="profile">{content}</Tabs>
</Stack>`}],Tag:[{id:`Subtle`,name:`Subtle (default)`,code:`import { Tag } from '@manora-ui/react';

<Tag variant="subtle">Travel</Tag>`,variant:`subtle`,isPlain:!0},{id:`Solid`,name:`Solid`,code:`import { Tag } from '@manora-ui/react';

<Tag variant="solid" color="primary">Travel</Tag>`,variant:`solid`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Tag } from '@manora-ui/react';

<Tag variant="outline" color="primary">Travel</Tag>`,variant:`outline`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Tag } from '@manora-ui/react';

<Tag variant="elevated" color="primary">Travel</Tag>`,variant:`elevated`,isPlain:!0},{id:`Inverted`,name:`Inverted`,code:`import { Tag } from '@manora-ui/react';

<Tag variant="inverted" color="primary">Travel</Tag>`,variant:`inverted`,isPlain:!0},{id:`Dot`,name:`Dot`,code:`import { Tag } from '@manora-ui/react';

<Tag variant="dot" color="primary">Travel</Tag>`,variant:`dot`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Tag } from '@manora-ui/react';

const colors = ['primary', 'neutral', 'success', 'warning', 'danger'] as const;

<div style={{ display: 'grid', gap: 16 }}>
  {(['subtle', 'solid', 'outline', 'elevated', 'inverted', 'dot'] as const).map((variant) => (
    <div key={variant} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {colors.map((color) => <Tag key={color} variant={variant} color={color} onRemove={() => {}}>{color}</Tag>)}
    </div>
  ))}
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    <Tag size="sm">Small</Tag>
    <Tag>Medium</Tag>
    <Tag size="lg">Large</Tag>
  </div>
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    {(['none', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((radius) => (
      <Tag key={radius} radius={radius} color="primary">Radius {radius}</Tag>
    ))}
  </div>
</div>`}],Text:[{id:`Default`,name:`Default`,code:`import { Text } from '@manora-ui/react';

<Text>The shop is open.</Text>`},{id:`Overview`,name:`Overview`,code:`import { Grid, Stack, Text } from '@manora-ui/react';

const long = 'the shop opens early in the morning and closes late in the evening, every day of the week. '.repeat(4);

<Grid minChildWidth={260} gap={6}>
  <Stack>
    {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => <Text key={size} size={size}>Size {size}</Text>)}
  </Stack>
  <Stack>
    {(['regular', 'medium', 'semibold', 'bold'] as const).map((weight) => (
      <Text key={weight} weight={weight}>Weight {weight}</Text>
    ))}
  </Stack>
  <Stack>
    {(['muted', 'primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
      <Text key={color} color={color}>Color {color}</Text>
    ))}
  </Stack>
  <Stack gap={4}>
    <Text maxLines={1}>One line: {long}</Text>
    <Text maxLines={3}>Three lines: {long}</Text>
  </Stack>
</Grid>`}],TextField:[{id:`Outline`,name:`Outline (default)`,code:`import { TextField } from '@manora-ui/react';

<TextField label="Email" style={{ maxWidth: 320 }} variant="outline" />`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { TextField } from '@manora-ui/react';

<TextField label="Email" style={{ maxWidth: 320 }} variant="filled" />`,variant:`filled`,isPlain:!0},{id:`Flushed`,name:`Flushed`,code:`import { TextField } from '@manora-ui/react';

<TextField label="Email" style={{ maxWidth: 320 }} variant="flushed" />`,variant:`flushed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { TextField } from '@manora-ui/react';

<TextField label="Email" style={{ maxWidth: 320 }} variant="subtle" />`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { TextField } from '@manora-ui/react';

<TextField label="Email" style={{ maxWidth: 320 }} variant="elevated" />`,variant:`elevated`,isPlain:!0},{id:`Inset`,name:`Inset`,code:`import { TextField } from '@manora-ui/react';

<TextField label="Email" style={{ maxWidth: 320 }} variant="inset" />`,variant:`inset`,isPlain:!0},{id:`Floating`,name:`Floating`,code:`import { TextField } from '@manora-ui/react';

<TextField label="Email" style={{ maxWidth: 320 }} variant="floating" />`,variant:`floating`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { TextField } from '@manora-ui/react';

<TextField label="Email" style={{ maxWidth: 320 }} variant="ghost" />`,variant:`ghost`,isPlain:!0},{id:`Accent`,name:`Accent`,code:`import { TextField } from '@manora-ui/react';

<TextField label="Email" style={{ maxWidth: 320 }} variant="accent" />`,variant:`accent`,isPlain:!0},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it.`,code:`import { TextField } from '@manora-ui/react';
// Picture is only for this example.

<Picture><TextField label="Email" style={{ maxWidth: 320 }} variant="glass" /></Picture>`,variant:`glass`},{id:`WithDescription`,name:`With description`,code:`import { TextField } from '@manora-ui/react';

<TextField
  label="Email"
  style={{ maxWidth: 320 }}
  description="We only use this to sign you in."
/>`},{id:`WithError`,name:`With error`,code:`import { TextField } from '@manora-ui/react';

<TextField
  label="Email"
  style={{ maxWidth: 320 }}
  required
  defaultValue="nok@"
  error="Enter a full email address, like nok@example.com."
/>`},{id:`Overview`,name:`Overview`,code:`import { TextField } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <TextField label="Small" size="sm" placeholder="Placeholder" />
  <TextField label="Medium" placeholder="Placeholder" />
  <TextField label="Large" size="lg" placeholder="Placeholder" />
  <TextField label="Required" required description="Help text" />
  <TextField label="Error" defaultValue="Wrong value" error="What went wrong" description="Help text" />
  <TextField label="Disabled" disabled defaultValue="Cannot be changed" />
</div>`},{id:`Variants`,name:`Variants`,code:`import { TextField } from '@manora-ui/react';
// Picture is only for this example.

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <TextField label="Outline" variant="outline" placeholder="Placeholder" />
  <TextField label="Filled" variant="filled" placeholder="Placeholder" />
  <TextField label="Filled, error" variant="filled" placeholder="Placeholder" error="What went wrong" />
  <TextField label="Flushed" variant="flushed" placeholder="Placeholder" />
  <TextField label="Flushed, error" variant="flushed" placeholder="Placeholder" error="What went wrong" />
  <TextField label="Subtle" variant="subtle" placeholder="Placeholder" />
  <TextField label="Elevated" variant="elevated" placeholder="Placeholder" />
  {(['inset', 'floating', 'ghost', 'accent'] as const).flatMap((variant) => [
    <TextField key={variant} label={variant} variant={variant} placeholder="Placeholder" />,
    <TextField key={\`\${variant}-text\`} label={\`\${variant}, with text\`} variant={variant} defaultValue="nok@example.com" />,
    <TextField key={\`\${variant}-error\`} label={\`\${variant}, error\`} variant={variant} defaultValue="nok@" error="What went wrong" />,
  ])}
  <Picture>
    <TextField label="Glass" variant="glass" placeholder="Placeholder" description="Help text" />
    <TextField label="Glass, error" variant="glass" defaultValue="nok@" error="What went wrong" />
  </Picture>
  {(['none', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((radius) => (
    <TextField key={radius} label={\`Radius \${radius}\`} radius={radius} placeholder="Placeholder" />
  ))}
</div>`}],Textarea:[{id:`Outline`,name:`Outline (default)`,code:`import { Textarea } from '@manora-ui/react';

<Textarea label="Notes" style={{ maxWidth: 320 }} variant="outline" />`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { Textarea } from '@manora-ui/react';

<Textarea label="Notes" style={{ maxWidth: 320 }} variant="filled" />`,variant:`filled`,isPlain:!0},{id:`Flushed`,name:`Flushed`,code:`import { Textarea } from '@manora-ui/react';

<Textarea label="Notes" style={{ maxWidth: 320 }} variant="flushed" />`,variant:`flushed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Textarea } from '@manora-ui/react';

<Textarea label="Notes" style={{ maxWidth: 320 }} variant="subtle" />`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { Textarea } from '@manora-ui/react';

<Textarea label="Notes" style={{ maxWidth: 320 }} variant="elevated" />`,variant:`elevated`,isPlain:!0},{id:`Inset`,name:`Inset`,code:`import { Textarea } from '@manora-ui/react';

<Textarea label="Notes" style={{ maxWidth: 320 }} variant="inset" />`,variant:`inset`,isPlain:!0},{id:`Floating`,name:`Floating`,code:`import { Textarea } from '@manora-ui/react';

<Textarea label="Notes" style={{ maxWidth: 320 }} variant="floating" />`,variant:`floating`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { Textarea } from '@manora-ui/react';

<Textarea label="Notes" style={{ maxWidth: 320 }} variant="ghost" />`,variant:`ghost`,isPlain:!0},{id:`Accent`,name:`Accent`,code:`import { Textarea } from '@manora-ui/react';

<Textarea label="Notes" style={{ maxWidth: 320 }} variant="accent" />`,variant:`accent`,isPlain:!0},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it.`,code:`import { Textarea } from '@manora-ui/react';
// Picture is only for this example.

<Picture><Textarea label="Notes" style={{ maxWidth: 320 }} variant="glass" /></Picture>`,variant:`glass`},{id:`Overview`,name:`Overview`,code:`import { Textarea } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Textarea label="Small" size="sm" placeholder="Placeholder" />
  <Textarea label="Medium" placeholder="Placeholder" />
  <Textarea label="Large" size="lg" placeholder="Placeholder" />
  <Textarea label="Required" required description="Help text" placeholder="Placeholder" />
  <Textarea label="Error" error="What went wrong" description="Help text" placeholder="Placeholder" />
  <Textarea label="Disabled" disabled placeholder="Placeholder" />
</div>`},{id:`Variants`,name:`Variants`,code:`import { Textarea } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <Textarea label="Outline" variant="outline" placeholder="Placeholder" />
  <Textarea label="Filled" variant="filled" placeholder="Placeholder" />
  <Textarea label="Filled, error" variant="filled" placeholder="Placeholder" error="What went wrong" />
  <Textarea label="Flushed" variant="flushed" placeholder="Placeholder" />
  <Textarea label="Flushed, error" variant="flushed" placeholder="Placeholder" error="What went wrong" />
</div>`}],TimePicker:[{id:`Outline`,name:`Outline (default)`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  variant="outline"
/>`,variant:`outline`,isPlain:!0},{id:`Filled`,name:`Filled`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  variant="filled"
/>`,variant:`filled`,isPlain:!0},{id:`Flushed`,name:`Flushed`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  variant="flushed"
/>`,variant:`flushed`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  variant="subtle"
/>`,variant:`subtle`,isPlain:!0},{id:`Elevated`,name:`Elevated`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  variant="elevated"
/>`,variant:`elevated`,isPlain:!0},{id:`Inset`,name:`Inset`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  variant="inset"
/>`,variant:`inset`,isPlain:!0},{id:`Floating`,name:`Floating`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  variant="floating"
/>`,variant:`floating`,isPlain:!0},{id:`Ghost`,name:`Ghost`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  variant="ghost"
/>`,variant:`ghost`,isPlain:!0},{id:`Accent`,name:`Accent`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  variant="accent"
/>`,variant:`accent`,isPlain:!0},{id:`Glass`,name:`Glass`,description:`Glass needs something behind it.`,code:`import { TimePicker } from '@manora-ui/react';
// Picture is only for this example.

<Picture><TimePicker label="Wake up" defaultValue="06:30" style={{ maxWidth: 320 }} variant="glass" /></Picture>`,variant:`glass`},{id:`Round`,name:`Round`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  radius="full"
/>`},{id:`German`,name:`German`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Aufstehen"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  locale="de-DE"
/>`},{id:`AmPm`,name:`AM and PM`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="18:30"
  style={{ maxWidth: 320 }}
  locale="en-US"
/>`},{id:`EveryFiveMinutes`,name:`Every five minutes`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Wake up"
  defaultValue="06:30"
  style={{ maxWidth: 320 }}
  step={5}
/>`},{id:`WithLimits`,name:`With limits`,code:`import { TimePicker } from '@manora-ui/react';

<TimePicker
  label="Appointment"
  defaultValue="09:00"
  style={{ maxWidth: 320 }}
  description="08:30 to 17:00, not from 12:00 to 13:00"
  min="08:30"
  max="17:00"
  isTimeDisabled={(time) => time >= '12:00' && time < '13:00'}
/>`},{id:`Overview`,name:`Overview`,code:`import { TimePicker } from '@manora-ui/react';

<div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
  <TimePicker label="Empty" />
  <TimePicker label="Small" size="sm" defaultValue="06:30" />
  <TimePicker label="Medium" defaultValue="06:30" />
  <TimePicker label="Large" size="lg" defaultValue="06:30" />
  <TimePicker label="Required" required description="Help text" defaultValue="06:30" />
  <TimePicker label="Error" error="What went wrong" description="Help text" defaultValue="06:30" />
  <TimePicker label="Disabled" disabled defaultValue="06:30" />
</div>`}],Toast:[{id:`Subtle`,name:`Subtle`,code:`import { Button, toast, Toaster } from '@manora-ui/react';

<>
  <Button onClick={() => toast({ title: 'Saved', color: 'success' })}>Save</Button>
  <Toaster variant="subtle" />
</>`,variant:`subtle`,isPlain:!0},{id:`Solid`,name:`Solid (default)`,code:`import { Button, toast, Toaster } from '@manora-ui/react';

<>
  <Button onClick={() => toast({ title: 'Saved', color: 'success' })}>Save</Button>
  <Toaster variant="solid" />
</>`,variant:`solid`,isPlain:!0},{id:`Outline`,name:`Outline`,code:`import { Button, toast, Toaster } from '@manora-ui/react';

<>
  <Button onClick={() => toast({ title: 'Saved', color: 'success' })}>Save</Button>
  <Toaster variant="outline" />
</>`,variant:`outline`,isPlain:!0},{id:`Surface`,name:`Surface`,code:`import { Button, toast, Toaster } from '@manora-ui/react';

<>
  <Button onClick={() => toast({ title: 'Saved', color: 'success' })}>Save</Button>
  <Toaster variant="surface" />
</>`,variant:`surface`,isPlain:!0},{id:`Inverted`,name:`Inverted`,code:`import { Button, toast, Toaster } from '@manora-ui/react';

<>
  <Button onClick={() => toast({ title: 'Saved', color: 'success' })}>Save</Button>
  <Toaster variant="inverted" />
</>`,variant:`inverted`,isPlain:!0},{id:`LeftAccent`,name:`Left accent`,code:`import { Button, toast, Toaster } from '@manora-ui/react';

<>
  <Button onClick={() => toast({ title: 'Saved', color: 'success' })}>Save</Button>
  <Toaster variant="left-accent" />
</>`,variant:`left-accent`,isPlain:!0},{id:`TopAccent`,name:`Top accent`,code:`import { Button, toast, Toaster } from '@manora-ui/react';

<>
  <Button onClick={() => toast({ title: 'Saved', color: 'success' })}>Save</Button>
  <Toaster variant="top-accent" />
</>`,variant:`top-accent`,isPlain:!0},{id:`Designs`,name:`Designs`,description:`Each button shows one design in all five colors.`,code:`import { Button, Stack, toast, Toaster, Wrap } from '@manora-ui/react';

const colors = ['primary', 'neutral', 'success', 'warning', 'danger'] as const;

const variants = ['subtle', 'solid', 'outline', 'surface', 'inverted', 'left-accent', 'top-accent'] as const;

const radii = ['none', 'sm', 'md', 'lg', 'xl', 'full', 20] as const;

<Stack gap={5}>
  <Wrap>
    {variants.map((variant) => (
      <Button
        key={variant}
        variant="outline"
        onClick={() => {
          toast.closeAll();
          for (const color of colors) toast({ title: \`\${variant}, \${color}\`, description: 'Ready in 20 minutes.', variant, color });
        }}
      >
        {variant}
      </Button>
    ))}
  </Wrap>
  <Wrap>
    {radii.map((radius) => (
      <Button
        key={radius}
        variant="outline"
        color="neutral"
        onClick={() => {
          toast.closeAll();
          for (const variant of variants) toast({ title: \`\${variant}, radius \${radius}\`, variant, radius, color: 'success' });
        }}
      >
        Radius {radius}
      </Button>
    ))}
  </Wrap>
  <Toaster placement="top-end" />
</Stack>`},{id:`Overview`,name:`Overview`,code:`import { Button, Stack, toast, Toaster, Wrap } from '@manora-ui/react';

const colors = ['primary', 'neutral', 'success', 'warning', 'danger'] as const;

<Stack gap={5}>
  <Wrap>
    {colors.map((color) => (
      <Button key={color} variant="outline" color="neutral" onClick={() => toast({ title: \`This is \${color}\`, color })}>
        {color}
      </Button>
    ))}
  </Wrap>
  <Wrap>
    <Button onClick={() => toast({ title: 'Pancakes', description: 'Ready in 20 minutes.', variant: 'subtle' })}>
      With a description
    </Button>
    <Button onClick={() => toast({ title: 'Stays until you close it', duration: null })}>Stays</Button>
    <Button variant="outline" onClick={toast.closeAll}>Close all</Button>
  </Wrap>
  <Toaster />
</Stack>`}],Tooltip:[{id:`Solid`,name:`Solid (default)`,code:`import { Button, Tooltip } from '@manora-ui/react';

<Tooltip label="Keeps the old version too" variant="solid">
  <Button>Save a copy</Button>
</Tooltip>`,variant:`solid`,isPlain:!0},{id:`Surface`,name:`Surface`,code:`import { Button, Tooltip } from '@manora-ui/react';

<Tooltip label="Keeps the old version too" variant="surface">
  <Button>Save a copy</Button>
</Tooltip>`,variant:`surface`,isPlain:!0},{id:`Subtle`,name:`Subtle`,code:`import { Button, Tooltip } from '@manora-ui/react';

<Tooltip label="Keeps the old version too" variant="subtle">
  <Button>Save a copy</Button>
</Tooltip>`,variant:`subtle`,isPlain:!0},{id:`Overview`,name:`Overview`,code:`import { Button, Link, Stack, Text, Tooltip, Wrap } from '@manora-ui/react';

<Stack gap={6} style={{ padding: 48 }}>
  <Wrap>
    {(['top', 'bottom', 'start', 'end'] as const).map((placement) => (
      <Tooltip key={placement} label={\`Shown at the \${placement}\`} placement={placement}>
        <Button variant="outline">{placement}</Button>
      </Tooltip>
    ))}
  </Wrap>
  <Text>
    Also on a <Tooltip label="A longer text that needs more than one line to say what it has to say"><Link href="#">link</Link></Tooltip>,
    and with the Tab key.
  </Text>
</Stack>`},{id:`Designs`,name:`Designs`,code:`import { Button, Stack, Tooltip, Wrap } from '@manora-ui/react';

<Stack style={{ padding: 48 }}>
  {(['solid', 'surface', 'subtle'] as const).map((variant) => (
    <Wrap key={variant}>
      {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Tooltip key={color} variant={variant} color={color} label="Keeps the old version too">
          <Button size="sm" variant="outline">{variant}, {color}</Button>
        </Tooltip>
      ))}
    </Wrap>
  ))}
</Stack>`}],Wrap:[{id:`Default`,name:`Default`,code:`import { Tag, Wrap } from '@manora-ui/react';

const fruits = ['Apple', 'Banana', 'Strawberry', 'Cherry', 'Orange', 'Pear', 'Pineapple', 'Grape', 'Mango']
  .map((fruit) => <Tag key={fruit}>{fruit}</Tag>);

<Wrap>{fruits}</Wrap>`},{id:`Overview`,name:`Overview`,code:`import { Stack, Tag, Text, Wrap } from '@manora-ui/react';

const fruits = ['Apple', 'Banana', 'Strawberry', 'Cherry', 'Orange', 'Pear', 'Pineapple', 'Grape', 'Mango']
  .map((fruit) => <Tag key={fruit}>{fruit}</Tag>);

<Stack gap={5}>
  <Text>Make the page narrow to see the tags move to a new line.</Text>
  <Wrap>{fruits}</Wrap>
  <Wrap gap={5} justify="center">{fruits}</Wrap>
</Stack>`}]},props:{Accordion:{props:[{name:`value`,type:`readonly string[]`,required:!1,description:"The values of the open items. Use with `onChange`."},{name:`defaultValue`,type:`readonly string[]`,required:!1,description:`The values of the items that are open at first.`},{name:`onChange`,type:`(value: string[]) => void`,required:!1},{name:`multiple`,type:`boolean`,required:!1,description:`Lets several items be open. Otherwise opening one closes the other.`},{name:`variant`,type:`'line' | 'enclosed' | 'separated' | 'elevated' | 'filled'`,required:!1,default:"`line`",description:"`enclosed` is one box around all items. In the last three, every item is its own box."},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`headingLevel`,type:`2 | 3 | 4 | 5 | 6`,required:!1,default:"`3`",description:`Place of the item titles in the page outline.`}],element:`div`},AccordionItem:{props:[{name:`title`,type:`ReactNode`,required:!0,description:`The text that opens and closes the item.`},{name:`value`,type:`string`,required:!1,description:"Only needed with `value` or `defaultValue` on the `Accordion`."},{name:`disabled`,type:`boolean`,required:!1}],element:`div`},Alert:{props:[{name:`title`,type:`ReactNode`,required:!1},{name:`variant`,type:`'subtle' | 'solid' | 'outline' | 'surface' | 'inverted' | 'left-accent' | 'top-accent'`,required:!1,default:"`subtle`"},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`lg`",description:`How round the corners are.`},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`",description:`Also picks the icon.`},{name:`icon`,type:`ReactNode`,required:!1,description:"Replaces the icon. Pass `null` for none."},{name:`onClose`,type:`() => void`,required:!1,description:`Adds a close button. Hiding the alert is up to you.`},{name:`closeLabel`,type:`string`,required:!1,default:"`Close`",description:`Screen reader text of the close button.`}],element:`div`},Avatar:{props:[{name:`name`,type:`string`,required:!0,description:`Read by screen readers. Its initials show when there is no picture.`},{name:`src`,type:`string`,required:!1},{name:`size`,type:`'xs' | 'sm' | 'md' | 'lg' | 'xl'`,required:!1,default:"`md`"},{name:`variant`,type:`'solid' | 'subtle' | 'outline'`,required:!1,default:"`solid`"},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`"},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:`a circle`,description:`How round the corners are.`}],element:`span`},AvatarGroup:{props:[{name:`max`,type:`number`,required:!1,description:"Shows this many avatars, then the number of the others, like `+3`."}],element:`div`},Badge:{props:[{name:`variant`,type:`'subtle' | 'solid' | 'outline' | 'elevated' | 'inverted' | 'dot'`,required:!1,default:"`subtle`"},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`"},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`sm`",description:`How round the corners are.`}],element:`span`},Breadcrumb:{props:[{name:`label`,type:`string`,required:!1,default:"`Breadcrumb`",description:`Names the navigation for screen readers.`},{name:`variant`,type:`'plain' | 'subtle' | 'outline' | 'pills'`,required:!1,default:"`plain`",description:"`pills` puts every page in its own shape."},{name:`separator`,type:`ReactNode`,required:!1,default:"`/`"}],element:`nav`},BreadcrumbItem:{props:[{name:`href`,type:`string`,required:!1,description:`Without it, the item is plain text, or put your router's link inside.`},{name:`current`,type:`boolean`,required:!1,description:`Marks the page the user is on.`}],element:`li`},ButtonGroup:{props:[{name:`glass`,type:`GlassOptions`,required:!1,description:"Adjusts the `glass` design: `blur`, `opacity` and `tint`."},{name:`attached`,type:`boolean`,required:!1,description:"Joins the buttons into one shape. `pill` always does."},{name:`orientation`,type:`'horizontal' | 'vertical'`,required:!1,default:"`horizontal`"},{name:`variant`,type:`'solid' | 'outline' | 'ghost' | 'link' | 'subtle' | 'elevated' | 'raised' | 'gradient' | 'chip' | 'glass' | 'pill'`,required:!1,default:"`solid`",description:"Style. `chip` has its icon in a shape of its own, which grows under the mouse. `glass` lets the picture behind it shine through, and needs one. `pill` makes a ButtonGroup one bar, with the `selected` button on top of it."},{name:`color`,type:`'primary' | 'neutral' | 'danger'`,required:!1,default:"`primary`"},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`, or `full` for `chip`, `glass` and `pill`",description:"How round the corners are. Not visible on the `link` variant."}],element:`div`},Button:{props:[{name:`variant`,type:`'solid' | 'outline' | 'ghost' | 'link' | 'subtle' | 'elevated' | 'raised' | 'gradient' | 'chip' | 'glass' | 'pill'`,required:!1,default:"`solid`",description:"Style. `chip` has its icon in a shape of its own, which grows under the mouse. `glass` lets the picture behind it shine through, and needs one. `pill` makes a ButtonGroup one bar, with the `selected` button on top of it."},{name:`color`,type:`'primary' | 'neutral' | 'danger'`,required:!1,default:"`primary`"},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`, or `full` for `chip`, `glass` and `pill`",description:"How round the corners are. Not visible on the `link` variant."},{name:`icon`,type:`ReactNode`,required:!1,default:"none, or an arrow for `chip`",description:`Silent for screen readers.`},{name:`iconPosition`,type:`'start' | 'end'`,required:!1,default:"`end`, or `start` for `pill`",description:"Before or after the text. `chip` always has it after."},{name:`count`,type:`ReactNode`,required:!1,description:`A number after the text, for example how many messages there are.`},{name:`glass`,type:`GlassOptions`,required:!1,description:"Adjusts the `glass` design: `blur`, `opacity` and `tint`."},{name:`selected`,type:`boolean`,required:!1,description:"For a button that is on or off. Only `pill` has a design for it."}],element:`button`},Card:{props:[{name:`variant`,type:`'elevated' | 'outline' | 'filled' | 'subtle' | 'left-accent' | 'top-accent' | 'gradient'`,required:!1,default:"`elevated`"},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`",description:"Used by `subtle`, `left-accent`, `top-accent` and `gradient`."},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`",description:`Space inside.`},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | number`,required:!1,default:"`lg`",description:`How round the corners are.`}],element:`div`},CardHeader:{props:[],element:`div`},CardBody:{props:[],element:`div`},CardFooter:{props:[],element:`div`},Chart:{props:[{name:`title`,type:`ReactNode`,required:!0,description:"Says what the chart shows, with the unit, for example `Distance in km`."},{name:`children`,type:`ReactNode`,required:!0,description:"The chart of Recharts, in a `ResponsiveContainer`."},{name:`hideTitle`,type:`boolean`,required:!1,default:"`false`",description:`Only for screen readers.`},{name:`description`,type:`ReactNode`,required:!1,description:`For example the time range.`},{name:`height`,type:`number`,required:!1,default:"`260`",description:`In pixels, with the axes and the legend.`},{name:`table`,type:`ReactNode`,required:!1,description:"The same data as a `Table`. Adds a button that shows it, for people who cannot see or use the chart."},{name:`loading`,type:`boolean`,required:!1,default:"`false`",description:`Fades the old chart while new data is loading.`},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"Language of the texts. For others than English and German set `labels` too."},{name:`labels`,type:`Partial<ChartLabels>`,required:!1,description:`Your own texts.`}],element:`div`},ChartLegend:{props:[{name:`payload`,type:`readonly ChartLegendItem[]`,required:!1},{name:`align`,type:`'left' | 'center' | 'right'`,required:!1,description:"Set this on the `Legend` of Recharts."},{name:`formatter`,type:`((value: any, item: any, index: number) => ReactNode)`,required:!1,description:"Set this on the `Legend` of Recharts."},{name:`onToggle`,type:`((key: string) => void)`,required:!1,description:"Makes the names buttons that show and hide their line. Called with its `dataKey`, or its name if that is a function. Then set `hide` on the line."}]},ChartTooltip:{props:[{name:`active`,type:`boolean`,required:!1},{name:`label`,type:`ReactNode`,required:!1},{name:`payload`,type:`readonly ChartTooltipItem[]`,required:!1},{name:`formatter`,type:`((value: any, name: any, item: any, index: number, payload: any) => ReactNode | [ReactNode, ReactNode])`,required:!1,description:"Set this on the `Tooltip` of Recharts. Can return the value, or the value and the name."},{name:`labelFormatter`,type:`((label: any, payload: any) => ReactNode)`,required:!1,description:"Set this on the `Tooltip` of Recharts."},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"Language of the numbers, if there is no `formatter`."}]},ChartKey:{props:[{name:`color`,type:`string`,required:!0},{name:`line`,type:`boolean`,required:!0},{name:`dash`,type:`string | number`,required:!1}]},Checkbox:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`indeterminate`,type:`boolean`,required:!1,description:'Shows a dash instead of a check, for "some selected". Looks only: `checked` does not change.'},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`variant`,type:`'solid' | 'subtle' | 'outline'`,required:!1,default:"`solid`",description:"The checked input. `subtle` has a light fill, `outline` none."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`"},{name:`boxed`,type:`boolean`,required:!1,description:`Puts a box around it that can be clicked everywhere.`}],element:`input`},CheckboxGroup:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`name`,type:`string`,required:!1,description:`Shared by all checkboxes in the group when a form is submitted.`},{name:`value`,type:`readonly string[]`,required:!1,description:"Values of the checked boxes. Use with `onChange`."},{name:`defaultValue`,type:`readonly string[]`,required:!1,description:`Values checked at the start, when you do not control the group.`},{name:`onChange`,type:`(value: string[]) => void`,required:!1},{name:`disabled`,type:`boolean`,required:!1},{name:`orientation`,type:`'vertical' | 'horizontal'`,required:!1,default:"`vertical`"},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`variant`,type:`'solid' | 'subtle' | 'outline'`,required:!1,default:"`solid`",description:"The checked input. `subtle` has a light fill, `outline` none."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`"},{name:`boxed`,type:`boolean`,required:!1,description:`Puts a box around it that can be clicked everywhere.`}],element:`div`},ChoiceFrame:{props:[{name:`field`,type:`FieldIds`,required:!0},{name:`component`,type:`string`,required:!0},{name:`children`,type:`ReactNode`,required:!0},{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`required`,type:`boolean`,required:!1},{name:`className`,type:`string`,required:!1},{name:`style`,type:`CSSProperties`,required:!1},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`variant`,type:`'solid' | 'subtle' | 'outline'`,required:!1,default:"`solid`",description:"The checked input. `subtle` has a light fill, `outline` none."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`"},{name:`boxed`,type:`boolean`,required:!1,description:`Puts a box around it that can be clicked everywhere.`}]},Code:{props:[{name:`variant`,type:`'solid' | 'subtle' | 'outline'`,required:!1,default:"`solid`"},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`"}],element:`code`},Combobox:{props:[{name:`options`,type:`readonly (string | ComboboxOption)[]`,required:!0,description:`What can be chosen. A text is its own value and label.`},{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`multiple`,type:`false`,required:!1,description:"Lets people choose more than one option. `value` is then a list."},{name:`value`,type:`string`,required:!1,description:"The `value` of the chosen option, or an empty text. With `multiple`, a list. Use with `onChange`."},{name:`defaultValue`,type:`string`,required:!1},{name:`onChange`,type:`(value: string) => void`,required:!1,description:"Called with the `value` of the chosen option, or with an empty text. With `multiple`, with a list."},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"Language of the texts, English or German. For other languages set `labels`."},{name:`labels`,type:`Partial<ComboboxLabels>`,required:!1,description:`Your own texts.`},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'inset' | 'floating' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`inset` has the label inside the box, and `floating` moves it from there to the edge. `ghost` has no box until the mouse is on it, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`input`},ComboboxPopup:{props:[{name:`box`,type:`RefObject<HTMLDivElement | null>`,required:!0},{name:`activeId`,type:`string`,required:!0},{name:`text`,type:`string | null`,required:!0,description:`What the user types.`},{name:`children`,type:`ReactNode`,required:!0}]},CommandPalette:{props:[{name:`commands`,type:`readonly Command[]`,required:!0,description:"What people can search. Keep it outside of the component, or in `useMemo`, if there are many."},{name:`open`,type:`boolean`,required:!0,description:"`useCommandPalette` sets this and `onClose` for you."},{name:`onClose`,type:`() => void`,required:!0,description:"Called when the user closes it, and before a command runs. Set `open` to `false` here."},{name:`variant`,type:`'subtle' | 'solid'`,required:!1,default:"`subtle`",description:`The look of the marked command.`},{name:`hints`,type:`boolean`,required:!1,default:"`true`",description:`Shows at the bottom which keys to use. Never on touch screens.`},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"Language of the texts. For others than English and German set `labels` too."},{name:`labels`,type:`Partial<CommandPaletteLabels>`,required:!1,description:`Your own texts.`},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | number`,required:!1,default:"`lg`",description:"How round the corners are. Size `full` never has round corners."},{name:`backdrop`,type:`'dim' | 'blur'`,required:!1,default:"`dim`",description:`What happens to the page behind it.`},{name:`closeOnOutsideClick`,type:`boolean`,required:!1,default:"`true`, or `false` for an `alertdialog`."}],element:`dialog`},Content:{props:[{name:`labels`,type:`CommandPaletteLabels`,required:!0},{name:`input`,type:`RefObject<HTMLInputElement | null>`,required:!0},{name:`commands`,type:`readonly Command[]`,required:!0,description:"What people can search. Keep it outside of the component, or in `useMemo`, if there are many."},{name:`onClose`,type:`() => void`,required:!0,description:"Called when the user closes it, and before a command runs. Set `open` to `false` here."},{name:`variant`,type:`'subtle' | 'solid'`,required:!0,default:"`subtle`",description:`The look of the marked command.`},{name:`hints`,type:`boolean`,required:!0,default:"`true`",description:`Shows at the bottom which keys to use. Never on touch screens.`}],element:`dialog`},ConfirmDialog:{props:[{name:`confirmLabel`,type:`ReactNode`,required:!0,description:"What the button does, for example `Delete`. Clearer than `OK` or `Yes`."},{name:`onConfirm`,type:`() => unknown`,required:!0,description:"Called when the user confirms. The dialog closes after it. If it returns a promise, the dialog waits for it, and stays open with `errorMessage` if it fails."},{name:`onClose`,type:`() => void`,required:!0,description:"Called when the user cancels, and after `onConfirm`. Set `open` to `false` here."},{name:`open`,type:`boolean`,required:!0},{name:`title`,type:`ReactNode`,required:!0},{name:`cancelLabel`,type:`ReactNode`,required:!1,default:"`Cancel`"},{name:`color`,type:`'primary' | 'neutral' | 'danger'`,required:!1,default:"`primary`",description:"`danger` is for something that cannot be undone. It has an icon, and Cancel gets the focus."},{name:`icon`,type:`ReactNode`,required:!1,default:"a warning sign for `danger`. `null` removes it.",description:`Beside the title. Silent for screen readers.`},{name:`errorMessage`,type:`ReactNode | ((error: unknown) => ReactNode)`,required:!1,default:"`That did not work. Try again.`",description:"The text if the promise of `onConfirm` fails, also made from its error."},{name:`busyLabel`,type:`string`,required:!1,default:"`Please wait`",description:`Screen reader text while it waits.`},{name:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,required:!1,default:"`md`",description:`Largest width: 384, 512 or 768 pixels, or the whole screen.`},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | number`,required:!1,default:"`lg`",description:"How round the corners are. Size `full` never has round corners."},{name:`variant`,type:`'plain' | 'divided' | 'colored-header' | 'top-accent'`,required:!1,default:"`plain`",description:"`divided` has lines around the content."},{name:`backdrop`,type:`'dim' | 'blur'`,required:!1,default:"`dim`",description:`What happens to the page behind it.`}],element:`dialog`},OpenConfirmDialog:{props:[{name:`confirmLabel`,type:`ReactNode`,required:!0,description:"What the button does, for example `Delete`. Clearer than `OK` or `Yes`."},{name:`onConfirm`,type:`() => unknown`,required:!0,description:"Called when the user confirms. The dialog closes after it. If it returns a promise, the dialog waits for it, and stays open with `errorMessage` if it fails."},{name:`onClose`,type:`() => void`,required:!0,description:"Called when the user cancels, and after `onConfirm`. Set `open` to `false` here."},{name:`title`,type:`ReactNode`,required:!0},{name:`cancelLabel`,type:`ReactNode`,required:!1,default:"`Cancel`"},{name:`color`,type:`'primary' | 'neutral' | 'danger'`,required:!1,default:"`primary`",description:"`danger` is for something that cannot be undone. It has an icon, and Cancel gets the focus."},{name:`icon`,type:`ReactNode`,required:!1,default:"a warning sign for `danger`. `null` removes it.",description:`Beside the title. Silent for screen readers.`},{name:`errorMessage`,type:`ReactNode | ((error: unknown) => ReactNode)`,required:!1,default:"`That did not work. Try again.`",description:"The text if the promise of `onConfirm` fails, also made from its error."},{name:`busyLabel`,type:`string`,required:!1,default:"`Please wait`",description:`Screen reader text while it waits.`},{name:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,required:!1,default:"`md`",description:`Largest width: 384, 512 or 768 pixels, or the whole screen.`},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | number`,required:!1,default:"`lg`",description:"How round the corners are. Size `full` never has round corners."},{name:`variant`,type:`'plain' | 'divided' | 'colored-header' | 'top-accent'`,required:!1,default:"`plain`",description:"`divided` has lines around the content."},{name:`backdrop`,type:`'dim' | 'blur'`,required:!1,default:"`dim`",description:`What happens to the page behind it.`}],element:`dialog`},Calendar:{props:[{name:`start`,type:`string`,required:!0},{name:`end`,type:`string`,required:!0},{name:`onPick`,type:`(date: string) => void`,required:!0},{name:`isAllowed`,type:`(date: string) => boolean`,required:!0},{name:`min`,type:`string`,required:!0},{name:`max`,type:`string`,required:!0},{name:`locale`,type:`string`,required:!0},{name:`labels`,type:`DateLabels`,required:!0},{name:`weekStartsOn`,type:`number`,required:!0},{name:`showWeekNumbers`,type:`boolean`,required:!0},{name:`pending`,type:`string`,required:!1,description:`The first day of a range that has no second one yet.`},{name:`range`,type:`boolean`,required:!1},{name:`footer`,type:`ReactNode`,required:!1}]},DatePicker:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`value`,type:`string`,required:!1,description:"A date like `2026-12-24`, or an empty text. Use with `onChange`."},{name:`defaultValue`,type:`string`,required:!1},{name:`onChange`,type:`(value: string) => void`,required:!1,description:"Called with a date like `2026-12-24`, or with an empty text."},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'inset' | 'floating' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`inset` has the label inside the box, and `floating` moves it from there to the edge. `ghost` has no box until the mouse is on it, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`min`,type:`string`,required:!1,default:"`1900-01-01`",description:"The first day to choose, for example `2026-12-24`."},{name:`max`,type:`string`,required:!1,default:"`2100-12-31`",description:`The last day to choose.`},{name:`isDateDisabled`,type:`(date: string) => boolean`,required:!1,description:"Return `true` for days that cannot be chosen, for example weekends. In a range, only for its first and last day."},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"Language and format of the dates. German has German texts too, for other languages set `labels`."},{name:`labels`,type:`Partial<DateLabels>`,required:!1,description:`Your own texts.`},{name:`weekStartsOn`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6`,required:!1,default:"`1`",description:"`0` is Sunday, `1` is Monday."},{name:`showWeekNumbers`,type:`boolean`,required:!1,description:`Shows the number of each week.`},{name:`placement`,type:`Placement`,required:!1,default:"`bottom-start`",description:`Moves to the other side if there is no room.`}],element:`input`},DateRangePicker:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`value`,type:`DateRange`,required:!1,description:"Use with `onChange`."},{name:`defaultValue`,type:`DateRange`,required:!1},{name:`onChange`,type:`(value: DateRange) => void`,required:!1,description:`The calendar gives both dates at once. While somebody types, one of them can be empty.`},{name:`startName`,type:`string`,required:!1,description:`Names of the two dates in a form.`},{name:`endName`,type:`string`,required:!1},{name:`required`,type:`boolean`,required:!1},{name:`disabled`,type:`boolean`,required:!1},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`ghost` has no boxes until the mouse is on them, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`min`,type:`string`,required:!1,default:"`1900-01-01`",description:"The first day to choose, for example `2026-12-24`."},{name:`max`,type:`string`,required:!1,default:"`2100-12-31`",description:`The last day to choose.`},{name:`isDateDisabled`,type:`(date: string) => boolean`,required:!1,description:"Return `true` for days that cannot be chosen, for example weekends. In a range, only for its first and last day."},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"Language and format of the dates. German has German texts too, for other languages set `labels`."},{name:`labels`,type:`Partial<DateLabels>`,required:!1,description:`Your own texts.`},{name:`weekStartsOn`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6`,required:!1,default:"`1`",description:"`0` is Sunday, `1` is Monday."},{name:`showWeekNumbers`,type:`boolean`,required:!1,description:`Shows the number of each week.`},{name:`placement`,type:`Placement`,required:!1,default:"`bottom-start`",description:`Moves to the other side if there is no room.`}],element:`div`},RangeCalendar:{props:[{name:`settings`,type:`ReturnType<typeof useDateOptions>`,required:!0},{name:`canClear`,type:`boolean`,required:!0},{name:`onChoose`,type:`(range: DateRange) => void`,required:!0},{name:`start`,type:`string`,required:!0},{name:`end`,type:`string`,required:!0}]},DatePopup:{props:[{name:`id`,type:`string`,required:!0},{name:`labelId`,type:`string`,required:!0},{name:`label`,type:`string`,required:!0},{name:`disabled`,type:`boolean`,required:!0},{name:`placement`,type:`Placement`,required:!0},{name:`children`,type:`ReactNode`,required:!0,description:`The inputs. The button is beside them.`},{name:`calendar`,type:`(close: () => void) => ReactNode`,required:!0},{name:`icon`,type:`'calendar' | 'clock'`,required:!1},{name:`focusFirst`,type:`(popup: HTMLElement) => void`,required:!1,default:`to the active day`,description:`Moves the focus into the popup.`},{name:`boxProps`,type:`{ role?: 'group'; 'aria-labelledby'?: string; 'aria-describedby'?: string | undefined }`,required:!1}]},Dialog:{props:[{name:`open`,type:`boolean`,required:!0},{name:`onClose`,type:`() => void`,required:!0,description:"Called when the user wants to close it. Set `open` to `false` here."},{name:`title`,type:`ReactNode`,required:!0},{name:`variant`,type:`'plain' | 'divided' | 'colored-header' | 'top-accent'`,required:!1,default:"`plain`",description:"`divided` has lines around the content."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`",description:"Used by `colored-header` and `top-accent`."},{name:`backdrop`,type:`'dim' | 'blur'`,required:!1,default:"`dim`",description:`What happens to the page behind it.`},{name:`footer`,type:`ReactNode`,required:!1,description:`Buttons below the content. They stay visible while the content scrolls.`},{name:`role`,type:`'dialog' | 'alertdialog'`,required:!1,default:"`dialog`",description:"`alertdialog` is for a question that needs an answer: it stays open on an outside click."},{name:`closeOnOutsideClick`,type:`boolean`,required:!1,default:"`true`, or `false` for an `alertdialog`."},{name:`initialFocus`,type:`{ readonly current: HTMLElement | null }`,required:!1,description:"The element to focus first. Otherwise it is the dialog itself. `autoFocus` does not work here."},{name:`closeButton`,type:`boolean`,required:!1,default:"`true`",description:"`false` hides the X at the top. Then add another button that closes it."},{name:`closeLabel`,type:`string`,required:!1,default:"`Close`",description:`Screen reader text of the close button.`}],element:`dialog`},OpenDialog:{props:[{name:`onClose`,type:`() => void`,required:!0,description:"Called when the user wants to close it. Set `open` to `false` here."},{name:`title`,type:`ReactNode`,required:!0},{name:`variant`,type:`'plain' | 'divided' | 'colored-header' | 'top-accent'`,required:!1,default:"`plain`",description:"`divided` has lines around the content."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`",description:"Used by `colored-header` and `top-accent`."},{name:`backdrop`,type:`'dim' | 'blur'`,required:!1,default:"`dim`",description:`What happens to the page behind it.`},{name:`footer`,type:`ReactNode`,required:!1,description:`Buttons below the content. They stay visible while the content scrolls.`},{name:`role`,type:`'dialog' | 'alertdialog'`,required:!1,default:"`dialog`",description:"`alertdialog` is for a question that needs an answer: it stays open on an outside click."},{name:`closeOnOutsideClick`,type:`boolean`,required:!1,default:"`true`, or `false` for an `alertdialog`."},{name:`initialFocus`,type:`{ readonly current: HTMLElement | null }`,required:!1,description:"The element to focus first. Otherwise it is the dialog itself. `autoFocus` does not work here."},{name:`closeButton`,type:`boolean`,required:!1,default:"`true`",description:"`false` hides the X at the top. Then add another button that closes it."},{name:`closeLabel`,type:`string`,required:!1,default:"`Close`",description:`Screen reader text of the close button.`}],element:`dialog`},Divider:{props:[{name:`variant`,type:`'solid' | 'dashed' | 'dotted' | 'double' | 'thick' | 'fade'`,required:!1,default:"`solid`"},{name:`orientation`,type:`'horizontal' | 'vertical'`,required:!1,default:"`horizontal`",description:"`vertical` needs a flex or grid parent."}],element:`hr`},Drawer:{props:[{name:`open`,type:`boolean`,required:!0},{name:`onClose`,type:`() => void`,required:!0,description:"Called when the user wants to close it. Set `open` to `false` here."},{name:`title`,type:`ReactNode`,required:!0},{name:`placement`,type:`'start' | 'end' | 'top' | 'bottom'`,required:!1,default:"`end`",description:`The edge of the screen it comes from.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`sm`",description:`Width at the sides: 320, 448 or 640 pixels. At the top and bottom, the content sets the height.`},{name:`floating`,type:`boolean`,required:!1,description:`Leaves a gap to the edges of the screen, with round corners.`},{name:`variant`,type:`'plain' | 'divided' | 'colored-header' | 'top-accent'`,required:!1,default:"`plain`",description:"`divided` has lines around the content."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`",description:"Used by `colored-header` and `top-accent`."},{name:`backdrop`,type:`'dim' | 'blur'`,required:!1,default:"`dim`",description:`What happens to the page behind it.`},{name:`footer`,type:`ReactNode`,required:!1,description:`Buttons below the content. They stay visible while the content scrolls.`},{name:`role`,type:`'dialog' | 'alertdialog'`,required:!1,default:"`dialog`",description:"`alertdialog` is for a question that needs an answer: it stays open on an outside click."},{name:`closeOnOutsideClick`,type:`boolean`,required:!1,default:"`true`, or `false` for an `alertdialog`."},{name:`initialFocus`,type:`{ readonly current: HTMLElement | null }`,required:!1,description:"The element to focus first. Otherwise it is the dialog itself. `autoFocus` does not work here."},{name:`closeButton`,type:`boolean`,required:!1,default:"`true`",description:"`false` hides the X at the top. Then add another button that closes it."},{name:`closeLabel`,type:`string`,required:!1,default:"`Close`",description:`Screen reader text of the close button.`}],element:`dialog`},Editable:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`value`,type:`string`,required:!1,description:"The saved text. Use with `onSave`."},{name:`defaultValue`,type:`string`,required:!1},{name:`onSave`,type:`(value: string) => void`,required:!1,description:`Called with the new text when the user saves a change.`},{name:`onCancel`,type:`() => void`,required:!1,description:`Called when the user presses Escape.`},{name:`saveOnBlur`,type:`boolean`,required:!1,default:"`true`",description:"Leaving the field saves. Set to `false` to cancel instead."},{name:`placeholder`,type:`string`,required:!1,description:`Shown while the text is empty.`},{name:`name`,type:`string`,required:!1},{name:`disabled`,type:`boolean`,required:!1},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`div`},EmptyState:{props:[{name:`title`,type:`ReactNode`,required:!0,description:"What is missing, for example `No photos yet`."},{name:`description`,type:`ReactNode`,required:!1,description:`Why it is empty, or what to do next.`},{name:`icon`,type:`ReactNode`,required:!1,description:`An icon or a small picture. Silent for screen readers.`},{name:`actions`,type:`ReactNode`,required:!1,description:`Buttons or links below the text.`},{name:`variant`,type:`'plain' | 'outline' | 'dashed' | 'subtle'`,required:!1,default:"`plain`",description:"Every design but `plain` is a box."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`",description:"Used by the icon and by `subtle`."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`lg`",description:"How round the corners are. Not visible on `plain`."},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`headingLevel`,type:`1 | 2 | 3 | 4 | 5 | 6`,required:!1,default:"`3`",description:`Which heading the title is, from 1 to 6.`}],element:`div`},FieldMessages:{props:[{name:`field`,type:`FieldIds`,required:!0},{name:`description`,type:`ReactNode`,required:!1},{name:`error`,type:`ReactNode`,required:!1}]},FieldFrame:{props:[{name:`field`,type:`FieldIds`,required:!0},{name:`component`,type:`string`,required:!0,description:"Class of the component, for example `manora-select`."},{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`required`,type:`boolean`,required:!1},{name:`group`,type:`boolean`,required:!1,description:`Set for groups, where the label names the whole group and not one input.`},{name:`labelEnd`,type:`ReactNode`,required:!1,description:`Shown at the end of the label row.`},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'inset' | 'floating' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`inset` has the label inside the box, and `floating` moves it from there to the edge. `ghost` has no box until the mouse is on it, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`div`},FileUpload:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`variant`,type:`'dashed' | 'filled' | 'subtle' | 'compact'`,required:!1,default:"`dashed`",description:"`compact` is one line."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:`How round the corners are.`},{name:`value`,type:`readonly File[]`,required:!1,description:"The chosen files. Use with `onChange`."},{name:`onChange`,type:`(files: File[]) => void`,required:!1,description:`Called with all chosen files, also after one is removed.`},{name:`onReject`,type:`(rejections: FileRejection[]) => void`,required:!1,description:`Called with the files that are not allowed. The first problem is also shown as an error.`},{name:`maxSize`,type:`number`,required:!1,description:"The largest size of one file in bytes, for example `10_000_000` for 10 MB."},{name:`maxFiles`,type:`number`,required:!1,description:"Only with `multiple`."},{name:`icon`,type:`ReactNode`,required:!1,description:"Replaces the icon. Pass `null` for none."},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"Language of the texts, English or German. For other languages set `labels`."},{name:`labels`,type:`Partial<FileUploadLabels>`,required:!1,description:`Your own texts.`},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`input`},Anchor:{props:[],element:`span`},Popup:{props:[{name:`anchor`,type:`AnchorRef`,required:!0},{name:`placement`,type:`Placement`,required:!0},{name:`close`,type:`(returnFocus: boolean) => void`,required:!0,description:"Gets `true` if the focus should go back to the trigger."},{name:`focusFirst`,type:`(popup: HTMLElement) => void`,required:!0,description:`Moves the focus into the popup.`}],element:`div`},Heading:{props:[{name:`level`,type:`1 | 2 | 3 | 4 | 5 | 6`,required:!1,default:"`2`",description:"Place in the page outline: `1` is the page title. Do not skip levels to get another size."},{name:`size`,type:`'sm' | 'md' | 'lg' | 'xl' | '2xl'`,required:!1,description:"Follows `level` unless you set it."}],element:`h2`},IconButton:{props:[{name:`label`,type:`string`,required:!0,description:"Says what the button does, for screen readers. Put a `Tooltip` around it to show the text to everyone."},{name:`icon`,type:`ReactNode`,required:!0},{name:`variant`,type:`'solid' | 'outline' | 'ghost' | 'link' | 'subtle' | 'elevated' | 'raised' | 'gradient' | 'chip' | 'glass' | 'pill'`,required:!1,default:"`solid`",description:"Style. `chip` has its icon in a shape of its own, which grows under the mouse. `glass` lets the picture behind it shine through, and needs one. `pill` makes a ButtonGroup one bar, with the `selected` button on top of it."},{name:`color`,type:`'primary' | 'neutral' | 'danger'`,required:!1,default:"`primary`"},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`, or `full` for `chip`, `glass` and `pill`",description:"How round the corners are. Not visible on the `link` variant."},{name:`glass`,type:`GlassOptions`,required:!1,description:"Adjusts the `glass` design: `blur`, `opacity` and `tint`."},{name:`selected`,type:`boolean`,required:!1,description:"For a button that is on or off. Only `pill` has a design for it."}],element:`button`},Icon:{props:[{name:`as`,type:`ElementType`,required:!1,description:`An icon component from another library. Otherwise put SVG shapes inside.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,description:`16, 20 or 24 pixels. Follows the text size unless you set it.`},{name:`label`,type:`string`,required:!1,description:`Only for an icon that says something the text next to it does not.`}],element:`svg`},Image:{props:[{name:`alt`,type:`string`,required:!0,description:'Says what the picture shows. Use `""` if it is only decoration.'},{name:`fit`,type:`'cover' | 'contain'`,required:!1,description:"How the picture fills its `width` and `height`."},{name:`rounded`,type:`'sm' | 'md' | 'lg' | 'full'`,required:!1},{name:`fallback`,type:`ReactNode`,required:!1,description:`Shown instead of a picture that does not load.`}],element:`img`},Kbd:{props:[{name:`variant`,type:`'raised' | 'outline' | 'subtle' | 'inverted'`,required:!1,default:"`raised`"}],element:`kbd`},Box:{props:[{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},Flex:{props:[{name:`direction`,type:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1,default:"`row`"},{name:`align`,type:`'start' | 'center' | 'end' | 'stretch' | 'baseline'`,required:!1},{name:`justify`,type:`'start' | 'center' | 'end' | 'between'`,required:!1},{name:`gap`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space between the children.`},{name:`wrap`,type:`boolean`,required:!1,description:`Moves children that do not fit to a new line.`},{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},Spacer:{props:[{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},Stack:{props:[{name:`direction`,type:`FlexProps['direction']`,required:!1,default:"`column`"},{name:`gap`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,default:"`2`"},{name:`align`,type:`'start' | 'center' | 'end' | 'stretch' | 'baseline'`,required:!1},{name:`justify`,type:`'start' | 'center' | 'end' | 'between'`,required:!1},{name:`wrap`,type:`boolean`,required:!1,description:`Moves children that do not fit to a new line.`},{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},HStack:{props:[{name:`gap`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,default:"`2`"},{name:`align`,type:`'start' | 'center' | 'end' | 'stretch' | 'baseline'`,required:!1},{name:`justify`,type:`'start' | 'center' | 'end' | 'between'`,required:!1},{name:`wrap`,type:`boolean`,required:!1,description:`Moves children that do not fit to a new line.`},{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},VStack:{props:[{name:`gap`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,default:"`2`"},{name:`align`,type:`'start' | 'center' | 'end' | 'stretch' | 'baseline'`,required:!1},{name:`justify`,type:`'start' | 'center' | 'end' | 'between'`,required:!1},{name:`wrap`,type:`boolean`,required:!1,description:`Moves children that do not fit to a new line.`},{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},Wrap:{props:[{name:`gap`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,default:"`2`"},{name:`align`,type:`'start' | 'center' | 'end' | 'stretch' | 'baseline'`,required:!1},{name:`justify`,type:`'start' | 'center' | 'end' | 'between'`,required:!1},{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},Center:{props:[{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},Container:{props:[{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`",description:`Largest width: 640, 960 or 1200 pixels.`},{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},Grid:{props:[{name:`columns`,type:`number | string`,required:!1,description:"A number of equal columns, or a CSS value like `200px 1fr`."},{name:`minChildWidth`,type:`number | string`,required:!1,description:"Fits as many equal columns as there is room for. A number is pixels. Used instead of `columns`."},{name:`align`,type:`FlexProps['align']`,required:!1},{name:`gap`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space between the children.`},{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},GridItem:{props:[{name:`colSpan`,type:`number | 'full'`,required:!1,description:"How many columns it covers. `full` is all of them."},{name:`rowSpan`,type:`number`,required:!1},{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},AspectRatio:{props:[{name:`ratio`,type:`number`,required:!1,default:"`4 / 3`",description:"Width divided by height, like `16 / 9`."},{name:`as`,type:`'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'span'`,required:!1,default:"`div`",description:`The HTML element.`},{name:`padding`,type:`0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8`,required:!1,description:`Space inside, on all sides.`}],element:`div`},Link:{props:[{name:`variant`,type:`'underline' | 'plain'`,required:!1,default:"`underline`",description:"`plain` is underlined only on hover. Use it outside of sentences, for example in a menu."},{name:`color`,type:`'primary' | 'neutral'`,required:!1,default:"`primary`",description:"`neutral` keeps the color of the text around it."},{name:`external`,type:`boolean`,required:!1,description:`Opens in a new tab, and shows an icon that says so.`},{name:`externalLabel`,type:`string`,required:!1,default:"`(opens in a new tab)`",description:`Screen reader text of that icon.`}],element:`a`},LinkBox:{props:[],element:`div`},LinkOverlay:{props:[{name:`variant`,type:`'underline' | 'plain'`,required:!1,default:"`underline`",description:"`plain` is underlined only on hover. Use it outside of sentences, for example in a menu."},{name:`color`,type:`'primary' | 'neutral'`,required:!1,default:"`primary`",description:"`neutral` keeps the color of the text around it."},{name:`external`,type:`boolean`,required:!1,description:`Opens in a new tab, and shows an icon that says so.`},{name:`externalLabel`,type:`string`,required:!1,default:"`(opens in a new tab)`",description:`Screen reader text of that icon.`}],element:`a`},List:{props:[{name:`marker`,type:`'bullet' | 'number' | 'none'`,required:!1,default:"`bullet`",description:"`none` is for items with an `icon`."},{name:`variant`,type:`'plain' | 'divided' | 'outline' | 'striped'`,required:!1,default:"`plain`",description:"`divided` has lines between the items, `outline` also a border around them."}],element:`ul`},ListItem:{props:[{name:`icon`,type:`ReactNode`,required:!1}],element:`li`},Menu:{props:[{name:`trigger`,type:`ReactElement<any>`,required:!0,description:`The button that opens it.`},{name:`variant`,type:`'subtle' | 'solid'`,required:!1,default:"`subtle`",description:"`solid` fills the item under the mouse with the primary color."},{name:`placement`,type:`Placement`,required:!1,default:"`bottom-start`",description:`Moves to the other side if there is no room.`},{name:`open`,type:`boolean`,required:!1,description:"Only needed to control it from outside. Use with `onOpenChange`."},{name:`onOpenChange`,type:`(open: boolean) => void`,required:!1}],element:`div`},MenuItem:{props:[{name:`onClick`,type:`(event: MouseEvent<HTMLElement>) => void`,required:!1},{name:`href`,type:`string`,required:!1,description:`Makes it a link.`},{name:`icon`,type:`ReactNode`,required:!1},{name:`hint`,type:`ReactNode`,required:!1,description:`Shown at the end, for example a keyboard shortcut. It does not add the shortcut.`},{name:`color`,type:`'neutral' | 'danger'`,required:!1,default:"`neutral`",description:"`danger` is for actions like Delete."},{name:`checked`,type:`boolean`,required:!1,description:"Makes it an option that is on or off. Change it in `onClick`."},{name:`keepOpen`,type:`boolean`,required:!1,default:"`true` with `checked`, otherwise `false`",description:`Keeps the menu open after a click.`}],element:`button`},MenuGroup:{props:[{name:`title`,type:`ReactNode`,required:!0}],element:`div`},MenuDivider:{props:[],element:`hr`},Modal:{props:[{name:`open`,type:`boolean`,required:!0},{name:`onClose`,type:`() => void`,required:!0,description:"Called when the user wants to close it. Set `open` to `false` here."},{name:`title`,type:`ReactNode`,required:!0},{name:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,required:!1,default:"`md`",description:`Largest width: 384, 512 or 768 pixels, or the whole screen.`},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | number`,required:!1,default:"`lg`",description:"How round the corners are. Size `full` never has round corners."},{name:`variant`,type:`'plain' | 'divided' | 'colored-header' | 'top-accent'`,required:!1,default:"`plain`",description:"`divided` has lines around the content."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`",description:"Used by `colored-header` and `top-accent`."},{name:`backdrop`,type:`'dim' | 'blur'`,required:!1,default:"`dim`",description:`What happens to the page behind it.`},{name:`footer`,type:`ReactNode`,required:!1,description:`Buttons below the content. They stay visible while the content scrolls.`},{name:`role`,type:`'dialog' | 'alertdialog'`,required:!1,default:"`dialog`",description:"`alertdialog` is for a question that needs an answer: it stays open on an outside click."},{name:`closeOnOutsideClick`,type:`boolean`,required:!1,default:"`true`, or `false` for an `alertdialog`."},{name:`initialFocus`,type:`{ readonly current: HTMLElement | null }`,required:!1,description:"The element to focus first. Otherwise it is the dialog itself. `autoFocus` does not work here."},{name:`closeButton`,type:`boolean`,required:!1,default:"`true`",description:"`false` hides the X at the top. Then add another button that closes it."},{name:`closeLabel`,type:`string`,required:!1,default:"`Close`",description:`Screen reader text of the close button.`}],element:`dialog`},NumberInput:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`clampOnBlur`,type:`boolean`,required:!1,default:"`true`",description:"Moves a typed number into the `min`–`max` range when the user leaves the field."},{name:`incrementLabel`,type:`string`,required:!1,default:"`Increase`",description:`Screen reader text of the plus button.`},{name:`decrementLabel`,type:`string`,required:!1,default:"`Decrease`",description:`Screen reader text of the minus button.`},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'inset' | 'floating' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`inset` has the label inside the box, and `floating` moves it from there to the edge. `ghost` has no box until the mouse is on it, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`input`},Pagination:{props:[{name:`page`,type:`number`,required:!1,description:"The current page. The first one is `1`. Use with `onChange`."},{name:`defaultPage`,type:`number`,required:!1,default:"`1`"},{name:`total`,type:`number`,required:!1,description:`How many rows there are on all pages together.`},{name:`pageSize`,type:`number`,required:!1,default:"`10`"},{name:`pageCount`,type:`number`,required:!1,description:"How many pages there are. Only needed without `total`."},{name:`onChange`,type:`(page: number, event: MouseEvent<HTMLElement>) => void`,required:!1,description:"Called with the new page. To keep a link from loading the page, call `event.preventDefault()`."},{name:`getHref`,type:`(page: number) => string`,required:!1,description:"Makes the pages links, for example `(page) => '?page=' + page`."},{name:`variant`,type:`'plain' | 'outline' | 'subtle' | 'pill'`,required:!1,default:"`plain`",description:"`pill` puts all of them in one bar."},{name:`color`,type:`'primary' | 'neutral'`,required:!1,default:"`primary`"},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`, or `full` for `pill`",description:`How round the corners are.`},{name:`compact`,type:`boolean`,required:!1,description:"Shows `Page 2 of 10` instead of the numbers, for little space."},{name:`siblings`,type:`number`,required:!1,default:"`1`",description:`How many pages to show on each side of the current one.`},{name:`showRange`,type:`boolean`,required:!1,description:"Shows for example `11–20 of 57`. Needs `total`."},{name:`pageSizes`,type:`readonly number[]`,required:!1,description:"Lets the user choose how many rows a page has, for example `[10, 25, 50]`. Use with `onPageSizeChange`."},{name:`onPageSizeChange`,type:`(pageSize: number) => void`,required:!1},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"Language of the texts and numbers. For others than English and German set `labels` too."},{name:`labels`,type:`Partial<PaginationLabels>`,required:!1,description:`Your own texts.`}],element:`nav`},PinInput:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`length`,type:`number`,required:!1,default:"`4`",description:`Number of boxes.`},{name:`value`,type:`string`,required:!1},{name:`defaultValue`,type:`string`,required:!1},{name:`onChange`,type:`(value: string) => void`,required:!1},{name:`onComplete`,type:`(value: string) => void`,required:!1,description:`Called when the last empty box is filled.`},{name:`type`,type:`'numeric' | 'alphanumeric'`,required:!1,default:"`numeric`",description:`Which characters are allowed.`},{name:`mask`,type:`boolean`,required:!1,description:`Hides the characters, like a password.`},{name:`otp`,type:`boolean`,required:!1,description:`Lets phones suggest a code from a text message.`},{name:`placeholder`,type:`string`,required:!1},{name:`name`,type:`string`,required:!1},{name:`disabled`,type:`boolean`,required:!1},{name:`readOnly`,type:`boolean`,required:!1},{name:`required`,type:`boolean`,required:!1},{name:`autoFocus`,type:`boolean`,required:!1},{name:`getBoxLabel`,type:`(position: number, length: number) => string`,required:!1,default:"`1 of 4`",description:`Screen reader text of each box.`},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`ghost` has no boxes until the mouse is on them, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`div`},Popover:{props:[{name:`trigger`,type:`ReactElement<any>`,required:!0,description:`The button that opens it.`},{name:`title`,type:`ReactNode`,required:!1,description:`Shown at the top, with a close button.`},{name:`children`,type:`ReactNode | ((close: () => void) => ReactNode)`,required:!1,description:"A function gets `close`, for example for a Save button."},{name:`variant`,type:`'elevated' | 'outline' | 'subtle' | 'top-accent'`,required:!1,default:"`elevated`",description:"`outline` has no shadow."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`",description:"Used by `outline`, `subtle` and `top-accent`."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | number`,required:!1,default:"`md`",description:`How round the corners are.`},{name:`placement`,type:`Placement`,required:!1,default:"`bottom`",description:`Moves to the other side if there is no room.`},{name:`open`,type:`boolean`,required:!1,description:"Only needed to control it from outside. Use with `onOpenChange`."},{name:`onOpenChange`,type:`(open: boolean) => void`,required:!1},{name:`initialFocus`,type:`{ readonly current: HTMLElement | null }`,required:!1,description:`The element to focus first. Otherwise it is the popover itself.`},{name:`closeLabel`,type:`string`,required:!1,default:"`Close`",description:`Screen reader text of the close button.`}],element:`div`},Progress:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`value`,type:`number`,required:!1,description:`Leave out when you do not know how long it takes.`},{name:`max`,type:`number`,required:!1,default:"`100`"},{name:`variant`,type:`'solid' | 'striped' | 'gradient' | 'outline'`,required:!1,default:"`solid`"},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`"},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`showValue`,type:`boolean`,required:!1,description:`Shows the value next to the label.`},{name:`formatValue`,type:`(value: number, max: number) => string`,required:!1,default:`percent`,description:`Turns the value into text.`}],element:`div`},Radio:{props:[{name:`value`,type:`string`,required:!0},{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`variant`,type:`'solid' | 'subtle' | 'outline'`,required:!1,default:"`solid`",description:"The checked input. `subtle` has a light fill, `outline` none."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`"},{name:`boxed`,type:`boolean`,required:!1,description:`Puts a box around it that can be clicked everywhere.`}],element:`input`},RadioGroup:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`name`,type:`string`,required:!1,description:`Used when a form is submitted. Generated when left out.`},{name:`value`,type:`string`,required:!1,description:"The selected value. Use with `onChange`. Pass `''` for none."},{name:`defaultValue`,type:`string`,required:!1,description:`Selected at the start, when you do not control the group.`},{name:`onChange`,type:`(value: string) => void`,required:!1},{name:`disabled`,type:`boolean`,required:!1},{name:`required`,type:`boolean`,required:!1},{name:`orientation`,type:`'vertical' | 'horizontal'`,required:!1,default:"`vertical`"},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`variant`,type:`'solid' | 'subtle' | 'outline'`,required:!1,default:"`solid`",description:"The checked input. `subtle` has a light fill, `outline` none."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`"},{name:`boxed`,type:`boolean`,required:!1,description:`Puts a box around it that can be clicked everywhere.`}],element:`div`},StatusIcon:{props:[{name:`status`,type:`'heating' | 'cooling' | 'eco' | 'window' | 'off' | 'offline'`,required:!0}]},Select:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`placeholder`,type:`string`,required:!1,description:`Adds an empty first option with this text.`},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'inset' | 'floating' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`inset` has the label inside the box, and `floating` moves it from there to the edge. `ghost` has no box until the mouse is on it, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`select`},CloseButton:{props:[{name:`label`,type:`string`,required:!0},{name:`onClick`,type:`() => void`,required:!0}]},Sidebar:{props:[{name:`label`,type:`string`,required:!1,default:"`Main menu`",description:`Names the menu for screen readers.`},{name:`variant`,type:`'line' | 'subtle' | 'elevated' | 'solid'`,required:!1,default:"`line`",description:"`line` has a line beside the page, and `solid` is filled with the main color."},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`header`,type:`ReactNode | ((collapsed: boolean) => ReactNode)`,required:!1,description:"Above the menu, for example a logo. A function gets `collapsed`, to show less in the narrow menu."},{name:`footer`,type:`ReactNode | ((collapsed: boolean) => ReactNode)`,required:!1,description:"Below the menu, for example the user. A function gets `collapsed`, to show less in the narrow menu."},{name:`collapsible`,type:`boolean`,required:!1,description:`Adds a button that makes the menu narrow, with only the icons.`},{name:`collapsed`,type:`boolean`,required:!1,description:"Whether it is narrow. Only needed to control it from outside. Use with `onCollapsedChange`."},{name:`defaultCollapsed`,type:`boolean`,required:!1,description:`Whether it is narrow at first.`},{name:`onCollapsedChange`,type:`(collapsed: boolean) => void`,required:!1},{name:`collapseLabel`,type:`string`,required:!1,default:"`Collapse menu`",description:`Text of the button that makes it narrow.`},{name:`expandLabel`,type:`string`,required:!1,default:"`Expand menu`",description:`Text of the button that makes it wide again.`},{name:`drawer`,type:`boolean`,required:!1,description:"Shows it in a `Drawer`, for small screens. `useSidebar` sets this, `open` and `onClose` for you."},{name:`open`,type:`boolean`,required:!1,description:`Whether the drawer is open.`},{name:`onClose`,type:`() => void`,required:!1,description:"Called when the user closes the drawer or follows a link in it. Set `open` to `false` here."},{name:`closeLabel`,type:`string`,required:!1,default:"`Close`",description:`Screen reader text of the close button of the drawer.`}],element:`nav`},SidebarGroup:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`The title of the group.`},{name:`collapsible`,type:`boolean`,required:!1,description:`Makes the title a button that opens and closes the group.`},{name:`defaultOpen`,type:`boolean`,required:!1,default:"`true`",description:"Whether a `collapsible` group is open at first."}],element:`li`},SidebarItem:{props:[{name:`href`,type:`string`,required:!1,description:"Without it, the item is a button. Use `onClick` then."},{name:`icon`,type:`ReactNode`,required:!1,description:`Before the text. Silent for screen readers. The narrow menu shows only this, or the first letter without it.`},{name:`current`,type:`boolean`,required:!1,description:`Marks the page the user is on.`},{name:`count`,type:`ReactNode`,required:!1,description:`A number after the text, for example how many messages there are. The narrow menu shows a dot.`},{name:`link`,type:`ReactElement<any>`,required:!1,description:'The link of your router, for example `<Link to="/orders" />`. Used instead of `href`.'},{name:`onClick`,type:`MouseEventHandler<HTMLElement>`,required:!1}],element:`a`},Skeleton:{props:[{name:`variant`,type:`'pulse' | 'wave' | 'still'`,required:!1,default:"`pulse`",description:`How it moves.`},{name:`loading`,type:`boolean`,required:!1,default:"`true`",description:"Set to `false` to show the children instead."},{name:`lines`,type:`number`,required:!1,description:`Shows this many lines of text.`},{name:`circle`,type:`boolean`,required:!1,description:`Shows a circle, for example for an avatar.`}],element:`div`},SkipNavLink:{props:[{name:`contentId`,type:`string`,required:!1,description:"The `id` of the `SkipNavContent`, if you changed it."}],element:`a`},SkipNavContent:{props:[],element:`div`},Slider:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`variant`,type:`'solid' | 'outline' | 'thick'`,required:!1,default:"`solid`",description:"`outline` has a hollow thumb, `thick` also a track as high as the thumb."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`"},{name:`value`,type:`number`,required:!1},{name:`defaultValue`,type:`number`,required:!1,default:`the middle of the range, on a step`},{name:`min`,type:`number`,required:!1,default:"`0`"},{name:`max`,type:`number`,required:!1,default:"`100`"},{name:`showValue`,type:`boolean`,required:!1,description:`Shows the current value next to the label.`},{name:`formatValue`,type:`(value: number) => string`,required:!1,description:"Turns the value into text, for example `20%`. Also read by screen readers."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`input`},Spinner:{props:[{name:`variant`,type:`'ring' | 'dual' | 'dots' | 'bars'`,required:!1,default:"`ring`"},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:`the text color around it`},{name:`size`,type:`'xs' | 'sm' | 'md' | 'lg' | 'xl'`,required:!1,default:"`md`"},{name:`label`,type:`string`,required:!1,default:"`Loading`",description:`Screen reader text.`}],element:`span`},Stat:{props:[{name:`label`,type:`ReactNode`,required:!0},{name:`value`,type:`ReactNode`,required:!0},{name:`variant`,type:`'plain' | 'elevated' | 'outline' | 'subtle' | 'left-accent'`,required:!1,default:"`plain`",description:"Every design but `plain` is a box."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`",description:"Used by `subtle` and `left-accent`."},{name:`unit`,type:`ReactNode`,required:!1,description:"Unit after the value, for example `km`."},{name:`change`,type:`ReactNode`,required:!1,description:"How the value changed, for example `12% less than last week`."},{name:`trend`,type:`'up' | 'down'`,required:!1,description:"Adds an arrow to `change`. The arrow is silent for screen readers, so say the direction in the text."},{name:`changeColor`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`",description:"Color of `change`. More is not always better, so you choose."},{name:`description`,type:`ReactNode`,required:!1},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`dl`},Stepper:{props:[{name:`completed`,type:`number`,required:!0,description:`How many steps are done. The step after them is the current one.`},{name:`variant`,type:`'solid' | 'subtle' | 'dots' | 'bar'`,required:!1,default:"`solid`",description:"`dots` and `bar` show no numbers or icons."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`"},{name:`orientation`,type:`'horizontal' | 'vertical'`,required:!1,default:"`horizontal`"},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`completedLabel`,type:`string`,required:!1,default:"`Completed`",description:`Screen reader text of a step that is done.`}],element:`ol`},Step:{props:[{name:`title`,type:`ReactNode`,required:!0},{name:`description`,type:`ReactNode`,required:!1},{name:`icon`,type:`ReactNode`,required:!1,description:`Shown in the circle instead of the number, until the step is done.`}],element:`li`},Switch:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`variant`,type:`'solid' | 'subtle' | 'outline'`,required:!1,default:"`solid`",description:"The checked input. `subtle` has a light fill, `outline` none."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`primary`"},{name:`boxed`,type:`boolean`,required:!1,description:`Puts a box around it that can be clicked everywhere.`}],element:`input`},SortHeader:{props:[{name:`onSort`,type:`() => void`,required:!0,description:`Called when the user wants to sort by this column, or the other way around.`},{name:`sort`,type:`'ascending' | 'descending'`,required:!1,description:`How the table is sorted by this column. Leave it out for all the other columns.`}],element:`th`},Table:{props:[{name:`caption`,type:`ReactNode`,required:!0,description:`Names the table. Shown above it.`},{name:`hideCaption`,type:`boolean`,required:!1,description:`Hides the caption, but not for screen readers.`},{name:`variant`,type:`'simple' | 'striped' | 'outline' | 'grid' | 'colored-header'`,required:!1,default:"`simple`"},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`table`},Tabs:{props:[{name:`onChange`,type:`(value: string) => void`,required:!1},{name:`variant`,type:`'line' | 'enclosed' | 'enclosed-colored' | 'soft-rounded' | 'solid-rounded' | 'outline' | 'segmented' | 'pill'`,required:!1,default:"`line`",description:"`pill` looks like a `pill` ButtonGroup."},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`orientation`,type:`'horizontal' | 'vertical'`,required:!1,default:"`horizontal`",description:"`vertical` puts the tabs beside the panel."},{name:`fitted`,type:`boolean`,required:!1,description:`Makes the tabs share the full width.`},{name:`activation`,type:`'automatic' | 'manual'`,required:!1,default:"`automatic`",description:"With `manual`, arrow keys only move the focus, and Enter or Space opens the tab."},{name:`lazy`,type:`boolean`,required:!1,description:`Renders only the content of the open panel. Closed panels then lose what was typed in them.`},{name:`value`,type:`string`,required:!1},{name:`defaultValue`,type:`string`,required:!1}],element:`div`},TabList:{props:[{name:`label`,type:`string`,required:!0,description:`Names the group of tabs for screen readers.`}],element:`div`},Tab:{props:[{name:`value`,type:`string`,required:!0,description:"Matches the `value` of its panel."},{name:`icon`,type:`ReactNode`,required:!1,description:`Before the text. Silent for screen readers.`},{name:`count`,type:`ReactNode`,required:!1,description:`A number after the text, for example how many messages there are.`}],element:`button`},TabPanel:{props:[{name:`value`,type:`string`,required:!0,description:"Matches the `value` of its tab."}],element:`div`},Tag:{props:[{name:`variant`,type:`'subtle' | 'solid' | 'outline' | 'elevated' | 'inverted' | 'dot'`,required:!1,default:"`subtle`"},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`"},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:`How round the corners are.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"},{name:`onRemove`,type:`() => void`,required:!1,description:`Adds a remove button.`},{name:`removeLabel`,type:`string`,required:!1,default:"`Remove`",description:`Screen reader text of the remove button. The tag's own text is added to it.`}],element:`span`},TextField:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'inset' | 'floating' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`inset` has the label inside the box, and `floating` moves it from there to the edge. `ghost` has no box until the mouse is on it, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`input`},Text:{props:[{name:`as`,type:`'p' | 'span' | 'div' | 'strong' | 'em' | 'small'`,required:!1,default:"`p`",description:`The HTML element.`},{name:`size`,type:`'xs' | 'sm' | 'md' | 'lg' | 'xl'`,required:!1,description:`Follows the parent unless you set it.`},{name:`weight`,type:`'regular' | 'medium' | 'semibold' | 'bold'`,required:!1,description:`Follows the parent unless you set it.`},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'muted'`,required:!1,description:`Follows the parent unless you set it.`},{name:`align`,type:`'start' | 'center' | 'end'`,required:!1},{name:`maxLines`,type:`number`,required:!1,description:"Cuts longer text off with `…` after this many lines."}],element:`p`},Textarea:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'inset' | 'floating' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`inset` has the label inside the box, and `floating` moves it from there to the edge. `ghost` has no box until the mouse is on it, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`textarea`},Column:{props:[{name:`label`,type:`string`,required:!0},{name:`options`,type:`Option[]`,required:!0},{name:`selected`,type:`number`,required:!0,description:"`undefined` if nothing is chosen yet."},{name:`onPick`,type:`(value: number) => void`,required:!0},{name:`start`,type:`number`,required:!1,description:`The option that gets the focus first if nothing is chosen yet.`}]},TimeColumns:{props:[{name:`time`,type:`string`,required:!0},{name:`min`,type:`string`,required:!0},{name:`max`,type:`string`,required:!0},{name:`step`,type:`number`,required:!0},{name:`locale`,type:`string`,required:!0},{name:`labels`,type:`TimeLabels`,required:!0},{name:`isAllowed`,type:`(time: string) => boolean`,required:!0},{name:`onPick`,type:`(time: string, done: boolean) => void`,required:!0,description:"`done` is `true` after the minutes, which come last."},{name:`footer`,type:`ReactNode`,required:!0}]},TimePicker:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Always visible, and the accessible name.`},{name:`value`,type:`string`,required:!1,description:"A time like `09:30`, always with 24 hours, or an empty text. Seconds are ignored. Use with `onChange`."},{name:`defaultValue`,type:`string`,required:!1},{name:`onChange`,type:`(value: string) => void`,required:!1,description:"Called with a time like `09:30`, or with an empty text."},{name:`min`,type:`string`,required:!1,default:"`00:00`",description:"The first time to choose, for example `08:00`."},{name:`max`,type:`string`,required:!1,default:"`23:59`",description:`The last time to choose.`},{name:`step`,type:`number`,required:!1,default:"`15`",description:`The minutes between two times in the list. Other minutes can still be typed.`},{name:`isTimeDisabled`,type:`(time: string) => boolean`,required:!1,description:"Return `true` for times that cannot be chosen."},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"Language and format of the time, for example `en-US` for AM and PM. German has German texts too, for other languages set `labels`."},{name:`labels`,type:`Partial<TimeLabels>`,required:!1,description:`Your own texts.`},{name:`placement`,type:`Placement`,required:!1,default:"`bottom-start`",description:`Moves to the other side if there is no room.`},{name:`variant`,type:`'outline' | 'filled' | 'flushed' | 'subtle' | 'elevated' | 'inset' | 'floating' | 'ghost' | 'accent' | 'glass'`,required:!1,default:"`outline`",description:"`inset` has the label inside the box, and `floating` moves it from there to the edge. `ghost` has no box until the mouse is on it, and `glass` is for use on top of a picture."},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`md`",description:"How round the corners are. Not visible on `flushed`."},{name:`description`,type:`ReactNode`,required:!1,description:`Help text. Stays visible next to an error.`},{name:`error`,type:`ReactNode`,required:!1,description:`Error message. Also marks the field as invalid.`},{name:`size`,type:`'sm' | 'md' | 'lg'`,required:!1,default:"`md`"}],element:`input`},Toaster:{props:[{name:`variant`,type:`AlertProps['variant']`,required:!1,default:"`solid`",description:`The design of all toasts that do not set their own.`},{name:`radius`,type:`AlertProps['radius']`,required:!1,default:"`lg`",description:`The corners of all toasts that do not set their own.`},{name:`placement`,type:`'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end'`,required:!1,default:"`bottom`"},{name:`label`,type:`string`,required:!1,default:"`Notifications`",description:`Names the area for screen readers.`},{name:`closeLabel`,type:`string`,required:!1,default:"`Close`",description:`Screen reader text of the close buttons.`}]},Toast:{props:[{name:`variant`,type:`AlertProps['variant']`,required:!0,default:"`solid`",description:`The design of all toasts that do not set their own.`},{name:`radius`,type:`AlertProps['radius']`,required:!0,default:"`lg`",description:`The corners of all toasts that do not set their own.`},{name:`closeLabel`,type:`string`,required:!0,default:"`Close`",description:`Screen reader text of the close buttons.`},{name:`item`,type:`ToastItem`,required:!0}]},Tooltip:{props:[{name:`label`,type:`ReactNode`,required:!0,description:`Short text only. Touch screens do not show it, so it must not be needed to use the page.`},{name:`children`,type:`ReactElement<any>`,required:!0,description:`One element that can have the focus, like a button or link.`},{name:`variant`,type:`'solid' | 'surface' | 'subtle'`,required:!1,default:"`solid`",description:"`surface` looks like a small card."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`",description:"Used by `solid` and `subtle`."},{name:`placement`,type:`Placement`,required:!1,default:"`top`",description:`Moves to the other side if there is no room.`},{name:`openDelay`,type:`number`,required:!1,default:"`300`",description:`Milliseconds under the mouse until it shows.`}]},TooltipPopup:{props:[{name:`id`,type:`string`,required:!0},{name:`anchor`,type:`RefObject<HTMLSpanElement | null>`,required:!0},{name:`children`,type:`ReactNode`,required:!0},{name:`variant`,type:`'solid' | 'surface' | 'subtle'`,required:!0,default:"`solid`",description:"`surface` looks like a small card."},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!0,default:"`neutral`",description:"Used by `solid` and `subtle`."},{name:`placement`,type:`Placement`,required:!0,default:"`top`",description:`Moves to the other side if there is no room.`}]},toast:{props:[{name:`description`,type:`ReactNode`,required:!1},{name:`duration`,type:`number | null`,required:!1,default:"`5000`",description:"Milliseconds until it closes, or `null` to stay until the user closes it."},{name:`id`,type:`string`,required:!1,description:`A toast with the same id is replaced.`},{name:`title`,type:`ReactNode`,required:!1},{name:`variant`,type:`'subtle' | 'solid' | 'outline' | 'surface' | 'inverted' | 'left-accent' | 'top-accent'`,required:!1,default:"`subtle`"},{name:`radius`,type:`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number`,required:!1,default:"`lg`",description:`How round the corners are.`},{name:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,required:!1,default:"`neutral`",description:`Also picks the icon.`},{name:`icon`,type:`ReactNode`,required:!1,description:"Replaces the icon. Pass `null` for none."}],element:`div`},useTable:{props:[{name:`defaultSort`,type:`TableSort<OwnKey<Row> | NoInfer<Extra>>`,required:!1,default:"in the order of `rows`",description:`How it is sorted at first.`},{name:`values`,type:`Partial<Record<OwnKey<Row>, (row: Row) => unknown>> & Record<Extra, (row: Row) => unknown>`,required:!1,description:"What to sort a column by, if it is not simply `row[key]`. Texts, numbers, dates and booleans work. Keep it outside of the component, or in `useMemo`, if there are many rows."},{name:`pageSize`,type:`number`,required:!1,default:`all of them`,description:`How many rows a page has.`},{name:`locale`,type:`string`,required:!1,default:"`en-GB`",description:"The language of the texts, which sets where for example `Ä` goes."}]},useSidebar:{props:[{name:`drawerBelow`,type:`number`,required:!1,default:"`768`",description:`Screens with fewer pixels than this get a drawer.`}]},useCommandPalette:{props:[{name:`shortcutKey`,type:`string | null`,required:!1,default:"`k`",description:"The letter that opens it together with ⌘ or Ctrl. `null` for none."}]},Command:{props:[{name:`id`,type:`string`,required:!0,description:`Different for every command.`},{name:`label`,type:`string`,required:!0,description:`What it does, or the name of a page.`},{name:`onSelect`,type:`() => void`,required:!1,description:`Called after the palette is closed, for example to open a page or a dialog.`},{name:`description`,type:`string`,required:!1,description:`A second line. Typing searches it too.`},{name:`keywords`,type:`readonly string[]`,required:!1,description:`Other words that find it. Not visible.`},{name:`icon`,type:`ReactNode`,required:!1,description:`Silent for screen readers.`},{name:`group`,type:`string`,required:!1,description:`Commands with the same group are together under its name.`},{name:`shortcut`,type:`readonly string[]`,required:!1,description:"Shows its keys, for example `['⌘', 'S']`. Listening to them is up to you."},{name:`disabled`,type:`boolean`,required:!1}]}}},xp=new Set(mo.map(e=>e.name)),Sp=[...mo.filter(e=>yp[e.name]),...Object.keys(yp).filter(e=>!xp.has(e)).map(e=>({name:e,slug:po(e),category:`More`,description:``,parts:[e]}))],Cp=[...new Set(Sp.map(e=>e.category))].map(e=>({category:e,pages:Sp.filter(t=>t.category===e)})),wp=`modulepreload`,Tp=function(e){return`/manora-ui-docs/`+e},Ep={},em={},tm=function(e){return e.pathname.endsWith(`.css`)},nm=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},q=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=Tp(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=tm(i);return nm(Ep,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?em[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:wp,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete em[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(em[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},rm=Object.assign({"../../storybook/stories/Accordion.stories.tsx":()=>q(()=>import(`./Accordion.stories-Dey2_qcY.js`),[]),"../../storybook/stories/Alert.stories.tsx":()=>q(()=>import(`./Alert.stories-KRsiG1zB.js`),[]),"../../storybook/stories/AspectRatio.stories.tsx":()=>q(()=>import(`./AspectRatio.stories-CBCtdkn0.js`),__vite__mapDeps([0,1])),"../../storybook/stories/Avatar.stories.tsx":()=>q(()=>import(`./Avatar.stories-B4qHzNjY.js`),[]),"../../storybook/stories/Badge.stories.tsx":()=>q(()=>import(`./Badge.stories-CbtqbXH9.js`),[]),"../../storybook/stories/Breadcrumb.stories.tsx":()=>q(()=>import(`./Breadcrumb.stories-CRJArrls.js`),[]),"../../storybook/stories/Button.stories.tsx":()=>q(()=>import(`./Button.stories-ZYMawCx7.js`),__vite__mapDeps([2,3])),"../../storybook/stories/ButtonGroup.stories.tsx":()=>q(()=>import(`./ButtonGroup.stories-BcccYXI9.js`),__vite__mapDeps([4,5,3])),"../../storybook/stories/Card.stories.tsx":()=>q(()=>import(`./Card.stories-DMM9vMRy.js`),[]),"../../storybook/stories/Chart.stories.tsx":()=>q(()=>import(`./Chart.stories-Bdujs3oB.js`),__vite__mapDeps([6,7])),"../../storybook/stories/Checkbox.stories.tsx":()=>q(()=>import(`./Checkbox.stories-BsbRRsof.js`),[]),"../../storybook/stories/Code.stories.tsx":()=>q(()=>import(`./Code.stories-uqXfmN4_.js`),[]),"../../storybook/stories/Combobox.stories.tsx":()=>q(()=>import(`./Combobox.stories-B0nL1yyh.js`),__vite__mapDeps([8,3])),"../../storybook/stories/CommandPalette.stories.tsx":()=>q(()=>import(`./CommandPalette.stories-BU7woLDT.js`),__vite__mapDeps([9,10])),"../../storybook/stories/ConfirmDialog.stories.tsx":()=>q(()=>import(`./ConfirmDialog.stories-BPaYW2GY.js`),__vite__mapDeps([11,12,10])),"../../storybook/stories/Container.stories.tsx":()=>q(()=>import(`./Container.stories-NfCzzwoj.js`),[]),"../../storybook/stories/DatePicker.stories.tsx":()=>q(()=>import(`./DatePicker.stories-C6zFC6fc.js`),__vite__mapDeps([13,3])),"../../storybook/stories/DateRangePicker.stories.tsx":()=>q(()=>import(`./DateRangePicker.stories-BxJh-4TY.js`),__vite__mapDeps([14,3])),"../../storybook/stories/Divider.stories.tsx":()=>q(()=>import(`./Divider.stories-CZiXONdC.js`),[]),"../../storybook/stories/Drawer.stories.tsx":()=>q(()=>import(`./Drawer.stories-Bo_YWnQ7.js`),[]),"../../storybook/stories/Editable.stories.tsx":()=>q(()=>import(`./Editable.stories-CHVgFVnM.js`),[]),"../../storybook/stories/EmptyState.stories.tsx":()=>q(()=>import(`./EmptyState.stories-BPapiHyX.js`),__vite__mapDeps([15,16])),"../../storybook/stories/FileUpload.stories.tsx":()=>q(()=>import(`./FileUpload.stories-DPTZNrtM.js`),[]),"../../storybook/stories/Grid.stories.tsx":()=>q(()=>import(`./Grid.stories-Bi895xaQ.js`),[]),"../../storybook/stories/Heading.stories.tsx":()=>q(()=>import(`./Heading.stories-xKxt78cU.js`),[]),"../../storybook/stories/Icon.stories.tsx":()=>q(()=>import(`./Icon.stories-B1ktmhRF.js`),[]),"../../storybook/stories/IconButton.stories.tsx":()=>q(()=>import(`./IconButton.stories-BcUKzEIf.js`),__vite__mapDeps([17,3])),"../../storybook/stories/Image.stories.tsx":()=>q(()=>import(`./Image.stories-X2bSS9Wz.js`),__vite__mapDeps([18,1])),"../../storybook/stories/Kbd.stories.tsx":()=>q(()=>import(`./Kbd.stories-BzBeXx9W.js`),[]),"../../storybook/stories/Link.stories.tsx":()=>q(()=>import(`./Link.stories-DcM06Ttq.js`),[]),"../../storybook/stories/LinkOverlay.stories.tsx":()=>q(()=>import(`./LinkOverlay.stories-BPvTuOfY.js`),[]),"../../storybook/stories/List.stories.tsx":()=>q(()=>import(`./List.stories-DlZgZB_C.js`),[]),"../../storybook/stories/Menu.stories.tsx":()=>q(()=>import(`./Menu.stories-BPqsYupF.js`),__vite__mapDeps([19,5])),"../../storybook/stories/Modal.stories.tsx":()=>q(()=>import(`./Modal.stories-D5Sr-Bd1.js`),__vite__mapDeps([20,10])),"../../storybook/stories/NumberInput.stories.tsx":()=>q(()=>import(`./NumberInput.stories-ThyANzCv.js`),__vite__mapDeps([21,3])),"../../storybook/stories/Pagination.stories.tsx":()=>q(()=>import(`./Pagination.stories-XSfe-cza.js`),[]),"../../storybook/stories/PinInput.stories.tsx":()=>q(()=>import(`./PinInput.stories-BDlVHgJH.js`),__vite__mapDeps([22,3])),"../../storybook/stories/Popover.stories.tsx":()=>q(()=>import(`./Popover.stories-CbgEVr81.js`),[]),"../../storybook/stories/Progress.stories.tsx":()=>q(()=>import(`./Progress.stories-yTBIqoMU.js`),[]),"../../storybook/stories/RadioGroup.stories.tsx":()=>q(()=>import(`./RadioGroup.stories-B243XEgE.js`),[]),"../../storybook/stories/RoomCard.stories.tsx":()=>q(()=>import(`./RoomCard.stories-BvRk9kiK.js`),[]),"../../storybook/stories/Select.stories.tsx":()=>q(()=>import(`./Select.stories-Diir1jqK.js`),__vite__mapDeps([23,3])),"../../storybook/stories/Sidebar.stories.tsx":()=>q(()=>import(`./Sidebar.stories-DBtzyOIX.js`),[]),"../../storybook/stories/Skeleton.stories.tsx":()=>q(()=>import(`./Skeleton.stories-BebyW5_P.js`),[]),"../../storybook/stories/SkipNav.stories.tsx":()=>q(()=>import(`./SkipNav.stories-BPh8cdtG.js`),[]),"../../storybook/stories/Slider.stories.tsx":()=>q(()=>import(`./Slider.stories-CkT5IvHs.js`),[]),"../../storybook/stories/Spinner.stories.tsx":()=>q(()=>import(`./Spinner.stories-SgwR0Q5q.js`),[]),"../../storybook/stories/Stack.stories.tsx":()=>q(()=>import(`./Stack.stories-GmKWLh54.js`),[]),"../../storybook/stories/Stat.stories.tsx":()=>q(()=>import(`./Stat.stories-DK-_0RxB.js`),[]),"../../storybook/stories/Stepper.stories.tsx":()=>q(()=>import(`./Stepper.stories-CJYZH6nL.js`),[]),"../../storybook/stories/Switch.stories.tsx":()=>q(()=>import(`./Switch.stories-BKSZoiEz.js`),[]),"../../storybook/stories/Table.stories.tsx":()=>q(()=>import(`./Table.stories-D78QtSvr.js`),__vite__mapDeps([24,25])),"../../storybook/stories/Tabs.stories.tsx":()=>q(()=>import(`./Tabs.stories-BP0pkXUS.js`),[]),"../../storybook/stories/Tag.stories.tsx":()=>q(()=>import(`./Tag.stories-D67bak-n.js`),[]),"../../storybook/stories/TemperatureDial.stories.tsx":()=>q(()=>import(`./TemperatureDial.stories-BvRk9kiK.js`),[]),"../../storybook/stories/Text.stories.tsx":()=>q(()=>import(`./Text.stories-BC0UBVaK.js`),[]),"../../storybook/stories/TextField.stories.tsx":()=>q(()=>import(`./TextField.stories-CiBcmzMO.js`),__vite__mapDeps([26,3])),"../../storybook/stories/Textarea.stories.tsx":()=>q(()=>import(`./Textarea.stories-COlUrNGx.js`),__vite__mapDeps([27,3])),"../../storybook/stories/TimePicker.stories.tsx":()=>q(()=>import(`./TimePicker.stories-PWn-pgOa.js`),__vite__mapDeps([28,3])),"../../storybook/stories/Toast.stories.tsx":()=>q(()=>import(`./Toast.stories-Tc4nM0Xg.js`),__vite__mapDeps([29,30])),"../../storybook/stories/Tooltip.stories.tsx":()=>q(()=>import(`./Tooltip.stories-6YgFRaev.js`),[]),"../../storybook/stories/Wrap.stories.tsx":()=>q(()=>import(`./Wrap.stories-BLZv0N85.js`),[])});function im(e){let[t,n]=b.useState();return b.useEffect(()=>{let t=!0;return rm[`../../storybook/stories/${e}.stories.tsx`]?.().then(r=>t&&n({name:e,file:r}),()=>t&&n({name:e})),()=>{t=!1}},[e]),t?.name===e?{file:t.file,failed:!t.file}:{failed:!1}}function am({file:e,id:t}){let[n]=b.useState(()=>{let n=e[t],r=n.render??e.default.render??e.default.component,i={...e.default.args,...n.args};return[...n.decorators??[],...e.default.decorators??[]].reduce((e,t)=>()=>t(e),()=>x.jsx(r,{...i}))});return x.jsx(n,{})}var om=class extends b.Component{state={failed:!1};static getDerivedStateFromError=()=>({failed:!0});render(){return this.state.failed?x.jsx(sm,{}):this.props.children}},sm=()=>x.jsx(N,{color:`danger`,title:`This example did not load`,children:`Reload the page to try again.`});function cm(e){let t=e.target.closest(`a`);t&&t.target!==`_blank`&&(t.hash&&document.getElementById(t.hash.slice(1))||e.preventDefault())}var lm=({children:e})=>x.jsx(`div`,{onClick:cm,children:x.jsx(om,{children:e})});function um({stories:e,id:t}){return x.jsxs(`div`,{className:`docs-preview`,onClick:cm,children:[e.failed&&x.jsx(sm,{}),!e.failed&&!e.file&&x.jsx(pi,{style:{width:160,height:40}}),e.file&&x.jsx(om,{children:x.jsx(am,{file:e.file,id:t})},t)]})}var dm=`/manora-ui-docs/`.replace(/\/$/,``),fm=new Set,pm=()=>fm.forEach(e=>e());function mm(e){return fm.add(e),window.addEventListener(`popstate`,e),()=>{fm.delete(e),window.removeEventListener(`popstate`,e)}}var hm=()=>window.location.pathname.slice(dm.length).replace(/\/$/,``)||`/`,gm=()=>b.useSyncExternalStore(mm,hm),_m=e=>dm+e;function vm(e){e!==hm()&&(window.history.pushState(null,``,_m(e)),pm()),window.scrollTo({top:0,behavior:`instant`}),document.querySelector(`main h1`)?.focus({preventScroll:!0})}function ym(e,t){e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),vm(t))}function bm({to:e,onClick:t,...n}){let r=gm()===e;return x.jsx(`a`,{...n,href:_m(e),"aria-current":r?`page`:void 0,onClick:n=>{t?.(n),ym(n,e)}})}function xm({sections:e}){let[t,n]=b.useState(),r=e.map(({id:e})=>e).join(` `);return b.useEffect(()=>{let e=()=>{let e=r.split(` `).filter(e=>(document.getElementById(e)?.getBoundingClientRect().top??1/0)<160);n(e.at(-1)??r.split(` `)[0])};return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[r]),x.jsxs(`nav`,{className:`docs-toc`,"aria-labelledby":`docs-toc-title`,children:[x.jsx(`p`,{id:`docs-toc-title`,children:`On this page`}),x.jsx(`ul`,{children:e.map(({id:e,name:n})=>x.jsx(`li`,{children:x.jsx(`a`,{href:`#${e}`,"aria-current":e===t?`true`:void 0,children:n})},e))})]})}var Sm={Default:`Basic example`,Designs:`Side by side`,Variants:`Side by side`},Cm=e=>Sm[e.id]??e.name,wm=({stories:e,example:t})=>x.jsxs(`div`,{className:`docs-demo`,children:[x.jsx(um,{stories:e,id:t.id}),x.jsx(K,{code:t.code,label:`Code of ${Cm(t)}`},t.id)]});function Tm({stories:e,list:t,label:n,byVariant:r}){let[i,a]=b.useState(t[0].id),o=t.find(({id:e})=>e===i)??t[0];return x.jsxs(x.Fragment,{children:[x.jsx(fr,{gap:1,role:`group`,"aria-label":n,className:`docs-picker`,children:t.map(e=>x.jsx(ue,{size:`sm`,color:e===o?`primary`:`neutral`,variant:e===o?`subtle`:`ghost`,selected:e===o,onClick:()=>a(e.id),children:r?e.variant:Cm(e)},e.id))}),o.description&&x.jsx(H,{children:x.jsx(vp,{children:o.description})}),x.jsx(wm,{stories:e,example:o})]})}function Em({name:e}){let t=bp[e];if(!t)return null;let n=/^[A-Z]/.test(e);return x.jsxs(`section`,{className:`docs-props`,children:[x.jsx(B,{level:3,id:`props-${e}`,children:e}),t.props.length>0&&x.jsxs(Ci,{caption:`Options of ${e}`,hideCaption:!0,size:`sm`,children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{scope:`col`,children:`Name`}),x.jsx(`th`,{scope:`col`,children:`Type`}),x.jsx(`th`,{scope:`col`,children:`Default`}),x.jsx(`th`,{scope:`col`,children:`Description`})]})}),x.jsx(`tbody`,{children:t.props.map(e=>x.jsxs(`tr`,{children:[x.jsxs(`th`,{scope:`row`,children:[x.jsx(`code`,{children:e.name}),e.required&&x.jsxs(x.Fragment,{children:[` `,x.jsx(ne,{color:`warning`,children:`required`})]})]}),x.jsx(`td`,{children:x.jsx(`code`,{className:`docs-type`,children:e.type})}),x.jsx(`td`,{children:e.default&&x.jsx(vp,{children:e.default})}),x.jsx(`td`,{children:e.description&&x.jsx(vp,{children:e.description})})]},e.name))})]}),n&&t.element&&x.jsxs(H,{size:`sm`,color:`muted`,children:[t.props.length?`Also takes`:`Takes`,` the attributes of `,x.jsx(et,{children:`<${t.element}>`}),`.`]})]})}function eh({slug:e}){let t=Sp.findIndex(t=>t.slug===e),n=Sp[t],r=im(n.name),i=yp[n.name]??[],a=n.single?[]:i.filter(e=>e.isPlain),o=a.length>1?i.filter((e,t)=>e.isPlain||e.variant&&!a.some(({variant:t})=>t===e.variant)&&i.findIndex(({variant:t})=>t===e.variant)===t):[],s=n.single?[]:i.filter(e=>!o.includes(e)),c=n.types??[],l=[...n.parts,...c].filter(e=>bp[e]),u=Sp[t-1],d=Sp[t+1],f=!!r.file;b.useEffect(()=>{let e=decodeURIComponent(window.location.hash.slice(1));f&&e&&document.getElementById(e)?.scrollIntoView()},[f]);let p=[{id:`import`,name:`Import`},...n.single?[{id:`examples`,name:`Examples`}]:[],...o.length?[{id:`variants`,name:`Variants`}]:[],...s.map(e=>({id:e.id,name:Cm(e)})),...l.length?[{id:`props`,name:`Props`}]:[]];return x.jsxs(x.Fragment,{children:[x.jsxs(`article`,{className:`docs-article`,children:[x.jsxs(`header`,{className:`docs-title`,children:[x.jsx(B,{level:1,tabIndex:-1,children:n.name}),n.description&&x.jsx(H,{size:`lg`,color:`muted`,children:n.description})]}),x.jsxs(`section`,{children:[x.jsx(B,{id:`import`,children:`Import`}),x.jsx(K,{label:`Import`,code:`import { ${[...n.parts,...c.map(e=>`type ${e}`)].join(`, `)} } from '@manora-ui/react';`})]}),n.single&&x.jsxs(`section`,{children:[x.jsx(B,{id:`examples`,children:`Examples`}),x.jsx(Tm,{stories:r,list:i,label:`Example`})]}),o.length>0&&x.jsxs(`section`,{children:[x.jsx(B,{id:`variants`,children:`Variants`}),x.jsxs(H,{children:[`Set the look with `,x.jsx(et,{children:`variant`}),`.`]}),x.jsx(Tm,{stories:r,list:o,label:`Variant`,byVariant:!0})]}),s.map(e=>x.jsxs(`section`,{children:[x.jsx(B,{id:e.id,children:Cm(e)}),e.description&&x.jsx(H,{children:x.jsx(vp,{children:e.description})}),x.jsx(wm,{stories:r,example:e})]},e.id)),l.length>0&&x.jsxs(`section`,{children:[x.jsx(B,{id:`props`,children:`Props`}),l.map(e=>x.jsx(Em,{name:e},e))]}),x.jsxs(`nav`,{className:`docs-neighbors`,"aria-label":`Previous and next component`,children:[u&&x.jsxs(bm,{to:`/components/${u.slug}`,className:`manora-link`,"data-variant":`plain`,children:[x.jsx(`small`,{children:`Previous`}),u.name]}),d&&x.jsxs(bm,{to:`/components/${d.slug}`,className:`manora-link docs-next`,"data-variant":`plain`,children:[x.jsx(`small`,{children:`Next`}),d.name]})]})]}),x.jsx(xm,{sections:p})]})}var th=Object.assign({"./examples/settings.tsx":()=>q(()=>import(`./settings-R8IVpASQ.js`).then(e=>e.default),__vite__mapDeps([31,12,10,30])),"./examples/shop-dashboard.tsx":()=>q(()=>import(`./shop-dashboard-BSWe-z3T.js`).then(e=>e.default),__vite__mapDeps([32,7,16,25])),"./examples/sign-in.tsx":()=>q(()=>import(`./sign-in-CPwyQ6JU.js`).then(e=>e.default),[])}),nh=Object.assign({"./examples/settings.tsx":()=>q(()=>import(`./settings-CZtXn6RD.js`).then(e=>e.default),[]),"./examples/shop-dashboard.tsx":()=>q(()=>import(`./shop-dashboard--OsIki3C.js`).then(e=>e.default),[]),"./examples/sign-in.tsx":()=>q(()=>import(`./sign-in-Bn4SejpO.js`).then(e=>e.default),[])});function rh({slug:e}){let t=ho.find(t=>t.slug===e),[n,r]=b.useState();return b.useEffect(()=>{let t=!0,n=`./examples/${e}.tsx`;return Promise.all([th[n](),nh[n]()]).then(([e,n])=>t&&r({Shown:e,code:n.trim()}),()=>t&&r(`failed`)),()=>{t=!1}},[e]),x.jsxs(`article`,{className:`docs-article docs-full`,children:[x.jsxs(`header`,{className:`docs-title`,children:[x.jsx(B,{level:1,tabIndex:-1,children:t.name}),x.jsx(H,{size:`lg`,color:`muted`,children:t.description}),t.hint&&x.jsx(H,{children:t.hint})]}),x.jsx(`section`,{"aria-label":`Example`,children:x.jsx(`div`,{className:`docs-demo docs-page-demo`,children:n===`failed`?x.jsx(sm,{}):n?x.jsx(lm,{children:x.jsx(n.Shown,{})}):x.jsx(pi,{style:{height:480}})})}),x.jsxs(`section`,{children:[x.jsx(B,{id:`code`,children:`Code`}),x.jsxs(H,{children:[`Copy it into your app and replace the example data. It uses only Manora`,t.also&&` and ${t.also}`,`.`]}),typeof n==`object`&&x.jsx(K,{label:`Code of ${t.name}`,code:n.code})]})]})}var ih=`manora-docs-color`,ah=uo.primary.toLowerCase(),oh=[{name:`Green`,value:ah},{name:`Teal`,value:`#0f766e`},{name:`Blue`,value:`#005088`},{name:`Purple`,value:`#7a3ea8`},{name:`Pink`,value:`#c2256e`},{name:`Red`,value:`#b3261e`},{name:`Orange`,value:`#e8710a`},{name:`Yellow`,value:`#f2b705`},{name:`Black`,value:`#1c1c1c`}];function sh(e){let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim())?.[1]?.toLowerCase();if(t)return`#${t.length===3?t.replace(/./g,`$&$&`):t}`}function ch(){let[e,t]=b.useState(()=>{try{return sh(localStorage.getItem(ih)??``)??ah}catch{return ah}});return[e,e=>{t(e);try{e===ah?localStorage.removeItem(ih):localStorage.setItem(ih,e)}catch{}}]}var lh=({color:e})=>x.jsx(`span`,{className:`docs-swatch`,style:{background:e}});function uh({color:e,onChange:t}){let[n,r]=b.useState(),[i,a]=b.useState(),{copy:o,message:s}=_p(),c=e=>{r(void 0),a(void 0),t(e)},l=e=>{r(e),a(void 0);let n=sh(e);n&&e.trim().replace(`#`,``).length===6&&t(n)},u=()=>{if(n===void 0)return;let t=n.trim()?sh(n):e;t?c(t):a(`Write a color like #005088.`)};return x.jsxs(lr,{gap:4,children:[x.jsx(H,{size:`sm`,color:`muted`,children:`Every example on this site changes with it.`}),x.jsxs(`div`,{className:`docs-color-row`,children:[x.jsx(`input`,{type:`color`,className:`docs-color-input`,"aria-label":`Pick a color`,value:e,onChange:e=>c(e.target.value)}),x.jsx(aa,{label:`Color code`,value:n??e,error:i,spellCheck:!1,autoComplete:`off`,autoCapitalize:`off`,onChange:e=>l(e.target.value),onBlur:u,onKeyDown:e=>e.key===`Enter`&&u()})]}),x.jsx(`div`,{className:`docs-presets`,role:`group`,"aria-label":`Ready-made colors`,children:oh.map(({name:t,value:n})=>x.jsx(`button`,{type:`button`,className:`docs-preset`,"aria-label":t,title:t,"aria-pressed":n===e,style:{background:n},onClick:()=>c(n)},n))}),x.jsxs(ur,{gap:2,children:[x.jsx(ue,{size:`sm`,onClick:()=>o(lo(e)),children:x.jsx(`span`,{"aria-live":`polite`,children:s??`Copy CSS`})}),x.jsx(ue,{size:`sm`,variant:`ghost`,color:`neutral`,onClick:()=>c(ah),children:`Reset`})]})]})}var dh=e=>x.jsx(ei,{title:`Main color`,placement:`bottom-end`,trigger:x.jsx(ir,{label:`Main color`,variant:`ghost`,color:`neutral`,size:`sm`,icon:x.jsx(lh,{color:e.color})}),children:x.jsx(uh,{...e})}),fh=[{id:`install`,name:`Install`},{id:`use`,name:`Use a component`},{id:`themes`,name:`Light and dark`},{id:`main-color`,name:`Your own main color`},{id:`browsers`,name:`Browsers`}],ph=`import '@manora-ui/styles';
import { Button } from '@manora-ui/react';

export function App() {
  return <Button variant="outline" onClick={() => alert('Saved')}>Save</Button>;
}`,mh=e=>`import '@manora-ui/styles';
import { Button } from '@manora-ui/react';
import { primaryCss } from '@manora-ui/tokens';

// Outside of the component, so it is made only once.
const brand = primaryCss('${e===ah?`#005088`:e}');

export function App() {
  return (
    <>
      <style>{brand}</style>
      <Button>Save</Button>
    </>
  );
}`,hh=`.my-banner {
  background: var(--manora-color-primary-surface);
  color: var(--manora-color-primary-text);
}`,gh=[[`primary`,`Main buttons, checked boxes, progress bars`],[`primary-hover`,`The same, under the mouse`],[`primary-gradient`,`Where the gradient button ends. It starts with the main color`],[`on-primary`,`Text on top of the main color: white or black`],[`primary-text`,`Links, and the text of outline buttons`],[`primary-surface`,`Light backgrounds, such as subtle buttons`],[`focus-ring`,`The line around the field or button that is active`],[`primary-strong`,`The dark part of the chip button`],[`on-primary-strong`,`Text on that dark part`],[`primary-accent`,`The bright icon of the chip button`],[`on-primary-accent`,`The arrow in that icon`]];function _h({color:e}){return x.jsxs(x.Fragment,{children:[x.jsxs(`article`,{className:`docs-article`,children:[x.jsxs(`header`,{className:`docs-title`,children:[x.jsx(B,{level:1,tabIndex:-1,children:`Getting started`}),x.jsx(H,{size:`lg`,color:`muted`,children:`Manora UI is a set of React components with light and dark themes. It works with React 18 and 19.`})]}),x.jsxs(`section`,{children:[x.jsx(B,{id:`install`,children:`Install`}),x.jsx(K,{label:`Install`,code:`npm install @manora-ui/react @manora-ui/styles`})]}),x.jsxs(`section`,{children:[x.jsx(B,{id:`use`,children:`Use a component`}),x.jsx(H,{children:`Import the styles once in your app. Then use any component.`}),x.jsx(K,{label:`Use a component`,code:ph}),x.jsxs(H,{children:[x.jsx(bm,{to:`/components`,className:`manora-link`,children:`See all components`}),`, or start from an example page:`,` `,ho.map((e,t)=>x.jsxs(b.Fragment,{children:[t>0&&`, `,x.jsx(bm,{to:`/examples/${e.slug}`,className:`manora-link`,children:e.name})]},e.slug)),`.`]})]}),x.jsxs(`section`,{children:[x.jsx(B,{id:`themes`,children:`Light and dark`}),x.jsxs(H,{children:[`The theme follows the system setting. To force one, set `,x.jsx(et,{children:`data-theme`}),` to `,x.jsx(et,{children:`light`}),` or`,` `,x.jsx(et,{children:`dark`}),` on the `,x.jsx(et,{children:`<html>`}),` element.`]}),x.jsx(K,{label:`Force the dark theme`,code:`<html data-theme="dark">`})]}),x.jsxs(`section`,{children:[x.jsx(B,{id:`main-color`,children:`Your own main color`}),x.jsxs(H,{children:[`Manora is green by default. Give `,x.jsx(et,{children:`primaryCss`}),` the color of your brand, and buttons, links, checkboxes and everything else with the main color change with it. You can try it now: choose any color with the round button at the top of this page. The code below then has your color.`]}),x.jsx(H,{children:`First install the package that has the function:`}),x.jsx(K,{label:`Install the tokens`,code:`npm install @manora-ui/tokens`}),x.jsxs(H,{children:[`Then put the result in a `,x.jsx(et,{children:`<style>`}),` element, once, at the top of your app:`]}),x.jsx(K,{label:`Set the main color`,code:mh(e)}),x.jsx(H,{children:`If you don’t want to install the package, press “Copy CSS” under the same round button, and paste the result into a CSS file that loads after the Manora styles.`}),x.jsx(B,{level:3,id:`shades`,children:`What it changes`}),x.jsxs(H,{children:[`One color is not enough for a whole design. So `,x.jsx(et,{children:`primaryCss`}),` makes eleven shades of it for the light theme and eleven for the dark one. These are the ones you see right now:`]}),x.jsxs(Ci,{caption:`Shades of the main color`,hideCaption:!0,size:`sm`,children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{scope:`col`,children:`Shade`}),x.jsx(`th`,{scope:`col`,children:`Used for`})]})}),x.jsx(`tbody`,{children:gh.map(([e,t])=>x.jsxs(`tr`,{children:[x.jsx(`th`,{scope:`row`,children:x.jsxs(`span`,{className:`docs-shade`,children:[x.jsx(`span`,{className:`docs-swatch`,style:{background:`var(--manora-color-${e})`}}),x.jsx(`code`,{children:e})]})}),x.jsx(`td`,{children:t})]},e))})]}),x.jsx(H,{children:`They are CSS variables, so you can use them in your own styles too:`}),x.jsx(K,{label:`Use the shades in your own styles`,code:hh}),x.jsx(B,{level:3,id:`color-rules`,children:`Good to know`}),x.jsxs(_r,{children:[x.jsxs(vr,{children:[`Write the color with six digits, like `,x.jsx(et,{children:`#005088`}),`. Short colors like `,x.jsx(et,{children:`#058`}),` and names like `,x.jsx(et,{children:`blue`}),` give an error.`]}),x.jsx(vr,{children:`Text stays readable with any color. On a light color such as yellow, buttons get black text.`}),x.jsx(vr,{children:`In the dark theme, a dark color becomes lighter, because it would disappear on the dark page.`}),x.jsxs(vr,{children:[`For another focus color, set `,x.jsx(et,{children:`--manora-color-focus-ring`}),` in your own CSS, after the main color.`]}),x.jsx(vr,{children:`The colors for success, warning and danger stay the same, and so do the colors of charts.`})]})]}),x.jsxs(`section`,{children:[x.jsx(B,{id:`browsers`,children:`Browsers`}),x.jsxs(H,{children:[`Dialogs, menus and other popups need Chrome 114, Safari 17, Firefox 125 or newer. They use the browser’s own`,` `,x.jsx(et,{children:`<dialog>`}),` and `,x.jsx(et,{children:`popover`}),`.`]})]})]}),x.jsx(xm,{sections:fh})]})}var vh=()=>x.jsxs(`svg`,{className:`docs-logo-mark`,viewBox:`0 0 32 32`,width:`28`,height:`28`,"aria-hidden":`true`,children:[x.jsx(`rect`,{width:`32`,height:`32`,rx:`8`,fill:`var(--manora-color-primary-strong)`}),x.jsx(`path`,{fill:`none`,stroke:`var(--manora-color-primary-accent)`,strokeWidth:`2.7`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`M12.9 9a2.6 2.6 0 1 0-5.2 0a2.6 2.6 0 1 0 5.2 0V22.6a2.6 2.6 0 1 0-5.2 0a2.6 2.6 0 1 0 5.2 0M12.9 22.2C16.5 19.8 20.5 20.5 24.3 25.2V6.8`})]}),yh=({d:e,size:t=`md`})=>x.jsx(rr,{size:t,viewBox:`0 0 24 24`,children:x.jsx(`path`,{d:e,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})}),bh=`M12 5v14M5 12h14`,xh=`M4 11l8-7 8 7v9h-5v-6H9v6H4z`,Sh=`M12 16V5M7 10l5-5 5 5M5 20h14`,Ch=({width:e=36,height:t=28})=>x.jsx(`div`,{className:`docs-block`,style:{width:e,height:t}}),wh=({children:e,style:t})=>x.jsx(`div`,{className:`docs-floating`,style:t,children:e}),Th=({children:e,side:t})=>x.jsx(`div`,{className:`docs-screen`,"data-side":t||void 0,children:e}),Eh={width:200},eg={Button:x.jsx(ue,{children:`Save changes`}),IconButton:x.jsxs(ur,{children:[x.jsx(ir,{label:`Add`,icon:x.jsx(yh,{d:bh})}),x.jsx(ir,{label:`Home`,variant:`outline`,icon:x.jsx(yh,{d:xh})})]}),ButtonGroup:x.jsxs(de,{variant:`pill`,size:`sm`,"aria-label":`Period`,children:[x.jsx(ue,{selected:!0,children:`Day`}),x.jsx(ue,{children:`Week`}),x.jsx(ue,{children:`Month`})]}),TextField:x.jsx(aa,{label:`Name`,defaultValue:`Anna Berg`,style:Eh}),Textarea:x.jsx(oa,{label:`Note`,rows:2,defaultValue:`Buy milk and bread.`,style:Eh}),Select:x.jsx(ai,{label:`Fruit`,style:Eh,children:x.jsx(`option`,{children:`Apple`})}),Combobox:x.jsx(gt,{label:`Country`,options:[`Thailand`],defaultValue:`Thailand`,style:Eh}),Checkbox:x.jsxs(lr,{gap:2,children:[x.jsx(Te,{label:`Milk`,defaultChecked:!0}),x.jsx(Te,{label:`Bread`})]}),RadioGroup:x.jsxs(ii,{label:`Size`,defaultValue:`small`,children:[x.jsx(ri,{value:`small`,label:`Small`}),x.jsx(ri,{value:`large`,label:`Large`})]}),Switch:x.jsx(Si,{label:`Wi-Fi`,defaultChecked:!0}),NumberInput:x.jsx(yr,{label:`Guests`,defaultValue:12,style:{width:160}}),PinInput:x.jsx(Er,{label:`Code`,defaultValue:`42`}),Slider:x.jsx(_i,{label:`Brightness`,defaultValue:60,style:Eh}),Editable:x.jsx(tr,{label:`Recipe`,defaultValue:`Pancakes`,style:{width:160}}),DatePicker:x.jsx(Sn,{label:`Move in`,defaultValue:`2026-12-24`,style:Eh}),DateRangePicker:x.jsx(wn,{label:`Period`,defaultValue:{start:`2026-12-21`,end:`2026-12-31`},style:{width:230}}),TimePicker:x.jsx(Ca,{label:`Wake up`,defaultValue:`06:30`,style:{width:160}}),FileUpload:x.jsxs(`div`,{className:`docs-drop`,children:[x.jsx(yh,{d:Sh,size:`lg`}),`Drop files here`]}),Card:x.jsx(fe,{style:Eh,children:x.jsx(I,{children:x.jsx(lr,{gap:2,children:x.jsx(pi,{variant:`still`,lines:3})})})}),Table:x.jsxs(Ci,{caption:`Products`,hideCaption:!0,size:`sm`,style:{width:210},children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{scope:`col`,children:`Product`}),x.jsx(`th`,{scope:`col`,"data-numeric":!0,children:`Price`})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:`Notebook`}),x.jsx(`td`,{"data-numeric":!0,children:`4.50 €`})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:`Backpack`}),x.jsx(`td`,{"data-numeric":!0,children:`39.00 €`})]})]})]}),Chart:x.jsxs(`svg`,{viewBox:`0 0 200 90`,width:`200`,height:`90`,fill:`none`,strokeWidth:`2.5`,strokeLinecap:`round`,children:[x.jsx(`path`,{d:`M0 89h200M0 59h200M0 29h200`,stroke:`var(--manora-color-neutral)`,strokeWidth:`1`}),x.jsx(`path`,{d:`M4 70C40 74 52 26 90 30s50 34 106-10`,stroke:me(1)}),x.jsx(`path`,{d:`M4 48h60V20h80v28h52`,stroke:me(2),strokeDasharray:`6 5`})]}),Stat:x.jsx(vi,{label:`Spending`,value:`120`,unit:`€`,change:`12% less`,trend:`down`,changeColor:`success`}),Badge:x.jsxs(fr,{justify:`center`,children:[x.jsx(ne,{color:`success`,children:`New`}),x.jsx(ne,{color:`warning`,children:`Sale`}),x.jsx(ne,{color:`danger`,children:`Sold out`})]}),Tag:x.jsxs(fr,{justify:`center`,children:[x.jsx(ia,{color:`primary`,onRemove:()=>{},children:`Travel`}),x.jsx(ia,{children:`Food`})]}),Avatar:x.jsxs(F,{children:[x.jsx(te,{name:`Nok Suwan`,color:`primary`}),x.jsx(te,{name:`Anna Berg`,color:`warning`}),x.jsx(te,{name:`Tom Weiss`})]}),List:x.jsxs(_r,{children:[x.jsx(vr,{children:`Milk`}),x.jsx(vr,{children:`Bread`}),x.jsx(vr,{children:`Apples`})]}),Divider:x.jsxs(lr,{gap:3,style:{width:160},children:[x.jsx(H,{size:`sm`,children:`Milk`}),x.jsx(En,{}),x.jsx(H,{size:`sm`,children:`Bread`})]}),Code:x.jsx(et,{color:`primary`,variant:`subtle`,children:`pnpm dev`}),Kbd:x.jsxs(ur,{gap:2,children:[x.jsx(vt,{children:`Ctrl`}),x.jsx(vt,{children:`K`})]}),Stack:x.jsxs(lr,{gap:2,children:[x.jsx(Ch,{width:120}),x.jsx(Ch,{width:120}),x.jsx(Ch,{width:120})]}),Wrap:x.jsxs(fr,{style:{width:170},children:[x.jsx(Ch,{width:70}),x.jsx(Ch,{width:48}),x.jsx(Ch,{width:90}),x.jsx(Ch,{})]}),Grid:x.jsx(hr,{columns:3,gap:2,style:{width:170},children:Array.from({length:6},(e,t)=>x.jsx(Ch,{width:`auto`},t))}),Container:x.jsx(Th,{children:x.jsx(pr,{children:x.jsx(Ch,{width:90,height:70})})}),AspectRatio:x.jsx(or,{style:{width:160},children:x.jsx(gr,{ratio:16/9,children:x.jsx(`div`,{className:`docs-block`,children:x.jsx(pr,{style:{height:`100%`},children:`16 : 9`})})})}),Heading:x.jsx(B,{level:3,size:`2xl`,children:`Heading`}),Text:x.jsxs(H,{style:{width:180},children:[`The shop is open until `,x.jsx(`strong`,{children:`18:00`}),`.`]}),Link:x.jsx(re,{href:`#`,children:`See all recipes`}),LinkOverlay:x.jsx(fe,{style:{width:180},children:x.jsxs(I,{children:[x.jsx(re,{href:`#`,children:`Pancakes`}),x.jsx(H,{size:`sm`,color:`muted`,children:`The whole card is a link.`})]})}),Image:x.jsxs(`svg`,{viewBox:`0 0 160 100`,width:`160`,height:`100`,style:{borderRadius:10},children:[x.jsx(`path`,{d:`M0 0h160v100H0z`,fill:`var(--manora-color-primary-surface)`}),x.jsx(`circle`,{cx:`118`,cy:`30`,r:`12`,fill:`var(--manora-color-warning)`}),x.jsx(`path`,{d:`M0 100l52-58 36 38 22-20 50 40z`,fill:`var(--manora-color-primary)`})]}),Icon:x.jsxs(ur,{gap:4,children:[x.jsx(yh,{d:xh,size:`lg`}),x.jsx(yh,{d:bh,size:`lg`}),x.jsx(yh,{d:Sh,size:`lg`})]}),Sidebar:x.jsx(`div`,{className:`docs-smaller`,children:x.jsxs(ui,{label:`Example`,variant:`elevated`,size:`sm`,style:{width:200,height:`auto`},children:[x.jsx(fi,{href:`#`,icon:x.jsx(yh,{d:xh}),current:!0,children:`Home`}),x.jsx(fi,{href:`#`,icon:x.jsx(yh,{d:Sh}),count:3,children:`Uploads`}),x.jsx(fi,{href:`#`,icon:x.jsx(yh,{d:bh}),children:`New page`})]})}),CommandPalette:x.jsx(Th,{children:x.jsxs(wh,{style:{width:150,gap:6},children:[x.jsx(`span`,{children:`Search`}),x.jsx(Ch,{width:`100%`,height:18}),x.jsx(`span`,{children:`New recipe`})]})}),Tabs:x.jsx(ea,{defaultValue:`profile`,children:x.jsxs(ta,{label:`Settings`,children:[x.jsx(na,{value:`profile`,children:`Profile`}),x.jsx(na,{value:`users`,children:`Users`})]})}),Accordion:x.jsxs(j,{variant:`enclosed`,size:`sm`,style:Eh,children:[x.jsx(M,{title:`Delivery`,children:`In two days.`}),x.jsx(M,{title:`Returns`,children:`Free.`})]}),Breadcrumb:x.jsxs(se,{children:[x.jsx(ce,{href:`#`,children:`Recipes`}),x.jsx(ce,{current:!0,children:`Pancakes`})]}),Stepper:x.jsxs(bi,{completed:1,size:`sm`,style:Eh,children:[x.jsx(xi,{title:`Cart`}),x.jsx(xi,{title:`Address`}),x.jsx(xi,{title:`Pay`})]}),Pagination:x.jsx(wr,{total:30,pageSize:10,defaultPage:2,size:`sm`}),SkipNav:x.jsx(wh,{style:{padding:`10px 16px`,outline:`2px solid var(--manora-color-focus-ring)`},children:x.jsx(re,{href:`#`,children:`Skip to content`})}),Alert:x.jsx(N,{color:`warning`,title:`Almost full`,style:Eh,children:`90% used.`}),Toast:x.jsx(N,{color:`success`,variant:`solid`,title:`Saved`,onClose:()=>{},style:{width:180}}),Progress:x.jsx(ti,{label:`Update`,value:60,style:Eh}),Spinner:x.jsx(xt,{size:`lg`}),Skeleton:x.jsxs(ur,{gap:3,children:[x.jsx(pi,{circle:!0,style:{width:40,height:40}}),x.jsx(pi,{lines:2,style:{width:120}})]}),EmptyState:x.jsx(pr,{children:x.jsxs(lr,{gap:2,align:`center`,children:[x.jsx(yh,{d:xh,size:`lg`}),x.jsx(`strong`,{children:`No recipes yet`}),x.jsx(ue,{size:`sm`,children:`Add recipe`})]})}),Modal:x.jsx(Th,{children:x.jsxs(wh,{style:{width:130},children:[x.jsx(`strong`,{children:`Rename recipe`}),x.jsx(Ch,{width:`100%`,height:18})]})}),ConfirmDialog:x.jsx(Th,{children:x.jsxs(wh,{style:{width:130},children:[x.jsx(`strong`,{children:`Delete recipe?`}),x.jsx(ur,{justify:`end`,children:x.jsx(ue,{size:`sm`,color:`danger`,children:`Delete`})})]})}),Drawer:x.jsx(Th,{side:!0,children:x.jsxs(wh,{style:{width:80},children:[x.jsx(`strong`,{children:`Menu`}),x.jsx(Ch,{width:`100%`,height:12}),x.jsx(Ch,{width:`100%`,height:12})]})}),Popover:x.jsxs(lr,{gap:2,align:`center`,children:[x.jsx(ue,{size:`sm`,variant:`outline`,children:`Details`}),x.jsxs(wh,{children:[x.jsx(`strong`,{children:`Pancakes`}),x.jsx(`span`,{children:`Ready in 20 minutes.`})]})]}),Menu:x.jsxs(wh,{style:{width:140,gap:10},children:[x.jsx(`span`,{children:`Rename`}),x.jsx(`span`,{children:`Copy`}),x.jsx(`span`,{className:`docs-danger`,children:`Delete`})]}),Tooltip:x.jsxs(lr,{gap:2,align:`center`,children:[x.jsx(`div`,{className:`docs-tooltip`,children:`Zoom out`}),x.jsx(ir,{label:`Zoom out`,variant:`outline`,icon:x.jsx(yh,{d:`M5 12h14`})})]})},tg=e=>e.toLowerCase().replaceAll(` `,`-`);function ng(){return x.jsxs(x.Fragment,{children:[x.jsxs(`article`,{className:`docs-article docs-wide`,children:[x.jsxs(`header`,{className:`docs-title`,children:[x.jsx(B,{level:1,tabIndex:-1,children:`Components`}),x.jsx(H,{size:`lg`,color:`muted`,children:`Everything in Manora UI. Choose one to see its examples, code and props.`})]}),Cp.map(({category:e,pages:t})=>x.jsxs(`section`,{children:[x.jsx(B,{id:tg(e),children:e}),x.jsx(`ul`,{className:`docs-cards`,children:t.map(e=>{let t=`/components/${e.slug}`;return x.jsx(`li`,{children:x.jsxs(ie,{className:`docs-card`,children:[x.jsx(`div`,{className:`docs-thumb`,inert:!0,"aria-hidden":`true`,children:eg[e.name]??x.jsx(et,{children:`<${e.name} />`})}),x.jsx(B,{level:3,size:`sm`,children:x.jsx(ae,{href:_m(t),onClick:e=>ym(e,t),children:e.name})}),x.jsx(H,{size:`sm`,color:`muted`,children:e.description})]})},e.name)})})]},e))]}),x.jsx(xm,{sections:Cp.map(({category:e})=>({id:tg(e),name:e}))})]})}var rg={fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},ig={menu:x.jsx(rr,{viewBox:`0 0 24 24`,...rg,children:x.jsx(`path`,{d:`M4 7h16M4 12h16M4 17h16`})}),sun:x.jsxs(rr,{viewBox:`0 0 24 24`,...rg,children:[x.jsx(`circle`,{cx:`12`,cy:`12`,r:`4`}),x.jsx(`path`,{d:`M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4`})]}),moon:x.jsx(rr,{viewBox:`0 0 24 24`,...rg,children:x.jsx(`path`,{d:`M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z`})})};function ag(){let[e,t]=b.useState(()=>document.documentElement.dataset.theme??(window.matchMedia?.(`(prefers-color-scheme: dark)`).matches?`dark`:`light`));return{theme:e,toggle:()=>{let n=e===`dark`?`light`:`dark`;document.documentElement.dataset.theme=n,t(n);try{localStorage.setItem(`manora-docs-theme`,n)}catch{}}}}var og=[...Sp.map(e=>({value:`/components/${e.slug}`,label:e.name,group:e.category})),...ho.map(e=>({value:`/examples/${e.slug}`,label:e.name,group:`Example pages`}))];function sg(){let e=b.useRef(null);return b.useEffect(()=>{let t=t=>{t.key.toLowerCase()===`k`&&(t.metaKey||t.ctrlKey)&&!document.querySelector(`dialog[open]`)&&(t.preventDefault(),e.current?.focus())};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[]),x.jsx(gt,{ref:e,className:`docs-search`,size:`sm`,label:`Search the docs`,placeholder:`Search`,"aria-keyshortcuts":`Meta+K Control+K`,options:og,value:``,onChange:e=>e&&vm(e)})}var cg=({onNavigate:e})=>x.jsxs(`nav`,{className:`docs-sidebar`,"aria-label":`Pages`,children:[x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(bm,{to:`/`,onClick:e,children:`Getting started`})}),x.jsx(`li`,{children:x.jsx(bm,{to:`/components`,onClick:e,children:`All components`})})]}),x.jsxs(`section`,{children:[x.jsx(`h2`,{children:`Example pages`}),x.jsx(`ul`,{children:ho.map(t=>x.jsx(`li`,{children:x.jsx(bm,{to:`/examples/${t.slug}`,onClick:e,children:t.name})},t.slug))})]}),Cp.map(({category:t,pages:n})=>x.jsxs(`section`,{children:[x.jsx(`h2`,{children:t}),x.jsx(`ul`,{children:n.map(t=>x.jsx(`li`,{children:x.jsx(bm,{to:`/components/${t.slug}`,onClick:e,children:t.name})},t.name))})]},t))]}),lg=()=>x.jsx(`article`,{className:`docs-article`,children:x.jsxs(`header`,{className:`docs-title`,children:[x.jsx(B,{level:1,tabIndex:-1,children:`Page not found`}),x.jsxs(H,{children:[`There is no page at this address. `,x.jsx(bm,{to:`/components`,className:`manora-link`,children:`See all components`})]})]})});wa.createRoot(document.getElementById(`root`)).render(x.jsx(b.StrictMode,{children:x.jsx(function(){let e=gm(),{theme:t,toggle:n}=ag(),[r,i]=ch(),[a,o]=b.useState(!1),s=/^\/components\/([^/]+)$/.exec(e)?.[1],c=Sp.find(e=>e.slug===s),l=ho.find(t=>e===`/examples/${t.slug}`),[u,d]=e===`/`?[`Getting started`,x.jsx(_h,{color:r})]:e===`/components`?[`Components`,x.jsx(ng,{})]:c?[c.name,x.jsx(eh,{slug:c.slug},c.slug)]:l?[l.name,x.jsx(rh,{slug:l.slug},l.slug)]:[`Page not found`,x.jsx(lg,{})];return b.useEffect(()=>{document.title=`${u} | Manora UI`},[u]),x.jsxs(x.Fragment,{children:[r!==ah&&x.jsx(`style`,{children:lo(r)}),x.jsx(hi,{contentId:`docs-content`}),x.jsxs(`header`,{className:`docs-header`,children:[x.jsx(ir,{className:`docs-menu-button`,label:`Open the menu`,variant:`ghost`,color:`neutral`,size:`sm`,icon:ig.menu,onClick:()=>o(!0)}),x.jsxs(bm,{to:`/`,className:`docs-logo`,children:[x.jsx(vh,{}),`Manora UI`]}),x.jsx(sg,{}),x.jsx(dh,{color:r,onChange:i}),x.jsx(ir,{label:t===`dark`?`Use the light theme`:`Use the dark theme`,variant:`ghost`,color:`neutral`,size:`sm`,icon:t===`dark`?ig.sun:ig.moon,onClick:n})]}),x.jsx(er,{open:a,onClose:()=>o(!1),placement:`start`,title:`Manora UI`,children:x.jsx(cg,{onNavigate:()=>o(!1)})}),x.jsxs(`div`,{className:`docs-layout`,children:[x.jsx(`aside`,{className:`docs-aside`,children:x.jsx(cg,{})}),x.jsx(`main`,{id:`docs-content`,className:`docs-main`,children:d})]})]})},{})}));export{yt as $,yr as A,F as At,cr as B,y as Bt,ai as C,se as Ct,ei as D,ae as Dt,ti as E,ie as Et,mr as F,E as Ft,rr as G,l as Gt,dr as H,d as Ht,sr as I,w as It,er as J,B as K,hr as L,S as Lt,vr as M,j as Mt,gr as N,M as Nt,Er as O,ne as Ot,pr as P,D as Pt,xt as Q,V as R,k as Rt,oi as S,ue as St,ii as T,re as Tt,fr as U,o as Ut,lr as V,h as Vt,ir as W,s as Wt,wn as X,En as Y,Sn as Z,hi as _,fe as _t,ia as a,st as at,di as b,pe as bt,ra as c,at as ct,Si as d,Ee as dt,vt as et,xi as f,xe as ft,gi as g,me as gt,_i as h,he as ht,H as i,rt as it,_r as j,N as jt,wr as k,te as kt,ea as l,et as lt,vi as m,_e as mt,oa as n,ft as nt,na as o,ct as ot,bi as p,ve as pt,tr as q,aa as r,mt as rt,ta as s,it as st,Ca as t,gt as tt,Ci as u,Te as ut,pi as v,I as vt,ri as w,ce as wt,fi as x,de as xt,ui as y,L as yt,ur as z,O as zt};