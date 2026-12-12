var e=Object.defineProperty,t=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r};(function(){if(typeof window>`u`)return;let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n,r,i,a,o,s,c,l,u,d,f,p,m={},h=[],g=/^m(i|n|o|s|text|space)$/,_=Array.isArray,v=h.slice,y=Object.assign;function b(e){e&&e.parentNode&&e.remove()}function x(e,t,n){var r,i,a,o={},s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?v.call(arguments,2):n),C(e,o,r,i,null)}function S(e,t,n){var r,i,a,o=y({},e.props),s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e.type!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?v.call(arguments,2):n),C(e.type,o,r===void 0?e.key:r,i===void 0?e.ref:i,null)}function C(e,t,i,a,o){var s={type:e,props:t,key:i,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o||++r,__i:-1,__u:0};return!o&&n.vnode&&n.vnode(s),s}function w(e){return e.children}function T(e,t){this.props=e,this.context=t,this.__g=0}function E(e,t){if(t==null)return e.__?E(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!=`function`||e.props.__P?null:E(e)}function D(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),D(e)}function O(e){(8&e.__g||!(e.__g|=8)||!a.push(e)||s++)&&o==n.debounceRendering||((o=n.debounceRendering)||queueMicrotask)(k)}function k(){var e,t,r,i,o,l,u,d,f;try{for(t=1;a.length;)a.length>t&&a.sort(c),e=a.shift(),t=a.length,8&e.__g&&(i=void 0,o=void 0,l=(o=(r=e).__v).__e,u=[],d=[],(f=r.__P)&&((i=y({constructor:void 0},o)).__v=o.__v+1,n.vnode&&n.vnode(i),I(f,i,o,r.__n,f.namespaceURI,32&o.__u?[l]:null,u,l||E(o),32&o.__u,d),i.__v=o.__v,i.__.__k[i.__i]=i,R(u,i,d),o.__=o.__e=null,i.__e!=l&&D(i)))}finally{a.length=s=0}}function ee(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,g,_,v,y=r.__k||h,b=t.length;for(c=A(n,t,y,c,b),d=0;d<b;d++)(p=n.__k[d])!=null&&(f=~p.__i&&y[p.__i]||m,p.__i=d,v=I(e,p,f,i,a,o,s,c,l,u),g=p.__e,(f.ref!=p.ref||8&f.__u)&&(f.ref&&re(f.ref,null,p,f),p.ref&&u.push(p.ref,p.__c||g,p)),_||=g,4&p.__u?(c=j(p,c,e,!f.__v),f.__e&&(f.__e=null)):typeof p.type==`function`&&v!==void 0?c=v:g&&(c=g.nextSibling),p.__u&=-7);return n.__e=_,c}function A(e,t,n,r,i){var a,o,s,c,l,u,d,f,p,m,h=n.length,g=h,v=0,y=!1,b=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor==String?o=b[a]=C(null,o):_(o)?o=b[a]=C(w,{children:o}):o.constructor===void 0&&o.__b?o=b[a]=C(o.type,o.props,o.key,o.ref,o.__v):b[a]=o,c=a+v,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=M(o,n,c,g))&&(g--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=2,l==c-1?v--:l==c+1?v++:l!=c&&(l>c?v--:v++,y=!0)):(~l||(i>h?v--:i<h&&v++),typeof o.type!=`function`&&(o.__u|=4))):b[a]=null;if(y){for(u=[],d=[],a=0;a<i;a++)if((o=b[a])&&2&o.__u){for(f=0,p=u.length;f<p;)u[m=f+p>>1]<o.__i?f=m+1:p=m;u[f]=o.__i,d[a]=f+1}for(v=u.length;a--;)d[a]&&(d[a]==v?v--:b[a].__u|=4)}if(g)for(a=0;a<h;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=E(s)),ie(s,s));return r}function j(e,t,n,r){var i,a,o;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&(i[a].__=e,t=j(i[a],t,n,!1));return t}for(t&&!t.parentNode&&(t=E(e))&&!t.parentNode&&(t=null),o=t;o&&o.nodeType==8;)o=o.nextSibling;for(e.__e!=o&&(!r&&n.moveBefore&&e.__e.parentNode?n.moveBefore(e.__e,t):n.insertBefore(e.__e,t||null)),t=e.__e;(t&&=t.nextSibling)&&t.nodeType==8;);return t}function te(e,t){return t||=[],e!=null&&typeof e!=`boolean`&&(_(e)?e.some(function(e){te(e,t)}):t.push(e)),t}function M(e,t,n,r){var i,a,o,s=e.key,c=e.type,l=t[n],u=l&&!(2&l.__u);if(l===null&&s==null||u&&s==l.key&&c==l.type)return n;if(r>+!!u){for(i=n-1,a=n+1;i>=0||a<t.length;)if((l=t[o=i>=0?i--:a++])&&!(2&l.__u)&&s==l.key&&c==l.type)return o}return-1}function N(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function P(e,t,n,r,i){var a,o;n:if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||N(e.style,t,``);if(n)for(t in n)r&&n[t]==r[t]||N(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)(e.__e||={})[t]=n,n&&r||(o=f[t]||(f[t]=F(t)),(e.__a||={})[t]=d,a=t!=(t=t.replace(u,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;break n}catch{}typeof n==`function`||(n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n))}}function F(e){return function(t){if(this.__e){var r=this.__e[e];if(t[l]==null)t[l]=d++;else if(t[l]<this.__a[e])return;return r(n.event?n.event(t):t)}}}function I(e,t,r,i,a,o,s,c,l,u){var d,f,p,m,g,v,x,S,C,D,O,k,A,j,te,M,N,P,F,I,R=t.type;if(t.constructor!==void 0)return null;if(128&r.__u&&(l=32&r.__u,d=r.__c.__z)){if(t.__u|=l,f=o=[],d.nodeType==8)for(p=1,m=d.nextSibling;m;m=m.nextSibling){if(m.nodeType==8){if(m.data.startsWith(`$s`))p++;else if(m.data.startsWith(`/$s`)&&!--p)break}o.push(m)}else o.push(d);c=o[0]}(d=n.__b)&&d(t);n:if(typeof R==`function`){g=s.length;try{if(D=t.props,O=(d=R.prototype)&&d.render,k=(d=R.contextType)&&i[d.__c],A=d?k?k.props.value:d.__:i,r.__c?2&(v=t.__c=r.__c).__g&&(v.__g|=1):(O?t.__c=v=new R(D,A):(t.__c=v=new T(D,A),v.constructor=R,v.render=ae),k&&k.sub(v),v.state||(v.state={}),v.__n=i,v.__g|=8,v.__h=[],v.__k=[]),O&&(v.__s||(v.__s=v.state),R.getDerivedStateFromProps&&(v.__s==v.state&&(v.__s=y({},v.__s)),y(v.__s,R.getDerivedStateFromProps(D,v.__s)))),x=v.props,S=v.state,v.__v=t,r.__c){if(O&&!R.getDerivedStateFromProps&&D!==x&&v.componentWillReceiveProps&&v.componentWillReceiveProps(D,A),t.__v==r.__v&&!(8&v.__g)||!(4&v.__g)&&v.shouldComponentUpdate&&!1===v.shouldComponentUpdate(D,v.__s,A)){t.__v!=r.__v&&(v.props=D,v.state=v.__s,v.__g&=-9),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(e){e&&(e.__=t)}),h.push.apply(v.__h,v.__k),v.__k=[],v.__h.length&&s.push(v),c=E(r);break n}v.componentWillUpdate&&v.componentWillUpdate(D,v.__s,A),O&&v.componentDidUpdate&&v.__h.push(function(){v.componentDidUpdate(x,S,C)})}else O&&!R.getDerivedStateFromProps&&v.componentWillMount&&v.componentWillMount(),O&&v.componentDidMount&&v.__h.push(v.componentDidMount);if(v.context=A,v.props=D,v.__P=e,v.__g&=-5,j=n.__r,te=0,O)v.state=v.__s,v.__g&=-9,j&&j(t),d=v.render(v.props,v.state,v.context),h.push.apply(v.__h,v.__k),v.__k=[];else do v.__g&=-9,j&&j(t),d=v.render(v.props,v.state,v.context),v.state=v.__s;while(8&v.__g&&++te<25);v.state=v.__s,v.getChildContext&&(i=y({},i,v.getChildContext())),O&&r.__c&&v.getSnapshotBeforeUpdate&&(C=v.getSnapshotBeforeUpdate(x,S)),M=d&&d.type===w&&d.key==null?d.props.children:d,D.__P&&(d=c,a=(e=D.__P).namespaceURI,l=o=null,r.props&&r.props.__P!=e&&(r.__k.some(function(e){e&&ie(e,e)}),r.__k=null),c=r.__k?E(r,0):null),c=ee(e,_(M)?M:[M],t,r,i,a,o,s,c,l,u),D.__P&&(t.__e=null,c=d),t.__u&=-161,128&r.__u&&(v.__z=null),f&&f.some(b),v.__h.length&&s.push(v),1&v.__g&&(v.__g&=-4)}catch(e){if(s.length=g,t.__v=null,l||o){if(e.then){if(N=0,t.__u|=l?160:128,o){for(~(F=o.indexOf(c||void 0))||(F=o.length);(I=o[F-1])&&I.nodeType==8;)F--;for(;F<o.length;F++)if(I=o[F]){if(o[F]=null,I.nodeType==8){if(I.data.startsWith(`$s`))N++||(P=I);else if(N&&I.data.startsWith(`/$s`)&&!--N){c=I;break}}else if(!N)break}}if(!P){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;P=c}t.__c.__z||(t.__c.__z=P),t.__e=c}else o&&o.some(b)}else t.__e=r.__e;t.__k||=r.__k||[],e.then||L(t),n.__e(e,t,r)}}else c=t.__e=ne(r.__e,t,r,i,a,o,s,l,u,e);return(d=n.diffed)&&d(t),128&t.__u?void 0:c}function L(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(L))}function R(e,t,r){for(var i=0;i<r.length;)re(r[i++],r[i++],r[i++]);n.__c&&n.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){n.__e(e,t.__v)}})}function ne(e,t,r,i,a,o,s,c,l,u){var d,f,p,h,y,x,S,C,w,T=r.props||m,D=t.props,O=t.type;if(O==`svg`?a=`http://www.w3.org/2000/svg`:O==`math`?a=`http://www.w3.org/1998/Math/MathML`:a||=`http://www.w3.org/1999/xhtml`,o){for(d=0;d<o.length;d++)if((y=o[d])&&(O?y.localName==O:y.nodeType==3)){e=y,o[d]=null;break}}if(!e){if(C=u.ownerDocument||document,!O)return C.createTextNode(D);e=C.createElementNS(a,O,D.is&&D),c&&=(n.__m&&n.__m(t,o),!1),o=null}if(O){if(u=O==`template`?e.content:e,o=O==`textarea`&&D.defaultValue!=null?null:o&&v.call(u.childNodes),!c&&o)for(T={},d=0;d<e.attributes.length;d++)T[(y=e.attributes[d]).name]=y.value;for(d in T)y=T[d],d==`dangerouslySetInnerHTML`?p=y:d==`children`||d in D||d==`value`&&`defaultValue`in D||d==`checked`&&`defaultChecked`in D||P(e,d,null,y,a);for(d in w=1&r.__u,D)y=D[d],d==`children`?h=y:d==`dangerouslySetInnerHTML`?f=y:d==`value`?x=y:d==`checked`?S=y:c&&typeof y!=`function`||!(T[d]!==y||w&&y!=null)||P(e,d,y,T[d],a);f?(c||p&&(f.__html==p.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[]):(p&&(e.textContent=``),(O==`foreignObject`||a==`http://www.w3.org/1998/Math/MathML`&&g.test(O))&&(a=`http://www.w3.org/1999/xhtml`),ee(u,_(h)?h:[h],t,r,i,a,o,s,o?o[0]:r.__k&&E(r,0),c,l),o&&o.some(b)),c&&O!=`textarea`||(d=`value`,O==`progress`&&x==null?e.removeAttribute(d):x==null||x===e[d]&&(O!=`progress`||x)||P(e,d,x,T[d],a),d=`checked`,S!=null&&S!=e[d]&&P(e,d,S,T[d],a))}else T===D||c&&e.data==D||(e.data=D);return e}function re(e,t,r,i){try{typeof e==`function`?t?t.__x=e(t)||1:(i&&=i.__c||i.__e)&&(t=i.__x)&&(i.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){n.__e(e,r)}}function ie(e,t,r){var i,a;if(n.unmount&&n.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||re(i,null,t,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(e){n.__e(e,t)}i.__P=i.__n=null}if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&ie(i[a],t,typeof e.type!=`function`||r&&!e.props.__P);(i=e.__e)&&(r||b(i),i.__e&&(i.__e=null)),e.__e=e.__c=e.__=null}function ae(e,t,n){return this.constructor(e,n)}function oe(e,t){var r,i,a,o;n.__&&n.__(e,t),t.nodeType==9&&(t=t.documentElement),i=(r=e&&32&e.__u)?null:t.__k,t.__k=C(w,{children:[e]}),a=[],o=[],I(t,t.__k,i||m,m,t.namespaceURI,i?null:t.firstChild?v.call(t.childNodes):null,a,i?i.__e:t.firstChild,r,o),R(a,t.__k,o),t.__k.props.children=null}function se(e,t){e&&typeof e==`object`&&(e.__u|=32),oe(e,t)}function ce(e){function t(e){var n,r;return this.getChildContext||(n=new Set,(r={})[t.__c]=this,this.getChildContext=function(){return r},this.shouldComponentUpdate=function(e){this.props.value!=e.value&&n.forEach(function(e){e.__g|=4,O(e)})},this.sub=function(e){n.add(e);var t=e.componentWillUnmount;e.componentWillUnmount=function(){n.delete(e),t&&t.call(e)}}),e.children}return t.__c=`__cC`+p++,t.__=e,t.Provider=(t.Consumer=function(e,t){return e.children(t)}).contextType=t,t}n={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&!(1&i.__g)){i.__g|=4;try{if((a=i.constructor)&&a.getDerivedStateFromError&&(i.setState(a.getDerivedStateFromError(e)),o=8&i.__g),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),o=8&i.__g),o)return void(i.__g|=2)}catch(t){e=t,o=0}}throw s=0,e}},r=0,i=function(e){return e!=null&&e.constructor===void 0},T.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=y({},this.state)),typeof e==`function`&&(e=e(y({},n),this.props)),e&&(y(n,e),this.__v&&(t&&this.__k.push(t),O(this)))},T.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),O(this))},T.prototype.render=w,a=[],s=0,c=function(e,t){return e.__v.__b-t.__v.__b},l=Symbol(),u=/(PointerCapture)$|Capture$/i,d=0,f={},p=0;var z,B,le,ue,de=Object.is,fe=0,pe=[],me=[],V=n,he=V.__b,ge=V.__r,_e=V.diffed,ve=V.__c,ye=V.unmount,be=V.__;function xe(e,t){V.__h&&V.__h(B,e,fe||t),fe=0;var n=B.__H||(B.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function Se(e,t,n){var r=xe(z++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Pe(void 0,t),function(e){var t=r.__N?r.__N[0]:r.__[0],n=r.t(t,e);de(t,n)||(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=B,!B.__f)){B.__f=!0;var i=B.shouldComponentUpdate;B.shouldComponentUpdate=function(e,t,n){var r=this.__H;if(!r)return!0;var a=!1,o=this.props!=e;if(r.__.some(function(e){e.__N&&(a=!0,de(e.__[0],e.__N[0])||(o=!0))}),i){var s=i.call(this,e,t,n);return a?s||o:s}return!a||o}}return r.__}function Ce(e,t){var n=xe(z++,3);!V.__s&&Ne(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,B.__H.__h.push(n))}function we(e,t){var n=xe(z++,4);!V.__s&&Ne(n.__H,t)&&(n.__P=!1,n.__=e,n.u=t,B.__h.push(n))}function H(e){return fe=5,Te(function(){return{current:e}},[])}function Te(e,t){var n=xe(z++,7);return Ne(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Ee(e){var t=B.context[e.__c],n=xe(z++,9);return n.c=e,t?(n.__??(n.__=!0,t.sub(B)),t.props.value):e.__}function De(){var e;do{for(;e=me.shift();)try{je(e)}catch(t){V.__e(t,{__:(e=e.__P)&&e.__v})}for(;e=pe.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(je),t.__h.some(Me),t.__h=[]}catch(n){t.__h=[],V.__e(n,e.__v)}}}while(me.length)}V.__b=function(e){B=null,he&&he(e)},V.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),be&&be(e,t)},V.__r=function(e){ge&&ge(e),z=0;var t=(B=e.__c).__H;t&&(le==B?B.__h=[]:(t.__h.some(je),t.__h.some(Me),z=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),le=B},V.diffed=function(e){_e&&_e(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Ae(pe.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),le=B=null},V.__c=function(e,t){t.some(function(e){try{e.__h.some(je),e.__h=e.__h.filter(function(e){return!e.__||Me(e)})}catch(n){t.some(function(e){e.__h&&=[]}),t=[],V.__e(n,e.__v)}}),ve&&ve(e,t)},V.unmount=function(e){ye&&ye(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,Ae(me.push(r))}else je(r)}catch(e){t=e}}),r.__H=void 0,t&&V.__e(t,r.__v))};var Oe=typeof requestAnimationFrame==`function`;function ke(e){var t,n=function(){clearTimeout(r),Oe&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Oe&&(t=requestAnimationFrame(n))}function Ae(e){e!=1&&ue==V.requestAnimationFrame||((ue=V.requestAnimationFrame)||ke)(De)}function je(e){var t=B,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),B=t}function Me(e){var t=B;e.__c=e.__(),B=t}function Ne(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!de(t,e[n])})}function Pe(e,t){return typeof t==`function`?t(e):t}var U,Fe;function Ie(e){return!Fe||(typeof Fe==`string`?e.startsWith(Fe):Fe.test(e))}function Le(e,t){let n=``;if(U=void 0,t&&t.type===`click`){if(t.ctrlKey||t.metaKey||t.altKey||t.shiftKey||t.button!==0)return e;let r=t.composedPath().find(e=>e.nodeName==`A`&&e.href),i=r&&r.getAttribute(`href`);if(!r||r.origin!=location.origin||/^#/.test(i)||!/^(_?self)?$/i.test(r.target)||!Ie(i)||r.download)return e;U=!0,t.preventDefault(),n=r.href.replace(location.origin,``)}else t&&t.url?(U=!t.replace,n=t.url):n=location.pathname+location.search;return U===!0?history.pushState(null,``,n):U===!1&&history.replaceState(null,``,n),n}var Re=(e,t,n={})=>{e=e.split(`/`).filter(Boolean),t=(t||``).split(`/`).filter(Boolean),n.params||={};for(let r=0,i,a;r<Math.max(e.length,t.length);r++){let[,o,s,c]=(t[r]||``).match(/^(:?)(.*?)([+*?]?)$/);if(i=e[r],o||s!=i){if(!o&&i&&c==`*`){n.rest=`/`+e.slice(r).join(`/`);break}if(!o||!i&&c!=`?`&&c!=`*`)return;if(a=c==`+`||c==`*`,a?i=e.slice(r).map(decodeURIComponent).join(`/`)||void 0:i&&=decodeURIComponent(i),n.params[s]=i,s in n||(n[s]=i),a)break}}return n};function ze(e){let[t,n]=Se(Le,e.url||location.pathname+location.search);e.scope&&(Fe=e.scope);let r=U===!0,i=Te(()=>{let e=new URL(t,location.origin),i=e.pathname.replace(/\/+$/g,``)||`/`;return{url:t,path:i,query:Object.fromEntries(e.searchParams),route:(e,t)=>n({url:e,replace:t}),back:()=>{history.back()},forward:()=>{history.forward()},wasPush:r}},[t]);return we(()=>(addEventListener(`click`,n),addEventListener(`popstate`,n),()=>{removeEventListener(`click`,n),removeEventListener(`popstate`,n)}),[]),x(ze.ctx.Provider,{value:i},e.children)}var Be=Promise.resolve();function Ve(e){let[t,n]=Se(e=>e+1,0),{url:r,query:i,wasPush:a,path:o}=Ke();if(!r)throw Error(`preact-iso's <Router> must be used within a <LocationProvider>, see: https://github.com/preactjs/preact-iso#locationprovider`);let{rest:s=o,params:c={}}=Ee(Ge),l=H(!1),u=H(o),d=H(1),f=H(),p=H(),m=H(),h=H(!1),g=H();g.current=!1;let _,v,y;te(e.children).some(e=>{if(Re(s,e.props.path,y={...e.props,path:s,query:i,params:Object.assign({},c),rest:``}))return _=S(e,y);e.props.default&&(v=S(e,y))});let b=_||v,C=f.current&&f.current.__u&He&&f.current.__u&Ue,w=f.current&&f.current.__h,T=Te(()=>{p.current=f.current,f.current=x(Ge.Provider,{value:y},b);let e=p.current&&p.current.props.children;return!e||!b||b.type!==e.type||b.props.component!==e.props.component?(d.current++,!0):!1},[r,JSON.stringify(y)]);C?(f.current.__u|=He,f.current.__u|=Ue):w&&(f.current.__h=!0);let E=p.current;return p.current=null,this.__c=(t,i)=>{g.current=!0,p.current=E,e.onLoadStart&&e.onLoadStart(r),l.current=!0;let a=d.current;t.then(()=>{a===d.current&&(p.current=null,f.current&&(i.__h&&(f.current.__h=i.__h),i.__u&Ue&&(f.current.__u|=Ue),i.__u&He&&(f.current.__u|=He)),Be.then(n))})},we(()=>{let t=this.__v&&this.__v.__e;if(g.current){!h.current&&!m.current&&(m.current=t);return}!h.current&&m.current&&(m.current!==t&&m.current.remove(),m.current=null),h.current=!0,u.current!==o&&(a&&scrollTo(0,0),e.onRouteChange&&e.onRouteChange(r),u.current=o),e.onLoadEnd&&l.current&&e.onLoadEnd(r),l.current=!1},[o,a,t]),T?[x(We,{r:f,key:d.current}),x(We,{r:p,key:d.current-1})]:x(We,{r:f,key:d.current})}var He=32,Ue=128,We=({r:e})=>e.current;Ve.Provider=ze,ze.ctx=ce({});var Ge=ce({}),W=e=>x(e.component,e),Ke=()=>Ee(ze.ctx),qe=()=>Ee(Ge),Je;function Ye(e,t){if(typeof window>`u`)return;let n=document.querySelector(`script[type=isodata]`);t=t||n&&n.parentNode||document.body,!Je&&n?se(e,t):oe(e,t),Je=!0}var Xe=`modulepreload`,Ze=function(e){return`/`+e},Qe={},$e=function(e){return e.pathname.endsWith(`.css`)},et=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},tt=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0&&typeof window<`u`){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ze(t,n);let r=s(t),i=$e(r);return et(Qe,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Xe,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function nt(e,t){return tt(()=>Promise.resolve().then(()=>Rt).then(n=>n.default(e,t)),void 0)}var rt=`__s`,G=`__c`,it=`__k`,at=`__d`,K=`__s`,ot=/[\s\n\\/='"\0<>]/,st=/^(xlink|xmlns|xml)([A-Z])/,ct=/^(?:accessK|auto[A-Z]|cell|ch|col|cont|cross|dateT|encT|form[A-Z]|frame|hrefL|inputM|maxL|minL|noV|playsI|popoverT|readO|rowS|src[A-Z]|tabI|useM|item[A-Z])/,lt=/^ac|^ali|arabic|basel|cap|clipPath$|clipRule$|color|dominant|enable|fill|flood|font|glyph[^R]|horiz|image|letter|lighting|marker[^WUH]|overline|panose|pointe|paint|rendering|shape|stop|strikethrough|stroke|text[^L]|transform|underline|unicode|units|^v[^i]|^w|^xH/,ut=new Set([`draggable`,`spellcheck`]);function dt(e){e.__g===void 0?e[at]=!0:e.__g|=8}function ft(e){e.__g===void 0?e[at]=!1:e.__g&=-9}function pt(e){return e.__g===void 0?!0===e[at]:!!(8&e.__g)}var mt=/["&<]/;function ht(e){if(e.length===0||!1===mt.test(e))return e;for(var t=0,n=0,r=``,i=``;n<e.length;n++){switch(e.charCodeAt(n)){case 34:i=`&quot;`;break;case 38:i=`&amp;`;break;case 60:i=`&lt;`;break;default:continue}n!==t&&(r+=e.slice(t,n)),r+=i,t=n+1}return n!==t&&(r+=e.slice(t,n)),r}var gt={},_t=new Set(`animation-iteration-count.border-image-outset.border-image-slice.border-image-width.box-flex.box-flex-group.box-ordinal-group.column-count.fill-opacity.flex.flex-grow.flex-negative.flex-order.flex-positive.flex-shrink.flood-opacity.font-weight.grid-column.grid-row.line-clamp.line-height.opacity.order.orphans.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-miterlimit.stroke-opacity.stroke-width.tab-size.widows.z-index.zoom`.split(`.`)),vt=/[A-Z]/g;function yt(e){var t=``;for(var n in e){var r=e[n];if(r!=null&&r!==``){var i=n[0]==`-`?n:gt[n]||(gt[n]=n.replace(vt,`-$&`).toLowerCase()),a=`;`;typeof r!=`number`||i.startsWith(`--`)||_t.has(i)||(a=`px;`),t=t+i+`:`+r+a}}return t||void 0}function bt(){this.__d=!0}function xt(e,t){return{__v:e,context:t,props:e.props,setState:bt,forceUpdate:bt,__d:!0,__h:[]}}function q(e,t,n){if(!e.s){if(n instanceof St){if(!n.s)return void(n.o=q.bind(null,e,t));1&t&&(t=n.s),n=n.v}if(n&&n.then)return void n.then(q.bind(null,e,t),q.bind(null,e,2));e.s=t,e.v=n;let r=e.o;r&&r(e)}}var St=function(){function e(){}return e.prototype.then=function(t,n){var r=new e,i=this.s;if(i){var a=1&i?t:n;if(a){try{q(r,1,a(this.v))}catch(e){q(r,2,e)}return r}return this}return this.o=function(e){try{var i=e.v;1&e.s?q(r,1,t?t(i):i):n?q(r,1,n(i)):q(r,2,i)}catch(e){q(r,2,e)}},r},e}();function Ct(e){return e instanceof St&&1&e.s}function wt(e,t,n){for(var r;;){var i=e();if(Ct(i)&&(i=i.v),!i)return a;if(i.then){r=0;break}var a=n();if(a&&a.then){if(!Ct(a)){r=1;break}a=a.s}if(t){var o=t();if(o&&o.then&&!Ct(o)){r=2;break}}}var s=new St,c=q.bind(null,s,2);return(r===0?i.then(u):r===1?a.then(l):o.then(d)).then(void 0,c),s;function l(r){a=r;do{if(t&&(o=t())&&o.then&&!Ct(o))return void o.then(d).then(void 0,c);if(!(i=e())||Ct(i)&&!i.v)return void q(s,1,a);if(i.then)return void i.then(u).then(void 0,c);Ct(a=n())&&(a=a.v)}while(!a||!a.then);a.then(l).then(void 0,c)}function u(e){e?(a=n())&&a.then?a.then(l).then(void 0,c):l(a):q(s,1,a)}function d(){(i=e())?i.then?i.then(u).then(void 0,c):u(i):q(s,1,a)}}function Tt(e,t){try{var n=e()}catch(e){return t(!0,e)}return n&&n.then?n.then(t.bind(null,!1),t.bind(null,!0)):t(!1,n)}var Et=function(e,t){try{var n=Nt();return Promise.resolve(Tt(function(){return Promise.resolve(Pt(function(){var r,i=x(w,null);return i[it]=[e],n.rootHook&&n.rootHook(e,((r={})[it]=i,r.nodeType=1,r)),X(e,t||Dt,!1,void 0,i,!0,void 0,n)})).then(function(e){var t,n=function(){if(J(e)){var n=function(){var e=i.join(Y);return t=1,e},r=0,i=e,a=wt(function(){return!!i.some(function(e){return e&&typeof e.then==`function`})&&r++<25},void 0,function(){return Promise.resolve(Promise.all(i)).then(function(e){i=e.flat()})});return a&&a.then?a.then(n):n()}}();return n&&n.then?n.then(function(n){return t?n:e}):t?n:e})},function(t,r){if(n.commitHook&&Pt(function(){return n.commitHook(e,Ot)}),Ot.length=0,t)throw r;return r}))}catch(e){return Promise.reject(e)}},Dt={},Ot=[],J=Array.isArray,kt=Object.assign,Y=``,At=`<!--$s-->`,jt=`<!--/$s-->`;function Mt(e){return typeof e==`string`?At+e+jt:J(e)?(e.unshift(At),e.push(jt),e):e&&typeof e.then==`function`?e.then(Mt):At+e+jt}function Nt(){return{beforeDiff:n.__b,afterDiff:n.diffed,renderHook:n.__r,unmountHook:n.unmount,rootHook:n.__,commitHook:n.__c,catchError:n.__e,errorBoundaries:n.errorBoundaries}}function Pt(e){var t=n[rt];n[rt]=!0;try{return e()}finally{n[rt]=t}}function Ft(e,t,n){var r,i=e.type,a=!0;return e[G]?(a=!1,(r=e[G]).state=r[K]):r=new i(e.props,t),e[G]=r,r.__v=e,r.props=e.props,r.context=t,dt(r),r.state??(r.state=Dt),r[K]??(r[K]=r.state),i.getDerivedStateFromProps?r.state=kt({},r.state,i.getDerivedStateFromProps(r.props,r.state)):a&&r.componentWillMount?(r.componentWillMount(),r.state=r[K]===r.state?r.state:r[K]):!a&&r.componentWillUpdate&&r.componentWillUpdate(),n.renderHook&&n.renderHook(e),r.render(r.props,r.state,t)}function X(e,t,n,r,a,o,s,c){if(e==null||!0===e||!1===e||e===Y)return Y;var l=typeof e;if(l!=`object`)return l==`function`?Y:l==`string`?ht(e):e+Y;if(J(e)){var u,d=Y;a[it]=e;for(var f=e.length,p=0;p<f;p++){var m=e[p];if(m!=null&&typeof m!=`boolean`){var h,g=X(m,t,n,r,a,o,s,c);typeof g==`string`?d+=g:(u||=Array(f),d&&u.push(d),d=Y,J(g)?(h=u).push.apply(h,g):u.push(g))}}return u?(d&&u.push(d),u):d}if(!i(e))return Y;e.__=a,c.beforeDiff&&c.beforeDiff(e);var _=e.type,v=e.props;if(typeof _==`function`){var y,b,x,S=t;if(_===w){if(`tpl`in v){for(var C,T=Y,E=0;E<v.tpl.length;E++)if(T+=v.tpl[E],v.exprs&&E<v.exprs.length){var D=v.exprs[E];if(D==null)continue;if(typeof D==`object`&&(i(D)||J(D))){var O,k=X(D,t,n,r,e,o,s,c);typeof k==`string`?T+=k:(C||=[],T&&C.push(T),T=Y,J(k)?(O=C).push.apply(O,k):C.push(k))}else T+=D}return C?(T&&C.push(T),C):T}if(`UNSTABLE_comment`in v)return`<!--`+ht(v.UNSTABLE_comment)+`-->`;b=v.children}else{if((y=_.contextType)!=null){var ee=t[y.__c];S=ee?ee.props.value:y.__}var A=_.prototype&&typeof _.prototype.render==`function`;if(A)b=Ft(e,S,c),x=e[G];else{e[G]=x=xt(e,S);for(var j=0;pt(x)&&j++<25;){ft(x),c.renderHook&&c.renderHook(e);try{b=_.call(x,v,S)}catch(t){throw o&&t&&typeof t.then==`function`&&(e._suspended=!0),t}}dt(x)}if(x.getChildContext!=null&&(t=kt({},t,x.getChildContext())),A&&c.errorBoundaries&&(_.getDerivedStateFromError||x.componentDidCatch)){b=b!=null&&b.type===w&&b.key==null&&b.props.tpl==null?b.props.children:b;try{return X(b,t,n,r,e,o,!1,c)}catch(i){return _.getDerivedStateFromError&&(x[K]=_.getDerivedStateFromError(i)),x.componentDidCatch&&x.componentDidCatch(i,Dt),pt(x)?(b=Ft(e,t,c),(x=e[G]).getChildContext!=null&&(t=kt({},t,x.getChildContext())),X(b=b!=null&&b.type===w&&b.key==null&&b.props.tpl==null?b.props.children:b,t,n,r,e,o,s,c)):Y}finally{c.afterDiff&&c.afterDiff(e),c.unmountHook&&c.unmountHook(e)}}}b=b!=null&&b.type===w&&b.key==null&&b.props.tpl==null?b.props.children:b;try{var te=X(b,t,n,r,e,o,s,c);return c.afterDiff&&c.afterDiff(e),c.unmountHook&&c.unmountHook(e),e._suspended?Mt(te):te}catch(i){if(!o&&s&&s.onError){var M=function i(a){return s.onError(a,e,function(e,a){try{return Pt(function(){return X(e,t,n,r,a,o,s,c)})}catch(e){return i(e)}})}(i);return M===void 0?(c.catchError&&c.catchError(i,e),Y):M}if(!o||!i||typeof i.then!=`function`)throw i;return i.then(function i(){try{var a=Pt(function(){return X(b,t,n,r,e,o,s,c)});return e._suspended?Mt(a):a}catch(e){if(!e||typeof e.then!=`function`)throw e;return e.then(i)}})}}var N,P=`<`+_,F=Y;for(var I in v){var L=v[I];if(typeof(L=Lt(L)?L.value:L)!=`function`||I===`class`||I===`className`){switch(I){case`children`:N=L;continue;case`key`:case`ref`:case`__self`:case`__source`:continue;case`htmlFor`:if(`for`in v)continue;I=`for`;break;case`className`:if(`class`in v)continue;I=`class`;break;case`defaultChecked`:I=`checked`;break;case`defaultSelected`:I=`selected`;break;case`defaultValue`:case`value`:switch(I=`value`,_){case`textarea`:N=L;continue;case`select`:r=L;continue;case`option`:r!=L||`selected`in v||(P+=` selected`)}break;case`dangerouslySetInnerHTML`:F=L&&L.__html;continue;case`style`:typeof L==`object`&&(L=yt(L));break;case`acceptCharset`:I=`accept-charset`;break;case`httpEquiv`:I=`http-equiv`;break;default:if(ot.test(I))continue;st.test(I)?I=I.replace(st,`$1:$2`).toLowerCase():I[4]!==`-`&&!ut.has(I)||L==null?n?lt.test(I)&&(I=I===`panose1`?`panose-1`:I.replace(/([A-Z])/g,`-$1`).toLowerCase()):ct.test(I)&&(I=I.toLowerCase()):L+=Y}L!=null&&!1!==L&&(P=!0===L||L===Y?P+` `+I:P+` `+I+`="`+ht(L+Y)+`"`)}}if(ot.test(_))throw Error(_+` is not a valid HTML tag name in `+P+`>`);if(F||(typeof N==`string`?F=ht(N):N!=null&&!1!==N&&!0!==N&&(F=X(N,t,_===`svg`||_!==`foreignObject`&&n,r,e,o,s,c))),c.afterDiff&&c.afterDiff(e),c.unmountHook&&c.unmountHook(e),!F&&It.has(_))return P+`/>`;var R=`</`+_+`>`,ne=P+`>`;return J(F)?[ne].concat(F,[R]):typeof F==`string`?ne+F+R:[ne,F,R]}var It=new Set([`area`,`base`,`br`,`col`,`command`,`embed`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`]);function Lt(e){return typeof e==`object`&&!!e&&typeof e.peek==`function`&&`value`in e}var Rt=t({default:()=>Vt,locationStub:()=>Ht}),zt,Bt=n.vnode;n.vnode=e=>{Bt&&Bt(e),zt&&zt(e)};async function Vt(e,t){t||={};let n=t.props;typeof e==`function`?e=x(e,n):n&&(e=S(e,n));let r=new Set;zt=({type:e,props:t})=>{e===`a`&&t&&t.href&&(!t.target||t.target===`_self`)&&r.add(t.href)};try{let t=await Et(e);return t+=`<script type="isodata"><\/script>`,{html:t,links:r}}finally{zt=null}}function Ht(e){globalThis.location={};let t=new URL(e,`http://localhost`);for(let e in t)try{globalThis.location[e]=/to[A-Z]/.test(e)?t[e].bind(t):String(t[e])}catch{}}var Ut=0;Array.isArray;function Z(e,t,r,i,a,o){t||={};var s,c,l=t;if(`ref`in l&&typeof e!=`function`)for(c in l={},t)c==`ref`?s=t[c]:l[c]=t[c];var u={type:e,props:l,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Ut,__i:-1,__u:0};return(a||o)&&(u.__source=a,u.__self=o),n.vnode&&n.vnode(u),u}function Wt(){let{path:e}=Ke();return Z(`header`,{class:`sticky top-0 z-20 border-b border-line bg-canvas/95 backdrop-blur-md`,children:Z(`nav`,{"aria-label":`Main navigation`,class:`page-shell flex flex-wrap items-center justify-center gap-1 py-3 sm:justify-end sm:gap-2`,children:[Z(`a`,{class:`nav-link`,"aria-current":e===`/`?`page`:void 0,href:`/`,rel:`ugc`,children:`Home`}),Z(`a`,{class:`nav-link`,"aria-current":e===`/portfolio`?`page`:void 0,href:`/portfolio`,rel:`ugc`,children:`Portfolio`}),Z(`a`,{class:`nav-link`,"aria-current":e===`/about`?`page`:void 0,href:`/about`,rel:`ugc`,children:`About`}),Z(`a`,{class:`nav-link`,"aria-current":e===`/contact`?`page`:void 0,href:`/contact`,rel:`ugc`,children:`Contact`}),Z(`a`,{class:`nav-link`,"aria-current":e===`/blog`||e.startsWith(`/blob/`)?`page`:void 0,href:`/blog`,children:`Blog`})]})})}function Gt(){return Z(`div`,{class:`flex flex-1 flex-col`,children:Z(`div`,{class:`flex flex-1 flex-col`,children:Z(`section`,{class:`page-shell page-section flex flex-1 items-center`,children:Z(`div`,{class:`grid w-full items-center gap-10 sm:gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16`,children:[Z(`div`,{class:`order-1 flex justify-center lg:order-2 lg:justify-end`,children:Z(`img`,{src:`/logan.jpg`,width:`400`,height:`400`,alt:`Logan Briesemeister`,class:`aspect-square h-48 w-48 rounded-full object-cover ring-1 ring-line ring-offset-8 ring-offset-canvas sm:h-64 sm:w-64 lg:h-auto lg:w-full lg:max-w-80`})}),Z(`div`,{class:`order-2 space-y-5 text-center lg:order-1 lg:text-left`,children:[Z(`h1`,{class:`text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl`,children:`Logan Briesemeister`}),Z(`h2`,{class:`text-xl leading-snug font-medium text-balance sm:text-2xl`,children:`"Jack of All Trades" Developer`}),Z(`h3`,{class:`text-base leading-relaxed text-muted sm:text-lg`,children:`Backend, Frontend, Microcontroller, & More`}),Z(`p`,{class:`body-copy mx-auto max-w-xl lg:mx-0`,children:`I'm Logan, a graduate from LHS and student at Mizzou who greatly enjoys computers and programming, along with playing bass, guitar, skateboarding, music (bit of a metalhead), and cooking.`}),Z(`div`,{class:`flex flex-col justify-center gap-3 pt-3 sm:flex-row lg:justify-start`,children:[Z(`a`,{class:`button button-primary`,href:`https://github.com/Logan-010`,target:`_blank`,children:`View my github`}),Z(`a`,{class:`button`,href:`https://github.com/Logan-010/Logan-010.github.io`,target:`_blank`,children:`View site source`}),Z(`a`,{class:`button`,href:`/Resume.pdf`,target:`_blank`,rel:`noopener noreferrer`,children:`View Resume`})]})]})]})})})})}function Kt(){return Z(`div`,{class:`page-shell page-section flex flex-1 items-center justify-center`,children:Z(`section`,{class:`w-full`,children:Z(`div`,{class:`space-y-6 text-center`,children:[Z(`h1`,{class:`text-6xl font-semibold tracking-tight sm:text-8xl`,children:`404`}),Z(`p`,{class:`body-copy`,children:`Oops! Page not found.`}),Z(`a`,{class:`button`,href:`/`,children:[`Go home`,Z(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,class:`w-4 h-4 ml-2`,children:Z(`path`,{d:`m9 18 6-6-6-6`})})]})]})})})}function Q({name:e,image:t,description:n,link:r}){return Z(`a`,{class:`project-card group`,target:`_blank`,href:r,children:[t&&Z(`div`,{class:`project-image`,children:Z(`img`,{src:t,height:`300`,alt:`A Project`,class:`h-full w-full rounded-lg object-contain`,loading:`lazy`})}),Z(`div`,{class:`flex flex-1 flex-col gap-2 p-6`,children:[Z(`h3`,{class:`text-lg font-semibold tracking-tight group-hover:underline underline-offset-4`,children:e}),Z(`p`,{class:`text-sm leading-6 text-muted`,children:n})]})]})}function qt(){return Z(`div`,{class:`page-shell page-section`,children:Z(`section`,{class:`w-full`,children:[Z(`h1`,{class:`page-title`,children:`Portfolio`}),Z(`p`,{class:`body-copy mt-5 max-w-2xl`,children:`Listed here are some projects I am (more) proud of. All are linked and can be found on my GitHub page.`}),Z(`div`,{class:`mt-10 sm:mt-12`,children:Z(`div`,{class:`grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`,children:[Z(Q,{name:`vobos`,image:`/projects/vobos.jpg`,description:`Smart and interactive desktop AI assistant`,link:`https://github.com/Logan-010/vobos`}),Z(Q,{name:`Linquo`,image:`/projects/linquo.jpg`,description:`AI powered offline language learning app.`,link:`https://github.com/Logan-010/linquo`}),Z(Q,{name:`RPWS`,image:`/projects/rpws.jpg`,description:`Reliable P2P password manager.`,link:`https://github.com/Logan-010/rpws`}),Z(Q,{name:`Airdroppe`,image:`/projects/airdroppe.jpg`,description:`Share your files from anywhere, even in your browser.`,link:`https://github.com/Logan-010/airdroppe`}),Z(Q,{name:`heft`,image:`/projects/heft.jpg`,description:`A pure app for managing your personal financial assets.`,link:`https://github.com/Logan-010/heft`}),Z(Q,{name:`mbrot`,image:`/projects/mbrot.jpg`,description:`Simple to use CLI mandelbrot fractal generator.`,link:`https://github.com/Logan-010/mbrot`}),Z(Q,{name:`fishsticks`,image:`/projects/fishsticks.jpg`,description:`A speedy research agent`,link:`https://github.com/Logan-010/fishsticks`}),Z(Q,{name:`thetachat`,image:`/projects/thetachat.jpg`,description:`Secure decentralized chat protocol`,link:`https://github.com/Logan-010/thetachat`}),Z(Q,{name:`(Re)cycle`,image:`/projects/re-cycle.jpg`,description:`A simple 2d game about recycling built in bevy`,link:`https://github.com/Logan-010/re-cycle`}),Z(Q,{name:`Mini.nz`,image:`/projects/mini-nz.jpg`,description:`Lightweight file upload service written in Go`,link:`https://github.com/Logan-010/mini.nz`}),Z(Q,{name:`Glerp`,image:`/projects/glerp.jpg`,description:`Dead simple audio recorder`,link:`https://github.com/Logan-010/glerp`}),Z(Q,{name:`Shaman`,image:`/projects/shaman.jpg`,description:`P2P on/offline password manager`,link:`https://github.com/Logan-010/shaman`}),Z(Q,{name:`wallace`,image:null,description:`Your personal voice assistant.`,link:`https://github.com/Logan-010/wallace`}),Z(Q,{name:`ihnet2`,image:null,description:`Simple & secure CLI port forwarding to any computer in the world.`,link:`https://github.com/Logan-010/ihnet2`}),Z(Q,{name:`capsul`,image:null,description:`Reliable and securee P2P file storage network`,link:`https://github.com/Logan-010/capsul`}),Z(Q,{name:`oaks`,image:null,description:`Secure LAN file sharing in OCaml`,link:`https://github.com/Logan-010/oaks`}),Z(Q,{name:`ellf`,image:null,description:`Search through a smart index of your local files`,link:`https://github.com/Logan-010/ellf`}),Z(Q,{name:`diary`,image:null,description:`A private, encrypted diary for your thoughts in your command line`,link:`https://github.com/Logan-010/diary`}),Z(Q,{name:`gshare`,image:null,description:`P2P file share across the globe`,link:`https://github.com/Logan-010/gshare`}),Z(Q,{name:`htek`,image:null,description:`A speedy & purely functional file encryption program.`,link:`https://github.com/Logan-010/htek`})]})})]})})}function Jt(e){let t=new Date().getTime()-e.getTime();return Math.floor(t/31536e6)}function Yt(){let e=Jt(new Date(2008,5,16));return Z(`div`,{class:`page-shell page-section flex max-w-4xl flex-col gap-12 sm:gap-16`,children:[Z(`section`,{class:`w-full`,children:Z(`div`,{class:`w-full`,children:Z(`div`,{class:`space-y-6`,children:[Z(`div`,{children:Z(`h1`,{class:`page-title`,children:`About Me`})}),Z(`p`,{class:`body-copy`,children:`I'm currently a ${e} year old student with a passion for computers. I love details. I always have and always will. Specifically, I love the small and intricate details. Coding (and more generally, computers), let me express my love for details by editing the little details at the finest level. I'm well versed in a variety of programming languages (Rust, Zig, Go, TypeScrypt, Haskell, C, etc) and frameworks (Axum, Tokio, Tauri, Preact, Libp2p, etc). Additionally, I'm a huge extrovert and love working with people.`}),Z(`a`,{class:`button`,href:`/Resume.pdf`,target:`_blank`,rel:`noopener noreferrer`,children:`View Resume`})]})})}),Z(`section`,{class:`w-full border-t border-line pt-10 sm:pt-12`,children:Z(`div`,{class:`w-full`,children:Z(`div`,{class:`space-y-8`,children:[Z(`div`,{children:Z(`h2`,{class:`text-2xl font-semibold tracking-tight sm:text-3xl`,children:`Work Experience`})}),Z(`div`,{class:`body-copy space-y-8`,children:[Z(`div`,{class:`experience`,children:[Z(`h3`,{class:`text-lg leading-snug font-semibold text-ink sm:text-xl`,children:`Brat Haus Grill Cook - Grant's Farm`}),Z(`p`,{class:`text-sm font-medium text-muted`,children:`2023 — 2025`}),Z(`p`,{children:`Work with a team under pressure to provide quality food to thousands of customers in a timely manner.`})]}),Z(`div`,{class:`experience`,children:[Z(`h3`,{class:`text-lg leading-snug font-semibold text-ink sm:text-xl`,children:`Sales Associate - Zumiez`}),Z(`p`,{class:`text-sm font-medium text-muted`,children:`2025 — 2026`}),Z(`p`,{children:`Competitive sales role intended to effectively market to customers and promote teamwork among coworkers.`})]})]})]})})})]})}function Xt(){return Z(`div`,{class:`page-shell page-section max-w-4xl`,children:Z(`section`,{class:`w-full`,children:[Z(`h1`,{class:`page-title`,children:`Contact`}),Z(`div`,{class:`mt-6`,children:Z(`div`,{class:`space-y-8`,children:[Z(`p`,{class:`body-copy max-w-2xl`,children:`I currently have NO BUISNESS EMAIL! And I don't feel like leaking my personal one. If you wish to contact me, please do so via the Linkedin profile linked below.`}),Z(`h3`,{children:Z(`a`,{class:`button button-primary`,target:`_blank`,href:`https://www.linkedin.com/in/logan-briesemeister-a57b842aa`,children:`Linkedin`})})]})})]})})}var $=Object.values([{id:3,title:`Functional Fixation`,description:`Functional programming and my love for it`,date:`2026-11-16`,html:`<p>Functional programming is a beautiful programming paradigm. It&#39;s main focus is
on <em>purity</em>, which is, lack of side effects.</p>
<p>Take this C code for example:</p>
<pre><code class="hljs"><span class="hljs-type">static</span> <span class="hljs-type">int</span> num = <span class="hljs-number">0</span>;

<span class="hljs-type">int</span> <span class="hljs-title function_">my_func</span><span class="hljs-params">(<span class="hljs-type">int</span> x)</span> {
  <span class="hljs-keyword">return</span> x + num++;
}

<span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">()</span> {
  <span class="hljs-type">int</span> result = <span class="hljs-number">0</span>;
  <span class="hljs-type">int</span> x = <span class="hljs-number">12</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-type">int</span> i = <span class="hljs-number">0</span>; i &lt;= <span class="hljs-number">10</span>; i++) {
    result += my_func(x);
  }
}</code></pre>
<p>For those unfamiliar with C, this code initializes a <code>result</code> variable set to 0,
then a constant <code>x</code> set to 12. Then, it calls a function <code>my_func</code> that returns
the sum of a product plus a counter variable <code>num</code> which is initially set to 0.</p>
<p>This is impure! Even though I can call <code>my_func</code> multiple times with the same
arguments, it returns a different number each time! This is where functional
programming comes in. Here&#39;s our previous example in C, but instead in Haskell:</p>
<pre><code class="hljs"><span class="hljs-title">result</span> v = sum [x + v | x &lt;- [<span class="hljs-number">0</span>..<span class="hljs-number">10</span>]]</code></pre>
<p>Since the original C code can be thought about as the sum of the sums of a
constant and value of numbers 0 to 10, we can represent the code quite easily in
Haskell. The sums of each value are calculated by a simple list comprehension,
which draws numbers from the range [0, 10], and maps them to the sum of the
constant and value. Then the values of the list are summed and returned.
Functional programming makes programmers think about &quot;mutations&quot; (changing the
value of a variable, which is impossible in purely functional code) as a
sequence of operations on data.</p>
<p>In this example, the initial data is the numbers in the range [0, 10], which then
are turned into a list of numbers of the sum of themselves and the constant, then
summed into a final single number.</p>
<p>Although this is a relatively simple example, it makes it easy to see how
functional programming actually maps to traditional imperative programming. Now
hold on… what actually is imperative programming? Well, you&#39;ve likely heard
people drop the words &quot;imperative&quot; and &quot;declarative&quot;, but they&#39;re not just
buzzwords unlike tech companies like to use them as.</p>
<p>Imperative programming (or more generally, imperative in general), is describing
how to do something–whereas declarative is describing what you want rather than
how to do it. An imperative approach to brushing your teeth would be something
like &quot;pick up your toothbrush, then squeeze toothpaste, then rub the toothbrush
on your teeth for 2 minutes&quot; whereas a declarative approach would be &quot;brush your
teeth&quot;.</p>
<p>Important to note, is that since computers don&#39;t have brains (unless they&#39;re
running a neural network), everything declarative is at some point based on
imperative instructions.</p>
<p>Whew… now that lengthy chunk of description is out of the way, here&#39;s
some more actual code.</p>
<pre><code class="hljs"><span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">()</span> {
  <span class="hljs-keyword">for</span> (<span class="hljs-type">int</span> i = <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">5</span>; i++) {
    <span class="hljs-comment">// for loop!</span>
  }
}</code></pre>
<p>Yep! It&#39;s just a for loop. But see that little <code>++</code> at the end of <code>i</code>? That&#39;s a
mutation. This is not allowed in functional programming!</p>
<p>How do you do loops then?! Introducing, recursion:</p>
<pre><code class="hljs"><span class="hljs-title">loop</span> n = <span class="hljs-keyword">if</span> n == <span class="hljs-number">0</span> <span class="hljs-keyword">then</span> () <span class="hljs-keyword">else</span> loop (n - <span class="hljs-number">1</span>)</code></pre>
<p>Okay… what does this do?</p>
<p>Loop is a function that does absolutely nothing, <code>n</code> times! If <code>n</code> is zero, than
the function returns unit (nothing), but if it isn&#39;t, than it calls itself again
with a new value of <code>n</code>, <code>n - 1</code>.</p>
<p>So, so far we&#39;ve established that functional programming makes programmers think
of mutations as a series of operations on data, that values are immutable
(cannot change), and functions can call themselves. Functions in imperative
languages generally can call themselves, but they lack tail call optimization
and can cause stack overflows. Explaining this entirely is outside the scope of
this blogpost, look it up!</p>
<p>But now what about IO? Since IO is impure (may not return the same result each
time), how is this handled? Well, in impure-functional languages like OCaml (my
love), IO and exceptions are allowed. For example, opening a nonexistent file
just panics with an exception:</p>
<pre><code class="hljs"><span class="hljs-keyword">let</span> <span class="hljs-literal">()</span> = open_in <span class="hljs-string">&quot;does-not-exist.txt&quot;</span>;;</code></pre>
<pre><code class="hljs">Exception: Sys_error <span class="hljs-string">&quot;does-not-exist.txt: No such file or directory&quot;</span>.</code></pre>
<p>This is normal and expected behavior, programmers can use try and catch to
manage exceptions in their code. However, in purely functional languages, like
Haskell, IO is more complex. IO is a monad, and monads are just monoids in the
class of endofunctors.</p>
<p>Monads can get extremely complex and confusing very quick, and I don&#39;t
particularly want to explain them in their entirety. However, here&#39;s a concise
example:</p>
<p>Think of a box. It&#39;s currently empty. I then place a cake in the box and give it
to my friend. My friend then takes a couple of bites of the cake and then closes
the box again and gives it to another friend. Now that friend has a box, with a
partially eaten cake.</p>
<p>How on earth does this relate to IO?! Okay I need to do some explaining. The box
is a monad, and the cake is a value. In functional programming, you can <em>bind</em>
monads to functions. What this does is run the function on the value inside the
monad. This sequencing allows me to simulate IO through monads, because IO is
represented by, well, the IO monad. The &quot;box&quot; can contain the value of the IO or
an IO error. However, as programmers in Haskell, we cannot actually access the raw
value inside the box, as only the main function can actually run IO.</p>
<p>Wow. That&#39;s a lot. So functional programming represents mutations as a series of
operations on data, values cannot change, functions can call themselves, and IO
can be simulated through monads in a purely functional language.</p>
<p>The functional programming rabbit hole goes so much deeper, but why would anyone
use this over traditional (easier) imperative programming? Well first, no
mutations makes data races impossible. This entirely eliminates a class of bugs
programmers have struggled with for decades. It also generally results in some
pretty fast code, as compilers do aggressive optimization in most functional
languages. And finally, the code can just look cleaner. Remember the first
example in C? Here&#39;s it in another systems programming language that has adopted
many functional programming concepts, Rust!</p>
<pre><code class="hljs"><span class="hljs-keyword">fn</span> <span class="hljs-title function_">main</span>() {
  <span class="hljs-keyword">let</span> <span class="hljs-variable">x</span> = <span class="hljs-number">12</span>;
  <span class="hljs-keyword">let</span> <span class="hljs-variable">result</span> = (<span class="hljs-number">0</span>..=<span class="hljs-number">10</span>).<span class="hljs-title function_ invoke__">map</span>(|v| v + x).<span class="hljs-title function_ invoke__">sum</span>();
}</code></pre>
<p>In addition to the benefits that functional programming languages provide, the
languages themselves generally have very expressive algebraic data types that let
programmers represent complex data in cleanly structured types, often making invalid
state unrepresentable.</p>
<p>Finally, notice any types in any of the code aside from C? Functional
programming compilers are <em>really</em> good at infering types from how the functions
themselves are used, making for a nice, often type-free, experience for the developer.</p>
<p>I encourage you, the reader, to explore more into functional programming, as
this blogpost is only the beginning.</p>
`},{id:4,title:`Kinda Parallelism`,description:`Explaining the theory behind how computers multitask`,date:`2026-12-03`,html:`<p>First off, I&#39;m going to start bold. You&#39;ve been lied to! Computers don&#39;t execute
instructions at the exact same time! Well, now you&#39;ve been lied to twice because
they kind of do. Kind of.</p>
<p>Every single app, operating system, game, browser, etc. Everything that runs on
your computer feeds instructions to the CPU to tell the computer what to
actually execute.</p>
<p>CPUs can only execute one actual instruction at a time. Therefore-there is no
true parallelism! If this were the &#39;80s. Modern CPUs have multiple cores. Each
core can execute instructions actually parallel, however, each core can only
execute one instruction at a time. So for a CPU with 4 cores, only 4
instructions can actually execute in true parallel.</p>
<p>Well, I have more than 4 tabs in by browser open, three for my email, twenty YouTube
tabs, and this blog open! So you&#39;re wrong! My CPU is special!</p>
<img loading="lazy" src="/blog/kinda-parallelism/tabs.jpg" alt="Browser tabs" /><p><sub>My personal mess of browser tabs</sub></p>
<p>Here in lies another concept: task switching. While CPUs can execute only one
instruction at a time, they&#39;re absurdly fast at doing so. However, despite being
so fast, sometimes you want multiple things going at once, for instance, your
monstrosity of opened browser tabs we all seem to have. Because of this, instead
of just doing one thing start to finish extremely fast before moving on to the
next, every operating system (OS) has a concept called task switching. Each OS
handles this differently, yet they all fall into the same concept. There are
many processes, each process wants to perform different instructions than the
others. The CPU executes instructions from one process, then switches and executes
from the next. This process is so fast that we humans cannot even recognize it,
therefore we see it as &quot;running at the same time&quot; even though it really isn&#39;t.</p>
<p>This concept is how computers can support thousands of processes running &quot;at the
same time&quot; even though the CPU itself can only execute one instruction at a
time!</p>
<img loading="lazy" src="/blog/kinda-parallelism/btop.jpg" alt="Btop output" /><p><sub>Roughly 397 processes running on my computer</sub></p>
<p>Task switching is whats known as a &quot;concurrency pattern&quot;. Concurrency is the
pattern of which computers make progress on various tasks through overlapping periods
of time, and this pattern, in combination with task switching is how computers
run their thousands of processes at a time.</p>
<p>Now, here&#39;s another concept: threads.</p>
<p>How do apps run stuff at the same time? Now, I&#39;ve been beating the dead horse of
many browser tabs for how can computers run many processes at a time, but this
actually isn&#39;t a good example. A better one would be having a game open in one
window and some sort of streaming program in another. What this is a good
example of is threads. See, the browser (well, the process in general, not just
limited to browsers) is its own set process that can execute instructions one
at a time. But programs like web browsers can have multiple tabs open at the
same time, how does this happen?</p>
<p>Threads! These are units of execution handled by the OS&#39;s task scheduler
similarly to how processes themselves are. However, a thread is not an entire
process, and is just instead handled by the scheduler.</p>
<pre><code class="hljs"><span class="hljs-title">task</span> n = forkOS $ putStr $ <span class="hljs-string">&quot;Hello from thread #&quot;</span> ++ show n ++ <span class="hljs-string">&quot;!&quot;</span>

