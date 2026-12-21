const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Program-g5J93Ihn.js","assets/Program-SEf8RkJV.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l,u,d=Symbol.for(`pv`),f={},p=[],m=/^m(i|n|o|s|text|space)$/,h=Array.isArray,g=p.slice,_=Object.assign;function v(e){e&&e.parentNode&&e.remove()}function y(e,t,n){var r,i,a,o={},s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?g.call(arguments,2):n),b(e,o,r,i,null)}function b(n,r,i,a,o){var s={type:n,props:r,key:i,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:d,__v:o||++t,__i:-1,__u:0};return!o&&e.vnode&&e.vnode(s),s}function x(e){return e.children}function S(e,t){this.props=e,this.context=t,this.__g=0}function C(e,t){if(t==null)return e.__&&C(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!=`function`||e.props.__P?null:C(e)}function w(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),w(e)}function T(t){(8&t.__g||(t.__g|=8,r.push(t),a++))&&i==e.debounceRendering||((i=e.debounceRendering)||queueMicrotask)(E)}function E(){var t,n,s,c,l,u,f,p,m;try{for(n=1;r.length;)r.length>n&&r.sort(o),t=r.shift(),n=r.length,8&t.__g&&(l=c=void 0,u=(l=(s=t).__v).__e,f=[],p=[],(m=s.__P)&&((c=_({constructor:d},l)).__v=l.__v+1,e.vnode&&e.vnode(c),ne(m,c,l,s.__n,m.namespaceURI,32&l.__u?[u]:null,f,u||C(l),32&l.__u,p),c.__v=l.__v,c.__.__k[c.__i]=c,ae(f,c,p),l.__=l.__e=null,c.__e!=u&&w(c)))}finally{(a=r.length)&&(i||queueMicrotask)(E)}}function D(e,t,n,r,i,a,o,s,c,l,u){var d,m,h,g,_,v,y=r.__k||p,b=t.length;for(c=O(n,t,y,c,b),d=0;d<b;d++)(h=n.__k[d])!=null&&(m=~h.__i&&y[h.__i]||f,h.__i=d,v=ne(e,h,m,i,a,o,s,c,l,u),g=h.__e,(m.ref!=h.ref||8&m.__u)&&(m.ref&&se(m.ref,null,h,m),h.ref&&u.push(h.ref,h.__c||g,h)),_||=g,4&h.__u?(c=k(h,c,e,!m.__v),m.__e&&(m.__e=null)):typeof h.type==`function`&&v!==void 0?c=v:g&&(c=g.nextSibling),h.__u&=-21);return n.__e=_,c}function O(e,t,n,r,i){var a,o,s,c,l,u,f,p,m,g=n.length,_=g,v=0,y=0,S=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=S[a]=b(null,o):h(o)?o=S[a]=b(x,{children:o}):o.constructor===d&&o.__b?o=S[a]=b(o.type,o.props,o.key,o.ref,o.__v):S[a]=o,c=a+v,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=j(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?v--:l==c+1?v++:l!=c&&(l>c?v--:v++,y=1)):(~l||(i>g?v--:i<g&&v++),typeof o.type!=`function`&&(o.__u|=4))):S[a]=null;if(y){for(u=[],f=[],a=0;a<i;a++)if((o=S[a])&&16&o.__u){for(v=0,p=u.length;v<p;)u[m=v+p>>1]<o.__i?v=m+1:p=m;u[v]=o.__i,f[a]=v+1}for(v=u.length;a--;)f[a]&&(f[a]==v?v--:S[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=C(s)),ce(s,s));return r}function k(e,t,n,r){var i,a,o,s;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&(i[a].__=e,t=k(i[a],t,n,!1));return t}for(t&&!t.parentNode&&(t=C(e))&&!t.parentNode&&(t=null),o=e.__e,s=t;s&&s.nodeType==8;)s=s.nextSibling;for(o!=s&&(!r&&n.moveBefore&&o.parentNode?n.moveBefore(o,t):n.insertBefore(o,t||null)),t=o;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function A(e,t){return t||=[],e!=null&&typeof e!=`boolean`&&(h(e)?e.some(function(e){A(e,t)}):t.push(e)),t}function j(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function ee(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function M(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||ee(e.style,t);if(n)for(t in n)r&&n[t]==r[t]||ee(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)(e.__e||={})[t]=n,n&&r||(o=u[t]||(u[t]=te(t)),(e.__a||={})[t]=l,a=t!=(t=t.replace(c,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function te(t){return function(n){var r=this.__e;if(r){if(r=r[t],n[s]==null)n[s]=l++;else if(n[s]<this.__a[t])return;return r(e.event?e.event(n):n)}}}function ne(t,n,r,i,a,o,s,c,l,u){var f,m,g,y,b,w,T,E,O,k,A,j,ee,M,te,ne,ae,se,N=n.type;if(n.constructor!==d)return null;128&r.__u&&(l=32&r.__u,f=r.__c.__z)&&(n.__u|=l,m=o=[],f.nodeType==8?c=re(f,o):o.push(f),c=o[0]||c),(f=e.__b)&&f(n);e:if(typeof N==`function`){g=s.length;try{if(E=n.props,O=(f=N.prototype)&&f.render,k=(f=N.contextType)&&i[f.__c],A=f?k?k.props.value:f.__:i,(y=r.__c)?(n.__c=y,2&y.__g&&(y.__g|=1)):(O?n.__c=y=new N(E,A):(n.__c=y=new S(E,A),y.constructor=N,y.render=le),k&&k.sub(y),y.state||(y.state={}),y.__n=i,y.__g|=8,y.__h=[],y.__k=[]),O&&(y.__s||(y.__s=y.state),N.getDerivedStateFromProps&&(y.__s==y.state&&(y.__s=_({},y.__s)),_(y.__s,N.getDerivedStateFromProps(E,y.__s)))),b=y.props,w=y.state,y.__v=n,r.__c){if(E!==b&&O&&!N.getDerivedStateFromProps&&y.componentWillReceiveProps&&y.componentWillReceiveProps(E,A),n.__v==r.__v&&!(8&y.__g)||!(4&y.__g)&&y.shouldComponentUpdate&&!1===y.shouldComponentUpdate(E,y.__s,A)){n.__v!=r.__v&&(y.props=E,y.state=y.__s,y.__g&=-9),n.__e=r.__e,n.__k=r.__k,n.__k.some(function(e){e&&(e.__=n)}),p.push.apply(y.__h,y.__k),y.__k=[],y.__h.length&&s.push(y),c=C(r);break e}y.componentWillUpdate&&y.componentWillUpdate(E,y.__s,A),O&&y.componentDidUpdate&&y.__h.push(function(){y.componentDidUpdate(b,w,T)})}else O&&!N.getDerivedStateFromProps&&y.componentWillMount&&y.componentWillMount(),O&&y.componentDidMount&&y.__h.push(y.componentDidMount);if(y.context=A,y.props=E,y.__P=t,y.__g&=-5,j=e.__r,ee=0,O)y.state=y.__s,y.__g&=-9,j&&j(n),f=y.render(y.props,y.state,y.context),p.push.apply(y.__h,y.__k),y.__k=[];else do y.__g&=-9,j&&j(n),f=y.render(y.props,y.state,y.context),y.state=y.__s;while(8&y.__g&&++ee<25);y.state=y.__s,y.getChildContext&&(i=_({},i,y.getChildContext())),O&&r.__c&&y.getSnapshotBeforeUpdate&&(T=y.getSnapshotBeforeUpdate(b,w)),M=f&&f.type===x&&f.key==null?f.props.children:f,E.__P&&(f=c,a=(t=E.__P).namespaceURI,l=o=null,r.props&&r.props.__P!=t&&(r.__k.some(function(e){e&&ce(e,e)}),r.__k=null),c=r.__k?C(r,0):null),c=D(t,h(M)?M:[M],n,r,i,a,o,s,c,l,u),E.__P&&(n.__e=null,c=f),n.__u&=-161,m&&m.some(v),y.__h.length&&s.push(y),1&y.__g&&(y.__g&=-4)}catch(t){if(s.length=g,n.__v=null,l||o){if(t.then){if(te=0,n.__u|=128|l,o){for(~(ae=o.indexOf(c||void 0))||(ae=o.length);(se=o[ae-1])&&se.nodeType==8;)ae--;for(;ae<o.length;ae++)if(se=o[ae]){if(o[ae]=null,se.nodeType==8){if(se.data.startsWith(`$s`))te++||(ne=se);else if(te&&se.data.startsWith(`/$s`)&&!--te)break}else if(!te)break}}if(!ne){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;ne=c}(f=re(ne=n.__c.__z||(n.__c.__z=ne)))?(n.__e=ne,c=f):n.__e=c,c&&=c.nextSibling}else o&&o.some(v)}else n.__e=r.__e;n.__k||=r.__k||[],t.then||ie(n),e.__e(t,n,r)}}else c=n.__e=oe(r.__e,n,r,i,a,o,s,l,u,t);return(f=e.diffed)&&f(n),c}function re(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function ie(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ie))}function ae(t,n,r){for(var i=0;i<r.length;)se(r[i++],r[i++],r[i++]);e.__c&&e.__c(n,t),t.some(function(n){try{t=n.__h,n.__h=[],t.some(function(e){e.call(n)})}catch(t){e.__e(t,n.__v)}})}function oe(t,n,r,i,a,o,s,c,l,u){var d,p,_,y,b,x,S,w,T,E=r.props||f,O=n.props,k=n.type;if(k==`svg`?a=`http://www.w3.org/2000/svg`:k==`math`?a=`http://www.w3.org/1998/Math/MathML`:a||=`http://www.w3.org/1999/xhtml`,o){for(d=0;d<o.length;d++)if((b=o[d])&&(k?b.localName==k:b.nodeType==3)){t=b,o[d]=null;break}}if(!t){if(w=u.ownerDocument||document,!k)return w.createTextNode(O);t=w.createElementNS(a,k,O.is&&O),c&&=(e.__m&&e.__m(n,o),!1),o=null}if(k){if(u=k==`template`?t.content:t,o=k==`textarea`&&O.defaultValue!=null?null:o&&g.call(u.childNodes),!c&&o)for(E={},d=0;d<t.attributes.length;d++)E[(b=t.attributes[d]).name]=b.value;for(d in E)b=E[d],d==`dangerouslySetInnerHTML`?_=b:d==`children`||d in O||d==`value`&&`defaultValue`in O||d==`checked`&&`defaultChecked`in O||M(t,d,null,b,a);for(d in T=1&r.__u,O)b=O[d],d==`children`?y=b:d==`dangerouslySetInnerHTML`?p=b:d==`value`?x=b:d==`checked`?S=b:c&&typeof b!=`function`||!(E[d]!==b||T&&b!=null)||M(t,d,b,E[d],a);p?(c||_&&(p.__html==_.__html||p.__html==t.innerHTML)||(t.innerHTML=p.__html),n.__k=[]):(_&&(t.textContent=``),(k==`foreignObject`||a==`http://www.w3.org/1998/Math/MathML`&&m.test(k))&&(a=`http://www.w3.org/1999/xhtml`),D(u,h(y)?y:[y],n,r,i,a,o,s,o?o[0]:r.__k&&C(r,0),c,l),o&&o.some(v)),c&&k!=`textarea`||(d=`value`,k==`progress`&&x==null?t.removeAttribute(d):x==null||x===t[d]&&(k!=`progress`||x)||M(t,d,x,E[d],a),d=`checked`,S!=null&&S!=t[d]&&M(t,d,S,E[d],a))}else E===O||c&&t.data==O||(t.data=O);return t}function se(t,n,r,i){try{typeof t==`function`?n?n.__x=t(n)||1:(i&&=i.__c||i.__e)&&(n=i.__x)&&(i.__x=null,typeof n==`function`?n():t(null)):t.current=n}catch(t){e.__e(t,r)}}function ce(t,n,r){var i,a,o,s;if(e.unmount&&e.unmount(t),!(i=t.ref)||i.current&&i.current!=t.__e||se(i,null,n,t),i=t.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(t){e.__e(t,n)}i.__P=i.__n=null}if(i=t.__k)for(s=0;s<i.length;s++)i[s]&&ce(i[s],n,typeof t.type!=`function`||r&&!t.props.__P);!r&&(i=t.__c)&&(i=i.__z)&&(a=re(i,o=[]))&&(i==t.__e&&o.some(v),v(a),v(i)),(i=t.__e)&&(r||v(i),i.__e&&(i.__e=null)),t.__e=t.__c=t.__=null}function le(e,t,n){return this.constructor(e,n)}e={__e:function(e,t,n,r){for(var i,o,s;t=t.__;)if((i=t.__c)&&!(1&i.__g)){i.__g|=4;try{if((s=(o=i.constructor)&&o.getDerivedStateFromError)&&i.setState(o.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),s=1),s&&8&i.__g)return void(i.__g|=2)}catch(t){e=t}}throw a=0,e}},t=0,n=function(e){return e!=null&&e.constructor===d},S.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=_({},this.state)),typeof e==`function`&&(e=e(_({},n),this.props)),e&&(_(n,e),this.__v&&(t&&this.__k.push(t),T(this)))},S.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),T(this))},S.prototype.render=x,r=[],a=0,o=function(e,t){return e.__v.__b-t.__v.__b},s=Symbol(),c=/(PointerCapture)$|Capture$/i,l=0,u={};var N,ue,de,fe,pe=Object.is,me=0,he=[],ge=[],_e=e,ve=_e.__b,ye=_e.__r,be=_e.diffed,xe=_e.__c,Se=_e.unmount,Ce=_e.__;function we(e,t){_e.__h&&_e.__h(ue,e,me||t),me=0;var n=ue.__H||(ue.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function P(e){return me=1,Te(st,e)}function Te(e,t,n){var r=we(N++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):st(void 0,t),function(e){var t=r.__N?r.__N[0]:r.__[0],n=r.t(t,e);pe(t,n)||(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=ue,!ue.__f)){ue.__f=!0;var i=ue.shouldComponentUpdate;ue.shouldComponentUpdate=function(e,t,n){var r=this.__H;if(!r)return!0;var a=!1,o=this.props!=e;if(r.__.some(function(e){e.__N&&(a=!0,pe(e.__[0],e.__N[0])||(o=!0))}),i){var s=i.call(this,e,t,n);return a?s||o:s}return!a||o}}return r.__}function F(e,t){var n=we(N++,3);!_e.__s&&ot(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,ue.__H.__h.push(n))}function Ee(e,t){var n=we(N++,4);!_e.__s&&ot(n.__H,t)&&(n.__P=!1,n.__=e,n.u=t,ue.__h.push(n))}function I(e){return me=5,et(function(){return{current:e}},[])}function et(e,t){var n=we(N++,7);return ot(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function L(){var e;do{for(;e=ge.shift();)try{it(e)}catch(t){_e.__e(t,{__:(e=e.__P)&&e.__v})}for(;e=he.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(it),t.__h.some(at),t.__h=[]}catch(n){t.__h=[],_e.__e(n,e.__v)}}}while(ge.length)}_e.__b=function(e){ue=null,ve&&ve(e)},_e.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Ce&&Ce(e,t)},_e.__r=function(e){ye&&ye(e),N=0;var t=(ue=e.__c).__H;t&&(de==ue?ue.__h=[]:(t.__h.some(it),t.__h.some(at),N=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),de=ue},_e.diffed=function(e){be&&be(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&rt(he.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),de=ue=null},_e.__c=function(e,t){t.some(function(e){try{e.__h.some(it),e.__h=e.__h.filter(function(e){return!e.__||at(e)})}catch(t){e.__h=[function(){throw t}]}}),xe&&xe(e,t)},_e.unmount=function(e){Se&&Se(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,rt(ge.push(r))}else it(r)}catch(e){t=e}}),r.__H=void 0,t&&_e.__e(t,r.__v))};var tt=typeof requestAnimationFrame==`function`;function nt(e){var t,n=function(){clearTimeout(r),tt&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);tt&&(t=requestAnimationFrame(n))}function rt(e){e!=1&&fe==_e.requestAnimationFrame||((fe=_e.requestAnimationFrame)||nt)(L)}function it(e){var t=ue,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),ue=t}function at(e){var t=ue;e.__c=e.__(),ue=t}function ot(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!pe(t,e[n])})}function st(e,t){return typeof t==`function`?t(e):t}var ct=class extends Error{};async function lt(e,t,n){let r;try{r=await fetch(t,{method:e,headers:n===void 0?void 0:{"Content-Type":`application/json`},body:n===void 0?void 0:JSON.stringify(n)})}catch{throw new ct(`The Island Studio server is not answering. Is it still running?`)}if(!r.ok){let e=`${r.status} ${r.statusText}`;try{let t=await r.json();t?.detail&&(e=typeof t.detail==`string`?t.detail:JSON.stringify(t.detail))}catch{}throw new ct(e)}return(r.headers.get(`content-type`)??``).includes(`json`)?r.json():r.arrayBuffer()}var R={get:e=>lt(`GET`,e),post:(e,t={})=>lt(`POST`,e,t),put:(e,t)=>lt(`PUT`,e,t),del:e=>lt(`DELETE`,e),binary:e=>lt(`GET`,e)},ut=Symbol.for(`preact-signals`);function dt(){if(_t>1)_t--;else{var e,t=!1;for((function(){var e=xt;for(xt=void 0;e!==void 0;){var t=e.S;if(t.v===e.v)for(var n=t.t;n!==void 0;n=n.x)n.i===e.i&&(n.i=t.i);e=e.o}})();gt!==void 0;){var n=gt;for(gt=void 0,vt++;n!==void 0;){var r=n.u;if(n.u=void 0,n.f&=-3,!(8&n.f)&&Tt(n))try{n.c()}catch(n){t||=(e=n,!0)}n=r}}if(vt=0,_t--,t)throw e}}function ft(e){if(_t>0)return e();bt=++yt,_t++;try{return e()}finally{dt()}}var pt,mt=void 0;function ht(e){var t=mt,n=pt;pt=mt=void 0;try{return e()}finally{mt=t,pt=n}}var gt=void 0,_t=0,vt=0,yt=0,bt=0,xt=void 0,St=0;function Ct(e){if(mt!==void 0){var t=e.n;if(t===void 0||t.t!==mt)return t={i:0,S:e,p:mt.s,n:void 0,t:mt,e:void 0,x:void 0,r:t},mt.s!==void 0&&(mt.s.n=t),mt.s=t,e.n=t,32&mt.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=mt.s,t.n=void 0,mt.s.n=t,mt.s=t),t}}function wt(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}wt.prototype.brand=ut,wt.prototype.h=function(){return!0},wt.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n===void 0?ht(function(){var e;(e=t.W)==null||e.call(t)}):n.e=e)},wt.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&ht(function(){var e;(e=t.Z)==null||e.call(t)}))}},wt.prototype.subscribe=function(e){var t=this;return cn(function(){var n=t.value;ht(function(){return e(n)})},{name:`sub`})},wt.prototype.valueOf=function(){return this.value},wt.prototype.toString=function(){return this.value+``},wt.prototype.toJSON=function(){return this.value},wt.prototype.peek=function(){var e=this;return ht(function(){return e.value})},Object.defineProperty(wt.prototype,"value",{get:function(){var e=Ct(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(vt>100)throw Error(`Cycle detected`);{let e=this;_t!==0&&vt===0&&e.l!==bt&&(e.l=bt,xt={S:e,v:e.v,i:e.i,o:xt})}this.v=e,this.i++,St++,_t++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{dt()}}}});function z(e,t){return new wt(e,t)}function Tt(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function Et(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function en(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function tn(e,t){wt.call(this,void 0,t),this.x=e,this.s=void 0,this.g=St-1,this.f=4}tn.prototype=new wt,tn.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===St))return!0;if(this.g=St,this.f|=1,this.i>0&&!Tt(this))return this.f&=-2,!0;var e=mt;try{Et(this),mt=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(e){this.v=e,this.f|=16,this.i++}return mt=e,en(this),this.f&=-2,!0},tn.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}wt.prototype.S.call(this,e)},tn.prototype.U=function(e){if(this.t!==void 0&&(wt.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}},tn.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}},Object.defineProperty(tn.prototype,"value",{get:function(){if(1&this.f)throw Error(`Cycle detected`);var e=Ct(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function nn(e,t){return new tn(e,t)}function rn(e){var t=e.j;if(e.j=void 0,typeof t==`function`){_t++;var n=mt;mt=void 0;try{t()}catch(t){throw e.f&=-2,e.f|=8,an(e),t}finally{mt=n,dt()}}}function an(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.x=void 0,e.s=void 0,rn(e)}function on(e){if(mt!==this)throw Error(`Out-of-order effect`);en(this),mt=e,this.f&=-2;try{8&this.f&&an(this)}finally{dt()}}function sn(e,t){this.x=e,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=t?.name,pt&&pt.push(this)}sn.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t==`function`&&(this.j=t)}finally{e()}},sn.prototype.S=function(){if(1&this.f)throw Error(`Cycle detected`);this.f|=1,this.f&=-9,rn(this),Et(this),_t++;var e=mt;return mt=this,on.bind(this,e)},sn.prototype.N=function(){2&this.f||(this.f|=2,this.u=gt,gt=this)},sn.prototype.d=function(){this.f|=8,1&this.f||an(this)},sn.prototype.dispose=function(){this.d()};function cn(e,t){var n=new sn(e,t);try{n.c()}catch(e){throw n.d(),e}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var ln,un,dn,fn=typeof window<`u`&&!!window.__PREACT_SIGNALS_DEVTOOLS__,pn=[],mn=[];cn(function(){ln=this.N})();function hn(t,n){e[t]=n.bind(null,e[t]||function(){})}function gn(e){if(dn){var t=dn;dn=void 0,t()}dn=e&&e.S()}function _n(e){var t=this,r=e.data,i=function(e,t){return et(function(){return z(e,t)},[])}(r);i.name=`ReactiveDom`,i.value=r;var a=et(function(){for(var e=t,r=t.__v;r=r.__;)if(r.__c){r.__c.__$f|=4;break}var a=nn(function(){var e=i.value.value;return e===0?0:!0===e?``:e||``}),o=nn(function(){return!Array.isArray(a.value)&&!n(a.value)}),s=cn(function(){if(this.N=Tn,o.value){var t=a.value;e.__v&&e.__v.__e&&e.__v.__e.nodeType===3&&(e.__v.__e.data=t)}}),c=t.__$u.d;return t.__$u.d=function(){s(),c.call(this)},[o,a]},[]),o=a[0],s=a[1];return o.value?s.peek():s.value}_n.displayName=`ReactiveTextNode`,Object.defineProperties(wt.prototype,{constructor:{configurable:!0,value:y(x,null).constructor},type:{configurable:!0,value:_n},props:{configurable:!0,get:function(){var e=this;return{data:{get value(){return e.value}}}}},__b:{configurable:!0,value:1}}),hn(`__b`,function(e,t){if(gn(),un=void 0,typeof t.type==`string`){var n,r=t.props;for(var i in r)if(i!==`children`){var a=r[i];a instanceof wt&&(n||(t.__np=n={}),n[i]=a,r[i]=a.peek())}}e(t)}),hn(`__r`,function(e,t){if(e(t),t.type!==x){gn();var n,r=t.__c;r&&(r.__$f&=-2,(n=r.__$u)===void 0&&(r.__$u=n=function(e,t){var n;return cn(function(){n=this},{name:t}),n.c=e,n}(function(e){return function(){var t;fn&&((t=this.y)==null||t.call(this)),e.__$f|=1,e.setState({})}}(r),typeof t.type==`function`?t.type.displayName||t.type.name:``))),un=r,gn(n)}}),hn(`__e`,function(e,t,n,r){gn(),un=void 0,e(t,n,r)}),hn(`diffed`,function(e,t){gn(),un=void 0;var n;if(typeof t.type==`string`&&(n=t.__e)){var r=t.__np,i=t.props,a=n.U;if(a)for(var o in a){var s=a[o];s===void 0||r&&o in r||(s.d(),a[o]=void 0)}if(r)for(var c in a||(a={},n.U=a),r){var l=a[c],u=r[c];l===void 0?(l=vn(n,c,u,i),a[c]=l):l.o(u,i)}}e(t)});function vn(e,t,n,r){var i=t in e&&e.ownerSVGElement===void 0,a=z(n);return{o:function(e,t){a.value=e,r=t},d:cn(function(){this.N=Tn;var n=a.value.value;r[t]!==n&&(r[t]=n,i?e[t]=n:n!=null&&(!1!==n||t[4]===`-`)?e.setAttribute(t,n):e.removeAttribute(t))})}}hn(`unmount`,function(e,t){if(typeof t.type==`string`){var n=t.__e;if(n){var r=n.U;if(r)for(var i in n.U=void 0,r){var a=r[i];a&&a.d()}}var o=t.__np;if(o){var s=t.props;for(var c in o)s[c]=o[c]}t.__np=void 0}else{var l=t.__c;if(l){l.__$f|=8;var u=l.__$u;u&&(l.__$u=void 0,u.d())}}e(t)}),hn(`__h`,function(e,t,n,r){r<3&&(t.__$f|=2),e(t,n,r)}),S.prototype.shouldComponentUpdate=function(e,t){if(this.__R)return!0;var n=this.__$u,r=n&&n.s!==void 0;for(var i in t)return!0;if(this.__f||typeof this.u==`boolean`&&!0===this.u){var a=2&this.__$f;if(!(r||a||4&this.__$f)||1&this.__$f)return!0}else if(!(r||4&this.__$f)||3&this.__$f)return!0;for(var o in e)if(o!==`__source`&&e[o]!==this.props[o])return!0;for(var s in this.props)if(!(s in e))return!0;return!1};function yn(e,t){var n=I(e);return n.current=e,un.__$f|=4,et(function(){return nn(function(){return n.current()},t)},[])}var bn=typeof requestAnimationFrame>`u`?setTimeout:function(e){var t=function(){clearTimeout(n),cancelAnimationFrame(r),e()},n=setTimeout(t,35),r=requestAnimationFrame(t)},xn=function(e){queueMicrotask(function(){queueMicrotask(e)})};function Sn(){ft(function(){for(var e;e=pn.shift();)ln.call(e)})}function Cn(){pn.push(this)===1&&(e.requestAnimationFrame||bn)(Sn)}function wn(){ft(function(){for(var e;e=mn.shift();)ln.call(e)})}function Tn(){mn.push(this)===1&&(e.requestAnimationFrame||xn)(wn)}function En(e,t){var n=I(e);n.current=e;var r=un;F(function(){return cn(function(){if(this.N=Cn,!(r&&8&r.__$f))return n.current()},t)},[])}var er=z(null),tr=z(!1),nr=z(null),rr=z(`Connecting to Island Studio`),ir=z(!1),ar=z(`hangar`),or=z(null),sr=z(null),cr=z(null),lr=z({}),ur=z(null),dr=z([]),fr=z([]),pr=z(!1),mr=z(null),hr=z({}),gr=z(null),_r=z(null),vr=z(`live`),yr=z(!1),br=z(0),xr=z(`sim`),Sr=z({mode:`stand`,gantry:!1,standsAlone:!0,steers:!1,canJump:!1,jumping:!1,playing:!0,policy:``,tilt:0,t:0,message:``}),Cr={frame:null,frameAt:0};nn(()=>nr.value?.joints.filter(e=>e.motor)??[]);var wr=nn(()=>{let e=nr.value?.robot;if(!e)return[];let t=new Set([e.id,...e.aliases??[]]);return fr.value.filter(e=>t.has(e.robot))}),Tr=z({});function B(e,t=`info`){let n=/[.!?…]$/.test(e.trim())?e.trim():`${e.trim()}.`;_r.value={text:n,tone:t};let r=_r.value;window.setTimeout(()=>{_r.value===r&&(_r.value=null)},Math.max(t===`error`?7e3:3500,n.length*60))}function Er(e,t){let n=hr.value[e]??{history:[],codesignHistory:[]};hr.value={...hr.value,[e]:t(n)}}var ei=null,ti=0,ni=!1;function ri(e){ni=e,ci({type:`view.frames`,on:e})}function ii(){let e=location.protocol===`https:`?`wss`:`ws`;ei=new WebSocket(`${e}://${location.host}/ws?frames=0`),ei.onopen=()=>{ir.value=!0,ni&&ri(!0),ti=0},ei.onclose=()=>{ir.value=!1,ei=null,ti=Math.min(ti+1,6),window.setTimeout(ii,400*ti)},ei.onmessage=e=>{let t;try{t=JSON.parse(e.data)}catch{return}oi(t)}}var ai=0;function oi(e){switch(e.type){case`frame`:{let t=e;Cr.frame=t,Cr.frameAt=performance.now();let n=performance.now();n-ai>200&&(ai=n,Sr.value={mode:t.mode,gantry:t.gantry,standsAlone:t.stands_alone,steers:t.steers,canJump:t.can_jump,jumping:t.jumping,playing:t.playing,policy:t.policy,tilt:t.tilt,t:t.t,message:t.message});break}case`hello`:e.hardware&&(ur.value=e.hardware),e.robot&&(or.value=String(e.robot));break;case`robot`:Cr.frame=null,or.value=String(e.robot);break;case`hardware`:{let t=e,n=ur.value?.state;ur.value=t,t.state===`fault`&&n&&n!==`fault`&&B(`Motor link fault · ${t.fault??`emergency stop`}. Check the robot independently.`,`error`);break}case`hardware.log`:dr.value=[...dr.value.slice(-199),String(e.line)];break;case`train`:si(String(e.run),e.message);break;case`train.state`:Er(String(e.run),t=>({...t,state:String(e.state)}));break;case`gpu.install`:if(e.done){let t=e.gpu;tr.value=!1,t&&er.value&&(er.value={...er.value,gpu:t}),e.code===0?t?.ready?B(`NVIDIA GPU support installed: new runs train on the ${t.name}.`):B(`NVIDIA GPU support installed, but the GPU cannot be used yet: ${t?.problem??`see runs/gpu-install.log`}`,`error`):B(`Installing GPU support failed: see runs/gpu-install.log`,`error`)}break;case`design`:break;case`evaluation`:{let t=String(e.run),n=e.state;Tr.value={...Tr.value,[t]:{state:n,message:e.message?String(e.message):void 0}},n===`done`&&B(`${t} is tested: see Evaluate for the results.`),n===`error`&&B(`Testing ${t} failed: ${String(e.message)}`,`error`);break}case`error`:B(String(e.message),`error`)}}function si(e,t){switch(t.type){case`progress`:{let n=t;Er(e,e=>{let t=e.history[e.history.length-1],r=t&&t.iteration>=n.iteration?e.history:[...e.history.slice(-4e3),n];return{...e,progress:n,history:r,state:`running`}});break}case`codesign`:{let n=t;Er(e,e=>({...e,codesign:n,codesignHistory:e.codesignHistory.some(e=>e.generation===n.generation)?e.codesignHistory:[...e.codesignHistory,n]}));break}case`swarm`:Er(e,e=>({...e,swarm:t}));break;case`started`:Er(e,e=>({...e,started:t,state:`running`}));break;case`finished`:case`stopped`:Er(e,e=>({...e,state:t.type}));break;case`error`:Er(e,e=>({...e,state:`error`,error:String(t.message)})),B(`Training ${e} stopped with an error: ${String(t.message)}`,`error`)}}function ci(e){ei?.readyState===WebSocket.OPEN?ei.send(JSON.stringify(e)):B(`Not connected to the Island Studio server: reconnecting. Try again in a moment.`,`error`)}var li={forward:.4,back:-.25,side:.2,turn:.6,run:1.5};function ui(){let e=Sr.value;return e.mode===`policy`?e.steers?null:`${e.policy} does not take steering: watch a walk or walk-and-run policy to drive it with W A S D.`:`To steer, watch a walking policy first: Train, pick a walk or walk-and-run run, Watch policy.`}function di(){let e=Sr.value;return e.mode===`policy`?e.canJump?e.jumping?`Already jumping: wait for it to land.`:null:`${e.policy} never learned to jump: watch a jump policy to jump.`:`To jump, watch a jump policy first: Train, pick a jump run, Watch policy.`}function fi(){let e=di();e?B(e):ci({type:`sim.jump`})}function pi(){let e=mr.value;return e?hr.value[e]?.swarm?null:hr.value[e]?.state===`running`||fr.value.some(t=>t.name===e&&t.running)?`The practice robots appear after the first round of practice.`:`Practice robots show while a run trains: continue ${e} or start a run in Train.`:`Start or pick a training run in Train to watch its practice robots.`}var mi=`island:release-controls`;function hi(){ci({type:`hw.estop`}),window.dispatchEvent(new Event(mi));let e=ur.value?.state??`disconnected`;e===`disconnected`?B(`The direct motor link is offline. E-stop cannot stop separate Jetson processes.`):e===`fault`&&B(`The direct motor link reports a fault. Check the robot independently.`)}var gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vi=1e3,yi=1001,bi=1002,xi=1003,Si=1004,Ci=1005,wi=1006,Ti=1007,Ei=1008,ea=1009,ta=1010,na=1011,ra=1012,ia=1013,aa=1014,oa=1015,sa=1016,ca=1017,la=1018,ua=1020,da=35902,fa=35899,pa=1021,ma=1022,ha=1023,ga=1026,_a=1027,va=1028,ya=1029,ba=1030,xa=1031,Sa=1033,Ca=33776,wa=33777,Ta=33778,Ea=33779,eo=35840,to=35841,no=35842,ro=35843,io=36196,ao=37492,oo=37496,so=37488,co=37489,lo=37490,uo=37491,fo=37808,po=37809,mo=37810,ho=37811,go=37812,_o=37813,vo=37814,yo=37815,bo=37816,xo=37817,So=37818,Co=37819,wo=37820,To=37821,Eo=36492,es=36494,ts=36495,ns=36283,rs=36284,is=36285,as=36286,os=2300,ss=2301,cs=2302,ls=2303,us=2400,ds=2401,fs=2402,ps=3200,ms=`srgb`,hs=`srgb-linear`,gs=`linear`,_s=`srgb`,vs=7680,ys=35044,bs=35048,xs=2e3;function Ss(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Cs(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ws(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ts(){let e=ws(`canvas`);return e.style.display=`block`,e}var Es={};function ec(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tc(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=tc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=tc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nc(...e){let t=e.join(` `);t in Es||(Es[t]=!0,V(...e))}function rc(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ic={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ac=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},oc=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sc=1234567,cc=Math.PI/180,lc=180/Math.PI;function uc(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(oc[e&255]+oc[e>>8&255]+oc[e>>16&255]+oc[e>>24&255]+`-`+oc[t&255]+oc[t>>8&255]+`-`+oc[t>>16&15|64]+oc[t>>24&255]+`-`+oc[n&63|128]+oc[n>>8&255]+`-`+oc[n>>16&255]+oc[n>>24&255]+oc[r&255]+oc[r>>8&255]+oc[r>>16&255]+oc[r>>24&255]).toLowerCase()}function dc(e,t,n){return Math.max(t,Math.min(n,e))}function fc(e,t){return(e%t+t)%t}function pc(e,t,n){return(1-n)*e+n*t}function mc(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function hc(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gc(e,t){if(t.constructor===Float32Array)return e;let n=hc(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _c(e,t){if(t.constructor===Float32Array)return e;let n=hc(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vc={DEG2RAD:cc,RAD2DEG:lc,generateUUID:uc,clamp:dc,euclideanModulo:fc,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:pc,damp:function(e,t,n,r){return pc(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(fc(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(sc=e);let t=sc+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*cc},radToDeg:function(e){return e*lc},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:mc,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:_c,denormalize:gc},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dc(this.x,e.x,t.x),this.y=dc(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dc(this.x,e,t),this.y=dc(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yc=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dc(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dc(this.x,e.x,t.x),this.y=dc(this.y,e.y,t.y),this.z=dc(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dc(this.x,e,t),this.y=dc(this.y,e,t),this.z=dc(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new W,xc=new yc,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nc(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return nc(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return nc(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new G,Cc=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wc=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tc=function(){let e={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ec(e.r),e.g=Ec(e.g),e.b=Ec(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=el(e.r),e.g=el(e.g),e.b=el(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gs:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hs]:{primaries:t,whitePoint:r,transfer:gs,toXYZ:Cc,fromXYZ:wc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ms},outputColorSpaceConfig:{drawingBufferColorSpace:ms}},[ms]:{primaries:t,whitePoint:r,transfer:_s,toXYZ:Cc,fromXYZ:wc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ms}}}),e}();function Ec(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function el(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tl,nl=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tl===void 0&&(tl=ws(`canvas`)),tl.width=e.width,tl.height=e.height;let t=tl.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tl}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ws(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ec(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ec(t[e]/255)*255):t[e]=Ec(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rl=0,il=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rl++}),this.uuid=uc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(al(r[t].image)):e.push(al(r[t]))}else e=al(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function al(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var ol=0,sl=new W,cl=class e extends ac{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=yi,i=yi,a=wi,o=Ei,s=ha,c=ea,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ol++}),this.uuid=uc(),this.name=``,this.source=new il(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x-=Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case bi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y-=Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case bi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cl.DEFAULT_IMAGE=null,cl.DEFAULT_MAPPING=300,cl.DEFAULT_ANISOTROPY=1;var ll=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dc(this.x,e.x,t.x),this.y=dc(this.y,e.y,t.y),this.z=dc(this.z,e.z,t.z),this.w=dc(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dc(this.x,e,t),this.y=dc(this.y,e,t),this.z=dc(this.z,e,t),this.w=dc(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends ac{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ll(0,0,e,t),this.scissorTest=!1,this.viewport=new ll(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cl({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new il(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dl=class extends ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fl=class extends cl{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xi,this.minFilter=xi,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pl=class extends cl{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xi,this.minFilter=xi,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ml.setFromMatrixColumn(e,0).length(),i=1/ml.setFromMatrixColumn(e,1).length(),a=1/ml.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gl,e,_l)}lookAt(e,t,n){let r=this.elements;return bl.subVectors(e,t),bl.lengthSq()===0&&(bl.z=1),bl.normalize(),vl.crossVectors(n,bl),vl.lengthSq()===0&&(Math.abs(n.z)===1?bl.x+=1e-4:bl.z+=1e-4,bl.normalize(),vl.crossVectors(n,bl)),vl.normalize(),yl.crossVectors(bl,vl),r[0]=vl.x,r[4]=yl.x,r[8]=bl.x,r[1]=vl.y,r[5]=yl.y,r[9]=bl.y,r[2]=vl.z,r[6]=yl.z,r[10]=bl.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ml.set(r[0],r[1],r[2]).length(),o=ml.set(r[4],r[5],r[6]).length(),s=ml.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hl.copy(this);let c=1/a,l=1/o,u=1/s;return hl.elements[0]*=c,hl.elements[1]*=c,hl.elements[2]*=c,hl.elements[4]*=l,hl.elements[5]*=l,hl.elements[6]*=l,hl.elements[8]*=u,hl.elements[9]*=u,hl.elements[10]*=u,t.setFromRotationMatrix(hl),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xs,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xs,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ml=new W,hl=new K,gl=new W(0,0,0),_l=new W(1,1,1),vl=new W,yl=new W,bl=new W,xl=new K,Sl=new yc,Cl=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dc(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dc(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dc(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dc(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dc(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dc(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cl.DEFAULT_ORDER=`XYZ`;var wl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tl=0,El=new W,eu=new yc,tu=new K,nu=new W,ru=new W,iu=new W,au=new yc,ou=new W(1,0,0),su=new W(0,1,0),cu=new W(0,0,1),lu={type:`added`},uu={type:`removed`},du={type:`childadded`,child:null},fu={type:`childremoved`,child:null},pu=class e extends ac{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=uc(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Cl,r=new yc,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new G}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return eu.setFromAxisAngle(e,t),this.quaternion.multiply(eu),this}rotateOnWorldAxis(e,t){return eu.setFromAxisAngle(e,t),this.quaternion.premultiply(eu),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(su,e)}rotateZ(e){return this.rotateOnAxis(cu,e)}translateOnAxis(e,t){return El.copy(e).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(su,e)}translateZ(e){return this.translateOnAxis(cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tu.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nu.copy(e):nu.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ru.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tu.lookAt(ru,nu,this.up):tu.lookAt(nu,ru,this.up),this.quaternion.setFromRotationMatrix(tu),r&&(tu.extractRotation(r.matrixWorld),eu.setFromRotationMatrix(tu),this.quaternion.premultiply(eu.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),du.child=e,this.dispatchEvent(du),du.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uu),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tu.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tu.multiply(e.parent.matrixWorld)),e.applyMatrix4(tu),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),du.child=e,this.dispatchEvent(du),du.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ru,e,iu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ru,au,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};pu.DEFAULT_UP=new W(0,1,0),pu.DEFAULT_MATRIX_AUTO_UPDATE=!0,pu.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mu=class extends pu{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hu={type:`move`},gu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hu)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mu;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_u={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vu={h:0,s:0,l:0},yu={h:0,s:0,l:0};function bu(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ms){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tc.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tc.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tc.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tc.workingColorSpace){if(e=fc(e,1),t=dc(t,0,1),n=dc(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bu(i,r,e+1/3),this.g=bu(i,r,e),this.b=bu(i,r,e-1/3)}return Tc.colorSpaceToWorking(this,r),this}setStyle(e,t=ms){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ms){let n=_u[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ec(e.r),this.g=Ec(e.g),this.b=Ec(e.b),this}copyLinearToSRGB(e){return this.r=el(e.r),this.g=el(e.g),this.b=el(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ms){return Tc.workingToColorSpace(xu.copy(this),e),Math.round(dc(xu.r*255,0,255))*65536+Math.round(dc(xu.g*255,0,255))*256+Math.round(dc(xu.b*255,0,255))}getHexString(e=ms){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tc.workingColorSpace){Tc.workingToColorSpace(xu.copy(this),t);let n=xu.r,r=xu.g,i=xu.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tc.workingColorSpace){return Tc.workingToColorSpace(xu.copy(this),t),e.r=xu.r,e.g=xu.g,e.b=xu.b,e}getStyle(e=ms){Tc.workingToColorSpace(xu.copy(this),e);let t=xu.r,n=xu.g,r=xu.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vu),this.setHSL(vu.h+e,vu.s+t,vu.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vu),e.getHSL(yu);let n=pc(vu.h,yu.h,t),r=pc(vu.s,yu.s,t),i=pc(vu.l,yu.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xu=new q;q.NAMES=_u;var Su=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cu=class extends pu{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cl,this.environmentIntensity=1,this.environmentRotation=new Cl,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wu=new W,Tu=new W,Eu=new W,ed=new W,td=new W,nd=new W,rd=new W,id=new W,ad=new W,od=new W,sd=new ll,cd=new ll,ld=new ll,ud=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wu.subVectors(e,t),r.cross(wu);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wu.subVectors(r,t),Tu.subVectors(n,t),Eu.subVectors(e,t);let a=wu.dot(wu),o=wu.dot(Tu),s=wu.dot(Eu),c=Tu.dot(Tu),l=Tu.dot(Eu),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ed)!==null&&ed.x>=0&&ed.y>=0&&ed.x+ed.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ed)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ed.x),s.addScaledVector(a,ed.y),s.addScaledVector(o,ed.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sd.setScalar(0),cd.setScalar(0),ld.setScalar(0),sd.fromBufferAttribute(e,t),cd.fromBufferAttribute(e,n),ld.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sd,i.x),a.addScaledVector(cd,i.y),a.addScaledVector(ld,i.z),a}static isFrontFacing(e,t,n,r){return wu.subVectors(n,t),Tu.subVectors(e,t),wu.cross(Tu).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wu.subVectors(this.c,this.b),Tu.subVectors(this.a,this.b),wu.cross(Tu).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;td.subVectors(r,n),nd.subVectors(i,n),id.subVectors(e,n);let s=td.dot(id),c=nd.dot(id);if(s<=0&&c<=0)return t.copy(n);ad.subVectors(e,r);let l=td.dot(ad),u=nd.dot(ad);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(td,a);od.subVectors(e,i);let f=td.dot(od),p=nd.dot(od);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nd,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rd.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rd,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(td,a).addScaledVector(nd,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dd=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pd.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pd.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pd):pd.fromBufferAttribute(r,t),pd.applyMatrix4(e.matrixWorld),this.expandByPoint(pd);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),md.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),md.copy(e.boundingBox)),md.applyMatrix4(e.matrixWorld),this.union(md)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pd),pd.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xd),Sd.subVectors(this.max,xd),hd.subVectors(e.a,xd),gd.subVectors(e.b,xd),_d.subVectors(e.c,xd),vd.subVectors(gd,hd),yd.subVectors(_d,gd),bd.subVectors(hd,_d);let t=[0,-vd.z,vd.y,0,-yd.z,yd.y,0,-bd.z,bd.y,vd.z,0,-vd.x,yd.z,0,-yd.x,bd.z,0,-bd.x,-vd.y,vd.x,0,-yd.y,yd.x,0,-bd.y,bd.x,0];return!Td(t,hd,gd,_d,Sd)||(t=[1,0,0,0,1,0,0,0,1],!Td(t,hd,gd,_d,Sd))?!1:(Cd.crossVectors(vd,yd),t=[Cd.x,Cd.y,Cd.z],Td(t,hd,gd,_d,Sd))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pd).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pd).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fd[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fd[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fd[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fd[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fd[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fd[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fd[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fd[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fd)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fd=[new W,new W,new W,new W,new W,new W,new W,new W],pd=new W,md=new dd,hd=new W,gd=new W,_d=new W,vd=new W,yd=new W,bd=new W,xd=new W,Sd=new W,Cd=new W,wd=new W;function Td(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wd.fromArray(e,a);let o=i.x*Math.abs(wd.x)+i.y*Math.abs(wd.y)+i.z*Math.abs(wd.z),s=t.dot(wd),c=n.dot(wd),l=r.dot(wd);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ed=new W,ef=new U,tf=0,nf=class extends ac{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ys,this.updateRanges=[],this.gpuType=oa,this.version=0,this._normalizationScale=e===void 0?void 0:hc(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ef.fromBufferAttribute(this,t),ef.applyMatrix3(e),this.setXY(t,ef.x,ef.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ed.fromBufferAttribute(this,t),Ed.applyMatrix3(e),this.setXYZ(t,Ed.x,Ed.y,Ed.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ed.fromBufferAttribute(this,t),Ed.applyMatrix4(e),this.setXYZ(t,Ed.x,Ed.y,Ed.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ed.fromBufferAttribute(this,t),Ed.applyNormalMatrix(e),this.setXYZ(t,Ed.x,Ed.y,Ed.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ed.fromBufferAttribute(this,t),Ed.transformDirection(e),this.setXYZ(t,Ed.x,Ed.y,Ed.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gc(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_c(e,this.array):Math.round(e*t)}},rf=class extends nf{constructor(e,t,n){super(new Uint16Array(e),t,n)}},af=class extends nf{constructor(e,t,n){super(new Uint32Array(e),t,n)}},of=class extends nf{constructor(e,t,n){super(new Float32Array(e),t,n)}},sf=new dd,cf=new W,lf=new W,uf=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sf.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cf.subVectors(e,this.center);let t=cf.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cf,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cf.copy(e.center).add(lf)),this.expandByPoint(cf.copy(e.center).sub(lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},df=0,ff=new K,pf=new pu,mf=new W,hf=new dd,gf=new dd,_f=new W,vf=class e extends ac{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=uc(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ss(e)?af:rf)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ff.makeRotationFromQuaternion(e),this.applyMatrix4(ff),this}rotateX(e){return ff.makeRotationX(e),this.applyMatrix4(ff),this}rotateY(e){return ff.makeRotationY(e),this.applyMatrix4(ff),this}rotateZ(e){return ff.makeRotationZ(e),this.applyMatrix4(ff),this}translate(e,t,n){return ff.makeTranslation(e,t,n),this.applyMatrix4(ff),this}scale(e,t,n){return ff.makeScale(e,t,n),this.applyMatrix4(ff),this}lookAt(e){return pf.lookAt(e),pf.updateMatrix(),this.applyMatrix4(pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mf).negate(),this.translate(mf.x,mf.y,mf.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new of(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dd);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hf.setFromBufferAttribute(n),this.morphTargetsRelative?(_f.addVectors(this.boundingBox.min,hf.min),this.boundingBox.expandByPoint(_f),_f.addVectors(this.boundingBox.max,hf.max),this.boundingBox.expandByPoint(_f)):(this.boundingBox.expandByPoint(hf.min),this.boundingBox.expandByPoint(hf.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(hf.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gf.setFromBufferAttribute(n),this.morphTargetsRelative?(_f.addVectors(hf.min,gf.min),hf.expandByPoint(_f),_f.addVectors(hf.max,gf.max),hf.expandByPoint(_f)):(hf.expandByPoint(gf.min),hf.expandByPoint(gf.max))}hf.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_f.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_f));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_f.fromBufferAttribute(a,t),o&&(mf.fromBufferAttribute(e,t),_f.add(mf)),r=Math.max(r,n.distanceToSquared(_f))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new nf(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new nf(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_f.fromBufferAttribute(e,t),_f.normalize(),e.setXYZ(t,_f.x,_f.y,_f.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new nf(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yf=new W,bf=new W,xf=new G,Sf=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yf.subVectors(n,t).cross(bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yf),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xf.getNormalMatrix(e),r=this.coplanarPoint(yf).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cf=0,wf=class extends ac{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=uc(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Sf().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Tf=new W,Ef=new W,ep=new W,tp=new W,np=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tf)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tf.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tf.copy(this.origin).addScaledVector(this.direction,t),Tf.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ef.copy(e).add(t).multiplyScalar(.5),ep.copy(t).sub(e).normalize(),tp.copy(this.origin).sub(Ef);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ep),o=tp.dot(this.direction),s=-tp.dot(ep),c=tp.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ef).addScaledVector(ep,d),f}intersectSphere(e,t){if(e.radius<0)return null;Tf.subVectors(e.center,this.origin);let n=Tf.dot(this.direction),r=Tf.dot(Tf)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tf)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,N=ce*se-le*oe,ue=ie*le-ae*ce,de=oe*ae-se*ie;if(r){if(N<0||ue<0||de<0)return null}else if((N<0||ue<0||de<0)&&(N>0||ue>0||de>0))return null;let fe=N+ue+de;if(fe===0)return null;let pe=re*(N*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rp=class extends wf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cl,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ip=new K,ap=new np,op=new uf,sp=new W,cp=new W,lp=new W,up=new W,dp=new W,fp=new W,pp=new W,mp=new W,hp=class extends pu{constructor(e=new vf,t=new rp){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fp.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(dp.fromBufferAttribute(s,e),a?fp.addScaledVector(dp,r):fp.addScaledVector(dp.sub(t),r))}t.add(fp)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),op.copy(n.boundingSphere),op.applyMatrix4(i),ap.copy(e.ray).recast(e.near),op.containsPoint(ap.origin)===!1&&(ap.intersectSphere(op,sp)===null||ap.origin.distanceToSquared(sp)>(e.far-e.near)**2)||(ip.copy(i).invert(),ap.copy(e.ray).applyMatrix4(ip),(n.boundingBox===null||ap.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ap)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_p(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_p(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_p(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_p(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gp(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mp.copy(s),mp.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mp);return c<n.near||c>n.far?null:{distance:c,point:mp.clone(),object:e}}function _p(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,cp),e.getVertexPosition(c,lp),e.getVertexPosition(l,up);let u=gp(e,t,n,r,cp,lp,up,pp);if(u){let e=new W;ud.getBarycoord(pp,cp,lp,up,e),i&&(u.uv=ud.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=ud.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=ud.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};ud.getNormal(cp,lp,up,t.normal),u.face=t,u.barycoord=e}return u}var vp=class extends cl{constructor(e=null,t=1,n=1,r,i,a,o,s,c=xi,l=xi,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yp=class extends nf{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bp=new K,xp=new K,Sp=[],Cp=new dd,wp=new K,Tp=new hp,Ep=new uf,em=class extends hp{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dd),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bp),Cp.copy(e.boundingBox).applyMatrix4(bp),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uf),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bp),Ep.copy(e.boundingSphere).applyMatrix4(bp),this.boundingSphere.union(Ep)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tp.geometry=this.geometry,Tp.material=this.material,Tp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ep.copy(this.boundingSphere),Ep.applyMatrix4(n),e.ray.intersectsSphere(Ep)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bp),xp.multiplyMatrices(n,bp),Tp.matrixWorld=xp,Tp.raycast(e,Sp);for(let e=0,n=Sp.length;e<n;e++){let n=Sp[e];n.instanceId=i,n.object=this,t.push(n)}Sp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vp(new Float32Array(r*this.count),r,this.count,va,oa));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tm=new uf,nm=new U(.5,.5),rm=new W,im=class{constructor(e=new Sf,t=new Sf,n=new Sf,r=new Sf,i=new Sf,a=new Sf){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xs,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tm.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tm.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tm)}intersectsSprite(e){return tm.center.set(0,0,0),tm.radius=.7071067811865476+nm.distanceTo(e.center),tm.applyMatrix4(e.matrixWorld),this.intersectsSphere(tm)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rm.x=r.normal.x>0?e.max.x:e.min.x,rm.y=r.normal.y>0?e.max.y:e.min.y,rm.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rm)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},am=new K,om=class e{constructor(){this.coordinateSystem=xs,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];am.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new im),n[e].setFromProjectionMatrix(am,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new im),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sm=class extends wf{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cm=new W,lm=new W,um=new K,dm=new np,fm=new uf,pm=new W,mm=new W,hm=class extends pu{constructor(e=new vf,t=new sm){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)cm.fromBufferAttribute(t,e-1),lm.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=cm.distanceTo(lm);e.setAttribute(`lineDistance`,new of(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fm.copy(n.boundingSphere),fm.applyMatrix4(r),fm.radius+=i,e.ray.intersectsSphere(fm)===!1)return;um.copy(r).invert(),dm.copy(e.ray).applyMatrix4(um);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=gm(this,e,dm,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=gm(this,e,dm,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=gm(this,e,dm,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=gm(this,e,dm,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gm(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(cm.fromBufferAttribute(s,i),lm.fromBufferAttribute(s,a),n.distanceSqToSegment(cm,lm,pm,mm)>r)return;pm.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(pm);if(!(c<t.near||c>t.far))return{distance:c,point:mm.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var _m=new W,vm=new W,ym=class extends hm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)_m.fromBufferAttribute(t,e),vm.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+_m.distanceTo(vm);e.setAttribute(`lineDistance`,new of(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},bm=class extends hm{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},xm=class extends cl{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sm=class extends cl{constructor(e,t,n=aa,r,i,a,o=xi,s=xi,c,l=ga,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new il(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cm=class extends Sm{constructor(e,t=aa,n=301,r,i,a=xi,o=xi,s,c=ga){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wm=class extends cl{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tm=class e extends vf{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new of(c,3)),this.setAttribute(`normal`,new of(l,3)),this.setAttribute(`uv`,new of(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Em=class e extends vf{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new of(o,3)),this.setAttribute(`normal`,new of(s,3)),this.setAttribute(`uv`,new of(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},eh=class e extends vf{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new of(a,3)),this.setAttribute(`normal`,new of(o,3)),this.setAttribute(`uv`,new of(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},th=class e extends vf{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new of(u,3)),this.setAttribute(`normal`,new of(d,3)),this.setAttribute(`uv`,new of(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nh=class e extends th{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rh=new W,ih=new W,ah=new W,oh=new ud,sh=class extends vf{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(cc*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=oh;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),oh.getNormal(ah),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=oh[c[e]],o=oh[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(ah.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:ah.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;rh.fromBufferAttribute(a,t),ih.fromBufferAttribute(a,n),d.push(rh.x,rh.y,rh.z),d.push(ih.x,ih.y,ih.z)}this.setAttribute(`position`,new of(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ch=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new K;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dc(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dc(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lh=class extends ch{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uh=class extends lh{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function dh(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fh=new W,ph=new W,mh=new dh,hh=new dh,gh=new dh,_h=class extends ch{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ph.subVectors(r[0],r[1]).add(r[0]),c=ph);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(fh.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=fh),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),mh.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),hh.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),gh.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(mh.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),hh.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),gh.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(mh.calc(s),hh.calc(s),gh.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vh(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yh(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function bh(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var xh=class extends ch{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(bh(e,r.x,i.x,a.x,o.x),bh(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sh=class extends ch{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(bh(e,r.x,i.x,a.x,o.x),bh(e,r.y,i.y,a.y,o.y),bh(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ch=class extends ch{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wh=class extends ch{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Th=class extends ch{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(yh(e,r.x,i.x,a.x),yh(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eh=class extends ch{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(yh(e,r.x,i.x,a.x),yh(e,r.y,i.y,a.y),yh(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eg=class extends ch{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(vh(o,s.x,c.x,l.x,u.x),vh(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},tg=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:_h,CubicBezierCurve:xh,CubicBezierCurve3:Sh,EllipseCurve:lh,LineCurve:Ch,LineCurve3:wh,QuadraticBezierCurve:Th,QuadraticBezierCurve3:Eh,SplineCurve:eg}),ng=class extends ch{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new tg[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new tg[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},rg=class extends ng{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ch(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Th(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new xh(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new eg([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new lh(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ig=class extends rg{constructor(e){super(e),this.uuid=uc(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new rg().fromJSON(n))}return this}};function ag(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=og(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=pg(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return cg(a,o,n,s,c,l,0),o}function og(e,t,n,r,i){let a;if(i===u_(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=s_(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=s_(i/r|0,e[i],e[i+1],a);return a&&Eg(a,a.next)&&(c_(a),a=a.next),a}function sg(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Eg(n,n.next)||Tg(n.prev,n,n.next)===0)){if(c_(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function cg(e,t,n,r,i,a,o){if(!e)return;!o&&a&&vg(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ug(e,r,i,a):lg(e))t.push(c.i,e.i,l.i),c_(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=dg(sg(e),t),cg(e,t,n,r,i,a,2)):o===2&&fg(e,t,n,r,i,a):cg(sg(e),t,n,r,i,a,1);break}}}function lg(e){let t=e.prev,n=e,r=e.next;if(Tg(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Cg(i,s,a,c,o,l,m.x,m.y)&&Tg(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ug(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Tg(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=bg(p,m,t,n,r),v=bg(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Cg(s,u,c,d,l,f,y.x,y.y)&&Tg(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Cg(s,u,c,d,l,f,b.x,b.y)&&Tg(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Cg(s,u,c,d,l,f,y.x,y.y)&&Tg(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Cg(s,u,c,d,l,f,b.x,b.y)&&Tg(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function dg(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Eg(r,i)&&e_(r,n,n.next,i)&&i_(r,i)&&i_(i,r)&&(t.push(r.i,n.i,i.i),c_(n),c_(n.next),n=e=i),n=n.next}while(n!==e);return sg(n)}function fg(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&wg(o,e)){let s=o_(o,e);o=sg(o,o.next),s=sg(s,s.next),cg(o,t,n,r,i,a,0),cg(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function pg(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=og(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(xg(o))}i.sort(mg);for(let e=0;e<i.length;e++)n=hg(i[e],n);return n}function mg(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function hg(e,t){let n=gg(e,t);if(!n)return t;let r=o_(n,e);return sg(r,r.next),sg(n,n.next)}function gg(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Eg(e,n))return n;do{if(Eg(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Sg(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);i_(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&_g(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function _g(e,t){return Tg(e.prev,e,t.prev)<0&&Tg(t.next,e,e.next)<0}function vg(e,t,n,r){let i=e;do i.z===0&&(i.z=bg(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,yg(i)}function yg(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function bg(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function xg(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Sg(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Cg(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Sg(e,t,n,r,i,a,o,s)}function wg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!r_(e,t)&&(i_(e,t)&&i_(t,e)&&a_(e,t)&&(Tg(e.prev,e,t.prev)||Tg(e,t.prev,t))||Eg(e,t)&&Tg(e.prev,e,e.next)>0&&Tg(t.prev,t,t.next)>0)}function Tg(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Eg(e,t){return e.x===t.x&&e.y===t.y}function e_(e,t,n,r){let i=n_(Tg(e,t,n)),a=n_(Tg(e,t,r)),o=n_(Tg(n,r,e)),s=n_(Tg(n,r,t));return!!(i!==a&&o!==s||i===0&&t_(e,n,t)||a===0&&t_(e,r,t)||o===0&&t_(n,e,r)||s===0&&t_(n,t,r))}function t_(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function n_(e){return e>0?1:e<0?-1:0}function r_(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&e_(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function i_(e,t){return Tg(e.prev,e,e.next)<0?Tg(e,t,e.next)>=0&&Tg(e,e.prev,t)>=0:Tg(e,t,e.prev)<0||Tg(e,e.next,t)<0}function a_(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function o_(e,t){let n=l_(e.i,e.x,e.y),r=l_(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function s_(e,t,n,r){let i=l_(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function c_(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function l_(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u_(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var d_=class{static triangulate(e,t,n=2){return ag(e,t,n)}},f_=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];p_(e),m_(n,e);let a=e.length;t.forEach(p_);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,m_(n,t[e]);let o=d_.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function p_(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function m_(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var h_=class e extends vf{constructor(e=new ig([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new of(r,3)),this.setAttribute(`uv`,new of(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?g_:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!f_.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];f_.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=f_.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=f_.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);N(o[0]),N(o[1]),N(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);N(s[0]),N(s[1]),N(s[3]),N(s[1]),N(s[2]),N(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function N(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return __(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new tg[i.type]().fromJSON(i)),new e(r,t.options)}},g_={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function __(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var v_=class e extends vf{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new of(p,3)),this.setAttribute(`normal`,new of(m,3)),this.setAttribute(`uv`,new of(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},y_=class e extends vf{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new of(s,3)),this.setAttribute(`normal`,new of(c,3)),this.setAttribute(`uv`,new of(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},b_=class e extends vf{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new of(p,3)),this.setAttribute(`normal`,new of(m,3)),this.setAttribute(`uv`,new of(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},x_=class e extends vf{constructor(e=new Eh(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new of(u,3)),this.setAttribute(`normal`,new of(d,3)),this.setAttribute(`uv`,new of(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new tg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},S_=class extends wf{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new q(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function C_(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(T_(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(T_(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function w_(e){let t={};for(let n=0;n<e.length;n++){let r=C_(e[n]);for(let e in r)t[e]=r[e]}return t}function T_(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function E_(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function e1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tc.workingColorSpace}var t1={clone:C_,merge:w_},n1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,i1=class extends wf{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n1,this.fragmentShader=r1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=C_(e.uniforms),this.uniformsGroups=E_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ll().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},a1=class extends i1{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},o1=class extends wf{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cl,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},s1=class extends wf{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cl,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},c1=class extends wf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ps,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},l1=class extends wf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},u1=class extends sm{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function d1(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function f1(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var p1=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},m1=class extends p1{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:us,endingEnd:us}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ds:i=e,o=2*t-n;break;case fs:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ds:a=e,s=2*n-t;break;case fs:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},h1=class extends p1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},g1=class extends p1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_1=class extends p1{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=b1(n,t,g,y,r);i[p]=v1(x,o,_,b,m)}return i}};function v1(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function y1(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function b1(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=v1(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=y1(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var x1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=d1(t,this.TimeBufferType),this.values=d1(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:d1(e.times,Array),values:d1(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),f1(e.settings)&&(n.settings={inTangents:d1(e.settings.inTangents,Array),outTangents:d1(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new g1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new h1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new m1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case os:t=this.InterpolantFactoryMethodDiscrete;break;case ss:t=this.InterpolantFactoryMethodLinear;break;case cs:t=this.InterpolantFactoryMethodSmooth;break;case ls:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return ss;case this.InterpolantFactoryMethodSmooth:return cs;case this.InterpolantFactoryMethodBezier:return ls}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;f1(this.settings)&&(S1(this.settings.inTangents,e),S1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;f1(this.settings)&&(C1(this.settings.inTangents,e),C1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Cs(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cs,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,f1(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function S1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function C1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}x1.prototype.ValueTypeName=``,x1.prototype.TimeBufferType=Float32Array,x1.prototype.ValueBufferType=Float32Array,x1.prototype.DefaultInterpolation=ss;var w1=class extends x1{constructor(e,t,n){super(e,t,n)}};w1.prototype.ValueTypeName=`bool`,w1.prototype.ValueBufferType=Array,w1.prototype.DefaultInterpolation=os,w1.prototype.InterpolantFactoryMethodLinear=void 0,w1.prototype.InterpolantFactoryMethodSmooth=void 0;var T1=class extends x1{constructor(e,t,n,r){super(e,t,n,r)}};T1.prototype.ValueTypeName=`color`;var E1=class extends x1{constructor(e,t,n,r){super(e,t,n,r)}};E1.prototype.ValueTypeName=`number`;var e0=class extends p1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yc.slerpFlat(i,0,a,c-o,a,c,s);return i}},t0=class extends x1{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new e0(this.times,this.values,this.getValueSize(),e)}};t0.prototype.ValueTypeName=`quaternion`,t0.prototype.InterpolantFactoryMethodSmooth=void 0;var n0=class extends x1{constructor(e,t,n){super(e,t,n)}};n0.prototype.ValueTypeName=`string`,n0.prototype.ValueBufferType=Array,n0.prototype.DefaultInterpolation=os,n0.prototype.InterpolantFactoryMethodLinear=void 0,n0.prototype.InterpolantFactoryMethodSmooth=void 0;var r0=class extends x1{constructor(e,t,n,r){super(e,t,n,r)}};r0.prototype.ValueTypeName=`vector`;var i0=class extends pu{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},a0=class extends i0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pu.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},o0=new K,s0=new W,c0=new W,l0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=ea,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new im,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new ll(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;s0.setFromMatrixPosition(e.matrixWorld),t.position.copy(s0),c0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(c0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){o0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(o0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(o0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},u0=new W,d0=new yc,f0=new W,p0=class extends pu{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=xs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(u0,d0,f0),f0.x===1&&f0.y===1&&f0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(u0,d0,f0.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(u0,d0,f0),f0.x===1&&f0.y===1&&f0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(u0,d0,f0.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},m0=new W,h0=new U,g0=new U,_0=class extends p0{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){m0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(m0.x,m0.y).multiplyScalar(-e/m0.z),m0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(m0.x,m0.y).multiplyScalar(-e/m0.z)}getViewSize(e,t){return this.getViewBounds(e,h0,g0),t.subVectors(g0,h0)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},v0=class extends l0{constructor(){super(new _0(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=lc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},y0=class extends i0{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(pu.DEFAULT_UP),this.updateMatrix(),this.target=new pu,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new v0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},b0=class extends l0{constructor(){super(new _0(90,1,.5,500)),this.isPointLightShadow=!0}},x0=class extends i0{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new b0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},S0=class extends p0{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},C0=class extends l0{constructor(){super(new S0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},w0=class extends i0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pu.DEFAULT_UP),this.updateMatrix(),this.target=new pu,this.shadow=new C0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},T0=-90,E0=1,ev=class extends pu{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _0(T0,E0,e,t);r.layers=this.layers,this.add(r);let i=new _0(T0,E0,e,t);i.layers=this.layers,this.add(i);let a=new _0(T0,E0,e,t);a.layers=this.layers,this.add(a);let o=new _0(T0,E0,e,t);o.layers=this.layers,this.add(o);let s=new _0(T0,E0,e,t);s.layers=this.layers,this.add(s);let c=new _0(T0,E0,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tv=class extends _0{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nv=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=rv.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function rv(){this._document.hidden===!1&&this.reset()}var iv=RegExp(`[\\[\\]\\.:\\/]`,`g`),av=`[^\\[\\]\\.:\\/]`,ov=`((?:WC+[\\/:])*)`.replace(`WC`,av),sv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,av),cv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,av),lv=RegExp(`^`+ov+`([^\\[\\]:\\/]+)?`+sv+cv+`$`),uv=[`material`,`materials`,`bones`,`map`],dv=class{constructor(e,t,n){let r=n||fv.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fv=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(iv,``)}static parseTrackName(e){let t=lv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);uv.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fv.Composite=dv,fv.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fv.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fv.prototype.GetterByBindingType=[fv.prototype._getValue_direct,fv.prototype._getValue_array,fv.prototype._getValue_arrayElement,fv.prototype._getValue_toArray],fv.prototype.SetterByBindingTypeAndVersioning=[[fv.prototype._setValue_direct,fv.prototype._setValue_direct_setNeedsUpdate,fv.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fv.prototype._setValue_array,fv.prototype._setValue_array_setNeedsUpdate,fv.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fv.prototype._setValue_arrayElement,fv.prototype._setValue_arrayElement_setNeedsUpdate,fv.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fv.prototype._setValue_fromArray,fv.prototype._setValue_fromArray_setNeedsUpdate,fv.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new K,mv=class{constructor(e,t,n=0,r=1/0){this.ray=new np(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return pv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pv),this}intersectObject(e,t=!0,n=[]){return gv(e,this,n,t),n.sort(hv),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)gv(e[r],this,n,t);return n.sort(hv),n}};function hv(e,t){return e.distance-t.distance}function gv(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)gv(r[e],t,n,!0)}}var _v=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=dc(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dc(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var vv=new W,yv,bv,xv=class extends pu{constructor(e=new W(0,0,1),t=new W(0,0,0),n=1,r=0xffff00,i=n*.2,a=i*.2){super(),this.type=`ArrowHelper`,yv===void 0&&((yv=new vf).setAttribute(`position`,new of([0,0,0,0,1,0],3)),(bv=new nh(.5,1,5,1)).translate(0,-.5,0)),this.position.copy(t),this.line=new hm(yv,new sm({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new hp(bv,new rp({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,i,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{vv.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(vv,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Sv=class extends ac{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Cv(e,t,n,r){let i=wv(r);switch(n){case pa:return e*t;case va:case ya:return e*t/i.components*i.byteLength;case ba:case xa:return e*t*2/i.components*i.byteLength;case ma:return e*t*3/i.components*i.byteLength;case ha:case Sa:return e*t*4/i.components*i.byteLength;case Ca:case wa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ea:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case to:case ro:return Math.max(e,16)*Math.max(t,8)/4;case eo:case no:return Math.max(e,8)*Math.max(t,8)/2;case io:case ao:case so:case co:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oo:case lo:case uo:case fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _o:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Eo:case es:case ts:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ns:case rs:return Math.ceil(e/4)*Math.ceil(t/4)*8;case is:case as:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function wv(e){switch(e){case ea:case ta:return{byteLength:1,components:1};case ra:case na:case sa:return{byteLength:2,components:1};case ca:case la:return{byteLength:2,components:4};case aa:case ia:case oa:return{byteLength:4,components:1};case da:case fa:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Tv(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ev(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ey={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},ty={basic:{uniforms:w_([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:ey.meshbasic_vert,fragmentShader:ey.meshbasic_frag},lambert:{uniforms:w_([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:ey.meshlambert_vert,fragmentShader:ey.meshlambert_frag},phong:{uniforms:w_([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ey.meshphong_vert,fragmentShader:ey.meshphong_frag},standard:{uniforms:w_([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ey.meshphysical_vert,fragmentShader:ey.meshphysical_frag},toon:{uniforms:w_([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:ey.meshtoon_vert,fragmentShader:ey.meshtoon_frag},matcap:{uniforms:w_([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:ey.meshmatcap_vert,fragmentShader:ey.meshmatcap_frag},points:{uniforms:w_([J.points,J.fog]),vertexShader:ey.points_vert,fragmentShader:ey.points_frag},dashed:{uniforms:w_([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ey.linedashed_vert,fragmentShader:ey.linedashed_frag},depth:{uniforms:w_([J.common,J.displacementmap]),vertexShader:ey.depth_vert,fragmentShader:ey.depth_frag},normal:{uniforms:w_([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:ey.meshnormal_vert,fragmentShader:ey.meshnormal_frag},sprite:{uniforms:w_([J.sprite,J.fog]),vertexShader:ey.sprite_vert,fragmentShader:ey.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ey.background_vert,fragmentShader:ey.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:ey.backgroundCube_vert,fragmentShader:ey.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ey.cube_vert,fragmentShader:ey.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ey.equirect_vert,fragmentShader:ey.equirect_frag},distance:{uniforms:w_([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ey.distance_vert,fragmentShader:ey.distance_frag},shadow:{uniforms:w_([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:ey.shadow_vert,fragmentShader:ey.shadow_frag}};ty.physical={uniforms:w_([ty.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:ey.meshphysical_vert,fragmentShader:ey.meshphysical_frag};var ny={r:0,b:0,g:0},ry=new K,iy=new G;iy.set(-1,0,0,0,1,0,0,0,1);function ay(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(ny,e1(e)),n.buffers.color.setClear(ny.r,ny.g,ny.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new hp(new Tm(1,1,1),new i1({name:`BackgroundCubeMaterial`,uniforms:C_(ty.backgroundCube.uniforms),vertexShader:ty.backgroundCube.vertexShader,fragmentShader:ty.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(iy),l.material.toneMapped=Tc.getTransfer(i.colorSpace)!==_s,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hp(new v_(2,2),new i1({name:`BackgroundMaterial`,uniforms:C_(ty.background.uniforms),vertexShader:ty.background.vertexShader,fragmentShader:ty.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tc.getTransfer(i.colorSpace)!==_s,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function oy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function sy(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cy(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ly(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Sf,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var uy=class extends dl{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Tm(5,5,5),i=new i1({name:`CubemapFromEquirect`,uniforms:C_(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hp(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=wi),new ev(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},dy=256,fy=3,py=20,my=256,hy=16,gy=3,_y=new W,vy=new q,yy=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ev(1,10,null),this._boxMesh=new hp(new Tm(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_y}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vy));let h=new ev(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ey(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ty(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dy,mc(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=by(e,!1,!1),n=Math.log2(e)-fy;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=by(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ey()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ty()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sy(),this._integrationMaterial=Cy());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hy);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gy)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(my*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wy());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function by(e,t,n){return new uy(e,{minFilter:Ei,generateMipmaps:t,type:sa,colorSpace:hs,depthBuffer:n})}function xy(e,t,n){return new i1({name:e,uniforms:t,vertexShader:ey.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sy(){return xy(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${my}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cy(){return xy(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wy(){return xy(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${py}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ty(){return xy(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ey(){return xy(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function e2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new uy(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new yy(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new yy(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function t2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nc(`WebGLRenderer: `+e+` extension not supported.`),t}}}function n2(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?af:rf)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function r2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function i2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function a2(e,t,n){let r=new WeakMap,i=new ll;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fl(h,p,m,u);g.type=oa,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function o2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var s2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function c2(e,t,n,r,i,a){let o=new dl(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vf;u.setAttribute(`position`,new of([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new of([0,2,0,0,2,0],2));let d=new a1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new hp(u,d),p=new S0(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new dl(t,n,{type:sa,depthBuffer:!1,stencilBuffer:!1}),c=new dl(t,n,{type:sa,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Sm(t,n),a===!0&&(l.format=_a,l.type=ua)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tc.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=s2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var l2=new cl,u2=new Sm(1,1),d2=new Cm(1),f2=new fl,p2=new pl,m2=new xm,h2=[],g2=[],_2=new Float32Array(16),v2=new Float32Array(9),y2=new Float32Array(4);function b2(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=h2[i];if(a===void 0&&(a=new Float32Array(i),h2[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function x2(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function S2(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function C2(e,t){let n=g2[t];n===void 0&&(n=new Int32Array(t),g2[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function w2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function T2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(x2(n,t))return;e.uniform2fv(this.addr,t),S2(n,t)}}function E2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(x2(n,t))return;e.uniform3fv(this.addr,t),S2(n,t)}}function e4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(x2(n,t))return;e.uniform4fv(this.addr,t),S2(n,t)}}function t4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(x2(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),S2(n,t)}else{if(x2(n,r))return;y2.set(r),e.uniformMatrix2fv(this.addr,!1,y2),S2(n,r)}}function n4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(x2(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),S2(n,t)}else{if(x2(n,r))return;v2.set(r),e.uniformMatrix3fv(this.addr,!1,v2),S2(n,r)}}function r4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(x2(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),S2(n,t)}else{if(x2(n,r))return;_2.set(r),e.uniformMatrix4fv(this.addr,!1,_2),S2(n,r)}}function i4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function a4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(x2(n,t))return;e.uniform2iv(this.addr,t),S2(n,t)}}function o4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(x2(n,t))return;e.uniform3iv(this.addr,t),S2(n,t)}}function s4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(x2(n,t))return;e.uniform4iv(this.addr,t),S2(n,t)}}function c4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function l4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(x2(n,t))return;e.uniform2uiv(this.addr,t),S2(n,t)}}function u4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(x2(n,t))return;e.uniform3uiv(this.addr,t),S2(n,t)}}function d4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(x2(n,t))return;e.uniform4uiv(this.addr,t),S2(n,t)}}function f4(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function p4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?f4(u2):l2,n.setTexture2D(t||a,i)}function m4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||p2,i)}function h4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?f4(d2):m2,n.setTextureCube(t||a,i)}function g4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||f2,i)}function _4(e){switch(e){case 5126:return w2;case 35664:return T2;case 35665:return E2;case 35666:return e4;case 35674:return t4;case 35675:return n4;case 35676:return r4;case 5124:case 35670:return i4;case 35667:case 35671:return a4;case 35668:case 35672:return o4;case 35669:case 35673:return s4;case 5125:return c4;case 36294:return l4;case 36295:return u4;case 36296:return d4;case 35678:case 36198:case 36298:case 36306:case 35682:return p4;case 35679:case 36299:case 36307:return m4;case 35680:case 36300:case 36308:case 36293:return h4;case 36289:case 36303:case 36311:case 36292:return g4}}function v4(e,t){e.uniform1fv(this.addr,t)}function y4(e,t){let n=b2(t,this.size,2);e.uniform2fv(this.addr,n)}function b4(e,t){let n=b2(t,this.size,3);e.uniform3fv(this.addr,n)}function x4(e,t){let n=b2(t,this.size,4);e.uniform4fv(this.addr,n)}function S4(e,t){let n=b2(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function C4(e,t){let n=b2(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function w4(e,t){let n=b2(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function T4(e,t){e.uniform1iv(this.addr,t)}function E4(e,t){e.uniform2iv(this.addr,t)}function e3(e,t){e.uniform3iv(this.addr,t)}function t3(e,t){e.uniform4iv(this.addr,t)}function n3(e,t){e.uniform1uiv(this.addr,t)}function r3(e,t){e.uniform2uiv(this.addr,t)}function i3(e,t){e.uniform3uiv(this.addr,t)}function a3(e,t){e.uniform4uiv(this.addr,t)}function o3(e,t,n){let r=this.cache,i=t.length,a=C2(n,i),o;x2(r,a)||(e.uniform1iv(this.addr,a),S2(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?f4(u2):l2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s3(e,t,n){let r=this.cache,i=t.length,a=C2(n,i);x2(r,a)||(e.uniform1iv(this.addr,a),S2(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||p2,a[e])}function c3(e,t,n){let r=this.cache,i=t.length,a=C2(n,i),o;x2(r,a)||(e.uniform1iv(this.addr,a),S2(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?f4(d2):m2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function l3(e,t,n){let r=this.cache,i=t.length,a=C2(n,i);x2(r,a)||(e.uniform1iv(this.addr,a),S2(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||f2,a[e])}function u3(e){switch(e){case 5126:return v4;case 35664:return y4;case 35665:return b4;case 35666:return x4;case 35674:return S4;case 35675:return C4;case 35676:return w4;case 5124:case 35670:return T4;case 35667:case 35671:return E4;case 35668:case 35672:return e3;case 35669:case 35673:return t3;case 5125:return n3;case 36294:return r3;case 36295:return i3;case 36296:return a3;case 35678:case 36198:case 36298:case 36306:case 35682:return o3;case 35679:case 36299:case 36307:return s3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return l3}}var d3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_4(t.type)}},f3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u3(t.type)}},p3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m3=/(\w+)(\])?(\[|\.)?/g;function h3(e,t){e.seq.push(t),e.map[t.id]=t}function g3(e,t,n){let r=e.name,i=r.length;for(m3.lastIndex=0;;){let a=m3.exec(r),o=m3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h3(n,l===void 0?new d3(s,e,t):new f3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p3(s),h3(n,e)),n=e}}}var _3=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g3(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function v3(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var y3=37297,b3=0;function x3(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var S3=new G;function C3(e){Tc._getMatrix(S3,Tc.workingColorSpace,e);let t=`mat3( ${S3.elements.map(e=>e.toFixed(4))} )`;switch(Tc.getTransfer(e)){case gs:return[t,`LinearTransferOETF`];case _s:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function w3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+x3(e.getShaderSource(t),r)}return i}var T3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},E3=new W;function e6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function t6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function n6(e){return e!==``}function r6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a6=/^[ \t]*#include +<([\w\d./]+)>/gm;function o6(e){return e.replace(a6,s6)}function s6(e,t){let n=ey[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o6(n)}var c6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l6(e){return e.replace(c6,u6)}function u6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d6(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var f6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p6={302:`ENVMAP_MODE_REFRACTION`},m6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n6).join(`
`),p=e6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n6).join(`
`)).length>0&&(g+=`
`)):(h=[d6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n6).join(`
`),g=[d6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ey.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=T3[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ey.colorspace_pars_fragment,function(e,t){let n=C3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tc.getLuminanceCoefficients(E3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${E3.x.toFixed(4)}, ${E3.y.toFixed(4)}, ${E3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n6).join(`
`)),o=o6(o),o=r6(o,n),o=i6(o,n),s=o6(s),s=r6(s,n),s=i6(s,n),o=l6(o),s=l6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=v3(i,i.VERTEX_SHADER,v),x=v3(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=w3(i,b,`vertex`),n=w3(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _3(i,m),w=t6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,y3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=b3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g6=0,_6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v6(e),t.set(e,n)),n}},v6=class{constructor(e){this.id=g6++,this.code=e,this.usedTimes=0}};function y6(e,t,n,r,i,a){let o=new wl,s=new _6,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ty[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,N=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,P=he&&!!i.diffuseRoughnessMap,Te=ve&&!!i.iridescenceMap,F=ve&&!!i.iridescenceThicknessMap,Ee=ye&&!!i.sheenColorMap,I=ye&&!!i.sheenRoughnessMap,et=!!i.specularMap,L=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=be&&!!i.transmissionMap,rt=be&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let R=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Tc.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?R.length-1:null,envMapSize:ae?R[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:N,emissiveMap:ue,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:P,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:F,sheen:ye,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:L,specularIntensityMap:tt,transmission:be,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:N&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:F&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:L&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Tc.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Tc.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ty[t];n=t1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b6(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x6),r.length>1&&r.sort(t||S6),i.length>1&&i.sort(t||S6)}}}function w6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C6,e.set(t,[i])):n>=r.length?(i=new C6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function E6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var eb=0;function tb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nb(e){let t=new T6,n=E6(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(tb);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=eb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function rb(e){let t=new nb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ib(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rb(e),t.set(n,[a])):r>=i.length?(a=new rb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sb=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],cb=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],lb=new K,ub=new W,db=new W;function fb(e,t,n){let r=new im,i=new U,a=new U,o=new ll,s=new c1,c=new l1,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new i1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:ab,fragmentShader:ob}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new vf;m.setAttribute(`position`,new nf(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new hp(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new dl(i.x,i.y,{format:ba,type:sa,minFilter:wi,magFilter:wi,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Sm(i.x,i.y,oa),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ga,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xi,d.map.depthTexture.magFilter=xi}else l.isPointLight?(d.map=new uy(i.x),d.map.depthTexture=new Cm(i.x,aa)):(d.map=new dl(i.x,i.y),d.map.depthTexture=new Sm(i.x,i.y,aa)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ga,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=wi,d.map.depthTexture.magFilter=wi):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xi,d.map.depthTexture.magFilter=xi);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ub.setFromMatrixPosition(l.matrixWorld),e.position.copy(ub),db.copy(e.position),db.add(sb[t]),e.up.copy(cb[t]),e.lookAt(db),e.updateMatrixWorld(),n.makeTranslation(-ub.x,-ub.y,-ub.z),lb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(lb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new dl(i.x,i.y,{format:ba,type:sa}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pb(e,t){let n=new function(){let t=!1,n=new ll,r=null,i=new ll(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ic[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ll().fromArray(ne),ae=new ll().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let N={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};N[103]=e.MIN,N[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(N[n],N[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function mb(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ws(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gs:Tc.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[vi]:e.REPEAT,[yi]:e.CLAMP_TO_EDGE,[bi]:e.MIRRORED_REPEAT},oe={[xi]:e.NEAREST,[Si]:e.NEAREST_MIPMAP_NEAREST,[Ci]:e.NEAREST_MIPMAP_LINEAR,[wi]:e.LINEAR,[Ti]:e.LINEAR_MIPMAP_NEAREST,[Ei]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function N(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=N(n.start,r.width,4),c=N(t.start,r.width,4);n.start<=i+1&&a===c&&N(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Tc.getPrimaries(Tc.workingColorSpace),r=o.colorSpace===``?null:Tc.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=be(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===_a,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Cv(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Cv(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Tc.getPrimaries(Tc.workingColorSpace),r=o.colorSpace===``?null:Tc.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===_a,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tc.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function hb(e,t){return{convert:function(n,r=``){let i,a=Tc.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new i1({vertexShader:gb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hp(new v_(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yb=class extends ac{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new vb,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new _0;T.viewport=new ll;let E=new _0;E.viewport=new ll;let D=[T,E],O=new tv,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new gu,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new gu,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new gu,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_a:ga,a=_.stencil?ua:aa);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new dl(d.textureWidth,d.textureHeight,{format:ha,type:ea,depthTexture:new Sm(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new dl(f.framebufferWidth,f.framebufferHeight,{format:ha,type:ea,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lc*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new Tv;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new _0,o.layers.enable(n),o.viewport=new ll,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new wm,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},bb=new K,xb=new G;xb.set(-1,0,0,0,1,0,0,0,1);function Sb(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xb),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,e1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function Cb(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tb=null;function Eb(){return Tb===null&&(Tb=new vp(wb,16,16,ba,sa),Tb.name=`DFG_LUT`,Tb.minFilter=wi,Tb.magFilter=wi,Tb.wrapS=yi,Tb.wrapT=yi,Tb.generateMipmaps=!1,Tb.needsUpdate=!0),Tb}var e8=class{constructor(e={}){let{canvas:t=Ts(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ea}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Sa,xa,ya]),g=new Set([ea,aa,ra,ua,ca,la]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ms;let j=0,ee=0,M=null,te=-1,ne=null,re=new ll,ie=new ll,ae=null,oe=new q(0),se=0,ce=t.width,le=t.height,N=1,ue=null,de=null,fe=new ll(0,0,ce,le),pe=new ll(0,0,ce,le),me=!1,he=new im,ge=new om,_e=!1,ve=!1,ye=new K,be=new W,xe=new ll,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?N:1}let P=n;function Te(e,n){return t.getContext(e,n)}let F,Ee,I,et,L,tt,nt,rt,it,at,ot,st,ct,lt,R,ut,dt,ft,pt,mt,ht,gt,_t;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,bt,!1),t.addEventListener(`webglcontextrestored`,xt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),P===null){let t=`webgl2`;if((P=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}vt()}catch(e){throw t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),H(`WebGLRenderer: `+e.message),e}function vt(){F=new t2(P),F.init(),ht=new hb(P,F),Ee=new cy(P,F,e,ht),I=new pb(P,F),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),et=new i2(P),L=new b6,tt=new mb(P,F,I,L,Ee,ht,et),nt=new e2(T),rt=new Ev(P),gt=new oy(P,rt),it=new n2(P,rt,et,gt),at=new o2(P,it,rt,gt,et),ft=new a2(P,Ee,tt),R=new ly(L),ot=new y6(T,nt,F,Ee,gt,R),st=new Sb(T,L),ct=new w6,lt=new ib(F),dt=new ay(T,nt,I,at,p,s),ut=new fb(T,at,Ee),_t=new Cb(P,et,Ee,I),pt=new sy(P,F,et),mt=new r2(P,F,et),et.programs=ot.programs,T.capabilities=Ee,T.extensions=F,T.properties=L,T.renderLists=ct,T.shadowMap=ut,T.state=I,T.info=et}m!==1009&&(w=new c2(m,t.width,t.height,o,r,i));let yt=new yb(T,P);this.xr=yt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=F.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=F.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(e){e!==void 0&&(N=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){yt.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*N),t.height=Math.floor(n*N),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*N,le*N).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,N=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.viewport(re.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),I.scissor(ie.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){I.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=dt.getClearColor(),r=dt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),dt.dispose(),ct.dispose(),lt.dispose(),tt.dispose(),L.dispose(),nt.dispose(),at.dispose(),it.dispose(),gt.dispose(),_t.dispose(),ot.dispose(),yt.dispose(),yt.removeEventListener(`sessionstart`,Tt),yt.removeEventListener(`sessionend`,Et),en.stop()};function bt(e){e.preventDefault(),ec(`WebGLRenderer: Context Lost.`),E=!0}function xt(){ec(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=ut.enabled,n=ut.autoUpdate,r=ut.needsUpdate,i=ut.type;vt(),et.autoReset=e,ut.enabled=t,ut.autoUpdate=n,ut.needsUpdate=r,ut.type=i}function St(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ct(e){let t=e.target;t.removeEventListener(`dispose`,Ct),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial&&ot.releaseShaderCache(e))})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=fn(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gt.setup(i,r,s,n,c);let h,g=pt;if(c!==null&&(h=rt.get(c),(g=mt).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(F.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function wt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&R.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=R.init(this.clippingPlanes,ve))===!0&&R.setGlobalState(this.clippingPlanes,t),D!==null&&ut.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wt(o,n,t,e),r.add(o)}else wt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}F.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let z=null;function Tt(){en.stop()}function Et(){en.start()}let en=new Tv;en.setAnimationLoop(function(e){z&&z(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){z=e,yt.setAnimationLoop(e),e===null?en.stop():en.start()},yt.addEventListener(`sessionstart`,Tt),yt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=yt.enabled===!0&&yt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(t),t=yt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=tt.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,xs,t.reversedDepth),ve=this.localClippingEnabled,_e=R.init(this.clippingPlanes,ve),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Ce=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1)&&dt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&R.beginShadows();let i=x.state.shadowsArray;if(ut.render(i,e,t),_e===!0&&R.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);Ce&&dt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),Ce&&dt.render(e),nn(b,e,t)}M!==null&&ee===0&&(tt.updateMultisampleRenderTarget(M),tt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),gt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],tt.setTextureUnits(x.state.textureUnits),_e===!0&&R.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&R.setGlobalState(T.clippingPlanes,n),r&&I.viewport(re.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=F.has(`EXT_color_buffer_half_float`)||F.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new dl(1,1,{generateMipmaps:!0,type:e?sa:ea,minFilter:Ei,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tc.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&dt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&R.setGlobalState(T.clippingPlanes,r),an(e,n,r),tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a),F.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=Se);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=R.uniform),dn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function un(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_3.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fn(e,t,n,r,i){t.isScene!==!0&&(t=Se),tt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Tc.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;R.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==R.numPlanes||v.numIntersection!==R.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ln(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,tt),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,tt),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,tt),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,tt)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,tt))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,tt),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,tt),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,tt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ft.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Eb()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&pn(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,N,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}_3.upload(P,un(v),j,tt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_3.upload(P,un(v),j,tt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,w),_t.bind(n,w)}}return w}function pn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,I.viewport(re),I.scissor(ie),I.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)tt.setupRenderTarget(e);else if(o.__hasExternalTextures)tt.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);tt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&tt.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(N).floor(),ie.copy(pe).multiplyScalar(N).floor(),ae=me;if(n!==0&&(r=O),I.bindFramebuffer(P.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(re),I.scissor(ie),I.setScissorTest(ae),i){let r=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1};function mn(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=mn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ht.convert(c),ht.convert(l),a)}finally{let e=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=mn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ht.convert(l),ht.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rc(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;tt.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ht.convert(t.format),_=ht.convert(t.type),v;t.isData3DTexture?(tt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(tt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(tt.setTexture2D(t,0),v=P.TEXTURE_2D),I.activeTexture(P.TEXTURE0),I.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(P.UNPACK_ROW_LENGTH),b=I.getParameter(P.UNPACK_IMAGE_HEIGHT),x=I.getParameter(P.UNPACK_SKIP_PIXELS),S=I.getParameter(P.UNPACK_SKIP_ROWS),C=I.getParameter(P.UNPACK_SKIP_IMAGES);I.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(P.UNPACK_SKIP_PIXELS,l),I.pixelStorei(P.UNPACK_SKIP_ROWS,u),I.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(P.READ_FRAMEBUFFER,k),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(P.UNPACK_ROW_LENGTH,y),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(P.UNPACK_SKIP_PIXELS,x),I.pixelStorei(P.UNPACK_SKIP_ROWS,S),I.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&tt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?tt.setTextureCube(e,0):e.isData3DTexture?tt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?tt.setTexture2DArray(e,0):tt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tc._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tc._getUnpackColorSpace()}};function t8(e,t=Math.PI/3){let n=e.index?e.toNonIndexed():e,r=n.attributes.position,i=r.count,a;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)a=r.array;else{a=new Float64Array(i*3);for(let e=0;e<i;e++)a[3*e+0]=r.getX(e),a[3*e+1]=r.getY(e),a[3*e+2]=r.getZ(e)}let o=Math.cos(t),s=(1+1e-10)*100,c=i/3,l=new Float64Array(c*3);for(let e=0;e<c;e++){let t=9*e,n=a[t+0],r=a[t+1],i=a[t+2],o=a[t+3],s=a[t+4],c=a[t+5],u=a[t+6],d=a[t+7],f=a[t+8],p=u-o,m=d-s,h=f-c,g=n-o,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);l[3*e+0]=y*S,l[3*e+1]=b*S,l[3*e+2]=x*S}let u=new Int32Array(i),d=new Float64Array(i*3),f=1;for(;f<i*2;)f<<=1;let p=f-1,m=new Int32Array(f),h=0;for(let e=0;e<i;e++){let t=3*e,n=Math.trunc(a[t+0]*s),r=Math.trunc(a[t+1]*s),i=Math.trunc(a[t+2]*s),o=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&p;for(;;){let t=m[o];if(t===0){let t=3*h;d[t+0]=n,d[t+1]=r,d[t+2]=i,m[o]=h+1,u[e]=h++;break}let a=3*(t-1);if(d[a+0]===n&&d[a+1]===r&&d[a+2]===i){u[e]=t-1;break}o=o+1&p}}let g=new Int32Array(h+1);for(let e=0;e<i;e++)g[u[e]+1]++;for(let e=0;e<h;e++)g[e+1]+=g[e];let _=new Int32Array(i),v=g.slice(0,h);for(let e=0;e<c;e++){let t=3*e;_[v[u[t+0]]++]=e,_[v[u[t+1]]++]=e,_[v[u[t+2]]++]=e}let y=new Float32Array(i*3);for(let e=0;e<c;e++){let t=3*e,n=l[t+0],r=l[t+1],i=l[t+2];for(let e=0;e<3;e++){let a=t+e,s=u[a],c=0,d=0,f=0;for(let e=g[s],t=g[s+1];e<t;e++){let t=3*_[e],a=l[t+0],s=l[t+1],u=l[t+2];n*a+r*s+i*u>o&&(c+=a,d+=s,f+=u)}let p=1/(Math.sqrt(c*c+d*d+f*f)||1);y[3*a+0]=c*p,y[3*a+1]=d*p,y[3*a+2]=f*p}}return n.setAttribute(`normal`,new nf(y,3,!1)),n}var n8=new Map;function r8(e){n8.delete(e)}async function i8(e,t){t?.(`Reading the robot model`);let n=await R.get(`/api/robots/${e}/meta`),r=n8.get(e);return r||(r=a8(e,n,t),n8.set(e,r),r.catch(()=>n8.delete(e))),{meta:n,...await r}}async function a8(e,t,n){let r=await R.binary(`/api/robots/${e}/meshes.bin`);n?.(`Preparing meshes`);let i=new Uint32Array(r,0,3),[a,o,s]=[i[0],i[1],i[2]],c=12,l=new Float32Array(r,c,a*3);c+=a*12;let u=new Uint32Array(r,c,o*3);c+=o*12;let d=new Float32Array(r,c,s*6),f=[],p=[];for(let e of t.meshes){let t=new vf;t.setAttribute(`position`,new nf(l.slice(e.v[0]*3,(e.v[0]+e.v[1])*3),3)),t.setIndex(new nf(u.slice(e.f[0]*3,(e.f[0]+e.f[1])*3),1));let n=t8(t,Math.PI/5);n.computeBoundingSphere(),t.dispose(),f.push(n);let r=new vf;r.setAttribute(`position`,new nf(d.slice(e.e[0]*6,(e.e[0]+e.e[1])*6),3)),p.push(r)}return{solids:f,edges:p}}function o8(e,t=0,n=new yc){return n.set(e[t+1],e[t+2],e[t+3],e[t])}var s8={PLANE:0,HFIELD:1,SPHERE:2,CAPSULE:3,ELLIPSOID:4,CYLINDER:5,BOX:6,MESH:7},c8=(e,t)=>e&&[e.left.joint,e.right.joint].includes(t),l8={move:`Move`,pose:`Move together`,drive:`Drive`,wait:`Wait`,home:`Return home`,jump:`Jump`},u8=e=>e.unit===`deg`?`°`:` `+e.unit,d8=e=>e===``?`?`:e??0;function f8(e){return e.map(e=>{if(e.action===`pose`)return`pose({`+Object.entries(e.targets??{}).map(([e,t])=>JSON.stringify(e)+`: `+d8(t)).join(`, `)+`}, `+d8(e.seconds)+`)`;let t=e.action===`move`?[JSON.stringify(e.joint),d8(e.target),d8(e.seconds)]:e.action===`drive`?[d8(e.seconds),...[`forward`,`left`,`turn`].filter(t=>e[t]!==void 0).map(t=>t+`=`+d8(e[t]))]:[d8(e.seconds)];return e.action+`(`+t.join(`, `)+`)`}).join(`
`)}function p8(e){return e.action===`pose`?Object.entries(e.targets??{}):e.action===`move`&&e.joint?[[e.joint,e.target??``]]:[]}function m8(e,t,n){let r=new Map;for(let i of t.slice(0,n+1)){i.action===`home`&&r.clear();for(let[t,n]of p8(i)){let i=e.joints[t];if(!i||i.wheel||n===``||!Number.isFinite(n)||n<i.low||n>i.high)return null;r.set(t,n)}}return r}function h8(e,t){let n=e.stand.slice();for(let r of e.joints){let e=t.get(r.name);e!==void 0&&(r.type===2&&(n[r.qpos]=e/1e3),r.type===3&&(n[r.qpos]=e*Math.PI/180))}return n}function g8(e,t){let n=Object.keys(e.joints).filter(t=>!e.joints[t].wheel),r=t??n.find(e=>/elbow/i.test(e))??n.find(e=>/knee/i.test(e))??n[0],i=e.joints[r],a=i.unit===`mm`?15:e.fixed_base?30:10,o=i.home+(i.high-i.home>=i.home-i.low?a:-a);return{action:`move`,joint:r,target:Math.max(i.low,Math.min(i.high,+o.toFixed(4))),seconds:.8}}function _8(e,t,n){let r={action:`wait`,seconds:.4},i={action:`home`,seconds:.8},a=Object.keys(e.joints).filter(t=>!e.joints[t].wheel),o=a.length?g8(e):void 0,s=o?.joint??e.drive.left.joint,c=[],{commands:l,jump_seconds:u}=n??{};e.drive?c.push({action:`drive`,seconds:1,forward:.2,turn:0},r,{action:`drive`,seconds:1,forward:0,turn:1},r):t?(l?c.push({action:`drive`,seconds:1.6,forward:Math.max(l.forward[0],Math.min(.2,l.forward[1])),left:0,turn:0}):u&&c.push({action:`jump`,seconds:Math.ceil(u*50)/50}),c.push({...r,seconds:1})):(c.push(o,r,i),e.robot===`studio_quadruped`&&e.joints.front_right_knee&&c.push(g8(e,`front_right_knee`),i));let d=new Map,f=e=>`log(position(`+JSON.stringify(e)+`))`;if(!t&&o){d.set(`Move a joint`,f8([o]));let t=a.filter(e=>e!==o.joint);if(t.length){let n=g8(e,t.includes(`gripper`)?`gripper`:t[0]);d.set(`Move together`,`pose({${JSON.stringify(o.joint)}: ${o.target}, ${JSON.stringify(n.joint)}: ${n.target}}, 0.8)`)}d.set(`Return home`,f8([i]))}e.drive?d.set(`Drive`,f8([c[0]])):(l||u)&&d.set(l?`Drive`:`Jump`,f8([c[0]])),d.set(`Wait`,f8([r])),d.set(`Repeat`,`for i in range(2):
    `+f8(c).replaceAll(`
`,`
    `)),d.set(`If a joint moves`,`if position(${JSON.stringify(s)}) > ${e.joints[s].home}:
    wait(0.2)
else:
    wait(0.4)`),d.set(`Read joint`,f(s)),d.set(`Read speed`,`log(velocity(${JSON.stringify(s)}))`),d.set(`Time`,`log(elapsed())`),e.fixed_base||(d.set(`Heading`,`log(heading())`),d.set(`Tilt`,`log(tilt())`),d.set(`Distance`,`log(distance())`));for(let t of e.feet)d.set(`Load · `+t,`log(foot_load(${JSON.stringify(t)}))`);return{steps:c,snippets:d}}function v8(e=`1.0.0`){let t=e.split(`.`).map(Number);for(let e=2;e>=0;e--){if(t[e]<99999)return t[e]++,t.join(`.`);t[e]=0}return``}function y8(e=[],t){let n=t?[...e,t]:e;return n.length?v8(n.reduce((e,t)=>{let n=e.split(`.`).map(Number),r=t.split(`.`).map(Number);for(let i=0;i<3;i++)if(n[i]!==r[i])return n[i]>r[i]?e:t;return e})):`1.0.0`}function b8(){let e=`(max-width:1100px)`,t=P(()=>matchMedia(e).matches),[,n]=t;return F(()=>{let t=matchMedia(e),r=()=>n(t.matches);return t.addEventListener(`change`,r),()=>t.removeEventListener(`change`,r)},[]),t}var x8=`−`;function S8(e,t=1){let n=Math.abs(e).toFixed(t);return Number(n)===0?0 .toFixed(t):`${e<0?x8:`+`}${n}`}function Y(e,t=1){if(e==null||!Number.isFinite(e))return`—`;let n=e.toFixed(t);return e<0?x8+n.slice(1):n}function C8(e,t=1){return e==null||!Number.isFinite(e)?`—`:`${S8(e*180/Math.PI,t)}°`}function w8(e){if(e==null||!Number.isFinite(e))return`—`;let t=Math.abs(e);return t>=1e9?`${Y(e/1e9,1)}B`:t>=1e6?`${Y(e/1e6,t>=1e8?0:1)}M`:t>=1e3?`${Y(e/1e3,t>=1e5?0:1)}K`:Y(e,t>=100?0:1)}function T8(e,t=0){return e==null||!Number.isFinite(e)?`—`:`${(e*100).toFixed(t)}%`}function E8(e){if(e==null||!Number.isFinite(e))return`—`;let t=Math.max(0,Math.round(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n?`${n} h ${String(r).padStart(2,`0`)} min`:r?`${r} min ${String(i).padStart(2,`0`)} s`:`${i} s`}function ex(e,t,n){return n===`rod`?`${S8(e,0)} mm`:t===`N/mm`?`${Y(e,1)} N/mm`:t===`mm`?`${Y(e,1)} mm`:`${Y(e,0)} ${t}`}function tx(e){let t=e.split(`_`),n=t.includes(`left`)?`L`:t.includes(`right`)?`R`:``,r=t.filter(e=>e!==`left`&&e!==`right`);(r[0]===`knee`||r[0]===`elbow`)&&(r=[r[0]]);let i=r.join(` `);return n?`${n} ${i}`:i.charAt(0).toUpperCase()+i.slice(1)}var nx=`island.preferences.1`,rx=[14,16,18,20],ix={skin:`education`,mode:`system`,codeSize:16,reduced:!1,shortcuts:!0,autoplay:!0};function ax(e){let t=matchMedia(e),n=z(t.matches);return t.addEventListener(`change`,e=>{n.value=e.matches}),n}var ox=ax(`(prefers-color-scheme: light)`),sx=ax(`(prefers-reduced-motion: reduce)`),cx=document.documentElement.dataset.desktopPrefs,lx=cx!==void 0,ux=z(!0),dx=z(!1);function fx(){try{let e=cx??localStorage.getItem(nx);if(e===null){let e=localStorage.getItem(`isla-theme`);if(e===`light`||e===`dark`)return{...ix,skin:`futuristic`,mode:e,codeSize:14}}else{let t=JSON.parse(e);return{skin:[`education`,`futuristic`,`contrast`].includes(t?.skin)?t.skin:ix.skin,mode:[`dark`,`light`,`system`].includes(t?.mode)?t.mode:ix.mode,codeSize:rx.includes(t?.codeSize)?t.codeSize:ix.codeSize,reduced:t?.reduced===!0,shortcuts:t?.shortcuts!==!1,autoplay:t?.autoplay!==!1}}}catch{ux.value=!1}return ix}var px=z(fx()),mx=nn(()=>{let{mode:e}=px.value;return e===`system`?ox.value?`light`:`dark`:e}),hx=nn(()=>px.value.skin),gx=nn(()=>sx.value||px.value.reduced),_x=nn(()=>px.value.autoplay&&!gx.value);cn(()=>{let e=document.documentElement;e.dataset.theme=mx.value,e.dataset.skin=hx.value,e.dataset.motion=gx.value?`reduced`:`standard`,e.style.setProperty(`--code-size`,px.value.codeSize+`px`);let t=getComputedStyle(e).getPropertyValue(`--black`).trim();t&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,t)}),lx||window.addEventListener(`storage`,e=>{(e.key===nx||e.key===null)&&(px.value=fx())});async function vx(){if(dx.peek())return;dx.value=!0;let e;do{e=px.peek();try{ux.value=(await fetch(`/api/appearance`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(e),keepalive:!0})).ok}catch{ux.value=!1}}while(px.peek()!==e);dx.value=!1}function yx(e){if(px.value={...px.value,...e},lx)vx();else try{localStorage.setItem(nx,JSON.stringify(px.value)),ux.value=!0}catch{ux.value=!1}}var bx=e=>yx({mode:e}),xx={type:`change`},Sx={type:`start`},Cx={type:`end`},wx=new np,Tx=new Sf,Ex=Math.cos(70*vc.DEG2RAD),e5=new W,t5=2*Math.PI,n5={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r5=1e-6,i5=class extends Sv{constructor(e,t=null){super(e,t),this.state=n5.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:gi.ROTATE,MIDDLE:gi.DOLLY,RIGHT:gi.PAN},this.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new yc,this._lastTargetPosition=new W,this._quat=new yc().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _v,this._sphericalDelta=new _v,this._scale=1,this._panOffset=new W,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new W,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=o5.bind(this),this._onPointerDown=a5.bind(this),this._onPointerUp=s5.bind(this),this._onContextMenu=m5.bind(this),this._onMouseWheel=u5.bind(this),this._onKeyDown=d5.bind(this),this._onTouchStart=f5.bind(this),this._onTouchMove=p5.bind(this),this._onMouseDown=c5.bind(this),this._onMouseMove=l5.bind(this),this._interceptControlDown=h5.bind(this),this._interceptControlUp=g5.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=n5.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xx),this.update(),this.state=n5.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;e5.copy(t).sub(this.target),e5.applyQuaternion(this._quat),this._spherical.setFromVector3(e5),this.autoRotate&&this.state===n5.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=t5:n>Math.PI&&(n-=t5),r<-Math.PI?r+=t5:r>Math.PI&&(r-=t5),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(e5.setFromSpherical(this._spherical),e5.applyQuaternion(this._quatInverse),t.copy(this.target).add(e5),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=e5.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new W(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new W(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=e5.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(wx.origin.copy(this.object.position),wx.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wx.direction))<Ex?this.object.lookAt(this.target):(Tx.setFromNormalAndCoplanarPoint(this.object.up,this.target),wx.intersectPlane(Tx,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>r5||8*(1-this._lastQuaternion.dot(this.object.quaternion))>r5||this._lastTargetPosition.distanceToSquared(this.target)>r5?(this.dispatchEvent(xx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?t5/60/60*this.autoRotateSpeed:t5/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){e5.setFromMatrixColumn(t,0),e5.multiplyScalar(-e),this._panOffset.add(e5)}_panUp(e,t){this.screenSpacePanning===!0?e5.setFromMatrixColumn(t,1):(e5.setFromMatrixColumn(t,0),e5.crossVectors(this.object.up,e5)),e5.multiplyScalar(e),this._panOffset.add(e5)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;e5.copy(r).sub(this.target);let i=e5.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(t5*this._rotateDelta.x/t.clientHeight),this._rotateUp(t5*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(t5*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-t5*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(t5*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-t5*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(t5*this._rotateDelta.x/t.clientHeight),this._rotateUp(t5*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function a5(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function o5(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function s5(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Cx),this.state=n5.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function c5(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=n5.DOLLY;break;case gi.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=n5.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=n5.ROTATE}break;case gi.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=n5.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=n5.PAN}break;default:this.state=n5.NONE}this.state!==n5.NONE&&this.dispatchEvent(Sx)}function l5(e){switch(this.state){case n5.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case n5.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case n5.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function u5(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===n5.NONE&&(e.preventDefault(),this.dispatchEvent(Sx),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Cx))}function d5(e){this.enabled!==!1&&this._handleKeyDown(e)}function f5(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case _i.ROTATE:if(this.enableRotate===!1){this.state=n5.NONE;break}this._handleTouchStartRotate(e),this.state=n5.TOUCH_ROTATE;break;case _i.PAN:if(this.enablePan===!1){this.state=n5.NONE;break}this._handleTouchStartPan(e),this.state=n5.TOUCH_PAN;break;default:this.state=n5.NONE}break;case 2:switch(this.touches.TWO){case _i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=n5.TOUCH_DOLLY_PAN;break;case _i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=n5.TOUCH_DOLLY_ROTATE;break;default:this.state=n5.NONE}break;default:this.state=n5.NONE}this.state!==n5.NONE&&this.dispatchEvent(Sx)}function p5(e){switch(this._trackPointer(e),this.state){case n5.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case n5.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case n5.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case n5.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=n5.NONE}}function m5(e){this.enabled!==!1&&e.preventDefault()}function h5(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function g5(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var _5={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},v5=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},y5=new S0(-1,1,1,-1,0,1),b5=new class extends vf{constructor(){super(),this.setAttribute(`position`,new of([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new of([0,2,0,0,2,0],2))}},x5=class{constructor(e){this._mesh=new hp(b5,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,y5)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},S5=class extends v5{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof i1?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=t1.clone(e.uniforms),this.material=new i1({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new x5(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},C5=class extends v5{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},w5=class extends v5{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},T5=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new dl(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sa}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new S5(_5),this.copyPass.material.blending=0,this.timer=new nv}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}C5!==void 0&&(r instanceof C5?n=!0:r instanceof w5&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},E5={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},e7=class extends v5{constructor(){super(),this.isOutputPass=!0,this.uniforms=t1.clone(E5.uniforms),this.material=new a1({name:E5.name,uniforms:this.uniforms,vertexShader:E5.vertexShader,fragmentShader:E5.fragmentShader}),this._fsQuad=new x5(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tc.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},t7=class extends v5{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new q}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},n7={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},r7=class e extends v5{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new U(256,256):new U(e.x,e.y),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new dl(i,a,{type:sa,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new dl(i,a,{type:sa,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new dl(i,a,{type:sa,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=n7;this.highPassUniforms=t1.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new i1({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=t1.clone(_5.uniforms),this.blendMaterial=new i1({uniforms:this.copyUniforms,vertexShader:_5.vertexShader,fragmentShader:_5.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new rp,this._fsQuad=new x5(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new i1({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new i1({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};r7.BlurDirectionX=new U(1,0),r7.BlurDirectionY=new U(0,1);var i7=0,a7=1,o7=2,s7=3;function c7(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];e[t]=o*u-s*d-c*f-l*p,e[t+1]=o*d+s*u+c*p-l*f,e[t+2]=o*f-s*p+c*u+l*d,e[t+3]=o*p+s*f-c*d+l*u}function l7(e,t,n,r,i,a,o){let s=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=2*(l*o-u*a),f=2*(u*i-c*o),p=2*(c*a-l*i);e[t]=i+s*d+(l*p-u*f),e[t+1]=a+s*f+(u*d-c*p),e[t+2]=o+s*p+(c*f-l*d)}var u7=class{nbody;parent;bodyPos;bodyQuat;xpos;xquat;anchors;axes;jointsOf;jtype;jqpos;jaxis;jpos;qpos0;tmpQ=new Float64Array(4);tmpQ2=new Float64Array(4);tmpV=new Float64Array(3);constructor(e){let t=e.bodies.length;this.nbody=t,this.parent=new Int32Array(t),this.bodyPos=new Float64Array(t*3),this.bodyQuat=new Float64Array(t*4),this.xpos=new Float64Array(t*3),this.xquat=new Float64Array(t*4),this.jointsOf=Array.from({length:t},()=>[]);for(let t of e.bodies)this.parent[t.id]=t.parent,this.bodyPos.set(t.pos,t.id*3),this.bodyQuat.set(t.quat,t.id*4);let n=e.joints.length;this.jtype=new Int32Array(n),this.jqpos=new Int32Array(n),this.jaxis=new Float64Array(n*3),this.jpos=new Float64Array(n*3),this.anchors=new Float64Array(n*3),this.axes=new Float64Array(n*3);for(let t of e.joints)this.jointsOf[t.body].push(t.id),this.jtype[t.id]=t.type,this.jqpos[t.id]=t.qpos,this.jaxis.set(t.axis,t.id*3),this.jpos.set(t.pos,t.id*3);this.qpos0=Float64Array.from(e.qpos0),this.xquat[0]=1}compute(e,t){let{xpos:n,xquat:r,parent:i,bodyPos:a,bodyQuat:o,tmpQ:s,tmpQ2:c,tmpV:l}=this;for(let u=1;u<this.nbody;u++){let d=i[u],f=a[u*3],p=a[u*3+1],m=a[u*3+2],h=t?.get(u);h&&(f+=h[0],p+=h[1],m+=h[2]),l7(l,0,r,d*4,f,p,m),n[u*3]=n[d*3]+l[0],n[u*3+1]=n[d*3+1]+l[1],n[u*3+2]=n[d*3+2]+l[2],c7(r,u*4,r,d*4,o,u*4);for(let t of this.jointsOf[u]){let i=this.jtype[t],a=this.jqpos[t];if(i===i7){n[u*3]=e[a],n[u*3+1]=e[a+1],n[u*3+2]=e[a+2];let i=e[a+3],o=e[a+4],s=e[a+5],c=e[a+6],l=Math.hypot(i,o,s,c)||1;r[u*4]=i/l,r[u*4+1]=o/l,r[u*4+2]=s/l,r[u*4+3]=c/l,this.anchors.set([n[u*3],n[u*3+1],n[u*3+2]],t*3);continue}let o=this.jaxis[t*3],d=this.jaxis[t*3+1],f=this.jaxis[t*3+2],p=this.jpos[t*3],m=this.jpos[t*3+1],h=this.jpos[t*3+2];l7(this.axes,t*3,r,u*4,o,d,f),l7(l,0,r,u*4,p,m,h);let g=n[u*3]+l[0],_=n[u*3+1]+l[1],v=n[u*3+2]+l[2];if(this.anchors[t*3]=g,this.anchors[t*3+1]=_,this.anchors[t*3+2]=v,i===o7){let r=e[a]-this.qpos0[a];n[u*3]+=this.axes[t*3]*r,n[u*3+1]+=this.axes[t*3+1]*r,n[u*3+2]+=this.axes[t*3+2]*r}else{if(i===s7){let t=e[a]-this.qpos0[a],n=Math.sin(t/2);s[0]=Math.cos(t/2),s[1]=o*n,s[2]=d*n,s[3]=f*n}else i===a7&&(s[0]=e[a],s[1]=e[a+1],s[2]=e[a+2],s[3]=e[a+3]);c7(c,0,r,u*4,s,0),r.set(c,u*4),l7(l,0,r,u*4,p,m,h),n[u*3]=g-l[0],n[u*3+1]=_-l[1],n[u*3+2]=v-l[2]}}let g=u*4,_=Math.hypot(r[g],r[g+1],r[g+2],r[g+3])||1;r[g]/=_,r[g+1]/=_,r[g+2]/=_,r[g+3]/=_}}point(e,t,n=new Float64Array(3)){return l7(n,0,this.xquat,e*4,t[0],t[1],t[2]),n[0]+=this.xpos[e*3],n[1]+=this.xpos[e*3+1],n[2]+=this.xpos[e*3+2],n}};function d7(e,t){let n=new Map,r={};for(let[n,i]of Object.entries(e.robot.design))i.kind===`rod`&&i.rod&&(r[i.rod]=t[n]??i.default);for(let t of e.rods){let i=(r[t.name]??0)/1e3,a=e.bodies[t.moved];n.set(t.moved,[t.base_pos[0]+i*t.direction[0]-a.pos[0],t.base_pos[1]+i*t.direction[1]-a.pos[1],t.base_pos[2]+i*t.direction[2]-a.pos[2]])}return n}function f7(e,t,n){for(let[r,i]of Object.entries(e.robot.design))if(i.kind===`rod`&&i.rod===n)return(t[r]??i.default)/1e3;return 0}var p7=.11,m7=.16,h7=.01;function g7(e,t){let n=new u7(e);n.compute(e.stand);let r=new W(1,1,1),i=e=>new K().compose(new W(n.xpos[e*3],n.xpos[e*3+1],n.xpos[e*3+2]),o8(n.xquat,e*4),r),a=new Map,o=new W;for(let n of e.geoms){if(n.type!==s8.MESH||n.mesh<0)continue;let s=e.bodies[n.body].kind;if(s===`virtual`||s===`rod`)continue;let c=t.solids[n.mesh]?.getAttribute(`position`);if(!c)continue;let l=i(n.body).multiply(new K().compose(new W(...n.pos),o8(n.quat),r)),u=a.get(n.body);u||a.set(n.body,u={body:n.body,geoms:[],points:[]}),u.geoms.push(n);for(let e=0;e<c.count;e++)o.fromBufferAttribute(c,e).applyMatrix4(l),u.points.push(o.x,o.y,o.z)}let s=[],c=new W,l=new W;for(let t of e.joints){if(!t.motor)continue;let r=e.bodies[t.body],i=new Set([r.link,e.bodies[r.parent]?.link??r.link]);c.fromArray(n.anchors,t.id*3),l.fromArray(n.axes,t.id*3).normalize();for(let n of a.values()){if(!i.has(e.bodies[n.body].link))continue;let r=n.points,a=r.length/3;if(!a)continue;let o=0,u=0,d=0,f=0,p=1/0,m=-1/0,h=0,g=0,_=0,v=[1/0,1/0,1/0],y=[-1/0,-1/0,-1/0];for(let e=0;e<r.length;e+=3){let t=r[e]-c.x,n=r[e+1]-c.y,i=r[e+2]-c.z,a=t*l.x+n*l.y+i*l.z,s=t-a*l.x,b=n-a*l.y,x=i-a*l.z;o+=s,u+=b,d+=x,f=Math.max(f,Math.hypot(s,b,x)),p=Math.min(p,a),m=Math.max(m,a),h+=r[e],g+=r[e+1],_+=r[e+2];for(let t=0;t<3;t++)v[t]=Math.min(v[t],r[e+t]),y[t]=Math.max(y[t],r[e+t])}let b=[c.x,c.y,c.z].every((e,t)=>e>v[t]-h7&&e<y[t]+h7),x=Math.hypot(o,u,d)/a;!b||x>Math.max(.004,.08*f)||f>p7||m-p>m7||s.push({joint:t,part:n,mass:e.bodies[n.body].mass,distance:Math.hypot(h/a-c.x,g/a-c.y,_/a-c.z),radius:f,width:m-p,center:c.clone().addScaledVector(l,(p+m)/2)})}}s.sort((e,t)=>Math.abs(e.mass-t.mass)>.02*Math.max(e.mass,t.mass)?t.mass-e.mass:e.distance-t.distance);let u=new Map,d=new Set;for(let e of s)u.has(e.joint.id)||d.has(e.part.body)||(u.set(e.joint.id,e),d.add(e.part.body));let f=[];for(let t of e.joints){if(!t.motor)continue;let e=u.get(t.id);if(e){let r=i(e.part.body).invert(),a=new yc().setFromRotationMatrix(new K().extractRotation(r));l.fromArray(n.axes,t.id*3).normalize(),f.push({joint:t,body:e.part.body,center:e.center.clone().applyMatrix4(r),axis:l.clone().applyQuaternion(a),radius:e.radius,width:e.width,geoms:e.part.geoms})}else{let e=Math.min(.07,Math.max(.018,.03*Math.cbrt(Math.max(t.motor.peak_torque,1)/25)));f.push({joint:t,body:t.body,center:new W(...t.pos),axis:new W(...t.axis).normalize(),radius:e,width:1.1*e,geoms:[]})}}return f}function _7(e,t){let[n,r,i]=e.size;switch(e.type){case s8.MESH:return e.mesh>=0?t.solids[e.mesh]:null;case s8.BOX:return new Tm(2*n,2*r,2*i);case s8.CYLINDER:return new th(n,n,2*r,28).rotateX(Math.PI/2);case s8.SPHERE:return new b_(n,24,16);case s8.ELLIPSOID:return new b_(1,24,16).scale(n,r,i);case s8.CAPSULE:return new Em(n,2*r,8,20).rotateX(Math.PI/2);default:return null}}function v7(e,t){let[n,r,i]=e.size,a=[],o=(e,t,n,r=0,i=Math.PI*2,o=40)=>{for(let s=0;s<o;s++)for(let c of[s,s+1]){let s=r+(i-r)*c/o,l=[...n];l[t[0]]+=e[0]*Math.cos(s),l[t[1]]+=e[1]*Math.sin(s),a.push(l[0],l[1],l[2])}},s=(e,t)=>a.push(...e,...t);switch(e.type){case s8.MESH:return e.mesh>=0?t.edges[e.mesh]:null;case s8.BOX:return new sh(new Tm(2*n,2*r,2*i));case s8.CYLINDER:case s8.CAPSULE:{let t=r;o([n,n],[0,1],[0,0,t]),o([n,n],[0,1],[0,0,-t]);for(let e of[0,Math.PI/2,Math.PI,3*Math.PI/2])s([n*Math.cos(e),n*Math.sin(e),-t],[n*Math.cos(e),n*Math.sin(e),t]);if(e.type===s8.CAPSULE)for(let e of[1,-1]){let r=e>0?0:Math.PI;o([n,n],[0,2],[0,0,e*t],r,r+Math.PI,20),o([n,n],[1,2],[0,0,e*t],r,r+Math.PI,20)}break}case s8.SPHERE:case s8.ELLIPSOID:{let[t,a,s]=e.type===s8.SPHERE?[n,n,n]:[n,r,i];o([t,a],[0,1],[0,0,0]),o([t,s],[0,2],[0,0,0]),o([a,s],[1,2],[0,0,0]);break}default:return null}let c=new vf;return c.setAttribute(`position`,new of(a,3)),c}var y7={bearing:{color:2566187,roughness:.36,metalness:.45},ring:{color:0xff2b2b,roughness:.46,metalness:.18},component_white:{color:0xcfcfcf,roughness:.52,metalness:.04},carbon_fiber_dark_gray:{color:2369066,roughness:.32,metalness:.35},component_metal:{color:0x9a9da3,roughness:.28,metalness:.85},visor_screen_tinted_black:{color:329223,roughness:.08,metalness:.4},eye_led:{color:0xffffff,emissive:0xffffff,emissiveIntensity:1.4}};function b7(e){return e.material&&e.material in y7?e.material:`grey:${Math.round(function(e){let[t,n,r]=[e[0]??.5,e[1]??.5,e[2]??.5];return Math.min(1,Math.max(0,Math.cbrt(.2126*t+.7152*n+.0722*r)))}(e.rgba)*20)}`}function x7(e){if(e in y7)return new o1(y7[e]);let t=.07+.66*(Number(e.split(`:`)[1]??4)/20);return new o1({color:new q(t,t,t),roughness:.5,metalness:.18})}function S7(e,t){let n=e.meta,r=new u7(n);r.compute(n.stand,d7(n,t));let i=new mu,a=new Map,o=e=>{let t=a.get(e);return t||a.set(e,t=x7(e)),t},s=e=>new K().compose(new W(r.xpos[e*3],r.xpos[e*3+1],r.xpos[e*3+2]),o8(r.xquat,e*4),new W(1,1,1)),c=new Set(n.rods.flatMap(e=>e.rods.map(e=>e.body)));for(let t of n.geoms){if(n.bodies[t.body].kind===`virtual`||c.has(t.body)&&t.type===s8.CYLINDER)continue;let r=_7(t,e);if(!r)continue;let a=new hp(r,o(b7(t)));a.matrixAutoUpdate=!1,a.matrix.copy(s(t.body)).multiply(new K().compose(new W(...t.pos),o8(t.quat),new W(1,1,1))),a.castShadow=!0,a.userData.body=t.body,i.add(a)}let l=o(`carbon_fiber_dark_gray`);for(let e of n.rods){let r=f7(n,t,e.name);for(let t of e.rods){let e=new W(...t.top),n=new W(...t.bottom).addScaledVector(new W(...t.direction),r).clone().sub(e),a=new hp(new th(t.radius,t.radius,1,20).rotateX(Math.PI/2).translate(0,0,.5),l);a.matrixAutoUpdate=!1;let o=new K().compose(e,new yc().setFromUnitVectors(new W(0,0,1),n.clone().normalize()),new W(1,1,n.length()));a.matrix.copy(s(t.body)).multiply(o),a.castShadow=!0,a.userData.body=t.body,i.add(a)}}if(n.struts.length){let e=new T7(n.struts.map(e=>e.length_cad),1);e.setCount(1);let t=new Float64Array(3),a=new Float64Array(3),o=new W;n.struts.forEach((i,s)=>{r.point(i.upper.body,i.upper.pos,t),r.point(i.lower.body,i.lower.pos,a),e.place(0,s,new W(a[0],a[1],a[2]),new W(t[0],t[1],t[2]),E7(n,r,i,o))}),e.commit(),i.add(e.group)}i.updateMatrixWorld(!0),i.userData.base=new W(r.xpos[3],r.xpos[4],r.xpos[5]);let u=n.info.forward,d=new Float64Array(3);l7(d,0,r.xquat,4,u[0],u[1],u[2]);let f=new W(d[0],d[1],0);return i.userData.front=f.lengthSq()>1e-9?f.normalize():new W(1,0,0),i}var X={eyeOuter:.0056,eyeInner:.0025,eyeWidth:.0065,bodyStart:.004,bodyShare:.45,bodyRadius:.0068,rodRadius:.0023,capRadius:.0066,capHeight:.006,capGap:.009,seatRadius:.0108,seatHeight:.0022,nutHeight:.0016,seatAt:.35,upperSeatGap:.0105,coilRadius:.0086,wireRadius:.0014,turns:6},C7=class extends ch{length;constructor(e){super(),this.length=e}getPoint(e,t=new W){let n=e*X.turns*Math.PI*2;return t.set(Math.cos(n)*X.coilRadius,Math.sin(n)*X.coilRadius,e*this.length)}};function w7(e){let t=X.bodyShare*e,n=X.bodyStart+X.seatAt*t+X.seatHeight;return{body:t,seatTop:n,springRest:e-X.upperSeatGap-n}}var T7=class{restLengths;group=new mu;eyes;bushings;bodies;rods;caps;seats;nuts;springs=[];springOf=[];groupSize=[];layout;base=new K;local=new K;m=new K;x=new W;y=new W;z=new W;constructor(e,t){this.restLengths=e;let n=e.length;this.group.name=`shock-absorbers`,this.layout=e.map(w7);let r=new o1({color:1447448,roughness:.42,metalness:.55}),i=new o1({color:1908e3,roughness:.34,metalness:.35}),a=new o1({color:0xbfc1c4,roughness:.38,metalness:1}),o=new ig().absarc(0,0,X.eyeOuter,0,Math.PI*2,!1);o.holes.push(new rg().absarc(0,0,X.eyeInner,0,Math.PI*2,!0));let s=new h_(o,{depth:X.eyeWidth,bevelEnabled:!1,curveSegments:24}).translate(0,0,-X.eyeWidth/2).rotateY(Math.PI/2),c=new th(X.eyeInner,X.eyeInner,X.eyeWidth*1.2,16,1,!0).rotateZ(Math.PI/2),l=(e,t)=>e.rotateX(Math.PI/2).translate(0,0,t/2),u=(e,r,i)=>{let a=new em(e,r,Math.max(1,t*n*i));return a.castShadow=!0,a.frustumCulled=!1,a.count=0,this.group.add(a),a};this.eyes=u(s,r,2),this.bushings=u(c,a,2),this.bodies=u(l(new th(X.bodyRadius,X.bodyRadius,1,28),1),r,1),this.rods=u(l(new th(X.rodRadius,X.rodRadius,1,14),1),a,1),this.caps=u(l(new th(X.capRadius*.9,X.capRadius,X.capHeight,28),X.capHeight),r,1),this.seats=u(l(new th(X.seatRadius,X.seatRadius,X.seatHeight,32),X.seatHeight),r,2),this.nuts=u(l(new th(X.seatRadius*.86,X.seatRadius*.86,X.nutHeight,6),X.nutHeight),r,1);let d=new Map;this.layout.forEach(({springRest:e},t)=>{let n=Math.round(e*2e3);if(!d.has(n)){d.set(n,this.springs.length);let t=new x_(new C7(e),Math.round(X.turns*28),X.wireRadius,8,!1);this.springs.push(u(t,i,0)),this.groupSize.push(0)}let r=d.get(n);this.springOf[t]={mesh:r,slot:this.groupSize[r]++}}),this.springs.forEach((e,n)=>{e.instanceMatrix=new yp(new Float32Array(Math.max(1,t*this.groupSize[n])*16),16),e.instanceMatrix.setUsage(bs)});for(let e of[this.eyes,this.bushings,this.bodies,this.rods,this.caps,this.seats,this.nuts])e.instanceMatrix.setUsage(bs)}setCount(e){let t=this.restLengths.length;this.eyes.count=this.bushings.count=this.seats.count=e*t*2,this.bodies.count=this.rods.count=this.caps.count=this.nuts.count=e*t,this.springs.forEach((t,n)=>t.count=e*this.groupSize[n])}place(e,t,n,r,i){let a=this.restLengths.length,o=this.z.subVectors(r,n).length();if(o<1e-6)return;this.z.divideScalar(o),this.x.copy(i).addScaledVector(this.z,-i.dot(this.z)),this.x.lengthSq()<1e-10&&this.x.set(1,0,0).addScaledVector(this.z,-this.z.x),this.x.normalize(),this.y.crossVectors(this.z,this.x),this.base.makeBasis(this.x,this.y,this.z).setPosition(n);let{body:s,seatTop:c,springRest:l}=this.layout[t],u=e*a+t,d=(e,t,n,r=1)=>{this.local.makeScale(1,1,r).setPosition(0,0,n),e.setMatrixAt(t,this.m.multiplyMatrices(this.base,this.local))};d(this.eyes,u*2,0),d(this.eyes,u*2+1,o),d(this.bushings,u*2,0),d(this.bushings,u*2+1,o),d(this.bodies,u,X.bodyStart,s);let f=X.bodyStart+s;d(this.rods,u,f,Math.max(.001,o-X.capGap-f)),d(this.caps,u,o-X.capGap),d(this.seats,u*2,c-X.seatHeight),d(this.nuts,u,c-X.seatHeight-X.nutHeight-6e-4),d(this.seats,u*2+1,o-X.upperSeatGap);let p=this.springOf[t],m=o-X.upperSeatGap-c;d(this.springs[p.mesh],e*this.groupSize[p.mesh]+p.slot,c,Math.max(.05,m/l))}commit(){for(let e of[this.eyes,this.bushings,this.bodies,this.rods,this.caps,this.seats,this.nuts,...this.springs])e.instanceMatrix.needsUpdate=!0}};function E7(e,t,n,r=new W){let i=e.bodies[n.lower.body].link,a=e.joints.find(e=>e.body===i&&e.type===3);if(a)return r.set(t.axes[a.id*3],t.axes[a.id*3+1],t.axes[a.id*3+2]);let o=new Float64Array(3);return l7(o,0,t.xquat,4,e.info.left[0],e.info.left[1],e.info.left[2]),r.set(o[0],o[1],o[2])}var e9=new W(0,0,1),t9=new W(1,1,1),n9=class{assets;parts=new Map;kin;bounds=new dd;forward;center=new W;constructor(e){this.assets=e;let{meta:t}=e;this.kin=new u7(t);for(let n of t.geoms){if(t.bodies[n.body]?.kind===`virtual`)continue;let r=_7(n,e);if(!r)continue;r.boundingBox||r.computeBoundingBox();let i=new K().compose(new W(...n.pos),o8(n.quat),t9),a=this.parts.get(n.body)??new dd;a.union(r.boundingBox.clone().applyMatrix4(i)),this.parts.set(n.body,a)}this.measure();let[n,r,i]=t.info.forward;this.forward=new W(n,r,i).applyQuaternion(o8(this.kin.xquat,4)).setZ(0).normalize(),this.forward.lengthSq()||this.forward.set(1,0,0)}measure(e=[],t=this.assets.meta.design_values){let n=this.kin,r=this.bounds.makeEmpty(),i=d7(this.assets.meta,t),a=new K,o=new yc,s=new W,c=new dd,l=e=>{n.compute(e,i);for(let[e,t]of this.parts)s.fromArray(n.xpos,3*e),s.x-=n.xpos[3],s.y-=n.xpos[4],o8(n.xquat,4*e,o),r.union(c.copy(t).applyMatrix4(a.compose(s,o,t9)))};l(this.assets.meta.stand);let u=Math.min(e.length,64);for(let t=0;t<u;t++)l(e[Math.round(t*(e.length-1)/Math.max(1,u-1))]);r.isEmpty()&&r.set(new W(-.25,-.25,0),new W(.25,.25,1)),r.getCenter(this.center)}direction(e){let t=this.assets.meta.robot.fixed_base,n=e===`side`?-Math.PI/2:e===`front`?0:t?-1.14:-.67;return this.forward.clone().applyAxisAngle(e9,n).setZ(e===`three`?.31:.1).normalize()}distance(e,t,n=1,r=1){let i=this.bounds.getSize(new W).multiplyScalar(.5),a=new W().crossVectors(e9,t).normalize(),o=new W().crossVectors(t,a),s=Math.tan(vc.degToRad(e.fov*.5)),c=new W,l=.05;for(let u of[-i.x,i.x])for(let d of[-i.y,i.y])for(let f of[-i.z,i.z]){c.set(u,d,f);let i=Math.abs(c.dot(a))/(e.aspect*n),p=Math.abs(c.dot(o))/r;l=Math.max(l,c.dot(t)+1.15*Math.max(i,p)/s)}return l}},r9={dark:{background:328965,gridMinor:.17,gridMajor:.32,shadow:.45,hemiGround:526344,hemi:.35,exposure:1,accent:0xff2b2b,ink:0xf2f2f2,fill:460551,fillOpacity:.32,sheen:.35,ring:3815994,tick:6052956,bloom:.4,lineGain:1.8},light:{background:0xe6e7e9,gridMinor:.74,gridMajor:.56,shadow:.24,hemiGround:9408658,hemi:.6,exposure:.92,accent:0xc8161b,ink:1447446,fill:0xf4f4f2,fillOpacity:.5,sheen:.12,ring:0xbdbdb9,tick:9342602,bloom:0,lineGain:2.4}};function i9(e,t){let n=r9[e];if(t===`futuristic`)return n;let r=e===`light`;return t===`contrast`?{...n,background:r?0xffffff:0,accent:r?10930:0xffe441,ink:r?0:0xffffff,lineGain:2.65,bloom:0}:{...n,background:r?0xe9f1fb:1122615,accent:r?2121163:7979263,ink:r?1388113:0xdbeeff,ring:r?8362172:5467796,tick:r?3496329:7508412,gridMinor:r?.83:.2,gridMajor:r?.68:.32,bloom:0}}var a9={actuator:1,actuatorEdges:2,shellDepth:3,glass:4,shellEdges:5},o9=`
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = -mv.xyz;
  vNormal = normalMatrix * normal;
  gl_Position = projectionMatrix * mv;
}`,s9=`
uniform vec3 shade;
uniform vec3 lit;
uniform vec3 rimColor;
uniform float rim;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 v = normalize(vView);
  float key = max(dot(n, normalize(vec3(-0.35, 0.55, 0.75))), 0.0);
  float edge = pow(1.0 - abs(dot(n, v)), 2.0);
  gl_FragColor = vec4(mix(shade, lit, key) + rimColor * rim * edge, 1.0);
}`,c9=new q(0xf6f6f4),l9=class{canvas;renderer;scene=new Cu;camera;controls;kin;composer;bloom;sharedGeometries;parts=[];actuators=[];actuatorOf=new Map;rodParts=[];springs=[];virtualBox=null;lineMats=new Map;depthMat=new rp({colorWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2});glassMat=new i1({uniforms:{color:{value:new q},opacity:{value:.3},sheenColor:{value:new q},sheen:{value:.2}},vertexShader:o9,fragmentShader:`
uniform vec3 color;
uniform float opacity;
uniform vec3 sheenColor;
uniform float sheen;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float s = sheen * pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 3.0);
  gl_FragColor = vec4(mix(color, sheenColor, s), opacity + (1.0 - opacity) * s);
}`,side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});hot=new Set;lineOpacity=.78;baseOpacity=.78;faulty=new Set;resizeObserver;m4=new K;m4b=new K;v=new W;q=new yc;one=new W(1,1,1);tmp=new Float64Array(3);tmp2=new Float64Array(3);meta;center=new W(0,0,.5);framed=!1;framing;angle=`three`;ink=new q(r9.dark.ink);accent=new q(r9.dark.accent);dark=!0;floorLines=[];constructor(e,t){this.canvas=e,this.meta=t.meta,this.framing=new n9(t),this.sharedGeometries=new Set([...t.solids,...t.edges]),this.kin=new u7(t.meta),pu.DEFAULT_UP.set(0,0,1);let n=new e8({canvas:e,antialias:!0,alpha:!1});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.outputColorSpace=ms,n.setClearColor(328965,1),this.renderer=n,this.scene.background=new q(328965),this.camera=new _0(26,1,.05,40),this.camera.up.set(0,0,1),this.controls=new i5(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.enablePan=!1,this.controls.minDistance=.8,this.controls.maxDistance=8,this.composer=new T5(n),this.composer.addPass(new t7(this.scene,this.camera)),this.bloom=new r7(new U(256,256),.4,.3,.72),this.composer.addPass(this.bloom),this.composer.addPass(new e7),this.build(t),this.buildFloor(),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.resize()}material(e){let t=this.lineMats.get(e);return t||(t=new sm({color:this.ink.clone(),transparent:!0,opacity:this.lineOpacity}),this.lineMats.set(e,t)),t}build(e){let t=this.meta,n=g7(t,e),r=new Set(n.flatMap(e=>e.geoms.map(e=>e.id))),i=0;for(let n of t.geoms)r.has(n.id)||(i+=(v7(n,e)?.getAttribute(`position`)?.count??0)/2);this.baseOpacity=Math.min(.78,Math.max(.15,.78*Math.sqrt(4e3/Math.max(i,1)))),this.lineOpacity=this.baseOpacity;let a=new Set(t.rods.flatMap(e=>e.rods.map(e=>e.body)));for(let n of t.geoms){let i=t.bodies[n.body];if(i.kind===`virtual`||a.has(n.body)&&n.type===s8.CYLINDER||r.has(n.id))continue;let o=v7(n,e);if(!o)continue;let s=_7(n,e),c=new ym(o,this.material(i.link));c.matrixAutoUpdate=!1,c.renderOrder=a9.shellEdges,c.userData.body=n.body,this.scene.add(c);let l=null,u=null;s&&(u=new hp(s,this.depthMat),u.matrixAutoUpdate=!1,u.renderOrder=a9.shellDepth,this.scene.add(u),l=new hp(s,this.glassMat),l.matrixAutoUpdate=!1,l.renderOrder=a9.glass,l.userData.body=n.body,this.scene.add(l));let d=new K().compose(new W(...n.pos),o8(n.quat),new W(1,1,1));this.parts.push({body:n.body,link:i.link,lines:c,fill:l,depth:u,local:d})}let o=new sh(new th(1,1,1,8,1,!0).rotateX(Math.PI/2).translate(0,0,.5),1);for(let e of t.rods)for(let n of e.rods){let r=t.bodies[n.body].link,i=new ym(o,this.material(r));i.matrixAutoUpdate=!1,i.renderOrder=a9.shellEdges,i.userData.body=n.body,i.userData.radius=n.radius,this.scene.add(i),this.rodParts.push({body:n.body,link:r,rod:e.name,top:new W(...n.top),bottom:new W(...n.bottom),dir:new W(...n.direction),lines:i})}let s=[];for(let e=0;e<=144;e++){let t=e/144,n=t*9*Math.PI*2;s.push(new W(Math.cos(n)*.011,Math.sin(n)*.011,.12+t*.76))}s.unshift(new W(0,0,0),new W(0,0,.12)),s.push(new W(0,0,.88),new W(0,0,1));let c=new vf().setFromPoints(s);for(let e of t.struts){let e=new hm(c,new sm({color:this.accent.clone()}));e.matrixAutoUpdate=!1,e.renderOrder=a9.actuatorEdges,this.scene.add(e),this.springs.push(e)}let l=t.bodies.find(e=>e.kind===`virtual`);if(l){let e=new ym(new sh(new Tm(.2,.12,.2)),new u1({color:this.accent.clone(),dashSize:.012,gapSize:.01}));e.computeLineDistances(),e.matrixAutoUpdate=!1,e.renderOrder=a9.actuatorEdges,e.userData.body=l.id,this.scene.add(e),this.virtualBox=e}for(let t of n)this.addActuator(t,e)}addActuator(e,t){let n=new mu;n.matrixAutoUpdate=!1;let r=new i1({uniforms:{shade:{value:new q},lit:{value:new q},rimColor:{value:new q},rim:{value:0}},vertexShader:o9,fragmentShader:s9,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),i=new sm({color:this.accent.clone()}),a=[],o=(t,o,s)=>{let c=new hp(t,r);c.renderOrder=a9.actuator,c.userData.joint=e.joint.id;let l=new ym(o,i);l.renderOrder=a9.actuatorEdges;for(let e of[c,l])s(e),n.add(e);a.push(c)};if(e.geoms.length)for(let n of e.geoms){let e=_7(n,t),r=v7(n,t);e&&r&&o(e,r,e=>{e.position.fromArray(n.pos),o8(n.quat,0,e.quaternion)})}else{let{radius:t,width:n}=e,r=new th(t,t,n,36),i=[],a=(e,t,n=36)=>{for(let r=0;r<n;r++){let a=r/n*Math.PI*2,o=(r+1)/n*Math.PI*2;i.push(e*Math.cos(a),t,e*Math.sin(a),e*Math.cos(o),t,e*Math.sin(o))}};a(t,n/2),a(t,-n/2),a(.55*t,n/2),a(.55*t,-n/2);for(let e=0;e<12;e++){let r=e/12*Math.PI*2;i.push(t*Math.cos(r),-n/2,t*Math.sin(r),t*Math.cos(r),n/2,t*Math.sin(r))}let s=new vf;s.setAttribute(`position`,new of(i,3));let c=new yc().setFromUnitVectors(new W(0,1,0),e.axis);o(r,s,t=>{t.position.copy(e.center),t.quaternion.copy(c)})}this.scene.add(n);let s={fit:e,group:n,solids:a,surface:r,edges:i,load:0};this.actuators.push(s),this.actuatorOf.set(e.joint.id,s)}buildFloor(){let e=(e,t)=>{let n=[];for(let t=0;t<=96;t++){let r=t/96*Math.PI*2;n.push(new W(Math.cos(r)*e,Math.sin(r)*e,0))}let r=new sm({color:3815994,transparent:!0,opacity:t});return this.floorLines.push({material:r,tick:!1}),new hm(new vf().setFromPoints(n),r)},t=new mu;t.add(e(.35,.8),e(.6,.45),e(.9,.2));let n=[];for(let e=0;e<36;e++){let t=e/36*Math.PI*2,r=e%9==0?.3:.33;n.push(new W(Math.cos(t)*r,Math.sin(t)*r,0),new W(Math.cos(t)*.35,Math.sin(t)*.35,0))}let r=new sm({color:6052956});this.floorLines.push({material:r,tick:!0}),t.add(new ym(new vf().setFromPoints(n),r)),t.userData.floor=!0,this.scene.add(t),this.floor=t}floor=null;update(e,t,n){let r=this.kin;r.compute(e,d7(this.meta,t));for(let e of this.parts){let t=e.body;this.v.set(r.xpos[t*3],r.xpos[t*3+1],r.xpos[t*3+2]),o8(r.xquat,t*4,this.q),this.m4.compose(this.v,this.q,this.one).multiply(e.local);for(let t of[e.lines,e.fill,e.depth])t&&(t.matrix.copy(this.m4),t.matrixWorldNeedsUpdate=!0)}for(let e of this.actuators){let t=e.fit.body;this.v.set(r.xpos[t*3],r.xpos[t*3+1],r.xpos[t*3+2]),o8(r.xquat,t*4,this.q),e.group.matrix.compose(this.v,this.q,this.one),e.group.matrixWorldNeedsUpdate=!0}for(let e of this.rodParts){let n=f7(this.meta,t,e.rod),i=e.bottom.clone().addScaledVector(e.dir,n).clone().sub(e.top),a=e.lines.userData.radius;this.m4b.compose(e.top,new yc().setFromUnitVectors(new W(0,0,1),i.clone().normalize()),new W(a,a,i.length())),this.v.set(r.xpos[e.body*3],r.xpos[e.body*3+1],r.xpos[e.body*3+2]),o8(r.xquat,e.body*4,this.q),this.m4.compose(this.v,this.q,this.one).multiply(this.m4b),e.lines.matrix.copy(this.m4),e.lines.matrixWorldNeedsUpdate=!0}if(this.meta.struts.forEach((e,t)=>{let i=r.point(e.lower.body,e.lower.pos,this.tmp),a=r.point(e.upper.body,e.upper.pos,this.tmp2),o=new W(i[0],i[1],i[2]),s=new W(a[0],a[1],a[2]).sub(o),c=new yc().setFromUnitVectors(new W(0,0,1),s.clone().normalize()),l=this.springs[t];l.matrix.compose(o,c,new W(1,1,s.length())),l.matrixWorldNeedsUpdate=!0;let u=Math.min(1,Math.abs(n?.[t]??0));l.material.color.copy(this.accent).multiplyScalar(this.dark?.55+.45*u:1)}),this.virtualBox){let e=this.virtualBox.userData.body;this.v.set(r.xpos[e*3],r.xpos[e*3+1],r.xpos[e*3+2]),o8(r.xquat,e*4,this.q),this.virtualBox.matrix.compose(this.v,this.q,this.one),this.virtualBox.matrixWorldNeedsUpdate=!0}let i=r.xpos[3],a=r.xpos[4];if(this.floor&&this.floor.position.set(i,a,0),this.center.set(i,a,0).add(this.framing.center),!this.framed)this.home(),this.framed=!0;else{let e=this.center.clone().sub(this.controls.target);e.z=0,e.length()>1e-4&&(this.camera.position.add(e),this.controls.target.add(e))}}mark(e,t){let n=new Set(e),r=new Set(t);for(let[e,t]of this.lineMats){let i=n.has(e)||r.has(e);t.color.copy(i?this.accent:this.ink),t.opacity=i?1:this.lineOpacity}this.hot=n,this.faulty=r}drive(e,t){let n=new q;for(let r of this.actuators){let i=e(r.fit.joint.id),a=i?.mode??`ok`,o=a===`off`?0:Math.sqrt(Math.min(1,Math.max(0,i?.load??0)));r.load+=(o-r.load)*.3;let s=+!!i?.lit,c=a===`fault`?Math.floor(t/250)%2?1.2:.35:a===`armed`?1+.1*Math.sin(t/1600*Math.PI*2):1,l=a===`off`?this.ink:this.accent,u=r.surface.uniforms,d=u.shade.value,f=u.lit.value;if(u.rimColor.value.copy(l),this.dark){let e=(a===`off`?.35:.8+.9*r.load+.5*s)*c;d.copy(l).multiplyScalar(.02*e),f.copy(l).multiplyScalar(.17*e),u.rim.value=.22*e,r.edges.color.copy(l).multiplyScalar(Math.min(1,(a===`off`?.4:.85+.25*r.load+.3*s)*c))}else{let e=Math.min(1,(a===`off`?.1:.2+.35*r.load+.25*s)*c);f.copy(c9).lerp(l,e),d.copy(c9).lerp(l,Math.min(1,e+.25)).multiplyScalar(.86),u.rim.value=0,r.edges.color.copy(n.copy(c9).lerp(l,Math.min(1,(a===`off`?.45:.85+.15*s)*c)))}}}project(e,t,n){let r=this.canvas.clientWidth,i=this.canvas.clientHeight;for(let a=0;a<t;a++){this.v.set(e[a*3],e[a*3+1],e[a*3+2]).project(this.camera);let t=n[a]??(n[a]={x:0,y:0,depth:0,visible:!1});t.x=(this.v.x*.5+.5)*r,t.y=(-this.v.y*.5+.5)*i,t.depth=this.v.z,t.visible=this.v.z<1&&t.x>-20&&t.x<r+20&&t.y>-20&&t.y<i+20}}projectJoints(e,t){let n=this.canvas.clientWidth,r=this.canvas.clientHeight,i=new W().setFromMatrixColumn(this.camera.matrixWorld,0),a=new W;e.forEach((e,o)=>{let s=this.actuatorOf.get(e);s?this.v.copy(s.fit.center).applyMatrix4(s.group.matrix):this.v.fromArray(this.kin.anchors,e*3),a.copy(this.v).addScaledVector(i,s?.fit.radius??0).project(this.camera),this.v.project(this.camera);let c=t[o]??(t[o]={x:0,y:0,depth:0,visible:!1});c.x=(this.v.x*.5+.5)*n,c.y=(-this.v.y*.5+.5)*r,c.depth=this.v.z,c.visible=this.v.z<1&&c.x>-20&&c.x<n+20&&c.y>-20&&c.y<r+20,c.size=s?Math.abs(a.x-this.v.x)*.5*n:0})}pickActuator(e,t){this.scene.updateMatrixWorld();let n=this.caster(e,t).intersectObjects(this.actuators.flatMap(e=>e.solids),!1)[0];return n?n.object.userData.joint:null}pick(e,t){let n=this.parts.map(e=>e.fill).filter(e=>!!e),r=this.caster(e,t).intersectObjects(n,!1)[0];return r?r.object.userData.body:null}caster(e,t){let n=this.canvas.getBoundingClientRect(),r=new U((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),i=new mv;return i.setFromCamera(r,this.camera),i}home(e=`three`){this.angle=e;let t=this.framing.direction(e),n=this.framing.distance(this.camera,t);this.camera.near=Math.min(.03,n*.015),this.camera.far=Math.max(40,n*8),this.camera.updateProjectionMatrix(),this.controls.minDistance=n*.15,this.controls.maxDistance=n*4,this.controls.target.copy(this.center),this.camera.position.copy(this.center).addScaledVector(t,n),this.controls.update()}setTheme(e,t){let n=i9(e,t);this.ink.set(n.ink),this.accent.set(n.accent),this.dark=e===`dark`,this.renderer.setClearColor(n.background,1),this.scene.background.set(n.background);let r=this.glassMat.uniforms;r.color.value.set(n.fill),r.opacity.value=n.fillOpacity,r.sheenColor.value.set(n.ink),r.sheen.value=n.sheen,this.lineOpacity=Math.min(.85,this.baseOpacity*n.lineGain),this.virtualBox&&this.virtualBox.material.color.set(n.accent);for(let e of this.floorLines)e.material.color.set(e.tick?n.tick:n.ring);this.bloom.strength=n.bloom,this.bloom.enabled=n.bloom>0,this.mark([...this.hot],[...this.faulty])}render(){this.controls.update(),this.composer.render()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;e&&t&&(this.renderer.setSize(e,t,!1),this.composer.setSize(e,t),this.bloom.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.framed&&this.home(this.angle))}dispose(){this.resizeObserver.disconnect(),this.controls.dispose();let e=new Set,t=new Set([this.depthMat,this.glassMat]);this.scene.traverse(n=>{if(n instanceof hp||n instanceof hm){this.sharedGeometries.has(n.geometry)||e.add(n.geometry);for(let e of Array.isArray(n.material)?n.material:[n.material])t.add(e)}});for(let t of e)t.dispose();for(let e of t)e.dispose();for(let e of this.composer.passes)e.dispose();this.composer.dispose(),this.renderer.dispose()}get marked(){return{hot:this.hot,faulty:this.faulty}}},u9=Symbol.for(`pv`),d9=0;function Z(t,n,r,i,a,o){n||={};var s,c,l=n;if(`ref`in l&&typeof t!=`function`)for(c in l={},n)c==`ref`?s=n[c]:l[c]=n[c];var u={type:t,props:l,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:u9,__v:--d9,__i:-1,__u:0};return(a||o)&&(u.__source=a,u.__self=o),e.vnode&&e.vnode(u),u}var f9=e=>`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,p9={actuator:`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="1.2"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.5 1.5M16.5 16.5L18 18M6 18l1.5-1.5M16.5 7.5L18 6"/></svg>
`,humanoid:`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><rect x="9.4" y="1.6" width="5.2" height="4.4" rx="1.6"/><path d="M10.8 3.7h2.4"/><path d="M12 6v1"/><rect x="8.6" y="7" width="6.8" height="6.6" rx="1.3"/><path d="M8.6 8.4l-2 4.2l.6 3.2"/><path d="M15.4 8.4l2 4.2l-.6 3.2"/><path d="M9.6 13.6v1.3h4.8v-1.3"/><path d="M10.4 14.9l-.5 4.1l-.3 3.3"/><path d="M13.6 14.9l.5 4.1l.3 3.3"/><path d="M8.4 22.4h2"/><path d="M13.6 22.4h2"/></svg>
`,bolt:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-bolt"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11" />
</svg>`,brain:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-brain"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8" />
  <path d="M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8" />
  <path d="M17.5 16a3.5 3.5 0 0 0 0 -7h-.5" />
  <path d="M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0" />
  <path d="M6.5 16a3.5 3.5 0 0 1 0 -7h.5" />
  <path d="M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10" />
</svg>`,chart:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-chart-bar"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" />
  <path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10" />
  <path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14" />
  <path d="M4 20h14" />
</svg>`,check:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-circle-check"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
  <path d="M9 12l2 2l4 -4" />
</svg>`,cpu:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-cpu"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 6a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -12" />
  <path d="M9 9h6v6h-6l0 -6" />
  <path d="M3 10h2" />
  <path d="M3 14h2" />
  <path d="M10 3v2" />
  <path d="M14 3v2" />
  <path d="M21 10h-2" />
  <path d="M21 14h-2" />
  <path d="M14 21v-2" />
  <path d="M10 21v-2" />
</svg>`,cube:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-cube"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M21 16.008v-8.018a1.98 1.98 0 0 0 -1 -1.717l-7 -4.008a2.016 2.016 0 0 0 -2 0l-7 4.008c-.619 .355 -1 1.01 -1 1.718v8.018c0 .709 .381 1.363 1 1.717l7 4.008a2.016 2.016 0 0 0 2 0l7 -4.008c.619 -.355 1 -1.01 1 -1.718" />
  <path d="M12 22v-10" />
  <path d="M12 12l8.73 -5.04" />
  <path d="M3.27 6.96l8.73 5.04" />
</svg>`,flask:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-flask"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M9 3l6 0" />
  <path d="M10 9l4 0" />
  <path d="M10 3v6l-4 11a.7 .7 0 0 0 .5 1h11a.7 .7 0 0 0 .5 -1l-4 -11v-6" />
</svg>`,stop:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-hand-stop"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M8 13v-7.5a1.5 1.5 0 0 1 3 0v6.5" />
  <path d="M11 5.5v-2a1.5 1.5 0 1 1 3 0v8.5" />
  <path d="M14 5.5a1.5 1.5 0 0 1 3 0v6.5" />
  <path d="M17 7.5a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7a69.74 69.74 0 0 1 -.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47" />
</svg>`,home:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-home"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 12l-2 0l9 -9l9 9l-2 0" />
  <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" />
  <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" />
</svg>`,rocket:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-rocket"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3 -5a9 9 0 0 0 6 -8a3 3 0 0 0 -3 -3a9 9 0 0 0 -8 6a6 6 0 0 0 -5 3" />
  <path d="M7 14a6 6 0 0 0 -3 6a6 6 0 0 0 6 -3" />
  <path d="M14 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
</svg>`,route:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-route"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
  <path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4" />
  <path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5" />
</svg>`,search:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-search"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
  <path d="M21 21l-6 -6" />
</svg>`,server:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-server-2"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 7a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-2" />
  <path d="M3 15a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -2" />
  <path d="M7 8l0 .01" />
  <path d="M7 16l0 .01" />
  <path d="M11 8h6" />
  <path d="M11 16h6" />
</svg>`,settings:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-settings"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065" />
  <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
</svg>`,shield:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-shield-check"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06" />
  <path d="M15 19l2 2l4 -4" />
</svg>`,stack:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-stack-2"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M12 4l-8 4l8 4l8 -4l-8 -4" />
  <path d="M4 12l8 4l8 -4" />
  <path d="M4 16l8 4l8 -4" />
</svg>`,steering:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-steering-wheel"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
  <path d="M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
  <path d="M12 14l0 7" />
  <path d="M10 12l-6.75 -2" />
  <path d="M14 12l6.75 -2" />
</svg>`,target:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-target-arrow"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
  <path d="M12 7a5 5 0 1 0 5 5" />
  <path d="M13 3.055a9 9 0 1 0 7.941 7.945" />
  <path d="M15 6v3h3l3 -3h-3v-3l-3 3" />
  <path d="M15 9l-3 3" />
</svg>`,tool:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-tool"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5" />
</svg>`,trending:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-trending-up"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 17l6 -6l4 4l8 -8" />
  <path d="M14 7l7 0l0 7" />
</svg>`,down:f9(`<path d="m6 9 6 6 6-6"/>`),help:f9(`<path d="M12 18v.01M9 9a3 3 0 1 1 4.4 2.66c-1 .5-1.4 1.1-1.4 2.34"/><circle cx="12" cy="12" r="9"/>`),code:f9(`<path d="M7 7l-5 5 5 5m10-10 5 5-5 5m-3-13-4 16"/>`),more:f9(`<path stroke-width="3" d="M5 12h.01M12 12h.01M19 12h.01"/>`),plus:f9(`<path d="M4 12h16M12 4v16"/>`),up:f9(`<path d="M12 20V4m-6 6 6-6 6 6"/>`),next:f9(`<path d="M12 4v16m-6-6 6 6 6-6"/>`),copy:f9(`<rect x="8" y="8" width="13" height="13" rx="1"/><path d="M15 5V3H3v12h2"/>`),play:f9(`<path d="M7 4v16l13 -8z"/>`),pause:f9(`<path d="M6 5h4v14h-4z"/><path d="M14 5h4v14h-4z"/>`),reset:f9(`<path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>`),expand:f9(`<path d="M16 4h4v4"/><path d="M14 10l6 -6"/><path d="M8 20h-4v-4"/><path d="M4 20l6 -6"/>`),shrink:f9(`<path d="M5 9h4v-4"/><path d="M3 3l6 6"/><path d="M19 15h-4v4"/><path d="M15 15l6 6"/>`),fold:f9(`<path d="M5 12h14"/>`),close:f9(`<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>`),plug:f9(`<path d="M9.785 6l8.215 8.215l-2.054 2.054a5.81 5.81 0 1 1 -8.215 -8.215l2.054 -2.054z"/><path d="M4 20l3.5 -3.5"/><path d="M15 4l-3.5 3.5"/><path d="M20 9l-3.5 3.5"/>`),unplug:f9(`<path d="M16.123 16.092l-.177 .177a5.81 5.81 0 1 1 -8.215 -8.215l.159 -.159"/><path d="M4 20l3.5 -3.5"/><path d="M15 4l-3.5 3.5"/><path d="M20 9l-3.5 3.5"/><path d="M3 3l18 18"/>`),download:f9(`<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4v12"/>`),upload:f9(`<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 9l5 -5l5 5"/><path d="M12 4v12"/>`),alert:f9(`<path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/>`),push:f9(`<path d="M5 12h14"/><path d="M13 6l6 6l-6 6"/><path d="M5 7v10"/>`),eye:f9(`<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/>`),camera:f9(`<path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2"/><path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>`),grid:f9(`<path d="M4 4h6v6h-6z"/><path d="M14 4h6v6h-6z"/><path d="M4 14h6v6h-6z"/><path d="M14 14h6v6h-6z"/>`),lock:f9(`<path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6z"/><path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/><path d="M8 11v-4a4 4 0 1 1 8 0v4"/>`),ruler:f9(`<path d="M5 4h14a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-7a1 1 0 0 0 -1 1v7a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1"/><path d="M4 8l2 0"/><path d="M4 12l3 0"/><path d="M4 16l2 0"/><path d="M8 4l0 2"/><path d="M12 4l0 3"/><path d="M16 4l0 2"/>`),spring:f9(`<path d="M12 3v3"/><path d="M8 7l8 2l-8 2l8 2l-8 2l8 2"/><path d="M12 18v3"/>`),table:f9(`<path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z"/><path d="M3 10h18"/><path d="M10 3v18"/>`),chevron:f9(`<path d="M9 6l6 6l-6 6"/>`),keyboard:f9(`<path d="M2 8a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2l0 -8"/><path d="M6 10l0 .01"/><path d="M10 10l0 .01"/><path d="M14 10l0 .01"/><path d="M18 10l0 .01"/><path d="M6 14l0 .01"/><path d="M18 14l0 .01"/><path d="M10 14l4 .01"/>`),gantry:f9(`<path d="M4 21v-17h16v17"/><path d="M2 21h4"/><path d="M18 21h4"/><path d="M12 4v5"/><path d="M12 9a2 2 0 1 1 -2 2"/>`),hangar:f9(`<path d="M3 21v-9a9 7 0 0 1 18 0v9"/><path d="M2 21h20"/><path d="M8 21v-5h8v5"/><path d="M8 18.5h8"/>`),jump:f9(`<path d="M12 4v10"/><path d="M8 8l4 -4l4 4"/><path d="M4 20h16"/>`),sun:f9(`<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/>`),moon:f9(`<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/>`),pin:f9(`<path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4"/><path d="M9 15l-4.5 4.5"/><path d="M14.5 4l5.5 5.5"/>`)};function Q({name:e,size:t=16,label:n}){let r=p9[e]??p9.cube;return Z(`span`,{class:`icon`,role:n?`img`:void 0,"aria-label":n,"aria-hidden":!n||void 0,style:{width:`${t}px`,height:`${t}px`},dangerouslySetInnerHTML:{__html:r}})}function m9(){let e=_r.value;return e?Z(`div`,{class:`notice ${e.tone}`,role:e.tone===`error`?`alert`:`status`,children:[Z(Q,{name:e.tone===`error`?`alert`:`check`}),Z(`span`,{children:e.text})]}):null}function h9({blocked:e,onClick:t,class:n=`btn`,title:r,pressed:i,label:a,children:o}){return Z(`button`,{class:`${n}${e?` is-blocked`:``}`,type:`button`,"aria-disabled":e?`true`:void 0,"aria-pressed":i,"aria-label":a,title:e||r,onClick:()=>{e?B(e):t()},children:o})}function $({label:e,value:t,unit:n,assumed:r,title:i}){return Z(`div`,{class:`readout${r?` assumed`:``}`,title:i,children:[Z(`span`,{class:`key`,children:e}),Z(`span`,{class:`value`,children:[t,n?Z(`small`,{children:n}):null]})]})}function g9({count:e,done:t,current:n,label:r}){let i=[];for(let r=0;r<e;r++){let e=r<t?`done`:r===t&&n?`now`:``;i.push(Z(`i`,{class:e},r))}return Z(`div`,{class:`segments`,style:{gridTemplateColumns:`repeat(${e}, 1fr)`},role:`progressbar`,"aria-valuemin":0,"aria-valuemax":e,"aria-valuenow":t,"aria-label":r,children:i})}function _9({icon:e,label:t,onClick:n,pressed:r,blocked:i}){return Z(h9,{class:`btn ghost icon`,label:t,title:t,pressed:r,blocked:i,onClick:n,children:Z(Q,{name:e,size:16})})}function v9({options:e,value:t,onChange:n,label:r}){return Z(`div`,{class:`seg-choice`,role:`group`,"aria-label":r,children:e.map(e=>Z(`button`,{type:`button`,class:e.blocked?`is-blocked`:void 0,"aria-pressed":e.value===t,"aria-disabled":e.blocked?`true`:void 0,title:e.blocked||void 0,onClick:()=>e.blocked?B(e.blocked):n(e.value),children:e.label},e.value))})}function y9({tone:e,children:t}){return Z(`span`,{class:`status ${e}`,children:t})}function b9({share:e,hot:t=.75,label:n}){let r=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));return Z(`span`,{class:`meter${r>=t?` hot`:``}`,role:`meter`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(r*100),"aria-label":n,children:Z(`i`,{style:{width:`${r*100}%`}})})}function x9({title:e,children:t}){return Z(`div`,{class:`empty`,children:[Z(`p`,{class:`t-title`,children:e}),t?Z(`p`,{class:`t-meta`,children:t}):null]})}var S9={normal:{w:380,h:420},large:{w:640,h:640},full:{w:0,h:0}};function C9(e,t){return e.type===2?t==null?`—`:Y(t*1e3,1)+` mm`:C8(t)}function w9({assets:e}){let t=I(null),n=I(null),r=I(null),i=I([]),a=I(null),[o,s]=P(`normal`),[c,l]=P(null),[u,d]=b8();F(()=>{u&&s(`normal`)},[u]);let[f,p]=P(!1),[m,h]=P(null),g=e.meta,_=g.joints.filter(e=>e.motor||e.passive),v=yn(()=>!!ur.value&&ur.value.state!==`disconnected`),y=gr.value,b=y?.kind===`joint`?g.joints[y.id]:null,x=y?.kind===`body`?g.bodies[y.id]:null,S=f||o!==`normal`;F(()=>{if(!t.current||u)return;let n=new l9(t.current,e);a.current=n;let r=cn(()=>n.setTheme(mx.value,hx.value)),o=_.map(e=>e.id),s=[];i.current=s;let c=new Map,l=0,d=0,f=e=>{if(l=requestAnimationFrame(f),e-d<30)return;d=e;let t=C(g.qpos0,g.stand),r=T();n.update(t,lr.value,w()),_.forEach((e,t)=>{let n=r[t],i=e.motor?.peak_torque??0;c.set(e.id,{load:n.torque!==null&&i>0?Math.abs(n.torque)/i:0,mode:n.online?n.fault?`fault`:n.armed?`armed`:`ok`:`off`,lit:O.current===e.id||k.current===e.id})}),n.drive(e=>c.get(e),e),n.projectJoints(o,s),E(s,r),n.render()};return l=requestAnimationFrame(f),()=>{r(),cancelAnimationFrame(l),n.dispose(),a.current=null}},[e,u]),En(()=>{let e=a.current,t=gr.value,n=ur.value;if(!e)return;let r=[];t?.kind===`joint`&&r.push(g.joints[t.id].body),t?.kind===`body`&&r.push(g.bodies[t.id].link);let i=[];if(n&&xr.value===`robot`)for(let e of g.joints)e.motor&&n.joints[e.name]?.fault&&i.push(e.body);e.mark(r,i)});function C(e,t){let n=Cr.frame?.qpos??t??e;if(xr.value!==`robot`||!ur.value||ur.value.state===`disconnected`)return n;let r=Float64Array.from(t),i=ur.value;for(let e of g.joints){let t=i.joints[e.name];t&&t.q!==null&&e.type===3&&(r[e.qpos]=t.q)}return i.imu&&r.set(i.imu.quat,3),r}function w(){let e=Cr.frame;return e?g.struts.map((t,n)=>{let r=e.struts[n]?.[0];return r===void 0?0:(r-(t.length_min+t.length_max)/2)/((t.length_max-t.length_min)/2)}):[]}function T(){let e=Cr.frame,t=ur.value,n=xr.value===`robot`&&t&&t.state!==`disconnected`;return _.map(r=>{if(n&&r.motor){let e=t.joints[r.name];return{online:!!e?.online,fault:e?.fault??null,armed:t.state===`armed`,angle:e?.q??NaN,torque:e?.tau??null,temp:e?.temp??null,target:e?.target??null}}let i=g.actuators.findIndex(e=>e.joint===r.name);return{online:!0,fault:null,armed:!1,angle:e?.qpos[r.qpos]??g.stand[r.qpos],torque:i>=0&&e?e.motors[i]?.[2]??null:null,temp:null,target:i>=0&&e?e.motors[i]?.[3]??null:null}})}function E(e,t){let i=n.current,a=r.current;if(!i||!a)return;let o=i.querySelectorAll(`[data-marker]`),s=i.querySelectorAll(`[data-tag]`),c=i.clientWidth,l=[];o.forEach(n=>{let r=Number(n.dataset.marker),i=e[r],a=t[r];n.style.transform=`translate(${i.x}px, ${i.y}px)`,n.style.visibility=i.visible?`visible`:`hidden`;let o=`${Math.round(Math.max(11,(i.size??0)*1.15))}px`;n.style.getPropertyValue(`--r`)!==o&&n.style.setProperty(`--r`,o);let s=_[r],u=s.passive?`passive`:a.online?a.fault?`fault`:a.armed?`armed`:`ok`:`off`;n.dataset.state!==u&&(n.dataset.state=u),(D.current||a.fault||O.current===s.id||k.current===s.id)&&i.visible&&l.push({i:r,side:i.x<c/2?`l`:`r`,y:i.y})});let u=new Map;for(let e of[`l`,`r`]){let t=l.filter(t=>t.side===e).sort((e,t)=>e.y-t.y),n=34;for(let r of t){let t=Math.max(r.y,n);n=t+30,u.set(r.i,{x:e===`l`?12:c-12,y:t,side:e})}}let d=``;s.forEach(n=>{let r=Number(n.dataset.tag),i=u.get(r);if(!i){n.style.visibility=`hidden`;return}let a=e[r],o=t[r];n.style.visibility=`visible`,n.dataset.side=i.side,n.style.transform=i.side===`l`?`translate(${i.x}px, ${i.y-13}px)`:`translate(calc(${i.x}px - 100%), ${i.y-13}px)`;let s=n.querySelector(`[data-value]`);s&&(s.textContent=o.fault?`FAULT`:o.online?C9(_[r],o.angle):`NO REPLY`);let c=i.side===`l`?i.x+n.offsetWidth+6:i.x-n.offsetWidth-6,l=i.side===`l`?c+16:c-16;d+=`M${c},${i.y} L${l},${i.y} L${a.x},${a.y} `}),a.querySelector(`path`).setAttribute(`d`,d)}let D=I(S),O=I(m),k=I(null);D.current=S,O.current=m,k.current=b?.id??null;function A(e){if(!t.current)return null;let n=t.current.getBoundingClientRect(),r=null,a=1/0;return i.current.forEach((t,i)=>{if(!t.visible||!_[i])return;let o=Math.hypot(e.clientX-n.left-t.x,e.clientY-n.top-t.y);o<=Math.max(13,(t.size??0)*1.15)&&o<a&&(a=o,r=_[i].id)}),r}let j=o===`normal`?c??S9.normal:S9[o],ee=o===`full`?void 0:{width:`${j.w}px`,height:`${j.h}px`},M=xr.value===`robot`&&v.value,te=g.joints.filter(e=>e.motor).length;return u?Z(`button`,{class:`anatomy-folded`,type:`button`,onClick:()=>d(!1),"aria-label":`Show the anatomy view`,children:[Z(Q,{name:`humanoid`,size:18}),Z(`span`,{children:`Anatomy`})]}):Z(`section`,{class:`anatomy brackets anatomy-${o}`,style:ee,"aria-label":`Anatomy view`,children:[Z(`header`,{class:`anatomy-head`,children:[Z(`h2`,{class:`t-headline`,children:`Anatomy`}),Z(`select`,{class:`input joint-picker`,"aria-label":`Inspect a joint`,value:b?.id??``,onChange:e=>{let t=e.currentTarget.value;gr.value=t===``?null:{kind:`joint`,id:Number(t)}},children:[Z(`option`,{value:``,children:[te,` motors · `,M?`robot`:`sim`]}),_.map(e=>Z(`option`,{value:e.id,children:[tx(e.name),e.passive?` (passive)`:``]},e.id))]}),Z(`div`,{class:`anatomy-tools`,children:[!g.robot.simulation_only&&Z(v9,{label:`Data source`,value:M?`robot`:`sim`,options:[{value:`sim`,label:`Sim`},{value:`robot`,label:`Robot`,blocked:!v.value&&`Connect the robot first, in Connect. Until then this shows the simulation.`}],onChange:e=>xr.value=e}),Z(_9,{icon:`table`,label:f?`Hide motor labels`:`Show every motor label`,pressed:f,onClick:()=>p(!f)}),Z(_9,{icon:`reset`,label:`Reset the view`,onClick:()=>a.current?.home()}),Z(_9,{icon:o===`normal`?`expand`:`shrink`,label:o===`normal`?`Enlarge`:`Make smaller`,onClick:()=>s(o===`normal`?`large`:`normal`)}),Z(_9,{icon:`grid`,label:o===`full`?`Leave full screen`:`Full screen`,pressed:o===`full`,onClick:()=>s(o===`full`?`normal`:`full`)}),Z(_9,{icon:`fold`,label:`Fold away`,onClick:()=>d(!0)})]})]}),Z(`div`,{class:`anatomy-stage`,children:[Z(`canvas`,{ref:t,onClick:function(e){let t=a.current;if(!t)return;let n=A(e)??t.pickActuator(e.clientX,e.clientY);if(n!==null){gr.value={kind:`joint`,id:n};return}let r=t.pick(e.clientX,e.clientY);if(r===null){gr.value=null;return}let i=g.bodies[r].link,o=g.joints.find(e=>e.body===i&&(e.motor||e.passive));gr.value=o?{kind:`joint`,id:o.id}:{kind:`body`,id:r}},onPointerMove:e=>h(A(e)),onPointerLeave:()=>h(null),"aria-label":`Wireframe robot: drag to turn, scroll to zoom, click a part to select it`}),Z(`svg`,{ref:r,class:`anatomy-leaders`,"aria-hidden":`true`,children:Z(`path`,{d:``})}),Z(`div`,{ref:n,class:`anatomy-layer`,"aria-hidden":`true`,children:[_.map((e,t)=>Z(`span`,{"data-marker":t,class:`marker${b?.id===e.id?` selected`:``}${m===e.id?` hovered`:``}`,children:Z(`i`,{})},e.id)),_.map((e,t)=>Z(`span`,{"data-tag":t,class:`tag${b?.id===e.id?` selected`:``}`,children:[Z(`b`,{children:tx(e.name)}),Z(`span`,{"data-value":!0,class:`num`,children:`—`})]},`t${e.id}`))]})]}),Z(T9,{joint:b,body:x,robot:!!M}),o===`full`?null:Z(`span`,{class:`anatomy-resize`,onPointerDown:function(e){e.preventDefault();let t=e.currentTarget.parentElement.getBoundingClientRect(),n=e.clientX,r=e.clientY,i=e=>{let i=window.innerWidth*.8,a=window.innerHeight-120;l({w:Math.min(i,Math.max(280,t.width+(n-e.clientX))),h:Math.min(a,Math.max(300,t.height+(e.clientY-r)))}),s(`normal`)},a=()=>{window.removeEventListener(`pointermove`,i),window.removeEventListener(`pointerup`,a)};window.addEventListener(`pointermove`,i),window.addEventListener(`pointerup`,a)},"aria-hidden":`true`,title:`Drag to resize`})]})}function T9({joint:e,body:t,robot:n}){let r=nr.value,[,i]=P(0);if(F(()=>{let e=window.setInterval(()=>i(e=>e+1),120);return()=>window.clearInterval(e)},[]),!r)return null;if(!e&&!t)return Z(`p`,{class:`anatomy-hint t-meta`,children:`Pick a joint above or select a part in the model. Drag to turn and scroll to zoom.`});if(t){let e=r.links.find(e=>e.body===t.link);return Z(`div`,{class:`anatomy-details`,children:[Z(`div`,{class:`t-title`,children:t.label}),Z(`div`,{class:`anatomy-facts`,children:[Z(`span`,{children:[Z(`em`,{children:`Part`}),Z(`span`,{class:`num`,children:[Y(t.mass*1e3,0),` g`]})]}),Z(`span`,{children:[Z(`em`,{children:`Link`}),Z(`span`,{children:e?.label??`—`})]}),Z(`span`,{children:[Z(`em`,{children:`Link mass`}),Z(`span`,{class:`num`,children:[Y(e?.mass??0,2),` kg`]})]})]})]})}let a=e,o=Cr.frame,s=ur.value,c=r.actuators.findIndex(e=>e.joint===a.name),l=n&&s?s.joints[a.name]:null,u=l?.q??o?.qpos[a.qpos]??null,d=l?.tau??(c>=0?o?.motors[c]?.[2]:null)??null,f=l?.target??(c>=0?o?.motors[c]?.[3]:null)??null,p=a.motor?.peak_torque??0;return Z(`div`,{class:`anatomy-details`,children:[Z(`div`,{class:`t-title`,children:[tx(a.name),a.passive?` · passive`:``]}),Z(`div`,{class:`anatomy-facts`,children:[Z(`span`,{children:[Z(`em`,{children:a.type===2?`Position`:`Angle`}),Z(`span`,{class:`num`,children:C9(a,u)})]}),a.motor?Z(`span`,{children:[Z(`em`,{children:`Target`}),Z(`span`,{class:`num`,children:c8(r.robot.drive,a.name)?Y(f,2)+` rad/s`:C9(a,f)})]}):null,a.motor?Z(`span`,{class:`wide`,children:[Z(`em`,{children:a.type===2?`Force`:`Torque`}),Z(`span`,{class:`num`,children:[Y(d,1),` / `,Y(p,0),` `,a.type===2?`N`:`N·m`]}),Z(b9,{share:Math.abs(d??0)/Math.max(p,1e-6),label:a.type===2?`Force against peak`:`Torque against peak`})]}):null,a.motor&&!r.robot.simulation_only?Z(`span`,{children:[Z(`em`,{children:`Drive`}),Z(`span`,{class:`num`,children:[a.motor.bus,` · node `,a.motor.node]})]}):null,a.motor?Z(`span`,{children:[Z(`em`,{children:`Actuator`}),Z(`span`,{children:a.motor.label})]}):null,l?.temp!==void 0&&l?.temp!==null?Z(`span`,{children:[Z(`em`,{children:`Temp`}),Z(`span`,{class:`num`,children:[Y(l.temp,0),` °C`]})]}):null,l?.fault?Z(`span`,{class:`wide fault`,children:[Z(`em`,{children:`Fault`}),Z(`span`,{children:l.fault})]}):null]})]})}var E9=z(null),eS={dark:[`#5C5C5C`,`#8A8A8A`,`#B4B4B4`,`#F2F2F2`],light:[`#8A8A8A`,`#686868`,`#444444`,`#121212`]};function tS(e,t,n=3){if(!Number.isFinite(e)||!Number.isFinite(t))return[];t-e<1e-9&&(t=e+1);let r=(t-e)/n,i=10**Math.floor(Math.log10(r)),a=[1,2,2.5,5,10].map(e=>e*i).find(e=>e>=r)??r,o=[];for(let n=Math.ceil(e/a)*a;n<=t+a*1e-6;n+=a)o.push(Number(n.toFixed(10)));return o}var nS=[{key:`score`,label:`Score per try`,format:e=>Y(e,2)},{key:`falls`,label:`Tries ending in a fall`,format:e=>`${Y(e*100,0)}%`,lower:!0},{key:`length`,label:`Try length`,format:e=>`${Y(e,1)} s`},{key:`speed_error`,label:`Speed error`,format:e=>`${Y(e,2)} m/s`,lower:!0}];function rS({history:e,metric:t,phases:n,width:r=340,height:i=74,stepLabel:a=e=>w8(e)+` moves`}){let o={l:34,r:8,t:6,b:16},s=e.filter(e=>e[t.key]!==null&&Number.isFinite(e[t.key])),c=s.map(e=>e.steps),l=s.map(e=>e[t.key]),u=e[e.length-1]?.total??1,d=Math.max(u,c[c.length-1]??1),f=Math.min(...l),p=Math.max(...l);l.length||(f=0,p=1),t.key===`falls`&&(f=0,p=Math.max(p,.05));let m=tS(f,p,2),h=Math.min(f,m[0]??f),g=Math.max(p,m[m.length-1]??p),_=e=>o.l+e/d*(r-o.l-o.r),v=e=>o.t+(1-(e-h)/(g-h||1))*(i-o.t-o.b),y=s.map((e,n)=>`${n?`L`:`M`}${_(e.steps).toFixed(1)},${v(e[t.key]).toFixed(1)}`).join(``),b=s.length?`${y}L${_(c[c.length-1]).toFixed(1)},${v(h)}L${_(c[0]).toFixed(1)},${v(h)}Z`:``,x=E9.value,S=x===null?null:s.reduce((e,t)=>!e||Math.abs(t.steps-x)<Math.abs(e.steps-x)?t:e,null),C=S??s[s.length-1],w=s[s.length-1];return Z(`figure`,{class:`curve`,children:[Z(`figcaption`,{children:[Z(`span`,{class:`curve-title`,children:t.label}),Z(`span`,{class:`curve-value num`,children:C?t.format(C[t.key]):`—`}),S?Z(`span`,{class:`curve-at num`,children:[`at `,a(S.steps)]}):null]}),Z(`svg`,{viewBox:`0 0 ${r} ${i}`,width:`100%`,height:i,tabIndex:0,role:`img`,"aria-label":`${t.label}: latest ${w?t.format(w[t.key]):`not yet`}. Use left and right arrows to read earlier values.`,onPointerMove:function(e){let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*r;E9.value=Math.max(0,Math.min(d,(n-o.l)/(r-o.l-o.r)*d))},onPointerLeave:()=>E9.value=null,onKeyDown:function(e){if(!s.length)return;let t=S?s.indexOf(S):s.length-1;if(e.key===`ArrowLeft`)E9.value=s[Math.max(0,t-1)].steps;else if(e.key===`ArrowRight`)E9.value=s[Math.min(s.length-1,t+1)].steps;else if(e.key===`Escape`)E9.value=null;else return;e.preventDefault()},onBlur:()=>E9.value=null,children:[m.map(e=>Z(`g`,{children:[Z(`line`,{x1:o.l,x2:r-o.r,y1:v(e),y2:v(e),class:`grid-line`}),Z(`text`,{x:o.l-6,y:v(e)+3,class:`tick`,"text-anchor":`end`,children:t.key===`falls`?`${Math.round(e*100)}%`:w8(e)})]},e)),n.map(e=>Z(`g`,{children:[Z(`line`,{x1:_(e.step),x2:_(e.step),y1:o.t,y2:i-o.b,class:`phase-line`}),Z(`text`,{x:_(e.step)+3,y:i-4,class:`tick`,children:e.label})]},e.step)),b?Z(`path`,{d:b,class:`curve-area`}):null,y?Z(`path`,{d:y,class:`curve-line`}):null,w?Z(`circle`,{cx:_(w.steps),cy:v(w[t.key]),r:4,class:`curve-dot`}):null,S?Z(`g`,{children:[Z(`line`,{x1:_(S.steps),x2:_(S.steps),y1:o.t,y2:i-o.b,class:`crosshair`}),Z(`circle`,{cx:_(S.steps),cy:v(S[t.key]),r:4,class:`curve-dot`})]}):null]})]})}function iS({rewards:e,labels:t}){let n=Object.entries(e).filter(([,e])=>Math.abs(e)>1e-4).sort((e,t)=>t[1]-e[1]),r=Math.max(1e-6,...n.map(([,e])=>Math.abs(e))),[i,a]=P(null);return n.length?Z(`div`,{class:`reward-bars`,role:`table`,"aria-label":`Points per try from each reward`,children:n.map(([e,n])=>{let o=Math.abs(n)/r;return Z(`div`,{class:`reward-row${i===e?` hover`:``}`,role:`row`,tabIndex:0,onPointerEnter:()=>a(e),onPointerLeave:()=>a(null),onFocus:()=>a(e),onBlur:()=>a(null),children:[Z(`span`,{class:`reward-name`,role:`cell`,children:t[e]??e}),Z(`span`,{class:`reward-track`,role:`cell`,"aria-hidden":`true`,children:[Z(`span`,{class:`reward-zero`}),Z(`i`,{class:n>=0?`gain`:`cost`,style:n>=0?{left:`50%`,width:`${o*50}%`}:{right:`50%`,width:`${o*50}%`}})]}),Z(`span`,{class:`reward-value num`,role:`cell`,children:[n>=0?`+`:`−`,Y(Math.abs(n),2)]})]},e)})}):null}function aS({report:e,params:t,x:n,y:r,cad:i}){let a={l:44,r:12,t:12,b:34},o=e.keys.indexOf(n),s=e.keys.indexOf(r),c=t[n],l=t[r],[u,d]=P(null),f=e.candidates.map((e,t)=>({...e,i:t})).filter(e=>e.score!==null).map(e=>e.score).sort((e,t)=>e-t),p=e=>f.length<2?3:Math.min(3,Math.floor((f.findIndex(t=>t>=e)+.5)/f.length*4));if(!c||!l||o<0||s<0)return null;let m=e=>a.l+(e-c.range[0])/(c.range[1]-c.range[0]||1)*(340-a.l-a.r),h=e=>a.t+(1-(e-l.range[0])/(l.range[1]-l.range[0]||1))*(250-a.t-a.b),g=tS(c.range[0],c.range[1],4),_=tS(l.range[0],l.range[1],4),v=e.chosen,y=u===null?null:e.candidates[u];return Z(`figure`,{class:`scatter`,children:[Z(`svg`,{viewBox:`0 0 340 250`,width:`100%`,role:`img`,"aria-label":`Design candidates by ${c.label} and ${l.label}; the chosen design is ${ex(v[n],c.unit,c.kind)}, ${ex(v[r],l.unit,l.kind)}`,children:[g.map(e=>Z(`g`,{children:[Z(`line`,{x1:m(e),x2:m(e),y1:a.t,y2:250-a.b,class:`grid-line`}),Z(`text`,{x:m(e),y:250-a.b+14,class:`tick`,"text-anchor":`middle`,children:w8(e)})]},`x${e}`)),_.map(e=>Z(`g`,{children:[Z(`line`,{x1:a.l,x2:340-a.r,y1:h(e),y2:h(e),class:`grid-line`}),Z(`text`,{x:a.l-6,y:h(e)+3,class:`tick`,"text-anchor":`end`,children:w8(e)})]},`y${e}`)),Z(`text`,{x:(a.l+340-a.r)/2,y:246,class:`axis-label`,"text-anchor":`middle`,children:[c.label,` (`,c.unit,`)`]}),Z(`text`,{x:10,y:(a.t+250-a.b)/2,class:`axis-label`,"text-anchor":`middle`,transform:`rotate(-90 10 ${(a.t+250-a.b)/2})`,children:[l.label,` (`,l.unit,`)`]}),Z(`g`,{class:`cad-mark`,children:[Z(`line`,{x1:m(i[n])-6,x2:m(i[n])+6,y1:h(i[r]),y2:h(i[r])}),Z(`line`,{x1:m(i[n]),x2:m(i[n]),y1:h(i[r])-6,y2:h(i[r])+6}),Z(`text`,{x:m(i[n])+8,y:h(i[r])-6,class:`tick`,children:`CAD`})]}),e.candidates.map((e,t)=>e.score===null?Z(`circle`,{cx:m(e.design[o]),cy:h(e.design[s]),r:3,class:`dot-unjudged`},t):Z(`circle`,{cx:m(e.design[o]),cy:h(e.design[s]),r:4,fill:eS[mx.value][p(e.score)],class:`dot`},t)),Z(`g`,{class:`chosen-mark`,children:[Z(`circle`,{cx:m(v[n]),cy:h(v[r]),r:6}),Z(`path`,{d:`M${m(v[n])-11},${h(v[r])-6}v-5h5M${m(v[n])+11},${h(v[r])+6}v5h-5`})]}),e.candidates.map((e,t)=>Z(`circle`,{cx:m(e.design[o]),cy:h(e.design[s]),r:12,class:`hit`,tabIndex:0,onPointerEnter:()=>d(t),onPointerLeave:()=>d(null),onFocus:()=>d(t),onBlur:()=>d(null)},`hit${t}`))]}),Z(`figcaption`,{class:`scatter-key`,children:[Z(`span`,{children:[Z(`i`,{class:`key-dot chosen`}),`Chosen design`]}),Z(`span`,{children:[Z(`i`,{class:`key-ramp`}),`Score, low to high`]}),Z(`span`,{children:[Z(`i`,{class:`key-cross`}),`CAD design`]})]}),y?Z(`div`,{class:`tooltip`,role:`status`,children:[Z(`strong`,{class:`num`,children:y.score===null?`Not judged yet`:`${Y(y.score,3)} points/s`}),Z(`span`,{children:[ex(y.design[o],c.unit,c.kind),` · `,ex(y.design[s],l.unit,l.kind),` · `,Y(y.height,3),` m tall · `,Y(y.seconds,0),` robot-s`]})]}):null]})}function oS({history:e,params:t,cad:n}){let r=e[e.length-1],i=et(()=>r?r.searched.map(e=>t[e]).filter(Boolean):[],[r,t]);return r?Z(`div`,{class:`tracks`,role:`table`,"aria-label":`Where the design search has settled for each value`,children:i.map(t=>{let i=t.range[1]-t.range[0]||1,a=e=>`${(e-t.range[0])/i*100}%`,o=r.mean[t.key],s=(r.spread[t.key]??0)*i;return Z(`div`,{class:`track-row`,role:`row`,children:[Z(`span`,{class:`track-name`,role:`cell`,children:t.label}),Z(`span`,{class:`track`,role:`cell`,"aria-label":`${t.label} settling at ${ex(r.chosen[t.key],t.unit,t.kind)}`,children:[Z(`span`,{class:`track-band`,style:{left:a(Math.max(t.range[0],o-s)),width:`${(Math.min(t.range[1],o+s)-Math.max(t.range[0],o-s))/i*100}%`}}),e.slice(-12,-1).map((e,n)=>e.mean[t.key]===void 0?null:Z(`i`,{class:`track-ghost`,style:{left:a(e.mean[t.key])}},n)),Z(`i`,{class:`track-cad`,style:{left:a(n[t.key])},title:`CAD design`}),Z(`i`,{class:`track-mean`,style:{left:a(o)}})]}),Z(`span`,{class:`track-value num`,role:`cell`,children:ex(r.chosen[t.key],t.unit,t.kind)})]},t.key)})}):null}function sS(){let[e,t]=b8(),[n,r]=P(`progress`),i=nr.value?.robot.design??{},a=Object.keys(i),[o,s]=P([a[0]??``,a[1]??``]),c=mr.value,l=c?hr.value[c]:void 0;if(!c||!l)return null;let u=l.history,d=fr.value.find(e=>e.name===c)?.skill??`walk`,f=d===`walk`||d===`move`,p=nS.filter(e=>f?e.key!==`length`:e.key!==`speed_error`),m=[];for(let e=1;e<u.length;e++)u[e].phase&&u[e].phase!==u[e-1].phase&&m.push({step:u[e].steps,label:cS(u[e].phase)});let h=Object.fromEntries(Object.values(i).map(e=>[e.key,e.default]));return e?Z(`button`,{class:`charts-folded`,type:`button`,onClick:()=>t(!1),children:[`Charts`,Z(`span`,{children:[` · `,c]})]}):Z(`section`,{class:`charts hud-panel`,"aria-label":`Charts for ${c}`,children:[Z(`header`,{class:`hud-panel-head`,children:[Z(`h2`,{class:`charts-run`,title:c,children:c}),Z(`div`,{class:`hud-panel-actions`,children:Z(_9,{icon:`fold`,label:`Fold the charts away`,onClick:()=>t(!0)})})]}),Z(`div`,{class:`charts-tabs`,children:Z(v9,{label:`Chart`,value:n,options:[{value:`progress`,label:`Progress`},...l.codesign?[{value:`design`,label:`Design`}]:[],{value:`table`,label:`Table`}],onChange:r})}),n===`progress`?u.length?Z(`div`,{class:`curves`,children:p.map(e=>Z(rS,{history:u,metric:e,phases:m},e.key))}):Z(`p`,{class:`t-meta`,children:`Waiting for the first round of practice.`}):null,n===`design`&&l.codesign?Z(`div`,{children:[Z(`div`,{class:`axis-pick`,children:[Z(`select`,{class:`input`,"aria-label":`Across`,value:o[0],onChange:e=>s([e.currentTarget.value,o[1]]),children:a.map(e=>Z(`option`,{value:e,children:i[e].label},e))}),Z(`span`,{class:`t-meta`,children:`against`}),Z(`select`,{class:`input`,"aria-label":`Up`,value:o[1],onChange:e=>s([o[0],e.currentTarget.value]),children:a.map(e=>Z(`option`,{value:e,children:i[e].label},e))})]}),Z(aS,{report:l.codesign,params:i,x:o[0],y:o[1],cad:h})]}):null,n===`table`?Z(`div`,{class:`table-wrap short`,children:Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Moves`}),Z(`th`,{children:`Score`}),Z(`th`,{children:`Falls`}),Z(`th`,{children:d===`walk`?`Speed err.`:`Length`}),Z(`th`,{children:`Phase`})]})}),Z(`tbody`,{children:u.slice(-40).reverse().map(e=>Z(`tr`,{children:[Z(`td`,{children:w8(e.steps)}),Z(`td`,{children:Y(e.score,2)}),Z(`td`,{children:[Y((e.falls??NaN)*100,0),`%`]}),Z(`td`,{children:d===`walk`?Y(e.speed_error,2):Y(e.length,1)}),Z(`td`,{children:cS(e.phase)})]},e.iteration))})]})}):null]})}function cS(e){return{warmup:`Warm-up`,search:`Search`,finetune:`Fine-tune`,fixed:`Fixed design`}[e]??e}var lS=[{id:`arm-decision`,robot:`studio_arm`,model:`Studio Arm`,title:`Make a decision`,concept:`Loops and joint position`,prompt:`The arm reaches twice. When will the gripper move?`,change:`Change the threshold from 12 to 30. Look for the choice at line 4 and both gripper readings in the trace.`},{id:`rover-turn`,robot:`studio_rover`,model:`Studio Rover`,title:`Measure a turn`,concept:`Speed and direction`,prompt:`Which way will the rover turn with a positive turn rate?`,change:`Change turn from 1 to −1. Compare the heading readings and the shape of the route.`},{id:`foot-loads`,robot:`studio_quadruped`,model:`Studio Quadruped`,title:`Compare foot loads`,concept:`Support and contact`,prompt:`How does moving one front leg change the load on that foot?`,change:`Compare the front-left readings before and after the move, then try a smaller angle. A gantry supports this exercise.`},{id:`policy-study`,robot:`luma_1`,model:`LUMA-1`,title:`Study a walking policy`,concept:`Learned control and sensors`,prompt:`Will a request for 0.2 m/s over one second move the model exactly 0.2 m?`,change:`Compare measured distance with your prediction. Try a slower request and check the tilt. This uses the example walking policy.`}].map(e=>({...e,...{studio_arm:{source:`joints`,code:`reach = 35
for i in range(2):
    move("elbow", reach - 10 * i, 0.6)
    if position("elbow") > 12:
        pose({"wrist": 10, "gripper": 30}, 0.4)
    else:
        wait(0.2)
    log(position("gripper"))
    home(0.6)`},studio_rover:{source:`joints`,code:`drive(1, forward=0.2)
log(velocity("left_wheel"))
drive(0.6, turn=1)
wait(0.4)
log(heading())
log(distance())`},studio_quadruped:{source:`joints`,code:`wait(0.4)
log(foot_load("front_left"))
move("front_left_swing", 5, 0.4)
log(foot_load("front_left"))
log(foot_load("rear_right"))
home(0.6)`},luma_1:{source:`run/luma1-walk`,code:`drive(1, forward=0.2)
wait(0.6)
log(distance())
log(tilt())`}}[e.robot]})),uS={hangar:{label:`Home`,icon:`home`,key:`1`,hint:`Choose or import a robot in the hangar`},program:{label:`Program`,icon:`code`,key:`0`,hint:`Build a sequence with steps or Python`},motions:{label:`Motions`,icon:`stack`,key:`7`,hint:`Browse the Motion Library and compare versions`},run:{label:`Run`,icon:`play`,key:`8`,hint:`Run a saved program in simulation`},train:{label:`Train`,icon:`flask`,key:`2`,hint:`Teach a skill and review learning curves`},device:{label:`Device`,icon:`server`,key:`9`,hint:`Inspect the paired Jetson in Device Manager`},design:{label:`Design`,icon:`ruler`,key:`3`,hint:`Adjust geometry and compare balance`},robot:{label:`Robot`,icon:`humanoid`,key:`6`,hint:`Inspect joints, hardware and motor maps`},connect:{label:`Connect`,icon:`plug`,key:`4`,hint:`Manage the separate, direct motor link`},deploy:{label:`Evaluate`,icon:`target`,key:`5`,hint:`Test trained policies and inspect results`}},dS=Object.keys(uS),fS=dS.slice(0,6),pS=dS.slice(6),mS=z(``),hS=z(``),gS=z(``),_S=z(void 0),vS=z(void 0),yS=z(void 0),bS=z(``),xS=z(``),SS=z(null),CS=e=>[`motions`,`program`,`run`,`device`].includes(e);function wS(e,t,n=``,r){ft(()=>{_S.value=void 0,hS.value=e,vS.value=t,bS.value=n,yS.value=r?{steps:r,id:String(Date.now())}:void 0,ar.value=`program`,SS.value=null})}function TS(e){ft(()=>{hS.value||=e.robot,_S.value=e,ar.value=`program`,SS.value=null})}function ES(e,t,n=!1){ft(()=>{gS.value=t,mS.value=e,ar.value=n?`run`:`motions`,SS.value=null})}function eC(e){ft(()=>{SS.value=null;let t=cr.value,n=(ar.value===`hangar`&&t&&t!==`import`?t:or.value)||``;if(e===`program`&&ar.value!==`program`)wS([`motions`,`run`].includes(ar.value)&&gS.value||n);else if((e===`motions`||e===`run`)&&(ar.value===`hangar`||ar.value===`program`)){let e=ar.value===`program`?_S.value?.robot??hS.value:n;e!==gS.value&&(mS.value=``),gS.value=e}ar.value=e})}function tC(){let[e,t,n]=location.hash.slice(1).split(`/`);if(!dS.includes(e))return;let r=``;try{r=decodeURIComponent(t||``)}catch{}/^[a-zA-Z0-9_-]{1,100}$/.test(r)||(r=``),ft(()=>{if(ar.value=e,SS.value=null,e===`hangar`&&(cr.value=r||null),e===`program`){let e=lS.find(e=>e.robot===r&&e.id===n);if(e){TS(e);return}_S.value=void 0,hS.value!==r&&(vS.value=void 0,bS.value=``,yS.value=void 0),hS.value=r}(e===`motions`||e===`run`)&&(mS.value=r)})}function nC(){let e=ar.value;if(e===`program`&&_S.value)return`#program/${_S.value.robot}/${_S.value.id}`;let t=e===`hangar`?cr.value:e===`program`?hS.value:e===`motions`||e===`run`?mS.value:``;return`#`+e+(t?`/`+encodeURIComponent(t):``)}var rC=[[`education`,`Education`,`Color-coded actions and larger labels`],[`futuristic`,`Futuristic`,`Original technical display with red accents`],[`contrast`,`High contrast`,`Bold outlines and stronger text contrast`]];function iC({close:e}){let t=px.value;return Z(`section`,{class:`settings-panel nav-popover`,"aria-label":`Studio settings`,children:[Z(`div`,{class:`mode-row`,children:[Z(`h2`,{class:`t-headline`,children:`Settings`}),Z(_9,{icon:`close`,label:`Close settings`,onClick:e})]}),Z(`fieldset`,{class:`skin-list`,children:[Z(`legend`,{children:`Theme`}),rC.map(([e,n,r])=>Z(`label`,{children:[Z(`input`,{type:`radio`,name:`skin`,value:e,"aria-label":n,checked:t.skin===e,onChange:()=>yx({skin:e})}),Z(`span`,{"aria-hidden":`true`,class:`skin-sample`,"data-sample":e,children:[Z(`i`,{}),Z(`i`,{}),Z(`i`,{})]}),Z(`span`,{children:[n,Z(`small`,{children:r})]}),t.skin===e&&Z(Q,{name:`check`,size:19})]},e))]}),Z(`fieldset`,{class:`mode-pick`,children:[Z(`legend`,{children:`Color mode`}),[`light`,`dark`,`system`].map(e=>Z(`label`,{children:[Z(`input`,{type:`radio`,name:`mode`,value:e,checked:t.mode===e,onChange:()=>yx({mode:e})}),e===`system`?null:Z(Q,{name:e===`light`?`sun`:`moon`,size:17}),e===`system`?`System`:e===`light`?`Light`:`Dark`]},e))]}),Z(`div`,{class:`settings-options`,children:[Z(`label`,{children:[`Code text size`,Z(`select`,{class:`input`,value:t.codeSize,onChange:e=>yx({codeSize:Number(e.currentTarget.value)}),children:rx.map(e=>Z(`option`,{value:e,children:[e,` px`]},e))})]}),Z(`label`,{children:[Z(`span`,{children:[`Reduce motion`,Z(`small`,{children:sx.value?`Enabled by your system.`:`Stop automatic rotation and animations.`})]}),Z(`input`,{type:`checkbox`,"aria-label":`Reduce motion`,checked:gx.value,disabled:sx.value,onChange:e=>yx({reduced:e.currentTarget.checked})})]}),Z(`label`,{children:[Z(`span`,{children:[`Autoplay previews`,Z(`small`,{children:gx.value?`Paused while motion is reduced.`:`Play each result when it finishes.`})]}),Z(`input`,{type:`checkbox`,"aria-label":`Autoplay previews`,checked:_x.value,disabled:gx.value,onChange:e=>yx({autoplay:e.currentTarget.checked})})]}),Z(`label`,{children:[Z(`span`,{children:[`Single-key shortcuts`,Z(`small`,{children:`Page numbers and live controls. Esc stays active.`})]}),Z(`input`,{type:`checkbox`,"aria-label":`Single-key shortcuts`,checked:t.shortcuts,onChange:e=>yx({shortcuts:e.currentTarget.checked})})]})]}),Z(`div`,{class:`mode-row`,children:[Z(`p`,{class:`t-meta`,role:`status`,children:dx.value?`Saving…`:ux.value?lx?`Saved on this computer.`:`Saved in this browser.`:`Changes last until you reload.`}),Z(`button`,{type:`button`,class:`text-control`,onClick:()=>yx(ix),children:`Restore defaults`})]}),Z(`span`,{class:`visually-hidden`,"aria-live":`polite`,children:[rC.find(([e])=>e===t.skin)?.[1],`, `,mx.value,` mode`]})]})}var aC=e=>()=>eC(e),oC=e=>()=>{xS.value=e,eC(`train`)},sC=[{id:`move`,title:`Teach it to walk and run`,hint:`Open a new walk-and-run training run`,icon:`route`,words:`train walk run jog preset learn move`,run:oC(`move`)},{id:`teach-jump`,title:`Teach it to jump`,hint:`Open a new jumping training run`,icon:`jump`,words:`train jump hop leap preset learn`,run:oC(`jump`)},{id:`design`,title:`Find the best leg design`,hint:`Walking with the rod and shock absorber search`,icon:`ruler`,words:`codesign co-design rods shock absorbers optimise optimize height`,run:oC(`codesign`)},{id:`stand`,title:`Stand and recover`,hint:`Open a new balancing run`,icon:`shield`,words:`train balance stand push`,run:oC(`stand`)},{id:`jump`,title:`Jump`,hint:`J`,icon:`jump`,words:`jump hop leap`,run:fi,blocked:di},{id:`steer-help`,title:`How to steer in simulation`,hint:`Hold W to walk`,icon:`route`,words:`walk run forward sprint fast tutorial press steer`,run:()=>B(`Hold W to walk or Shift + W to run. Release the keys to stop. For touch controls, open Run and choose Drive practice.`),blocked:ui},{id:`halt`,title:`Stop walking`,hint:`Let go of the keys`,icon:`pause`,words:`stop halt still walking running`,run:()=>ci({type:`sim.command`,command:[0,0,0]}),blocked:ui},{id:`push-f`,title:`Push the robot forward`,hint:`60 N for 0.2 s at the torso`,icon:`push`,words:`shove push forward`,run:()=>ci({type:`sim.push`,force:[0,-60,0],seconds:.2})},{id:`push-b`,title:`Push the robot back`,hint:`60 N for 0.2 s`,icon:`push`,words:`shove push backward back`,run:()=>ci({type:`sim.push`,force:[0,60,0],seconds:.2})},{id:`push-s`,title:`Push the robot sideways`,hint:`50 N for 0.2 s`,icon:`push`,words:`shove push side left right`,run:()=>ci({type:`sim.push`,force:[50,0,0],seconds:.2})},{id:`reset`,title:`Reset the simulation`,hint:`R`,icon:`reset`,words:`restart stand up again`,run:()=>ci({type:`sim.reset`})},{id:`play`,title:`Run or pause the simulation`,hint:`Space`,icon:`play`,words:`pause play stop time`,run:()=>ci({type:`sim.play`,playing:!Sr.value.playing})},{id:`limp`,title:`Turn the simulated motors off`,hint:`Watch the robot fall as a real one would`,icon:`unplug`,words:`limp relax motors off fall`,run:()=>ci({type:`sim.mode`,mode:`limp`})},{id:`standpose`,title:`Hold the standing pose`,hint:`Back to the servos holding the stand`,icon:`humanoid`,words:`stand pose hold servo`,run:()=>ci({type:`sim.mode`,mode:`stand`})},{id:`gantry`,title:`Hang the robot in the gantry`,hint:`A harness holds it upright`,icon:`gantry`,words:`gantry harness hang hold support`,run:()=>ci({type:`sim.gantry`,on:!0}),shown:()=>!Sr.value.gantry},{id:`ungantry`,title:`Let the robot out of the gantry`,hint:`It stands, or falls, on its own`,icon:`gantry`,words:`gantry release free harness drop`,run:()=>ci({type:`sim.gantry`,on:!1}),shown:()=>Sr.value.gantry},{id:`swarm`,title:`Show the practice robots`,hint:`Play a recording from the selected run`,icon:`grid`,words:`swarm training robots watch many`,run:()=>{vr.value=`swarm`},blocked:pi},{id:`live`,title:`Show the live robot`,hint:`The real-time simulation`,icon:`eye`,words:`live single robot`,run:()=>{vr.value=`live`}},{id:`motor-link`,title:`Review motor controls`,hint:`Open Connect`,icon:`plug`,words:`arm disarm motors practice connect hardware`,run:aC(`connect`)},{id:`estop`,title:`Emergency stop`,hint:`Esc`,icon:`stop`,words:`stop estop emergency halt`,run:hi},{id:`go-program`,title:`Open Program`,hint:`0`,icon:`code`,words:`python program steps code create sequence`,run:aC(`program`)},{id:`go-hangar`,title:`Go to Home`,hint:`1`,icon:`hangar`,words:`home section hangar robots choose switch load import bay`,run:aC(`hangar`)},{id:`import`,title:`Import a robot`,hint:`MJCF or URDF, in the hangar`,icon:`upload`,words:`import add new robot urdf mjcf model`,run:()=>{ar.value=`hangar`,cr.value=`import`}},{id:`go-train`,title:`Go to Train`,hint:`2`,icon:`flask`,words:`section train runs`,run:aC(`train`)},{id:`go-design`,title:`Go to Design`,hint:`3`,icon:`ruler`,words:`section design rods shocks`,run:aC(`design`)},{id:`go-connect`,title:`Go to Connect`,hint:`4`,icon:`plug`,words:`section connect hardware can motors`,run:aC(`connect`)},{id:`go-deploy`,title:`Evaluate a policy`,hint:`5`,icon:`target`,words:`section deploy evaluate test report policy robot`,run:aC(`deploy`)},{id:`go-robot`,title:`Go to Robot`,hint:`6`,icon:`humanoid`,words:`section robot profile motor map`,run:aC(`robot`)},{id:`go-motions`,title:`Open Motion Library`,hint:`7`,icon:`grid`,words:`section motions versions validation standing walking`,run:aC(`motions`)},{id:`go-run`,title:`Open Run program`,hint:`8`,icon:`play`,words:`section simulate saved programs rehearse`,run:aC(`run`)},{id:`go-device`,title:`Open Device Manager`,hint:`9`,icon:`cpu`,words:`section Jetson diagnostics storage telemetry wifi`,run:aC(`device`)},{id:`go-lessons`,title:`Open lessons and guide`,hint:`Four Python examples`,icon:`help`,words:`examples learn teach guide glossary tutorial Python classroom lessons`,run:()=>{SS.value=`guide`}},{id:`go-settings`,title:`Open Settings`,hint:`Appearance and accessibility`,icon:`settings`,words:`themes appearance system futuristic education contrast shortcuts reduce motion text font size preferences`,run:()=>{SS.value=`settings`}},{id:`light`,title:`Switch to light mode`,hint:`For a bright room`,icon:`sun`,words:`light mode theme day bright white appearance`,run:()=>bx(`light`),shown:()=>mx.value===`dark`},{id:`dark`,title:`Switch to dark mode`,hint:`For a dark room`,icon:`moon`,words:`dark mode theme night black appearance`,run:()=>bx(`dark`),shown:()=>mx.value===`light`}];function cC(){let[e,t]=P(``),[n,r]=P(0),i=I(null);F(()=>{i.current?.focus()},[]),F(()=>{document.querySelector(`.command-list .on`)?.scrollIntoView({block:`nearest`})},[n]);let a=ar.value,o=vr.value===`swarm`,s=!CS(a)&&a!==`hangar`&&!o,c=!!nr.value?.robot.feet.length,l=et(()=>{let t=e.trim().toLowerCase(),n=sC.filter(e=>!e.shown||e.shown()).filter(e=>e.id!==`swarm`||a===`train`).filter(e=>s||o&&e.id===`live`||e.id.startsWith(`go-`)||[`import`,`estop`,`light`,`dark`,`motor-link`,`move`,`stand`,`teach-jump`,`design`].includes(e.id)).filter(e=>c||![`move`,`stand`,`teach-jump`,`design`,`gantry`,`ungantry`,`swarm`,`steer-help`,`halt`,`jump`,`push-f`,`push-b`,`push-s`].includes(e.id)).sort((e,t)=>Number(t.id.startsWith(`go-`))-Number(e.id.startsWith(`go-`))).filter(e=>!t||`${e.title} ${e.words} ${e.hint}`.toLowerCase().split(/\s+/).some(e=>e.startsWith(t))||e.title.toLowerCase().includes(t)).map(e=>({command:e,blocked:e.blocked?.()||null}));return[...n.filter(e=>!e.blocked),...n.filter(e=>e.blocked)].slice(0,9)},[e,s,c,a,o]);function u(e){e&&(SS.value=null,t(``),r(0),e.blocked?B(e.blocked):Promise.resolve(e.command.run()).catch(()=>void 0))}return Z(`div`,{class:`nav-popover command open`,children:[Z(`ul`,{class:`command-list`,id:`command-list`,role:`listbox`,"aria-label":`Commands`,children:l.length?l.map((e,t)=>Z(`li`,{id:`cmd-${e.command.id}`,role:`option`,"aria-selected":t===n,"aria-disabled":e.blocked?`true`:void 0,title:e.blocked??void 0,class:`${t===n?`on`:``}${e.blocked?` blocked`:``}`,onPointerEnter:()=>r(t),onPointerDown:t=>{t.preventDefault(),u(e)},children:[Z(Q,{name:e.command.icon}),Z(`span`,{class:`command-title`,children:e.command.title}),Z(`span`,{class:`command-hint`,children:e.command.hint})]},e.command.id)):Z(`li`,{class:`command-empty`,children:`No matches. Try “program”, “train” or “device”.`})}),Z(`div`,{class:`command-field`,children:[Z(`kbd`,{class:`num`,children:`Ctrl K`}),Z(`input`,{ref:i,role:`combobox`,"aria-expanded":`true`,"aria-controls":`command-list`,"aria-activedescendant":l[n]?`cmd-${l[n].command.id}`:void 0,"aria-label":`Command`,placeholder:`Search tools and actions`,value:e,onInput:e=>{t(e.currentTarget.value),r(0)},onKeyDown:function(e){e.key===`ArrowDown`?(e.preventDefault(),r(e=>Math.max(0,Math.min(l.length-1,e+1)))):e.key===`ArrowUp`?(e.preventDefault(),r(e=>Math.max(0,e-1))):e.key===`Enter`&&(e.preventDefault(),u(l[n]))}})]})]})}function lC(){let e=ar.value,t=nr.value?.robot.name;return Z(`section`,{class:`guide-panel nav-popover`,"aria-label":`Studio guide`,children:[Z(`div`,{class:`mode-row`,children:[Z(`h2`,{class:`t-headline`,children:`Studio guide`}),Z(_9,{icon:`close`,label:`Close guide`,onClick:()=>SS.value=null})]}),Z(`p`,{class:`t-body`,children:[uS[e].hint,`.`,` `,e===`device`?`The Jetson link only manages files and system information.`:`You can complete a first exercise without switching on a robot.`]}),Z(`ol`,{class:`guide-path`,children:[Z(`li`,{children:[Z(`button`,{onClick:()=>eC(`hangar`),children:`Choose a model`}),` on Home. Try Studio Arm to learn joint control.`]}),Z(`li`,{children:[Z(`button`,{onClick:()=>eC(`program`),children:`Create a program`}),`. Change one target and try it in simulation.`]}),Z(`li`,{children:[`Choose Save version. Find it in `,Z(`button`,{onClick:()=>eC(`motions`),children:`Motions`}),` and use`,` `,Z(`button`,{onClick:()=>eC(`run`),children:`Run`}),` to replay it.`]})]}),Z(`div`,{class:`guide-lessons`,children:[Z(`h3`,{children:`Python lessons`}),Z(`p`,{class:`t-meta`,children:`Open an example in its own draft. Check the code or choose when to simulate.`}),lS.map(e=>Z(`button`,{type:`button`,onClick:()=>TS(e),"aria-describedby":`about-`+e.id,children:[Z(`span`,{children:[Z(`strong`,{children:e.title}),Z(`small`,{id:`about-${e.id}`,"aria-hidden":`true`,children:[e.model,` · `,e.concept]})]}),Z(Q,{name:`chevron`})]},e.id))]}),Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:`Robot terms`}),Z(`dl`,{class:`terms`,children:[Z(`dt`,{children:`Joint`}),Z(`dd`,{children:`Where two parts rotate or slide. A motor can move a joint toward a target.`}),Z(`dt`,{children:`Policy`}),Z(`dd`,{children:`A learned controller. It turns sensor readings into motor targets.`}),Z(`dt`,{children:`Gantry`}),Z(`dd`,{children:`A support that holds the simulated robot upright while you explore a pose.`}),Z(`dt`,{children:`IMU`}),Z(`dd`,{children:`A sensor used to estimate tilt and rotation. Pitch is a forward or backward tilt. Roll is sideways.`}),Z(`dt`,{children:`Version`}),Z(`dd`,{children:`A saved copy. Changes go into a new version so you can compare results.`})]})]}),Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:`Keyboard shortcuts`}),Z(`div`,{class:`key-list`,children:dS.map(e=>Z(`button`,{onClick:()=>eC(e),children:[Z(`kbd`,{children:uS[e].key}),uS[e].label]},e))}),Z(`p`,{class:`t-meta`,children:`Ctrl or ⌘ + K finds commands. Ctrl or ⌘ + , opens Settings. In the live workspace, Space pauses physics and R resets. W A S D steer a walking policy. Q and E turn it.`})]}),Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:`This computer`}),Z(`p`,{class:`t-meta`,children:[`Island Studio `,er.value?.version,` · `,er.value?.os,Z(`br`,{}),`Python `,er.value?.python,` · MuJoCo `,er.value?.mujoco,Z(`br`,{}),er.value?.gpu.ready?er.value.gpu.name:`CPU`,` · `,t,` loaded for live tools`]})]}),Z(`p`,{class:`t-meta`,children:`E-stop and Esc release steering and request a stop on Studio’s direct motor link. They cannot stop a separate Jetson process. Physical tests require independent engineering validation and a qualified adult operator.`})]})}function uC(){let e=nr.value?.robot,t=e=>Z(`button`,{type:`button`,"aria-current":ar.value===e?`page`:void 0,onClick:()=>eC(e),children:[Z(Q,{name:uS[e].icon,size:21}),Z(`span`,{children:[Z(`strong`,{children:uS[e].label}),Z(`small`,{children:uS[e].hint})]}),Z(`kbd`,{children:uS[e].key})]},e);return Z(`div`,{class:`tool-list nav-popover`,children:[Z(`div`,{class:`t-label quiet`,children:[`Live tools · `,e?.name]}),Z(`div`,{class:`compact-train`,children:t(`train`)}),pS.slice(0,2).map(t),t(`deploy`),Z(`div`,{class:`t-label quiet`,children:`Motor link`}),t(`connect`),Z(`p`,{class:`t-meta`,children:`The motor link is separate from Device Manager. Physical tests require independent validation and a qualified adult operator.`})]})}function dC(){let e=ar.value,t=SS.value,n=I(null),r=pS.includes(e),i=ur.value,a=i?.state??`disconnected`;Ee(()=>{if(!t)return;let e=document.activeElement,r=t=>{t.key===`Escape`&&(SS.value=null,e?.focus({preventScroll:!0}))},i=e=>{e.target?.closest(`.nav-popover, [data-popup]`)||(SS.value=null)};return window.addEventListener(`keydown`,r),document.addEventListener(`pointerdown`,i),document.addEventListener(`focusin`,i),n.current?.querySelector(`.nav-popover input, .nav-popover button`)?.focus({preventScroll:!0}),()=>{window.removeEventListener(`keydown`,r),document.removeEventListener(`pointerdown`,i),document.removeEventListener(`focusin`,i)}},[t]);let o=e=>{SS.value=t===e?null:e};return Z(`header`,{ref:n,class:`topbar`,children:[Z(`button`,{type:`button`,class:`brand`,title:`Home`,onClick:()=>eC(`hangar`),children:[Z(`span`,{class:`app-name`,children:`Island Studio`}),Z(`span`,{class:`wordmark`,children:`ISLAND MACHINES`})]}),Z(`nav`,{class:`tabs`,"aria-label":`Workspace`,children:[fS.map(t=>Z(`button`,{type:`button`,"aria-current":t===e?`page`:void 0,class:t+(t===e?` on`:``),onClick:()=>eC(t),title:uS[t].hint+` (`+uS[t].key+`)`,children:[Z(Q,{name:uS[t].icon,size:19}),uS[t].label]},t)),Z(`div`,{class:`nav-tools`,children:[Z(`button`,{type:`button`,class:`tools-toggle`+(r?` on`:``),"aria-label":r?uS[e].label+` tools`:`Tools`,"data-popup":`tools`,"aria-expanded":t===`tools`,onClick:()=>o(`tools`),title:`Design, robot details and direct controls`,children:[Z(Q,{name:r?uS[e].icon:`tool`,size:19}),Z(`span`,{children:r?uS[e].label:`Tools`}),Z(Q,{name:`down`,size:14})]}),t===`tools`&&Z(uC,{})]})]}),Z(`div`,{class:`nav-end`,children:[Z(`div`,{class:`link-status`,title:`This status is for Studio’s direct link. The Jetson has a separate connection.`,children:Z(`span`,{class:`status `+(ir.value?a===`armed`?`busy`:a===`connected`?`ok`:a===`fault`?`fault`:`off`:`fault`),children:ir.value?a===`disconnected`?`Motor link off`:(i?.driver===`virtual`?`Practice`:`Motors`)+` `+(a===`connected`?`relaxed`:a===`armed`?`armed`:`stopped`):`Reconnecting`})}),Z(`button`,{type:`button`,class:`nav-icon`,"data-popup":`search`,"aria-label":`Search commands`,title:`Search commands (Ctrl K)`,"aria-expanded":t===`search`,onClick:()=>o(`search`),children:Z(Q,{name:`search`,size:19})}),Z(`button`,{type:`button`,class:`nav-icon`,"data-popup":`guide`,"aria-label":`Open guide`,title:`Studio guide and keyboard shortcuts`,"aria-expanded":t===`guide`,onClick:()=>o(`guide`),children:Z(Q,{name:`help`,size:20})}),Z(`button`,{type:`button`,class:`nav-icon`,"data-popup":`settings`,"aria-label":`Settings`,title:`Settings (Ctrl ,)`,"aria-expanded":t===`settings`,onClick:()=>o(`settings`),children:Z(Q,{name:`settings`,size:21})}),Z(`button`,{class:`estop`,type:`button`,onClick:hi,title:`Emergency stop for the direct motor link (Esc). Does not control standalone Jetson processes.`,children:[Z(Q,{name:`stop`,size:18}),` E-stop`]})]}),t===`guide`&&Z(lC,{}),t===`settings`&&Z(iC,{close:()=>{SS.value=null,n.current?.querySelector(`[data-popup=settings]`)?.focus({preventScroll:!0})}}),t===`search`&&Z(cC,{})]})}var fC=Object.assign,pC=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/,mC=Symbol.for(`react.element`),hC=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,gC=/[A-Z0-9]/g,_C=typeof document<`u`,vC=function(e){return/fil|che|rad/.test(e)};S.prototype.isReactComponent=!0,[`componentWillMount`,`componentWillReceiveProps`,`componentWillUpdate`].forEach(function(e){Object.defineProperty(S.prototype,e,{configurable:!0,get:function(){return this[`UNSAFE_`+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var yC=e.event;e.event=function(e){return yC&&(e=yC(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var bC={configurable:!0,get:function(){return this.class}},xC=e.vnode;e.vnode=function(e){if(typeof e.type==`string`)(function(e){var t=e.props,n=e.type,r={},i=n.indexOf(`-`)==-1;for(var a in t){var o=t[a];if(!(a==`value`&&`defaultValue`in t&&o==null||_C&&a==`children`&&n==`noscript`||a==`class`||a==`className`)){if(a==`style`&&o&&o.constructor==Object){var s=void 0;for(var c in o)typeof o[c]!=`number`||pC.test(c)||(s||=o=fC({},o),o[c]+=`px`)}else if(a==`defaultValue`&&`value`in t&&t.value==null)a=`value`;else if(a==`download`&&!0===o)o=``;else if(a==`translate`&&o===`no`)o=!1;else if(a[0]==`o`&&a[1]==`n`){var l=a.toLowerCase();l==`ondoubleclick`?a=`ondblclick`:l!=`onchange`||n!=`input`&&n!=`textarea`||vC(t.type)?l==`onfocus`?a=`onfocusin`:l==`onblur`&&(a=`onfocusout`):l=a=`oninput`,l==`oninput`&&r[a=l]&&(a=`oninputCapture`)}else i&&hC.test(a)?a=a.replace(gC,`-$&`).toLowerCase():o===null&&(o=void 0);r[a]=o}}n==`select`&&(r.multiple&&Array.isArray(r.value)&&(r.value=A(t.children).forEach(function(e){e.props.selected=r.value.indexOf(e.props.value)!=-1})),r.defaultValue!=null&&(r.value=A(t.children).forEach(function(e){e.props.selected=r.multiple?r.defaultValue.indexOf(e.props.value)!=-1:r.defaultValue==e.props.value}))),t.class&&!t.className?(r.class=t.class,Object.defineProperty(r,"className",bC)):t.className&&(r.class=r.className=t.className),e.props=r})(e);else if(typeof e.type==`function`&&(`ref`in e.props&&`prototype`in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=fC({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!(`ref`in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=mC,xC&&xC(e)};var SC=Symbol.for(`pv`);function CC(e,t,n){if(e){var r=e.__c&&e.__c.__H;r&&(r.__.forEach(function(e){e.__P!=null&&(typeof e.__c==`function`&&e.__c(),e.__c=e.__H=void 0)}),r.__h=e.__c.__h=[]),typeof e.type==`string`&&(e.__u|=8),(e=fC({constructor:SC},e)).__c!=null&&(e.__c.__P==n&&(e.__c.__P=t),e.__c.__g|=4,e.__c=e.ref=null),e.__k=e.__k&&e.__k.map(function(e){return CC(e,t,n)})}return e}function wC(e,t,n){return e&&n&&(typeof e.type==`string`&&(e.__u|=1),e.__v=null,e.__k=e.__k&&e.__k.map(function(e){return wC(e,t,n)}),e.__c&&e.__c.__P==t&&(e.__e&&n.appendChild(e.__e),e.__c.__g|=4,e.__c.__P=n)),e}var TC=function(){function t(){this.__u=0,this.i=null,this.__b=null}return function(){var t=e.__e;e.__e=function(e,n,r,i){if(e.then){for(var a,o=n;o=o.__;)if((a=o.__c)&&a.__c)return r&&!r.__c&&(n.__c.__H=void 0),a.__c(e,n)}t(e,n,r,i)};var n=e.unmount;e.unmount=function(e){var t=e.__c;t&&t.__R&&t.__R(),n&&n(e)}}(),(t.prototype=new S).__c=function(e,t){var n=this,r=t.__c;this.i??=[],this.i.push(r);var i=!1,a=function(){!i&&n.__P&&(i=!0,r.__R=null,s())};r.__R=a;var o=r.__P;r.__P=null;var s=function(){if(!--n.__u){if(n.state.__a){var e=n.state.__a;n.__v.__k[0]=wC(e,e.__c.__P,e.__c.__O)}var t;for(n.setState({__a:n.__b=null});t=n.i.pop();)t.__P=o,t.forceUpdate()}};this.__u++||32&t.__u||this.setState({__a:this.__b=this.__v.__k[0]}),e.then(a,a)},t.prototype.componentWillUnmount=function(){this.i=[],this.state.__a&&(this.__v.__k[0]=this.state.__a)},t.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement(`div`),r=this.__v.__k[0].__c;this.__v.__k[0]=CC(this.__b,n,r.__O=r.__P)}this.__b=null}return[y(x,null,t.__a?null:e.children),t.__a&&y(x,null,e.fallback)]},t}();function EC(e,t,n){let r=Uint8Array.from(atob(e.qpos),e=>e.charCodeAt(0)),i=new Float32Array(r.buffer),[a,o,s]=e.shape;if(n!=null&&n+1<s)for(let e=0;e<o;e++){let t=e*s+n,r=i[t],c=i[t+1];for(let e=0;e<a;e++){let n=e*o*s+t;i[n]-=r,i[n+1]-=c}}let c=(e.designs??[]).map(e=>Object.fromEntries(t.map((t,n)=>[t,e[n]])));return{data:i,frames:a,robots:o,nq:s,dt:e.dt,designs:c}}var ew=class extends Cu{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Tm;e.deleteAttribute(`uv`);let t=new o1({side:1}),n=new o1,r=new x0(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new hp(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new em(e,n,6),o=new pu;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new hp(e,tw(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new hp(e,tw(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new hp(e,tw(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new hp(e,tw(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new hp(e,tw(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new hp(e,tw(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function tw(e){return new s1({color:0,emissive:0xffffff,emissiveIntensity:e})}var nw=16,rw=1.5;function iw(){return new i1({transparent:!0,depthWrite:!1,uniforms:{center:{value:new U},minorGrey:{value:.17},majorGrey:{value:.32}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform vec2 center;
      uniform float minorGrey;
      uniform float majorGrey;
      varying vec3 vWorld;
      float line(float coord, float width) {
        float d = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
        return 1.0 - min(d / width, 1.0);
      }
      void main() {
        vec2 p = vWorld.xy;
        float minor = max(line(p.x * 4.0, 0.8), line(p.y * 4.0, 0.8));
        float major = max(line(p.x, 1.0), line(p.y, 1.0));
        float dist = length(p - center);
        float fade = 1.0 - smoothstep(2.0, 11.0, dist);
        vec3 col = mix(vec3(minorGrey), vec3(majorGrey), major);
        float a = max(minor * 0.55, major) * fade;
        if (a < 0.01) discard;
        gl_FragColor = vec4(col, a);
      }`})}var aw=class{canvas;onInvalidate;renderer;scene=new Cu;camera;controls;meta;framing;angle=`three`;disposePointer=new AbortController;shared;environment;kin;draws=[];rods=[];shocks;bolt=new W;lower=new W;upper=new W;grid;shadowFloor;com;command;highlight=new o1({color:0xff2b2b,emissive:0xff2b2b,emissiveIntensity:.35,roughness:.5});highlighted=new Set;count=1;reframe=!0;follow=!0;lastBase=new W;m4=new K;m4b=new K;q=new yc;v=new W;s=new W(1,1,1);tmp=new Float64Array(3);tmp2=new Float64Array(3);poses=[];resizeObserver;disposed=!1;onPick;onPush;constructor(e,t){this.canvas=e,this.meta=t.meta,this.framing=new n9(t),this.shared=new Set(t.solids),this.kin=new u7(t.meta),pu.DEFAULT_UP.set(0,0,1);let n=new e8({canvas:e,antialias:!0,powerPreference:`high-performance`});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.outputColorSpace=ms,n.toneMapping=4,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=1,this.renderer=n,this.scene.background=new q(328965),this.scene.fog=new Su(328965,8,22);let r=new yy(n),i=new ew;this.environment=r.fromScene(i,.04),this.scene.environment=this.environment.texture,i.dispose(),r.dispose(),this.scene.environmentIntensity=.28,this.camera=new _0(34,1,.02,80),this.camera.up.set(0,0,1),this.camera.position.set(1.9,-2.3,1.25),this.controls=new i5(this.camera,e),this.controls.target.set(0,0,.5),this.controls.addEventListener(`change`,()=>this.onInvalidate?.()),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.maxPolarAngle=Math.PI*.49,this.controls.minDistance=.5,this.controls.maxDistance=14;let a=new w0(0xffffff,2.1);a.position.set(2.5,-3,4.5),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.camera.left=-3,a.shadow.camera.right=3,a.shadow.camera.top=3,a.shadow.camera.bottom=-3,a.shadow.bias=-5e-4,a.shadow.normalBias=.02;let o=new w0(0xffffff,1.6);o.position.set(-3,4,2.5);let s=new a0(0xffffff,526344,.35);this.scene.add(a,a.target,o,s),this.keyLight=a,this.hemi=s,this.grid=new hp(new v_(60,60),iw()),this.grid.renderOrder=-1,this.shadowFloor=new hp(new v_(60,60),new S_({opacity:.45})),this.shadowFloor.receiveShadow=!0,this.shadowFloor.position.z=5e-4,this.scene.add(this.grid,this.shadowFloor),this.buildRobot(t),this.shocks=new T7(this.meta.struts.map(e=>e.length_cad),nw),this.shocks.setCount(1),this.scene.add(this.shocks.group);let c=new hp(new y_(.03,.042,40),new rp({color:0xff2b2b,transparent:!0,opacity:.9,depthWrite:!1})),l=new hm(new vf().setFromPoints([new W(0,0,0),new W(0,0,1)]),new u1({color:0xff2b2b,dashSize:.025,gapSize:.02,transparent:!0,opacity:.7}));l.computeLineDistances(),this.com=new mu,this.com.add(c,l),this.com.userData={ring:c,drop:l},this.scene.add(this.com),this.com.visible=!1,this.command=new xv(new W(1,0,0),new W,.3,0xff2b2b,.07,.045),this.command.visible=!1,this.scene.add(this.command),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.bindPointer(),this.resize()}keyLight;hemi;setTheme(e,t){this.onInvalidate?.();let n=i9(e,t);this.scene.background.set(n.background),this.scene.fog.color.set(n.background);let r=this.grid.material.uniforms;r.minorGrey.value=n.gridMinor,r.majorGrey.value=n.gridMajor,this.shadowFloor.material.opacity=n.shadow,this.hemi.groundColor.set(n.hemiGround),this.hemi.intensity=n.hemi,this.renderer.toneMappingExposure=n.exposure,this.command.setColor(n.accent);let{ring:i,drop:a}=this.com.userData;i.material.color.set(n.accent),a.material.color.set(n.accent),this.highlight.color.set(n.accent),this.highlight.emissive.set(n.accent)}buildRobot(e){let t=this.meta,n=new Set(t.rods.flatMap(e=>e.rods.map(e=>e.body))),r=new Map;for(let i of t.geoms){if(n.has(i.body)&&i.type===s8.CYLINDER||t.bodies[i.body].kind===`virtual`)continue;let a=_7(i,e);if(!a)continue;let o=b7(i),s=r.get(o);s||(s=x7(o),r.set(o,s));let c=new em(a,s,nw);c.castShadow=!0,c.receiveShadow=!1,c.count=1,c.frustumCulled=!1,c.userData.body=i.body;let l=new K().compose(new W(...i.pos),o8(i.quat),new W(1,1,1));this.draws.push({geom:i,mesh:c,local:l,base:s}),this.scene.add(c)}let i=r.get(`carbon_fiber_dark_gray`)??x7(`carbon_fiber_dark_gray`);for(let e of t.rods)for(let t of e.rods){let n=new em(new th(t.radius,t.radius,1,20).rotateX(Math.PI/2).translate(0,0,.5),i,nw);n.castShadow=!0,n.count=1,n.frustumCulled=!1,n.userData.body=t.body,this.rods.push({body:t.body,top:new W(...t.top),bottom:new W(...t.bottom),direction:new W(...t.direction),rodName:e.name,mesh:n}),this.scene.add(n)}}setFollow(e){this.follow!==e&&(this.reframe=!0),this.follow=e}setPoses(e){this.onInvalidate?.(),this.poses=e.slice(0,nw);let t=Math.max(1,this.poses.length);if(t!==this.count){this.count=t,this.reframe=!0;for(let e of this.draws)e.mesh.count=t;for(let e of this.rods)e.mesh.count=t;this.shocks.setCount(t)}}setHighlight(e){this.onInvalidate?.();let t=new Set(e);for(let e of this.draws){let n=t.has(e.geom.body);e.mesh.material=n?this.highlight:e.base}this.highlighted=t}setCommand(e,t){if(!e||Math.hypot(e[0],e[1])<.03){this.command.visible=!1;return}let n=Math.cos(t),r=Math.sin(t),i=new W(n*e[0]-r*e[1],r*e[0]+n*e[1],0),a=i.length();this.command.setDirection(i.normalize()),this.command.setLength(.15+a*.6,.07,.045),this.command.visible=!0}offsetOf(e){if(this.count<=1)return new W;let t=Math.ceil(Math.sqrt(this.count)),n=Math.floor(e/t);return new W((e%t-(t-1)/2)*rw,(n-(t-1)/2)*rw,0)}frame(){if(this.disposed)return;let e=this.meta,t=this.kin,n=new W;this.poses.forEach((r,i)=>{let a=this.offsetOf(i);t.compute(r.qpos,d7(e,r.design));let o={};for(let[t,n]of Object.entries(e.robot.design))n.kind===`rod`&&n.rod&&(o[n.rod]=(r.design[t]??n.default)/1e3);for(let e of this.draws){let n=e.geom.body;this.v.set(t.xpos[n*3]+a.x,t.xpos[n*3+1]+a.y,t.xpos[n*3+2]),o8(t.xquat,n*4,this.q),this.m4.compose(this.v,this.q,this.s).multiply(e.local),e.mesh.setMatrixAt(i,this.m4)}for(let e of this.rods){let n=o[e.rodName]??0,r=e.bottom.clone().addScaledVector(e.direction,n).clone().sub(e.top),s=r.length(),c=new yc().setFromUnitVectors(new W(0,0,1),r.normalize());this.m4b.compose(e.top,c,new W(1,1,s)),this.v.set(t.xpos[e.body*3]+a.x,t.xpos[e.body*3+1]+a.y,t.xpos[e.body*3+2]),o8(t.xquat,e.body*4,this.q),this.m4.compose(this.v,this.q,this.s).multiply(this.m4b),e.mesh.setMatrixAt(i,this.m4)}e.struts.forEach((n,r)=>{let o=t.point(n.upper.body,n.upper.pos,this.tmp);this.upper.set(o[0]+a.x,o[1]+a.y,o[2]);let s=t.point(n.lower.body,n.lower.pos,this.tmp2);this.lower.set(s[0]+a.x,s[1]+a.y,s[2]),this.shocks.place(i,r,this.lower,this.upper,E7(e,t,n,this.bolt))}),n.add(new W(t.xpos[3]+a.x,t.xpos[4]+a.y,0))});for(let e of this.draws)e.mesh.instanceMatrix.needsUpdate=!0;for(let e of this.rods)e.mesh.instanceMatrix.needsUpdate=!0;if(this.shocks.commit(),this.poses.length){if(n=n.multiplyScalar(1/this.poses.length),this.follow&&this.count===1){let e=n.clone().sub(this.lastBase);this.camera.position.add(e),this.controls.target.add(e)}this.lastBase.copy(n),this.reframe&&=(this.frameRobot(this.angle),!1),this.command.position.set(n.x,n.y,.01),this.grid.material.uniforms.center.value.set(this.controls.target.x,this.controls.target.y),this.keyLight.position.set(this.controls.target.x+2.5,this.controls.target.y-3,4.5),this.keyLight.target.position.set(this.controls.target.x,this.controls.target.y,0),this.keyLight.target.updateMatrixWorld()}this.controls.update(),this.renderer.render(this.scene,this.camera)}setCom(e){if(this.com.visible=!!e&&this.count===1,!e)return;let{ring:t,drop:n}=this.com.userData;t.position.set(e[0],e[1],.002),n.position.set(e[0],e[1],0),n.scale.set(1,1,Math.max(e[2],.01))}heading(){let e=this.kin.xquat,t=e[4],n=e[5],r=e[6],i=e[7],a=this.meta.info.forward;return l7(this.tmp,0,[t,n,r,i],0,a[0],a[1],a[2]),Math.atan2(this.tmp[1],this.tmp[0])}setPreview(e,t){this.onInvalidate?.(),this.framing.measure(e,t),this.reframe=!0}frameRobot(e=`three`){this.onInvalidate?.(),this.angle=e;let t=this.count>1,n=this.lastBase.clone().add(this.framing.center),r=t?new W(.18,-.77,.64).normalize():this.framing.direction(e),i=(Math.ceil(Math.sqrt(this.count))-1)*rw,a=this.framing.distance(this.camera,r)+i*2.3/Math.min(1,this.camera.aspect);this.controls.minDistance=a*.16,this.controls.maxDistance=a*5,this.camera.near=Math.min(.02,a*.015),this.camera.far=Math.max(80,a*10),this.camera.updateProjectionMatrix();let o=this.scene.fog;o.near=Math.max(6,a*1.25),o.far=o.near*2.8,this.camera.position.copy(n).addScaledVector(r,a),this.controls.target.copy(n),this.controls.update()}resize(){this.onInvalidate?.();let e=this.canvas.clientWidth,t=this.canvas.clientHeight;e&&t&&(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.poses.length&&this.frameRobot(this.angle))}ray(e){let t=this.canvas.getBoundingClientRect(),n=new U((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),r=new mv;r.setFromCamera(n,this.camera);let i=[...this.draws.map(e=>e.mesh),...this.rods.map(e=>e.mesh)];return r.intersectObjects(i,!1)[0]??null}bindPointer(){let e=null;this.canvas.addEventListener(`pointerdown`,t=>{let n=t.shiftKey?this.ray(t):null;e={x:t.clientX,y:t.clientY,shift:t.shiftKey,point:n?n.point.clone():null},e.shift&&e.point&&(this.controls.enabled=!1)},{signal:this.disposePointer.signal}),this.canvas.addEventListener(`pointerup`,t=>{if(this.controls.enabled=!0,!e)return;let n=Math.hypot(t.clientX-e.x,t.clientY-e.y);if(e.shift&&e.point&&n>8&&this.onPush){let r=this.canvas.getBoundingClientRect(),i=e.point.clone().project(this.camera),a=new W((t.clientX-r.left)/r.width*2-1,-((t.clientY-r.top)/r.height)*2+1,i.z).unproject(this.camera).sub(e.point);a.z=0;let o=Math.min(150,40+n*.5);a.lengthSq()>1e-8&&(a.normalize().multiplyScalar(o),this.onPush([a.x,a.y,0]))}else if(n<5){let e=this.ray(t);e&&this.onPick&&this.onPick(e.object.userData.body)}e=null},{signal:this.disposePointer.signal}),this.canvas.addEventListener(`dblclick`,()=>this.frameRobot(),{signal:this.disposePointer.signal})}dispose(){this.disposed=!0,this.resizeObserver.disconnect(),this.controls.dispose(),this.disposePointer.abort(),this.environment.dispose(),this.keyLight.shadow.dispose();let e=new Set([this.highlight,...this.draws.map(e=>e.base)]);this.scene.traverse(t=>{if(t instanceof em&&t.dispose(),t instanceof hp||t instanceof hm){this.shared.has(t.geometry)||t.geometry.dispose();for(let n of Array.isArray(t.material)?t.material:[t.material])e.add(n)}});for(let t of e)t.dispose();this.renderer.dispose()}get highlightedBodies(){return this.highlighted}};function ow({assets:e}){let t=I(null),n=I(null),r=e.meta,i=Object.keys(r.robot.design);F(()=>{if(!t.current)return;let a=new aw(t.current,e);n.current=a;let o=()=>ri(!document.hidden&&vr.value===`live`),s=vr.subscribe(o),c=cn(()=>{vr.value===`swarm`&&(yr.value=_x.value)});document.addEventListener(`visibilitychange`,o);let l=cn(()=>a.setTheme(mx.value,hx.value));a.onPick=e=>{let t=r.bodies[e].link,n=r.joints.find(e=>e.body===t&&(e.motor||e.passive));gr.value=n?{kind:`joint`,id:n.id}:{kind:`body`,id:e}},r.robot.feet.length&&(a.onPush=e=>{vr.value===`live`&&ci({type:`sim.push`,force:e,seconds:.2})});let u=null,d,f=r.joints.find(e=>e.type===0)?.qpos,p=0,m=0,h=0,g=-1,_=!0,v=null;a.onInvalidate=()=>{_=!0};let y=0,b=e=>{y=requestAnimationFrame(b);let t=m?Math.min(e-m,100):0,n;if(m=e,vr.value===`swarm`){let e=mr.value?hr.value[mr.value]:void 0;if((e?.swarm!==d||h!==br.value)&&(h=br.value,d=e?.swarm,u=d?EC(d,i,f):null,p=0,g=-1,_=!0),u){let e=u;yr.value&&(p+=t);let r=Math.floor(p/1e3/e.dt)%e.frames;if(!_&&g===r)return;g=r,n=Array.from({length:e.robots},(t,n)=>({qpos:e.data.subarray((g*e.robots+n)*e.nq,(g*e.robots+n+1)*e.nq),design:e.designs[n]??lr.value}))}else{if(!_)return;n=[{qpos:r.stand,design:lr.value}]}a.setCom(null),a.setCommand(null,0)}else{let e=Cr.frame;if(!_&&!d&&e===v)return;d=void 0,v=e,n=[{qpos:e?.qpos??r.stand,design:lr.value}],a.setCom(e?.com??null),a.setCommand(e&&e.mode===`policy`?e.command:null,a.heading())}a.setPoses(n),a.setFollow(vr.value===`live`),_=!1,a.frame()};return y=requestAnimationFrame(b),()=>{document.removeEventListener(`visibilitychange`,o),s(),c(),ri(!1),l(),cancelAnimationFrame(y),a.dispose(),n.current=null}},[e]),En(()=>{let e=gr.value,t=n.current;if(!t)return;if(!e){t.setHighlight([]);return}let i=e.kind===`joint`?r.joints[e.id].body:r.bodies[e.id].link,a=r.links.find(e=>e.body===i)?.members??[i];t.setHighlight(a)});let a=Sr.value,o=vr.value===`swarm`,s=o?yr.value:a.playing,c=mr.value?hr.value[mr.value]:void 0;return Z(`div`,{class:`stage`,children:[Z(`canvas`,{ref:t,class:`stage-canvas`,"aria-label":r.robot.name+` simulation. Drag to orbit, scroll to zoom and double-click to reset the view.`}),Z(`div`,{class:`stage-top`,children:[Z(`div`,{class:`stage-tools`,role:`toolbar`,"aria-label":`Simulation`,children:[Z(`button`,{class:`btn ghost small`,type:`button`,onClick:()=>{o?yr.value=!s:ci({type:`sim.play`,playing:!s})},"aria-label":o?s?`Pause recording`:`Play recording`:s?`Pause the simulation`:`Run the simulation`,children:[Z(Q,{name:s?`pause`:`play`}),s?`Pause`:o?`Play`:`Run`]}),Z(`button`,{class:`btn ghost small`,type:`button`,onClick:()=>{o?br.value++:ci({type:`sim.reset`})},children:[Z(Q,{name:`reset`}),`Reset`]}),!o&&r.robot.feet.length>0&&Z(x,{children:[Z(`button`,{class:`btn ghost small`,type:`button`,"aria-pressed":a.gantry,onClick:()=>ci({type:`sim.gantry`,on:!a.gantry}),title:a.gantry?`Let the robot out of the gantry`:a.standsAlone?`Hang the robot in a gantry`:`This robot needs a policy to balance: hang it in a gantry until one runs`,children:[Z(Q,{name:`gantry`}),`Gantry`]}),a.mode===`policy`&&vr.value===`live`?Z(h9,{class:`btn ghost small`,pressed:a.jumping,onClick:fi,blocked:a.canJump?a.jumping&&`Already jumping: wait for it to land.`:`${a.policy} never learned to jump: watch a jump policy to jump.`,title:`Jump (J)`,children:[Z(Q,{name:`jump`}),a.jumping?`Jumping`:`Jump`]}):null]}),ar.value===`train`&&r.robot.feet.length>0&&Z(v9,{label:`What the stage shows`,value:vr.value,options:[{value:`live`,label:`Simulation`},{value:`swarm`,label:`Practice robots`,blocked:vr.value!==`swarm`&&pi()}],onChange:e=>vr.value=e})]}),Z(`p`,{class:`stage-readout num`,"aria-live":`off`,children:[r.robot.name,` ·`,` `,r.robot.drive?`Two-wheel drive · simulation`:r.robot.fixed_base?`Fixed base · simulation`:vr.value===`swarm`?c?.swarm?`${c.swarm.shape[1]} practice robots · Recording from ${mr.value}`:`Start or pick a training run to watch its practice robots`:`${sw(a.mode,a.policy)}${a.gantry?` in the gantry`:``} · tilt ${a.tilt.toFixed(1)}° · ${a.t.toFixed(1)} s`]}),!o&&a.message?Z(`p`,{class:`stage-message`,role:`status`,children:a.message}):null,Z(m9,{})]})]})}function sw(e,t){switch(e){case`policy`:return`Policy ${t}`;case`pose`:return`Holding a pose`;case`limp`:return`Motors off`;case`mirror`:return`Showing the real robot`;default:return`Standing`}}var cw=[{key:`max_speed`,label:`Top target speed`,unit:`rad/s`,step:.1},{key:`torque_fraction`,label:`Torque allowed`,unit:`of peak`,step:.05},{key:`stiffness_fraction`,label:`Stiffness allowed`,unit:`of trained`,step:.05},{key:`soft_start`,label:`Soft start`,unit:`s`,step:.5},{key:`limit_margin`,label:`Clear of joint limits`,unit:`rad`,step:.01},{key:`state_timeout`,label:`Stop after silence`,unit:`s`,step:.01},{key:`max_temperature`,label:`Hottest allowed`,unit:`°C`,step:1},{key:`max_tracking_error`,label:`Stop when off target by`,unit:`rad`,step:.05}];function lw(){let e=nr.value,t=ur.value,n=er.value?.operator_robot===e.robot.id,[r,i]=P(null),[a,o]=P([]),[s,c]=P(``),l=t?.state??`disconnected`,u=l!==`disconnected`;F(()=>{R.get(`/api/hardware`).then(e=>{i(e.settings),ur.value=e,dr.value.length||(dr.value=e.log)}),n&&R.get(`/api/hardware/ports`).then(e=>o(e.ports)).catch(()=>void 0)},[]);async function d(e,t={},n){c(e);try{await R.post(`/api/hardware/${e}`,t),e===`connect`&&(xr.value=`robot`),e===`disconnect`&&(xr.value=`sim`),n&&B(n)}catch(e){B(e.message,`error`)}finally{c(``)}}async function f(e){if(!r)return;let t={...r,...e};i(t);try{let t=await R.put(`/api/hardware/settings`,e);i(t.settings)}catch(e){B(e.message,`error`)}}let p=e.joints.filter(e=>e.motor),m=t?Object.values(t.joints).filter(e=>e.online).length:0,h=t?Math.max(0,...Object.values(t.joints).map(e=>e.temp??0)):0,g=Sr.value.mode===`mirror`,_=wr.value.find(e=>e.name===mr.value&&e.has_policy),v=l===`armed`&&`Disarm first: the motors must be relaxed.`;return Z(`div`,{class:`section`,children:[Z(`header`,{class:`section-head`,children:[Z(`h1`,{class:`t-headline`,children:`Connect`}),Z(y9,{tone:l===`armed`?`busy`:l===`connected`?`ok`:l===`fault`?`fault`:`off`,children:l===`armed`?`Armed`:l===`connected`?`Connected · relaxed`:l===`fault`?`Stopped`:`Not connected`})]}),Z(`section`,{class:`block control-note`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`shield`}),n?`Operator session`:`Classroom session`]}),Z(`p`,{class:`t-meta`,children:n?`Physical tests require independent engineering validation and a qualified adult operator. This link is separate from LUMA Runtime.`:`Only the practice robot is available. These settings stay separate from the physical motor configuration. To inspect the paired Jetson, open Device.`})]}),l===`fault`?Z(`div`,{class:`stop-banner`,role:`alert`,children:[Z(Q,{name:`alert`,size:20}),Z(`div`,{children:[Z(`p`,{class:`t-title`,children:[`Stopped: `,t?.fault]}),Z(`p`,{class:`t-meta`,children:`A stop was requested. Confirm the state at the robot and investigate the cause before clearing the stop.`})]}),Z(`button`,{class:`btn`,type:`button`,onClick:()=>d(`clear`),children:`Clear stop`})]}):null,!u&&r?Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`plug`}),` Select a connection`]}),Z(`div`,{class:`driver-choice`,role:`radiogroup`,"aria-label":`How to reach the robot`,children:[Z(uw,{id:`virtual`,current:r.driver,onPick:e=>f({driver:e}),title:`Practice robot`,text:`A simulated robot behind the same driver. Rehearse bring-up, arming and faults with no hardware.`}),n&&Z(x,{children:[Z(uw,{id:`can`,current:r.driver,onPick:e=>f({driver:e}),title:`CAN adapters on this computer`,text:`USB-CAN adapters straight to the drives (MIT or ODrive protocol), for the bench.`}),Z(uw,{id:`remote`,current:r.driver,onPick:e=>f({driver:e}),title:`Isolated relay`,text:`An optional direct relay for a supervised bench setup. The laptop supplies its motor commands.`})]})]}),r.driver===`virtual`?Z(v9,{label:`Where the practice robot is`,value:r.virtual_floor?`floor`:`gantry`,options:[{value:`gantry`,label:`In a gantry`},{value:`floor`,label:`On the floor`}],onChange:e=>f({virtual_floor:e===`floor`})}):null,r.driver===`can`?Z(dw,{settings:r,ports:a,onSave:f}):null,r.driver===`remote`?Z(`label`,{class:`field`,children:[Z(`span`,{children:`Robot address`}),Z(`input`,{class:`input num-input`,value:r.remote,onChange:e=>f({remote:e.currentTarget.value}),placeholder:`192.168.4.1:47210`})]}):null,Z(`div`,{class:`actions`,children:Z(h9,{onClick:()=>d(`connect`,{},r.driver===`virtual`?`Practice robot connected.`:`Direct link connected. Verify the reported state with the operator.`),blocked:s&&`Connecting: one moment.`,children:[Z(Q,{name:`plug`}),s===`connect`?`Connecting`:`Connect`]})})]}):null,u&&t?Z(x,{children:[Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Motors answering`,value:`${m} / ${p.length}`}),Z($,{label:`Control loop`,value:Y(t.rate,0),unit:`Hz`}),Z($,{label:`Hottest motor`,value:h?Y(h,0):`—`,unit:`°C`}),Z($,{label:`Armed for`,value:l===`armed`?Y(t.armed_for,0):`—`,unit:`s`})]}),Z(`div`,{class:`actions`,children:[l===`armed`?Z(`button`,{class:`btn`,type:`button`,onClick:()=>d(`disarm`,{},`Disarmed: motors relaxed.`),children:[Z(Q,{name:`lock`}),` Disarm`]}):Z(h9,{onClick:()=>d(`arm`,{},`Armed: stiffness ramps up from the robot's measured pose.`),blocked:l===`fault`?`Clear the stop first (the button in the red banner), then arm.`:s&&`One moment: the last action is still running.`,title:`Stiffness ramps up from the robot's measured pose`,children:[Z(Q,{name:`bolt`}),` Arm`]}),Z(h9,{class:`btn ghost`,onClick:()=>d(`scan`),blocked:v,children:[Z(Q,{name:`search`}),` Scan`]}),Z(`button`,{class:`btn ghost`,type:`button`,onClick:()=>ci({type:`sim.mode`,mode:g?`stand`:`mirror`}),"aria-pressed":g,children:[Z(Q,{name:`eye`}),` `,g?`Back to simulation`:`Show it in 3D`]}),Z(h9,{class:`btn ghost`,onClick:()=>d(`disconnect`,{},`Disconnected.`),blocked:v,children:[Z(Q,{name:`unplug`}),` Disconnect`]})]}),Z(`div`,{class:`mode-row`,children:[Z(`span`,{class:`t-label quiet`,children:`While armed`}),Z(v9,{label:`What the armed robot does`,value:t.mode,options:[{value:`hold`,label:`Hold still`},{value:`follow`,label:`Follow the sim`},{value:`policy`,label:`Run policy`,blocked:!_&&`Choose a trained policy first, in Evaluate.`}],onChange:e=>d(`mode`,{mode:e,run:mr.value},e===`follow`?`The robot now moves as the simulation does, no faster than the top speed.`:void 0)})]}),Z(fw,{hw:t,joints:p}),Z(pw,{hw:t,joints:p})]}):null,r?Z(mw,{settings:r,locked:l===`armed`,onSave:f}):null,u&&r?.driver===`virtual`?Z(hw,{joints:p,onInject:(e,t)=>d(`inject`,{joint:e,fault:t},t?`${tx(e)}: ${t}. Watch its row in the motor table.`:`${tx(e)} repaired.`)}):null,Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:`Log`}),Z(`pre`,{class:`log`,"aria-live":`polite`,children:dr.value.slice(-60).join(`
`)||`Nothing yet.`})]})]})}function uw({id:e,current:t,onPick:n,title:r,text:i}){return Z(`button`,{type:`button`,role:`radio`,"aria-checked":t===e,class:`preset${t===e?` on`:``}`,onClick:()=>n(e),children:[Z(`span`,{class:`preset-title`,children:r}),Z(`span`,{class:`preset-text`,children:i})]})}function dw({settings:e,ports:t,onSave:n}){let r=(t,r)=>n({buses:e.buses.map((e,n)=>n===t?{...e,...r}:e)});return Z(`div`,{class:`can-settings`,children:[Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Bus`}),Z(`th`,{children:`Adapter`}),Z(`th`,{children:`Channel`}),Z(`th`,{children:`Bit rate`})]})}),Z(`tbody`,{children:e.buses.map((e,t)=>Z(`tr`,{children:[Z(`td`,{children:e.name}),Z(`td`,{children:Z(`select`,{class:`input`,value:e.interface,"aria-label":`${e.name} adapter`,onChange:e=>r(t,{interface:e.currentTarget.value}),children:[`slcan`,`gs_usb`,`pcan`,`kvaser`,`socketcan`,`virtual`].map(e=>Z(`option`,{value:e,children:e},e))})}),Z(`td`,{children:Z(`input`,{class:`input`,list:`serial-ports`,value:e.channel,placeholder:e.interface===`socketcan`?`can0`:`COM5`,"aria-label":`${e.name} channel`,onChange:e=>r(t,{channel:e.currentTarget.value})})}),Z(`td`,{children:Z(`select`,{class:`input num-input`,value:e.bitrate,"aria-label":`${e.name} bit rate`,onChange:e=>r(t,{bitrate:Number(e.currentTarget.value)}),children:[1e6,5e5,25e4].map(e=>Z(`option`,{value:e,children:[e/1e3,` kbit/s`]},e))})})]},e.name))})]}),Z(`datalist`,{id:`serial-ports`,children:t.map(e=>Z(`option`,{value:e.device,children:e.description},e.device))}),Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Actuator`}),Z(`th`,{children:`Protocol`}),Z(`th`,{children:`Gear ratio`}),Z(`th`,{children:`Torque range`})]})}),Z(`tbody`,{children:Object.entries(e.protocols).map(([t,r])=>Z(`tr`,{children:[Z(`td`,{children:t}),Z(`td`,{children:Z(`select`,{class:`input`,value:r.protocol,"aria-label":`${t} protocol`,onChange:i=>n({protocols:{...e.protocols,[t]:{...r,protocol:i.currentTarget.value}}}),children:[Z(`option`,{value:`mit`,children:`MIT`}),Z(`option`,{value:`odrive`,children:`ODrive CANSimple`})]})}),Z(`td`,{children:Z(`input`,{class:`input num-input`,type:`number`,step:`0.5`,min:1,value:r.gear_ratio,"aria-label":`${t} gear ratio`,onChange:i=>n({protocols:{...e.protocols,[t]:{...r,gear_ratio:Number(i.currentTarget.value)||1}}})})}),Z(`td`,{class:`num`,children:[`±`,Y(r.t_max,0),` N·m`]})]},t))})]}),Z(`p`,{class:`t-meta`,children:[`Isla JD-1 drives: set `,Z(`code`,{children:`can.protocol`}),` to MIT or ODrive until the native CAN-FD protocol is published.`]})]})}function fw({hw:e,joints:t}){let n=new Map;for(let e of t){let t=e.motor.bus;n.has(t)||n.set(t,[]),n.get(t).push(e)}let r=gr.value?.kind===`joint`?gr.value.id:null;return Z(`section`,{class:`block`,"aria-labelledby":`bus-title`,children:[Z(`h2`,{class:`block-title`,id:`bus-title`,children:[Z(Q,{name:`route`}),` Buses`]}),Z(`div`,{class:`bus-map`,children:[...n.entries()].sort().map(([t,n])=>Z(`div`,{class:`bus`,children:[Z(`span`,{class:`bus-name num`,children:t}),Z(`ol`,{class:`bus-line`,children:n.sort((e,t)=>e.motor.node-t.motor.node).map(t=>{let n=e.joints[t.name],i=n?.online?n.fault?`fault`:e.state===`armed`?`armed`:`ok`:`off`;return Z(`li`,{children:Z(`button`,{type:`button`,class:`station ${i}${r===t.id?` selected`:``}`,onClick:()=>gr.value={kind:`joint`,id:t.id},"aria-label":`${tx(t.name)}, node ${t.motor.node}: ${i===`off`?`not answering`:i===`fault`?`fault, ${n?.fault}`:`answering`}`,children:[Z(`i`,{}),Z(`span`,{class:`station-name`,children:tx(t.name)}),Z(`span`,{class:`station-node num`,children:t.motor.node})]})},t.id)})})]},t))})]})}function pw({hw:e,joints:t}){let n=gr.value?.kind===`joint`?gr.value.id:null;return Z(`div`,{class:`table-wrap`,children:Z(`table`,{class:`table motor-table`,"aria-label":`Motors, live`,children:[Z(`colgroup`,{children:[Z(`col`,{style:{width:`30%`}}),Z(`col`,{style:{width:`14%`}}),Z(`col`,{style:{width:`16%`}}),Z(`col`,{style:{width:`24%`}}),Z(`col`,{style:{width:`16%`}})]}),Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Joint`}),Z(`th`,{children:`Node`}),Z(`th`,{children:`Angle`}),Z(`th`,{children:`Torque`}),Z(`th`,{children:`Temp`})]})}),Z(`tbody`,{children:t.map(t=>{let r=e.joints[t.name],i=t.motor.peak_torque;return Z(`tr`,{"aria-selected":n===t.id,onClick:()=>gr.value={kind:`joint`,id:t.id},children:[Z(`td`,{children:Z(y9,{tone:r?.online?r.fault?`fault`:`ok`:`off`,children:tx(t.name)})}),Z(`td`,{children:[t.motor.bus.replace(`can`,``),`·`,t.motor.node]}),Z(`td`,{children:r?.online?C8(r.q):r?.fault?`fault`:`no reply`}),Z(`td`,{children:[Z(b9,{share:Math.abs(r?.tau??0)/i,label:`Torque against ${i} N·m peak`}),Z(`span`,{class:`num`,children:[` `,Y(r?.tau??null,1)]})]}),Z(`td`,{children:r?.temp!==null&&r?.temp!==void 0?`${Y(r.temp,0)} °C`:`—`})]},t.id)})})]})})}function mw({settings:e,locked:t,onSave:n}){return Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:[Z(Q,{name:`shield`}),` Safety limits`]}),Z(`p`,{class:`t-meta`,children:t?`Disarm to change these.`:`Practice limits apply to the virtual robot only. Physical limits require independent review for the specific machine.`}),Z(`div`,{class:`form-grid`,children:cw.map(r=>Z(`label`,{class:`field`,children:[Z(`span`,{children:[r.label,` `,Z(`em`,{children:[`(`,r.unit,`)`]})]}),Z(`input`,{class:`input num-input`,type:`number`,step:r.step,value:e.limits[r.key],readOnly:t,"aria-readonly":t,onClick:()=>t&&B(`Disarm the robot to change its safety limits.`),onChange:t=>n({limits:{...e.limits,[r.key]:Number(t.currentTarget.value)}})})]},r.key))})]})}function hw({joints:e,onInject:t}){let[n,r]=P(e[0]?.name??``);return Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:[Z(Q,{name:`flask`}),` Rehearse a fault`]}),Z(`p`,{class:`t-meta`,children:`Practice robot only: see what the robot and this screen do when a motor fails.`}),Z(`div`,{class:`actions`,children:[Z(`select`,{class:`input`,value:n,"aria-label":`Motor`,onChange:e=>r(e.currentTarget.value),children:e.map(e=>Z(`option`,{value:e.name,children:tx(e.name)},e.id))}),Z(`button`,{class:`btn ghost small`,type:`button`,onClick:()=>t(n,`offline`),children:`Unplug`}),Z(`button`,{class:`btn ghost small`,type:`button`,onClick:()=>t(n,`overheat`),children:`Overheat`}),Z(`button`,{class:`btn ghost small`,type:`button`,onClick:()=>t(n,`encoder error`),children:`Encoder error`}),Z(`button`,{class:`btn ghost small`,type:`button`,onClick:()=>t(n,null),children:`Repair`})]})]})}var gw=.5;function _w({run:e}){let[t,n]=P(null),[r,i]=P(!1),a=Tr.value[e];F(()=>{let t=!0;return R.get(`/api/runs/${encodeURIComponent(e)}/evaluation`).then(e=>{t&&(n(e.report),i(e.testing))}).catch(()=>void 0),()=>{t=!1}},[e,a?.state]);let o=a?a.state===`running`:r;return Z(`section`,{class:`block`,"aria-labelledby":`tested-title`,"aria-busy":o,children:[Z(`h2`,{class:`block-title`,id:`tested-title`,children:[Z(Q,{name:`target`}),` Tried in full physics`]}),o?Z(x,{children:[Z(g9,{count:16,done:5,current:!0,label:`Testing`}),Z(`p`,{class:`t-meta`,children:`Testing the policy in simulation. Results can take a few minutes.`})]}):t?null:Z(`p`,{class:`t-meta`,children:`No evaluation yet. This longer simulation measures performance and loads for the selected skill. You can keep working during the test.`}),t?Z(vw,{report:t}):null,Z(`div`,{class:`actions`,children:Z(h9,{class:`btn ghost`,onClick:async function(){try{await R.post(`/api/runs/${encodeURIComponent(e)}/evaluate`),i(!0),B(`Testing ${e} in full physics. It takes a few minutes; training carries on.`)}catch(e){B(e.message,`error`)}},blocked:o&&`Testing: the results appear here when it is done.`,children:[Z(Q,{name:`target`}),t?`Test again`:`Test in full physics`]})})]})}function vw({report:e}){return Z(x,{children:[Z(`p`,{class:`t-meta`,children:[`Tested `,Tw(e.tested),e.steps?` after ${w8(e.steps)} moves of practice`:``,`, in the live view's physics: 2 ms steps, each motor held to its torque-speed limit, the shock absorbers as designed.`]}),e.walking?Z(bw,{walking:e.walking}):null,e.jumping?Z(xw,{jumping:e.jumping}):null,e.standing?Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Stands still`,value:e.standing.stands?`Yes`:`No`}),Z($,{label:`Shoves held`,value:Y(e.standing.shoves.every_side_up_to,1),unit:`m/s`,title:`From every side`})]}):null,Z(yw,{report:e})]})}function yw({report:e}){let t=Object.entries(e.phases??{}).filter(([,e])=>e.shocks.length||e.motors.length),[n,r]=P(t.find(([e])=>e===`moving`||e===`jumping`)?.[0]??t[0]?.[0]??``);if(!t.length)return Z(x,{children:[Z(Sw,{shocks:e.shocks}),Z(Cw,{motors:e.motors})]});let[i,a]=t.find(([e])=>e===n)??t[0],o=a.trials-a.falls;return Z(x,{children:[Z(`h3`,{class:`sub-title`,children:`What the parts went through`}),Z(v9,{label:`Kind of trial`,value:i,options:t.map(([e,t])=>({value:e,label:t.label})),onChange:r}),Z(`p`,{class:`t-meta`,children:[o,` of `,a.trials,` `,a.trials===1?`trial`:`trials`,a.falls?`; the ${a.falls} it fell in are left out, since a fall slams the ankles in ways no part is sized for`:``,`.`]}),Z(Sw,{shocks:a.shocks}),Z(Cw,{motors:a.motors})]})}function bw({walking:e}){let t=e.forward.filter(e=>!e.fell),n=t.length?Math.max(...t.map(e=>e.forward)):null,r=[e.backward,e.left,e.right,e.turn_left,e.turn_right,e.curve],i=r.filter(e=>e.fell).length+e.forward.filter(e=>e.fell).length,a=e.forward.filter(e=>!e.fell&&e.asked<=.61&&e.sway!==void 0),o=a.length?a.reduce((e,t)=>e+t.sway,0)/a.length:null;return Z(x,{children:[Z(`h3`,{class:`sub-title`,children:`Walking and running`}),Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Top speed`,value:Y(n,2),unit:`m/s`,title:`Asked for up to ${Y(e.commands.forward[1],1)} m/s`}),o===null?null:Z($,{label:`Sway`,value:`±${Y(o,1)}`,unit:`°`,title:`How much the torso rocks standing and walking up to 0.6 m/s, RMS about its mean lean`}),Z($,{label:`Backward`,value:Y(Math.abs(e.backward.forward),2),unit:`m/s`,title:`Asked for ${Y(Math.abs(e.backward.asked[0]),1)} m/s`}),Z($,{label:`Sideways`,value:Y((Math.abs(e.left.left)+Math.abs(e.right.left))/2,2),unit:`m/s`,title:`Asked for ${Y(e.commands.sideways,1)} m/s`}),Z($,{label:`Turning`,value:Y((Math.abs(e.turn_left.turn)+Math.abs(e.turn_right.turn))/2,2),unit:`rad/s`,title:`Asked for ${Y(e.commands.turning,1)} rad/s`}),Z($,{label:`Shoves held`,value:Y(e.shoves.walking.every_side_up_to,1),unit:`m/s`,title:`From every side while walking; ${Y(e.shoves.standing.every_side_up_to,1)} m/s standing`}),Z($,{label:`Roaming falls`,value:e.roam.falls,title:`In ${e.roam.seconds} s of random commands, missing the speed asked by ${Y(e.roam.speed_error,2)} m/s on average`})]}),Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Asked`}),Z(`th`,{title:`Average speed reached; drift sideways in each row's tooltip`,children:`Reached`}),Z(`th`,{title:`How much the torso rocks, RMS degrees about its mean lean`,children:`Sway`}),Z(`th`,{title:`How fast it rocks, RMS degrees a second`,children:`Wobble`})]})}),Z(`tbody`,{children:e.forward.map(e=>Z(`tr`,{children:[Z(`td`,{children:e.asked===0?`Standing`:`${Y(e.asked,1)} m/s`}),Z(`td`,{title:`Drifting ${S8(e.left,2)} m/s sideways; leaning up to ${Y(e.max_tilt,0)}°`,children:e.fell?`Fell`:`${Y(e.forward,2)} m/s`}),Z(`td`,{children:e.sway===void 0?`—`:`±${Y(e.sway,1)}°`}),Z(`td`,{children:e.wobble===void 0?`—`:`${Y(e.wobble,0)}°/s`})]},e.asked))})]}),i?Z(`p`,{class:`verdict warn`,children:[Z(Q,{name:`alert`}),` It fell in `,i,` of the `,r.length+e.forward.length,` speed trials.`]}):null]})}function xw({jumping:e}){return Z(x,{children:[Z(`h3`,{class:`sub-title`,children:`Jumping`}),Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Landed`,value:e.landed}),Z($,{label:`Rise`,value:Y(e.rise_cm_median,1),unit:`cm`,title:`Centre of mass, typical jump; best ${Y(e.rise_cm_best,1)} cm`}),Z($,{label:`Feet clear`,value:Y(e.clearance_cm_median,1),unit:`cm`,title:`Typical jump; best ${Y(e.clearance_cm_best,1)} cm`}),Z($,{label:`In the air`,value:Y(e.airborne_ms_median,0),unit:`ms`,title:`Typical jump; best ${Y(e.airborne_ms_best,0)} ms`}),Z($,{label:`Stands still`,value:e.stands?`Yes`:`No`,title:`Between jumps, for 10 s`}),Z($,{label:`Shoves held`,value:Y(e.shoves.every_side_up_to,1),unit:`m/s`,title:`From every side, standing`})]})]})}function Sw({shocks:e}){if(!e.length)return null;let t=e[0].stroke_mm,n=e.filter(e=>e.closest_to_bottom_mm<=gw),r=Math.max(...e.map(e=>e.force_peak));return Z(x,{children:[Z(`table`,{class:`table compact`,"aria-label":`Shock absorbers`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Shock`}),Z(`th`,{children:`Peak`}),Z(`th`,{title:`Of the ${Y(t,0)} mm stroke`,children:`Stroke`}),Z(`th`,{title:`Fastest the shaft moved`,children:`Shaft`})]})}),Z(`tbody`,{children:e.map(e=>Z(`tr`,{children:[Z(`td`,{children:ww(e.name)}),Z(`td`,{children:[Y(e.force_peak,0),` N`]}),Z(`td`,{title:`${T8(e.used_mm/e.stroke_mm)} of the stroke`,children:[Y(e.used_mm,1),` mm`]}),Z(`td`,{children:[Y(e.shaft_speed_peak,2),` m/s`]})]},e.name))})]}),n.length?Z(`p`,{class:`verdict warn`,children:[Z(Q,{name:`alert`}),` `,n.map(e=>ww(e.name)).join(`, `),` reached the end of the `,Y(t,0),` mm stroke, pressing the stop with up to`,` `,Y(Math.max(...n.map(e=>e.stop_force_peak)),0),` N. Choose shocks with more stroke, or firmer springs.`]}):Z(`p`,{class:`verdict`,children:[Z(Q,{name:`check`}),` No shock reached the end of its `,Y(t,0),` mm stroke. The hardest push was `,Y(r,0),` N: choose shocks rated above it.`]})]})}function Cw({motors:e}){let t=[...new Set(e.map(e=>e.type))].map(t=>{let n=e.filter(e=>e.type===t),r=n.reduce((e,t)=>t.torque_peak/t.rating>e.torque_peak/e.rating?t:e),i=n.reduce((e,t)=>t.speed_peak>e.speed_peak?t:e);return{type:t,label:nr.value?.robot.actuator_types[t]?.label??t,rating:n[0].rating,peak:r,rms:Math.max(...n.map(e=>e.torque_rms)),limit:Math.max(...n.map(e=>e.saturated_share)),fastest:i}}),n=t.filter(e=>e.rms>e.rating),r=t.filter(e=>e.limit>=.001);return Z(x,{children:[Z(`table`,{class:`table compact`,"aria-label":`Motors`,children:[Z(`colgroup`,{children:[Z(`col`,{style:{width:`22%`}}),Z(`col`,{style:{width:`30%`}}),Z(`col`,{style:{width:`18%`}}),Z(`col`,{style:{width:`30%`}})]}),Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Type`}),Z(`th`,{title:`Peak torque, of the rating, N·m`,children:`Peak`}),Z(`th`,{title:`RMS torque, N·m: the heating load`,children:`RMS`}),Z(`th`,{title:`Fastest joint, of the no-load speed, rad/s`,children:`Speed`})]})}),Z(`tbody`,{children:t.map(e=>Z(`tr`,{children:[Z(`td`,{title:e.label,children:e.type.charAt(0).toUpperCase()+e.type.slice(1)}),Z(`td`,{title:tx(e.peak.joint),children:[Y(e.peak.torque_peak,1),` `,Z(`span`,{class:`quiet`,children:[`/ `,Y(e.rating,e.rating%1?1:0)]})]}),Z(`td`,{children:Y(e.rms,1)}),Z(`td`,{title:tx(e.fastest.joint),children:[Y(e.fastest.speed_peak,1),e.fastest.no_load_speed?Z(`span`,{class:`quiet`,children:[` / `,Y(e.fastest.no_load_speed,1)]}):null]})]},e.type))})]}),Z(`p`,{class:`t-meta`,children:[`Torque in N·m against the continuous rating, speed in rad/s against the no-load speed (assumed until measured). RMS is the heating load.`,r.length?` ${r.map(e=>`${e.type.charAt(0).toUpperCase()+e.type.slice(1)} motors were at their torque limit ${T8(e.limit,1)} of the time.`).join(` `)}`:``]}),n.length?Z(`p`,{class:`verdict warn`,children:[Z(Q,{name:`alert`}),` `,n.map(e=>e.label).join(`, `),`: RMS torque above the continuous rating. They would overheat over time.`]}):null]})}function ww(e){let[t,n]=e.split(`_`),r=t===`front`?`Front`:t===`back`?`Back`:t;return n===`left`?`${r} L`:n===`right`?`${r} R`:r}function Tw(e){if(!e)return``;let t=(Date.now()-Date.parse(e))/1e3;return!Number.isFinite(t)||t<60?`just now`:t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`on ${new Date(e).toLocaleDateString()}`}var Ew=null;async function eT(){return Ew||=await R.get(`/api/skills`)}async function tT(){try{fr.value=await R.get(`/api/runs`),pr.value=!0;let e=wr.value;!mr.value&&e.length&&(mr.value=(e.find(e=>e.running)??e[0]).name)}catch(e){e instanceof ct&&B(e.message,`error`)}}async function nT(e){let t=await R.get(`/api/runs/${encodeURIComponent(e)}`),n=t.progress.map(e=>({type:`progress`,...e,total:t.summary.total,rewards:{}})),r=Object.keys(nr.value?.robot.design??{}),i=t.codesign.map(e=>{let t=e.candidates.map(e=>({design:e.slice(0,r.length),score:e[r.length],seconds:e[r.length+1],height:0}));return{...e,type:`codesign`,keys:r,candidates:t}});Er(e,e=>{let r=t.latest;return{...e,history:n.length>=e.history.length?n:e.history,codesignHistory:i.length>=e.codesignHistory.length?i:e.codesignHistory,progress:e.progress??r.progress??n[n.length-1],codesign:e.codesign??r.codesign??i[i.length-1],swarm:e.swarm??r.swarm,state:t.summary.running?`running`:t.summary.status}})}var rT={move:{skill:`move`,search:!1,gpu:[8192,400],cpu:[512,60]},jump:{skill:`jump`,search:!1,gpu:[4096,200],cpu:[512,40]},stand:{skill:`stand`,search:!1,gpu:[4096,30],cpu:[512,15]},codesign:{skill:`walk`,search:!0,gpu:[8192,150],cpu:[1024,60]}};function iT(e,t){return t===`jump`?`Watching ${e} in full physics. Press J or Jump to jump; shift-drag pushes the robot.`:t===`walk`||t===`move`?`Watching ${e} in full physics. Steer with W A S D, turn with Q and E${t===`move`?`, hold Shift to run`:``}.`:`Watching ${e} in full physics. Push the robot with shift-drag.`}function aT(){let[e,t]=P(Ew),[n,r]=P(!1),[i,a]=P(`move`);F(()=>{eT().then(t).catch(()=>void 0),tT();let e=window.setInterval(tT,5e3);return()=>window.clearInterval(e)},[]),F(()=>{let e=xS.value;e&&(xS.value=``,a(e in rT?e:`move`),r(!0))},[xS.value]),F(()=>{mr.value&&nT(mr.value).catch(()=>void 0)},[mr.value]);let o=wr.value,s=o.find(e=>e.name===mr.value)??null;return Z(`div`,{class:`section`,children:[Z(`header`,{class:`section-head`,children:[Z(`h1`,{class:`t-headline`,children:`Train`}),Z(`button`,{class:`btn small`,type:`button`,onClick:()=>r(!n),"aria-expanded":n,children:[Z(Q,{name:n?`close`:`flask`}),n?`Close`:`New run`]})]}),!n&&o.length&&!s?Z(`p`,{class:`t-meta`,children:`Choose a run to watch the policy it learned, or start a new run to teach a skill.`}):null,n||!o.length?Z(cT,{initial:i,cat:e,onStarted:()=>r(!1)},i):null,o.length?Z(x,{children:[Z(oT,{list:o}),s?Z(sT,{run:s,cat:e}):null]}):null]})}function oT({list:e}){let[t,n]=P(!1);return Z(`ul`,{class:`run-list`,"aria-label":`Training runs`,children:[e.slice(0,t?e.length:8).map(e=>{let t=e.total?Math.min(1,e.steps/e.total):0;return Z(`li`,{children:Z(`button`,{type:`button`,class:`run-row`,"aria-current":mr.value===e.name,onClick:()=>mr.value=e.name,children:[Z(`span`,{class:`run-name`,children:e.name}),Z(`span`,{class:`run-meta`,children:[Z(y9,{tone:e.running?`busy`:e.status===`finished`?`ok`:`off`,children:e.running?`Training`:e.status===`finished`?`Finished`:`Stopped`}),Z(`span`,{class:`num`,children:w8(e.steps)})]}),Z(g9,{label:e.name+` training progress`,count:20,done:Math.floor(t*20),current:e.running})]})},e.name)}),e.length>8&&Z(`li`,{children:Z(`button`,{class:`btn small ghost`,onClick:()=>n(!t),children:t?`Show recent runs`:`Show all `+e.length+` runs`})})]})}function sT({run:e,cat:t}){let n=hr.value[e.name],r=n?.progress,i=e.total||r?.total||1,a=r?.steps??e.steps,o=Math.min(1,a/i),s=r?.rate??0,c=s>0&&e.running?(i-a)/s:null,l=n?.codesign,u=nr.value?.robot.design??{},d=Object.fromEntries(Object.values(u).map(e=>[e.key,e.default])),f=Object.fromEntries((t?.rewards??[]).map(e=>[e.key,e.label])),p=n?.state===`running`||e.running,m=e.has_policy?null:p?`No policy yet: the run saves its first one after a round of practice, within a minute or two.`:`This run stopped before saving a policy: press Continue to train it.`;return Z(`article`,{class:`run-detail`,"aria-label":`Run ${e.name}`,children:[Z(`div`,{class:`run-title`,children:[Z(`h2`,{class:`t-title`,children:e.name}),Z(y9,{tone:p?`busy`:n?.state===`error`?`fault`:e.status===`finished`?`ok`:`off`,children:p?`Training`:n?.state===`error`?`Error`:e.status===`finished`?`Finished`:`Stopped`})]}),Z(`p`,{class:`t-meta`,children:[function(e,t){return e?.skills.find(e=>e.key===t)?.title??t}(t,e.skill),e.codesign?` with design search`:``,` · `,e.robots.toLocaleString(),` robots · `,e.device===`gpu`?er.value?.gpu.name??`GPU`:`processor`]}),Z(g9,{count:24,done:Math.floor(o*24),current:p,label:`Practice done`}),Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Practice`,value:`${w8(a)} / ${w8(i)}`}),Z($,{label:`Score`,value:Y(r?.score,2)}),Z($,{label:`Falls`,value:T8(r?.falls)}),function(e,t){let n=e?.skills.find(e=>e.key===t);return n?n.commands!==null:t===`walk`||t===`move`}(t,e.skill)?Z($,{label:`Speed error`,value:Y(r?.speed_error,2),unit:`m/s`}):Z($,{label:`Try length`,value:Y(r?.length,1),unit:`s`}),Z($,{label:`Rate`,value:w8(s),unit:`moves/s`}),Z($,{label:p?`Time left`:`Trained for`,value:E8(p?c:r?.seconds??e.seconds)})]}),n?.error?Z(`p`,{class:`error-line`,children:[Z(Q,{name:`alert`}),` `,n.error]}):null,Z(`div`,{class:`actions`,children:[Z(h9,{onClick:async function(){try{let t=await R.post(`/api/sim/policy`,{run:e.name});t.design&&Object.keys(t.design).length&&(lr.value={...lr.value,...t.design}),vr.value=`live`,B(iT(e.name,e.skill))}catch(e){B(e.message,`error`)}},blocked:m,children:[Z(Q,{name:`eye`}),`Watch policy`]}),Z(h9,{class:`btn ghost`,blocked:m,onClick:()=>eC(`deploy`),children:[Z(Q,{name:`target`}),` Evaluate`]}),Z(h9,{class:`btn ghost`,blocked:m,onClick:()=>wS(nr.value.robot.id,void 0,e.name),children:[Z(Q,{name:`code`}),` Use in Program`]}),Z(h9,{class:`btn ghost`,onClick:()=>vr.value=`swarm`,blocked:n?.swarm?null:p?`The practice robots appear after the first round of practice.`:`Practice robots show while the run trains: press Continue to see them.`,children:[Z(Q,{name:`grid`}),`Practice robots`]}),p?Z(`button`,{class:`btn ghost`,type:`button`,onClick:async function(){await R.post(`/api/runs/${encodeURIComponent(e.name)}/stop`).catch(e=>B(e.message,`error`)),B(`Stopping ${e.name} after this round; it keeps a checkpoint.`)},children:[Z(Q,{name:`pause`}),`Stop`]}):Z(h9,{class:`btn ghost`,onClick:async function(){await R.post(`/api/runs/${encodeURIComponent(e.name)}/resume`,{device:`auto`}).then(()=>B(`Continuing ${e.name}.`)).catch(e=>B(e.message,`error`))},blocked:e.status===`finished`&&`${e.name} finished all its practice: start a new run to train further.`,children:[Z(Q,{name:`play`}),`Continue`]}),e.has_policy?Z(`a`,{class:`btn ghost icon`,href:`/api/runs/${encodeURIComponent(e.name)}/policy.json`,"aria-label":`Download the policy`,title:`Download the policy`,download:!0,children:Z(Q,{name:`download`})}):Z(h9,{class:`btn ghost icon`,label:`Download the policy`,blocked:m,onClick:()=>void 0,children:Z(Q,{name:`download`})})]}),l?Z(`div`,{class:`block`,children:[Z(`h3`,{class:`block-title`,children:`Design search`}),Z(`p`,{class:`t-meta`,children:[l.phase===`finetune`?`Settled. Practising on the chosen design.`:l.phase===`warmup`?`Warming up across the whole design range.`:`Generation ${l.generation}: the best quarter pulls the search toward it.`,` `,l.chosen_metrics?`Robot height ${Y(l.chosen_metrics.height,3)} m, leaning ${Y(l.chosen_metrics.pitch,1)}° standing.`:``]}),Z(oS,{history:n.codesignHistory.length?n.codesignHistory:[l],params:u,cad:d}),Z(`button`,{class:`btn small`,type:`button`,onClick:async function(){if(!l)return;let e=nr.value?.robot.id;try{await R.post(`/api/robots/${e}/design`,{design:l.chosen}),lr.value={...lr.value,...l.chosen},B(`The design the search chose is now the robot's design.`)}catch(e){B(e.message,`error`)}},children:[Z(Q,{name:`check`}),`Use this design`]})]}):null,r&&Object.keys(r.rewards??{}).length?Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:`Where the points come from`}),Z(iS,{rewards:r.rewards,labels:f})]}):null]})}function cT({cat:e,onStarted:t,initial:n}){let r=er.value?.gpu.ready??!1,i=Object.keys(nr.value?.robot.design??{}).length>0,a=n===`codesign`&&!i?`move`:n,o=rT[a],[s,c]=P(a),[l,u]=P(!1),[d,f]=P(``),[p,m]=P(o.skill),[h,g]=P(r?o.gpu[0]:o.cpu[0]),[_,v]=P(r?o.gpu[1]:o.cpu[1]),[y,b]=P(`auto`),[S,C]=P(o.search),[w,T]=P(Object.keys(nr.value?.robot.design??{})),[E,D]=P(``),[O,k]=P(``),[A,j]=P(!1),ee=Object.values(nr.value?.robot.design??{});function M(e){let t=rT[e];c(e),m(t.skill),C(t.search),g(r?t.gpu[0]:t.cpu[0]),v(r?t.gpu[1]:t.cpu[1])}let te=_*1e6/(r&&y!==`cpu`?h>=8192?5e4:4e4:12e3);return Z(`div`,{class:`composer`,children:[Z(`div`,{class:`presets`,role:`radiogroup`,"aria-label":`What to teach`,children:[Z(lT,{id:`move`,active:s,onPick:M,icon:`route`,title:`Walk and run`,text:`Walk, run, side-step and turn at the speed asked. Running opens up as walking gets steady.`}),Z(lT,{id:`jump`,active:s,onPick:M,icon:`jump`,title:`Jump`,text:`Crouch, take off and land standing, on command. Press J while watching it.`}),Z(lT,{id:`stand`,active:s,onPick:M,icon:`shield`,title:`Stand and recover`,text:`Stay up while being shoved from every side. The quickest lesson: a few minutes on a GPU.`}),i?Z(lT,{id:`codesign`,active:s,onPick:M,icon:`ruler`,title:`Find the best leg design`,text:`Learn to walk while thousands of robots try different rod lengths and shock absorbers; keep the design that walks best.`}):null]}),Z(`p`,{class:`t-meta`,children:[`About `,E8(te),` on `,r&&y!==`cpu`?er.value?.gpu.name:`this computer's processor (${er.value?.cpus??`?`} threads)`,`.`,r?``:` An NVIDIA GPU trains about five times faster.`]}),er.value&&!er.value.gpu.installed&&er.value.os!==`Darwin`?Z(`div`,{class:`actions`,children:Z(h9,{class:`btn ghost`,onClick:async function(){tr.value=!0;try{await R.post(`/api/gpu/install`,{}),B(`Installing NVIDIA GPU support: a large download that takes a few minutes. Studio says here when it is done.`)}catch(e){tr.value=!1,B(e.message,`error`)}},blocked:tr.value&&`Installing NVIDIA GPU support: a few minutes. Runs can start on the processor meanwhile.`,title:`Installs CUDA and the GPU packages into Studio's own environment (a large download)`,children:[Z(Q,{name:`download`}),` `,tr.value?`Installing GPU support`:`Install NVIDIA GPU support`]})}):null,Z(`details`,{class:`block`,open:l,onToggle:e=>u(e.currentTarget.open),children:[Z(`summary`,{class:`block-title`,children:`Every option`}),Z(`div`,{class:`form-grid`,children:[Z(`label`,{class:`field`,children:[Z(`span`,{children:`Run name`}),Z(`input`,{class:`input`,value:d,placeholder:`Named from the date if left empty`,onInput:e=>f(e.currentTarget.value)})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Skill`}),Z(`select`,{class:`input`,value:p,onChange:e=>m(e.currentTarget.value),children:(e?.skills??[]).map(e=>Z(`option`,{value:e.key,children:e.title},e.key))})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Robots at once`}),Z(`select`,{class:`input num-input`,value:h,onChange:e=>g(Number(e.currentTarget.value)),children:[256,512,1024,2048,4096,8192].map(e=>Z(`option`,{value:e,children:e.toLocaleString()},e))})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Practice, million moves`}),Z(`input`,{class:`input num-input`,type:`number`,min:1,max:2e3,value:_,onInput:e=>v(Number(e.currentTarget.value)||1)})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Train on`}),Z(`select`,{class:`input`,value:y,onChange:e=>{let t=e.currentTarget;t.value===`gpu`&&!r?(B(er.value?.gpu.problem??`No NVIDIA GPU is ready on this computer: training runs on the processor.`),t.value=y):b(t.value)},children:[Z(`option`,{value:`auto`,children:`GPU when ready, else processor`}),Z(`option`,{value:`gpu`,children:r?`NVIDIA GPU`:`NVIDIA GPU (not ready)`}),Z(`option`,{value:`cpu`,children:`Processor`})]})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Push strength, m/s`}),Z(`input`,{class:`input num-input`,type:`number`,step:`0.1`,min:0,max:3,value:O,placeholder:`Skill default`,onInput:e=>k(e.currentTarget.value)})]})]}),Z(`label`,{class:`check`,children:[Z(`input`,{type:`checkbox`,checked:S,onChange:e=>C(e.currentTarget.checked)}),Z(`span`,{children:`Search the hardware design while learning`})]}),S?Z(x,{children:[Z(`div`,{class:`check-grid`,role:`group`,"aria-label":`Design values the search may change`,children:ee.map(e=>Z(`label`,{class:`check`,children:[Z(`input`,{type:`checkbox`,checked:w.includes(e.key),onChange:t=>T(t.currentTarget.checked?[...w,e.key]:w.filter(t=>t!==e.key))}),Z(`span`,{children:[e.label,` `,Z(`em`,{class:`num`,children:[ex(e.range[0],e.unit,e.kind),` to `,ex(e.range[1],e.unit,e.kind)]})]})]},e.key))}),Z(`label`,{class:`field narrow`,children:[Z(`span`,{children:`Target height, m (optional)`}),Z(`input`,{class:`input num-input`,type:`number`,step:`0.01`,min:.5,max:2.5,value:E,placeholder:`Let the physics choose`,onInput:e=>D(e.currentTarget.value)})]})]}):null]}),Z(`div`,{class:`actions`,children:Z(h9,{onClick:async function(){j(!0);let e=d.trim()||`${nr.value?.robot.id??`robot`}-${s===`codesign`?`design`:p}-${new Date().toISOString().slice(5,16).replace(/[-T:]/g,``)}`,n={skill:p,robots:h,steps:Math.round(_*1e6),codesign:{enabled:S&&w.length>0,params:w,target_height:E?Number(E):null}};O&&(n.robustness={push_speed:Number(O)});try{await R.post(`/api/runs`,{name:e,setup:n,device:y}),mr.value=e,B(`Started ${e}. The first run on a GPU compiles for a few minutes.`),await tT(),t()}catch(e){B(e.message,`error`)}finally{j(!1)}},blocked:A?`Starting the run: one moment.`:S&&!w.length?`Tick at least one design value for the search, or untick the design search.`:null,children:[Z(Q,{name:`play`}),A?`Starting`:`Start training`]})})]})}function lT({id:e,active:t,onPick:n,icon:r,title:i,text:a}){return Z(`button`,{type:`button`,role:`radio`,"aria-checked":t===e,class:`preset${t===e?` on`:``}`,onClick:()=>n(e),children:[Z(Q,{name:r,size:22}),Z(`span`,{class:`preset-title`,children:i}),Z(`span`,{class:`preset-text`,children:a})]})}function uT(){let e=nr.value,t=wr.value.filter(e=>e.has_policy),n=ur.value,r=e.robot.simulation_only,i=er.value?.operator_robot===e.robot.id,a=!i||n?.driver===`virtual`,o=t.find(e=>e.name===mr.value)?.name??t[0]?.name??null,[s,c]=P(null);F(()=>{tT()},[]),F(()=>{if(c(null),!o)return;let e=!0;return R.get(`/api/runs/${encodeURIComponent(o)}/policy.json`).then(t=>{e&&c(t)}).catch(()=>{e&&B(`The selected policy could not be read.`,`error`)}),()=>{e=!1}},[o]);let l=e.robot.design_values,u=s?Object.entries(s.design??{}).filter(([t,n])=>Math.abs((l[t]??n)-n)>(e.robot.design[t]?.step||1e-6)):[],d=n?.state===`armed`?null:n?.state===`fault`?`The robot is stopped: clear the stop in Connect, then arm it.`:n?.state===`connected`?`Arm the robot first, in Connect.`:`Connect and arm the robot first, in Connect.`,f=n?.state===`armed`&&n.mode===`policy`&&n.policy===o;return t.length?Z(`div`,{class:`section`,children:[Z(`header`,{class:`section-head`,children:Z(`h1`,{class:`t-headline`,children:`Evaluate`})}),Z(`p`,{class:`t-meta`,children:r?`Simulation only. Watch a trained policy, build a program or review a full physics test.`:i?`Direct control requires independent engineering validation and a qualified adult operator.`:`Classroom session. Run a trained policy on the simulated practice robot, or use Program to build a sequence.`}),Z(`ul`,{class:`run-list`,"aria-label":`Policies`,children:t.map(e=>Z(`li`,{children:Z(`button`,{type:`button`,class:`run-row`,"aria-current":o===e.name,onClick:()=>{mr.value=e.name},children:[Z(`span`,{class:`run-name`,children:e.name}),Z(`span`,{class:`run-meta`,children:[Z(`span`,{children:e.skill}),Z(`span`,{class:`num`,children:[w8(e.steps),` moves`]}),Z(`span`,{class:`num`,children:[`score `,Y(e.score,2)]})]})]})},e.name))}),o?Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:o}),s?.design&&Object.keys(s.design).length?Z(`p`,{class:`t-meta`,children:[`Trained for:`,` `,Object.entries(s.design).map(([t,n])=>`${e.robot.design[t]?.label??t} ${ex(n,e.robot.design[t]?.unit??``,e.robot.design[t]?.kind??``)}`).join(`, `),`.`]}):null,u.length?Z(`p`,{class:`verdict warn`,children:[Z(Q,{name:`alert`}),`This policy learned on a different build than the robot's saved design (`,u.map(([t])=>e.robot.design[t]?.label??t).join(`, `),`). Review the two designs before drawing conclusions from the simulation.`]}):null,Z(`div`,{class:`actions`,children:[Z(`button`,{class:`btn`,type:`button`,onClick:async function(){if(o)try{let e=await R.post(`/api/sim/policy`,{run:o});e.design&&(lr.value={...lr.value,...e.design}),vr.value=`live`,B(iT(o,s?.skill??t.find(e=>e.name===o)?.skill??``))}catch(e){B(e.message,`error`)}},children:[Z(Q,{name:`eye`}),` Watch in simulation`]}),Z(`button`,{class:`btn ghost`,type:`button`,onClick:()=>wS(e.robot.id,void 0,o),children:[Z(Q,{name:`code`}),` Open in Program`]}),!r&&Z(h9,{onClick:async function(){if(o)try{await R.post(`/api/hardware/mode`,{mode:`policy`,run:o}),B(`${a?`Practice robot`:`Direct link`} · ${o}.`)}catch(e){B(e.message,`error`)}},blocked:!a&&u.length?`The saved design differs from the training design.`:d,title:`The selected driver uses this policy`,children:[Z(Q,{name:`rocket`}),` `,a?`Run on practice robot`:`Run on robot`]}),!r&&s?.skill===`jump`?Z(h9,{class:`btn ghost`,onClick:()=>ci({type:`hw.jump`}),blocked:d??(!f&&`Press Run on robot first: the robot jumps while it runs this policy.`),children:[Z(Q,{name:`jump`}),` Jump`]}):null,Z(`a`,{class:`btn ghost`,href:`/api/runs/${encodeURIComponent(o)}/policy.json`,download:!0,children:[Z(Q,{name:`download`}),` Policy file`]})]}),!r&&Z(`p`,{class:`t-meta`,children:[`Motor link ·`,` `,Z(y9,{tone:n?.state===`armed`?`busy`:n?.state===`connected`?`ok`:`off`,children:n?.state===`armed`?`armed`:n?.state===`connected`?`connected, relaxed`:`not connected`})]})]}):null,o?Z(_w,{run:o},o):null,e.robot.id===`luma_1`&&Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`cpu`}),` Onboard review`]}),Z(`p`,{class:`t-meta`,children:`Device Manager can check compatible LUMA-1 policies on the paired Jetson. A review copy never starts a controller.`}),Z(`button`,{type:`button`,class:`btn ghost`,onClick:()=>eC(`device`),children:`Device Manager`})]}),i&&Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`shield`}),` Operator review`]}),Z(`p`,{class:`t-meta`,children:`Software checks cannot establish hardware readiness. Keep independent safeguards in place. Studio’s E-stop cannot stop a separately running Jetson controller.`})]})]}):Z(`div`,{class:`section`,children:[Z(`header`,{class:`section-head`,children:Z(`h1`,{class:`t-headline`,children:`Evaluate`})}),pr.value?Z(x9,{title:`No trained policies yet`,children:`Choose a lesson in Train. Its policy appears here after the first export.`}):Z(`p`,{class:`t-meta`,role:`status`,children:`Loading the trained policies.`})]})}function dT(){let e=nr.value,t=e.robot.design,n=e.robot.design_values,[r,i]=P(null),[a,o]=P(!1),s=I(0),c={...n,...lr.value},l=Object.keys(t).some(e=>Math.abs((c[e]??0)-(n[e]??0))>1e-9);F(()=>{tT()},[]),F(()=>{for(let e of wr.value)e.codesign&&!hr.value[e.name]?.codesign&&nT(e.name).catch(()=>void 0)},[wr.value]),F(()=>{window.clearTimeout(s.current),s.current=window.setTimeout(async()=>{try{i(await R.post(`/api/robots/${e.robot.id}/analysis`,{design:c}))}catch(e){B(e.message,`error`)}},120)},[JSON.stringify(c)]);function u(e,t){lr.value={...lr.value,[e]:t}}let d=wr.value.map(e=>({run:e.name,report:hr.value[e.name]?.codesign})).filter(e=>e.report),f=Object.values(t).filter(e=>e.kind===`rod`),p=e=>Object.values(t).filter(t=>t.position===e),m=r,h=e.robot.struts.stroke_mm,g=Object.keys(t).length>0,_=Object.values(t).some(e=>e.position);return Z(`div`,{class:`section`,children:[Z(`header`,{class:`section-head`,children:[Z(`h1`,{class:`t-headline`,children:`Design`}),Z(`span`,{class:`t-meta`,children:e.robot.name})]}),Z(`p`,{class:`t-meta lead`,children:g?`Change the robot's hardware and see what the physics says, before building it. The 3D views follow every change; Save makes it the robot's design.`:`${e.robot.name}'s profile lists no hardware for the search to choose (rod lengths, shock absorbers), so its design is as built. This is what the physics says about it.`}),f.length?null:Z(`section`,{class:`block`,"aria-labelledby":`size-title`,children:[Z(`h2`,{class:`block-title`,id:`size-title`,children:[Z(Q,{name:`ruler`}),` Size`]}),Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Height`,value:Y(m?.size.height,3),unit:`m`}),Z($,{label:`Hips at`,value:Y(m?.size.hip_height,3),unit:`m`}),Z($,{label:`Mass`,value:Y(m?.size.mass,2),unit:`kg`})]}),m&&!_?Z(`p`,{class:`verdict${m.standing.unaided?``:` warn`}`,children:[Z(Q,{name:m.standing.unaided?`check`:`alert`}),pT(m)]}):null]}),f.length?Z(`section`,{class:`block`,"aria-labelledby":`rods-title`,children:[Z(`h2`,{class:`block-title`,id:`rods-title`,children:[Z(Q,{name:`ruler`}),` Carbon-fibre rods`]}),f.map(e=>Z(fT,{param:e,value:c[e.key],applied:n[e.key],onChange:t=>u(e.key,t)},e.key)),Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Height`,value:Y(m?.size.height,3),unit:`m`}),Z($,{label:`Hips at`,value:Y(m?.size.hip_height,3),unit:`m`}),Z($,{label:`Leg`,value:Y(m?m.size.leg_length*1e3:null,0),unit:`mm`}),Z($,{label:`Standing lean`,value:Y(m?.size.lean_deg,1),unit:`°`}),m?Object.entries(m.rods).map(([e,t])=>Z($,{label:e,value:Y(t.segment*1e3,0),unit:`mm`,title:`Joint to joint`},e)):null]})]}):null,_?Z(`section`,{class:`block`,"aria-labelledby":`struts-title`,children:[Z(`h2`,{class:`block-title`,id:`struts-title`,children:[Z(Q,{name:`spring`}),` Shock absorbers`]}),Z(`p`,{class:`t-meta`,children:`Two per ankle, front and back. The ankle has no motor: these four springs hold it.`}),Z(`div`,{class:`two-col`,children:[`front`,`back`].map(e=>Z(`div`,{children:[Z(`h3`,{class:`sub-title`,children:e===`front`?`Front`:`Back`}),p(e).map(e=>Z(fT,{param:e,value:c[e.key],applied:n[e.key],onChange:t=>u(e.key,t),compact:!0},e.key))]},e))}),m?.ankle?Z(x,{children:[Z(`p`,{class:`verdict${m.standing.unaided?``:` warn`}`,children:[Z(Q,{name:m.standing.unaided?`check`:`alert`}),pT(m)]}),Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Ankle stiffness`,value:Y(m.ankle.stiffness,0),unit:`N·m/rad`}),Z($,{label:`Preload torque`,value:S8(m.ankle.preload_torque,2),unit:`N·m`,title:`Positive presses the toes down`}),Z($,{label:`Pressure ahead`,value:Y(m.ankle.cop_shift*1e3,0),unit:`mm`,title:`How far the springs move the centre of pressure ahead of the ankles`}),Z($,{label:`Ankle travel`,value:`+${Y(m.ankle.toe_down_deg,0)} / −${Y(m.ankle.toe_up_deg,0)}`,unit:`°`,assumed:!0,title:`Toe down / toe up before a shock reaches the end of its ${h??24} mm stroke`}),Z($,{label:`Rocking`,value:Y(m.ankle.rocking_hz,2),unit:`Hz`}),Z($,{label:`Damping ratio`,value:Y(m.ankle.damping_ratio,2)})]}),Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Shock`}),Z(`th`,{children:`Force`}),Z(`th`,{children:`Arm`}),Z(`th`,{children:`Rate`}),Z(`th`,{title:`Share of the stroke used standing`,children:`Stroke`})]})}),Z(`tbody`,{children:m.ankle.struts.map(e=>Z(`tr`,{children:[Z(`td`,{children:e.position===`front`?`Front`:`Back`}),Z(`td`,{children:[Y(e.force,0),` N`]}),Z(`td`,{children:[Y(e.moment_arm*1e3,0),` mm`]}),Z(`td`,{children:[Y(e.rate_lb_per_in,0),` lb/in`]}),Z(`td`,{children:T8(e.stroke_used)})]},e.position))})]})]}):null]}):null,m&&(f.length||_)?Z(mT,{analysis:m,values:c,changed:l,stroke:h}):null,m?Z(`section`,{class:`block`,"aria-labelledby":`motors-title`,children:[Z(`h2`,{class:`block-title`,id:`motors-title`,children:[Z(Q,{name:`actuator`}),` What the motors must hold`]}),Z(`p`,{class:`t-meta`,children:[`Static torque to hold the standing pose and a deeper crouch`,_?` (the body leans ${Y(m.motors.crouch_lean_deg,0)}° there; passive ankles keep the shins upright, so crouching loads the hips)`:``,`.`]}),Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Joint`}),Z(`th`,{children:`Standing`}),Z(`th`,{children:`Crouch`}),Z(`th`,{children:`Of peak`})]})}),Z(`tbody`,{children:Object.entries(m.motors.crouch).filter(([e])=>e.endsWith(`right`)||e.startsWith(`waist`)).map(([e,t])=>Z(`tr`,{children:[Z(`td`,{children:tx(e).replace(/^R /,``)}),Z(`td`,{children:[Y(Math.abs(m.motors.stand[e]??0),1),` N·m`]}),Z(`td`,{children:[Y(Math.abs(t),1),` N·m`]}),Z(`td`,{children:[Z(b9,{share:Math.abs(t)/(m.motors.peaks[e]||1),label:`Crouch torque against peak`}),` `,Z(`span`,{class:`num`,children:T8(Math.abs(t)/(m.motors.peaks[e]||1))})]})]},e))})]}),Z(`h3`,{class:`sub-title`,children:`Fast enough to walk?`}),Z(`p`,{class:`t-meta`,children:[`Hip swing speed a walk needs at a `,Y(m.walking.period,1),` s stride, against the hip actuator's `,Y(m.walking.no_load_speed,1),` rad/s no-load speed (assumed until measured).`]}),Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Walking`}),Z(`th`,{children:`Hip swing`}),Z(`th`,{children:`Of limit`})]})}),Z(`tbody`,{children:m.walking.rows.map(e=>Z(`tr`,{children:[Z(`td`,{children:[Y(e.speed,1),` m/s`]}),Z(`td`,{children:[Y(e.hip_rate,1),` rad/s`]}),Z(`td`,{children:[Z(b9,{share:e.share,hot:.9,label:`Share of the speed limit`}),` `,Z(`span`,{class:`num`,children:T8(e.share)})]})]},e.speed))})]})]}):null,g?Z(`div`,{class:`actions sticky-actions`,children:[Z(h9,{onClick:async function(){o(!0);try{await R.post(`/api/robots/${e.robot.id}/design`,{design:c}),nr.value={...e,robot:{...e.robot,design_values:{...c}}},B(`Saved as the robot's design. The simulation now runs on it.`)}catch(e){B(e.message,`error`)}finally{o(!1)}},blocked:a?`Saving: one moment.`:!l&&`Nothing to save: this is the robot's design. Change a value first.`,children:[Z(Q,{name:`check`}),a?`Saving`:l?`Save design`:`Saved`]}),Z(`button`,{class:`btn ghost`,type:`button`,onClick:function(){let e=Object.fromEntries(Object.values(t).map(e=>[e.key,e.default]));Object.keys(e).every(t=>Math.abs((c[t]??0)-e[t])<1e-9)&&B(`Already at the CAD values.`),lr.value=e},children:[Z(Q,{name:`reset`}),`Back to CAD`]}),d.length?Z(`select`,{class:`input`,"aria-label":`Use a design a training run found`,value:``,onChange:e=>{let t=d.find(t=>t.run===e.currentTarget.value);t?.report&&(lr.value={...lr.value,...t.report.chosen})},children:[Z(`option`,{value:``,disabled:!0,children:`Use a run's design`}),d.map(e=>Z(`option`,{value:e.run,children:e.run},e.run))]}):null]}):null]})}function fT({param:e,value:t,applied:n,onChange:r,compact:i}){let[a,o]=e.range,s=(t-a)/(o-a||1)*100,c=`design-${e.key}`;return Z(`div`,{class:`slider${i?` compact`:``}`,children:[Z(`label`,{for:c,children:[Z(`span`,{class:`slider-label`,children:i?e.label.replace(/^(Front|Back) /,``):e.label}),Z(`input`,{class:`input num-input slider-value`,type:`number`,step:e.step||`any`,min:a,max:o,value:Number(t.toFixed(e.step>=1?0:2)),"aria-label":`${e.label} in ${e.unit}`,onChange:e=>{let t=Number(e.currentTarget.value);Number.isFinite(t)&&r(Math.min(o,Math.max(a,t)))}}),Z(`span`,{class:`slider-unit`,children:e.unit})]}),Z(`input`,{id:c,type:`range`,min:a,max:o,step:e.step||(o-a)/200,value:t,style:{"--fill":`${s}%`},onInput:e=>r(Number(e.currentTarget.value)),"aria-valuetext":ex(t,e.unit,e.kind)}),i?null:Z(`p`,{class:`t-meta slider-help`,children:[e.help,Math.abs(t-n)>1e-9?` Saved: ${ex(n,e.unit,e.kind)}.`:``]})]})}function pT(e){let t=Y(e.ankle.passive_ratio,2),n=Y(e.standing.drift_deg,0);return e.ankle.passive_ratio===void 0?e.standing.unaided?`Stands unaided: holding its standing pose for ${e.standing.seconds} s, it turns ${Y(e.standing.drift_deg,1)}°.`:`Needs a policy to balance: holding its standing pose, it ${e.standing.drift_deg>=80?`falls over within ${e.standing.seconds} s`:`tips ${n}° in ${e.standing.seconds} s`}.`:e.standing.unaided?`Stands unaided: holding its pose for ${e.standing.seconds} s, it turns ${Y(e.standing.drift_deg,1)}°. The ankles are ${t} times stiffer than its tendency to topple.`:e.ankle.passive_ratio>=1?`Needs the policy to balance: the ankles are ${t} times stiffer than its tendency to topple, but the leg motors give way too, and holding its pose it tips ${n}° in ${e.standing.seconds} s.`:`Needs the policy to balance: the ankles have ${t} of the stiffness to hold it, and holding its pose it tips ${n}° in ${e.standing.seconds} s.`}function mT({analysis:e,values:t,changed:n,stroke:r}){let i=nr.value,a=Object.entries(e.rods).filter(([,e])=>e.rod_length!==null),o=e=>i.rods.filter(t=>t.name===e).reduce((e,t)=>e+t.rods.length,0),s=e=>i.struts.filter(t=>t.position===e).length,c=e=>{let n=Object.values(i.robot.design).find(t=>t.kind===`strut_preload`&&t.position===e);return n?t[n.key]:null},l=e=>(e.rod_length-e.segment+e.segment_cad)*1e3;return Z(`section`,{class:`block`,"aria-labelledby":`parts-title`,children:[Z(`h2`,{class:`block-title`,id:`parts-title`,children:[Z(Q,{name:`tool`}),` Parts for this design`]}),Z(`p`,{class:`t-meta`,children:[n?`For the values above, which are not saved yet. `:``,`Cut lengths are the CAD's rods (`,a.map(([e,t])=>`${e} ${Y(l(t),0)} mm`).join(`, `),`) plus the change: check them against the rods in hand before cutting.`]}),a.length?Z(`div`,{class:`readout-grid`,children:a.map(([e,t])=>Z($,{label:`${e} rods ×${o(e)}`,value:Y(t.rod_length*1e3,0),unit:`mm`,title:`Cut length; the CAD's rod is ${Y(l(t),0)} mm`},e))}):null,(e.ankle?.struts??[]).map(e=>Z(`div`,{children:[Z(`h3`,{class:`sub-title`,children:[e.position===`front`?`Front`:`Back`,` shock absorbers ×`,s(e.position)]}),Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Eye to eye`,value:`${Y(e.eye_to_eye_range[1]*1e3,1)}–${Y(e.eye_to_eye_range[0]*1e3,1)}`,unit:`mm`,title:`Fully extended to fully compressed`}),Z($,{label:`Stroke`,value:Y(r??24,0),unit:`mm`,assumed:!0}),Z($,{label:`Spring`,value:Y(e.rate_n_per_mm,1),unit:`N/mm`,title:`${Y(e.rate_lb_per_in,0)} lb/in`}),Z($,{label:`Preload`,value:Y(c(e.position),1),unit:`mm`,title:`How far the spring is compressed with the shock fully extended`}),Z($,{label:`Damping`,value:Y(e.damping,0),unit:`N·s/m`}),Z($,{label:`Standing load`,value:Y(e.force,0),unit:`N`,title:`Force on each shock with the robot standing still`})]})]},e.position))]})}var hT=0xff2b2b,gT=new q(hT),_T=new q(gT.r*7,gT.g,gT.b),vT={dark:{grid:[.12,.24],disc:789516,metalness:.4,roughness:.68,grey:6052956,dim:2763306,box:3815994,ground:526344,fill:.2,shadow:.5},light:{grid:[.74,.56],disc:0xd6d6d2,metalness:.15,roughness:.6,grey:9342602,dim:0xc4c4c0,box:0xb0b0ac,ground:9408658,fill:.5,shadow:.28}},yT=.1,bT=1100,xT=2500,ST=class{canvas;renderer;scene=new Cu;camera;controls;framingAngle=.5;composer;turntable=new mu;environment;shared=new Set;robot=null;platform=null;rig=null;cone=null;lights=new mu;scanRing;scanGlow;clip=new Sf(new W(0,0,-1),100);scanStart=-1;height=1;radius=.4;reach=.3;point=new W;onFrame;front=new W(0,-1,0);inset={left:0,bottom:0,top:0};resizeObserver;raf=0;last=0;interacting=!1;resumeTimer=0;reduced=!1;accent=hT;setReducedMotion(e){this.reduced!==e&&(this.reduced=e,this.requestDraw(),e&&this.scanStart>=0&&this.scan(this.scanStart+bT))}theme=`dark`;grid;shadowFloor;bloom;constructor(e){this.canvas=e,pu.DEFAULT_UP.set(0,0,1);let t=new e8({canvas:e,antialias:!0,powerPreference:`high-performance`});t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.outputColorSpace=ms,t.toneMapping=0,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.localClippingEnabled=!0,this.renderer=t,this.scene.background=new q(328965),this.scene.fog=new Su(328965,6,16);let n=new yy(t),r=new ew;this.environment=n.fromScene(r,.04),this.scene.environment=this.environment.texture,r.dispose(),n.dispose(),this.scene.environmentIntensity=.12,this.camera=new _0(30,1,.05,60),this.camera.up.set(0,0,1),this.controls=new i5(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enablePan=!1,this.controls.maxPolarAngle=Math.PI*.495,this.controls.addEventListener(`change`,this.requestDraw),this.controls.addEventListener(`start`,()=>{clearTimeout(this.resumeTimer),this.interacting=!0}),this.controls.addEventListener(`end`,()=>{clearTimeout(this.resumeTimer),this.resumeTimer=window.setTimeout(()=>{this.interacting=!1,!this.reduced&&this.robot&&this.requestDraw()},xT)});let i=new hp(new v_(60,60),iw());i.renderOrder=-1;let a=new hp(new v_(60,60),new S_({opacity:vT.dark.shadow}));a.receiveShadow=!0,a.position.z=5e-4,this.grid=i,this.shadowFloor=a,this.scene.add(i,a,this.turntable,this.lights),this.scanRing=new hp(new y_(1,1.035,128),new rp({color:_T,transparent:!0,side:2,depthWrite:!1,blending:2})),this.scanGlow=new hp(new eh(1,96),new rp({color:hT,transparent:!0,opacity:.07,side:2,depthWrite:!1,blending:2})),this.scanRing.visible=this.scanGlow.visible=!1,this.scene.add(this.scanRing,this.scanGlow),this.composer=new T5(t),this.composer.addPass(new t7(this.scene,this.camera)),this.bloom=new r7(new U(512,512),.7,.45,1.4),this.composer.addPass(this.bloom),this.composer.addPass(new e7),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),e.addEventListener(`dblclick`,this.frameRobot),this.resize()}show(e,t){this.robot&&(this.turntable.remove(this.robot),CT(this.robot,this.shared)),this.shared=new Set(e.solids);let n=S7(e,t),r=new dd().setFromObject(n),i=r.getCenter(new W);n.position.set(-i.x,-i.y,0),this.height=Math.max(r.max.z,.3);let a=r.getSize(new W);this.reach=Math.hypot(a.x,a.y)/2,this.radius=Math.max(.36,.62*Math.hypot(a.x,a.y),.26*this.height),this.front.copy(n.userData.front),this.framingAngle=e.meta.robot.fixed_base?1.25:.55,this.robot=n,this.turntable.add(n),this.buildPlatform(),this.buildLights(),this.buildRig(),this.turntable.rotation.z=0,this.frameRobot(),this.reduced||(n.traverse(e=>{if(e instanceof hp){let t=e.material;t.clippingPlanes=[this.clip],t.clipShadows=!0}}),this.clip.constant=0,this.scanStart=performance.now(),this.scanRing.visible=this.scanGlow.visible=!0,this.scanRing.scale.setScalar(this.radius*1.02),this.scanGlow.scale.setScalar(this.radius*1.02))}setTheme(e,t){this.theme=e,this.requestDraw();let n=i9(e,t);this.accent=n.accent,this.scene.background.set(n.background),this.scene.fog.color.set(n.background);let r=this.grid.material.uniforms;[r.minorGrey.value,r.majorGrey.value]=t===`education`?e===`light`?[.84,.7]:[.21,.32]:vT[e].grid,this.shadowFloor.material.opacity=vT[e].shadow,this.bloom.enabled=n.bloom>0;for(let e of[this.scanRing,this.scanGlow]){let t=e.material;t.blending=n.bloom?2:1,t.needsUpdate=!0}this.scanRing.material.color.copy(this.glow()),this.scanGlow.material.color.set(n.accent),this.buildPlatform(),this.buildLights(),this.buildRig()}glow(){return this.theme===`dark`&&this.accent===hT?_T.clone():new q(this.accent)}setInsets(e,t,n=0){this.inset={left:e,bottom:t,top:n},this.cone&&(this.cone.visible=n===0&&this.theme===`dark`),this.resize(),this.frameRobot()}frameRobot=()=>{this.requestDraw();let e=this.canvas.clientWidth||1,t=this.canvas.clientHeight||1,n=Math.max(120,t-this.inset.bottom-this.inset.top-40),r=Math.max(160,e-this.inset.left-40),i=Math.tan(vc.degToRad(this.camera.fov/2)),a=this.height*1.12,o=this.radius*2.6,s=Math.max(a*t/(.86*n*2*i),o*e/(.86*r*2*i*this.camera.aspect)),c=this.viewDirection().setZ(.2).normalize(),l=new W(0,0,this.height*.5);this.camera.position.copy(l).addScaledVector(c,s),this.controls.target.copy(l),this.controls.minDistance=s*.4,this.controls.maxDistance=s*2.2;let u=this.scene.fog;u.near=s*1.1,u.far=s*3.2,this.controls.update()};clear(){this.robot&&=(this.turntable.remove(this.robot),CT(this.robot,this.shared),null),this.height=1,this.radius=.42,this.front.set(0,-1,0),this.scanStart=-1,this.scanRing.visible=this.scanGlow.visible=!1,this.buildPlatform(),this.buildLights(),this.buildRig(),this.frameRobot()}viewDirection(){let e=new W(0,0,1).cross(this.front).normalize();return this.front.clone().multiplyScalar(Math.cos(this.framingAngle)).addScaledVector(e,Math.sin(this.framingAngle)).normalize()}dispose(){clearTimeout(this.resumeTimer),this.canvas.removeEventListener(`dblclick`,this.frameRobot),this.controls.removeEventListener(`change`,this.requestDraw),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect(),this.controls.dispose(),CT(this.scene,this.shared),this.environment.dispose();for(let e of this.composer.passes)e.dispose();this.composer.dispose(),this.renderer.dispose()}requestDraw=()=>{this.raf||=requestAnimationFrame(this.loop)};loop=e=>{this.raf=0;let t=this.last?Math.min(.05,(e-this.last)/1e3):0;this.last=e;let n=this.robot&&!this.reduced&&!this.interacting;n&&(this.turntable.rotation.z+=yT*t),this.scanStart>=0&&this.scan(e),this.controls.update(),this.composer.render(),this.onFrame&&this.onFrame(this.robot?this.screenBox():null),(n||this.scanStart>=0)&&this.requestDraw()};screenBox(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight,n=(n,r,i)=>(this.point.set(n,r,i).project(this.camera),[(this.point.x+1)/2*e,(1-this.point.y)/2*t]),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let e=0;e<16;e++){let t=e/16*Math.PI*2;for(let e of[0,this.height]){let[s,c]=n(Math.cos(t)*this.reach,Math.sin(t)*this.reach,e);r=Math.min(r,s),i=Math.max(i,s),a=Math.min(a,c),o=Math.max(o,c)}}let[s,c]=n(0,0,0),[,l]=n(0,0,this.height);return{left:r,top:a,right:i,bottom:o,axisX:s,axisTop:l,axisBottom:c,settled:this.scanStart<0}}scan(e){let t=Math.min(1,(e-this.scanStart)/bT),n=(1-(1-t)**3)*(this.height+.04);this.clip.constant=n,this.scanRing.position.set(0,0,n),this.scanGlow.position.set(0,0,n);let r=t<.85?1:1-(t-.85)/.15;this.scanRing.material.opacity=.95*r,this.scanGlow.material.opacity=.07*r,t>=1&&(this.scanStart=-1,this.scanRing.visible=this.scanGlow.visible=!1,this.robot?.traverse(e=>{if(e instanceof hp){let t=e.material;t.clippingPlanes=null,t.needsUpdate=!0}}))}buildPlatform(){this.platform&&(this.turntable.remove(this.platform),CT(this.platform));let e=this.radius,t=vT[this.theme],n=new mu,r=new hp(new th(e,e*1.015,.035,128).rotateX(Math.PI/2),new o1({color:t.disc,metalness:t.metalness,roughness:t.roughness}));r.position.z=-.0175,r.receiveShadow=!0;let i=new hp(new th(e*1.016,e*1.016,.004,128,1,!0).rotateX(Math.PI/2),new rp({color:this.glow()}));i.position.z=-.008;let a=new sm({color:this.glow()}),o=new sm({color:t.grey}),s=new sm({color:t.dim}),c=(e,t)=>{let n=Array.from({length:129},(t,n)=>{let r=n/128*Math.PI*2;return new W(Math.cos(r)*e,Math.sin(r)*e,.0015)});return new hm(new vf().setFromPoints(n),t)},l=[],u=[];for(let t=0;t<72;t++){let n=t/72*Math.PI*2,r=t%18==0,i=r?e*.74:t%6==0?e*.86:e*.9;(r?u:l).push(new W(Math.cos(n)*i,Math.sin(n)*i,.0015),new W(Math.cos(n)*e*.94,Math.sin(n)*e*.94,.0015))}n.add(r,i,c(e*.955,a),c(e*.62,o),c(e*.3,s),new ym(new vf().setFromPoints(l),o),new ym(new vf().setFromPoints(u),a)),this.platform=n,this.turntable.add(n)}buildRig(){this.rig&&(this.scene.remove(this.rig),CT(this.rig));let e=this.height,t=this.radius,n=new mu,r=this.viewDirection(),i=new W(0,0,1).cross(r).normalize(),a=t+.28,o=(e,t)=>r.clone().multiplyScalar(e).addScaledVector(i,t).setZ(.0012),s=[o(a,a),o(a,-a),o(-a,-a),o(-a,a)],c=new bm(new vf().setFromPoints(s),new u1({color:vT[this.theme].box,dashSize:.09,gapSize:.07}));c.computeLineDistances();let l=Math.min(.24,a*.3),u=[];for(let[e,t]of[[1,1],[1,-1],[-1,-1],[-1,1]]){let n=o(e*a,t*a);u.push(n,o(e*(a-l),t*a),n,o(e*a,t*(a-l)))}n.add(c,new ym(new vf().setFromPoints(u),new sm({color:this.glow()})));let d=e*1.55,f=Array.from({length:97},(e,n)=>{let r=n/96*Math.PI*2;return new W(Math.cos(r)*t*.9,Math.sin(r)*t*.9,d)}),p=[];for(let e=0;e<8;e++){let n=e/8*Math.PI*2,r=Math.cos(n)*t*.9,i=Math.sin(n)*t*.9;p.push(new W(r,i,d),new W(r,i,d-.05))}let m=new sm({color:vT[this.theme].grey});n.add(new hm(new vf().setFromPoints(f),m),new ym(new vf().setFromPoints(p),m));let h=new hp(new th(t*.9,t*1.08,d,64,1,!0).rotateX(Math.PI/2).translate(0,0,d/2),new i1({transparent:!0,depthWrite:!1,side:0,blending:2,vertexShader:`
          varying float vHeight;
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            vHeight = uv.y;
            vec4 view = modelViewMatrix * vec4(position, 1.0);
            vView = -view.xyz;
            vNormal = normalMatrix * normal;
            gl_Position = projectionMatrix * view;
          }`,fragmentShader:`
          varying float vHeight;
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            // Brightest where the light lands on the platform; fading out at the cone's sides.
            float facing = abs(dot(normalize(vNormal), normalize(vView)));
            float fall = pow(1.0 - vHeight, 1.6);
            gl_FragColor = vec4(vec3(1.0), 0.02 * fall * pow(facing, 3.0));
          }`}));h.renderOrder=2,h.visible=this.inset.top===0&&this.theme===`dark`,this.cone=h,n.add(h),this.rig=n,this.scene.add(n)}buildLights(){CT(this.lights),this.lights.clear();let e=this.height,t=this.front.clone(),n=new W(0,0,1).cross(t).normalize(),r=new w0(0xffffff,1);r.position.copy(t.clone().multiplyScalar(2.4).addScaledVector(n,1.6).setZ(3)),r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let i=Math.max(1.5,e*1.4);Object.assign(r.shadow.camera,{left:-i,right:i,top:i,bottom:-i}),r.shadow.bias=-5e-4,r.shadow.normalBias=.02;let a=new w0(0xffffff,1.15);a.position.copy(t.clone().multiplyScalar(-3).addScaledVector(n,-1.2).setZ(2.9));let o=new y0(0xffffff,2.2*e*e,0,.5,.75,2);o.position.set(0,0,e*2.6),o.target.position.set(0,0,0);let s=new a0(0xffffff,vT[this.theme].ground,vT[this.theme].fill);this.lights.add(r,r.target,a,o,o.target,s)}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;e&&t&&(this.requestDraw(),this.renderer.setSize(e,t,!1),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.setViewOffset(e,t,-this.inset.left/2,(this.inset.bottom-this.inset.top)/2,e,t),this.camera.updateProjectionMatrix())}};function CT(e,t){e.traverse(e=>{e instanceof w0&&e.shadow.dispose(),e instanceof em&&e.dispose(),(e instanceof hp||e instanceof hm)&&(t?.has(e.geometry)||e.geometry.dispose(),e.material.dispose())})}var wT=`import`,TT=80,ET=/\.(xml|urdf|mjcf)$/i,eE=/\.(xml|urdf|mjcf|stl|obj|msh|png)$/i,tE=/(^|\/)(\.[^/]+|node_modules|__pycache__|\.venv|venv)\//,nE=new Set([`urdf`,`mjcf`,`mk`,`dof`,`imu`,`ai`,`rl`,`cad`]);async function rE(){try{sr.value=await R.get(`/api/robots`)}catch(e){B(e.message,`error`)}}function iE(){let e=sr.value??[],t=cr.value??or.value;return e.find(e=>e.id===t)??e.find(e=>e.active)??e[0]??null}function aE(e){let t=window.innerWidth;return t<=820?{left:0,top:60,bottom:e?Math.round((window.innerHeight-106)*.52):0}:{left:e?t<=1360?380:420:0,top:24,bottom:window.innerHeight<780?106:185}}function oE({panel:e}){let[t,n]=P(()=>aE(e)),r=t.left,i=I(null),a=I(null),o=I(null),s=I(null),[c,l]=P(!1),[u,d]=P(null),f=cr.value===wT,p=f?null:iE();F(()=>{rE()},[or.value]),F(()=>{if(!i.current)return;let e=()=>{};try{let t=new ST(i.current);a.current=t,t.onFrame=e=>sE(e,o.current,s.current),e=cn(()=>{t.setReducedMotion(gx.value),t.setTheme(mx.value,hx.value)})}catch{l(!0)}return()=>{e(),a.current?.dispose(),a.current=null}},[]),F(()=>{let t=()=>n(aE(e));return t(),window.addEventListener(`resize`,t),()=>window.removeEventListener(`resize`,t)},[e]),F(()=>a.current?.setInsets(t.left,t.bottom,t.top),[t.left,t.bottom,t.top]);let m=p?.problem?void 0:p?.id;F(()=>{f&&a.current?.clear()},[f]),F(()=>{if(!m||!a.current)return;let e=!0;return d(m),i8(m).then(t=>{e&&(a.current?.show(t,t.meta.design_values??{}),d(null))}).catch(t=>{e&&(d(null),B(t.message,`error`))}),()=>{e=!1}},[m]);let h=p&&(u===p.id||c);return Z(`div`,{class:`stage hangar-stage`,children:[Z(`canvas`,{ref:i,class:`stage-canvas`,"aria-label":p?`${p.name} on the hangar's turntable. Drag to turn the view, scroll to zoom, double-click to frame it.`:`The hangar`}),!f&&Z(`div`,{class:`view-tip`,children:[Z(Q,{name:`camera`}),` Drag to rotate · Scroll to zoom · Double-click to reset`]}),Z(`div`,{ref:o,class:`target`,"aria-hidden":`true`}),Z(`div`,{ref:s,class:`measure`,"aria-hidden":`true`,children:Z(`span`,{class:`num`,children:p&&!h?`${Y(p.height,2)} m`:``})}),h?Z(`div`,{class:`hangar-placeholder`,style:{paddingLeft:`${r}px`,paddingTop:`${t.top}px`,paddingBottom:`${t.bottom}px`},role:`status`,children:[Z(lE,{card:p,scale:360/Math.max(p.height||1,1),on:!0}),Z(`p`,{class:`t-meta`,children:c?`This browser cannot draw in 3D (WebGL is off), so the hangar shows blueprints.`:`Bringing ${p.name} into the bay`})]}):null]})}function sE(e,t,n){if(!t||!n)return;let r=!!e&&e.settled;t.classList.toggle(`on`,r),n.classList.toggle(`on`,r),e&&(t.style.transform=`translate(${e.left-14}px, ${e.top-14}px)`,t.style.width=`${e.right-e.left+28}px`,t.style.height=`${e.bottom-e.top+28}px`,n.style.transform=`translate(${e.right+14+18}px, ${e.axisTop}px)`,n.style.height=`${Math.max(0,e.axisBottom-e.axisTop)}px`)}function cE(){let e=sr.value,t=cr.value===wT,n=iE();if(!e)return Z(`nav`,{class:`lineup`,"aria-label":`Robots in the hangar`,"aria-busy":`true`,children:Z(`p`,{class:`t-meta lineup-wait`,children:`Opening the hangar`})});let r=Math.max(1,...e.map(e=>e.height||0)),i=TT/r,a=[.5,1,1.5,2].filter(e=>e<=r+.05);return Z(`nav`,{class:`lineup`,"aria-label":`Robots in the hangar`,style:{"--metre":`${i}px`},children:Z(`ol`,{class:`bays`,children:[Z(`li`,{class:`ruler`,"aria-hidden":`true`,children:Z(`span`,{class:`bay-figure`,children:a.map(e=>Z(`i`,{style:{bottom:`${e*i}px`},children:[Y(e,1),` m`]},e))})}),e.map(e=>{let r=!t&&n?.id===e.id;return Z(`li`,{children:Z(`button`,{type:`button`,"aria-describedby":`bay-spec-${e.id}`,class:`bay${r?` on brackets`:``}`,"aria-pressed":r,onClick:()=>cr.value=e.id,children:[Z(`span`,{class:`bay-figure`,children:e.blueprint?Z(lE,{card:e,scale:i,on:r}):Z(Q,{name:`alert`,size:24})}),Z(`span`,{class:`bay-name`,children:e.id.startsWith(`studio_`)&&e.name.startsWith(`Studio `)?Z(x,{children:[Z(`span`,{class:`bay-prefix`,children:`Studio `}),e.name.slice(7)]}):e.name}),Z(`span`,{class:`bay-meta num`,id:`bay-spec-${e.id}`,"aria-hidden":`true`,children:e.problem?`Does not build`:`${Y(e.mass,1)} kg · ${Y(e.height,2)} m · ${e.motors} motors`}),e.active?Z(`span`,{class:`status ok bay-loaded`,"aria-hidden":`true`,children:`Loaded`}):null]})},e.id)}),Z(`li`,{children:Z(`button`,{type:`button`,"aria-describedby":`bay-file-types`,class:`bay bay-import${t?` on brackets`:``}`,"aria-pressed":t,onClick:()=>cr.value=wT,children:[Z(`span`,{class:`bay-figure`,children:Z(Q,{name:`upload`,size:26})}),Z(`span`,{class:`bay-name`,children:`Import a robot`}),Z(`span`,{class:`bay-meta`,"aria-hidden":`true`,id:`bay-file-types`,children:`MJCF or URDF`})]})})]})})}function lE({card:e,scale:t,on:n}){let r=et(()=>e.blueprint.parts.map(e=>{let t=e.points,n=``;for(let e=0;e<t.length;e+=2)n+=`${t[e]},${-t[e+1]} `;return n}),[e.blueprint]),[i,a,o,s]=e.blueprint.bounds,c=3/t;return Z(`svg`,{class:`blueprint${n?` on`:``}`,width:(o-i)*t+6,height:(s-a)*t+6,viewBox:`${i-c} ${-s-c} ${o-i+2*c} ${s-a+2*c}`,"aria-hidden":`true`,children:[r.map((e,t)=>Z(`polygon`,{points:e,"vector-effect":`non-scaling-stroke`},t)),e.blueprint.motors.map(([e,r],i)=>Z(`circle`,{cx:e,cy:-r,r:(n?2.4:1.8)/t},`m${i}`))]})}function uE(){if(cr.value===`import`)return Z(mE,{});if(!sr.value)return Z(`div`,{class:`section`,children:Z(`p`,{class:`t-meta`,children:`Opening the hangar`})});let e=iE();return e?Z(dE,{card:e},e.id):Z(`div`,{class:`section`,children:[Z(`h1`,{class:`t-headline`,children:`The hangar is empty`}),Z(`p`,{class:`t-body`,children:`Import a robot to train: its MJCF or URDF model and meshes.`})]})}function dE({card:e}){let[t,n]=P(!1),[r,i]=P(!1);async function a(){try{await R.del(`/api/robots/${e.id}`),r8(e.id),cr.value=null,B(`${e.name} has left the hangar.`),await rE()}catch(e){B(e.message,`error`),i(!1)}}let o=e.id===`luma_1`,s=e.actuators.some(e=>e.gear_ratio),c=(sr.value??[]).find(t=>t.active&&t.id!==e.id&&!t.problem)??null,l=e.runs?`${e.runs} ${e.runs===1?`run`:`runs`}, ${e.policies} with a policy`:`No runs yet`,u=Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{style:{width:s?`33%`:`44%`},children:`Type`}),Z(`th`,{style:{width:s?`18%`:`22%`},children:`Count`}),Z(`th`,{children:`Peak`}),s?Z(`th`,{style:{width:`22%`},children:`Gearing`}):null]})}),Z(`tbody`,{children:e.actuators.map(e=>Z(`tr`,{children:[Z(`td`,{title:e.label,children:e.label}),Z(`td`,{children:e.count}),Z(`td`,{children:[Y(e.peak_torque,Number.isInteger(e.peak_torque)?0:2),` `,e.unit]}),s?Z(`td`,{children:e.gear_ratio?`${Y(e.gear_ratio,Number.isInteger(e.gear_ratio)?0:2)}:1`:`Not given`}):null]},e.type+e.unit))})]});return Z(`div`,{class:`section hangar-sheet`,children:[Z(`header`,{class:`section-head`,children:Z(`h1`,{class:`t-display hangar-name`,children:e.name})}),Z(`div`,{class:`hangar-state`,children:[Z(`span`,{children:e.drive?`Two-wheel drive`:e.fixed_base?`Fixed base`:e.feet===2?`Biped`:e.feet===4?`Quadruped`:`Mobile robot`}),Z(`span`,{children:[e.motors,` motors`]}),Z(`span`,{children:[Y(e.height,2),` m`]})]}),!e.problem&&Z(x,{children:[Z(`p`,{class:`t-body home-intro`,children:o?`Explore how LUMA-1 balances and walks. Start with a recording, then try a motion in simulation.`:e.drive?`Drive straight, then try a turn. Compare the two wheel speeds to see why the rover changes direction.`:e.fixed_base?`Build a sequence of joint movements. Watch the simulation and compare each target with the measured position.`:`Explore how a robot supports its weight. Set a pose, check foot contact or teach it a new skill.`}),Z(`div`,{class:`home-actions`,children:[o&&Z(x,{children:[Z(`button`,{class:`home-row`,type:`button`,onClick:()=>ES(`stand`,e.id),children:[Z(Q,{name:`shield`,size:23}),Z(`span`,{children:[Z(`strong`,{children:`Explore standing balance`}),Z(`small`,{children:`Replay sensor readings`})]}),Z(Q,{name:`chevron`})]}),Z(`button`,{class:`home-row`,type:`button`,onClick:()=>ES(`five`,e.id),children:[Z(Q,{name:`route`,size:23}),Z(`span`,{children:[Z(`strong`,{children:`Try five forward steps`}),Z(`small`,{children:`Inspect each landing in simulation`})]}),Z(Q,{name:`chevron`})]})]}),Z(`button`,{class:`home-row`,"aria-describedby":`program-hint`,type:`button`,onClick:()=>wS(e.id),children:[Z(Q,{name:`code`,size:23}),Z(`span`,{children:[Z(`strong`,{children:`Create a program`}),Z(`small`,{id:`program-hint`,"aria-hidden":`true`,children:`Use steps or write Python`})]}),Z(Q,{name:`chevron`})]}),e.drive&&Z(`button`,{class:`home-row`,type:`button`,onClick:()=>ES(``,e.id,!0),children:[Z(Q,{name:`steering`,size:23}),Z(`span`,{children:[Z(`strong`,{children:`Run and drive`}),Z(`small`,{children:`Record a route in simulation`})]}),Z(Q,{name:`chevron`})]}),!o&&Z(`button`,{class:`home-row`,type:`button`,onClick:()=>ES(``,e.id),children:[Z(Q,{name:`stack`,size:23}),Z(`span`,{children:[Z(`strong`,{children:`Open Motion Library`}),Z(`small`,{children:`View saved programs for this robot`})]}),Z(Q,{name:`chevron`})]})]}),Z(`div`,{class:`home-tools`,children:[e.active?Z(`button`,{class:`btn ghost wide`,type:`button`,onClick:()=>ar.value=e.feet?`train`:`robot`,children:[Z(Q,{name:e.feet?`flask`:`actuator`}),e.feet?`Train `+e.name:`Inspect joints`]}):Z(h9,{class:`btn ghost wide`,blocked:t&&`Loading the model…`,onClick:async function(){n(!0);try{await R.post(`/api/robots/${e.id}/activate`),ar.value=e.feet?`train`:`robot`}catch(e){B(e.message,`error`)}finally{n(!1)}},children:[Z(Q,{name:e.feet?`flask`:`actuator`}),t?`Loading…`:e.feet?`Load for training`:`Load for inspection`]}),Z(`p`,{class:`t-meta`,children:[e.active?`Loaded for live tools`:`Selecting a model keeps your current workspace.`,e.runs?` · `+l:``]})]})]}),e.problem?Z(`p`,{class:`error-line`,role:`alert`,children:[Z(Q,{name:`alert`}),Z(`span`,{children:[`Its model does not build: `,e.problem]})]}):Z(x,{children:Z(`details`,{class:`block model-details`,children:[Z(`summary`,{class:`block-title`,children:[Z(Q,{name:`humanoid`}),` Robot details`]}),e.about&&Z(`p`,{class:`t-meta`,children:e.about}),Z(`div`,{class:`readout-grid`,children:[Z(fE,{label:`Mass`,value:e.mass,digits:1,unit:`kg`,than:c?.mass,title:e.virtual_mass>0?`${Y(e.cad_mass,2)} kg from the CAD and ${Y(e.virtual_mass,2)} kg of virtual mass`:void 0}),Z(fE,{label:`Height`,value:e.height,digits:2,unit:`m`,than:c?.height}),e.drive&&Z(x,{children:[Z(fE,{label:`Wheel radius`,value:e.drive.radius_m*1e3,digits:1,unit:`mm`}),Z(fE,{label:`Track width`,value:e.drive.track_m*1e3,digits:1,unit:`mm`})]}),Z(fE,{label:`Motors`,value:e.motors,digits:0,than:c?.motors}),Z(fE,{label:`Joints`,value:e.dof,digits:0,than:c?.dof,title:e.passive?`${e.passive} of them without a motor`:void 0,secondary:!0}),e.peak_torque>0&&Z(fE,{label:`Peak torque`,value:e.peak_torque,digits:0,unit:`N·m`,than:c?.peak_torque}),e.feet>0&&Z(fE,{label:`Hip height`,value:e.hip_height,digits:2,unit:`m`,than:c?.hip_height,secondary:!0})]}),c?Z(`p`,{class:`t-meta compare-note`,children:[`Under each figure: the difference from `,c.name,`, loaded now.`]}):null,e.feet>0&&Z(`section`,{class:`block balance-block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`shield`}),` Balance`]}),Z(`p`,{class:`verdict${e.stands_alone?``:` warn`}`,children:[Z(Q,{name:e.stands_alone?`check`:`alert`}),Z(`span`,{children:e.stands_alone?`Stands on its own: holding its standing pose for 2 s, it turns ${Y(e.stand_drift,1)}°.`:`Needs a policy to balance: holding its standing pose, it ${e.stand_drift>=80?`falls over within 2 s`:`tips ${Y(e.stand_drift,0)}° in 2 s`}. Until a policy runs, the simulation holds it in a gantry.`})]})]}),e.actuators.length>3?Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:[Z(Q,{name:`actuator`}),` Actuators · `,e.actuators.length,` types`]}),u]}):Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`actuator`}),` Actuators`]}),u]}),e.design.length>0&&Z(`section`,{class:`block`,children:[Z(`div`,{class:`block-head`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`ruler`}),` Co-design`]}),e.active&&e.design.length?Z(`button`,{class:`btn ghost small`,type:`button`,onClick:()=>ar.value=`design`,children:`Change in Design`}):null]}),e.design.length?Z(`ul`,{class:`plain-list`,children:e.design.map(e=>Z(`li`,{children:e},e))}):Z(`p`,{class:`t-meta`,children:`None: its hardware is fixed, so training learns the control alone.`})]})]})}),e.imported&&!e.active?Z(`div`,{class:`hangar-remove`,children:r?Z(`div`,{class:`actions`,children:[Z(`span`,{class:`t-meta`,children:[`Delete `,e.name,` and its files?`]}),Z(`button`,{class:`btn small`,type:`button`,onClick:()=>void a(),children:`Remove`}),Z(`button`,{class:`btn ghost small`,type:`button`,onClick:()=>i(!1),children:`Keep`})]}):Z(`button`,{class:`btn ghost small`,type:`button`,onClick:()=>i(!0),children:`Remove from the hangar`})}):null]})}function fE({label:e,value:t,digits:n,unit:r,than:i,title:a,secondary:o}){let s=i===void 0||!Number.isFinite(i)?null:t-i,c=s!==null&&Math.abs(s)<.5*10**-n;return Z(`div`,{class:`readout${o?` secondary`:``}`,title:a,children:[Z(`span`,{class:`key`,children:e}),Z(`span`,{class:`value`,children:[Y(t,n),r?Z(`small`,{children:r}):null]}),s===null?null:Z(`span`,{class:`delta num`,children:c?`Same`:`${s>0?`+`:`−`}${Y(Math.abs(s),n)}${r?` ${r}`:``}`})]})}function pE(e){let t=e.split(`/`),n=(t[t.length-1]??``).replace(ET,``);return(/^(robot|scene|model|main|urdf|mjcf)$/i.test(n)&&t.length>1?t[0]:n).split(/[_\-\s]+/).filter(Boolean).map(e=>/\d/.test(e)||nE.has(e.toLowerCase())?e.toUpperCase():e[0].toUpperCase()+e.slice(1)).join(` `)}function mE(){let[e,t]=P([]),[n,r]=P([]),[i,a]=P(``),[o,s]=P(`auto`),[c,l]=P(``),[u,d]=P(``),[f,p]=P(null),[m,h]=P(!1),[g,_]=P(``),v=(er.value?.os??``).toLowerCase().startsWith(`win`);async function y(e){_(``);let n=Array.from(e??[]).map(e=>({file:e,path:e.webkitRelativePath||e.name})).filter(e=>eE.test(e.path)&&!tE.test(e.path)),i=[];for(let e of n.filter(e=>ET.test(e.path))){let t=await e.file.slice(0,4096).text();/<mujoco[\s>]|<robot[\s>]/.test(t)&&i.push(e.path)}i.sort((e,t)=>e.split(`/`).length-t.split(`/`).length||e.length-t.length),t(n),r(i),a(i[0]??``),l(i[0]?pE(i[0]):``),e?.length&&!n.length?_(`That folder has no model, mesh or texture files in it.`):n.length&&!i.length&&_(`That folder has no MJCF or URDF model in it.`)}async function b(e){await rE(),cr.value=e.id,B(`${e.name} is in the hangar.`)}let S=e.reduce((e,t)=>e+t.file.size,0)/1e6;return Z(`div`,{class:`section`,children:[Z(`header`,{class:`section-head`,children:Z(`h1`,{class:`t-headline`,children:`Import a robot`})}),Z(`p`,{class:`t-body`,children:`Choose a local MJCF or URDF model. Studio copies the files and identifies the joints you can program.`}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Base mounting`}),Z(`select`,{class:`input`,value:o,onChange:e=>s(e.currentTarget.value),children:[Z(`option`,{value:`auto`,children:`Detect from the model`}),Z(`option`,{value:`fixed`,children:`Fixed · arm or mechanism`}),Z(`option`,{value:`mobile`,children:`Mobile · legged robot`}),Z(`option`,{value:`wheels`,children:`Mobile · two driving wheels`})]})]}),Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`upload`}),` From its folder`]}),Z(`label`,{class:`btn ghost file-pick${m?` is-blocked`:``}`,onClick:e=>{m&&(e.preventDefault(),B(`An import is running: wait for it to finish.`))},children:[Z(`input`,{type:`file`,class:`sr-only`,multiple:!0,disabled:m,webkitdirectory:``,onChange:e=>void y(e.currentTarget.files)}),Z(Q,{name:`stack`}),e.length?`Choose another folder`:`Choose the robot's folder`]}),e.length?Z(`p`,{class:`t-meta num`,children:[e.length,` model, mesh and texture files, `,Y(S,1),` MB`]}):null,n.length>1?Z(`label`,{class:`field`,children:[Z(`span`,{children:`Model`}),Z(`select`,{class:`input`,value:i,onChange:e=>{let t=e.currentTarget.value;a(t),l(pE(t))},children:n.map(e=>Z(`option`,{value:e,children:e},e))})]}):n.length===1?Z(`p`,{class:`t-meta`,children:[`Model: `,Z(`code`,{children:i})]}):null,i?Z(x,{children:[Z(`label`,{class:`field`,children:[Z(`span`,{children:`Name`}),Z(`input`,{class:`input`,value:c,maxLength:40,onInput:e=>l(e.currentTarget.value)})]}),Z(h9,{blocked:m?`Importing: one moment.`:!c.trim()&&`Give the robot a name first.`,onClick:async function(){h(!0),_(``);let t=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>e.toString(16).padStart(2,`0`)).join(``);try{p({done:0,total:e.length});let n=0;for(let r of e){let i=`/api/robots/upload/${t}/${r.path.split(`/`).map(encodeURIComponent).join(`/`)}`,a=await fetch(i,{method:`PUT`,body:r.file});if(!a.ok)throw Error((await a.json().catch(()=>null))?.detail??`${r.path} could not be sent`);p({done:++n,total:e.length})}await b(await R.post(`/api/robots/upload/${t}/import`,{model:i,name:c,mount:o}))}catch(e){_(e.message)}finally{h(!1),p(null)}},children:[Z(Q,{name:`download`}),m&&f?`Sending ${f.done} of ${f.total}`:m?`Importing`:`Import ${c.trim()||`robot`}`]}),f?Z(g9,{count:16,done:Math.floor(f.done/Math.max(1,f.total)*16),current:!0,label:`Files sent`}):null]}):null]}),Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`search`}),` From a file on the server's computer`]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Model file`}),Z(`input`,{class:`input`,value:u,spellcheck:!1,placeholder:v?`C:\\robots\\my-robot\\robot.xml`:`/home/me/robots/my-robot/robot.xml`,onInput:e=>d(e.currentTarget.value)})]}),Z(h9,{class:`btn ghost`,blocked:m?`Importing: one moment.`:!u.trim()&&`Type the model file's full path first.`,onClick:async function(){h(!0),_(``);try{await b(await R.post(`/api/robots/import`,{path:u,name:c,mount:o}))}catch(e){_(e.message)}finally{h(!1)}},children:`Import from this file`})]}),g?Z(`p`,{class:`error-line`,role:`alert`,children:[Z(Q,{name:`alert`}),Z(`span`,{children:g})]}):null,Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`check`}),` What a robot needs`]}),Z(`ul`,{class:`checklist`,children:[Z(`li`,{children:`Choose Fixed for an arm, Legged for ground supports or Two driving wheels for a rover with coaxial cylindrical tyres.`}),Z(`li`,{children:`Use hinges or sliders. Set ranges for sliding joints. Check any estimated motors before use.`}),Z(`li`,{children:`Meshes as STL, OBJ or MSH files inside its folder.`})]})]})]})}function hE(){let e=nr.value,t=e.robot,n=er.value?.operator_robot===t.id&&ur.value?.state===`disconnected`,[r,i]=P(t.motors),[a,o]=P(!1),s=Object.entries(t.actuator_types),c=s.flatMap(([t,n])=>[!1,!0].map(r=>({key:t,type:n,slide:r,count:e.joints.filter(e=>e.motor?.type===t&&e.type===2===r).length})).filter(e=>e.count)),l=s.some(([,e])=>e.no_load_speed);function u(e,t){i(r.map(n=>n.joint===e?{...n,...t}:n)),o(!0)}return Z(`div`,{class:`section`,children:[Z(`header`,{class:`section-head`,children:Z(`h1`,{class:`t-headline`,children:t.name})}),Z(`p`,{class:`t-body`,children:t.about}),t.drive&&Z(`p`,{class:`t-meta`,children:[`Wheel radius `,Y(t.drive.radius_m*1e3),` mm · centres `,Y(t.drive.track_m*1e3),` mm apart. Wheel targets are angular speeds.`]}),Z(`div`,{class:`readout-grid`,children:[Z($,{label:`Mass`,value:Y(e.info.total_mass,2),unit:`kg`}),e.info.virtual_mass>0?Z(x,{children:[Z($,{label:`From CAD`,value:Y(e.info.cad_mass,2),unit:`kg`}),Z($,{label:`Virtual mass`,value:`+${Y(e.info.virtual_mass,2)}`,unit:`kg`,title:t.mass.note})]}):null,Z($,{label:`Height`,value:Y(e.info.height,3),unit:`m`}),Z($,{label:`Motors`,value:t.motors.length}),Z($,{label:`Passive`,value:e.info.passive.length,title:`Joints without a motor`})]}),t.mass.note?Z(`p`,{class:`t-meta`,children:t.mass.note}):null,Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`target`}),`Joint limits`]}),Z(`p`,{class:`t-meta`,children:`Choose a joint to highlight it in the simulation.`}),Z(`div`,{class:`joint-list`,children:e.joints.filter(e=>e.motor).map(e=>{let n=c8(t.drive,e.name),r=n?1:e.type===2?1e3:180/Math.PI,i=n?` rad/s`:e.type===2?` mm`:`°`,a=Math.max(e.motor.low,e.range?.[0]??-1/0),o=Math.min(e.motor.high,e.range?.[1]??1/0);return Z(`button`,{"aria-pressed":gr.value?.kind===`joint`&&gr.value.id===e.id,onClick:()=>gr.value={kind:`joint`,id:e.id},children:[Z(`span`,{children:e.name}),Z(`span`,{children:[Y(a*r,1),` to `,Y(o*r,1),i]})]},e.name)})}),Z(`button`,{class:`btn ghost`,onClick:()=>wS(t.id),children:`Create a program`})]}),Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`actuator`}),` Actuators`]}),Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{style:{width:l?`28%`:`34%`},children:`Type`}),Z(`th`,{style:{width:`18%`},children:`Count`}),Z(`th`,{children:`Peak`}),Z(`th`,{children:`kp / kd`}),l?Z(`th`,{children:`No-load`}):null]})}),Z(`tbody`,{children:c.map(({key:e,type:t,slide:n,count:r})=>Z(`tr`,{children:[Z(`td`,{title:[t.label,t.driver,t.protocol&&`${t.protocol.toUpperCase()} protocol`].filter(Boolean).join(` · `),children:t.label}),Z(`td`,{children:r}),Z(`td`,{children:[Y(t.peak_torque,Number.isInteger(t.peak_torque)?0:2),` `,n?`N`:`N·m`]}),Z(`td`,{title:t.assumed?.includes(`kp`)?`Estimated from the torque limit`:void 0,children:[Y(t.kp,0),` / `,Y(t.kd,2)]}),l?Z(`td`,{title:t.assumed?.includes(`no_load_speed`)?`Assumed until measured`:void 0,children:t.no_load_speed?`${Y(t.no_load_speed,1)} ${n?`m/s`:`rad/s`}`:`Not given`}):null]},e+n))})]}),s.map(([e,t])=>t.note?Z(`p`,{class:`t-meta`,children:[t.label,`: `,t.note]},e):null)]}),e.struts.length?Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`spring`}),` Passive ankles`]}),Z(`p`,{class:`t-meta`,children:[t.struts.note,` Stroke `,Y(t.struts.stroke_mm??null,0),` mm (assumed until the shock is chosen).`]}),Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Shock`}),Z(`th`,{children:`Eye to eye`}),Z(`th`,{children:`Stroke`})]})}),Z(`tbody`,{children:e.struts.filter(e=>e.side===`right`).map(e=>Z(`tr`,{children:[Z(`td`,{children:[e.position===`front`?`Front`:`Back`,`, each leg`]}),Z(`td`,{children:[Y(e.length_cad*1e3,1),` mm`]}),Z(`td`,{children:[Y(e.length_min*1e3,1),` to `,Y(e.length_max*1e3,1),` mm`]})]},e.name))})]})]}):null,!t.simulation_only&&Z(`section`,{class:`block`,children:[Z(`h2`,{class:`block-title`,children:[Z(Q,{name:`route`}),` Motor map`]}),Z(`p`,{class:`t-meta`,children:n?`Check the bus, node and direction of each motor against the independently validated configuration.`:`Read-only. The physical motor map requires a separate operator session with the link disconnected.`}),Z(`div`,{class:`table-wrap`,tabIndex:0,role:`region`,"aria-label":`Motor map by joint`,children:Z(`table`,{class:`table compact`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{style:{width:`28%`},children:`Joint`}),Z(`th`,{style:{width:`21%`},children:`Bus`}),Z(`th`,{style:{width:`13%`},children:`Node`}),Z(`th`,{style:{width:`21%`},children:`Turns`}),Z(`th`,{title:`Zero, in radians`,children:`Zero`})]})}),Z(`tbody`,{children:r.map(e=>Z(`tr`,{children:[Z(`td`,{title:`${tx(e.joint)} · ${t.actuator_types[e.type]?.label??e.type}`,children:tx(e.joint)}),Z(`td`,{children:Z(`select`,{class:`input`,disabled:!n,value:e.bus,"aria-label":`${e.joint} bus`,onChange:t=>u(e.joint,{bus:t.currentTarget.value}),children:[`can0`,`can1`,`can2`,`can3`,`can4`,`can5`].map(e=>Z(`option`,{value:e,children:e},e))})}),Z(`td`,{children:Z(`input`,{class:`input num-input`,type:`number`,min:0,max:63,disabled:!n,value:e.node,"aria-label":`${e.joint} node`,onChange:t=>u(e.joint,{node:Number(t.currentTarget.value)})})}),Z(`td`,{children:Z(`select`,{class:`input`,disabled:!n,value:e.direction,"aria-label":`${e.joint} direction`,onChange:t=>u(e.joint,{direction:Number(t.currentTarget.value)}),children:[Z(`option`,{value:1,children:`As is`}),Z(`option`,{value:-1,children:`Reversed`})]})}),Z(`td`,{class:`num`,children:Y(e.zero,4)})]},e.joint))})]})}),n&&Z(`div`,{class:`actions`,children:Z(h9,{onClick:async function(){try{let n=await R.put(`/api/robots/${t.id}/motors`,{motors:r});i(n.motors),o(!1),nr.value={...e,robot:{...t,motors:n.motors}},B(`Motor map saved in the robot profile.`)}catch(e){B(e.message,`error`)}},blocked:!a&&`Nothing to save: change a motor's bus, node or direction first.`,children:[Z(Q,{name:`check`}),` `,a?`Save motor map`:`Saved`]})})]})]})}function gE({robot:e,result:t,landing:n,live:r=!1,targets:i}){let a=I(null),o=I(null),s=I(null),[c,l]=P(``),[u,d]=P(!1),[f,p]=P(0),[m,h]=P(!1),[g,_]=P(1),[v,y]=P(!1),b=t?.frames,S=v&&!!b?.[0]?.[5],C=I(!1);C.current=S;let w=r?b?.at(-1):b?.[f],T=mx.value,E=hx.value,D=_x.value;return F(()=>{let t=!0,n=0;return d(!1),l(``),i8(e).then(e=>{if(!t||!o.current)return;let r=new aw(o.current,e);a.current=e,s.current=r,r.setPoses([{qpos:e.meta.stand,design:e.meta.design_values}]),d(!0),r.onInvalidate=()=>{t&&!n&&(n=requestAnimationFrame(()=>{n=0,C.current||r.frame()}))},r.onInvalidate()}).catch(e=>{t&&l(e.message)}),()=>{t=!1,cancelAnimationFrame(n),s.current?.dispose(),s.current=null,a.current=null}},[e]),F(()=>{S||s.current?.onInvalidate?.()},[S]),F(()=>{s.current?.setTheme(T,E)},[T,E,u]),F(()=>{D||h(!1)},[D]),Ee(()=>{if(r)return;p(0),h(!r&&!!b&&b.length>1&&!document.hidden&&D);let e=()=>{document.hidden&&h(!1)};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[b]),Ee(()=>{if(!b||!n)return;let e=b.findIndex(e=>e[0]===n.time);e>=0&&(h(!1),p(e),o.current?.scrollIntoView({block:`nearest`}))},[b,n]),F(()=>{u&&!r&&s.current?.setPreview(b?.map(e=>e[4])??[],t?.design)},[u,b,t?.design]),F(()=>{if(w&&t?.design)s.current?.setPoses([{qpos:w[4],design:t.design}]);else if(u&&!b&&a.current){let{meta:e}=a.current;s.current?.setPoses([{qpos:i?h8(e,i):e.stand,design:e.design_values}])}},[u,w,t,e,i]),Ee(()=>{if(!m||!u||!b?.length)return;let e=Math.min(f,b.length-1),t=performance.now()-b[e][0]*1e3/g,n=0,r=i=>{for(;e<b.length-1&&b[e+1][0]<=(i-t)*g/1e3;)e++;p(e),e===b.length-1?h(!1):n=requestAnimationFrame(r)};return n=requestAnimationFrame(r),()=>cancelAnimationFrame(n)},[m,u,b,g,n]),Z(x,{children:[Z(`div`,{class:`motion-canvas`,children:[Z(`canvas`,{"aria-hidden":S,ref:o,class:`stage-canvas`,"aria-label":e+(i?` target pose`:` simulation`)}),S&&b&&Z(_E,{frames:b,index:r?b.length-1:f}),Z(`div`,{class:`actions`,children:[[`three`,`front`,`side`].map(e=>Z(`button`,{class:`btn small ghost`,onClick:()=>{y(!1),s.current?.frameRobot(e)},children:e===`three`?`3D`:e},e)),b?.[0]?.[5]&&Z(`button`,{class:`btn small ghost`,"aria-pressed":S,onClick:()=>y(!v),children:`Route`})]})]}),c&&Z(`p`,{class:`error-line`,children:c}),r?null:b&&w?Z(x,{children:[Z(`div`,{class:`mode-row t-title`,children:[Z(`span`,{children:[w[1],` · `,w[0].toFixed(3),` s`]}),Z(`span`,{children:[w[2]==null?``:w[2]+` steps · `,w[3]==null?`Fixed base`:w[3]+` mm`]})]}),Z(`div`,{class:`motion-track`,children:[Z(`button`,{class:`btn small ghost`,onClick:()=>{f===b.length-1&&p(0),h(!m)},children:m?`Pause`:f===b.length-1?`Replay`:`Play`}),Z(`input`,{type:`range`,"aria-label":`Playback position`,"aria-valuetext":w[0]+` seconds`,min:0,max:b.length-1,value:f,style:{"--fill":100*f/Math.max(1,b.length-1)+`%`},onInput:e=>{h(!1),p(Number(e.currentTarget.value))}}),Z(`select`,{class:`input`,"aria-label":`Playback speed`,value:g,onChange:e=>_(Number(e.currentTarget.value)),children:[.25,.5,1,2].map(e=>Z(`option`,{value:e,children:[e,`×`]},e))})]})]}):Z(`p`,{class:`t-meta`,children:[`Drag to orbit. Scroll to zoom.`,` `,i?`This pose shows targets only. Try in simulation to check the motion.`:`Run a simulation to inspect each frame.`]})]})}function _E({frames:e,index:t}){let n=e[t]?.[5];if(!n)return null;let r=e.map(e=>[-e[5][1],-e[5][0]]),i=0,a=0,o=0,s=0;for(let[e,t]of r)i=Math.min(i,e),a=Math.max(a,e),o=Math.min(o,t),s=Math.max(s,t);let c=Math.min(342/Math.max(300,a-i),226/Math.max(200,s-o)),l=r.map(([e,t])=>[200+c*(e-(i+a)/2),130+c*(t-(o+s)/2)]),u=l.map(([e,t])=>e.toFixed(1)+`,`+t.toFixed(1)),d=[10,20,50,100,200,500,1e3,2e3,5e3,1e4].find(e=>e*c>=32)??1e4,[f,p]=l[t],[m,h]=l[0],g=`${n[0]} mm forward · ${n[1]} mm left · ${n[2]}°`;return Z(`div`,{class:`ground-track`,children:[Z(`svg`,{viewBox:`0 0 400 275`,role:`img`,"aria-label":`Route from start. `+g,children:[Z(`path`,{d:`M 0 ${h} H 400 M ${m} 0 V 258`,stroke:`var(--rule)`,strokeDasharray:`3 5`,fill:`none`}),Z(`polyline`,{points:u.join(` `),stroke:`var(--rule)`,strokeWidth:`3`,fill:`none`}),Z(`polyline`,{points:u.slice(0,t+1).join(` `),stroke:`var(--accent)`,strokeWidth:`3`,fill:`none`}),Z(`circle`,{cx:m,cy:h,r:`5`,fill:`var(--black)`,stroke:`var(--white)`,strokeWidth:`2`}),Z(`path`,{transform:`translate(${f} ${p}) rotate(${-n[2]})`,d:`M0 -12 L9 10 L0 6 L-9 10 Z`,stroke:`var(--black)`,strokeWidth:`1.5`,fill:`var(--accent)`}),Z(`path`,{d:`M10 261 v6 h${d*c} v-6`,stroke:`var(--white)`,strokeWidth:`1.5`,fill:`none`}),Z(`text`,{x:18+d*c,y:271,fill:`var(--white)`,fontSize:13,children:[d,` mm`]})]}),Z(`p`,{children:g})]})}function vE({trace:e,onSeek:t}){return Z(`section`,{class:`program-trace`,children:[Z(`h3`,{class:`block-title`,children:`Execution trace`}),Z(`p`,{class:`t-meta`,children:`Select a line to pause at that point.`}),Z(`ol`,{children:e.map((e,n)=>Z(`li`,{children:Z(`button`,{type:`button`,onClick:()=>t(e.at_s,e.line),children:[Z(`span`,{class:`trace-line`,children:[`L`,e.line]}),Z(`span`,{children:[e.action,e.sensor&&Z(`small`,{children:[e.sensor,` `,e.joint,` · `,e.value,` `,e.unit,e.taken===void 0?``:e.taken?` · true`:` · false`]}),e.targets&&Object.entries(e.targets).map(([t,n])=>Z(`small`,{children:[t,` · target `,n,` · reached `,e.measured?.[t],` `,e.units?.[t]]},t))]}),Z(`time`,{children:[e.at_s.toFixed(2),` s`]})]})},n))})]})}var yE=()=>{};function bE(e,t,n){let r=new Set(e.values()),i=(e,t)=>Number(r.has(e))-Number(r.has(t)),a=i(`forward`,`reverse`);return[a*(a>0?t.forward[1]:-t.forward[0]),i(`shiftLeft`,`shiftRight`)*t.sideways,i(`left`,`right`)*t.turning].map(e=>Math.trunc(e*n*10)/1e3)}function xE(e,t,n){let[r,i]=P(),[a,o]=P(),[s,c]=P([]),[l,u]=P(!1),[d,f]=P(``),p=I(new Map),m=I(n);m.current=n;let h=I(yE);function g(e,t){p.current.set(e,t),h.current()}function _(e){p.current.delete(e)&&h.current()}function v(){p.current.clear(),h.current()}return F(()=>{let n=location.protocol===`https:`?`wss`:`ws`,r=new WebSocket(`${n}://${location.host}/api/motions/practice`),a,s=!1,l=!1,d=!1,y=0,b=0,x=[];function S(e=``){d=!0,clearTimeout(y),p.current.clear(),c([]),u(!1),e&&f(e)}function C(){if(clearTimeout(y),d||s||!a||r.readyState!==WebSocket.OPEN)return;let e=bE(p.current,a,m.current),t=e.some(e=>e!==0);if(!l&&!t){u(!1);return}let n=b-performance.now();t&&l&&n>1?y=window.setTimeout(C,n):(b=performance.now()+100,l=t,s=!0,u(!0),r.send(JSON.stringify(e)))}h.current=()=>{a&&!d&&(c([...p.current.values()]),C())},r.onopen=()=>r.send(JSON.stringify({robot:e,source:t})),r.onmessage=e=>{let t=JSON.parse(e.data);t.error?S(t.error):(t.commands&&(a=t.commands,o(t.commands)),x=x.concat(t.frames??[]),i({...t,frames:x}),t.complete?S():(s=!1,C()))},r.onclose=()=>{d||S(`Practice disconnected. You can still edit the steps already recorded.`)};function w(e){var t;if(!a||d||e.defaultPrevented||SS.value||!px.value.shortcuts||e.metaKey||e.ctrlKey||e.altKey||e.target?.closest(`input,textarea,select,[contenteditable]`))return;let n=e.key.toLowerCase(),r=(t=!!a.sideways,{arrowup:`forward`,arrowdown:`reverse`,arrowleft:`left`,arrowright:`right`,w:`forward`,s:`reverse`,a:t?`shiftLeft`:`left`,d:t?`shiftRight`:`right`,q:`left`,e:`right`})[n];r&&(e.preventDefault(),e.repeat||g(n,r))}let T=e=>_(e.key.toLowerCase()),E=()=>{document.hidden&&v()},D=SS.subscribe(e=>{e&&v()});return window.addEventListener(`keydown`,w),window.addEventListener(`keyup`,T),window.addEventListener(`blur`,v),window.addEventListener(mi,v),document.addEventListener(`visibilitychange`,E),()=>{d=!0,clearTimeout(y),h.current=yE,p.current.clear(),D(),r.onmessage=r.onclose=r.onopen=null,r.close(),window.removeEventListener(`keydown`,w),window.removeEventListener(`keyup`,T),window.removeEventListener(`blur`,v),window.removeEventListener(mi,v),document.removeEventListener(`visibilitychange`,E)}},[e,t]),{sample:r,limits:a,active:s,busy:l,error:d,press:g,release:_,stop:v}}function SE({robot:e,program:t,pick:n}){let[r,i]=P([]),[a,o]=P(``),s=t?.engine===`studio`&&t.available?t:void 0,[c,l]=P(``);if(F(()=>{let t=!0;l(``);let n=`/api/motions/workspace/`+encodeURIComponent(e)+(s?`?snapshot=`+s.id:``);return R.get(n).then(e=>{if(!t)return;let n=[];e.drive&&n.push({source:`joints`,label:`Differential drive`}),e.snapshot?.commands&&s&&n.push({source:`snapshot/`+s.id,label:s.name+` `+s.version,snapshot:s});for(let[t,r]of Object.entries(e.runs))r.commands&&n.push({source:`run/`+t,label:t});i(n)}).catch(e=>{t&&l(e.message)}),()=>{t=!1}},[e,s?.id]),c)return Z(`p`,{class:`t-meta`,children:c});let u=r.find(e=>e.source===a)??r[0];return u?Z(`div`,{class:`practice-picker`,children:[Z(`h2`,{class:`t-title`,children:`Manual control`}),Z(`p`,{class:`t-meta`,children:`Start from rest. Record a drive in simulation and turn it into a program.`}),r.length>1?Z(`label`,{class:`field`,children:[Z(`span`,{children:`Practice controller`}),Z(`select`,{class:`input`,value:u.source,onChange:e=>o(e.currentTarget.value),children:r.map(e=>Z(`option`,{value:e.source,children:e.label},e.source))})]}):Z(`p`,{class:`scope-label`,children:u.label}),Z(`button`,{class:`btn`,onClick:()=>n(u),children:[Z(Q,{name:`steering`}),` Drive practice`]})]}):null}function CE({robot:e,name:t,controller:n,back:r,restart:i}){let[a,o]=P(50),{limits:s,sample:c,error:l,busy:u,press:d,release:f,active:p,stop:m}=xE(e,n.source,a),h=c?.recording??[],g=!!c?.complete||!!l,_=!!s&&!g,v=px.value.shortcuts,y=!!s?.sideways,b=I(null);F(()=>{b.current&&(b.current.scrollTop=b.current.scrollHeight)},[h.length]);function x(e,t,n,r=!0){return Z(`button`,{class:`drive-button `+e+(p.includes(e)?` pressed`:``),type:`button`,"aria-label":t,"aria-keyshortcuts":v?n:void 0,disabled:!_||!r,onContextMenu:e=>e.preventDefault(),onPointerDown:t=>{t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),d(t.pointerId,e))},onPointerUp:e=>f(e.pointerId),onPointerCancel:e=>f(e.pointerId),onLostPointerCapture:e=>f(e.pointerId),onClick:t=>{t.detail===0&&(d(`tap`,e),f(`tap`))},children:[Z(Q,{name:`up`,size:21}),Z(`span`,{children:t}),v&&Z(`kbd`,{children:n})]})}return Z(`main`,{class:`practice-page`,children:[Z(`header`,{children:[Z(`button`,{class:`btn ghost small`,onClick:r,children:`Back to Run`}),Z(`h1`,{class:`t-headline`,children:`Drive practice`}),Z(`span`,{class:`scope-label`,children:[t,` · `,n.label,` · Simulation only`]})]}),Z(`section`,{class:`drive-scene`,"aria-label":`Simulated drive`,children:[Z(`div`,{class:`mode-row`,children:[Z(`h2`,{class:`t-title`,"aria-live":`polite`,children:g?l?`Disconnected`:`Recording ended`:u?`Recording`:s?h.length?`Paused`:`Ready to drive`:`Preparing simulator…`}),Z(`span`,{class:`drive-time`,children:[(c?.elapsed_s??0).toFixed(1),` / 30 s`]})]}),Z(gE,{robot:e,result:c,live:!0}),Z(`div`,{class:`drive-gauges`,children:[Z(`span`,{children:[c?.distance_mm??0,` mm from start`]}),Z(`span`,{children:[c?.heading_deg??0,`° heading change`]})]}),c?.supported&&Z(`p`,{class:`t-meta`,children:`A simulated gantry supports this model.`})]}),Z(`section`,{class:`drive-controls`,"aria-label":`Drive controls`,children:[Z(`h2`,{class:`t-title`,children:`Drive and record`}),Z(`p`,{class:`t-meta`,children:[`Hold a direction to move. Release to request a stop and pause. `,v?`Combine keys to drive a curve.`:``]}),l&&Z(`p`,{class:`error-line`,role:`alert`,children:l}),!!c?.issues.length&&Z(`p`,{class:`error-line`,children:c.issues.join(` · `)}),Z(`div`,{class:`drive-pad`,children:[x(`forward`,`Forward`,`W`,(s?.forward[1]??0)>0),x(`left`,`Turn left`,y?`Q`:`A`,!!s?.turning),Z(`button`,{type:`button`,class:`drive-button brake`,disabled:!_,onClick:m,children:[Z(Q,{name:`stop`,size:22}),`Stop`]}),x(`right`,`Turn right`,y?`E`:`D`,!!s?.turning),x(`reverse`,`Reverse`,`S`,(s?.forward[0]??0)<0),y&&x(`shiftLeft`,`Slide left`,`A`),y&&x(`shiftRight`,`Slide right`,`D`)]}),Z(`label`,{class:`power-control`,children:[Z(`span`,{children:`Speed limit`}),Z(`input`,{type:`range`,min:10,step:10,max:100,value:a,disabled:!_||u,"aria-label":`Speed limit`,"aria-valuetext":a+` percent`,onInput:e=>o(Number(e.currentTarget.value)),style:{"--fill":(a-10)/.9+`%`}}),Z(`span`,{children:[a,`%`]})]}),Z(`div`,{class:`actions`,children:[Z(`button`,{class:`btn btn-primary`,disabled:u||!h.length,onClick:()=>wS(e,n.snapshot,n.source.startsWith(`run/`)?n.source.slice(4):``,h),children:[Z(Q,{name:`code`}),` Edit recording`]}),Z(`button`,{class:`btn ghost`,disabled:u||!h.length&&!g,onClick:i,children:`Start over`})]}),Z(`p`,{class:`t-meta`,children:`Each press records at least 0.1 s. Stops add 0.4 s. Open your recording in Program to save it before leaving.`}),Z(`h2`,{class:`t-title`,children:[`Recorded steps · `,h.length]}),Z(`ol`,{class:`drive-log`,ref:b,children:h.map((e,t)=>Z(`li`,{children:[Z(`span`,{children:e.action===`wait`?`Wait · stop`:[e.forward?e.forward+` m/s forward`:``,e.left?e.left+` m/s left`:``,e.turn?e.turn+` rad/s turn`:``].filter(Boolean).join(` · `)}),Z(`span`,{children:[e.seconds,` s`]})]},t))})]})]})}var wE=`/api/motions`;function TE({runner:e}){let[t,n]=P(),[r,i]=P(``),[a,o]=P(!1),[s,c]=P(!1),[l,u]=P(!1),d=I(null),[f,p]=P(),[m,h]=P(),[g,_]=P(0),v=()=>R.get(wE).then(n).catch(e=>i(e.message));F(()=>{sr.value||rE(),v()},[]);let y=t?.programs.find(e=>e.id===mS.value),b=y?.robot||gS.value||or.value||`luma_1`,S=sr.value?.find(e=>e.id===b)?.name??b,C=t?.programs.filter(t=>t.robot===b&&(!t.archived||a&&!e)),w=new Set([...sr.value?.map(e=>e.id)??[],...t?.programs.map(e=>e.robot)??[]]);F(()=>{y&&(gS.value=y.robot)},[y?.robot]),F(()=>{c(!1),h(void 0)},[e,b]);let T=C?.find(e=>e.id===mS.value)??C?.[0];return e&&m?Z(CE,{robot:b,name:S,controller:m,back:()=>h(void 0),restart:()=>_(e=>e+1)},b+g):Z(`main`,{class:`motion-page`+(e?` runner`:``),children:[Z(`aside`,{class:`motion-nav`,"aria-label":`Saved programs`,children:[Z(`div`,{class:`mode-row`,children:[Z(`h1`,{class:`t-headline`,children:e?`Run program`:`Motion Library`}),!e&&Z(`button`,{class:`btn small ghost`,onClick:()=>{if(b!==`luma_1`)return wS(b);p(void 0),c(!s)},children:s?`Cancel`:`+ New`})]}),r&&Z(`p`,{class:`error-line`,role:`alert`,children:r}),!t&&!r&&Z(`p`,{role:`status`,class:`t-meta`,children:`Reading saved versions…`}),!s&&Z(`label`,{class:`field`,children:[Z(`span`,{children:`Robot`}),Z(`select`,{class:`input`,"aria-label":`Library robot`,value:b,onChange:t=>ES(``,t.currentTarget.value,e),children:[...w].map(e=>Z(`option`,{value:e,children:sr.value?.find(t=>t.id===e)?.name??e},e))})]}),t&&s&&!e?Z(EE,{data:t,template:f,onSaved:e=>{mS.value=e,c(!1),v()}}):Z(x,{children:[Z(`div`,{class:`t-meta`,children:[C?.length||0,` `,C?.length===1?`version`:`versions`,` · `,e?`Choose one to run`:`Select to preview`]}),Z(`div`,{class:`run-list`,children:C?.map(e=>Z(`button`,{class:`run-row`,"aria-current":T?.id===e.id,onClick:()=>{mS.value=e.id,c(!1)},children:[Z(`span`,{class:`run-name`,children:e.name}),Z(`span`,{class:`run-meta`,children:e.version}),Z(`span`,{class:`t-meta`,children:e.engine===`standing`?`Recorded balance`:e.engine===`joints`?sr.value?.find(t=>t.id===e.robot)?.drive?`Drive sequence`:`Joint sequence`:e.engine===`forward`?`Forward motion`:e.source.startsWith(`snapshot/`)?`Saved policy`:e.source.replace(`run/`,``)}),Z(`span`,{class:`run-meta`,children:e.archived?`Archived`:e.available?e.history.length?e.history[0].passed?`Last check passed`:`Review`:e.engine===`standing`?`Baseline`:`Untested`:`Unavailable`})]},e.id))}),!e&&T?.available&&T.id.length===64&&Z(`button`,{class:`btn ghost small`,onClick:()=>{T.code?wS(T.robot,T):(p(T),c(!0))},children:`New version`}),!e&&t?.programs.some(e=>e.archived)&&Z(`label`,{class:`check`,children:[Z(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.currentTarget.checked)}),`Show archived versions`]}),e&&t&&Z(SE,{robot:b,program:T,pick:h},b+T?.id),Z(`p`,{class:`t-meta`,children:`Runs on this computer. Physical tests require independent engineering validation and a qualified adult operator.`}),Z(`div`,{class:`actions`,children:[Z(`button`,{class:`btn ghost small`,onClick:()=>{c(!1),ar.value=e?`motions`:`run`},children:e?`Motion Library`:`Run program`}),!e&&Z(`button`,{class:`btn ghost small`,onClick:()=>wS(b),children:[Z(Q,{name:`code`}),` Program`]}),!e&&Z(x,{children:[Z(`button`,{class:`btn ghost small`,disabled:l,onClick:()=>d.current?.click(),children:l?`Checking…`:`Import package`}),Z(`input`,{ref:d,type:`file`,accept:`application/json,.json`,"aria-label":`Motion package`,hidden:!0,onChange:async e=>{let t=e.currentTarget,n=t.files?.[0];if(n){t.value=``,i(``),u(!0);try{if(n.size>4194304)throw Error(`Choose a motion package up to 4 MiB.`);let e=JSON.parse(await n.text());if(![`island-motion/1`,`island-motion/2`].includes(e?.schema))throw Error(`Choose an exported motion package. Standing references are read-only.`);let{id:t}=await R.post(wE+`/import`,e);mS.value=t,c(!1),await v()}catch(e){i(e instanceof SyntaxError?`Unreadable motion package.`:e.message)}finally{u(!1)}}}})]})]})]})]}),T?Z(eD,{program:T,runner:e,refresh:v},T.id):t&&Z(`section`,{class:`motion-empty`,children:[Z(Q,{name:`code`,size:40}),Z(`h2`,{class:`t-title`,children:[`No saved programs for `,S]}),Z(`p`,{class:`t-body`,children:`Build a short sequence, try it in simulation and save a version to find it here.`}),Z(`button`,{class:`btn`,onClick:()=>wS(b),children:`Create a program`})]})]})}function EE({data:e,template:t,onSaved:n}){let r=t?`snapshot/`+t.id:``,i=y8(e.programs.filter(e=>e.robot===`luma_1`&&e.name===t?.name).map(e=>e.version)),[a,o]=P(r||(e.forward?`forward`:e.runs.length?`run/`+e.runs[0]:``)),s=a===`forward`||a===r&&t?.engine===`forward`,[c,l]=P(``),[u,d]=P(!1);return a?Z(`form`,{class:`composer`,onSubmit:async e=>{e.preventDefault(),d(!0),l(``);let t=new FormData(e.currentTarget);try{n((await R.post(wE,{name:t.get(`name`),version:t.get(`version`),source:a,duration_ms:Math.round(Number(t.get(`duration`))*1e3),command:[`Forward`,`Left`,`Turn`].map(e=>Number(t.get(e)))})).id)}catch(e){l(e.message)}finally{d(!1)}},children:[Z(`h2`,{class:`t-title`,children:`Timed policy`}),!t&&Z(`p`,{class:`t-meta`,children:[`Choose one policy and a duration. For a sequence,`,` `,Z(`button`,{class:`text-control`,type:`button`,onClick:()=>wS(`luma_1`),children:`open Program`}),`.`]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Program name`}),Z(`input`,{required:!0,class:`input`,name:`name`,defaultValue:t?.name,pattern:`[a-z][a-z0-9\\-]{0,39}`,placeholder:`short-walk`,maxLength:40})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Version`}),Z(`input`,{required:!0,class:`input`,name:`version`,defaultValue:i})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Policy snapshot`}),Z(`select`,{class:`input`,value:a,onChange:e=>o(e.currentTarget.value),children:[t&&Z(`option`,{value:r,children:[t.name,` · `,t.version]}),e.forward&&Z(`option`,{value:`forward`,children:`Forward · delayed drives`}),e.runs.map(e=>Z(`option`,{value:`run/`+e,children:e},e))]})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:[s?`Hold`:`Duration`,` in seconds`]}),Z(`input`,{required:!0,class:`input`,type:`number`,name:`duration`,min:`0.1`,step:`0.02`,max:`15`,defaultValue:(t?.duration_ms??2800)/1e3})]}),!s&&[`Forward`,`Left`,`Turn`].map((e,n)=>Z(`label`,{class:`field`,children:[Z(`span`,{children:[e,` · `,e===`Turn`?`rad/s`:`m/s`]}),Z(`input`,{class:`input`,type:`number`,name:e,min:`-2`,max:`2`,step:`0.01`,defaultValue:t?.command?.[n]??0,required:!0})]},e)),Z(`p`,{class:`t-meta`,children:`Each version saves a copy of the policy. Use a new version to change an existing program.`}),c&&Z(`p`,{class:`error-line`,role:`alert`,children:c}),Z(`button`,{class:`btn`,disabled:u,children:`Save version`})]}):Z(`p`,{class:`t-meta`,children:`Train a LUMA-1 policy or connect the LUMA source checkout to create programs.`})}function eD({program:e,runner:t,refresh:n}){let[r,i]=P(),[a,o]=P(),[s,c]=P(!1),[l,u]=P(``),d=I(null),f=_x.value;F(()=>{f||d.current?.pause()},[f]);let p=async t=>{c(!0),u(``),i(void 0),o(void 0);try{let r=await R.post(wE+`/`+e.id+`/simulate`,t?{case:t}:{});i(r),n(),d.current&&(d.current.currentTime=0,_x.value&&d.current.play().catch(()=>{}))}catch(e){u(e.message)}finally{c(!1)}},m=e.engine===`standing`,h=s||l?void 0:r??e.history[0];return Z(x,{children:[Z(`section`,{class:`motion-view`,children:[Z(`div`,{class:`mode-row`,children:[Z(`div`,{children:[Z(`h2`,{class:`t-headline`,children:e.name}),Z(`p`,{class:`scope-label`,children:[Z(Q,{name:m?`shield`:`cube`}),` `,m?`Recorded inputs`:`Simulation only`,` · `,e.version]})]}),Z(`button`,{class:`btn`,onClick:()=>p(),disabled:s||!e.available,children:[Z(Q,{name:s?`reset`:`play`}),s?`Computing…`:m?`Replay balance`:t?`Run simulation`:`Preview`]})]}),!e.available&&Z(`p`,{class:`error-line`,children:e.code?`Restore the model this version was saved for to simulate it.`:`This example needs the matching LUMA checkout. Check LUMA_ROOT or create a program from a Studio model.`}),l&&Z(`p`,{class:`error-line`,role:`alert`,children:l}),m&&e.available?Z(x,{children:[Z(`video`,{"aria-label":`Archived standing suspension study at six times speed`,class:`motion-video`,ref:d,controls:!0,playsInline:!0,preload:`metadata`,src:wE+`/standing.mp4`}),Z(`p`,{class:`t-meta`,children:`Archived MuJoCo suspension study · 6× speed. Replay checks the original pitch gains on recorded IMU readings separately.`}),r?.replay&&Z(nD,{phases:r.replay})]}):e.available?Z(gE,{robot:e.robot,result:r,landing:a}):Z(`button`,{class:`btn`,onClick:()=>wS(e.robot),children:`Create a program`})]}),Z(`aside`,{class:`motion-report`,"aria-label":`Program results`,children:[Z(`div`,{class:`mode-row`,children:[Z(`h3`,{class:`t-title`,children:r?`This run`:h?`Last run`:`Program details`}),Z(`span`,{class:`t-meta`,children:[`Version `,e.version]})]}),t&&!m&&e.available&&Z(`p`,{class:`t-meta`,children:`Run the saved version from the model’s starting pose. Use the timeline to examine a moment or replay at a slower speed.`}),e.id===`five`&&!h&&Z(`p`,{class:`t-body`,children:`Watch the feet alternate. After the fifth landing, check how far the robot moves while braking.`}),m&&!h&&Z(`p`,{class:`t-body`,children:`Replay the balance controller on recorded tilt readings. Compare the forward lean with the correction it calculates.`}),e.code&&Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:`Program code`}),Z(`pre`,{class:`code`,children:e.code})]}),e.note&&Z(`p`,{class:`t-meta`,children:e.note}),e.duration_ms&&Z(`p`,{class:`t-title`,children:[e.duration_ms/1e3,` s · `,e.engine===`forward`?`Forward request`:e.code?`Maximum duration`:`Policy preview`]}),e.command&&e.engine===`studio`&&Z(`p`,{class:`t-meta`,children:[`Forward, left, turn · `,e.command.join(` / `)]}),r?.trace&&Z(vE,{trace:r.trace,onSeek:e=>o({time:e})}),h?Z(rD,{result:h,onLanding:r?.frames?e=>o({time:e}):void 0}):Z(`p`,{class:`t-meta`,children:s?`Calculating the motion…`:t?`Start the selected version to see its results.`:`Preview this version to see the results here.`}),e.holdout&&Z(tD,{study:e.holdout,disabled:s||!e.available,play:p}),e.study?.length?Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:[`Study · `,e.study.filter(e=>e.passed).length,`/`,e.study.length,` passed`]}),e.study.map(t=>Z(`details`,{children:[Z(`summary`,{class:`t-meta`,children:[t.case,` · `,t.passed?`Passed`:t.issues.join(`, `)]}),Z(rD,{result:t}),Z(`button`,{class:`btn small ghost`,disabled:s||!e.available,onClick:()=>p(t.case),children:s?`Computing…`:`Rehearse case`})]},t.case))]}):null,Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:[`Run history · `,e.history.length]}),e.history.map((e,t)=>Z(`details`,{children:[Z(`summary`,{class:`t-meta`,children:[e.utc,` UTC · `,e.passed?`Passed`:`Review`]}),Z(rD,{result:e})]},t))]}),Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:[m?`Baseline`:e.policy_sha256?`Policy`:`Model`,` SHA-256`]}),e.policy_sha256&&Z(`code`,{children:e.policy_sha256}),e.model_sha256&&Z(x,{children:[Z(`p`,{class:`t-meta`,children:`Robot model`}),Z(`code`,{children:e.model_sha256})]}),e.onboard_sha256&&Z(x,{children:[Z(`p`,{class:`t-meta`,children:`Onboard bringup.py at registration`}),Z(`code`,{children:e.onboard_sha256})]})]}),e.available&&Z(`a`,{class:`btn small ghost`,href:wE+`/`+e.id+`/package`,download:!0,children:m?`Export reference`:`Export package`}),Z(iD,{program:e,refresh:n}),!t&&e.id!==`five`&&e.id!==`stand`&&Z(`button`,{class:`btn small ghost`,onClick:async()=>{try{await R.post(wE+`/`+e.id+`/notes`,{archived:!e.archived}),n()}catch(e){u(e.message)}},children:e.archived?`Restore version`:`Archive version`})]})]})}function tD({study:e,disabled:t,play:n}){let[r,i]=P(`failed`),[a,o]=P(``),{trials:s,passed:c,total:l}=e,u=[...new Set(s.flatMap(e=>e.issues))].sort(),d=[{key:`failed`,name:`All failures`,rows:s.filter(e=>e.issues.length)},{key:`regressed`,name:`Previously passed`,rows:s.filter(e=>!e.previous_issues.length&&e.issues.length)},{key:`improved`,name:`Newly passing`,rows:s.filter(e=>e.previous_issues.length&&!e.issues.length)},{key:`passed`,name:`All passes`,rows:s.filter(e=>!e.issues.length)},...u.map(e=>({key:e,name:e,rows:s.filter(t=>t.issues.includes(e))}))].filter(e=>e.rows.length),f=d.find(e=>e.key===r)??d[0],p=f.rows.find(e=>e.case===a)??f.rows[0];return Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:[`Randomized trials · `,c,`/`,l,` passed`]}),Z(`p`,{class:`t-meta`,children:[`Same mass, friction, contact and delays for each pair. The previous roll gain passed`,` `,s.filter(e=>!e.previous_issues.length).length,` of `,l,`. A trial can fail more than one check.`]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Filter trials`}),Z(`select`,{class:`input`,value:f.key,onChange:e=>{i(e.currentTarget.value),o(``)},children:d.map(e=>Z(`option`,{value:e.key,children:[e.name,` · `,e.rows.length]},e.key))})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Trial seed`}),Z(`select`,{class:`input`,value:p.case,onChange:e=>o(e.currentTarget.value),children:f.rows.map(e=>Z(`option`,{value:e.case,children:e.case.replace(`unseen_`,``)},e.case))})]}),Z(`p`,{class:`t-meta`,children:[`Previous · `,p.previous_issues.join(`, `)||`Passed`]}),Z(`p`,{class:p.issues.length?`error-line`:`t-meta`,children:[`Selected · `,p.issues.join(`, `)||`Passed`]}),Z(`button`,{class:`btn small ghost`,disabled:t,onClick:()=>n(p.case),children:`Rehearse trial`})]})}function nD({phases:e}){let[t,n]=P(0),{readings:r}=e[t],i=r[r.length-1][0],a=r.map(([e,t,n])=>({steps:e,pitch:t,magnitude:n,total:i})),o=e=>e.toFixed(2)+` s`,s=e=>e.toFixed(3)+`°`;return Z(`section`,{class:`block balance-trace`,children:[Z(`div`,{class:`mode-row`,children:[Z(`h3`,{class:`block-title`,children:[`Recorded IMU · `,a.length,` samples`]}),Z(`select`,{class:`input`,"aria-label":`Recording phase`,value:t,onChange:e=>n(Number(e.currentTarget.value)),children:e.map(({phase:e},t)=>Z(`option`,{value:t,children:e===`policy_stand_v2`?`Standing trace`:e===`real_walk_3steps`?`Walking trace`:e},e))})]}),Z(`div`,{class:`trace-curves`,children:[Z(rS,{history:a,phases:[],metric:{key:`pitch`,label:`Measured pitch`,format:s},stepLabel:o}),Z(rS,{history:a,phases:[],metric:{key:`magnitude`,label:`PID magnitude`,format:s},stepLabel:o})]}),Z(`p`,{class:`t-meta`,children:[`0–`,o(i),` · Hover or use the arrow keys to inspect the calculated response. Each trace starts with a fresh controller.`]})]})}function rD({result:e,onLanding:t}){return Z(`div`,{class:`block`,children:[Z(`h3`,{class:`block-title`+(e.passed?``:` error-line`),children:e.passed?`Checks passed`:`Review required`}),e.case&&Z(`p`,{class:`t-meta`,children:[`Scenario · `,e.case]}),e.conditions&&Z(`p`,{class:`t-meta`,children:[e.conditions.mass_kg.toFixed(2),` kg · friction `,e.conditions.friction.toFixed(3),` · contact `,e.conditions.contact_ms.toFixed(1),` `,`ms`,Z(`br`,{}),`IMU / encoder / command · `,e.conditions.delays_ms.join(` / `),` ms`]}),e.issues.length>0&&Z(`p`,{class:`error-line`,children:e.issues.join(` · `)}),e.supported&&Z(`p`,{class:`t-meta`,children:`A simulated gantry supported the base.`}),e.scope&&Z(`p`,{class:`t-meta`,children:e.scope}),Z(`div`,{class:`readout-grid`,children:[[`Travel`,e.distance_mm,`mm`],[`Heading change`,e.heading_deg,`°`],[`Duration`,e.elapsed_s,`s`],[`Landings`,e.steps?.length,``],[`Interrupted at`,e.interrupted_at_s,`s`],[`Quiet after release`,e.settled_after_s,`s`],[`Brake drift`,e.release_drift_mm,`mm`],[`Peak roll`,e.peak_roll_deg,`°`],[`Peak current`,e.peak_current_A,`A`],[`Final slip`,e.final_slip_mm,`mm`],[`Min. foot load`,e.min_final_load==null?void 0:Math.round(e.min_final_load*1e3)/10,`%`],[`Samples`,e.samples,``],[`PID peak`,e.peak_correction_deg,`°`]].map(([e,t,n])=>t!=null&&Z(`div`,{children:[Z(`div`,{class:`t-meta`,children:e}),Z(`div`,{class:`t-data`,children:[t,` `,n]})]},e))}),e.steps?.length?Z(`table`,{children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Foot`}),Z(`th`,{children:`Time`}),Z(`th`,{children:`Advance`}),Z(`th`,{children:`Lift`})]})}),Z(`tbody`,{children:e.steps.map((e,n)=>Z(`tr`,{children:[Z(`td`,{children:e.foot}),Z(`td`,{children:t?Z(`button`,{class:`jump-landing`,"aria-label":`Show landing `+(n+1),onClick:()=>t(e.time_s),children:[e.time_s,`s`]}):e.time_s+`s`}),Z(`td`,{children:[e.advance_mm,` mm`]}),Z(`td`,{children:[e.clearance_mm,` mm`]})]},n))})]}):null]})}function iD({program:e,refresh:t}){let[n,r]=P(``),[i,a]=P(!1);return Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:[`Supervised test records · `,e.reviews.length]}),Z(`p`,{class:`t-meta`,children:`Record past observations from the qualified operator. Notes stay on this computer and never authorize motion.`}),e.reviews.map((e,t)=>Z(`div`,{class:`block`,children:[Z(`span`,{class:`t-title`,children:[e.operator,` · `,e.outcome]}),Z(`p`,{class:`t-meta`,children:[e.utc,` UTC`]}),Z(`p`,{class:`t-body`,children:e.note})]},t)),Z(`form`,{class:`composer`,onSubmit:async n=>{n.preventDefault();let i=n.currentTarget;a(!0),r(``);try{await R.post(wE+`/`+e.id+`/notes`,Object.fromEntries(new FormData(i))),i.reset(),t()}catch(e){r(e.message)}finally{a(!1)}},children:[Z(`label`,{class:`field`,children:[Z(`span`,{children:`Operator reference`}),Z(`input`,{name:`operator`,class:`input`,maxLength:80,required:!0})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Observation`}),Z(`select`,{class:`input`,name:`outcome`,children:[Z(`option`,{value:`inconclusive`,children:`Inconclusive`}),Z(`option`,{value:`observed`,children:`Observed`}),Z(`option`,{value:`interrupted`,children:`Interrupted`})]})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Test date and evidence`}),Z(`textarea`,{class:`input`,name:`note`,maxLength:1200,required:!0})]}),n&&Z(`p`,{class:`error-line`,role:`alert`,children:n}),Z(`button`,{class:`btn small ghost`,disabled:i,children:`Add record`})]})]})}var aD=3e3,oD=`/api/motions/device`,sD=e=>e>=1024**3?(e/1024**3).toFixed(1)+` GiB`:e>=1024**2?Math.round(e/1024**2)+` MiB`:Math.ceil(e/1024)+` KiB`;function cD({name:e,value:t,detail:n}){return Z(`div`,{class:`device-meter`,children:[Z(`div`,{class:`mode-row`,children:[Z(`span`,{class:`t-title`,children:e}),Z(`span`,{class:`t-data`,children:t==null?`Unavailable`:t.toFixed(1)+`%`})]}),t!=null&&Z(`div`,{children:Z(`i`,{style:{width:Math.min(100,Math.max(0,t))+`%`}})}),n&&Z(`p`,{class:`t-meta`,children:n})]})}function lD(){let[e,t]=P(),[n,r]=P(``),[i,a]=P(),[o,s]=P(!1),[c,l]=P(!1),[u,d]=P(``),[f,p]=P(``),[m,h]=P(``),[g,_]=P(mS.value),v=I(0),[y,b]=P(0);F(()=>{R.get(`/api/motions`).then(a).catch(e=>p(e.message))},[]),F(()=>{if(!o)return;let e=++v.current,n=0,r=()=>{document.hidden&&(v.current++,clearTimeout(n),s(!1),t(void 0),d(`Disconnected while this window was hidden. Find the Jetson again to refresh its readings.`))};document.addEventListener(`visibilitychange`,r);let i=async()=>{try{if(document.hidden){r();return}let a=performance.now(),o=await R.post(oD,{op:`status`});if(v.current!==e)return;let s=(o.sample?.age_ms??0)+Math.max(o.request_ms,performance.now()-a);(!Number.isFinite(s)||s<0||s>=aD)&&(o.sample=null),o.sample&&(S.current=performance.now()+aD-s),t(o),h(new Date().toLocaleTimeString()),n=window.setTimeout(i,o.interval*1e3)}catch(n){v.current===e&&(t(void 0),p(n.message),s(!1))}};return c||i(),()=>{v.current++,document.removeEventListener(`visibilitychange`,r),clearTimeout(n)}},[o,y,c]);let S=I(0);F(()=>{if(!e?.sample)return;let n=window.setTimeout(()=>{t(t=>t===e?{...e,sample:null}:t)},Math.max(0,S.current-performance.now()));return()=>clearTimeout(n)},[e]);let C=async e=>{l(!0),p(``),d(``);try{let t=await R.post(oD,e);d(t.message)}catch(e){p(e.message)}finally{l(!1),b(e=>e+1)}},w=i?.programs.filter(e=>e.robot===`luma_1`&&e.engine!==`joints`&&e.engine!==`standing`&&e.available&&!e.archived)??[],T=w.find(e=>e.id===g)??w[0],E=i?.programs.find(e=>e.id===`stand`),D=i?.programs.filter(e=>e.robot===`luma_1`&&!e.archived)??[],O=e?.inventory.filter(e=>[e.path,e.policy?.name,e.policy?.skill,e.sha256].join(` `).toLowerCase().includes(n.trim().toLowerCase()))??[],k=T?.id===`five`?`forward-five`:T?.name,A=e?.programs.find(e=>e.name===k&&e.version===T?.version),j=Z(`button`,{class:`btn`,disabled:c,onClick:()=>{v.current++,t(void 0),p(``),d(``),r(``),s(!o)},children:o?`Disconnect`:`Find Jetson`});return Z(`main`,{class:`device-page`,children:Z(`div`,{class:`device-inner`,children:[Z(`header`,{class:`device-header`,children:[Z(`div`,{children:[Z(`h1`,{class:`t-headline`,children:`Device Manager`}),Z(`p`,{class:`t-meta`,children:e?e.label+` · `+e.host:`LUMA-1 · Paired Wi-Fi device`})]}),Z(`div`,{class:`actions`,children:[Z(`span`,{class:`status `+(e?`ok`:o?`busy`:`off`),role:`status`,children:e?`Jetson online · `+m:o?`Looking for luma-wifi…`:`Offline`}),o&&e&&Z(`button`,{disabled:c,class:`btn ghost small`,onClick:()=>b(e=>e+1),children:`Refresh`}),e&&j]})]}),f&&Z(`p`,{class:`error-line`,role:`alert`,children:f}),u&&Z(`p`,{class:`t-title`,role:`status`,children:u}),e?Z(x,{children:[Z(`nav`,{class:`device-jump`,"aria-label":`Device sections`,children:[`System`,`Programs`,`Diagnostics`,`Records`].map(e=>Z(`button`,{class:`btn ghost small`,onClick:()=>function(e){let t=document.getElementById(`device-`+e);t?.focus({preventScroll:!0}),t?.scrollIntoView({block:`start`})}(e),children:e},e))}),Z(`div`,{class:`device-columns`,children:[Z(`section`,{class:`block`,tabIndex:-1,id:`device-System`,children:[Z(`h2`,{class:`t-headline`,children:[Z(Q,{name:`cpu`}),`System`]}),Z(`p`,{class:`t-meta`,children:[e.host,` · luma-wifi · `,e.request_ms,` ms per request`]}),Z(cD,{name:`CPU`,value:e.cpu}),Z(cD,{name:`GPU`,value:e.gpu}),[`memory`,`storage`].map(t=>Z(cD,{name:t===`memory`?`Memory`:`Storage`,value:100*e[t][0]/e[t][1],detail:sD(e[t][0])+` of `+sD(e[t][1])},t)),Z(cD,{name:`Battery`,value:e.battery,detail:e.battery==null?`No battery capacity reported by the Jetson.`:void 0}),Z(`div`,{class:`block`,children:[Z(`h3`,{class:`block-title`,children:`Temperature`}),!Object.keys(e.temperatures).length&&Z(`p`,{class:`t-meta`,children:`No temperature readings available.`}),Object.entries(e.temperatures).map(([e,t])=>Z(`div`,{class:`mode-row t-meta`,children:[Z(`span`,{children:e}),Z(`strong`,{children:[t.toFixed(1),` °C`]})]},e))]}),Z(`div`,{class:`block`,children:[Z(`h3`,{class:`block-title`,children:[`LUMA Runtime `,e.runtime]}),Z(`p`,{class:`t-meta`,children:[`On-demand management · `,Math.floor(e.uptime_s/60),` min system uptime`,Z(`br`,{}),e.l4t,Z(`br`,{}),`Linux `,e.kernel,` · Python `,e.python]})]}),Z(`form`,{class:`block`,onSubmit:e=>{e.preventDefault();let t=new FormData(e.currentTarget);C({op:`configure`,label:t.get(`label`),interval:Number(t.get(`interval`))})},children:[Z(`h3`,{class:`block-title`,children:`Device settings`}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Display name`}),Z(`input`,{class:`input`,name:`label`,maxLength:32,required:!0,defaultValue:e.label})]}),Z(`label`,{class:`field`,children:[Z(`span`,{children:`Refresh`}),Z(`select`,{class:`input`,name:`interval`,children:[3,5,10,30].map(t=>Z(`option`,{value:t,selected:t===e.interval,children:[t,` seconds`]},t))})]}),Z(`button`,{class:`btn small ghost`,disabled:c,children:`Save settings`})]},e.label+`/`+e.interval)]}),Z(`section`,{class:`block`,tabIndex:-1,id:`device-Programs`,children:[Z(`h2`,{class:`t-headline`,children:[Z(Q,{name:`stack`}),`Programs`]}),Z(`h3`,{class:`block-title`,children:[`Onboard files · `,e.inventory.length]}),Z(`p`,{class:`t-meta`,children:`Existing controllers, models and policies are read-only. SHA-256 identifies the exact revision.`}),e.inventory.length>4&&Z(`input`,{type:`search`,class:`input`,value:n,"aria-label":`Search onboard files`,placeholder:`Search files or versions`,onInput:e=>r(e.currentTarget.value)}),!O.length&&Z(`p`,{class:`t-meta`,children:e.inventory.length?`No files match your search.`:`No recognized controller or policy files.`}),O.map(e=>Z(`details`,{children:[Z(`summary`,{class:`t-title`,children:[e.policy?.name||e.path,` `,Z(`span`,{class:`t-meta`,children:[`· `,e.sha256.slice(0,8)]})]}),e.policy&&Z(`p`,{class:`t-meta`,children:[e.path,` · policy format `,e.policy.schema,e.policy.skill&&` · `+e.policy.skill,e.policy.created&&` · `+e.policy.created]}),Z(`code`,{children:e.sha256}),D.filter(t=>t.policy_sha256===e.sha256&&t.engine!==`standing`).map(e=>Z(`button`,{class:`text-control`,onClick:()=>ES(e.id,e.robot),children:[`Matches `,e.name,` `,e.version]},e.id)),Z(`p`,{class:`t-meta`,children:[sD(e.bytes),e.path===`standing/bringup.py`&&i&&` · `+(e.sha256===E?.onboard_sha256?`Matches registered Jetson source`:`Changed since registration`)]})]},e.path)),Z(`div`,{class:`block`,children:[Z(`h3`,{class:`block-title`,children:[`Review storage · `,e.programs.length]}),e.programs.length>0&&Z(`p`,{class:`t-meta`,children:[sD(e.programs.reduce((e,t)=>e+t.bytes,0)),` of program data`]}),Z(`p`,{class:`t-meta`,children:`Copies stay on the Jetson for offline actor checks. No package starts automatically or replaces the controller.`}),T&&Z(x,{children:[Z(`select`,{"aria-label":`Program to copy`,class:`input`,value:T.id,onChange:e=>_(e.currentTarget.value),children:w.map(e=>Z(`option`,{value:e.id,children:[e.name,` · `,e.version]},e.id))}),A&&Z(`p`,{class:`t-meta`,children:`That name and version are already stored. Check the existing copy below.`}),Z(`button`,{class:`btn small ghost`,disabled:c||!!A,onClick:()=>C({op:`store`,id:T.id}),children:`Copy for review`})]}),e.programs.map(e=>Z(`div`,{class:`block`,children:[Z(`h4`,{class:`t-title`,children:[e.name,` · `,e.version]}),Z(`p`,{class:`t-meta`,children:[sD(e.bytes),` · policy `,e.policy_sha256.slice(0,12)]}),Z(`div`,{class:`actions`,children:[Z(`button`,{class:`btn small ghost`,disabled:c,onClick:()=>C({op:`check`,id:e.id}),children:`Check actor`}),Z(`button`,{class:`btn small ghost`,disabled:c,onClick:()=>{confirm(`Remove the review copy of `+e.name+` `+e.version+` from the Jetson?`)&&C({op:`remove`,id:e.id})},children:`Remove`})]})]},e.id))]})]}),Z(`section`,{class:`block`,tabIndex:-1,id:`device-Diagnostics`,children:[Z(`h2`,{class:`t-headline`,children:[Z(Q,{name:`tool`}),`Diagnostics`]}),Z(`h3`,{class:`block-title`,children:`Controller snapshot`}),e.sample?Z(x,{children:[Z(`p`,{class:`t-meta`,children:[e.sample.phase,` · sampled at `,m,` · `,e.sample.age_ms,` ms old at source`]}),Z(`div`,{class:`readout-grid`,children:[[`Roll`,e.sample.roll,`°`],[`Pitch`,e.sample.pitch,`°`],[`Rotation`,e.sample.rotation,`rad/s`],[`Max |Iq|`,e.sample.current,`A`]].map(([e,t,n])=>Z(`div`,{children:[Z(`p`,{class:`t-meta`,children:e}),Z(`strong`,{children:[t,` `,n]})]},e))}),e.sample.voltage&&Z(`p`,{class:`t-meta`,children:[`Session bus range · `,e.sample.voltage.join(`–`),` V`]})]}):Z(`p`,{class:`t-meta`,children:`No fresh controller snapshot. Studio never opens the motor or IMU interfaces here.`}),Z(`p`,{class:`t-meta`,children:[e.controllers.length?`Observed processes · `+e.controllers.join(`, `):`No known controller process observed.`,` `,`Motor state is unknown.`]}),Z(`p`,{class:`t-meta`,children:`Studio’s E-stop only controls its direct motor link. It cannot stop a separate Jetson process.`}),e.markers.length>0&&Z(`p`,{class:`error-line`,children:[`Pending stop or command files · `,e.markers.join(`, `)]}),Z(`details`,{class:`block`,children:[Z(`summary`,{class:`block-title`,children:`Wireless system log`}),e.journal.length?e.journal.map((e,t)=>Z(`p`,{class:`t-meta`,children:e},t)):Z(`p`,{class:`t-meta`,children:`No accessible luma-link-watch entries.`})]}),Z(`h3`,{class:`block-title`,children:`Runtime log`}),!e.events.length&&Z(`p`,{class:`t-meta`,children:`No stored events.`}),e.events.map(([e,t],n)=>Z(`p`,{class:`t-meta`,children:[e,` UTC`,Z(`br`,{}),t]},n)),Z(`div`,{class:`block`,id:`device-Records`,tabIndex:-1,children:[Z(`h3`,{class:`block-title`,children:`Policy validation`}),D.map(e=>Z(`button`,{class:`run-row`,onClick:()=>{mS.value=e.id,ar.value=`motions`},children:[Z(`span`,{class:`run-name`,children:[e.name,` · `,e.version]}),Z(`span`,{class:`run-meta`,children:e.history.length?e.history[0].passed?`Last run passed`:`Review last run`:`No local run`}),e.holdout&&Z(`span`,{class:`t-meta`,children:[e.holdout.passed,`/`,e.holdout.total,` randomized trials passed`]})]},e.id)),Z(`p`,{class:`t-meta`,children:`Laptop simulations and recorded inputs only. Physical deployment requires independent engineering validation and qualified adult supervision.`})]}),Z(`div`,{class:`block`,children:[Z(`h3`,{class:`block-title`,children:`Supervised test records`}),i?.programs.filter(e=>e.robot===`luma_1`).flatMap(e=>e.reviews.map((t,n)=>Z(`details`,{children:[Z(`summary`,{class:`t-title`,children:[e.name,` · `,e.version,` · `,t.outcome]}),Z(`p`,{class:`t-meta`,children:[t.utc,` UTC · `,t.operator]}),Z(`p`,{class:`t-body`,children:t.note})]},e.id+n))),Z(`p`,{class:`t-meta`,children:`Select a version in the Motion Library to add operator observations.`}),Z(`h3`,{class:`block-title`,children:`Onboard testing records`}),Z(`p`,{class:`t-meta`,children:`Historical observations from results.jsonl. Operator identity and supervision are unverified.`}),[...e.records].reverse().map((e,t)=>Z(`details`,{children:[Z(`summary`,{class:`t-title`,children:[e.stage??`Observation`,` · `,e.elapsed_s??`—`,` s`]}),Z(`p`,{class:`t-meta`,children:[e.utc,Z(`br`,{}),`IMU errors `,e.imu_errors??`—`,` · tilt change `,e.max_tilt_change_deg??`—`,`°`]})]},t))]})]})]})]}):Z(`div`,{class:`device-offline`,children:[Z(`section`,{class:`pairing`,children:[Z(`span`,{class:`device-icon`,children:Z(Q,{name:`server`,size:36})}),Z(`h2`,{class:`t-headline`,children:`LUMA-1`}),Z(`p`,{class:`t-title`,children:`Jetson Orin Nano Super`}),Z(`p`,{class:`t-body`,children:`Find the paired Jetson to check its battery and system readings, browse onboard programs and review diagnostics.`}),Z(`div`,{class:`pairing-row`,children:[Z(`span`,{class:`t-meta`,children:[`Wi-Fi · `,Z(`code`,{children:`luma-wifi`})]}),j]}),Z(`p`,{class:`t-meta`,children:`This opens a management connection over SSH. It never starts a controller. The Jetson can be online with motor power off.`}),Z(`details`,{children:[Z(`summary`,{class:`block-title`,children:`Trouble connecting?`}),Z(`p`,{class:`t-meta`,children:`Check the paired Wi-Fi connection. Studio uses the verified SSH profile on this computer. If the host identity changes, ask the equipment lead to check the device.`})]})]}),Z(`section`,{class:`offline-library`,children:[Z(`h2`,{class:`t-title`,children:`On this computer`}),Z(`p`,{class:`t-meta`,children:`Open local results while the Jetson is offline. The Motion Library also holds programs for your other robots.`}),D.slice(0,4).map(e=>Z(`button`,{class:`run-row`,onClick:()=>ES(e.id,e.robot),children:[Z(`span`,{class:`run-name`,children:e.name}),Z(`span`,{class:`run-meta`,children:e.version}),Z(`span`,{class:`t-meta`,children:e.engine===`standing`?`Recorded balance`:e.history.length?e.history[0].passed?`Last check passed`:`Review last run`:e.holdout?`Walking study`:`No local run`}),Z(Q,{name:`chevron`})]},e.id)),Z(`button`,{class:`btn small ghost`,onClick:()=>ES(``,`luma_1`),children:`Motion Library`})]})]})]})})}var uD=`modulepreload`,dD=function(e){return`/`+e},fD={},pD={},mD=function(e){return e.pathname.endsWith(`.css`)},hD=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},gD=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=dD(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=mD(i);return hD(fD,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?pD[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:uD,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete pD[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(pD[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},_D=function(e){var t,n,r,i=null;function a(a){if(t||(t=e()).then(function(e){e&&(i=e.default||e),r=!0},function(e){n=e,r=!0}),n)throw n;if(!r)throw t;return i?y(i,a):null}return a.displayName=`Lazy`,a}(()=>gD(()=>import(`./Program-g5J93Ihn.js`),__vite__mapDeps([0,1])));tC(),function(t,n){var r,i,a,o;e.__&&e.__(t,n),n.nodeType==9&&(n=n.documentElement),i=(r=t&&32&t.__u)?null:n.__k,n.__k=b(x,{children:[t]}),a=[],o=[],ne(n,n.__k,i||f,f,n.namespaceURI,i?null:n.firstChild?g.call(n.childNodes):null,a,i?i.__e:n.firstChild,r,o),ae(a,n.__k,o),n.__k.props.children=null}(Z(function(){let[e,t]=P(null),[n,r]=P(null),[i,a]=P(!0),[o,s]=P(null);F(()=>{ii(),(async()=>{try{er.value=await R.get(`/api/status`),or.value=er.value.robot;let e=await i8(er.value.robot,e=>rr.value=e);nr.value=e.meta,lr.value={...e.meta.design_values},t(e)}catch(e){r(e instanceof ct?e.message:String(e))}})()},[]);let c=I(!0);F(()=>(window.addEventListener(`hashchange`,tC),()=>window.removeEventListener(`hashchange`,tC)),[]);let l=nC();Ee(()=>{location.hash!==l&&(c.current?history.replaceState(null,``,l):history.pushState(null,``,l)),c.current=!1},[l]),F(()=>{a(!0),document.querySelector(`.side`)?.scrollTo(0,0)},[ar.value]);let u=or.value;if(F(()=>{if(!u||!e||e.meta.robot.id===u)return;let n=!0;return s(u),i8(u).then(e=>{n&&(gr.value=null,mr.value=null,vr.value=`live`,nr.value=e.meta,lr.value={...e.meta.design_values},er.value&&={...er.value,robot:u},t(e),s(null))}).catch(e=>{n&&(s(null),B(`The robot could not be loaded: ${e.message}`,`error`))}),()=>{n=!1}},[u,e]),F(()=>{let e=new Set,t=()=>{ci({type:`sim.command`,command:[(e.has(`w`)?e.has(`shift`)?li.run:li.forward:0)+(e.has(`s`)?li.back:0),(e.has(`a`)?li.side:0)-(e.has(`d`)?li.side:0),(e.has(`q`)?li.turn:0)-(e.has(`e`)?li.turn:0)]})},n=e=>{let t=e.target;return!!t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`||t.isContentEditable)},r=r=>{if(r.key===`Escape`){let e=ur.value;e&&(e.state===`armed`||e.state===`connected`)&&ci({type:`hw.estop`}),window.dispatchEvent(new Event(mi));return}let i=r.key.toLowerCase();if((r.ctrlKey||r.metaKey)&&i===`k`&&!r.target?.isContentEditable){r.preventDefault(),SS.value=`search`;return}if((r.ctrlKey||r.metaKey)&&i===`,`){r.preventDefault(),SS.value=`settings`;return}if(!px.value.shortcuts||n(r)||SS.value||r.defaultPrevented||r.ctrlKey||r.metaKey||r.altKey)return;let a=dS.find(e=>uS[e].key===i);if(a)eC(a);else if(!(CS(ar.value)||ar.value===`hangar`||i===` `&&r.target?.closest(`button,summary,a,video`))){if(vr.value===`swarm`)(i===` `||i===`r`)&&(r.preventDefault(),r.repeat||(i===` `?yr.value=!yr.value:br.value++));else if(i===`shift`)e.has(`shift`)||(e.add(`shift`),e.has(`w`)&&t());else if(i===` `)r.preventDefault(),ci({type:`sim.play`,playing:!Sr.value.playing});else if(i===`r`)ci({type:`sim.reset`});else if(`wasdqe`.includes(i)&&i.length===1){if(e.has(i)||r.repeat)return;let n=ui();if(n){B(n);return}e.add(i),t()}else i===`j`&&!r.repeat&&fi()}},i=n=>{let r=n.key.toLowerCase();e.delete(r)&&(r!==`shift`||e.has(`w`))&&t()},a=()=>{let n=[...e].some(e=>e!==`shift`);e.clear(),n&&t()},o=ar.subscribe(e=>{e!==`train`&&(vr.value=`live`),(CS(e)||e===`hangar`)&&a()}),s=vr.subscribe(e=>{e===`swarm`&&a()}),c=SS.subscribe(e=>{e&&a()});return window.addEventListener(`keydown`,r),window.addEventListener(`keyup`,i),window.addEventListener(`blur`,a),window.addEventListener(mi,a),()=>{o(),c(),s(),window.removeEventListener(`keydown`,r),window.removeEventListener(`keyup`,i),window.removeEventListener(`blur`,a),window.removeEventListener(mi,a)}},[]),n)return Z(`div`,{class:`boot`,children:[Z(`div`,{class:`wordmark`,children:`ISLAND MACHINES`}),Z(`p`,{class:`t-title`,children:`Island Studio could not start`}),Z(`p`,{class:`t-meta`,children:n}),Z(`button`,{class:`btn`,type:`button`,onClick:()=>location.reload(),children:`Try again`})]});if(!e)return Z(`div`,{class:`boot`,"aria-busy":`true`,children:[Z(`div`,{class:`wordmark`,children:`ISLAND MACHINES`}),Z(`p`,{class:`boot-app`,children:`ISLAND STUDIO`}),Z(`div`,{class:`boot-bar`,children:Z(g9,{label:`Loading robot`,count:12,done:rr.value===`Preparing meshes`?8:3,current:!0})}),Z(`p`,{class:`t-meta`,role:`status`,children:rr.value})]});let d=ar.value,f=e.meta.robot,p=!f.feet.length&&(d===`train`||d===`design`||d===`deploy`)||f.simulation_only&&d===`connect`,m=d===`hangar`;return CS(d)?Z(`div`,{class:`app`,children:[Z(dC,{}),d===`device`?Z(lD,{}):d===`program`?Z(TC,{fallback:Z(`main`,{class:`studio-wait`,children:Z(`p`,{role:`status`,children:`Opening the program editor…`})}),children:Z(_D,{})}):Z(TE,{runner:d===`run`}),Z(m9,{})]}):Z(`div`,{class:`app`,children:[Z(dC,{}),Z(`main`,{class:`workspace${i?` with-panel`:``}${m?` in-hangar`:``}`,children:[m?Z(oE,{panel:i}):Z(ow,{assets:e}),i?Z(`aside`,{class:`side hud-panel`,"aria-label":`${d} panel`,children:[Z(`button`,{class:`side-fold btn ghost icon`,type:`button`,onClick:()=>a(!1),"aria-label":`Fold the panel away`,title:`Fold the panel away`,children:Z(Q,{name:`fold`})}),m?Z(uE,{}):null,p?Z(`div`,{class:`section`,children:[Z(`header`,{class:`section-head`,children:Z(`h1`,{class:`t-headline`,children:uS[d].label})}),Z(`h2`,{class:`t-title`,children:f.name}),Z(`p`,{class:`t-body`,children:d===`connect`?`This model is set up for simulation only. Use Robot to inspect the joints or try a program on this computer.`:`This tool evaluates balance and locomotion on mobile robots. Use Program to move this robot, read its sensors and inspect a simulated run.`}),Z(`button`,{class:`btn`,onClick:()=>wS(f.id),children:`Create a program`}),Z(`button`,{class:`btn ghost`,onClick:()=>eC(`robot`),children:`Inspect joints`}),Z(`button`,{class:`text-control`,onClick:()=>eC(`hangar`),children:`Choose another robot`})]}):Z(x,{children:[d===`train`?Z(aT,{}):null,d===`design`?Z(dT,{}):null,d===`connect`?Z(lw,{}):null,d===`deploy`?Z(uT,{}):null,d===`robot`?Z(hE,{}):null]})]}):Z(`button`,{class:`side-unfold btn ghost`,type:`button`,onClick:()=>a(!0),children:[Z(Q,{name:`chevron`}),uS[d].label]}),m?Z(cE,{}):Z(`div`,{class:`right-col`,children:[vr.value===`live`&&Z(w9,{assets:e}),d===`train`&&!p?Z(sS,{}):null]}),o?Z(`div`,{class:`switching`,role:`status`,children:[Z(g9,{label:`Loading robot`,count:12,done:4,current:!0}),Z(`span`,{children:[`Loading `,sr.value?.find(e=>e.id===o)?.name??o]})]}):null,m?Z(m9,{}):null]},e.meta.robot.id)]})},{}),document.getElementById(`app`));export{et as A,sr as C,Ee as D,F as E,I as O,or as S,R as T,g8 as _,_S as a,f8 as b,wS as c,bS as d,Q as f,_8 as g,y8 as h,vS as i,x as j,P as k,hS as l,l8 as m,gE as n,ES as o,Z as p,rE as r,SS as s,vE as t,yS as u,p8 as v,B as w,u8 as x,m8 as y};