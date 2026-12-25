var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){if(typeof window>`u`)return;let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n,r,i,a,o,s,c,l,u,d,f,p,m=Symbol.for(`pv`),h={},g=[],_=/^m(i|n|o|s|text|space)$/,v=Array.isArray,y=g.slice,b=Object.assign;function x(e){e&&e.parentNode&&e.remove()}function S(e,t,n){var r,i,a,o={},s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?y.call(arguments,2):n),w(e,o,r,i,null)}function C(e,t,n){var r,i,a,o=b({},e.props),s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e.type!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?y.call(arguments,2):n),w(e.type,o,r===void 0?e.key:r,i===void 0?e.ref:i,null)}function w(e,t,i,a,o){var s={type:e,props:t,key:i,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:m,__v:o||++r,__i:-1,__u:0};return!o&&n.vnode&&n.vnode(s),s}function T(e){return e.children}function E(e,t){this.props=e,this.context=t,this.__g=0}function D(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!=`function`||e.props.__P)return null}return e.__&&D(e.__,e.__i+1)}function O(e){(8&e.__g||(e.__g|=8,a.push(e),s++))&&o==n.debounceRendering||((o=n.debounceRendering)||queueMicrotask)(k)}function k(){try{for(var e,t,r,i,l,u,d,f=1;a.length;)if(n.__k&&n.__k(),a.length>f&&a.sort(c),e=a.shift(),f=a.length,e&&8&e.__g&&(l=e.__P)&&(i=(t=e.__v).__e,u=[],d=[],(r=b({constructor:m},t)).__v=t.__v+1,n.vnode&&n.vnode(r),P(l,r,t,e.__n,l.namespaceURI,32&t.__u?[i]:null,u,i||D(t),32&t.__u,d),r.__v=t.__v,r.__.__k[r.__i]=r,oe(u,r,d),t.__=t.__e=null,r.__e!=i))for(;(r=r.__)&&r.__c&&!r.props.__P;)r.__e=null,r.__k.some(function(e){return e&&(r.__e=e.__e)})}finally{(s=a.length)&&(o||queueMicrotask)(k)}}function ee(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,m,_,y,b,x=r.__k||g;for(v(t)||(t=[t]),c=te(n,t,x,c,y=t.length),d=0;d<y;d++)(p=n.__k[d])!=null&&(f=~p.__i&&x[p.__i]||h,p.__i=d,b=P(e,p,f,i,a,o,s,c,l,u),m=p.__e,(f.ref!=p.ref||8&f.__u)&&(f.ref&&F(f.ref,null,p,f),p.ref&&u.push(p.ref,p.__c||m,p)),_||=m,!(4&p.__u)||p.__v&&c&&c==f.__e&&typeof p.type==`function`?typeof p.type==`function`&&b!==void 0?c=b:m&&(c=m.nextSibling):c=ne(p,c,e,!f.__v),f.__&&(f.__=f.__e=null),p.__u&=-21);return n.__e=_,c}function te(e,t,n,r,i){var a,o,s,c,l,u,d,f,p,h=n.length,g=h,_=0,y=0,b=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=b[a]=w(null,o):v(o)?o=b[a]=w(T,{children:o}):o.constructor===m&&o.__b?o=b[a]=w(o.type,o.props,o.key,o.ref,o.__v):b[a]=o,c=a+_,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=re(o,n,c,g))&&(g--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?_--:l==c+1?_++:l!=c&&(l>c?_--:_++,y=1)):(~l||(i>h?_--:i<h&&_++),typeof o.type!=`function`&&(o.__u|=4))):b[a]=null;if(y){for(u=[],d=[],a=0;a<i;a++)if((o=b[a])&&16&o.__u){for(_=0,f=u.length;_<f;)u[p=_+f>>1]<o.__i?_=p+1:f=p;u[_]=o.__i,d[a]=_+1}for(_=u.length;a--;)d[a]&&(d[a]==_?_--:b[a].__u|=4)}if(g)for(a=0;a<h;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=D(s)),I(s,s));return r}function ne(e,t,n,r){var i,a,o,s,c;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=ne(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=D(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function A(e,t){return t||=[],e!=null&&typeof e!=`boolean`&&(v(e)?e.some(function(e){A(e,t)}):t.push(e)),t}function re(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function j(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function M(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||j(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||j(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),(e.__e||={})[t]=n,n&&typeof r==`function`||(o=f[t]||(f[t]=N(t)),(e.__a||={})[t]=d,a=t!=(t=t.replace(u,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function N(e){return function(t){var r=this.__e;if(r){if(r=r[e],t[l]==null)t[l]=d++;else if(t[l]<this.__a[e])return;return r(n.event?n.event(t):t)}}}function P(e,t,r,i,a,o,s,c,l,u){var d,f,p,h,_,v,y,S,C,w,O,k,te,ne,A,re,j,M,N=t.type;if(t.constructor!==m)return null;128&r.__u&&(l=32&r.__u,d=r.__c.__z)&&(t.__u|=l,f=o=[],d.nodeType==8?c=ie(d,o):o.push(d),c=o[0]||c),(d=n.__b)&&d(t);e:if(typeof N==`function`){p=s.length;try{if(S=t.props,C=(d=N.prototype)&&d.render,w=(d=N.contextType)&&i[d.__c],O=d?w?w.props.value:d.__:i,(h=r.__c)?(t.__c=h,2&h.__g&&(h.__g|=1)):(C?t.__c=h=new N(S,O):(t.__c=h=new E(S,O),h.constructor=N,h.render=L),w&&w.sub(h),h.state||(h.state={}),h.__n=i,h.__g|=8,h.__h=[],h.__k=[]),C&&(h.__s||(h.__s=h.state),N.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=b({},h.__s)),b(h.__s,N.getDerivedStateFromProps(S,h.__s)))),_=h.props,v=h.state,h.__v=t,r.__c){if(S!==_&&C&&!N.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(S,O),t.__v==r.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&!1===h.shouldComponentUpdate(S,h.__s,O)){t.__v!=r.__v&&(h.props=S,h.state=h.__s,h.__g&=-9),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(e){e&&(e.__=t)}),g.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&s.push(h),c=D(r);break e}h.componentWillUpdate&&h.componentWillUpdate(S,h.__s,O),C&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(_,v,y)})}else C&&!N.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),C&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=O,h.props=S,h.__P=e,h.__g&=-5,k=n.__r,te=C?1:25;do h.__g&=-9,k&&k(t),d=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--te);C&&(g.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(i=b({},i,h.getChildContext())),C&&r.__c&&h.getSnapshotBeforeUpdate&&(y=h.getSnapshotBeforeUpdate(_,v)),ne=d&&d.type===T&&d.key==null?d.props.children:d,S.__P&&(d=c,a=(e=S.__P).namespaceURI,l=o=null,r.props&&r.props.__P!=e&&(r.__k.some(function(e){e&&I(e,e)}),r.__k=null),c=r.__k&&D(r,0)),c=ee(e,ne,t,r,i,a,o,s,c,l,u),S.__P&&(t.__e=null,c=d),t.__u&=-161,f&&f.some(x),h.__h.length&&s.push(h),1&h.__g&&(h.__g&=-4)}catch(e){if(s.length=p,t.__v=null,l||o){if(e&&e.then){if(t.__u|=128|l,o){for(~(j=o.indexOf(c||void 0))||(j=o.length);(M=o[j-1])&&M.nodeType==8;)j--;for(;j<o.length;j++)if(M=o[j]){if(o[j]=null,A){if(M==re)break}else{if(M.nodeType!=8)break;M.data.startsWith(`$s`)&&(re=ie(A=M))}}}if(!A){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;A=c}(d=ie(A=t.__c.__z||(t.__c.__z=A)))?(t.__e=A,c=d):t.__e=c,c&&=c.nextSibling}else o&&o.some(x)}else t.__e=r.__e;t.__k||=r.__k||[],t.__k.some(function(e){e&&(e.__=t)}),e&&e.then||ae(t),(d=r.__c)&&d.__v!=t&&((t.__c=d).__v=t),n.__e(e,t,r)}}else c=t.__e=se(r.__e,t,r,i,a,o,s,l,u,e);return(d=n.diffed)&&d(t),c}function ie(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function ae(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ae))}function oe(e,t,r){for(var i=0;i<r.length;)F(r[i++],r[i++],r[i++]);n.__c&&n.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){n.__e(e,t.__v)}})}function se(e,t,r,i,a,o,s,c,l,u){var d,f,p,m,g,v,b,S,C=r.props||h,w=t.props,T=t.type;if(T==`svg`?a=`http://www.w3.org/2000/svg`:T==`math`?a=`http://www.w3.org/1998/Math/MathML`:a||=`http://www.w3.org/1999/xhtml`,o){for(d=0;d<o.length;d++)if((g=o[d])&&(T?g.localName==T:g.nodeType==3)){e=g,o[d]=null;break}}if(!e){if(S=u.ownerDocument||document,!T)return S.createTextNode(w);e=S.createElementNS(a,T,w.is?w:u),c&&=(n.__m&&n.__m(t,o),!1),o=null}if(T){if(u=T==`template`&&e.content||e,o=T==`textarea`&&w.defaultValue!=null?null:o&&y.call(u.childNodes),!c&&o)for(C={},d=0;d<e.attributes.length;d++)C[(g=e.attributes[d]).name]=g.value;for(d in C)g=C[d],d==`dangerouslySetInnerHTML`?p=g:d==`children`||d in w||d==`value`&&`defaultValue`in w||d==`checked`&&`defaultChecked`in w||M(e,d,null,g,a);for(d in w)g=w[d],d==`children`?m=g:d==`dangerouslySetInnerHTML`?f=g:d==`value`?v=g:d==`checked`?b=g:c&&typeof g!=`function`||C[d]===g||M(e,d,g,C[d],a);f?(c||p&&(f.__html==p.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[]):(p&&(e.textContent=``),(T==`foreignObject`||a==`http://www.w3.org/1998/Math/MathML`&&_.test(T))&&(a=`http://www.w3.org/1999/xhtml`),ee(u,m,t,r,i,a,o,s,o?o[0]:r.__k&&D(r,0),c,l),o&&o.some(x)),c&&T!=`textarea`||(d=`value`,T==`progress`&&v==null?e.removeAttribute(d):v==null||v===e[d]&&(T!=`progress`||v)||M(e,d,v,C[d],a),d=`checked`,b!=null&&b!=e[d]&&M(e,d,b,C[d],a))}else C===w||c&&e.data==w||(e.data=w);return e}function F(e,t,r,i){try{typeof e==`function`?t?t.__x=e(t)||1:(i&&=i.__c||i.__e)&&(t=i.__x)&&(i.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){n.__e(e,r)}}function I(e,t,r){var i,a,o,s;if(n.unmount&&n.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||F(i,null,t,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(e){n.__e(e,t)}i.__P=i.__n=null}if(i=e.__k)for(s=0;s<i.length;s++)i[s]&&I(i[s],t,typeof e.type!=`function`||r&&!e.props.__P);r||((i=e.__c)&&(i=i.__z)&&(a=ie(i,o=[]))&&(i==e.__e&&o.some(x),x(a),x(i)),x(e.__e)),e.__e=e.__c=e.__=null}function L(e,t,n){return this.constructor(e,n)}function R(e,t){var r,i,a,o;n.__&&n.__(e,t),t.nodeType==9&&(t=t.documentElement),i=(r=e&&32&e.__u)?null:t.__k,t.__k=w(T,{children:[e]}),a=[],o=[],P(t,t.__k,i||h,h,t.namespaceURI,i?null:t.firstChild?y.call(t.childNodes):null,a,i?i.__e:t.firstChild,r,o),oe(a,t.__k,o),t.__k.props.children=null}function z(e){function t(e){var n,r;return this.getChildContext||(n=new Set,(r={})[t.__c]=this,this.getChildContext=function(){return r},this.shouldComponentUpdate=function(e){this.props.value!=e.value&&n.forEach(function(e){e.__g|=4,O(e)})},this.sub=function(e){n.add(e);var t=e.componentWillUnmount;e.componentWillUnmount=function(){n.delete(e),t&&t.call(e)}}),e.children}return t.__c=`__cC`+p++,t.__=e,t.Provider=(t.Consumer=function(e,t){return e.children(t)}).contextType=t,t}n={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&(t=i.__v)&&!(1&i.__g)){i.__g|=4;try{if((o=(a=i.constructor)&&a.getDerivedStateFromError)&&i.setState(a.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),o=1),o&&8&i.__g)return void(i.__g|=2)}catch(t){e=t}}throw s=0,e}},r=0,i=function(e){return e!=null&&e.constructor===m},E.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=b({},this.state)),typeof e==`function`&&(e=e(b({},n),this.props)),e&&(b(n,e),this.__v&&(t&&this.__k.push(t),O(this)))},E.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),O(this))},E.prototype.render=T,a=[],s=0,c=function(e,t){return e.__v.__b-t.__v.__b},l=Symbol(),u=/(PointerCapture)$|Capture$/i,d=0,f={},p=0;var ce,B,le,ue=Object.is,de=0,et=[],tt=[],V=n,nt=V.__r,rt=V.diffed,it=V.__c,at=V.unmount;function ot(e){var t=ce++;V.__h&&V.__h(B,t,de||e),de=0;var n=B.__H||(B.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function st(e,t,n){var r,i=ot(2);return i.t=e,i.__c||(i.__=[n?n(t):function(e,t){return typeof t==`function`?t(e):t}(void 0,t),function(e){var t=(i.__N||i.__)[0],n=i.t(t,e);ue(t,n)||(i.__N=[n,i.__[1]],i.__c.setState({}))}],i.__c=B,B.__f||(B.__f=!0,B.shouldComponentUpdate=(r=B.shouldComponentUpdate,function(e,t,n){var i=this.__H;if(!i)return!0;var a=!1,o=this.props!=e;if(i.__.some(function(e){e.__N&&(a=!0,ue(e.__[0],e.__N[0])||(o=!0))}),r){var s=r.call(this,e,t,n);return a?s||o:s}return!a||o}))),i.__}function ct(e,t){var n=ot(4);!V.__s&&sn(n.__H,t)&&(n.__P=!1,n.__=e,n.u=t,B.__h.push(n))}function H(e){return de=5,lt(function(){return{current:e}},[])}function lt(e,t){var n=ot(7);return sn(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function ut(e){var t=B.context[e.__c],n=ot(9);return n.c=e,t?(n.__??(n.__=!0,t.sub(B)),t.props.value):e.__}function dt(e){for(var t,n=[],r=function(){try{an(t)}catch(r){e?V.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=tt.shift();)r();tt=n}function en(){var e;do for(dt(1);e=et.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(an),t.__h.some(on),t.__h=[]}catch(n){t.__h=[],V.__e(n,e.__v)}}while(tt.length)}V.__k=dt,V.__r=function(e){nt&&nt(e);var t=e.__c,n=t.__H;n&&(B==t?t.__h=[]:(n.__h.some(an),n.__h.some(on)),n.__h=[],n.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),B=t,ce=0},V.diffed=function(e){rt&&rt(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&rn(et.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),B=null},V.__c=function(e,t){t.some(function(e){try{e.__h.some(an),e.__h=e.__h.filter(function(e){return!e.__||on(e)})}catch(t){e.__h=[function(){throw t}]}}),it&&it(e,t)},V.unmount=function(e){at&&at(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,rn(tt.push(r))}else an(r)}catch(e){t=e}}),r.__H=void 0,t&&V.__e(t,r.__v))};var tn=typeof requestAnimationFrame==`function`;function nn(e){var t=function(){clearTimeout(n),tn&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=tn&&requestAnimationFrame(t)}function rn(e){e!=1&&le==V.requestAnimationFrame||((le=V.requestAnimationFrame)||nn)(en)}function an(e){var t=e.__c;typeof t==`function`&&(e.__c=void 0,t())}function on(e){e.__c=e.__()}function sn(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!ue(t,e[n])})}var U,cn;function ln(e,t){let n=``;if(U=void 0,t&&t.type===`click`){if(t.ctrlKey||t.metaKey||t.altKey||t.shiftKey||t.button!==0)return e;let r=t.composedPath().find(e=>e.nodeName==`A`&&e.href),i=r&&r.getAttribute(`href`);if(!r||r.origin!=location.origin||/^#/.test(i)||!/^(_?self)?$/i.test(r.target)||!function(e){return!cn||(typeof cn==`string`?e.startsWith(cn):cn.test(e))}(i)||r.download)return e;U=!0,t.preventDefault(),n=r.href.replace(location.origin,``)}else t&&t.url?(U=!t.replace,n=t.url):n=location.pathname+location.search;return U===!0?history.pushState(null,``,n):U===!1&&history.replaceState(null,``,n),n}var un=(e,t,n={})=>{e=e.split(`/`).filter(Boolean),t=(t||``).split(`/`).filter(Boolean),n.params||={};for(let r=0,i,a;r<Math.max(e.length,t.length);r++){let[,o,s,c]=(t[r]||``).match(/^(:?)(.*?)([+*?]?)$/);if(i=e[r],o||s!=i){if(!o&&i&&c==`*`){n.rest=`/`+e.slice(r).join(`/`);break}if(!o||!i&&c!=`?`&&c!=`*`)return;if((a=c==`+`||c==`*`)?i=e.slice(r).map(decodeURIComponent).join(`/`)||void 0:i&&=decodeURIComponent(i),n.params[s]=i,s in n||(n[s]=i),a)break}}return n};function dn(e){let[t,n]=st(ln,e.url||location.pathname+location.search);e.scope&&(cn=e.scope);let r=U===!0,i=lt(()=>{let e=new URL(t,location.origin),i=e.pathname.replace(/\/+$/g,``)||`/`;return{url:t,path:i,query:Object.fromEntries(e.searchParams),route:(e,t)=>n({url:e,replace:t}),back:()=>{history.back()},forward:()=>{history.forward()},wasPush:r}},[t]);return ct(()=>(addEventListener(`click`,n),addEventListener(`popstate`,n),()=>{removeEventListener(`click`,n),removeEventListener(`popstate`,n)}),[]),S(dn.ctx.Provider,{value:i},e.children)}var er=Promise.resolve();function tr(e){let[t,n]=st(e=>e+1,0),{url:r,query:i,wasPush:a,path:o}=or();if(!r)throw Error(`preact-iso's <Router> must be used within a <LocationProvider>, see: https://github.com/preactjs/preact-iso#locationprovider`);let{rest:s=o,params:c={}}=ut(ar),l=H(!1),u=H(o),d=H(1),f=H(),p=H(),m=H(),h=H(!1),g=H();g.current=!1;let _,v,y;A(e.children).some(e=>{if(un(s,e.props.path,y={...e.props,path:s,query:i,params:Object.assign({},c),rest:``}))return _=C(e,y);e.props.default&&(v=C(e,y))});let b=_||v,x=f.current&&f.current.__u&nr&&f.current.__u&rr,w=f.current&&f.current.__h,T=lt(()=>{p.current=f.current,f.current=S(ar.Provider,{value:y},b);let e=p.current&&p.current.props.children;return!e||!b||b.type!==e.type||b.props.component!==e.props.component?(d.current++,!0):!1},[r,JSON.stringify(y)]);x?(f.current.__u|=nr,f.current.__u|=rr):w&&(f.current.__h=!0);let E=p.current;return p.current=null,this.__c=(t,i)=>{g.current=!0,p.current=E,e.onLoadStart&&e.onLoadStart(r),l.current=!0;let a=d.current;t.then(()=>{a===d.current&&(p.current=null,f.current&&(i.__h&&(f.current.__h=i.__h),i.__u&rr&&(f.current.__u|=rr),i.__u&nr&&(f.current.__u|=nr)),er.then(n))})},ct(()=>{let t=this.__v&&this.__v.__e;g.current?!h.current&&!m.current&&(m.current=t):(!h.current&&m.current&&(m.current!==t&&m.current.remove(),m.current=null),h.current=!0,u.current!==o&&(a&&scrollTo(0,0),e.onRouteChange&&e.onRouteChange(r),u.current=o),e.onLoadEnd&&l.current&&e.onLoadEnd(r),l.current=!1)},[o,a,t]),T?[S(ir,{r:f,key:d.current}),S(ir,{r:p,key:d.current-1})]:S(ir,{r:f,key:d.current})}var nr=32,rr=128,ir=({r:e})=>e.current;tr.Provider=dn,dn.ctx=z({});var ar=z({}),W=e=>S(e.component,e),or=()=>ut(dn.ctx),sr=()=>ut(ar),cr,lr=`modulepreload`,ur=function(e){return`/`+e},dr={},ei={},ti=function(e){return e.pathname.endsWith(`.css`)},ni=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ri=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0&&typeof window<`u`){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ur(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ti(i);return ni(dr,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ei[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:lr,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ei[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ei[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ii=Symbol.for(`react.recoverable`);function ai(e){return e!=null&&e.$$typeof===ii}var oi=`__s`,G=`__c`,si=`__k`,ci=`__d`,li=`__s`,ui=/[\s\n\\/='"\0<>]/,di=/^(xlink|xmlns|xml)([A-Z])/,ea=/^(?:accessK|auto[A-Z]|cell|ch|col|cont|cross|dateT|encT|form[A-Z]|frame|hrefL|inputM|maxL|minL|noV|playsI|popoverT|readO|rowS|src[A-Z]|tabI|useM|item[A-Z])/,ta=/^ac|^ali|arabic|basel|cap|clipPath$|clipRule$|color|dominant|enable|fill|flood|font|glyph[^R]|horiz|image|letter|lighting|marker[^WUH]|overline|panose|pointe|paint|rendering|shape|stop|strikethrough|stroke|text[^L]|transform|underline|unicode|units|^v[^i]|^w|^xH/,na=new Set([`draggable`,`spellcheck`]);function ra(e){e.__g===void 0?e[ci]=!0:e.__g|=8}function ia(e){e.__g===void 0?e[ci]=!1:e.__g&=-9}function aa(e){return e.__g===void 0?!0===e[ci]:!!(8&e.__g)}var oa=/["&<]/;function sa(e){if(e.length===0||!1===oa.test(e))return e;for(var t=0,n=0,r=``,i=``;n<e.length;n++){switch(e.charCodeAt(n)){case 34:i=`&quot;`;break;case 38:i=`&amp;`;break;case 60:i=`&lt;`;break;default:continue}n!==t&&(r+=e.slice(t,n)),r+=i,t=n+1}return n!==t&&(r+=e.slice(t,n)),r}var ca={},la=new Set(`animation-iteration-count.border-image-outset.border-image-slice.border-image-width.box-flex.box-flex-group.box-ordinal-group.column-count.fill-opacity.flex.flex-grow.flex-negative.flex-order.flex-positive.flex-shrink.flood-opacity.font-weight.grid-column.grid-row.line-clamp.line-height.opacity.order.orphans.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-miterlimit.stroke-opacity.stroke-width.tab-size.widows.z-index.zoom`.split(`.`)),ua=/[A-Z]/g;function da(e){var t=``;for(var n in e){var r=e[n];if(r!=null&&r!==``){var i=n[0]==`-`?n:ca[n]||(ca[n]=n.replace(ua,`-$&`).toLowerCase()),a=`;`;typeof r!=`number`||i.startsWith(`--`)||la.has(i)||(a=`px;`),t=t+i+`:`+r+a}}return t||void 0}function eo(){this.__d=!0}function to(e,t,n){return{__v:e,context:t,__n:n,props:e.props,setState:eo,forceUpdate:eo,__d:!0,__h:[]}}function no(e,t){try{var n=e()}catch(e){return t(!0,e)}return n&&n.then?n.then(t.bind(null,!1),t.bind(null,!0)):t(!1,n)}var ro=function(e,t){try{var n,r,i=function(){if(r)throw r.error;return n},a=uo();a.unmountHook&&(a.unmounts=[]);var o=no(function(){var r=J(function(){var n,r=S(T,null);return r[si]=[e],a.rootHook&&a.rootHook(e,((n={})[si]=r,n.nodeType=1,n)),Y(e,t||io,!1,void 0,r,!0,void 0,a)});return Promise.resolve(ss(r)).then(function(e){n=e})},function(t,n){if(r=rs(a),a.commitHook&&J(function(){return a.commitHook(e,ao)}),ao.length=0,t)throw n;return n});return Promise.resolve(o&&o.then?o.then(i):i())}catch(e){return Promise.reject(e)}},io={},ao=[],K=Array.isArray,oo=Object.assign,q=``,so=`<!--$s-->`,co=`<!--/$s-->`;function lo(e,t){t===void 0&&(t=!1);var n=t?`<!--$s!-->`:so;return K(e)?(e.unshift(n),e.push(co),e):e&&typeof e.then==`function`?e.then(function(e){return lo(e,t)}):n+e+co}function uo(){return{beforeDiff:n.__b,afterDiff:n.diffed,renderHook:n.__r,unmountHook:n.unmount,rootHook:n.__,commitHook:n.__c,catchError:n.__e,errorBoundaries:n.errorBoundaries}}function J(e){var t=n[oi];n[oi]=!0;try{return e()}finally{n[oi]=t}}function es(e){return e&&e.suspended?e.suspended.length:0}function ts(e,t,n,r,i,a){a.unmounts&&(typeof n!=`string`||es(r)!=i||t&&t.render)?ns(e,t,a):a.unmountHook(e)}function ns(e,t,n){if(t&&t.render){var r=n.deferred||=new Set;if(r.has(t))return;r.add(t)}n.unmounts.push(e,t)}function rs(e){e.done=!0;var t,n=e.unmounts;if(n)return e.unmounts=e.deferred=void 0,J(function(){for(var r=0;r<n.length;r+=2){var i=n[r],a=i[G];i[G]=n[r+1];try{e.unmountHook(i)}catch(e){t||={error:e}}finally{i[G]=a}}}),t}function is(e,t,n,r){var i,a=e.type,o=!0;return e[G]?(o=!1,(i=e[G]).state=i[li]):i=new a(e.props,t),e[G]=i,i.__v=e,i.props=e.props,i.context=t,i.__n=r,ra(i),i.state??(i.state=io),i[li]??(i[li]=i.state),a.getDerivedStateFromProps?i.state=oo({},i.state,a.getDerivedStateFromProps(i.props,i.state)):o&&i.componentWillMount?(i.componentWillMount(),i.state=i[li]===i.state?i.state:i[li]):!o&&i.componentWillUpdate&&i.componentWillUpdate(),n.renderHook&&n.renderHook(e),i.render(i.props,i.state,t)}function Y(e,t,n,r,a,o,s,c){if(e==null||!0===e||!1===e||e===q)return q;var l=typeof e;if(l!=`object`)return l==`function`?q:l==`string`?sa(e):e+q;if(K(e)){var u,d=q;a[si]=e;for(var f=e.length,p=0;p<f;p++){var m=e[p];if(m!=null&&typeof m!=`boolean`){var h,g=Y(m,t,n,r,a,o,s,c);typeof g==`string`?d+=g:(u||=Array(f),d&&u.push(d),d=q,K(g)?(h=u).push.apply(h,g):u.push(g))}}return u?(d&&u.push(d),u):d}if(!i(e))return q;e.__=a,c.beforeDiff&&c.beforeDiff(e);var _=e.type,v=e.props;if(typeof _==`function`){var y,b,x,S=t;if(_===T){if(`tpl`in v){for(var C,w=q,E=0;E<v.tpl.length;E++)if(w+=v.tpl[E],v.exprs&&E<v.exprs.length){var D=v.exprs[E];if(D==null)continue;if(typeof D==`object`&&(i(D)||K(D))){var O,k=Y(D,t,n,r,e,o,s,c);typeof k==`string`?w+=k:(C||=[],w&&C.push(w),w=q,K(k)?(O=C).push.apply(O,k):C.push(k))}else w+=D}return C?(w&&C.push(w),C):w}if(`UNSTABLE_comment`in v)return`<!--`+sa(v.UNSTABLE_comment)+`-->`;b=v.children}else{if((y=_.contextType)!=null){var ee=t[y.__c];S=ee?ee.props.value:y.__}var te=_.prototype&&typeof _.prototype.render==`function`;if(te)b=is(e,S,c,t),x=e[G];else{e[G]=x=to(e,S,t);for(var ne=0;aa(x)&&ne++<25;){ia(x),c.renderHook&&c.renderHook(e);try{b=_.call(x,v,S)}catch(t){throw o&&t&&typeof t.then==`function`&&(e._suspended=!0),c.unmounts&&ns(e,x,c),t}}ra(x)}if(x.getChildContext!=null&&(t=oo({},t,x.getChildContext())),te&&c.errorBoundaries&&(_.getDerivedStateFromError||x.componentDidCatch)){b=b!=null&&b.type===T&&b.key==null&&b.props.tpl==null?b.props.children:b;var A,re=es(s);try{return A=Y(b,t,n,r,e,o,!1,c)}catch(i){if(ai(i))throw i;return _.getDerivedStateFromError&&(x[li]=_.getDerivedStateFromError(i)),x.componentDidCatch&&x.componentDidCatch(i,io),aa(x)?(b=is(e,t,c),(x=e[G]).getChildContext!=null&&(t=oo({},t,x.getChildContext())),A=Y(b=b!=null&&b.type===T&&b.key==null&&b.props.tpl==null?b.props.children:b,t,n,r,e,o,s,c)):q}finally{c.afterDiff&&c.afterDiff(e),c.unmountHook&&ts(e,x,A,s,re,c)}}}b=b!=null&&b.type===T&&b.key==null&&b.props.tpl==null?b.props.children:b;var j=x&&x.__c&&function(i){if(!ai(i))throw i;var a=function(){return c.done?q:Y(v.fallback,t,n,r,e,o,s,c)};return lo(o?cs(a):J(a),!0)},M=es(s),N=!1;try{var P=Y(b,t,n,r,e,o,s,c);return c.afterDiff&&c.afterDiff(e),c.unmountHook&&(N=!0,ts(e,x,P,s,M,c)),o&&j&&typeof P!=`string`?ss(P).catch(j):e._suspended?lo(P):P}catch(i){if(c.unmounts&&!N&&ns(e,x,c),ai(i)){if(!j)throw i;if(!s||o)return j(i)}if(!o&&s&&s.onError){var ie=function i(a){return s.onError(a,e,function(e,a){try{return J(function(){return Y(e,t,n,r,a,o,s,c)})}catch(e){return i(e)}})}(i);return ie===void 0?(c.catchError&&c.catchError(i,e),q):ie}if(!o||!i||typeof i.then!=`function`)throw i;var ae=_===T&&a[G],oe=ae&&ae.__m,se=i.then(function i(){if(c.done)return q;oe&&(oe[1]=0);try{var a=J(function(){return Y(b,t,n,r,e,o,s,c)});return e._suspended?lo(a):a}catch(e){if(!e||typeof e.then!=`function`)throw e;return e.then(i)}});return j?ss(se).catch(j):se}}var F,I=`<`+_,L=q;for(var R in v){var z=v[R];if(typeof(z=os(z)?z.value:z)!=`function`||R===`class`||R===`className`){switch(R){case`children`:F=z;continue;case`key`:case`ref`:case`__self`:case`__source`:continue;case`htmlFor`:if(`for`in v)continue;R=`for`;break;case`className`:if(`class`in v)continue;R=`class`;break;case`defaultChecked`:R=`checked`;break;case`defaultSelected`:R=`selected`;break;case`defaultValue`:case`value`:switch(R=`value`,_){case`textarea`:F=z;continue;case`select`:r=z;continue;case`option`:r!=z||`selected`in v||(I+=` selected`)}break;case`dangerouslySetInnerHTML`:L=z&&z.__html;continue;case`style`:typeof z==`object`&&(z=da(z));break;case`acceptCharset`:R=`accept-charset`;break;case`httpEquiv`:R=`http-equiv`;break;default:if(ui.test(R)||R[0]==`o`&&R[1]==`n`)continue;di.test(R)?R=R.replace(di,`$1:$2`).toLowerCase():R[4]!==`-`&&!na.has(R)||z==null?n?ta.test(R)&&(R=R===`panose1`?`panose-1`:R.replace(/([A-Z])/g,`-$1`).toLowerCase()):ea.test(R)&&(R=R.toLowerCase()):z+=q}z!=null&&!1!==z&&(I=!0===z||z===q?I+` `+R:I+` `+R+`="`+sa(z+q)+`"`)}}if(ui.test(_))throw Error(_+` is not a valid HTML tag name in `+I+`>`);if(L||(typeof F==`string`?L=sa(F):F!=null&&!1!==F&&!0!==F&&(L=Y(F,t,_===`svg`||_!==`foreignObject`&&n,r,e,o,s,c))),c.afterDiff&&c.afterDiff(e),c.unmountHook&&c.unmountHook(e),!L&&as.has(_))return I+`/>`;var ce=`</`+_+`>`,B=I+`>`;return K(L)?[B].concat(L,[ce]):typeof L==`string`?B+L+ce:[B,L,ce]}var as=new Set([`area`,`base`,`br`,`col`,`command`,`embed`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`]);function os(e){return typeof e==`object`&&!!e&&typeof e.peek==`function`&&`value`in e}function ss(e){return Promise.resolve(e).then(function(e){return K(e)?Promise.all(e.map(ss)).then(function(e){return e.join(q)}):e})}function cs(e){try{return J(e)}catch(t){if(!t||typeof t.then!=`function`)throw t;return Promise.resolve(t).then(function(){return cs(e)})}}var ls=t({default:()=>ec}),us,ds=n.vnode;n.vnode=e=>{ds&&ds(e),us&&us(e)};async function ec(e,t){t||={};let n=t.props;typeof e==`function`?e=S(e,n):n&&(e=C(e,n));let r=new Set;us=({type:e,props:t})=>{e===`a`&&t&&t.href&&(!t.target||t.target===`_self`)&&r.add(t.href)};try{let t=await ro(e);return t+=`<script type="isodata"><\/script>`,{html:t,links:r}}finally{us=null}}function tc(e){globalThis.location={};let t=new URL(e,`http://localhost`);for(let e in t)try{globalThis.location[e]=/to[A-Z]/.test(e)?t[e].bind(t):String(t[e])}catch{}}var nc=Symbol.for(`pv`),rc=0;function X(e,t,r,i,a,o){t||={};var s,c,l=t;if(`ref`in l&&typeof e!=`function`)for(c in l={},t)c==`ref`?s=t[c]:l[c]=t[c];var u={type:e,props:l,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:nc,__v:--rc,__i:-1,__u:0};return(a||o)&&(u.__source=a,u.__self=o),n.vnode&&n.vnode(u),u}function ic(){let{path:e}=or();return X(`header`,{class:`sticky top-0 z-20 border-b border-line bg-canvas/95 backdrop-blur-md`,children:X(`nav`,{"aria-label":`Main navigation`,class:`page-shell flex flex-wrap items-center justify-center gap-1 py-3 sm:justify-end sm:gap-2`,children:[X(`a`,{class:`nav-link`,"aria-current":e===`/`?`page`:void 0,href:`/`,rel:`ugc`,children:`Home`}),X(`a`,{class:`nav-link`,"aria-current":e===`/portfolio`?`page`:void 0,href:`/portfolio`,rel:`ugc`,children:`Portfolio`}),X(`a`,{class:`nav-link`,"aria-current":e===`/about`?`page`:void 0,href:`/about`,rel:`ugc`,children:`About`}),X(`a`,{class:`nav-link`,"aria-current":e===`/contact`?`page`:void 0,href:`/contact`,rel:`ugc`,children:`Contact`}),X(`a`,{class:`nav-link`,"aria-current":e===`/blog`||e.startsWith(`/blob/`)?`page`:void 0,href:`/blog`,children:`Blog`})]})})}function ac(){return X(`div`,{class:`flex flex-1 flex-col`,children:X(`div`,{class:`flex flex-1 flex-col`,children:X(`section`,{class:`page-shell page-section flex flex-1 items-center`,children:X(`div`,{class:`grid w-full items-center gap-10 sm:gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16`,children:[X(`div`,{class:`order-1 flex justify-center lg:order-2 lg:justify-end`,children:X(`img`,{src:`/logan.jpg`,width:`400`,height:`400`,alt:`Logan Briesemeister`,class:`aspect-square h-48 w-48 rounded-full object-cover ring-1 ring-line ring-offset-8 ring-offset-canvas sm:h-64 sm:w-64 lg:h-auto lg:w-full lg:max-w-80`})}),X(`div`,{class:`order-2 space-y-5 text-center lg:order-1 lg:text-left`,children:[X(`h1`,{class:`text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl`,children:`Logan Briesemeister`}),X(`h2`,{class:`text-xl leading-snug font-medium text-balance sm:text-2xl`,children:`"Jack of All Trades" Developer`}),X(`h3`,{class:`text-base leading-relaxed text-muted sm:text-lg`,children:`Backend, Frontend, Microcontroller, & More`}),X(`p`,{class:`body-copy mx-auto max-w-xl lg:mx-0`,children:`I'm Logan, a graduate from LHS and student at Mizzou who greatly enjoys computers and programming, along with playing bass, guitar, skateboarding, music (bit of a metalhead), and cooking.`}),X(`div`,{class:`flex flex-col justify-center gap-3 pt-3 sm:flex-row lg:justify-start`,children:[X(`a`,{class:`button button-primary`,href:`https://github.com/Logan-010`,target:`_blank`,children:`View my github`}),X(`a`,{class:`button`,href:`https://github.com/Logan-010/Logan-010.github.io`,target:`_blank`,children:`View site source`}),X(`a`,{class:`button`,href:`/Resume.pdf`,target:`_blank`,rel:`noopener noreferrer`,children:`View Resume`})]})]})]})})})})}function oc(){return X(`div`,{class:`page-shell page-section flex flex-1 items-center justify-center`,children:X(`section`,{class:`w-full`,children:X(`div`,{class:`space-y-6 text-center`,children:[X(`h1`,{class:`text-6xl font-semibold tracking-tight sm:text-8xl`,children:`404`}),X(`p`,{class:`body-copy`,children:`Oops! Page not found.`}),X(`a`,{class:`button`,href:`/`,children:[`Go home`,X(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,class:`w-4 h-4 ml-2`,children:X(`path`,{d:`m9 18 6-6-6-6`})})]})]})})})}function Z({name:e,image:t,description:n,link:r}){return X(`a`,{class:`project-card group`,target:`_blank`,href:r,children:[t&&X(`div`,{class:`project-image`,children:X(`img`,{src:t,height:`300`,alt:`A Project`,class:`h-full w-full rounded-lg object-contain`,loading:`lazy`})}),X(`div`,{class:`flex flex-1 flex-col gap-2 p-6`,children:[X(`h3`,{class:`text-lg font-semibold tracking-tight group-hover:underline underline-offset-4`,children:e}),X(`p`,{class:`text-sm leading-6 text-muted`,children:n})]})]})}function sc(){return X(`div`,{class:`page-shell page-section`,children:X(`section`,{class:`w-full`,children:[X(`h1`,{class:`page-title`,children:`Portfolio`}),X(`p`,{class:`body-copy mt-5 max-w-2xl`,children:`Listed here are some projects I am (more) proud of. All are linked and can be found on my GitHub page.`}),X(`div`,{class:`mt-10 sm:mt-12`,children:X(`div`,{class:`grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`,children:[X(Z,{name:`vobos`,image:`/projects/vobos.jpg`,description:`Smart and interactive desktop AI assistant`,link:`https://github.com/Logan-010/vobos`}),X(Z,{name:`Linquo`,image:`/projects/linquo.jpg`,description:`AI powered offline language learning app.`,link:`https://github.com/Logan-010/linquo`}),X(Z,{name:`RPWS`,image:`/projects/rpws.jpg`,description:`Reliable P2P password manager.`,link:`https://github.com/Logan-010/rpws`}),X(Z,{name:`Airdroppe`,image:`/projects/airdroppe.jpg`,description:`Share your files from anywhere, even in your browser.`,link:`https://github.com/Logan-010/airdroppe`}),X(Z,{name:`heft`,image:`/projects/heft.jpg`,description:`A pure app for managing your personal financial assets.`,link:`https://github.com/Logan-010/heft`}),X(Z,{name:`mbrot`,image:`/projects/mbrot.jpg`,description:`Simple to use CLI mandelbrot fractal generator.`,link:`https://github.com/Logan-010/mbrot`}),X(Z,{name:`fishsticks`,image:`/projects/fishsticks.jpg`,description:`A speedy research agent`,link:`https://github.com/Logan-010/fishsticks`}),X(Z,{name:`thetachat`,image:`/projects/thetachat.jpg`,description:`Secure decentralized chat protocol`,link:`https://github.com/Logan-010/thetachat`}),X(Z,{name:`(Re)cycle`,image:`/projects/re-cycle.jpg`,description:`A simple 2d game about recycling built in bevy`,link:`https://github.com/Logan-010/re-cycle`}),X(Z,{name:`Mini.nz`,image:`/projects/mini-nz.jpg`,description:`Lightweight file upload service written in Go`,link:`https://github.com/Logan-010/mini.nz`}),X(Z,{name:`Glerp`,image:`/projects/glerp.jpg`,description:`Dead simple audio recorder`,link:`https://github.com/Logan-010/glerp`}),X(Z,{name:`Shaman`,image:`/projects/shaman.jpg`,description:`P2P on/offline password manager`,link:`https://github.com/Logan-010/shaman`}),X(Z,{name:`wallace`,image:null,description:`Your personal voice assistant.`,link:`https://github.com/Logan-010/wallace`}),X(Z,{name:`ihnet2`,image:null,description:`Simple & secure CLI port forwarding to any computer in the world.`,link:`https://github.com/Logan-010/ihnet2`}),X(Z,{name:`capsul`,image:null,description:`Reliable and securee P2P file storage network`,link:`https://github.com/Logan-010/capsul`}),X(Z,{name:`oaks`,image:null,description:`Secure LAN file sharing in OCaml`,link:`https://github.com/Logan-010/oaks`}),X(Z,{name:`ellf`,image:null,description:`Search through a smart index of your local files`,link:`https://github.com/Logan-010/ellf`}),X(Z,{name:`diary`,image:null,description:`A private, encrypted diary for your thoughts in your command line`,link:`https://github.com/Logan-010/diary`}),X(Z,{name:`gshare`,image:null,description:`P2P file share across the globe`,link:`https://github.com/Logan-010/gshare`}),X(Z,{name:`htek`,image:null,description:`A speedy & purely functional file encryption program.`,link:`https://github.com/Logan-010/htek`})]})})]})})}function cc(){let e=function(e){let t=new Date().getTime()-e.getTime();return Math.floor(t/31536e6)}(new Date(2008,5,16));return X(`div`,{class:`page-shell page-section flex max-w-4xl flex-col gap-12 sm:gap-16`,children:[X(`section`,{class:`w-full`,children:X(`div`,{class:`w-full`,children:X(`div`,{class:`space-y-6`,children:[X(`div`,{children:X(`h1`,{class:`page-title`,children:`About Me`})}),X(`p`,{class:`body-copy`,children:`I'm currently a ${e} year old student with a passion for computers. I love details. I always have and always will. Specifically, I love the small and intricate details. Coding (and more generally, computers), let me express my love for details by editing the little details at the finest level. I'm well versed in a variety of programming languages (Rust, Zig, Go, TypeScrypt, Haskell, C, etc) and frameworks (Axum, Tokio, Tauri, Preact, Libp2p, etc). Additionally, I'm a huge extrovert and love working with people.`}),X(`a`,{class:`button`,href:`/Resume.pdf`,target:`_blank`,rel:`noopener noreferrer`,children:`View Resume`})]})})}),X(`section`,{class:`w-full border-t border-line pt-10 sm:pt-12`,children:X(`div`,{class:`w-full`,children:X(`div`,{class:`space-y-8`,children:[X(`div`,{children:X(`h2`,{class:`text-2xl font-semibold tracking-tight sm:text-3xl`,children:`Work Experience`})}),X(`div`,{class:`body-copy space-y-8`,children:[X(`div`,{class:`experience`,children:[X(`h3`,{class:`text-lg leading-snug font-semibold text-ink sm:text-xl`,children:`Brat Haus Grill Cook - Grant's Farm`}),X(`p`,{class:`text-sm font-medium text-muted`,children:`2023 — 2025`}),X(`p`,{children:`Work with a team under pressure to provide quality food to thousands of customers in a timely manner.`})]}),X(`div`,{class:`experience`,children:[X(`h3`,{class:`text-lg leading-snug font-semibold text-ink sm:text-xl`,children:`Sales Associate - Zumiez`}),X(`p`,{class:`text-sm font-medium text-muted`,children:`2025 — 2026`}),X(`p`,{children:`Competitive sales role intended to effectively market to customers and promote teamwork among coworkers.`})]})]})]})})})]})}function lc(){return X(`div`,{class:`page-shell page-section max-w-4xl`,children:X(`section`,{class:`w-full`,children:[X(`h1`,{class:`page-title`,children:`Contact`}),X(`div`,{class:`mt-6`,children:X(`div`,{class:`space-y-8`,children:[X(`p`,{class:`body-copy max-w-2xl`,children:`I currently have NO BUISNESS EMAIL! And I don't feel like leaking my personal one. If you wish to contact me, please do so via the Linkedin profile linked below.`}),X(`h3`,{children:X(`a`,{class:`button button-primary`,target:`_blank`,href:`https://www.linkedin.com/in/logan-briesemeister-a57b842aa`,children:`Linkedin`})})]})})]})})}var Q=Object.values([{id:3,title:`Functional Fixation`,description:`Functional programming and my love for it`,date:`2026-11-16`,html:`<p>Functional programming is a beautiful programming paradigm. It&#39;s main focus is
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
<a href="https://github.com/Logan-010/capsul" target="_blank">capsul</a>, a reliable P2P file
storage system.</p>
<p>To conclude, there&#39;s a LOT of P2P technologies found in the wild, much of it is
easier and more accessible than ever to both developers and users. Long gone are
the days of extremely complicated, DIY, and broken P2P networks developers have
to hand-roll themselves. Instead, they can reach for an already existing
framework or library and just start building. There&#39;s still a long way to go,
but I believe we&#39;re in the golden age of P2P.</p>
`},{id:5,title:`The Jolliest Color`,description:`Generating the color with the most holiday spirit.`,date:`2026-12-21`,html:`<p><sub>This post is a joke. Do not take it seriously.</sub></p>
<p>So, its finally the holiday season. Weather you celebrate Christmas, Hanukkah,
Kwanzaa, or any other December-ish celebration, it&#39;s time to get jolly.</p>
<p>But, how can we even get jolly if we don&#39;t know what to color everything?</p>
<p>Well, I&#39;ve got a solution for you,
<a href="https://github.com/Logan-010/JollyGen" target="_blank">JollyGen</a>! Just pass in your favorite
dataset for holiday spirit and let JollyGen determine the perfect, jolliest,
most amazing color for your holiday! And the best part, JollyGen is faith
agnostic! As long as there&#39;s an image dataset for whatever celebration you want,
JollyGen can pick out the best color for you regardless.</p>
<p>Let&#39;s dive in to some of the code. And yes, I&#39;m using Haskell. Why? Because I
decided to.</p>
<p>JollyGen uses the Bayesian average to determine the perfect jolliest color, and
this is like an average with a preexisting bias and constant. I&#39;m using this as
opposed to a regular average as a regular average would most likely just make a
gray or brown color.</p>
<pre><code class="hljs"><span class="hljs-title">bayesianAverage</span> :: <span class="hljs-type">Word8</span> -&gt; <span class="hljs-type">Double</span> -&gt; <span class="hljs-type">Word64</span> -&gt; <span class="hljs-type">Word64</span> -&gt; <span class="hljs-type">Double</span>
<span class="hljs-title">bayesianAverage</span> expected constant dataPointSum numDataPoints =
  (fromIntegral expected * constant + fromIntegral dataPointSum)
    / (constant + fromIntegral numDataPoints)</code></pre>
<p>For the example, I focused on Christmas since its generally a pretty large
holiday with a lot of images, which means a lot of color to work with. What
color do we generally associate with Christmas? Red (or green, or dark green, or
dark red, take your pick)! So for the <em>bias</em> I&#39;m using the RGB color code (255,
70, 10).</p>
<pre><code class="hljs"><span class="hljs-title">expectedColor</span> :: (<span class="hljs-type">Word8</span>, <span class="hljs-type">Word8</span>, <span class="hljs-type">Word8</span>)
<span class="hljs-title">expectedColor</span> = (<span class="hljs-number">255</span>, <span class="hljs-number">70</span>, <span class="hljs-number">10</span>)</code></pre>
<p>Now, the Bayesian average also needs a constant value. But, this cannot be an
arbitrary number as I&#39;m passing in the sums of an images red green and blue
channels respectively. The constant must be based on how many pixels in total
are being used from ALL images. This can be generated with a simple function,
along with determining how much the result is <em>pulled</em> to the expected color (I
use %20).</p>
<pre><code class="hljs"><span class="hljs-title">expectedInfluence</span> :: <span class="hljs-type">Double</span>
<span class="hljs-title">expectedInfluence</span> = <span class="hljs-number">0.2</span>

<span class="hljs-title">calculateConstant</span> :: <span class="hljs-type">Word64</span> -&gt; <span class="hljs-type">Double</span> -&gt; <span class="hljs-type">Double</span>
<span class="hljs-title">calculateConstant</span> numPixels influence =
  fromIntegral numPixels * influence / (<span class="hljs-number">1</span> - influence)</code></pre>
<p>Great, now that there&#39;s some helper functions for our calculations, it&#39;s time to
work with the actual image pixel data.</p>
<p>There&#39;s a lot of ways to do this, however, what I&#39;ve found to be the simplest
and most efficient, is to spawn a worker task for every image, calculate the
total pixels, then count the red green and blue channels. This worker then
returns these values, and combines it with the global total of values in an
atomic update. Then, after all workers finish, the global total is read and used
to calculate that amazing jolly color.</p>
<p>For the calculated totals, I create a simple data structure of 4 unsigned (there
is no negative numbers in colors or pixel count) 64 bit integers.</p>
<pre><code class="hljs"><span class="hljs-class"><span class="hljs-keyword">data</span> <span class="hljs-type">ColorSum</span></span>
  = <span class="hljs-type">ColorSum</span>
      !<span class="hljs-type">Word64</span>
      !<span class="hljs-type">Word64</span>
      !<span class="hljs-type">Word64</span>
      !<span class="hljs-type">Word64</span>
  <span class="hljs-keyword">deriving</span> (<span class="hljs-type">Show</span>)</code></pre>
<p>It&#39;s trivial to implement <code>Monoid</code> and <code>Semigroup</code> instances, making it even easier
to calculate the global total.</p>
<pre><code class="hljs"><span class="hljs-class"><span class="hljs-keyword">instance</span> <span class="hljs-type">Semigroup</span> <span class="hljs-type">ColorSum</span> <span class="hljs-keyword">where</span></span>
  <span class="hljs-type">ColorSum</span> n r g b &lt;&gt; <span class="hljs-type">ColorSum</span> n&#x27; r&#x27; g&#x27; b&#x27; =
    <span class="hljs-type">ColorSum</span> (n + n&#x27;) (r + r&#x27;) (g + g&#x27;) (b + b&#x27;)
<span class="hljs-class">
<span class="hljs-keyword">instance</span> <span class="hljs-type">Monoid</span> <span class="hljs-type">ColorSum</span> <span class="hljs-keyword">where</span></span>
  mempty = <span class="hljs-type">ColorSum</span> <span class="hljs-number">0</span> <span class="hljs-number">0</span> <span class="hljs-number">0</span> <span class="hljs-number">0</span></code></pre>
<p><sub><code>Semigroup</code> declares that there&#39;s one <em>combine</em> operation between two
values of <code>ColorSum</code>, whereas <code>Monoid</code> declares what an empty value of
<code>ColorSum</code> is (all zeros).</sub></p>
<p>That&#39;s pretty much it on the calculation side, now JollyGen just needs to read
and decode all the images in their own worker tasks, count all the needed
values, and modify the global sum. Then run the final calculation, and done! The
jolliest color.</p>
<pre><code class="hljs"><span class="hljs-comment">-- List the contents of the directory p and capture the result value l.</span>
<span class="hljs-title">listDirectory</span> p &gt;&gt;= \\l -&gt; <span class="hljs-keyword">do</span>
  colorSum &lt;- newMVar mempty
  remaining &lt;- newMVar (length l)
  done &lt;- newEmptyMVar

<span class="hljs-comment">-- For ever entry (image file) in the directory, spawn a worker thread.</span>
<span class="hljs-title">forM_</span> l $ \\v -&gt; <span class="hljs-keyword">do</span>
  <span class="hljs-comment">-- Spawn a worker thread and run the callback after finishing.</span>
  forkFinally
    <span class="hljs-comment">-- What each worker thread runs.</span>
    ( <span class="hljs-keyword">do</span>
        <span class="hljs-comment">-- Decode the image (join path p with image name v).</span>
        image &lt;-
          readImage (p &lt;/&gt; v) &gt;&gt;= \\<span class="hljs-keyword">case</span>
            <span class="hljs-type">Left</span> e -&gt; fail e
            <span class="hljs-type">Right</span> i -&gt; pure i
        <span class="hljs-comment">-- Process the image (count the pixels and color channels).</span>
        cs &lt;- evaluate $ process (convertRGB8 image)
        <span class="hljs-comment">-- Update the global sum by combining it with the current image sum.</span>
        modifyMVar_ colorSum (\\is -&gt; pure (is &lt;&gt; cs))
    )
    $ \\_ -&gt;
      <span class="hljs-comment">-- Track the operations remaining. If none remain, write a value to done.</span>
      modifyMVar_ remaining $ \\n -&gt; <span class="hljs-keyword">do</span>
        when (n == <span class="hljs-number">1</span>) $ putMVar done ()
        pure (n - <span class="hljs-number">1</span>)</code></pre>
<p>Then, the final step, run the calculation and determine the perfect jolliest color.</p>
<pre><code class="hljs"><span class="hljs-comment">-- Read the global sum</span>
<span class="hljs-type">ColorSum</span> px sr sg sb &lt;- readMVar colorSum
<span class="hljs-comment">-- Calculate the constant based on the total number of pixels and influence.</span>
<span class="hljs-title">let</span> cconst = calculateConstant px expectedInfluence
    (er, eg, eb) = expectedColor
    <span class="hljs-comment">-- Calculate the bayesian average of the red green and blue channels.</span>
    (ar, ag, ab) =
      (bayesianAverage er cconst sr px,
      bayesianAverage eg cconst sg px,
      bayesianAverage eb cconst sb px)

<span class="hljs-comment">-- Print the result as hex.</span>
<span class="hljs-title">putStrLn</span> $ rgbToHex (round ar) (round ag) (round ab)</code></pre>
<p><sub>Full code is omitted. View the entire source on the <a href="https://github.com/Logan-010/JollyGen" target="_blank">GitHub page</a>.</sub></p>
<p>Great! Now, what actually is the jolliest color?</p>
<p>Well, for the
<a href="https://huggingface.co/datasets/mlnomad/imnet1k_Christmas_stocking" target="_blank">Christmas image dataset</a>
I found, using the bias color value and influence, the jolliest color is…</p>
<p><code>#9F6552</code>.</p>
<img alt="The most jolly color of them all." src="/blog/the-jolliest-color/jolliest-color.jpg" loading="lazy" /><p>Just seeing this fills me with an insurmountable amount of holiday spirit.</p>
<p>Anyway, that&#39;s all for this blog post. Enjoy the good food, hopefully pleasant
snow, and love your families. Happy Holidays!</p>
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
    <span class="hljs-keyword">for</span> <span class="hljs-number">0.</span>.<span class="hljs-property">infinity</span>:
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
`}]).sort((e,t)=>e.id-t.id);if(new Set(Q.map(e=>e.id)).size!==Q.length)throw Error(`Duplicate blog post IDs`);function uc(){return X(`div`,{class:`page-shell page-section flex max-w-4xl flex-col gap-10 sm:gap-12`,children:[X(`h1`,{class:`page-title`,children:`Blog`}),X(`a`,{class:`button w-fit`,href:`/rss.xml`,target:`_blank`,rel:`noopener noreferrer`,children:`Subscribe via RSS`}),Q.length>0?X(`ul`,{class:`space-y-5`,children:[...Q].reverse().map(e=>X(`li`,{children:X(`a`,{class:`project-card group gap-3 p-6 sm:p-8`,href:`/blog/${e.id}`,children:[X(`h2`,{class:`text-xl font-semibold tracking-tight group-hover:underline underline-offset-4`,children:e.title}),X(`time`,{class:`text-sm text-muted`,dateTime:e.date,children:new Date(`${e.date}T00:00:00Z`).toLocaleDateString(`en-US`,{year:`numeric`,month:`long`,day:`numeric`,timeZone:`UTC`})}),X(`p`,{class:`body-copy`,children:e.description}),X(`span`,{class:`text-sm font-medium`,children:[`Read post `,X(`span`,{"aria-hidden":`true`,children:`→`})]})]})},e.id))}):X(`p`,{class:`body-copy`,children:`No posts yet. Check back soon!`})]})}var dc=`/assets/github-dark-C8LL_u4z.css`;function el(){let{params:e}=sr(),t=Q.find(t=>String(t.id)===e.n);return t?X(`div`,{class:`page-shell page-section max-w-4xl`,children:[X(`link`,{rel:`stylesheet`,href:dc}),X(`a`,{class:`inline-block text-sm font-medium text-muted underline underline-offset-4 hover:text-ink`,href:`/blog`,children:[X(`span`,{"aria-hidden":`true`,children:`← `}),`Back to blog`]}),X(`article`,{class:`mt-8 sm:mt-10`,children:[X(`header`,{class:`mb-8 sm:mb-10`,children:[X(`h1`,{class:`page-title`,children:t.title}),X(`time`,{class:`mt-3 block text-sm text-muted`,dateTime:t.date,children:new Date(`${t.date}T00:00:00Z`).toLocaleDateString(`en-US`,{year:`numeric`,month:`long`,day:`numeric`,timeZone:`UTC`})}),X(`p`,{class:`body-copy mt-5`,children:t.description})]}),X(`div`,{class:`blog-content body-copy`,dangerouslySetInnerHTML:{__html:t.html}})]})]}):X(oc,{})}var tl=`https://Logan-010.github.io`,nl={"/":{title:`Logan Briesemeister`,description:`Explore my developer portfolio`},"/portfolio":{title:`Portfolio | Logan Briesemeister`,description:`See various projects and apps I’ve created`},"/blog":{title:`Blog | Logan Briesemeister`,description:`Read tech/software/computing blog posts by Logan Briesemeister.`},"/about":{title:`About | Logan Briesemeister`,description:`Learn about my background, skills, and work experience.`},"/contact":{title:`Contact | Logan Briesemeister`,description:`Connect with me on social platforms.`}};function rl(e){let t=e.replace(/\/+$/,``)||`/`,n=nl[t],r=Q.find(e=>t===`/blog/${e.id}`);return{title:n?.title??(r?`${r.title} | Logan Briesemeister`:`Page Not Found | Logan Briesemeister`),description:n?.description??r?.description??`The requested page could not be found.`,canonical:n||r?`${tl}${t}`:null,type:r?`article`:`website`,robots:n||r?`index, follow`:`noindex, follow`}}function $(e,t,n){let r=document.head.querySelector(`meta[${e}="${t}"]`);r||((r=document.createElement(`meta`)).setAttribute(e,t),document.head.append(r)),r.content=n}function il(){let{path:e}=or();return function(e,t){var n=ot(3);!V.__s&&sn(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,B.__H.__h.push(n))}(()=>{let t=rl(e);document.title=t.title,$(`name`,`description`,t.description),$(`name`,`robots`,t.robots),$(`property`,`og:title`,t.title),$(`property`,`og:description`,t.description),$(`property`,`og:type`,t.type);let n=document.head.querySelector(`link[rel="canonical"]`);t.canonical?(n||(n=document.createElement(`link`),n.rel=`canonical`,document.head.append(n)),n.href=t.canonical,$(`property`,`og:url`,t.canonical)):(n?.remove(),document.head.querySelector(`meta[property="og:url"]`)?.remove())},[e]),null}function al(){return X(dn,{children:[X(il,{}),X(ic,{}),X(`main`,{class:`flex flex-1 flex-col`,children:X(tr,{children:[X(W,{path:`/`,component:ac}),X(W,{path:`/portfolio`,component:sc}),X(W,{path:`/blog`,component:uc}),X(W,{path:`/blog/:n`,component:el}),X(W,{path:`/about`,component:cc}),X(W,{path:`/contact`,component:lc}),X(W,{default:!0,component:oc})]})})]})}if(typeof window<`u`){let e=document.getElementById(`app`);e&&function(e,t){if(typeof window>`u`)return;let n=document.querySelector(`script[type=isodata]`);t=t||n&&n.parentNode||document.body,!cr&&n?function(e,t){e&&typeof e==`object`&&(e.__u|=32),R(e,t)}(e,t):R(e,t),cr=!0}(X(al,{}),e)}async function ol(e){tc(e.url);let t=rl(new URL(e.url,`https://Logan-010.github.io`).pathname),{html:n}=await function(e,t){return ri(()=>Promise.resolve().then(()=>ls).then(n=>n.default(e,t)),void 0)}(X(al,{})),r=[{type:`meta`,props:{name:`description`,content:t.description}},{type:`meta`,props:{name:`robots`,content:t.robots}},{type:`meta`,props:{property:`og:title`,content:t.title}},{type:`meta`,props:{property:`og:description`,content:t.description}},{type:`meta`,props:{property:`og:type`,content:t.type}}];return t.canonical&&r.push({type:`link`,props:{rel:`canonical`,href:t.canonical}},{type:`meta`,props:{property:`og:url`,content:t.canonical}}),{html:n,links:new Set([`/`,`/portfolio`,`/blog`,`/about`,`/contact`,`/404`,...Q.map(e=>`/blog/${e.id}`)]),head:{lang:`en`,title:t.title,elements:new Set(r)}}}export{al as App,ol as prerender};