<span class="hljs-title">main</span> = <span class="hljs-keyword">do</span>
  _task1 &lt;- task <span class="hljs-number">1</span>
  _task2 &lt;- task <span class="hljs-number">2</span>
  _task3 &lt;- task <span class="hljs-number">3</span>

  putStr <span class="hljs-string">&quot;Hello from the main thread!&quot;</span>

  <span class="hljs-comment">-- Sleep 1,000,000 microseconds/1 second</span>
  threadDelay <span class="hljs-number">1000000</span></code></pre>
<p><sub>And yes, I chose Haskell because I love it. Read my previous blog on <a href="/blog/3" target="_blank">functional programming</a>.</sub></p>
<p>This little program is simple, spawn 3 OS threads and have them print a number
along with greeting. Despite the main function being sequential, there is no
actual guarantee that the tasks will print their number and greeting in order.
It can be different each time simply due to the way the OS handles threads.
They&#39;re not deterministic (random).</p>
<p>A program can talk to the OS and request a thread, which is like another process
handled by the OS itself, except it&#39;s not another whole process. However, here
in lies another issue. A program cannot have infinite threads.</p>
<p>Now, not only OS&#39;s have the concept of task switching, but the processes
themselves too. Depending on how the program is written, it&#39;ll look a little
different, but some sort of runtime written into the process running itself will
manage how what&#39;s commonly called green threads (or coroutines) are spread out
across OS threads. This internal task scheduling process is structurally similar
to how the OS spreads processes out over CPU cores, or switches between
processes on a single core.</p>
<p>For example, the last example in Haskell can be rewritten using <code>forkIO</code> instead
of <code>forkOS</code>. This makes Haskell use its own task scheduling runtime included
with the language to run the task on a green thread rather than a full OS
thread.</p>
<pre><code class="hljs"><span class="hljs-title">task</span> n = forkIO $ putStr $ <span class="hljs-string">&quot;Hello from green thread #&quot;</span> ++ show n ++ <span class="hljs-string">&quot;!&quot;</span>

