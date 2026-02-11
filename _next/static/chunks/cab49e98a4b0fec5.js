(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,10645,(e,t,r)=>{"use strict";var o="function"==typeof Symbol&&Symbol.for,n=o?Symbol.for("react.element"):60103,i=o?Symbol.for("react.portal"):60106,a=o?Symbol.for("react.fragment"):60107,s=o?Symbol.for("react.strict_mode"):60108,l=o?Symbol.for("react.profiler"):60114,c=o?Symbol.for("react.provider"):60109,d=o?Symbol.for("react.context"):60110,p=o?Symbol.for("react.async_mode"):60111,u=o?Symbol.for("react.concurrent_mode"):60111,h=o?Symbol.for("react.forward_ref"):60112,f=o?Symbol.for("react.suspense"):60113,m=o?Symbol.for("react.suspense_list"):60120,g=o?Symbol.for("react.memo"):60115,x=o?Symbol.for("react.lazy"):60116,y=o?Symbol.for("react.block"):60121,b=o?Symbol.for("react.fundamental"):60117,v=o?Symbol.for("react.responder"):60118,w=o?Symbol.for("react.scope"):60119;function j(e){if("object"==typeof e&&null!==e){var t=e.$$typeof;switch(t){case n:switch(e=e.type){case p:case u:case a:case l:case s:case f:return e;default:switch(e=e&&e.$$typeof){case d:case h:case x:case g:case c:return e;default:return t}}case i:return t}}}function k(e){return j(e)===u}r.AsyncMode=p,r.ConcurrentMode=u,r.ContextConsumer=d,r.ContextProvider=c,r.Element=n,r.ForwardRef=h,r.Fragment=a,r.Lazy=x,r.Memo=g,r.Portal=i,r.Profiler=l,r.StrictMode=s,r.Suspense=f,r.isAsyncMode=function(e){return k(e)||j(e)===p},r.isConcurrentMode=k,r.isContextConsumer=function(e){return j(e)===d},r.isContextProvider=function(e){return j(e)===c},r.isElement=function(e){return"object"==typeof e&&null!==e&&e.$$typeof===n},r.isForwardRef=function(e){return j(e)===h},r.isFragment=function(e){return j(e)===a},r.isLazy=function(e){return j(e)===x},r.isMemo=function(e){return j(e)===g},r.isPortal=function(e){return j(e)===i},r.isProfiler=function(e){return j(e)===l},r.isStrictMode=function(e){return j(e)===s},r.isSuspense=function(e){return j(e)===f},r.isValidElementType=function(e){return"string"==typeof e||"function"==typeof e||e===a||e===u||e===l||e===s||e===f||e===m||"object"==typeof e&&null!==e&&(e.$$typeof===x||e.$$typeof===g||e.$$typeof===c||e.$$typeof===d||e.$$typeof===h||e.$$typeof===b||e.$$typeof===v||e.$$typeof===w||e.$$typeof===y)},r.typeOf=j},97259,(e,t,r)=>{"use strict";t.exports=e.r(10645)},89289,(e,t,r)=>{"use strict";var o=e.r(97259),n={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},i={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};function l(e){return o.isMemo(e)?a:s[e.$$typeof]||n}s[o.ForwardRef]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},s[o.Memo]=a;var c=Object.defineProperty,d=Object.getOwnPropertyNames,p=Object.getOwnPropertySymbols,u=Object.getOwnPropertyDescriptor,h=Object.getPrototypeOf,f=Object.prototype;t.exports=function e(t,r,o){if("string"!=typeof r){if(f){var n=h(r);n&&n!==f&&e(t,n,o)}var a=d(r);p&&(a=a.concat(p(r)));for(var s=l(t),m=l(r),g=0;g<a.length;++g){var x=a[g];if(!i[x]&&!(o&&o[x])&&!(m&&m[x])&&!(s&&s[x])){var y=u(r,x);try{c(t,x,y)}catch(e){}}}}return t}},58012,e=>{"use strict";var t,r,o,n=e.i(43808);function i(){return(i=Object.assign.bind()).apply(null,arguments)}var a=e.i(77127),s=function(){function e(e){var t=this;this._insertTag=function(e){var r;r=0===t.tags.length?t.insertionPoint?t.insertionPoint.nextSibling:t.prepend?t.container.firstChild:t.before:t.tags[t.tags.length-1].nextSibling,t.container.insertBefore(e,r),t.tags.push(e)},this.isSpeedy=void 0===e.speedy||e.speedy,this.tags=[],this.ctr=0,this.nonce=e.nonce,this.key=e.key,this.container=e.container,this.prepend=e.prepend,this.insertionPoint=e.insertionPoint,this.before=null}var t=e.prototype;return t.hydrate=function(e){e.forEach(this._insertTag)},t.insert=function(e){this.ctr%(this.isSpeedy?65e3:1)==0&&this._insertTag(((t=document.createElement("style")).setAttribute("data-emotion",this.key),void 0!==this.nonce&&t.setAttribute("nonce",this.nonce),t.appendChild(document.createTextNode("")),t.setAttribute("data-s",""),t));var t,r=this.tags[this.tags.length-1];if(this.isSpeedy){var o=function(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}(r);try{o.insertRule(e,o.cssRules.length)}catch(e){}}else r.appendChild(document.createTextNode(e));this.ctr++},t.flush=function(){this.tags.forEach(function(e){var t;return null==(t=e.parentNode)?void 0:t.removeChild(e)}),this.tags=[],this.ctr=0},e}(),l=Math.abs,c=String.fromCharCode,d=Object.assign;function p(e,t,r){return e.replace(t,r)}function u(e,t){return e.indexOf(t)}function h(e,t){return 0|e.charCodeAt(t)}function f(e,t,r){return e.slice(t,r)}function m(e){return e.length}function g(e,t){return t.push(e),e}var x=1,y=1,b=0,v=0,w=0,j="";function k(e,t,r,o,n,i,a){return{value:e,root:t,parent:r,type:o,props:n,children:i,line:x,column:y,length:a,return:""}}function S(e,t){return d(k("",null,null,"",null,null,0),e,{length:-e.length},t)}function $(){return w=v<b?h(j,v++):0,y++,10===w&&(y=1,x++),w}function C(){return h(j,v)}function T(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function A(e){return x=y=1,b=m(j=e),v=0,[]}function P(e){var t,r;return(t=v-1,r=function e(t){for(;$();)switch(w){case t:return v;case 34:case 39:34!==t&&39!==t&&e(w);break;case 40:41===t&&e(t);break;case 92:$()}return v}(91===e?e+2:40===e?e+1:e),f(j,t,r)).trim()}var z="-ms-",O="-moz-",_="-webkit-",R="comm",E="rule",M="decl",B="@keyframes";function I(e,t){for(var r="",o=e.length,n=0;n<o;n++)r+=t(e[n],n,e,t)||"";return r}function L(e,t,r,o){switch(e.type){case"@layer":if(e.children.length)break;case"@import":case M:return e.return=e.return||e.value;case R:return"";case B:return e.return=e.value+"{"+I(e.children,o)+"}";case E:e.value=e.props.join(",")}return m(r=I(e.children,o))?e.return=e.value+"{"+r+"}":""}function N(e,t,r,o,n,i,a,s,c,d,u){for(var h=n-1,m=0===n?i:[""],g=m.length,x=0,y=0,b=0;x<o;++x)for(var v=0,w=f(e,h+1,h=l(y=a[x])),j=e;v<g;++v)(j=(y>0?m[v]+" "+w:p(w,/&\f/g,m[v])).trim())&&(c[b++]=j);return k(e,t,r,0===n?E:s,c,d,u)}function D(e,t,r,o){return k(e,t,r,M,f(e,0,o),f(e,o+1,-1),o)}function F(e){var t=Object.create(null);return function(r){return void 0===t[r]&&(t[r]=e(r)),t[r]}}var q=function(e,t,r){for(var o=0,n=0;o=n,n=C(),38===o&&12===n&&(t[r]=1),!T(n);)$();return f(j,e,v)},H=function(e,t){var r=-1,o=44;do switch(T(o)){case 0:38===o&&12===C()&&(t[r]=1),e[r]+=q(v-1,t,r);break;case 2:e[r]+=P(o);break;case 4:if(44===o){e[++r]=58===C()?"&\f":"",t[r]=e[r].length;break}default:e[r]+=c(o)}while(o=$())return e},G=function(e,t){var r;return r=H(A(e),t),j="",r},W=new WeakMap,U=function(e){if("rule"===e.type&&e.parent&&!(e.length<1)){for(var t=e.value,r=e.parent,o=e.column===r.column&&e.line===r.line;"rule"!==r.type;)if(!(r=r.parent))return;if((1!==e.props.length||58===t.charCodeAt(0)||W.get(r))&&!o){W.set(e,!0);for(var n=[],i=G(t,n),a=r.props,s=0,l=0;s<i.length;s++)for(var c=0;c<a.length;c++,l++)e.props[l]=n[s]?i[s].replace(/&\f/g,a[c]):a[c]+" "+i[s]}}},Y=function(e){if("decl"===e.type){var t=e.value;108===t.charCodeAt(0)&&98===t.charCodeAt(2)&&(e.return="",e.value="")}},X=[function(e,t,r,o){if(e.length>-1&&!e.return)switch(e.type){case M:e.return=function e(t,r){switch(45^h(t,0)?(((r<<2^h(t,0))<<2^h(t,1))<<2^h(t,2))<<2^h(t,3):0){case 5103:return _+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return _+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return _+t+O+t+z+t+t;case 6828:case 4268:return _+t+z+t+t;case 6165:return _+t+z+"flex-"+t+t;case 5187:return _+t+p(t,/(\w+).+(:[^]+)/,_+"box-$1$2"+z+"flex-$1$2")+t;case 5443:return _+t+z+"flex-item-"+p(t,/flex-|-self/,"")+t;case 4675:return _+t+z+"flex-line-pack"+p(t,/align-content|flex-|-self/,"")+t;case 5548:return _+t+z+p(t,"shrink","negative")+t;case 5292:return _+t+z+p(t,"basis","preferred-size")+t;case 6060:return _+"box-"+p(t,"-grow","")+_+t+z+p(t,"grow","positive")+t;case 4554:return _+p(t,/([^-])(transform)/g,"$1"+_+"$2")+t;case 6187:return p(p(p(t,/(zoom-|grab)/,_+"$1"),/(image-set)/,_+"$1"),t,"")+t;case 5495:case 3959:return p(t,/(image-set\([^]*)/,_+"$1$`$1");case 4968:return p(p(t,/(.+:)(flex-)?(.*)/,_+"box-pack:$3"+z+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+_+t+t;case 4095:case 3583:case 4068:case 2532:return p(t,/(.+)-inline(.+)/,_+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(m(t)-1-r>6)switch(h(t,r+1)){case 109:if(45!==h(t,r+4))break;case 102:return p(t,/(.+:)(.+)-([^]+)/,"$1"+_+"$2-$3$1"+O+(108==h(t,r+3)?"$3":"$2-$3"))+t;case 115:return~u(t,"stretch")?e(p(t,"stretch","fill-available"),r)+t:t}break;case 4949:if(115!==h(t,r+1))break;case 6444:switch(h(t,m(t)-3-(~u(t,"!important")&&10))){case 107:return p(t,":",":"+_)+t;case 101:return p(t,/(.+:)([^;!]+)(;|!.+)?/,"$1"+_+(45===h(t,14)?"inline-":"")+"box$3$1"+_+"$2$3$1"+z+"$2box$3")+t}break;case 5936:switch(h(t,r+11)){case 114:return _+t+z+p(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return _+t+z+p(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return _+t+z+p(t,/[svh]\w+-[tblr]{2}/,"lr")+t}return _+t+z+t+t}return t}(e.value,e.length);break;case B:return I([S(e,{value:p(e.value,"@","@"+_)})],o);case E:if(e.length){var n,i;return n=e.props,i=function(t){var r;switch(r=t,(r=/(::plac\w+|:read-\w+)/.exec(r))?r[0]:r){case":read-only":case":read-write":return I([S(e,{props:[p(t,/:(read-\w+)/,":"+O+"$1")]})],o);case"::placeholder":return I([S(e,{props:[p(t,/:(plac\w+)/,":"+_+"input-$1")]}),S(e,{props:[p(t,/:(plac\w+)/,":"+O+"$1")]}),S(e,{props:[p(t,/:(plac\w+)/,z+"input-$1")]})],o)}return""},n.map(i).join("")}}}];function V(e,t,r){var o="";return r.split(" ").forEach(function(r){void 0!==e[r]?t.push(e[r]+";"):r&&(o+=r+" ")}),o}e.i(89289);var K=function(e,t,r){var o=e.key+"-"+t.name;!1===r&&void 0===e.registered[o]&&(e.registered[o]=t.styles)},J=function(e,t,r){K(e,t,r);var o=e.key+"-"+t.name;if(void 0===e.inserted[t.name]){var n=t;do e.insert(t===n?"."+o:"",n,e.sheet,!0),n=n.next;while(void 0!==n)}},Z={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},Q=/[A-Z]|^ms/g,ee=/_EMO_([^_]+?)_([^]*?)_EMO_/g,et=function(e){return 45===e.charCodeAt(1)},er=function(e){return null!=e&&"boolean"!=typeof e},eo=F(function(e){return et(e)?e:e.replace(Q,"-$&").toLowerCase()}),en=function(e,t){switch(e){case"animation":case"animationName":if("string"==typeof t)return t.replace(ee,function(e,t,r){return o={name:t,styles:r,next:o},t})}return 1===Z[e]||et(e)||"number"!=typeof t||0===t?t:t+"px"};function ei(e,t,r){if(null==r)return"";if(void 0!==r.__emotion_styles)return r;switch(typeof r){case"boolean":return"";case"object":if(1===r.anim)return o={name:r.name,styles:r.styles,next:o},r.name;if(void 0!==r.styles){var n=r.next;if(void 0!==n)for(;void 0!==n;)o={name:n.name,styles:n.styles,next:o},n=n.next;return r.styles+";"}return function(e,t,r){var o="";if(Array.isArray(r))for(var n=0;n<r.length;n++)o+=ei(e,t,r[n])+";";else for(var i in r){var a=r[i];if("object"!=typeof a)null!=t&&void 0!==t[a]?o+=i+"{"+t[a]+"}":er(a)&&(o+=eo(i)+":"+en(i,a)+";");else if(Array.isArray(a)&&"string"==typeof a[0]&&(null==t||void 0===t[a[0]]))for(var s=0;s<a.length;s++)er(a[s])&&(o+=eo(i)+":"+en(i,a[s])+";");else{var l=ei(e,t,a);switch(i){case"animation":case"animationName":o+=eo(i)+":"+l+";";break;default:o+=i+"{"+l+"}"}}}return o}(e,t,r);case"function":if(void 0!==e){var i=o,a=r(e);return o=i,ei(e,t,a)}}if(null==t)return r;var s=t[r];return void 0!==s?s:r}var ea=/label:\s*([^\s;{]+)\s*(;|$)/g;function es(e,t,r){if(1===e.length&&"object"==typeof e[0]&&null!==e[0]&&void 0!==e[0].styles)return e[0];var n,i=!0,a="";o=void 0;var s=e[0];null==s||void 0===s.raw?(i=!1,a+=ei(r,t,s)):a+=s[0];for(var l=1;l<e.length;l++)a+=ei(r,t,e[l]),i&&(a+=s[l]);ea.lastIndex=0;for(var c="";null!==(n=ea.exec(a));)c+="-"+n[1];return{name:function(e){for(var t,r=0,o=0,n=e.length;n>=4;++o,n-=4)t=(65535&(t=255&e.charCodeAt(o)|(255&e.charCodeAt(++o))<<8|(255&e.charCodeAt(++o))<<16|(255&e.charCodeAt(++o))<<24))*0x5bd1e995+((t>>>16)*59797<<16),t^=t>>>24,r=(65535&t)*0x5bd1e995+((t>>>16)*59797<<16)^(65535&r)*0x5bd1e995+((r>>>16)*59797<<16);switch(n){case 3:r^=(255&e.charCodeAt(o+2))<<16;case 2:r^=(255&e.charCodeAt(o+1))<<8;case 1:r^=255&e.charCodeAt(o),r=(65535&r)*0x5bd1e995+((r>>>16)*59797<<16)}return r^=r>>>13,(((r=(65535&r)*0x5bd1e995+((r>>>16)*59797<<16))^r>>>15)>>>0).toString(36)}(a)+c,styles:a,next:o}}var el=!!a.useInsertionEffect&&a.useInsertionEffect,ec=el||function(e){return e()};el||a.useLayoutEffect;var ed=a.createContext("u">typeof HTMLElement?function(e){var t,r,o,n,i,a=e.key;if("css"===a){var l=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(l,function(e){-1!==e.getAttribute("data-emotion").indexOf(" ")&&(document.head.appendChild(e),e.setAttribute("data-s",""))})}var d=e.stylisPlugins||X,b={},S=[];n=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+a+' "]'),function(e){for(var t=e.getAttribute("data-emotion").split(" "),r=1;r<t.length;r++)b[t[r]]=!0;S.push(e)});var z=(r=(t=[U,Y].concat(d,[L,(o=function(e){i.insert(e)},function(e){!e.root&&(e=e.return)&&o(e)})])).length,function(e,o,n,i){for(var a="",s=0;s<r;s++)a+=t[s](e,o,n,i)||"";return a}),O=function(e){var t,r;return I((r=function e(t,r,o,n,i,a,s,l,d){for(var b,S=0,A=0,z=s,O=0,_=0,E=0,M=1,B=1,I=1,L=0,F="",q=i,H=a,G=n,W=F;B;)switch(E=L,L=$()){case 40:if(108!=E&&58==h(W,z-1)){-1!=u(W+=p(P(L),"&","&\f"),"&\f")&&(I=-1);break}case 34:case 39:case 91:W+=P(L);break;case 9:case 10:case 13:case 32:W+=function(e){for(;w=C();)if(w<33)$();else break;return T(e)>2||T(w)>3?"":" "}(E);break;case 92:W+=function(e,t){for(var r;--t&&$()&&!(w<48)&&!(w>102)&&(!(w>57)||!(w<65))&&(!(w>70)||!(w<97)););return r=v+(t<6&&32==C()&&32==$()),f(j,e,r)}(v-1,7);continue;case 47:switch(C()){case 42:case 47:g((b=function(e,t){for(;$();)if(e+w===57)break;else if(e+w===84&&47===C())break;return"/*"+f(j,t,v-1)+"*"+c(47===e?e:$())}($(),v),k(b,r,o,R,c(w),f(b,2,-2),0)),d);break;default:W+="/"}break;case 123*M:l[S++]=m(W)*I;case 125*M:case 59:case 0:switch(L){case 0:case 125:B=0;case 59+A:-1==I&&(W=p(W,/\f/g,"")),_>0&&m(W)-z&&g(_>32?D(W+";",n,o,z-1):D(p(W," ","")+";",n,o,z-2),d);break;case 59:W+=";";default:if(g(G=N(W,r,o,S,A,i,l,F,q=[],H=[],z),a),123===L)if(0===A)e(W,r,G,G,q,a,z,l,H);else switch(99===O&&110===h(W,3)?100:O){case 100:case 108:case 109:case 115:e(t,G,G,n&&g(N(t,G,G,0,0,i,l,F,i,q=[],z),H),i,H,z,l,n?q:H);break;default:e(W,G,G,G,[""],H,0,l,H)}}S=A=_=0,M=I=1,F=W="",z=s;break;case 58:z=1+m(W),_=E;default:if(M<1){if(123==L)--M;else if(125==L&&0==M++&&125==(w=v>0?h(j,--v):0,y--,10===w&&(y=1,x--),w))continue}switch(W+=c(L),L*M){case 38:I=A>0?1:(W+="\f",-1);break;case 44:l[S++]=(m(W)-1)*I,I=1;break;case 64:45===C()&&(W+=P($())),O=C(),A=z=m(F=W+=function(e){for(;!T(C());)$();return f(j,e,v)}(v)),L++;break;case 45:45===E&&2==m(W)&&(M=0)}}return a}("",null,null,null,[""],t=A(t=e),0,[0],t),j="",r),z)},_={key:a,sheet:new s({key:a,container:n,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:b,registered:{},insert:function(e,t,r,o){i=r,O(e?e+"{"+t.styles+"}":t.styles),o&&(_.inserted[t.name]=!0)}};return _.sheet.hydrate(S),_}({key:"css"}):null);ed.Provider;var ep=function(e){return(0,a.forwardRef)(function(t,r){return e(t,(0,a.useContext)(ed),r)})},eu=a.createContext({}),eh={}.hasOwnProperty,ef="__EMOTION_TYPE_PLEASE_DO_NOT_USE__",em=function(e,t){var r={};for(var o in t)eh.call(t,o)&&(r[o]=t[o]);return r[ef]=e,r},eg=function(e){var t=e.cache,r=e.serialized,o=e.isStringTag;return K(t,r,o),ec(function(){return J(t,r,o)}),null},ex=ep(function(e,t,r){var o=e.css;"string"==typeof o&&void 0!==t.registered[o]&&(o=t.registered[o]);var n=e[ef],i=[o],s="";"string"==typeof e.className?s=V(t.registered,i,e.className):null!=e.className&&(s=e.className+" ");var l=es(i,void 0,a.useContext(eu));s+=t.key+"-"+l.name;var c={};for(var d in e)eh.call(e,d)&&"css"!==d&&d!==ef&&(c[d]=e[d]);return c.className=s,r&&(c.ref=r),a.createElement(a.Fragment,null,a.createElement(eg,{cache:t,serialized:l,isStringTag:"string"==typeof n}),a.createElement(n,c))}),ey=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,eb=F(function(e){return ey.test(e)||111===e.charCodeAt(0)&&110===e.charCodeAt(1)&&91>e.charCodeAt(2)}),ev=function(e){return"theme"!==e},ew=function(e){return"string"==typeof e&&e.charCodeAt(0)>96?eb:ev},ej=function(e,t,r){var o;if(t){var n=t.shouldForwardProp;o=e.__emotion_forwardProp&&n?function(t){return e.__emotion_forwardProp(t)&&n(t)}:n}return"function"!=typeof o&&r&&(o=e.__emotion_forwardProp),o},ek=function(e){var t=e.cache,r=e.serialized,o=e.isStringTag;return K(t,r,o),ec(function(){return J(t,r,o)}),null},eS=(function e(t,r){var o,n,s=t.__emotion_real===t,l=s&&t.__emotion_base||t;void 0!==r&&(o=r.label,n=r.target);var c=ej(t,r,s),d=c||ew(l),p=!d("as");return function(){var u=arguments,h=s&&void 0!==t.__emotion_styles?t.__emotion_styles.slice(0):[];if(void 0!==o&&h.push("label:"+o+";"),null==u[0]||void 0===u[0].raw)h.push.apply(h,u);else{var f=u[0];h.push(f[0]);for(var m=u.length,g=1;g<m;g++)h.push(u[g],f[g])}var x=ep(function(e,t,r){var o=p&&e.as||l,i="",s=[],u=e;if(null==e.theme){for(var f in u={},e)u[f]=e[f];u.theme=a.useContext(eu)}"string"==typeof e.className?i=V(t.registered,s,e.className):null!=e.className&&(i=e.className+" ");var m=es(h.concat(s),t.registered,u);i+=t.key+"-"+m.name,void 0!==n&&(i+=" "+n);var g=p&&void 0===c?ew(o):d,x={};for(var y in e)(!p||"as"!==y)&&g(y)&&(x[y]=e[y]);return x.className=i,r&&(x.ref=r),a.createElement(a.Fragment,null,a.createElement(ek,{cache:t,serialized:m,isStringTag:"string"==typeof o}),a.createElement(o,x))});return x.displayName=void 0!==o?o:"Styled("+("string"==typeof l?l:l.displayName||l.name||"Component")+")",x.defaultProps=t.defaultProps,x.__emotion_real=x,x.__emotion_base=l,x.__emotion_styles=h,x.__emotion_forwardProp=c,Object.defineProperty(x,"toString",{value:function(){return"."+n}}),x.withComponent=function(t,o){return e(t,i({},r,o,{shouldForwardProp:ej(x,o,!0)})).apply(void 0,h)},x}}).bind(null);["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"].forEach(function(e){eS[e]=eS(e)});var e$=n.Fragment,eC=function(e,t,r){return eh.call(t,"css")?n.jsx(ex,em(e,t),r):n.jsx(e,t,r)},eT=function(e,t,r){return eh.call(t,"css")?n.jsxs(ex,em(e,t),r):n.jsxs(e,t,r)},eA=function(e,t){var r=arguments;if(null==t||!eh.call(t,"css"))return a.createElement.apply(void 0,r);var o=r.length,n=Array(o);n[0]=ex,n[1]=em(e,t);for(var i=2;i<o;i++)n[i]=r[i];return a.createElement.apply(null,n)};function eP(){for(var e=arguments.length,t=Array(e),r=0;r<e;r++)t[r]=arguments[r];return es(t)}t=eA||(eA={}),r||(r=t.JSX||(t.JSX={}));let ez=({children:e,backgroundColor:t,borderRadius:r,padding:o,shadowColor:i,shadowOffset:a,shadowRadius:s,...l})=>{let c={backgroundColor:"$backgroundTertiary"===t?"#f5f5f5":t,borderRadius:"$16x"===r?"16px":r,padding:"$12x"===o?"48px":o,boxShadow:i?`${a?.width||0}px ${a?.height||0}px ${s||0}px ${i}`:void 0};return(0,n.jsx)("div",{style:c,children:e})},eO=({children:e,tag:t="p",typography:r,color:o,marginBottom:i,...a})=>(0,n.jsx)(t,{style:{color:"$contentPrimary"===o?"#000":"$contentTertiary"===o?"#666":o,marginBottom:"$4x"===i?"16px":"$8x"===i?"32px":i,fontSize:"$subheaderMedium"===r?"20px":"16px",fontWeight:"$subheaderMedium"===r?600:400},children:e}),e_=({placeholder:e="Enter your home address",size:t="medium",onFocus:r,onBlur:o})=>{let[i,s]=(0,a.useState)("");return(0,n.jsx)("form",{onSubmit:e=>{e.preventDefault(),alert(`Address submitted: ${i}`)},style:{width:"100%"},children:(0,n.jsxs)("div",{style:{position:"relative"},children:[(0,n.jsx)("input",{type:"text",value:i,onChange:e=>s(e.target.value),placeholder:e,style:{width:"100%",padding:"small"===t?"12px 16px":"16px 20px",fontSize:"small"===t?"14px":"16px",border:"2px solid #ddd",borderRadius:"8px",outline:"none",transition:"border-color 0.2s"},onFocus:e=>{e.target.style.borderColor="#0066cc",r?.()},onBlur:e=>{e.target.style.borderColor="#ddd",o?.()}}),(0,n.jsx)("button",{type:"submit",style:{position:"absolute",right:"8px",top:"50%",transform:"translateY(-50%)",backgroundColor:"#0066cc",color:"white",border:"none",borderRadius:"6px",padding:"small"===t?"8px 16px":"10px 20px",fontSize:"small"===t?"13px":"14px",fontWeight:600,cursor:"pointer",transition:"background-color 0.2s"},onMouseEnter:e=>e.currentTarget.style.backgroundColor="#0052a3",onMouseLeave:e=>e.currentTarget.style.backgroundColor="#0066cc",children:"Get Offer"})]})})},eR=({title:e="What's your home worth?",subtitle:t="Get a no-obligation cash offer from Opendoor in minutes.",placeholder:r="Enter your home address"})=>{let[o,n]=(0,a.useState)(!1);return eT(e$,{children:[o&&eC("div",{css:eP`
            display: none;
            @media (max-width: 767px) {
              display: block;
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.5);
              z-index: 99;
              animation: fadeIn 0.3s ease-in-out;
            }
            @keyframes fadeIn {
              from {
                opacity: 0;
              }
              to {
                opacity: 1;
              }
            }
          `,onClick:()=>n(!1)}),eC("div",{css:eP`
          /* Desktop: left rail, sticky to top while scrolling through article body */
          grid-column: 1 / 5 !important;
          grid-row: 1 / span 9999;
          position: sticky;
          top: 100px;
          align-self: start;
          z-index: 10;
          height: fit-content;
          padding-right: 32px;

          /* Mobile: fixed at bottom, animates to center when active */
          @media (max-width: 767px) {
            grid-column: 1 / -1 !important;
            grid-row: auto !important;
            position: fixed !important;
            top: auto !important;
            bottom: ${o?"50%":"0"} !important;
            left: 0 !important;
            right: 0 !important;
            padding: ${o?"0 16px":"16px"} !important;
            padding-bottom: ${o?"0":"max(16px, env(safe-area-inset-bottom))"} !important;
            padding-right: ${"16px"} !important;
            transform: ${o?"translateY(50%)":"translateY(0)"};
            transition: all 0.3s ease-in-out;
            z-index: ${o?"100":"10"} !important;
            max-width: ${o?"600px":"100%"};
            margin: 0 auto;
            align-self: auto !important;
            height: auto !important;
          }
        `,children:eC("div",{css:eP`
            @media (max-width: 767px) {
              /* Override box padding on mobile when not active */
              > div {
                padding: ${o?"24px":"12px 16px"} !important;
                border-radius: ${o?"16px":"16px 16px 0 0"} !important;
              }
            }
          `,children:eT(ez,{backgroundColor:"#e3f2fd",borderRadius:"$16x",padding:"$12x",shadowColor:"rgba(0,0,0,0.12)",shadowOffset:{width:0,height:4},shadowRadius:24,children:[e&&eC(eO,{tag:"p",typography:"$subheaderMedium",color:"$contentPrimary",marginBottom:"$4x",css:eP`
              @media (max-width: 767px) {
                display: ${o?"block":"none"};
              }
            `,children:e}),t&&eC(eO,{tag:"p",typography:"$bodyMedium",color:"$contentTertiary",marginBottom:"$8x",css:eP`
              @media (max-width: 767px) {
                display: ${o?"block":"none"};
              }
            `,children:t}),eC(e_,{inputLocation:"article-sticky-address",trackingTaxonomy:"article_sticky_address",placeholder:r,hideLabel:!0,size:"small",onFocus:()=>n(!0),onBlur:()=>n(!1)})]})})})]})},eE=eS.header`
  background: #ffffff;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  width: 100%;
  box-shadow: 0px 3px 40px rgba(68, 89, 109, 0.1);
`,eM=eS.div`
  display: flex;
  padding: 15px 24px;
  justify-content: space-between;
  align-items: center;
  max-width: 1440px;
  margin: 0 auto;
`,eB=eS.div`
  display: flex;
  align-items: center;
  flex: 1;
`,eI=eS.button`
  border: 0;
  height: 27px;
  width: 27px;
  margin-right: 15px;
  cursor: pointer;
  float: left;
  background: transparent
    url('https://images.opendoor.com/source/s3/imgdrop-production/06fcecd57df4411b9f7448f24fbff233.svg?preset=square-2048')
    center no-repeat;
  padding: 0;
`,eL=eS.div`
  @media (max-width: 767px) {
    display: none;
  }
`,eN=eS.nav`
  padding-left: 0;
  margin-bottom: 0;
  list-style: none;
`,eD=eS.ul`
  display: inline-block;
  margin: 0;
  list-style: none;
  padding: 0;
`,eF=eS.li`
  display: inline-block;
  margin: 0 10px;
`,eq=eS.a`
  color: ${e=>e.$active?"#0066cc":"#525975"};
  text-decoration: none;
  font-weight: 500;
  font-size: 15px;

  &:hover {
    color: #0066cc;
  }
`,eH=eS.div`
  flex: 1;
  text-align: right;
`,eG=eS.a`
  color: #333;
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;

  &:hover {
    color: #0066cc;
  }
`,eW=eS.button`
  align-items: center;
  background-color: #ffffff;
  border: 0;
  bottom: 0;
  color: #0066cc;
  display: flex;
  justify-content: center;
  left: 0;
  outline: 0;
  position: absolute;
  top: 0;
  transform: translateX(-100%);
  width: 100%;
  z-index: 1;
  font-weight: 600;

  &:focus {
    text-decoration: underline;
    transform: translateX(0);
  }
`,eU=({activeNav:e="sell"})=>{let[t,r]=(0,a.useState)(!1);return(0,n.jsxs)(eE,{children:[(0,n.jsx)(eW,{onClick:()=>{let e=document.querySelector("main");e&&e.focus()},children:"Skip to main content"}),(0,n.jsxs)(eM,{children:[(0,n.jsxs)(eB,{children:[(0,n.jsx)(eI,{"aria-controls":"nav-menu","aria-expanded":t?"true":"false","aria-haspopup":"true","aria-label":"Navigation menu",onClick:()=>{r(!t)}}),(0,n.jsx)("img",{src:"https://images.opendoor.com/source/s3/imgdrop-production/2024-09-1726263311004-74235.png?preset=square-2048",alt:"Opendoor",height:27})]}),(0,n.jsx)(eL,{children:(0,n.jsx)(eN,{children:(0,n.jsxs)(eD,{children:[(0,n.jsx)(eF,{children:(0,n.jsx)(eq,{href:"/",$active:"sell"===e,children:"Sell"})}),(0,n.jsx)(eF,{children:(0,n.jsx)(eq,{href:"/homes",$active:"buy"===e,children:"Buy"})})]})})}),(0,n.jsx)(eH,{children:(0,n.jsx)(eG,{href:"#",children:"Sign In"})})]})]})},eY=eS.footer`
  padding: 60px 0;
  background: #fff;

  @media (max-width: 767px) {
    padding: 30px;
    padding-bottom: 120px;
  }
`,eX=eS.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 24px;
`,eV=eS.div`
  display: flex;
  justify-content: space-between;

  @media (max-width: 767px) {
    flex-wrap: wrap;
  }
`,eK=eS.div`
  width: 25%;

  @media (max-width: 767px) {
    float: left;
    width: 45%;
    margin-right: 5%;
    text-align: left;
  }
`,eJ=eS.h6`
  text-transform: uppercase;
  margin: 20px 0;
  font-size: 14px;
  color: #1a1a1a;
  font-weight: 600;
`,eZ=eS.ul`
  padding: 0;
  margin: 10px 0 30px 0;
  list-style: none;
`,eQ=eS.li`
  padding: 0;
  margin: 10px 0;
`,e0=eS.a`
  color: #666;
  text-decoration: none;
  font-size: 14px;

  &:hover {
    color: #0066cc;
  }
`,e1=eS.div`
  flex: 1;
  padding: 50px 0;
  text-align: center;

  @media (max-width: 767px) {
    margin: 15px 0;
    padding: 30px 0;
    border-top: 1px solid #dedede;
    border-bottom: 1px solid #dedede;
  }
`,e6=eS.a`
  display: inline-block;
  margin: 0 10px;
`,e2=eS.div`
  color: #666;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 20px;
`,e5=eS.img`
  height: 45px;
  margin-left: auto;

  @media (max-width: 767px) {
    margin-top: 20px;
    height: 35px;
    float: none;
  }
`,e4=eS.p`
  font-size: 12px;
  color: #666;
  margin: 12px 0;
  line-height: 1.6;

  a {
    font-size: 12px;
    text-decoration: underline;
    margin: 12px 0;
    color: #666;

    &:hover {
      color: #0066cc;
    }
  }
`,e3=()=>(0,n.jsx)(eY,{children:(0,n.jsxs)(eX,{children:[(0,n.jsxs)(eV,{children:[(0,n.jsxs)(eK,{children:[(0,n.jsx)(eJ,{children:"Sell your home"}),(0,n.jsxs)(eZ,{children:[(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/",children:"Request an offer"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/reviews",children:"Reviews"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/stories",children:"Stories"})})]}),(0,n.jsx)(eJ,{children:"Buy a home"}),(0,n.jsx)(eZ,{children:(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/homes",children:"Buy"})})}),(0,n.jsx)(eJ,{children:"Partners"}),(0,n.jsxs)(eZ,{children:[(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/vendor-partnerships",children:"Vendors"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/partner/builder",children:"Builder"})})]})]}),(0,n.jsxs)(eK,{style:{display:"none"},children:[(0,n.jsx)(eJ,{children:"Buy and sell"}),(0,n.jsx)(eZ,{children:(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/builder",children:"Builder trade-up"})})}),(0,n.jsx)(eJ,{children:"Agents"}),(0,n.jsxs)(eZ,{children:[(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/agents#alp-buy--form",children:"Make an offer"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/agents",children:"Request an offer"})})]}),(0,n.jsx)(eJ,{children:"Resources"}),(0,n.jsxs)(eZ,{children:[(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/blog",children:"Blog"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/resources",children:"Guides"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/articles/topic/briefs",children:"Briefs"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://help.opendoor.com",children:"Help Center"})})]})]}),(0,n.jsxs)(eK,{children:[(0,n.jsx)(eJ,{children:"About"}),(0,n.jsxs)(eZ,{children:[(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/about",children:"Company"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/jobs",children:"Careers"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/press",children:"Press"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/contact-us",children:"Contact"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://investor.opendoor.com/",children:"Investors"})})]}),(0,n.jsx)(eJ,{children:"Terms & privacy"}),(0,n.jsxs)(eZ,{children:[(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/safety",children:"Trust & Safety"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/terms",children:"Terms of Service"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/privacy",children:"Privacy Policy"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://www.opendoor.com/w/privacy#ccpa",children:"Notice at Collection"})}),(0,n.jsx)(eQ,{children:(0,n.jsx)(e0,{href:"https://opendoor-privacy.relyance.ai/",children:"Do Not Sell My Info"})})]})]}),(0,n.jsxs)(eK,{style:{display:"none"},children:[(0,n.jsx)(eJ,{children:"Download App"}),(0,n.jsx)(e0,{href:"https://play.google.com/store/apps/details?id=com.opendoor.buyerapp&hl=en",style:{marginBottom:"10px",display:"block"},children:(0,n.jsx)("img",{src:"https://images.opendoor.com/source/s3/imgdrop-production/3a52f003f27742f3b4384a3168352335.png?preset=square-2048",alt:"Play store button",width:140,loading:"lazy"})}),(0,n.jsx)(e0,{href:"https://itunes.apple.com/us/app/opendoor-homes-all-day-open/id1143708068?mt=8",style:{marginBottom:"10px",display:"block"},children:(0,n.jsx)("img",{src:"https://images.opendoor.com/source/s3/imgdrop-production/03f8e282af254a80ac28358e640319ab.svg?preset=square-2048",alt:"App store button",width:140,loading:"lazy"})})]})]}),(0,n.jsxs)(e1,{children:[(0,n.jsx)(e6,{href:"https://www.facebook.com/OpendoorHQ",children:(0,n.jsx)("img",{src:"https://images.opendoor.com/source/s3/imgdrop-production/1ac79b6da72048e5ac4e3770a67d9f51.svg?preset=square-2048",alt:"Facebook",width:"25px",height:"25px",loading:"lazy"})}),(0,n.jsx)(e6,{href:"https://twitter.com/Opendoor",children:(0,n.jsx)("img",{src:"https://images.opendoor.com/source/s3/imgdrop-production/f2641428da574ecf908264f2ab31a032.svg?preset=square-2048",alt:"Twitter",width:"25px",height:"25px",loading:"lazy"})}),(0,n.jsx)(e6,{href:"https://www.linkedin.com/company/opendoor-com/",children:(0,n.jsx)("img",{src:"https://images.opendoor.com/source/s3/imgdrop-production/eb24a868176f4dc182c1f3de199481e7.svg?preset=square-2048",alt:"Linkedin",width:"25px",height:"25px",loading:"lazy"})})]}),(0,n.jsx)("div",{style:{textAlign:"center",marginBottom:"40px"},children:(0,n.jsx)("a",{href:"https://www.bbb.org/us/az/tempe/profile/real-estate-services/opendoor-1126-1000060421/#sealclick",target:"_blank",rel:"nofollow noopener noreferrer",children:(0,n.jsx)("img",{src:"https://seal-central-northern-western-arizona.bbb.org/seals/blue-seal-200-42-bbb-1000060421.png",alt:"Opendoor BBB Business Review",style:{display:"block",margin:"auto"},loading:"lazy",width:"200px",height:"50px"})})}),(0,n.jsxs)(e2,{children:["© ",new Date().getFullYear()," Opendoor",(0,n.jsx)(e5,{alt:"Equal Opportunity Housing Logo",src:"https://images.opendoor.com/source/s3/imgdrop-production/2cfd25967a794adabcc97873553da5ab.png?preset=square-2048",loading:"lazy",width:"50px",height:"50px"})]}),(0,n.jsxs)("div",{style:{marginTop:"40px"},children:[(0,n.jsxs)(e4,{children:["Learn more about the"," ",(0,n.jsx)("a",{href:"https://www.opendoor.com/w/terms#brokerages",children:"Opendoor Brokerages"})]}),(0,n.jsxs)(e4,{children:["Opendoor Brokerage LLC and Opendoor Brokerage Inc. hold real estate brokerage"," ",(0,n.jsx)("a",{href:"https://www.opendoor.com/brokerages",children:"licenses"})," in multiple states."]}),(0,n.jsx)(e4,{style:{marginLeft:"36px"},children:"California: Opendoor Brokerage Inc. California DRE# 02061130"})]})]})}),e7=eS.div`
  margin-bottom: 90px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  column-gap: 48px;

  @media (max-width: 767px) {
    flex-direction: column;
    margin-bottom: 48px;
  }
`,e9=eS.div`
  flex-grow: 12;
  flex-shrink: 1;
  flex-basis: 12;
`,e8=eS.p`
  color: #666;
  font-size: 14px;
  margin-bottom: 48px;
  display: flex;
  align-items: center;
  column-gap: 12px;

  a {
    color: #666;
    text-decoration: none;

    &:hover {
      color: #0066cc;
    }
  }
`,te=eS.h1`
  font-size: 48px;
  font-weight: 400;
  line-height: 1.2;
  margin: 0;

  @media (max-width: 767px) {
    font-size: 36px;
  }
`,tt=eS.div`
  padding-left: 144px;

  @media (max-width: 767px) {
    padding-left: 0;
    margin-top: 32px;
  }
`,tr=eS.p`
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
`,to=eS.span`
  color: #666;
  font-size: 16px;
  margin-bottom: 16px;
  display: block;
`,tn=eS.div`
  margin-bottom: 48px;

  @media (max-width: 767px) {
    margin-bottom: 32px;
  }
`,ti=eS.p`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 32px;
  line-height: 1.4;
`,ta=eS.p`
  font-size: 14px;
  font-weight: 600;
  color: #666;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,ts=eS.p`
  font-size: 16px;
  color: #333;
  margin: 0;
`,tl=({title:e="7 Steps to Calculate How Much House You Can Afford",subtitle:t="Understanding your home-buying budget is crucial to making a smart purchase that fits your financial situation and long-term goals.",authorName:r="Opendoor Editorial Team",publishDate:o="February 11, 2026",readingTime:i=8})=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e7,{children:[(0,n.jsxs)(e9,{children:[(0,n.jsxs)(e8,{children:[(0,n.jsx)("a",{href:"/",children:"Home"}),(0,n.jsx)("span",{children:">"}),(0,n.jsx)("a",{href:"/newsroom",children:"Newsroom"}),(0,n.jsx)("span",{children:">"}),(0,n.jsx)("span",{style:{color:"#333"},children:"Home Buying Tips"})]}),(0,n.jsx)(te,{children:e})]}),(0,n.jsxs)(tt,{children:[(0,n.jsxs)(tr,{children:["Reading Time — ",i," minutes"]}),(0,n.jsxs)(to,{children:["Publication date: ",o]})]})]}),(0,n.jsxs)(tn,{children:[(0,n.jsx)(ti,{children:t}),(0,n.jsx)(ta,{children:"Author"}),(0,n.jsx)(ts,{children:r})]})]}),tc=()=>(0,n.jsxs)("div",{style:{marginTop:"60px",padding:"40px",backgroundColor:"#f9f9f9",borderRadius:"12px"},children:[(0,n.jsx)("h3",{style:{fontSize:"24px",fontWeight:"bold",marginBottom:"24px"},children:"Related Articles"}),(0,n.jsx)("div",{style:{display:"grid",gap:"16px"},children:["First-Time Home Buyer Guide","How to Get Pre-Approved for a Mortgage","Understanding Down Payment Requirements"].map((e,t)=>(0,n.jsxs)("a",{href:"#",style:{display:"block",padding:"20px",backgroundColor:"white",borderRadius:"8px",textDecoration:"none",color:"#333",border:"1px solid #e5e5e5",transition:"box-shadow 0.2s"},onMouseEnter:e=>{e.currentTarget.style.boxShadow="0 4px 12px rgba(0,0,0,0.1)"},onMouseLeave:e=>{e.currentTarget.style.boxShadow="none"},children:[(0,n.jsx)("div",{style:{fontSize:"16px",fontWeight:600},children:e}),(0,n.jsx)("div",{style:{fontSize:"13px",color:"#666",marginTop:"8px"},children:"5 min read →"})]},t))})]}),td=eS.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
`,tp=eS.article`
  background-color: #f5f5f5;
  margin-top: ${65}px;
`,tu=eS.div`
  background-color: #ffffff;
  padding: 64px 24px;
  border-bottom-right-radius: 64px;
  border-bottom-left-radius: 64px;
`,th=eS.div`
  max-width: ${1440}px;
  margin: 0 auto;
  width: 100%;

  @media (min-width: 768px) {
    padding: 0 80px;
  }

  @media (min-width: 1024px) {
    padding: 0 128px;
  }
`,tf=eS.div`
  width: 100%;
  max-width: ${1440}px;
  padding: 64px 24px;
  margin: auto;

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  > p,
  > ul,
  > ol,
  > blockquote,
  > hr,
  > table {
    grid-column: 5 / -2;
    margin-bottom: 0;
  }

  > h1,
  > h2,
  > h3,
  > h4 {
    grid-column: 5 / -2;
    margin-bottom: 0;
    font-weight: 400;
  }

  > p b, > p strong {
    font-weight: 500;
  }

  > div {
    grid-column: 1 / -1;
    margin-bottom: 0;
  }

  > * + * {
    margin-top: 48px !important;
  }

  > h1 + *,
  > h2 + *,
  > h3 + *,
  > h4 + *,
  > * + h1,
  > * + h2,
  > * + h3,
  > * + h4 {
    margin-top: 96px !important;
  }

  hr {
    background-color: #e5e5e5;
    border: none;
    grid-column: 2 / -2;
    height: 1px;
    margin-inline: auto;
    width: 100%;
  }

  /* Article body typography */
  p {
    font-size: 18px;
    line-height: 1.7;
    color: #333;
  }

  h2 {
    font-size: 32px;
    color: #1a1a1a;
    line-height: 1.3;
  }

  h3 {
    font-size: 24px;
    color: #1a1a1a;
    line-height: 1.4;
  }

  ul, ol {
    padding-left: 24px;
    font-size: 16px;
    line-height: 1.8;
    color: #444;

    li {
      margin-bottom: 12px;
    }
  }
`,tm=eS.div`
  grid-column: 5 / -2 !important;
  background-color: #f0f7ff;
  padding: 24px;
  border-radius: 8px;
  border-left: 4px solid #0066cc;
  margin-top: 48px !important;

  strong {
    color: #0066cc;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    display: block;
    margin-bottom: 12px;
  }

  p {
    margin: 0;
    line-height: 1.6;
    color: #333;
    font-size: 15px;
  }
`,tg=eS.div`
  grid-column: 5 / -2 !important;
  background-color: #fff9e6;
  padding: 24px;
  border-radius: 8px;
  margin-top: 48px !important;

  h4 {
    font-weight: 600;
    margin-bottom: 12px;
    color: #1a1a1a;
    font-size: 16px;
  }

  p {
    font-size: 15px;
    line-height: 1.6;
    color: #444;
    margin: 0;
  }
`;function tx(){return(0,n.jsxs)(td,{children:[(0,n.jsx)(eU,{activeNav:"sell"}),(0,n.jsxs)(tp,{children:[(0,n.jsx)(tu,{children:(0,n.jsx)(th,{children:(0,n.jsx)(tl,{})})}),(0,n.jsxs)(tf,{children:[(0,n.jsx)(eR,{title:"What's your home worth?",subtitle:"Get a no-obligation cash offer from Opendoor in minutes.",placeholder:"Enter your home address"}),(0,n.jsx)("p",{children:"Buying a home is one of the biggest financial decisions you'll ever make. Understanding how much house you can afford is crucial to making a smart purchase that fits your budget and lifestyle. This guide will walk you through seven essential steps to calculate your home-buying budget."}),(0,n.jsx)("p",{children:"Whether you're a first-time homebuyer or looking to upgrade, these steps will help you determine a realistic price range and avoid overextending yourself financially."}),(0,n.jsx)("h2",{children:"Step 1: Calculate Your Gross Monthly Income"}),(0,n.jsx)("p",{children:"Your gross monthly income is the total amount you earn before taxes and deductions. This includes your salary, bonuses, commissions, and any other regular income sources."}),(0,n.jsx)("p",{children:"To calculate this, add up all your income sources and divide by 12 if you're working with annual figures. Lenders use this number as a baseline to determine how much you can borrow."}),(0,n.jsxs)(tm,{children:[(0,n.jsx)("strong",{children:"Pro Tip"}),(0,n.jsx)("p",{children:"Include all sources of stable income, but be conservative. Lenders want to see consistent earnings over time."})]}),(0,n.jsx)("h2",{children:"Step 2: Review Your Credit Score"}),(0,n.jsx)("p",{children:"Your credit score plays a significant role in determining your mortgage interest rate. A higher score typically means lower interest rates, which can save you thousands over the life of your loan."}),(0,n.jsx)("p",{children:"Check your credit report for errors and work on improving your score if needed. Aim for a score of 740 or higher to qualify for the best rates."}),(0,n.jsxs)("ul",{children:[(0,n.jsx)("li",{children:"Excellent (740+): Best rates available"}),(0,n.jsx)("li",{children:"Good (700-739): Competitive rates"}),(0,n.jsx)("li",{children:"Fair (650-699): Higher rates, still eligible"}),(0,n.jsx)("li",{children:"Poor (below 650): May need FHA or specialized loans"})]}),(0,n.jsx)("h2",{children:"Step 3: Calculate Your Debt-to-Income Ratio"}),(0,n.jsx)("p",{children:"Your debt-to-income (DTI) ratio is calculated by dividing your monthly debt payments by your gross monthly income. Most lenders prefer a DTI ratio of 43% or lower."}),(0,n.jsx)("p",{children:"This includes car loans, student loans, credit card payments, and any other recurring debt obligations. The lower your DTI, the more house you can typically afford."}),(0,n.jsxs)(tg,{children:[(0,n.jsx)("h4",{children:"DTI Example Calculation:"}),(0,n.jsxs)("p",{children:["Monthly debt: $1,500",(0,n.jsx)("br",{}),"Gross monthly income: $5,000",(0,n.jsx)("br",{}),"DTI: $1,500 ÷ $5,000 = 30% ✅"]})]}),(0,n.jsx)("h2",{children:"Step 4: Determine Your Down Payment"}),(0,n.jsx)("p",{children:"The size of your down payment affects both your monthly mortgage payment and the interest rate you'll receive. While 20% is traditional, many buyers put down less."}),(0,n.jsx)("p",{children:"However, putting down less than 20% typically requires private mortgage insurance (PMI), which adds to your monthly costs. Save as much as you can for a down payment to reduce your overall borrowing costs."}),(0,n.jsx)("h2",{children:"Step 5: Factor in Additional Homeownership Costs"}),(0,n.jsx)("p",{children:"Beyond your mortgage payment, homeownership comes with additional costs like property taxes, homeowners insurance, HOA fees, maintenance, and utilities."}),(0,n.jsx)("p",{children:"A general rule of thumb is to budget 1-2% of your home's value annually for maintenance and repairs. Don't forget to account for these ongoing expenses when calculating affordability."}),(0,n.jsx)("h2",{children:"Step 6: Use the 28/36 Rule"}),(0,n.jsx)("p",{children:"The 28/36 rule suggests that you should spend no more than 28% of your gross monthly income on housing costs and no more than 36% on total debt."}),(0,n.jsx)("p",{children:'This conservative guideline helps ensure you don\'t become "house poor" and still have enough left over for savings, retirement, and enjoying life.'}),(0,n.jsx)("h2",{children:"Step 7: Get Pre-Approved"}),(0,n.jsx)("p",{children:"Once you've calculated your budget, get pre-approved by a lender. This gives you a clear picture of how much you can borrow and shows sellers you're a serious buyer."}),(0,n.jsx)("p",{children:"Pre-approval involves a thorough review of your finances and typically takes a few days. It's an essential step before you start house hunting in earnest."}),(0,n.jsx)("hr",{}),(0,n.jsx)("h2",{children:"Conclusion"}),(0,n.jsx)("p",{children:"Calculating how much house you can afford requires careful consideration of your income, debts, savings, and lifestyle goals. By following these seven steps, you'll be well-prepared to make an informed decision."}),(0,n.jsx)("p",{children:"Remember, just because you can afford a certain price doesn't mean you should stretch your budget to the limit. Leave room for unexpected expenses and future financial goals."}),(0,n.jsx)("div",{children:(0,n.jsx)(tc,{})})]})]}),(0,n.jsx)(e3,{})]})}e.s(["default",()=>tx],58012)}]);