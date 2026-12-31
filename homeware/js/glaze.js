var E,vt,jt,G,Be,Me,pt,Se,ht,$e,Oe,zt,ve=Symbol.for("pv"),Ue={},Ae=[],qt=/^m(i|n|o|s|text|space)$/,dt=Array.isArray,mt=Ae.slice,te=Object.assign;function ee(t){t&&t.parentNode&&t.remove()}function ke(t,e,n,o,r){var i={type:t,props:e,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ve,__v:r||++vt,__i:-1,__u:0};return!r&&E.vnode&&E.vnode(i),i}function _e(t){return t.children}function Re(t,e){this.props=t,this.context=e,this.__g=0}function ne(t,e){if(e!=null){for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&ne(t.__,t.__i+1)}function lt(t){(8&t.__g||(t.__g|=8,G.push(t),Me++))&&Be==E.debounceRendering||((Be=E.debounceRendering)||queueMicrotask)(yt)}function yt(){try{for(var t,e,n,o,r,i,s,c=1;G.length;)if(E.__k&&E.__k(),G.length>c&&G.sort(pt),t=G.shift(),c=G.length,t&&8&t.__g&&(r=t.__P)&&(o=(e=t.__v).__e,i=[],s=[],(n=te({constructor:ve},e)).__v=e.__v+1,E.vnode&&E.vnode(n),je(r,n,e,t.__n,r.namespaceURI,32&e.__u?[o]:null,i,o||ne(e),32&e.__u,s),n.__v=e.__v,n.__.__k[n.__i]=n,Tt(i,n,s),e.__=e.__e=null,n.__e!=o))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(v){return v&&(n.__e=v.__e)})}finally{(Me=G.length)&&(Be||queueMicrotask)(yt)}}function xt(t,e,n,o,r,i,s,c,v,x,a){var w,g,_,m,U,T,S,y=o.__k||Ae;for(dt(e)||(e=[e]),v=Gt(n,e,y,v,T=e.length),w=0;w<T;w++)(_=n.__k[w])!=null&&(g=~_.__i&&y[_.__i]||Ue,_.__i=w,S=je(t,_,g,r,i,s,c,v,x,a),m=_.__e,(g.ref!=_.ref||8&g.__u)&&(g.ref&&ze(g.ref,null,_,g),_.ref&&a.push(_.ref,_.__c||m,_)),U=U||m,!(4&_.__u)||_.__v&&v&&v==g.__e&&typeof _.type=="function"?typeof _.type=="function"&&S!==void 0?v=S:m&&(v=m.nextSibling):v=gt(_,v,t,!g.__v),g.__&&(g.__=g.__e=null),_.__u&=-21);return n.__e=U,v}function Gt(t,e,n,o,r){var i,s,c,v,x,a,w,g,_,m=n.length,U=m,T=0,S=0,y=t.__k=Array(r);for(i=0;i<r;i++)(s=e[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=y[i]=ke(null,s):dt(s)?s=y[i]=ke(_e,{children:s}):s.constructor===ve&&s.__b?s=y[i]=ke(s.type,s.props,s.key,s.ref,s.__v):y[i]=s,v=i+T,s.__=t,s.__b=t.__b+1,c=null,~(x=s.__i=Yt(s,n,v,U))&&(U--,(c=n[x])&&(c.__u|=2)),c&&c.__v?(s.__u|=16,x==v-1?T--:x==v+1?T++:x!=v&&(x>v?T--:T++,S=1)):(~x||(r>m?T--:r<m&&T++),typeof s.type!="function"&&(s.__u|=4))):y[i]=null;if(S){for(a=[],w=[],i=0;i<r;i++)if((s=y[i])&&16&s.__u){for(T=0,g=a.length;T<g;)a[_=T+g>>1]<s.__i?T=_+1:g=_;a[T]=s.__i,w[i]=T+1}for(T=a.length;i--;)w[i]&&(w[i]==T?T--:y[i].__u|=4)}if(U)for(i=0;i<m;i++)!(c=n[i])||2&c.__u||(c.__e==o&&(o=ne(c)),qe(c,c));return o}function gt(t,e,n,o){var r,i,s,c,v;if(typeof t.type=="function"){if(t.props.__P)return e;if(r=t.__k)for(i=0;i<r.length;i++)(s=r[i])&&(s.__=t,e=gt(s,e,n,!1));return e}for(e&&!e.parentNode&&(e=ne(t))&&!e.parentNode&&(e=null),c=t.__e,v=e;v&&v.nodeType==8;)v=v.nextSibling;for(c!=v&&(!o&&n.moveBefore&&c.parentNode?n.moveBefore(c,e):n.insertBefore(c,e||null)),e=c;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Yt(t,e,n,o){var r,i=t.key,s=t.type,c=e[n],v=c&&!(2&c.__u);if(c===null&&i==null||v&&i==c.key&&s==c.type)return n;if(o>(v?1:0)){for(r=n-1;r>=0;r--)if((c=e[r])&&!(2&c.__u)&&i==c.key&&s==c.type)return r;for(r=n+1;r<e.length;r++)if((c=e[r])&&!(2&c.__u)&&i==c.key&&s==c.type)return r}return-1}function ft(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function we(t,e,n,o,r){var i,s;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof o=="string"&&(t.style.cssText=o=""),o)for(e in o)n&&e in n||ft(t.style,e);if(n)for(e in n)o&&n[e]===o[e]||ft(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),(t.__e||(t.__e={}))[e]=n,n&&typeof o=="function"||(s=Oe[e]||(Oe[e]=Kt(e)),(t.__a||(t.__a={}))[e]=$e,i=e!=(e=e.replace(ht,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,s,i):t.removeEventListener(e,s,i));else{if(r=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function Kt(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[Se]==null)e[Se]=$e++;else if(e[Se]<this.__a[t])return;return n(E.event?E.event(e):e)}}}function je(t,e,n,o,r,i,s,c,v,x){var a,w,g,_,m,U,T,S,y,A,R,Y,ce,me,W,ae,H,L,C=e.type;if(e.constructor!==ve)return null;128&n.__u&&(v=32&n.__u,a=n.__c.__z)&&(e.__u|=v,w=i=[],a.nodeType==8?c=Pe(a,i):i.push(a),c=i[0]||c),(a=E.__b)&&a(e);e:if(typeof C=="function"){g=s.length;try{if(S=e.props,y=(a=C.prototype)&&a.render,A=(a=C.contextType)&&o[a.__c],R=a?A?A.props.value:a.__:o,(_=n.__c)?(e.__c=_,2&_.__g&&(_.__g|=1)):(y?e.__c=_=new C(S,R):(e.__c=_=new Re(S,R),_.constructor=C,_.render=Zt),A&&A.sub(_),_.state||(_.state={}),_.__n=o,_.__g|=8,_.__h=[],_.__k=[]),y&&(_.__s||(_.__s=_.state),C.getDerivedStateFromProps&&(_.__s==_.state&&(_.__s=te({},_.__s)),te(_.__s,C.getDerivedStateFromProps(S,_.__s)))),m=_.props,U=_.state,_.__v=e,n.__c){if(S!==m&&y&&!C.getDerivedStateFromProps&&_.componentWillReceiveProps&&_.componentWillReceiveProps(S,R),e.__v==n.__v&&!(8&_.__g)||!(4&_.__g)&&_.shouldComponentUpdate&&_.shouldComponentUpdate(S,_.__s,R)===!1){e.__v!=n.__v&&(_.props=S,_.state=_.__s,_.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(P){P&&(P.__=e)}),Ae.push.apply(_.__h,_.__k),_.__k=[],_.__h.length&&s.push(_),c=ne(n);break e}_.componentWillUpdate&&_.componentWillUpdate(S,_.__s,R),y&&_.componentDidUpdate&&_.__h.push(function(){_.componentDidUpdate(m,U,T)})}else y&&!C.getDerivedStateFromProps&&_.componentWillMount&&_.componentWillMount(),y&&_.componentDidMount&&_.__h.push(_.componentDidMount);_.context=R,_.props=S,_.__P=t,_.__g&=-5,Y=E.__r,ce=y?1:25;do _.__g&=-9,Y&&Y(e),a=_.render(_.props,_.state=_.__s,_.context);while(8&_.__g&&--ce);y&&(Ae.push.apply(_.__h,_.__k),_.__k=[]),_.state=_.__s,_.getChildContext&&(o=te({},o,_.getChildContext())),y&&n.__c&&_.getSnapshotBeforeUpdate&&(T=_.getSnapshotBeforeUpdate(m,U)),me=a&&a.type===_e&&a.key==null?a.props.children:a,S.__P&&(a=c,r=(t=S.__P).namespaceURI,v=i=null,n.props&&n.props.__P!=t&&(n.__k.some(function(P){P&&qe(P,P)}),n.__k=null),c=n.__k&&ne(n,0)),c=xt(t,me,e,n,o,r,i,s,c,v,x),S.__P&&(e.__e=null,c=a),e.__u&=-161,w&&w.some(ee),_.__h.length&&s.push(_),1&_.__g&&(_.__g&=-4)}catch(P){if(s.length=g,e.__v=null,v||i)if(P&&P.then){if(e.__u|=128|v,i){for(~(H=i.indexOf(c||void 0))||(H=i.length);(L=i[H-1])&&L.nodeType==8;)H--;for(;H<i.length;H++)if(L=i[H])if(i[H]=null,W){if(L==ae)break}else{if(L.nodeType!=8)break;L.data.startsWith("$s")&&(ae=Pe(W=L))}}if(!W){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;W=c}(a=Pe(W=e.__c.__z||(e.__c.__z=W)))?(e.__e=W,c=a):e.__e=c,c=c&&c.nextSibling}else i&&i.some(ee);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),e.__k.some(function(u){u&&(u.__=e)}),P&&P.then||Et(e),(a=n.__c)&&a.__v!=e&&((e.__c=a).__v=e),E.__e(P,e,n)}}else c=e.__e=Jt(n.__e,e,n,o,r,i,s,v,x,t);return(a=E.diffed)&&a(e),c}function Pe(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function Et(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(Et))}function Tt(t,e,n){for(var o=0;o<n.length;)ze(n[o++],n[o++],n[o++]);E.__c&&E.__c(e,t),t.some(function(r){try{t=r.__h,r.__h=[],t.some(function(i){i.call(r)})}catch(i){E.__e(i,r.__v)}})}function Jt(t,e,n,o,r,i,s,c,v,x){var a,w,g,_,m,U,T,S,y=n.props||Ue,A=e.props,R=e.type;if(R=="svg"?r="http://www.w3.org/2000/svg":R=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),i){for(a=0;a<i.length;a++)if((m=i[a])&&(R?m.localName==R:m.nodeType==3)){t=m,i[a]=null;break}}if(!t){if(S=x.ownerDocument||document,!R)return S.createTextNode(A);t=S.createElementNS(r,R,A.is?A:x),c&&(E.__m&&E.__m(e,i),c=!1),i=null}if(R){if(x=R=="template"&&t.content||t,i=R=="textarea"&&A.defaultValue!=null?null:i&&mt.call(x.childNodes),!c&&i)for(y={},a=0;a<t.attributes.length;a++)y[(m=t.attributes[a]).name]=m.value;for(a in y)m=y[a],a=="dangerouslySetInnerHTML"?g=m:a=="children"||a in A||a=="value"&&"defaultValue"in A||a=="checked"&&"defaultChecked"in A||we(t,a,null,m,r);for(a in A)m=A[a],a=="children"?_=m:a=="dangerouslySetInnerHTML"?w=m:a=="value"?U=m:a=="checked"?T=m:c&&typeof m!="function"||y[a]===m||we(t,a,m,y[a],r);w?(c||g&&(w.__html==g.__html||w.__html==t.innerHTML)||(t.innerHTML=w.__html),e.__k=[]):(g&&(t.textContent=""),(R=="foreignObject"||r=="http://www.w3.org/1998/Math/MathML"&&qt.test(R))&&(r="http://www.w3.org/1999/xhtml"),xt(x,_,e,n,o,r,i,s,i?i[0]:n.__k&&ne(n,0),c,v),i&&i.some(ee)),c&&R!="textarea"||(a="value",R=="progress"&&U==null?t.removeAttribute(a):U==null||U===t[a]&&(R!="progress"||U)||we(t,a,U,y[a],r),a="checked",T!=null&&T!=t[a]&&we(t,a,T,y[a],r))}else y===A||c&&t.data==A||(t.data=A);return t}function ze(t,e,n,o){try{typeof t=="function"?e?e.__x=t(e)||1:o&&(o=o.__c||o.__e)&&(e=o.__x)&&(o.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(r){E.__e(r,n)}}function qe(t,e,n){var o,r,i,s;if(E.unmount&&E.unmount(t),!(o=t.ref)||o.current&&o.current!=t.__e||ze(o,null,e,t),o=t.__c){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(c){E.__e(c,e)}o.__P=o.__n=null}if(o=t.__k)for(s=0;s<o.length;s++)o[s]&&qe(o[s],e,typeof t.type!="function"||n&&!t.props.__P);n||((o=t.__c)&&(o=o.__z)&&(r=Pe(o,i=[]))&&(o==t.__e&&i.some(ee),ee(r),ee(o)),ee(t.__e)),t.__e=t.__c=t.__=null}function Zt(t,e,n){return this.constructor(t,n)}function bt(t,e){var n,o,r,i;E.__&&E.__(t,e),e.nodeType==9&&(e=e.documentElement),o=(n=t&&32&t.__u)?null:e.__k,e.__k=ke(_e,{children:[t]}),r=[],i=[],je(e,e.__k,o||Ue,Ue,e.namespaceURI,o?null:e.firstChild?mt.call(e.childNodes):null,r,o?o.__e:e.firstChild,n,i),Tt(r,e.__k,i),e.__k.props.children=null}E={__e:function(t,e,n,o){for(var r,i,s;e=e.__;)if((r=e.__c)&&(e=r.__v)&&!(1&r.__g)){r.__g|=4;try{if((s=(i=r.constructor)&&i.getDerivedStateFromError)&&r.setState(i.getDerivedStateFromError(t)),r.componentDidCatch&&(r.componentDidCatch(t,o||{}),s=1),s&&8&r.__g)return void(r.__g|=2)}catch(c){t=c}}throw Me=0,t}},vt=0,jt=function(t){return t!=null&&t.constructor===ve},Re.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=te({},this.state)),typeof t=="function"&&(t=t(te({},n),this.props)),t&&(te(n,t),this.__v&&(e&&this.__k.push(e),lt(this)))},Re.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),lt(this))},Re.prototype.render=_e,G=[],Me=0,pt=function(t,e){return t.__v.__b-e.__v.__b},Se=Symbol(),ht=/(PointerCapture)$|Capture$/i,$e=0,Oe={},zt=0;var At,X,wt,Ge=Object.is,De=0,Dt=[],Le=[],D=E,St=D.__r,kt=D.diffed,Rt=D.__c,Pt=D.unmount;function Ke(t){var e=At++;D.__h&&D.__h(X,e,De||t),De=0;var n=X.__H||(X.__H={__:[],__h:[]});return n.__[e]||(n.__[e]={})}function Lt(t){return De=1,Qt(Vt,t)}function Qt(t,e,n){var o,r=Ke(2);return r.t=t,r.__c||(r.__=[n?n(e):Vt(void 0,e),function(i){var s=(r.__N||r.__)[0],c=r.t(s,i);Ge(s,c)||(r.__N=[c,r.__[1]],r.__c.setState({}))}],r.__c=X,X.__f||(X.__f=!0,X.shouldComponentUpdate=(o=X.shouldComponentUpdate,function(i,s,c){var v=this.__H;if(!v)return!0;var x=!1,a=this.props!=i;if(v.__.some(function(g){g.__N&&(x=!0,Ge(g.__[0],g.__N[0])||(a=!0))}),o){var w=o.call(this,i,s,c);return x?w||a:w}return!x||a}))),r.__}function Je(t,e){var n=Ke(3);!D.__s&&Ft(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,X.__H.__h.push(n))}function he(t){return De=5,en(function(){return{current:t}},[])}function en(t,e){var n=Ke(7);return Ft(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function Ct(t){for(var e,n=[],o=function(){try{pe(e)}catch(r){t?D.__e(r,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw r},n.push(e))}};e=Le.shift();)o();Le=n}function tn(){var t;do for(Ct(1);t=Dt.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(pe),e.__h.some(Ye),e.__h=[]}catch(n){e.__h=[],D.__e(n,t.__v)}}while(Le.length)}D.__k=Ct,D.__r=function(t){St&&St(t);var e=t.__c,n=e.__H;n&&(X==e?e.__h=[]:(n.__h.some(pe),n.__h.some(Ye)),n.__h=[],n.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})),X=e,At=0},D.diffed=function(t){kt&&kt(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&Ut(Dt.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),X=null},D.__c=function(t,e){e.some(function(n){try{n.__h.some(pe),n.__h=n.__h.filter(function(o){return!o.__||Ye(o)})}catch(o){n.__h=[function(){throw o}]}}),Rt&&Rt(t,e)},D.unmount=function(t){Pt&&Pt(t);var e,n,o=t.__c;o&&o.__H&&(o.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}r.__P=n,Ut(Le.push(r))}else pe(r)}catch(i){e=i}}),o.__H=void 0,e&&D.__e(e,o.__v))};var Mt=typeof requestAnimationFrame=="function";function nn(t){var e=function(){clearTimeout(n),Mt&&cancelAnimationFrame(o),setTimeout(t)},n=setTimeout(e,35),o=Mt&&requestAnimationFrame(e)}function Ut(t){t!=1&&wt==D.requestAnimationFrame||((wt=D.requestAnimationFrame)||nn)(tn)}function pe(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function Ye(t){t.__c=t.__()}function Ft(t,e){return!t||t.length!=e.length||e.some(function(n,o){return!Ge(n,t[o])})}function Vt(t,e){return typeof e=="function"?e(t):e}var on=Symbol.for("pv"),rn=0;function de(t,e,n,o,r,i){e||(e={});var s,c,v=e;if("ref"in v&&typeof t!="function")for(c in v={},e)c=="ref"?s=e[c]:v[c]=e[c];var x={type:t,props:v,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:on,__v:--rn,__i:-1,__u:0};return(r||i)&&(x.__source=r,x.__self=i),E.vnode&&E.vnode(x),x}var un=24e5,_n=14e4,cn=32,Ce=256,an=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vUv = corners[gl_VertexID] * 0.5 + 0.5;
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,re=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
out vec4 fragColor;
uniform vec2 uTexel;
`,sn=`${re}
uniform sampler2D uVelocity;
uniform vec2 uSize;
uniform vec4 uSegment;
uniform vec2 uForce;
uniform float uRadius;

float segment(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
  return length(p - a - ab * t);
}

void main() {
  float d = segment(vUv * uSize, uSegment.xy, uSegment.zw) / uRadius;
  vec2 velocity = texture(uVelocity, vUv).xy + uForce * exp(-d * d * 6.0);
  fragColor = vec4(velocity, 0.0, 1.0);
}`,ln=`${re}
uniform sampler2D uVelocity;
uniform float uAmount;

void main() {
  vec2 center = texture(uVelocity, vUv).xy;
  vec2 around =
    texture(uVelocity, vUv - vec2(uTexel.x, 0.0)).xy +
    texture(uVelocity, vUv + vec2(uTexel.x, 0.0)).xy +
    texture(uVelocity, vUv - vec2(0.0, uTexel.y)).xy +
    texture(uVelocity, vUv + vec2(0.0, uTexel.y)).xy;
  fragColor = vec4(mix(center, around * 0.25, uAmount), 0.0, 1.0);
}`,fn=`${re}
uniform sampler2D uVelocity;
uniform float uWalls;

void main() {
  vec2 center = texture(uVelocity, vUv).xy;
  float left = texture(uVelocity, vUv - vec2(uTexel.x, 0.0)).x;
  float right = texture(uVelocity, vUv + vec2(uTexel.x, 0.0)).x;
  float down = texture(uVelocity, vUv - vec2(0.0, uTexel.y)).y;
  float up = texture(uVelocity, vUv + vec2(0.0, uTexel.y)).y;
  float edge = uWalls > 0.5 ? -1.0 : 0.0;
  if (vUv.x - uTexel.x < 0.0) left = edge * center.x;
  if (vUv.x + uTexel.x > 1.0) right = edge * center.x;
  if (vUv.y - uTexel.y < 0.0) down = edge * center.y;
  if (vUv.y + uTexel.y > 1.0) up = edge * center.y;
  fragColor = vec4(0.5 * (right - left + up - down), 0.0, 0.0, 1.0);
}`,Xt=`
uniform float uWalls;

float pressureAt(sampler2D field, vec2 uv) {
  vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
  return texture(field, uv).x * mix(inside.x * inside.y, 1.0, uWalls);
}
`,vn=`${re}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
${Xt}
void main() {
  vec2 reach = uTexel * 2.0;
  float sum =
    pressureAt(uPressure, vUv - vec2(reach.x, 0.0)) +
    pressureAt(uPressure, vUv + vec2(reach.x, 0.0)) +
    pressureAt(uPressure, vUv - vec2(0.0, reach.y)) +
    pressureAt(uPressure, vUv + vec2(0.0, reach.y));
  fragColor = vec4(sum * 0.25 - texture(uDivergence, vUv).x, 0.0, 0.0, 1.0);
}`,pn=`${re}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
${Xt}
void main() {
  float left = pressureAt(uPressure, vUv - vec2(uTexel.x, 0.0));
  float right = pressureAt(uPressure, vUv + vec2(uTexel.x, 0.0));
  float down = pressureAt(uPressure, vUv - vec2(0.0, uTexel.y));
  float up = pressureAt(uPressure, vUv + vec2(0.0, uTexel.y));
  vec2 velocity = texture(uVelocity, vUv).xy - 0.5 * vec2(right - left, up - down);
  fragColor = vec4(velocity, 0.0, 1.0);
}`,hn=`${re}
uniform sampler2D uVelocity;
uniform vec2 uStep;
uniform float uKeep;
uniform float uWalls;

vec2 at(vec2 uv) {
  vec2 outside = max(-uv, uv - 1.0) / uTexel;
  float open = clamp(1.0 - max(outside.x, outside.y) / 1.5, 0.0, 1.0);
  return texture(uVelocity, uv).xy * mix(open, 1.0, uWalls);
}

void main() {
  vec2 start = vUv - at(vUv) * uStep;
  vec2 back = start + at(start) * uStep;
  vec2 corrected = vUv - (back - vUv) * 0.5;
  vec2 origin = corrected - at(corrected) * uStep;
  vec2 a = at(origin + vec2(-0.5, -0.5) * uTexel);
  vec2 b = at(origin + vec2(0.5, -0.5) * uTexel);
  vec2 c = at(origin + vec2(-0.5, 0.5) * uTexel);
  vec2 d = at(origin + vec2(0.5, 0.5) * uTexel);
  vec2 velocity = clamp(at(origin), min(min(a, b), min(c, d)), max(max(a, b), max(c, d)));
  fragColor = vec4(velocity * uKeep, 0.0, 1.0);
}`,dn=`${re}
uniform sampler2D uVelocity;
uniform sampler2D uPalette;
uniform vec2 uSimSize;
uniform float uSpeedScale;
uniform float uLight;
uniform vec4 uBackground;

vec2 velocityAt(vec2 uv) {
  vec2 st = uv * uSimSize - 0.5;
  vec2 i = floor(st);
  vec2 f = st - i;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0;
  vec2 w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0;
  vec2 w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 h0 = (i - 0.5 + w1 / g0) / uSimSize;
  vec2 h1 = (i + 1.5 + w3 / g1) / uSimSize;
  vec2 a = texture(uVelocity, vec2(h0.x, h0.y)).xy;
  vec2 b = texture(uVelocity, vec2(h1.x, h0.y)).xy;
  vec2 c = texture(uVelocity, vec2(h0.x, h1.y)).xy;
  vec2 d = texture(uVelocity, vec2(h1.x, h1.y)).xy;
  return g0.y * (g0.x * a + g1.x * b) + g1.y * (g0.x * c + g1.x * d);
}

void main() {
  float speed = length(velocityAt(vUv)) * uSpeedScale;
  float level = speed < 0.75 ? speed : 0.75 + 0.25 * tanh((speed - 0.75) * 4.0);
  vec3 ink = texture(uPalette, vec2(level, 0.5)).rgb;
  float alpha = level;
  if (uLight > 0.5) {
    float hollow = smoothstep(0.7, 1.6, speed);
    alpha = smoothstep(0.08, 0.5, level) * mix(0.85, 0.1, hollow);
  } else {
    float hot = 1.0 - exp(-max(speed - 0.75, 0.0) * 1.2);
    ink = mix(ink, min(ink * 1.8 + 0.06, vec3(1.0)), hot);
  }
  vec3 color = ink * alpha + uBackground.rgb * uBackground.a * (1.0 - alpha);
  float coverage = alpha + uBackground.a * (1.0 - alpha);
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  color += (grain - 0.5) / 255.0 * step(0.002, coverage);
  fragColor = vec4(clamp(color, vec3(0.0), vec3(coverage)), coverage);
}`,N=(t,e,n)=>Math.min(n,Math.max(e,t)),It=(t,e)=>Math.pow(.5,e/(.35+t*t*12)),Ht=t=>{let e=String(t||"").trim(),n=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);if(n){let r=n[1].length===3?n[1].replace(/./g,i=>i+i):n[1];return[0,2,4].map(i=>parseInt(r.slice(i,i+2),16)/255)}let o=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(e);return o?[o[1],o[2],o[3]].map(r=>N(parseFloat(r)/255,0,1)):null},mn=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),yn=t=>{let e=[];t.forEach(r=>{let i=Ht(r);i&&e.push(i)}),e.length||e.push([1,1,1]);let n=e.map(r=>r.map(mn)),o=new Uint8Array(Ce*4);for(let r=0;r<Ce;r++){let i=N(r/(Ce-1)*n.length-.5,0,n.length-1),s=Math.min(Math.floor(i),Math.max(n.length-2,0)),c=Math.min(s+1,n.length-1),v=i-s,x=v*v*(3-2*v);for(let a=0;a<3;a++){let w=n[s][a]+(n[c][a]-n[s][a])*x;o[r*4+a]=Math.round(N(w,0,1)*255)}o[r*4+3]=255}return o},Nt=(t,e,n)=>{let o=t.createShader(e);return o?(t.shaderSource(o,n),t.compileShader(o),t.getShaderParameter(o,t.COMPILE_STATUS)?o:(console.error(t.getShaderInfoLog(o)),t.deleteShader(o),null)):null},oe=(t,e)=>{let n=Nt(t,t.VERTEX_SHADER,an),o=Nt(t,t.FRAGMENT_SHADER,e),r=n&&o?t.createProgram():null;if(!n||!o||!r)return n&&t.deleteShader(n),o&&t.deleteShader(o),null;if(t.attachShader(r,n),t.attachShader(r,o),t.linkProgram(r),t.deleteShader(n),t.deleteShader(o),!t.getProgramParameter(r,t.LINK_STATUS))return console.error(t.getProgramInfoLog(r)),t.deleteProgram(r),null;let i={},s=t.getProgramParameter(r,t.ACTIVE_UNIFORMS);for(let c=0;c<s;c++){let v=t.getActiveUniform(r,c);v&&(i[v.name]=t.getUniformLocation(r,v.name))}return{program:r,uniforms:i}},xn=({colors:t=["#5227FF","#FF9FFC","#B497CF"],intensity:e=1,mouseForce:n=20,cursorSize:o=100,persistence:r=.75,viscosity:i=0,resolution:s=.5,bounceEdges:c=!1,clickBurst:v=!0,autoDemo:x=!0,autoSpeed:a=.5,autoIntensity:w=2.2,autoResumeDelay:g=1e3,intro:_=!0,lightMode:m=!1,backgroundColor:U="transparent",maxDevicePixelRatio:T=2,className:S="",style:y})=>{let A=he(null),R=he(null),Y=he(null),[ce,me]=Lt(0),W=Array.isArray(t)?t:[t],ae=U==="transparent"?null:Ht(U),H={colors:W,paletteKey:W.join(","),intensity:Math.max(0,e),force:Math.max(0,n),radius:N(o,4,600),persistence:N(r,0,1),viscosity:N(i,0,1),resolution:N(s,.05,1),walls:c,clickBurst:v,autoDemo:x,autoSpeed:Math.max(0,a),autoIntensity:Math.max(0,w),autoResumeDelay:Math.max(0,g),intro:_,light:m,background:ae?[...ae,1]:[0,0,0,0],maxRatio:N(T,.5,3)},L=he(H);return L.current=H,Je(()=>{Y.current?.()}),Je(()=>{let C=A.current,P=R.current;if(!C||!P)return;let u=P.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!u||!u.getExtension("EXT_color_buffer_float")&&!u.getExtension("EXT_color_buffer_half_float"))return;let $={splat:oe(u,sn),smooth:oe(u,ln),divergence:oe(u,fn),pressure:oe(u,vn),project:oe(u,pn),advect:oe(u,hn),display:oe(u,dn)};if(Object.values($).some(l=>!l))return;let ye=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ze=u.createVertexArray(),F={width:1,height:1},B={width:0,height:0},b={},d={x:0,y:0,fromX:0,fromY:0,dx:0,dy:0,inside:!1,ready:!1,moved:!1,last:0},V={phase:Math.random()*100,x:0,y:0,ready:!1,ramp:0},j={active:L.current.intro&&!ye&&ce===0,time:0},xe=[],se=[],ie=1,ge=-1/0,K=0,Ee=0,Fe=!0,Ve=document.visibilityState!=="hidden",Ie=!1,Qe="",Te=u.createTexture();u.bindTexture(u.TEXTURE_2D,Te),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE);let Bt=l=>{l.paletteKey!==Qe&&(Qe=l.paletteKey,u.bindTexture(u.TEXTURE_2D,Te),u.texImage2D(u.TEXTURE_2D,0,u.RGBA8,Ce,1,0,u.RGBA,u.UNSIGNED_BYTE,yn(l.colors)))},le=(l,f,p)=>{let k=u.createTexture();u.bindTexture(u.TEXTURE_2D,k),u.texImage2D(u.TEXTURE_2D,0,p===2?u.RG16F:u.R16F,l,f,0,p===2?u.RG:u.RED,u.HALF_FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE);let h=u.createFramebuffer();return u.bindFramebuffer(u.FRAMEBUFFER,h),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,k,0),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),{texture:k,framebuffer:h}},et=()=>{Object.keys(b).forEach(l=>{u.deleteTexture(b[l].texture),u.deleteFramebuffer(b[l].framebuffer),delete b[l]})},Ne=()=>{let l=L.current,f=C.getBoundingClientRect(),p=Math.max(1,f.width),k=Math.max(1,f.height),h=Math.min(window.devicePixelRatio||1,l.maxRatio,Math.sqrt(un/(p*k))),M=Math.max(1,Math.round(p*h)),q=Math.max(1,Math.round(k*h));(P.width!==M||P.height!==q)&&(P.width=M,P.height=q),F.width=p,F.height=k;let I=l.resolution*.5,ue=I*Math.min(1,Math.sqrt(_n/(p*k*I*I))),z=N(Math.round(p*ue),16,1024),Q=N(Math.round(k*ue),16,1024);z===B.width&&Q===B.height||(et(),B.width=z,B.height=Q,b.velocity=le(z,Q,2),b.velocityNext=le(z,Q,2),b.divergence=le(z,Q,1),b.pressure=le(z,Q,1),b.pressureNext=le(z,Q,1),u.bindFramebuffer(u.FRAMEBUFFER,null))},fe=(l,f)=>{let p=b[l];b[l]=b[f],b[f]=p},O=(l,f,p)=>{u.activeTexture(u.TEXTURE0+l),u.bindTexture(u.TEXTURE_2D,f),u.uniform1i(p,l)},J=(l,f,p)=>{u.useProgram(l.program),u.uniform2f(l.uniforms.uTexel,1/B.width,1/B.height),p(l.uniforms),u.bindFramebuffer(u.FRAMEBUFFER,f?f.framebuffer:null),u.drawArrays(u.TRIANGLES,0,3)},Ot=(l,f)=>{u.viewport(0,0,B.width,B.height);let p=l.walls?1:0;xe.forEach(h=>{J($.splat,b.velocityNext,M=>{O(0,b.velocity.texture,M.uVelocity),u.uniform2f(M.uSize,F.width,F.height),u.uniform4f(M.uSegment,h.ax,h.ay,h.bx,h.by),u.uniform2f(M.uForce,h.vx,h.vy),u.uniform1f(M.uRadius,h.radius)}),fe("velocity","velocityNext")}),xe.length=0;let k=Math.ceil(l.viscosity*4);for(let h=0;h<k;h++)J($.smooth,b.velocityNext,M=>{O(0,b.velocity.texture,M.uVelocity),u.uniform1f(M.uAmount,Math.min(1,l.viscosity*4-h)*.9)}),fe("velocity","velocityNext");J($.divergence,b.divergence,h=>{O(0,b.velocity.texture,h.uVelocity),u.uniform1f(h.uWalls,p)});for(let h=0;h<cn;h++)J($.pressure,b.pressureNext,M=>{O(0,b.pressure.texture,M.uPressure),O(1,b.divergence.texture,M.uDivergence),u.uniform1f(M.uWalls,p)}),fe("pressure","pressureNext");J($.project,b.velocityNext,h=>{O(0,b.pressure.texture,h.uPressure),O(1,b.velocity.texture,h.uVelocity),u.uniform1f(h.uWalls,p)}),fe("velocity","velocityNext"),J($.advect,b.velocityNext,h=>{O(0,b.velocity.texture,h.uVelocity),u.uniform2f(h.uStep,f/F.width,f/F.height),u.uniform1f(h.uKeep,It(l.persistence,f)),u.uniform1f(h.uWalls,p)}),fe("velocity","velocityNext")},Xe=l=>{u.viewport(0,0,P.width,P.height),J($.display,null,f=>{O(0,b.velocity.texture,f.uVelocity),O(1,Te,f.uPalette),u.uniform2f(f.uSimSize,B.width,B.height),u.uniform1f(f.uSpeedScale,1.25*l.intensity/(.84*Math.max(F.width,F.height))),u.uniform1f(f.uLight,l.light?1:0),u.uniform4f(f.uBackground,l.background[0],l.background[1],l.background[2],l.background[3])})},$t=l=>{let f=.62*Math.sin(l*.83+1.3)+.38*Math.sin(l*1.71+.4),p=.6*Math.sin(l*1.07+2.1)+.4*Math.cos(l*.61+.7);return[(.5+.41*f)*F.width,(.5+.41*p)*F.height]},tt=l=>{let f=N(l/1.4,0,1),p=1-Math.pow(1-f,3),k=-.6+p*3.6,h=.08+.3*p;return[(.5+Math.cos(k)*h*1.1)*F.width,(.5+Math.sin(k)*h*(F.width/F.height)*.75)*F.height]},He=(l,f,p,k,h)=>{xe.push({ax:l[0],ay:l[1],bx:f[0],by:f[1],vx:N((f[0]-l[0])/p*k,-6e3,6e3),vy:N((f[1]-l[1])/p*k,-6e3,6e3),radius:h})},nt=l=>{if(K=0,Ie)return;let f=L.current;Bt(f);let p=N((l-Ee)/1e3||0,0,1/30);Ee=Math.max(Ee,l);let k=Math.min(1,p*60),h=l-ge>f.autoResumeDelay&&!d.inside;if(j.active&&p>0){let I=tt(j.time);j.time+=p;let ue=Math.sin(Math.min(1,j.time/1.4)*Math.PI);He(I,tt(j.time),p,.2*ue,f.radius),ie=1,j.time>1.4&&(j.active=!1)}else if(f.autoDemo&&!ye&&h&&p>0){V.ramp=Math.min(1,V.ramp+p/.8),V.phase+=p*f.autoSpeed*1.6;let I=$t(V.phase);if(V.ready){let ue=.3+.7*Math.pow(.5+.5*Math.sin(V.phase*2.6),2),z=f.force/20*.45*f.autoIntensity*V.ramp*V.ramp*ue*k;He([V.x,V.y],I,p,z,f.radius)}V.x=I[0],V.y=I[1],V.ready=!0,ie=1}else V.ramp=0;if(d.moved&&p>0){d.moved=!1;let I=Math.max(l-d.last,8)/1e3;He([d.fromX,d.fromY],[d.x,d.y],I,f.force/20*.15*k,f.radius),d.fromX=d.x,d.fromY=d.y,d.last=l,ie=1}let M=se.shift();M&&xe.push(M),u.bindVertexArray(Ze),u.disable(u.BLEND),p>0&&Ot(f,p),Xe(f),ie*=It(f.persistence,p),(j.active||f.autoDemo&&!ye||ie>.002||se.length>0||d.moved)&&Fe&&Ve&&(K=requestAnimationFrame(nt))},Z=()=>{K||Ie||!Fe||!Ve||(Ee=performance.now(),K=requestAnimationFrame(nt))};Y.current=()=>{Ne(),Xe(L.current),Z()};let ot=l=>{let f=C.getBoundingClientRect();return{x:l.clientX-f.left,y:f.bottom-l.clientY,inside:l.clientX>=f.left&&l.clientX<=f.right&&l.clientY>=f.top&&l.clientY<=f.bottom}},rt=l=>{let f=ot(l);if(d.inside=f.inside,!f.inside){d.ready=!1;return}ge=performance.now(),j.active=!1,d.ready||(d.fromX=f.x,d.fromY=f.y,d.x=f.x,d.y=f.y,d.last=ge,d.ready=!0);let p=f.x-d.x,k=f.y-d.y;Math.hypot(p,k)>.5&&(d.dx=d.dx*.7+p*.3,d.dy=d.dy*.7+k*.3),d.x=f.x,d.y=f.y,d.moved=!0,Z()},it=l=>{let f=L.current,p=ot(l);if(!p.inside||(ge=performance.now(),!f.clickBurst||ye))return;let k=Math.hypot(d.dx,d.dy)>1?Math.atan2(d.dy,d.dx):Math.random()*Math.PI*2,h=Math.cos(k),M=Math.sin(k),q=f.radius*.5,I=1400*(f.force/20);se.push({ax:p.x-h*q,ay:p.y-M*q,bx:p.x+h*q,by:p.y+M*q,vx:h*I,vy:M*I,radius:f.radius*.9}),se.length>4&&se.shift(),ie=1,Z()},We=()=>{d.inside=!1,d.ready=!1},be=l=>{l.pointerType!=="mouse"&&We()};window.addEventListener("pointermove",rt,{passive:!0}),window.addEventListener("pointerdown",it,{passive:!0}),window.addEventListener("pointerup",be,{passive:!0}),window.addEventListener("pointercancel",be,{passive:!0}),document.documentElement.addEventListener("pointerleave",We);let ut=l=>{l.preventDefault(),Ie=!0,cancelAnimationFrame(K),K=0},_t=()=>me(l=>l+1);P.addEventListener("webglcontextlost",ut),P.addEventListener("webglcontextrestored",_t);let ct=new ResizeObserver(()=>{Ne(),Xe(L.current),Z()});ct.observe(C);let at=new IntersectionObserver(l=>{Fe=l.some(f=>f.isIntersecting),Z()});at.observe(C);let st=()=>{Ve=document.visibilityState!=="hidden",Z()};return document.addEventListener("visibilitychange",st),Ne(),Z(),()=>{cancelAnimationFrame(K),Y.current=null,ct.disconnect(),at.disconnect(),window.removeEventListener("pointermove",rt),window.removeEventListener("pointerdown",it),window.removeEventListener("pointerup",be),window.removeEventListener("pointercancel",be),document.documentElement.removeEventListener("pointerleave",We),document.removeEventListener("visibilitychange",st),P.removeEventListener("webglcontextlost",ut),P.removeEventListener("webglcontextrestored",_t),u.isContextLost()||(et(),u.deleteTexture(Te),u.deleteVertexArray(Ze),Object.values($).forEach(l=>u.deleteProgram(l.program)))}},[ce]),de("div",{ref:A,className:`liquid-ether${S?` ${S}`:""}`,style:y,children:de("canvas",{ref:R,className:"liquid-ether__canvas","aria-hidden":"true"})})},Wt=xn;/*! Liquid Ether from React Bits, Copyright (c) 2026 David Haz, MIT + Commons Clause. Used as part of this website. See licences.txt */var An=t=>bt(de(Wt,{colors:["#cfe9f9","#ffffff","#fff1f3","#fbdbe2"],mouseForce:46,cursorSize:150,persistence:.72,resolution:.4,intensity:.85,autoSpeed:.35,autoIntensity:2,maxDevicePixelRatio:1,clickBurst:!1,lightMode:!0}),t);export{An as mount};