<span class="hljs-title">main</span> = <span class="hljs-keyword">do</span>
  _task1 &lt;- task <span class="hljs-number">1</span>
  _task2 &lt;- task <span class="hljs-number">2</span>
  _task3 &lt;- task <span class="hljs-number">3</span>

  putStr <span class="hljs-string">&quot;Hello from the main thread!&quot;</span>

  <span class="hljs-comment">-- Sleep 1,000,000 microseconds/1 second</span>
  threadDelay <span class="hljs-number">1000000</span></code></pre>
<p>Another example, in Rust, using the Tokio runtime, you can spawn a green thread
(called a task in Tokio&#39;s language) and use it almost like a traditional OS
thread.</p>
<p>Worth noting, is that depending on the language used, there may or may not be a
simple way to spawn green threads. Rust does not have its own bundled runtime,
so to use green threads, you&#39;ve got to pull in Tokio (a concurrent async
runtime) as a dependency.</p>
<pre><code class="hljs"><span class="hljs-keyword">async</span> <span class="hljs-title function_ invoke__">task</span>(n: <span class="hljs-type">u32</span>) {
  <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;Hello from green thread #{}!&quot;</span>, n);
}

<span class="hljs-meta">#[tokio::main]</span>
<span class="hljs-keyword">async</span> <span class="hljs-keyword">fn</span> <span class="hljs-title function_">main</span>() {
  <span class="hljs-keyword">let</span> <span class="hljs-variable">_task1</span> = task::<span class="hljs-title function_ invoke__">spawn</span>(<span class="hljs-title function_ invoke__">task</span>(<span class="hljs-number">1</span>));
  <span class="hljs-keyword">let</span> <span class="hljs-variable">_task2</span> = task::<span class="hljs-title function_ invoke__">spawn</span>(<span class="hljs-title function_ invoke__">task</span>(<span class="hljs-number">2</span>));
  <span class="hljs-keyword">let</span> <span class="hljs-variable">_task3</span> = task::<span class="hljs-title function_ invoke__">spawn</span>(<span class="hljs-title function_ invoke__">task</span>(<span class="hljs-number">3</span>));

  <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;Hello from the main thread!&quot;</span>);

  <span class="hljs-comment">/// Sleep for 1000 milliseconds/1 second</span>
  <span class="hljs-title function_ invoke__">sleep_ms</span>(<span class="hljs-number">1000</span>);
}</code></pre>
<p>So to conclude, CPUs don&#39;t actually execute instructions themselves in parallel,
except that CPUs can contain multiple cores, each executing one instruction at a
time. CPUs simulate parallel execution by switching between processes extremely
quickly according to the OS&#39;s task scheduler. Programs themselves can spawn
threads, which are their own units of &quot;parallel&quot; execution also running on the
OS&#39;s task scheduler. And programs can include their own task scheduler to split
up work across OS threads so that there can be theoretically infinite worker
threads while not spawning infinite OS threads.</p>
<p>This process of task switching and multiple threads is what powers most if not
all modern server infrastructure and allows services we use every day. Ranging
from DNS to your favorite search engine, to handle millions of users
simultaneously, even though it may not always be truly simultaneous.</p>
`},{id:2,title:`So Much P2P`,description:`The state of P2P connectivity in the wild`,date:`2026-11-03`,html:`<p>Peer to peer is everywhere, even when we don&#39;t really expect it. Video
conferencing, many file sharing programs, some games, all P2P! This technology
has advanced an enormous amount since Limewire and the old days of using
BitTorrent.</p>
<p>But I&#39;m not going to go over the long history of P2P and its use in the world–I
just want to focus on the current state of P2P and the tech behind it.</p>
<p>Our first subject: IPFS.</p>
<img loading="lazy" src="/blog/so-much-p2p/kubo.jpg" alt="Kubo WebUI" /><p class="text-xs">Screenshot from Kubo, a IPFS client.</p><p>IPFS (the interplanetary filesystem,
<a href="https://www.spacequarter.com/lockheed-martin-and-filecoin-foundation-innovate-ipfs-technology-for-space-exploration/" target="_blank">and
yes, this really is used in-between planets!</a>) is one of the largest P2P
networks in known existence. IPFS runs a content-addressed network on millions
of devices. Peers publish a list of CIDs (file/content hashes) which they
possess and then other peers use this published data to find who has what data.
Then any peer that knows the hash of some content, for example a file or
website, can acquire that data from any peer on the network who has the content.</p>
<p>That&#39;s a bit of a mouthful, but IPFS itself runs on an internal P2P library
called <a href="https://libp2p.io/" target="_blank">LibP2P</a>.</p>
<p>LibP2P is a cross-language modular framework for P2P connections over a variety
of transport protocols for a variety of data protocols. LibP2P itself is a
collection of standardized data specifications declaring how the devices should
communicate, the actual implementations them self only have to conform to the
specification to communicate with other devices using LibP2P. Because of this,
devices running LibP2P in different languages can still communicate with each
other since they&#39;re just using the same protocol under the hood.</p>
<p>Maybe I&#39;m a little biased… but LibP2P is probably the best and most
comprehensive full P2P framework that exists.</p>
<p>The LibP2P project itself provides many official implementations across varying
languages, such as
<a href="https://libp2p.io/docs/getting-started/go/" target="_blank">Go</a>,
<a href="https://libp2p.io/docs/getting-started/rust/" target="_blank">Rust</a>,
<a href="https://libp2p.io/docs/getting-started/javascript/" target="_blank">JavaScript/TypeScript</a>,
and even
<a href="https://libp2p.io/docs/getting-started/nim/" target="_blank">Nim</a>.</p>
<p>Because of the agnosticism of the framework, there&#39;s an
<a href="https://github.com/libp2p/awesome-libp2p" target="_blank">abundance of
applications</a> built in LibP2P</p>
<p>Let&#39;s look at some code! Here&#39;s a basic example taken from LibP2P go examples.</p>
<pre><code class="hljs"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;fmt&quot;</span>
    <span class="hljs-string">&quot;github.com/libp2p/go-libp2p&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
    <span class="hljs-comment">// start a libp2p node with default settings</span>
    node, err := libp2p.New()
    <span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
        <span class="hljs-built_in">panic</span>(err)
    }

    <span class="hljs-comment">// print the node&#x27;s listening addresses</span>
    fmt.Println(<span class="hljs-string">&quot;Listen addresses:&quot;</span>, node.Addrs())

    <span class="hljs-comment">// shut the node down</span>
    <span class="hljs-keyword">if</span> err := node.Close(); err != <span class="hljs-literal">nil</span> {
        <span class="hljs-built_in">panic</span>(err)
    }
}</code></pre>
<p>That&#39;s it! Although this example only listens on local addresses and prints
them, it shows how simple the framework can be to use. There&#39;s far more that can
be done, from NAT traversal to a DHT, the list goes on.</p>
<p>Next up, <a target="_blank" href="https://www.bittorrent.com/">BitTorrent</a>.</p>
<img loading="lazy" src="/blog/so-much-p2p/transmission.jpg" alt="Transmission downloading a movie" /><p class="text-xs">Screenshot from Transmission, a torrent client.</p><p>If you&#39;ve not heard of BitTorrent or torrenting, you&#39;ve probably been living in
the woods. It&#39;s safe to say BitTorrent is the most famous (for good or bad) P2P
protocol ever. BitTorrent is a file sharing P2P protocol that allows peers to
download files from other peers (called seeders) at the same time rather than
downloading a file from a single source. Peers then share chunks that they
already have amongst one-another which results in fast and distributed file
sharing.</p>
<p>But the infamy of BitTorrent and torrenting in general does not come from how
useful it can be, it comes from pirates. While I&#39;m not going to pass judgment on
those who sail the high seas (after all, we&#39;ve all wanted free movies before…),
it&#39;s worth noting that since Piracy is illegal torrenting has become quite a hot
topic in the media.</p>
<p>There are thousands, likely tens of thousands, of sites hosting torrent files
(or magnet links) for pirated content that users can use to download copyrighted
content through their favorite BitTorrent client. The most famous of which is
The Pirate Bay.</p>
<p>But anyway, this article isn&#39;t about piracy, its about P2P.</p>
<p>BitTorrent is generally used for file sharing as it&#39;s a single protocol rather
than a whole modular framework like LibP2P, however the individual components
can still be used for general P2P. For example, the Mainline DHT used for
content discovery, can be used by itself rather than exclusively for
file-sharing over BitTorrent. Since the specification is public, anyone can
write their own implementation and communicate with the BitTorrent DHT (for
example, <a href="https://crates.io/crates/n0-mainline" target="_blank">N0&#39;s
implementation</a>).</p>
<p>BitTorrent is an established and very well-used protocol in the P2P space, and
it&#39;s not going anywhere. But since it&#39;s really only designed for file-sharing it
limits the use to be for, well, file-sharing. Additionally, many ISP&#39;s or
networks block BitTorrent as a whole due to its link to media piracy, even
though the protocol itself is innocent and has many legitimate uses.</p>
<p>My final focus in this article, is an up and coming P2P library called
<a target="_blank" href="https://iroh.computer">Iroh</a>.</p>
<img loading="lazy" src="/blog/so-much-p2p/sendme.gif" alt="Sending a file with Sendme" /><p class="text-xs">Using <a href="https://www.iroh.computer/sendme" target="_blank">sendme</a>, an Iroh-based file sharing program.</p><p>Iroh runs on a simple principle: &quot;IP addresses break, dial keys instead&quot;. Uh…
okay? What does this mean? You may ask. Well, the way Iroh works is somewhat
different.</p>
<p>Iroh is not exactly a pure P2P framework, as it relies on some centralization.
Iroh clients need some sort of peer discovery method (well, not just Iroh, P2P
in general), and those methods all need some sort of centralization. Iroh
clients connect to some sort of relay (by default N0&#39;s public relay) and
announce their public key, which is an asymmetric cryptographic key that
identifies the peer on the network. Then, other clients can just contact the
relay and ask for how they can connect to a given peer&#39;s key. In an optimal
world, the relay temporarily lets peers send data over itself before a direct
P2P connection can be made between the two peers over QUIC (NAT hole punching,
IP address discovery, etc.). Then the relay would drop the connection and just
let the peers talk with each other directly. However, if this direct connection
fails, the relay will continue to… relay the data between the peers. Although
Iroh peers can communicate without using a relay (IE, through MDNS or direct
public IP&#39;s), the core point of Iroh is simple and reliable connections between
peers which may or may not be behind a relay.</p>
<p>In theory, this sounds great! You can have P2P connectivity when it&#39;s possible,
and when its not you can still connect to a device through a relay. And it
practice, its also (usually) great. The only downsides on the actual application
side is the centralization of peer discovery. Even though alternatives exist, it
still is second class (as of now… N0 is adding new experimental transports and
peer discovery such as using BitTorrent&#39;s Mainline DHT). However, there&#39;s
another small downside, which is that it&#39;s really just a Rust library. While FFI
bindings for other languages like Go and JavaScript exist, they&#39;re certainly
less polished and nice to use than the main Rust implementation. For Rust
developers (including myself), this isn&#39;t a problem as I use the language
anyway. But for many who don&#39;t, they&#39;re unable to use Iroh except through
(currently) shaky FFI bindings and cannot communicate with Iroh devices as
opposed to LibP2P which has complete cross-language compatibility.</p>
<p>I certainly don&#39;t want to make Iroh sound unmaintained or unusable. It&#39;s an
extremely useful framework that I&#39;ve built applications in, such as
<a href="https://github.com/Logan-010/capsul">capsul</a>, a reliable P2P file
storage system.</p>
<p>To conclude, there&#39;s a LOT of P2P technologies found in the wild, much of it is
easier and more accessible than ever to both developers and users. Long gone are
the days of extremely complicated, DIY, and broken P2P networks developers have
to hand-roll themselves. Instead, they can reach for an already existing
framework or library and just start building. There&#39;s still a long way to go,
but I believe we&#39;re in the golden age of P2P.</p>
`},{id:1,title:`The Mandelbrot Fractal`,description:`A facinating and beautiful formula`,date:`2026-10-29`,html:`<img alt="A fractal" src="/blog/the-mandelbrot-fractal/brot-1.jpg" loading="lazy" /><p>The Mandelbrot fractal is an extremely interesting little mathematical wonder.
It&#39;s a simple formula, defined as:</p>
<p>f<sub>c</sub>(z)=z<sup>2</sup>+c</p>
<p>Where z starts at 0.</p>
<p>Okay, but what does this actually mean in simple words us humans can understand?
A number is in the Mandelbrot set if f(0) does not escape to infinity, and if
f(f(0)) doesn&#39;t, and if f(f(f(0))) doesn&#39;t, you get the point. The function can
iterate infinite times and the number never escapes to infinity.</p>
<p>How does it not go to infinity though if you iterate infinite times? Well, think
of a number like 2. 2 squared is 4. If I keep squaring it the number expands to
infinity. Now what about 1? 1 squared is still 1. Okay now what about a number
like 0.5 (1/2)? 0.5 squared is 0.25 (1/4). I can square this as many times as I
want and it never reaches infinity.</p>
<p>As long as a number remains in the range of [-1,1], it will never reach infinity
when squared indefinitely.</p>
<p>However with the &#39;+ c&#39; in the formula this changes things. Now the number
escaping depends not only on z but c as well.</p>
<p>Okay, so c is a complex number (re + im). That&#39;s ANY number. And, z is part of
the function&#39;s <i>iteration</i>. The function can be represented pretty simply
in code. Here&#39;s some pseudocode to demonstrate:</p>
<pre><code class="hljs"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_in_mandelbrot_set</span>(<span class="hljs-params">c</span>):
    z = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> <span class="hljs-number">0.</span>.infinity:
        z = <span class="hljs-built_in">pow</span>(z, <span class="hljs-number">2</span>) + c

        <span class="hljs-keyword">if</span> (z == infinity):
            <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>
        <span class="hljs-keyword">else</span>:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span></code></pre>
<p>If you&#39;ve noticed, the &#39;function&#39; mentions a &#39;set&#39;. This is what we know as the
Mandelbrot fractal. The Mandelbrot set is a set of all complex numbers that
don&#39;t escape to infinity when passed through this function infinite times.</p>
<p>Okay… so the Mandelbrot set is just a bunch of numbers that don&#39;t escape to
infinity. But how do we get these incredible visualizations? Well, these
renderings are based off of the real and complex portions of all the numbers in
the set.</p>
<p>Generally, image renderings show the real part of the complex number on the x
axis, and the imaginary part on the y axis. The complex numbers represented by
re + im are now mapped to (x,y) coordinates via (re, im).</p>
<p>Then, we calculate if the number is part of the set and color it if it is.</p>
<p>But then if we just plot the image we get a really generic black and white
photo… what gives?</p>
<img alt="A fractal" src="/blog/the-mandelbrot-fractal/brot-2.jpg" loading="lazy" /><p>Well yeah, but this is all still theoretical. After all our function cannot
possibly actually iterate to infinity.</p>
<p>In reality we escape the function after z escapes some arbitrary &#39;bailout&#39;
number we (the programmer/user) get to decide. Then we can use the number of
iterations it took to sample colors from a color map.</p>
<p>This spices up rendering quite a bit, and makes it actually possible to render
since we&#39;re not going all the way to infinity!</p>
<img alt="A fractal" src="/blog/the-mandelbrot-fractal/brot-3.jpg" loading="lazy" /><p>Great… now we have colorful renderings of the Mandelbrot fractal! It&#39;s worth
noting that any value outside the range of Re [-2.5, 1] and Im [-1, 1] all
escape to infinity, so for all the visualizations I&#39;ve shown, the numbers all
lie within this range.</p>
<p>Now it gets really interesting . We can &#39;zoom in&#39; on the fractal on any given
point where there&#39;s &#39;activity&#39; and start to see some truly incredible patterns
em merge.</p>
<p>Calculating &#39;activity&#39; and &#39;zoom&#39; is outside the scope of this blog post, but
still worth looking into.</p>
<p>All of my visualizations are made with my own rendering program,
<a href="https://github.com/Logan-010/mbrot" target="_blank">mbrot</a>. Go check
it out! The code is all open source so feel free to inspect the actual real
rendering algorithm</p>
<p>Anyway, as a send off, here&#39;s some cool fractals.</p>
<img alt="A fractal" src="/blog/the-mandelbrot-fractal/brot-4.jpg" loading="lazy" /><img alt="A fractal" src="/blog/the-mandelbrot-fractal/brot-5.jpg" loading="lazy" /><img alt="A fractal" src="/blog/the-mandelbrot-fractal/brot-6.jpg" loading="lazy" />
`}]).sort((e,t)=>e.id-t.id);if(new Set($.map(e=>e.id)).size!==$.length)throw Error(`Duplicate blog post IDs`);function Zt(){return Z(`div`,{class:`page-shell page-section flex max-w-4xl flex-col gap-10 sm:gap-12`,children:[Z(`h1`,{class:`page-title`,children:`Blog`}),Z(`a`,{class:`button w-fit`,href:`/rss.xml`,target:`_blank`,rel:`noopener noreferrer`,children:`Subscribe via RSS`}),$.length>0?Z(`ul`,{class:`space-y-5`,children:[...$].reverse().map(e=>Z(`li`,{children:Z(`a`,{class:`project-card group gap-3 p-6 sm:p-8`,href:`/blog/${e.id}`,children:[Z(`h2`,{class:`text-xl font-semibold tracking-tight group-hover:underline underline-offset-4`,children:e.title}),Z(`time`,{class:`text-sm text-muted`,dateTime:e.date,children:new Date(`${e.date}T00:00:00Z`).toLocaleDateString(`en-US`,{year:`numeric`,month:`long`,day:`numeric`,timeZone:`UTC`})}),Z(`p`,{class:`body-copy`,children:e.description}),Z(`span`,{class:`text-sm font-medium`,children:[`Read post `,Z(`span`,{"aria-hidden":`true`,children:`→`})]})]})},e.id))}):Z(`p`,{class:`body-copy`,children:`No posts yet. Check back soon!`})]})}var Qt=`/assets/github-dark-C8LL_u4z.css`;function $t(){let{params:e}=qe(),t=$.find(t=>String(t.id)===e.n);return t?Z(`div`,{class:`page-shell page-section max-w-4xl`,children:[Z(`link`,{rel:`stylesheet`,href:Qt}),Z(`a`,{class:`inline-block text-sm font-medium text-muted underline underline-offset-4 hover:text-ink`,href:`/blog`,children:[Z(`span`,{"aria-hidden":`true`,children:`← `}),`Back to blog`]}),Z(`article`,{class:`mt-8 sm:mt-10`,children:[Z(`header`,{class:`mb-8 sm:mb-10`,children:[Z(`h1`,{class:`page-title`,children:t.title}),Z(`time`,{class:`mt-3 block text-sm text-muted`,dateTime:t.date,children:new Date(`${t.date}T00:00:00Z`).toLocaleDateString(`en-US`,{year:`numeric`,month:`long`,day:`numeric`,timeZone:`UTC`})}),Z(`p`,{class:`body-copy mt-5`,children:t.description})]}),Z(`div`,{class:`blog-content body-copy`,dangerouslySetInnerHTML:{__html:t.html}})]})]}):Z(Kt,{})}var en=`https://Logan-010.github.io`,tn={"/":{title:`Logan Briesemeister`,description:`Explore my developer portfolio`},"/portfolio":{title:`Portfolio | Logan Briesemeister`,description:`See various projects and apps I’ve created`},"/blog":{title:`Blog | Logan Briesemeister`,description:`Read tech/software/computing blog posts by Logan Briesemeister.`},"/about":{title:`About | Logan Briesemeister`,description:`Learn about my background, skills, and work experience.`},"/contact":{title:`Contact | Logan Briesemeister`,description:`Connect with me on social platforms.`}};function nn(e){let t=e.replace(/\/+$/,``)||`/`,n=tn[t],r=$.find(e=>t===`/blog/${e.id}`);return{title:n?.title??(r?`${r.title} | Logan Briesemeister`:`Page Not Found | Logan Briesemeister`),description:n?.description??r?.description??`The requested page could not be found.`,canonical:n||r?`${en}${t}`:null,type:r?`article`:`website`,robots:n||r?`index, follow`:`noindex, follow`}}function rn(e,t,n){let r=document.head.querySelector(`meta[${e}="${t}"]`);r||(r=document.createElement(`meta`),r.setAttribute(e,t),document.head.append(r)),r.content=n}function an(){let{path:e}=Ke();return Ce(()=>{let t=nn(e);document.title=t.title,rn(`name`,`description`,t.description),rn(`name`,`robots`,t.robots),rn(`property`,`og:title`,t.title),rn(`property`,`og:description`,t.description),rn(`property`,`og:type`,t.type);let n=document.head.querySelector(`link[rel="canonical"]`);t.canonical?(n||(n=document.createElement(`link`),n.rel=`canonical`,document.head.append(n)),n.href=t.canonical,rn(`property`,`og:url`,t.canonical)):(n?.remove(),document.head.querySelector(`meta[property="og:url"]`)?.remove())},[e]),null}function on(){return Z(ze,{children:[Z(an,{}),Z(Wt,{}),Z(`main`,{class:`flex flex-1 flex-col`,children:Z(Ve,{children:[Z(W,{path:`/`,component:Gt}),Z(W,{path:`/portfolio`,component:qt}),Z(W,{path:`/blog`,component:Zt}),Z(W,{path:`/blog/:n`,component:$t}),Z(W,{path:`/about`,component:Yt}),Z(W,{path:`/contact`,component:Xt}),Z(W,{default:!0,component:Kt})]})})]})}if(typeof window<`u`){let e=document.getElementById(`app`);e&&Ye(Z(on,{}),e)}async function sn(e){Ht(e.url);let t=new URL(e.url,`https://Logan-010.github.io`).pathname,n=nn(t),{html:r}=await nt(Z(on,{})),i=[{type:`meta`,props:{name:`description`,content:n.description}},{type:`meta`,props:{name:`robots`,content:n.robots}},{type:`meta`,props:{property:`og:title`,content:n.title}},{type:`meta`,props:{property:`og:description`,content:n.description}},{type:`meta`,props:{property:`og:type`,content:n.type}}];return n.canonical&&i.push({type:`link`,props:{rel:`canonical`,href:n.canonical}},{type:`meta`,props:{property:`og:url`,content:n.canonical}}),{html:r,links:new Set([`/`,`/portfolio`,`/blog`,`/about`,`/contact`,`/404`,...$.map(e=>`/blog/${e.id}`)]),head:{lang:`en`,title:n.title,elements:new Set(i)}}}export{on as App,sn as prerender};