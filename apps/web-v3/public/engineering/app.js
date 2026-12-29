(()=>{function hr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Lp(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var Qn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},oo={duration:.5,overwrite:!1,delay:0},Jh,vn,Bt,Mi=1e8,yt=1/Mi,Gh=Math.PI*2,F1=Gh/4,O1=0,Dp=Math.sqrt,B1=Math.cos,z1=Math.sin,un=function(e){return typeof e=="string"},Yt=function(e){return typeof e=="function"},dr=function(e){return typeof e=="number"},Nl=function(e){return typeof e>"u"},Yi=function(e){return typeof e=="object"},Kn=function(e){return e!==!1},$h=function(){return typeof window<"u"},bl=function(e){return Yt(e)||un(e)},Np=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},An=Array.isArray,k1=/random\([^)]+\)/g,G1=/,\s*/g,Tp=/(?:-?\.?\d|\.)+/gi,Kh=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,gs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Nh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Qh=/[+-]=-?[.\d]+/,V1=/[^,'"\[\]\s]+/gi,H1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Gt,Xi,Vh,jh,oi={},Al={},Up,Fp=function(e){return(Al=ia(e,oi))&&Rn},Ul=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},lo=function(e,t){return!t&&console.warn(e)},Op=function(e,t){return e&&(oi[e]=t)&&Al&&(Al[e]=t)||oi},co=function(){return 0},W1={suppressEvents:!0,isStart:!0,kill:!1},Tl={suppressEvents:!0,kill:!1},X1={suppressEvents:!0},ef={},Br=[],Hh={},Bp,Jn={},Uh={},wp=30,wl=[],tf="",nf=function(e){var t=e[0],n,i;if(Yi(t)||Yt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=wl.length;i--&&!wl[i].targetTest(t););n=wl[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new of(e[i],n)))||e.splice(i,1);return e},zr=function(e){return e._gsap||nf(Si(e))[0]._gsap},rf=function(e,t,n){return(n=e[t])&&Yt(n)?e[t]():Nl(n)&&e.getAttribute&&e.getAttribute(t)||n},On=function(e,t){return(e=e.split(",")).forEach(t)||e},Zt=function(e){return Math.round(e*1e5)/1e5||0},kt=function(e){return Math.round(e*1e7)/1e7||0},_s=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},q1=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Rl=function(){var e=Br.length,t=Br.slice(0),n,i;for(Hh={},Br.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},sf=function(e){return!!(e._initted||e._startAt||e.add)},zp=function(e,t,n,i){Br.length&&!vn&&Rl(),e.render(t,n,i||!!(vn&&t<0&&sf(e))),Br.length&&!vn&&Rl()},kp=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(V1).length<2?t:un(e)?e.trim():e},Gp=function(e){return e},li=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Y1=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ia=function(e,t){for(var n in t)e[n]=t[n];return e},Ep=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Yi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Cl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},ro=function(e){var t=e.parent||Gt,n=e.keyframes?Y1(An(e.keyframes)):li;if(Kn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Z1=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Vp=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},Fl=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},kr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ds=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},J1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Wh=function(e,t,n,i){return e._startAt&&(vn?e._startAt.revert(Tl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},$1=function r(e){return!e||e._ts&&r(e.parent)},Ap=function(e){return e._repeat?ra(e._tTime,e=e.duration()+e._rDelay)*e:0},ra=function(e,t){var n=Math.floor(e=kt(e/t));return e&&n===e?n-1:n},Pl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ol=function(e){return e._end=kt(e._start+(e._tDur/Math.abs(e._ts||e._rts||yt)||0))},Bl=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=kt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ol(e),n._dirty||ds(n,e)),e},Hp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Pl(e.rawTime(),t),(!t._dur||po(0,t.totalDuration(),n)-t._tTime>yt)&&t.render(n,!0)),ds(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-yt}},qi=function(e,t,n,i){return t.parent&&kr(t),t._start=kt((dr(n)?n:!n&&Il(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Gt?yi(e,n,t):e._time)+t._delay),t._end=kt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Vp(e,t,"_first","_last",e._sort?"_start":0),Il(t)||(e._recent=t),i||Hp(e,t),e._ts<0&&Bl(e,e._tTime),e},Wp=function(e,t){return(oi.ScrollTrigger||Ul("scrollTrigger",t))&&oi.ScrollTrigger.create(t,e)},Xp=function(e,t,n,i,s){if(uf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!vn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Bp!==$n.frame)return Br.push(e),e._lazy=[s,i],1},K1=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Il=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Q1=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&K1(e)&&!(!e._initted&&Il(e))||(e._ts<0||e._dp._ts<0)&&!Il(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=po(0,e._tDur,t),u=ra(l,o),e._yoyo&&u&1&&(a=1-a),u!==ra(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||vn||i||e._zTime===yt||!t&&e._zTime){if(!e._initted&&Xp(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?yt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Wh(e,t,n,!0),e._onUpdate&&!n&&ai(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ai(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&kr(e,1),!n&&!vn&&(ai(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},j1=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},sa=function(e,t,n,i){var s=e._repeat,a=kt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:kt(a*(s+1)+e._rDelay*s):a,o>0&&!i&&Bl(e,e._tTime=e._tDur*o),e.parent&&Ol(e),n||ds(e.parent,e),e},Rp=function(e){return e instanceof En?ds(e):sa(e,e._dur)},e_={_start:0,endTime:co,totalDuration:co},yi=function r(e,t,n){var i=e.labels,s=e._recent||e_,a=e.duration()>=Mi?s.endTime(!1):e._dur,o,l,c;return un(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(An(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},so=function(e,t,n){var i=dr(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Kn(l.vars.inherit)&&l.parent;a.immediateRender=Kn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new $t(t[0],a,t[s+1])},Gr=function(e,t){return e||e===0?t(e):t},po=function(e,t,n){return n<e?e:n>t?t:n},yn=function(e,t){return!un(e)||!(t=H1.exec(e))?"":t[1]},t_=function(e,t,n){return Gr(n,function(i){return po(e,t,i)})},Xh=[].slice,qp=function(e,t){return e&&Yi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Yi(e[0]))&&!e.nodeType&&e!==Xi},n_=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return un(i)&&!t||qp(i,1)?(s=n).push.apply(s,Si(i)):n.push(i)})||n},Si=function(e,t,n){return Bt&&!t&&Bt.selector?Bt.selector(e):un(e)&&!n&&(Vh||!aa())?Xh.call((t||jh).querySelectorAll(e),0):An(e)?n_(e,n):qp(e)?Xh.call(e,0):e?[e]:[]},qh=function(e){return e=Si(e)[0]||lo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Si(t,n.querySelectorAll?n:n===e?lo("Invalid scope")||jh.createElement("div"):e)}},Yp=function(e){return e.sort(function(){return .5-Math.random()})},Zp=function(e){if(Yt(e))return e;var t=Yi(e)?e:{each:e},n=ps(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return un(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(f,h,p){var x=(p||t).length,m=a[x],g,v,T,y,S,M,_,b,C;if(!m){if(C=t.grid==="auto"?0:(t.grid||[1,Mi])[1],!C){for(_=-Mi;_<(_=p[C++].getBoundingClientRect().left)&&C<x;);C<x&&C--}for(m=a[x]=[],g=l?Math.min(C,x)*u-.5:i%C,v=C===Mi?0:l?x*d/C-.5:i/C|0,_=0,b=Mi,M=0;M<x;M++)T=M%C-g,y=v-(M/C|0),m[M]=S=c?Math.abs(c==="y"?y:T):Dp(T*T+y*y),S>_&&(_=S),S<b&&(b=S);i==="random"&&Yp(m),m.max=_-b,m.min=b,m.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(C>x?x-1:c?c==="y"?x/C:C:Math.max(C,x/C))||0)*(i==="edges"?-1:1),m.b=x<0?s-x:s,m.u=yn(t.amount||t.each)||0,n=n&&x<0?m_(n):n}return x=(m[f]-m.min)/m.max||0,kt(m.b+(n?n(x):x)*m.v)+m.u}},Yh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=kt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(dr(n)?0:yn(n))}},Jp=function(e,t){var n=An(e),i,s;return!n&&Yi(e)&&(i=n=e.radius||Mi,e.values?(e=Si(e.values),(s=!dr(e[0]))&&(i*=i)):e=Yh(e.increment)),Gr(t,n?Yt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Mi,u=0,d=e.length,f,h;d--;)s?(f=e[d].x-o,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-o),f<c&&(c=f,u=d);return u=!i||c<=i?e[u]:a,s||u===a||dr(a)?u:u+yn(a)}:Yh(e))},$p=function(e,t,n,i){return Gr(An(e)?!t:n===!0?!!(n=0):!i,function(){return An(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},i_=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},r_=function(e,t){return function(n){return e(parseFloat(n))+(t||yn(n))}},s_=function(e,t,n){return Qp(e,t,0,1,n)},Kp=function(e,t,n){return Gr(n,function(i){return e[~~t(i)]})},a_=function r(e,t,n){var i=t-e;return An(e)?Kp(e,r(0,e.length),t):Gr(n,function(s){return(i+(s-e)%i)%i+e})},o_=function r(e,t,n){var i=t-e,s=i*2;return An(e)?Kp(e,r(0,e.length-1),t):Gr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},oa=function(e){return e.replace(k1,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(G1);return $p(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Qp=function(e,t,n,i,s){var a=t-e,o=i-n;return Gr(s,function(l){return n+((l-e)/a*o||0)})},l_=function r(e,t,n,i){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=un(e),o={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(An(e)&&!An(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(p){p*=d;var x=Math.min(f,~~p);return u[x](p-x)},n=t}else i||(e=ia(An(e)?[]:{},e));if(!u){for(l in t)lf.call(o,e,l,"get",t[l]);s=function(p){return df(p,o)||(a?e.p:e)}}}return Gr(n,s)},Cp=function(e,t,n){var i=e.labels,s=Mi,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},ai=function(e,t,n){var i=e.vars,s=i[t],a=Bt,o=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Br.length&&Rl(),o&&(Bt=o),u=l?s.apply(c,l):s.call(c),Bt=a,u},no=function(e){return kr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!vn),e.progress()<1&&ai(e,"onInterrupt"),e},na,jp=[],em=function(e){if(e)if(e=!e.name&&e.default||e,$h()||e.headless){var t=e.name,n=Yt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:co,render:df,add:lf,kill:w_,modifier:T_,rawVars:0},a={targetTest:0,get:0,getSetter:zl,aliases:{},register:0};if(aa(),e!==i){if(Jn[t])return;li(i,li(Cl(e,s),a)),ia(i.prototype,ia(s,Cl(e,a))),Jn[i.prop=t]=i,e.targetTest&&(wl.push(i),ef[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Op(t,i),e.register&&e.register(Rn,i,Bn)}else jp.push(e)},Tt=255,io={aqua:[0,Tt,Tt],lime:[0,Tt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Tt],navy:[0,0,128],white:[Tt,Tt,Tt],olive:[128,128,0],yellow:[Tt,Tt,0],orange:[Tt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Tt,0,0],pink:[Tt,192,203],cyan:[0,Tt,Tt],transparent:[Tt,Tt,Tt,0]},Fh=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Tt+.5|0},tm=function(e,t,n){var i=e?dr(e)?[e>>16,e>>8&Tt,e&Tt]:0:io.black,s,a,o,l,c,u,d,f,h,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),io[e])i=io[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Tt,i&Tt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Tt,e&Tt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(Tp),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=Fh(l+1/3,s,a),i[1]=Fh(l,s,a),i[2]=Fh(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(Kh),n&&i.length<4&&(i[3]=1),i}else i=e.match(Tp)||io.transparent;i=i.map(Number)}return t&&!p&&(s=i[0]/Tt,a=i[1]/Tt,o=i[2]/Tt,d=Math.max(s,a,o),f=Math.min(s,a,o),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(a-o)/h+(a<o?6:0):d===a?(o-s)/h+2:(s-a)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},nm=function(e){var t=[],n=[],i=-1;return e.split(fr).forEach(function(s){var a=s.match(gs)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},Pp=function(e,t,n){var i="",s=(e+i).match(fr),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(f){return(f=tm(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=nm(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(fr,"1").split(gs),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(fr),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},fr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in io)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),c_=/hsl[a]?\(/,af=function(e){var t=e.join(" "),n;if(fr.lastIndex=0,fr.test(t))return n=c_.test(t),e[1]=Pp(e[1],n),e[0]=Pp(e[0],n,nm(e[1])),!0},uo,$n=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,d,f,h,p=function x(m){var g=r()-i,v=m===!0,T,y,S,M;if((g>e||g<0)&&(n+=g-t),i+=g,S=i-n,T=S-a,(T>0||v)&&(M=++d.frame,f=S-d.time*1e3,d.time=S=S/1e3,a+=T+(T>=s?0:s-T),y=1),v||(l=c(x)),y)for(h=0;h<o.length;h++)o[h](S,f,M,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){Up&&(!Vh&&$h()&&(Xi=Vh=window,jh=Xi.document||{},oi.gsap=Rn,(Xi.gsapVersions||(Xi.gsapVersions=[])).push(Rn.version),Fp(Al||Xi.GreenSockGlobals||!Xi.gsap&&Xi||{}),jp.forEach(em)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,a-d.time*1e3+1|0)},uo=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),uo=0,c=co},lagSmoothing:function(m,g){e=m||1/0,t=Math.min(g||33,e)},fps:function(m){s=1e3/(m||240),a=d.time*1e3+s},add:function(m,g,v){var T=g?function(y,S,M,_){m(y,S,M,_),d.remove(T)}:m;return d.remove(m),o[v?"unshift":"push"](T),aa(),T},remove:function(m,g){~(g=o.indexOf(m))&&o.splice(g,1)&&h>=g&&h--},_listeners:o},d})(),aa=function(){return!uo&&$n.wake()},ct={},u_=/^[\d.\-M][\d.\-,\s]/,h_=/["']/g,f_=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(h_,"").trim():+c,i=l.substr(o+1).trim();return t},d_=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},p_=function(e){var t=(e+"").split("("),n=ct[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[f_(t[1])]:d_(e).split(",").map(kp)):ct._CE&&u_.test(e)?ct._CE("",e):n},m_=function(e){return function(t){return 1-e(1-t)}},ps=function(e,t){return e&&(Yt(e)?e:ct[e]||p_(e))||t},xs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return On(e,function(o){ct[o]=oi[o]=s,ct[a=o.toLowerCase()]=n;for(var l in s)ct[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ct[o+"."+l]=s[l]}),s},im=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Oh=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Gh*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*z1((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:im(o);return s=Gh/s,l.config=function(c,u){return r(e,c,u)},l},Bh=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:im(n);return i.config=function(s){return r(e,s)},i};On("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;xs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ct.Linear.easeNone=ct.none=ct.Linear.easeIn;xs("Elastic",Oh("in"),Oh("out"),Oh());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};xs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);xs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});xs("Circ",function(r){return-(Dp(1-r*r)-1)});xs("Sine",function(r){return r===1?1:-B1(r*F1)+1});xs("Back",Bh("in"),Bh("out"),Bh());ct.SteppedEase=ct.steps=oi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-yt;return function(o){return((i*po(0,a,o)|0)+s)*n}}};oo.ease=ct["quad.out"];On("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return tf+=r+","+r+"Params,"});var of=function(e,t){this.id=O1++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:rf,this.set=t?t.getSetter:zl},ho=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,sa(this,+t.duration,1,1),this.data=t.data,Bt&&(this._ctx=Bt,Bt.data.push(this)),uo||$n.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,sa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(aa(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Bl(this,n),!s._dp||s.parent||Hp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&qi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===yt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),zp(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ap(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ap(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ra(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-yt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Pl(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-yt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(po(-Math.abs(this._delay),o,s),i!==!1),Ol(this),J1(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{aa(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==yt,a;if(s)for(this._tTime-=yt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+yt){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=kt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&qi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Kn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Pl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=X1);var i=vn;return vn=n,sf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),vn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Rp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Rp(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(yi(this,n),Kn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Kn(i)),this._dur||(this._zTime=-yt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-yt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-yt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-yt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Yt(n)?n:Gp,l=function(){var u=i.then;i.then=null,s&&s(),Yt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){no(this)},r})();li(ho.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-yt,_prom:0,_ps:!1,_rts:1});var En=(function(r){Lp(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Kn(n.sortChildren),Gt&&qi(n.parent||Gt,hr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Wp(hr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return so(0,arguments,this),this},t.from=function(i,s,a){return so(1,arguments,this),this},t.fromTo=function(i,s,a,o){return so(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,ro(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new $t(i,s,yi(this,a),1),this},t.call=function(i,s,a){return qi(this,$t.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new $t(i,a,yi(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,ro(a).immediateRender=Kn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},t.staggerFromTo=function(i,s,a,o,l,c,u,d){return o.startAt=a,ro(o).immediateRender=Kn(o.immediateRender),this.staggerTo(i,s,o,l,c,u,d)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:kt(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,p,x,m,g,v,T,y,S,M,_;if(this!==Gt&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),f=u,y=this._start,T=this._ts,g=!T,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(M=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,a);if(f=kt(u%m),u===l?(x=this._repeat,f=c):(S=kt(u/m),x=~~S,x&&x===S&&(f=c,x--),f>c&&(f=c)),S=ra(this._tTime,m),!o&&this._tTime&&S!==x&&this._tTime-S*m-this._dur<=0&&(S=x),M&&x&1&&(f=c-f,_=1),x!==S&&!this._lock){var b=M&&S&1,C=b===(M&&x&1);if(x<S&&(b=!b),o=b?0:u%c?c:u,this._lock=1,this.render(o||(_?0:kt(x*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ai(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,S=x),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=b?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=j1(this,kt(o),kt(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!S&&(ai(this,"onStart"),this._tTime!==u))return this;if(f>=o&&i>=0)for(h=this._first;h;){if(p=h._next,(h._act||f>=h._start)&&h._ts&&v!==h){if(h.parent!==this)return this.render(i,s,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,a),f!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=-yt);break}}h=p}else{h=this._last;for(var A=i<0?i:f;h;){if(p=h._prev,(h._act||A<=h._end)&&h._ts&&v!==h){if(h.parent!==this)return this.render(i,s,a);if(h.render(h._ts>0?(A-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(A-h._start)*h._ts,s,a||vn&&sf(h)),f!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=A?-yt:yt);break}}h=p}}if(v&&!s&&(this.pause(),v.render(f>=o?0:-yt)._zTime=f>=o?1:-1,this._ts))return this._start=y,Ol(this),this.render(i,s,a);this._onUpdate&&!s&&ai(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(y===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&kr(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(ai(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(dr(s)||(s=yi(this,s,i)),!(i instanceof ho)){if(An(i))return i.forEach(function(o){return a.add(o,s)}),this;if(un(i))return this.addLabel(i,s);if(Yt(i))i=$t.delayedCall(0,i);else return this}return this!==i?qi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Mi);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof $t?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return un(i)?this.removeLabel(i):Yt(i)?this.killTweensOf(i):(i.parent===this&&Fl(this,i),i===this._recent&&(this._recent=this._last),ds(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=kt($n.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=yi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=$t.delayedCall(0,s||co,a);return o.data="isPause",this._hasPause=1,qi(this,o,yi(this,i))},t.removePause=function(i){var s=this._first;for(i=yi(this,i);s;)s._start===i&&s.data==="isPause"&&kr(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Or!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=Si(i),l=this._first,c=dr(s),u;l;)l instanceof $t?q1(l._targets,o)&&(c?(!Or||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=yi(a,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,p=$t.to(a,li({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||yt,onStart:function(){if(a.pause(),!h){var m=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&sa(p,m,0,1).render(p._time,!0,!0),h=1}u&&u.apply(p,d||[])}},s));return f?p.render(0):p},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,li({startAt:{time:yi(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Cp(this,yi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Cp(this,yi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+yt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=kt(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return ds(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ds(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=Mi,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,qi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=kt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;sa(a,a===Gt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Gt._ts&&(zp(Gt,Pl(i,Gt)),Bp=$n.frame),$n.frame>=wp){wp+=Qn.autoSleep||120;var s=Gt._first;if((!s||!s._ts)&&Qn.autoSleep&&$n._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||$n.sleep()}}},e})(ho);li(En.prototype,{_lock:0,_hasPause:0,_forcing:0});var g_=function(e,t,n,i,s,a,o){var l=new Bn(this._pt,e,t,0,1,ff,null,s),c=0,u=0,d,f,h,p,x,m,g,v;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=oa(i)),a&&(v=[n,i],a(v,e,t),n=v[0],i=v[1]),f=n.match(Nh)||[];d=Nh.exec(i);)p=d[0],x=i.substring(c,d.index),h?h=(h+1)%5:x.substr(-5)==="rgba("&&(h=1),p!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:m,c:p.charAt(1)==="="?_s(m,p)-m:parseFloat(p)-m,m:h&&h<4?Math.round:0},c=Nh.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Qh.test(i)||g)&&(l.e=0),this._pt=l,l},lf=function(e,t,n,i,s,a,o,l,c,u){Yt(i)&&(i=i(s||0,e,a));var d=e[t],f=n!=="get"?n:Yt(d)?c?e[t.indexOf("set")||!Yt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,h=Yt(d)?c?M_:sm:hf,p;if(un(i)&&(~i.indexOf("random(")&&(i=oa(i)),i.charAt(1)==="="&&(p=_s(f,i)+(yn(f)||0),(p||p===0)&&(i=p))),!u||f!==i||Zh)return!isNaN(f*i)&&i!==""?(p=new Bn(this._pt,e,t,+f||0,i-(f||0),typeof d=="boolean"?b_:am,0,h),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!d&&!(t in e)&&Ul(t,i),g_.call(this,e,t,f,i,h,l||Qn.stringFilter,c))},__=function(e,t,n,i,s){if(Yt(e)&&(e=ao(e,s,t,n,i)),!Yi(e)||e.style&&e.nodeType||An(e)||Np(e))return un(e)?ao(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=ao(e[o],s,t,n,i);return a},cf=function(e,t,n,i,s,a){var o,l,c,u;if(Jn[e]&&(o=new Jn[e]).init(s,o.rawVars?t[e]:__(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Bn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==na))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Or,Zh,uf=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,p=e._dur,x=e._startAt,m=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:m,T=e._overwrite==="auto"&&!Jh,y=e.timeline,S=i.easeReverse||d,M,_,b,C,A,L,N,D,B,V,q,O,Z;if(y&&(!f||!s)&&(s="none"),e._ease=ps(s,oo.ease),e._rEase=S&&(ps(S)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||f&&!i.stagger){if(D=m[0]?zr(m[0]).harness:0,O=D&&i[D.prop],M=Cl(i,ef),x&&(x._zTime<0&&x.progress(1),t<0&&u&&o&&!h?x.render(-1,!0):x.revert(u&&p?Tl:W1),x._lazy=0),a){if(kr(e._startAt=$t.set(m,li({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!x&&Kn(l),startAt:null,delay:0,onUpdate:c&&function(){return ai(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(vn||!o&&!h)&&e._startAt.revert(Tl),o&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!x){if(t&&(o=!1),b=li({overwrite:!1,data:"isFromStart",lazy:o&&!x&&Kn(l),immediateRender:o,stagger:0,parent:g},M),O&&(b[D.prop]=O),kr(e._startAt=$t.set(m,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(vn?e._startAt.revert(Tl):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,yt,yt);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&Kn(l)||l&&!p,_=0;_<m.length;_++){if(A=m[_],N=A._gsap||nf(m)[_]._gsap,e._ptLookup[_]=V={},Hh[N.id]&&Br.length&&Rl(),q=v===m?_:v.indexOf(A),D&&(B=new D).init(A,O||M,e,q,v)!==!1&&(e._pt=C=new Bn(e._pt,A,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(H){V[H]=C}),B.priority&&(L=1)),!D||O)for(b in M)Jn[b]&&(B=cf(b,M,e,q,A,v))?B.priority&&(L=1):V[b]=C=lf.call(e,A,b,"get",M[b],q,v,0,i.stringFilter);e._op&&e._op[_]&&e.kill(A,e._op[_]),T&&e._pt&&(Or=e,Gt.killTweensOf(A,V,e.globalTime(t)),Z=!e.parent,Or=0),e._pt&&l&&(Hh[N.id]=1)}L&&pf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Z,f&&t<=0&&y.render(Mi,!0,!0)},x_=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,h;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(u=f[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Zh=1,e.vars[t]="+=0",uf(e,o),Zh=0,l?lo(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=Zt(n)+yn(d.e)),d.b&&(d.b=u.s+yn(d.b))},v_=function(e,t){var n=e[0]?zr(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=ia({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},y_=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(An(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},ao=function(e,t,n,i,s){return Yt(e)?e.call(t,n,i,s):un(e)&&~e.indexOf("random(")?oa(e):e},Ll=tf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",rm={};On(Ll+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return rm[r]=1});Ll=Ll.split(",");var $t=(function(r){Lp(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:ro(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,p=l.keyframes,x=l.defaults,m=l.scrollTrigger,g=i.parent||Gt,v=(An(n)||Np(n)?dr(n[0]):"length"in i)?[n]:Si(n),T,y,S,M,_,b,C,A;if(o._targets=v.length?nf(v):lo("GSAP target "+n+" not found. https://gsap.com",!Qn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,p||f||bl(c)||bl(u)){i=o.vars;var L=i.easeReverse||i.yoyoEase;if(T=o.timeline=new En({data:"nested",defaults:x||{},targets:g&&g.data==="nested"?g.vars.targets:v}),T.kill(),T.parent=T._dp=hr(o),T._start=0,f||bl(c)||bl(u)){if(M=v.length,C=f&&Zp(f),Yi(f))for(_ in f)~Ll.indexOf(_)&&(A||(A={}),A[_]=f[_]);for(y=0;y<M;y++)S=Cl(i,rm),S.stagger=0,L&&(S.easeReverse=L),A&&ia(S,A),b=v[y],S.duration=+ao(c,hr(o),y,b,v),S.delay=(+ao(u,hr(o),y,b,v)||0)-o._delay,!f&&M===1&&S.delay&&(o._delay=u=S.delay,o._start+=u,S.delay=0),T.to(b,S,C?C(y,b,v):0),T._ease=ct.none;T.duration()?c=u=0:o.timeline=0}else if(p){ro(li(T.vars.defaults,{ease:"none"})),T._ease=ps(p.ease||i.ease||"none");var N=0,D,B,V;if(An(p))p.forEach(function(q){return T.to(v,q,">")}),T.duration();else{S={};for(_ in p)_==="ease"||_==="easeEach"||y_(_,p[_],S,p.easeEach);for(_ in S)for(D=S[_].sort(function(q,O){return q.t-O.t}),N=0,y=0;y<D.length;y++)B=D[y],V={ease:B.e,duration:(B.t-(y?D[y-1].t:0))/100*c},V[_]=B.v,T.to(v,V,N),N+=V.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||o.duration(c=T.duration())}else o.timeline=0;return h===!0&&!Jh&&(Or=hr(o),Gt.killTweensOf(v),Or=0),qi(g,hr(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!p&&o._start===kt(g._time)&&Kn(d)&&$1(hr(o))&&g.data!=="nested")&&(o._tTime=-yt,o.render(Math.max(0,-u)||0)),m&&Wp(hr(o),m),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-yt&&!u?l:i<yt?0:i,f,h,p,x,m,g,v,T;if(!c)Q1(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,T=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+i,s,a);if(f=kt(d%x),d===l?(p=this._repeat,f=c):(m=kt(d/x),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),g=this._yoyo&&p&1,g&&(f=c-f),m=ra(this._tTime,x),f===o&&!a&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==x&&this._initted&&(this._lock=a=1,this.render(kt(x*p),!0).invalidate()._lock=0)}if(!this._initted){if(Xp(this,u?i:f,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var y=f<o;if(y!==this._inv){var S=y?o:c-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=S?(y?-1:1)/S:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!m&&(ai(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(v,h.d),h=h._next;T&&T.render(i<0?i:T._dur*T._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Wh(this,i,s,a),ai(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&ai(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Wh(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&kr(this,1),!s&&!(u&&!o)&&(d||o||g)&&(ai(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){uo||$n.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||uf(this,c),u=this._ease(c/this._dur),x_(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(Bl(this,0),this.parent||Vp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?no(this):this.scrollTrigger&&this.scrollTrigger.kill(!!vn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Or&&Or.vars.overwrite!==!0)._first||no(this),this.parent&&a!==this.timeline.totalDuration()&&sa(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Si(i):o,c=this._ptLookup,u=this._pt,d,f,h,p,x,m,g;if((!s||s==="all")&&Z1(o,l))return s==="all"&&(this._pt=0),no(this);for(d=this._op=this._op||[],s!=="all"&&(un(s)&&(x={},On(s,function(v){return x[v]=1}),s=x),s=v_(o,s)),g=o.length;g--;)if(~l.indexOf(o[g])){f=c[g],s==="all"?(d[g]=s,p=f,h={}):(h=d[g]=d[g]||{},p=s);for(x in p)m=f&&f[x],m&&((!("kill"in m.d)||m.d.kill(x)===!0)&&Fl(this,m,"_pt"),delete f[x]),h!=="all"&&(h[x]=1)}return this._initted&&!this._pt&&u&&no(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return so(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return so(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Gt.killTweensOf(i,s,a)},e})(ho);li($t.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});On("staggerTo,staggerFrom,staggerFromTo",function(r){$t[r]=function(){var e=new En,t=Xh.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var hf=function(e,t,n){return e[t]=n},sm=function(e,t,n){return e[t](n)},M_=function(e,t,n,i){return e[t](i.fp,n)},S_=function(e,t,n){return e.setAttribute(t,n)},zl=function(e,t){return Yt(e[t])?sm:Nl(e[t])&&e.setAttribute?S_:hf},am=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},b_=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},ff=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},df=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},T_=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},w_=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Fl(this,t,"_pt"):t.dep||(n=1),t=i;return!n},E_=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},pf=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Bn=(function(){function r(t,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||am,this.d=l||this,this.set=c||hf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=E_,this.m=n,this.mt=s,this.tween=i},r})();On(tf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return ef[r]=1});oi.TweenMax=oi.TweenLite=$t;oi.TimelineLite=oi.TimelineMax=En;Gt=new En({sortChildren:!1,defaults:oo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Qn.stringFilter=af;var ms=[],El={},A_=[],Ip=0,R_=0,zh=function(e){return(El[e]||A_).map(function(t){return t()})},fo=function(){var e=Date.now(),t=[];e-Ip>2&&(zh("matchMediaInit"),ms.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Xi.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),zh("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Ip=e,zh("matchMedia"))},om=(function(){function r(t,n){this.selector=n&&qh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=R_++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Yt(n)&&(s=i,i=n,n=Yt);var a=this,o=function(){var c=Bt,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=qh(s)),Bt=a,d=i.apply(a,arguments),Yt(d)&&a._r.push(d),Bt=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Yt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Bt;Bt=null,n(this),Bt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof $t&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof En?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof $t)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=ms.length;a--;)ms[a].id===this.id&&ms.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(fo):o.removeEventListener("change",fo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),C_=(function(){function r(t){this.contexts=[],this.scope=t,Bt&&Bt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Yi(n)||(n={matches:n});var a=new om(0,s||this.scope),o=a.conditions={},l,c,u;Bt&&!a.selector&&(a.selector=Bt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Xi.matchMedia(n[c]),l&&(ms.indexOf(a)<0&&ms.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(fo):l.addEventListener("change",fo),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Dl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return em(i)})},timeline:function(e){return new En(e)},getTweensOf:function(e,t){return Gt.getTweensOf(e,t)},getProperty:function(e,t,n,i){un(e)&&(e=Si(e)[0]);var s=zr(e||{}).get,a=n?Gp:kp;return n==="native"&&(n=""),e&&(t?a((Jn[t]&&Jn[t].get||s)(e,t,n,i)):function(o,l,c){return a((Jn[o]&&Jn[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Si(e),e.length>1){var i=e.map(function(u){return Rn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var a=Jn[t],o=zr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;na._pt=0,d.init(e,n?u+n:u,na,0,[e]),d.render(1,d),na._pt&&df(1,na)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,s=Rn.to(e,li((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Gt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ps(e.ease,oo.ease)),Ep(oo,e||{})},config:function(e){return Ep(Qn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Jn[o]&&!oi[o]&&lo(t+" effect requires "+o+" plugin.")}),Uh[t]=function(o,l,c){return n(Si(o),li(l||{},s),c)},a&&(En.prototype[t]=function(o,l,c){return this.add(Uh[t](o,Yi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ct[e]=ps(t)},parseEase:function(e,t){return arguments.length?ps(e,t):ct},getById:function(e){return Gt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new En(e),i,s;for(n.smoothChildTiming=Kn(e.smoothChildTiming),Gt.remove(n),n._dp=0,n._time=n._tTime=Gt._time,i=Gt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof $t&&i.vars.onComplete===i._targets[0]))&&qi(n,i,i._start-i._delay),i=s;return qi(Gt,n,0),n},context:function(e,t){return e?new om(e,t):Bt},matchMedia:function(e){return new C_(e)},matchMediaRefresh:function(){return ms.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||fo()},addEventListener:function(e,t){var n=El[e]||(El[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=El[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:a_,wrapYoyo:o_,distribute:Zp,random:$p,snap:Jp,normalize:s_,getUnit:yn,clamp:t_,splitColor:tm,toArray:Si,selector:qh,mapRange:Qp,pipe:i_,unitize:r_,interpolate:l_,shuffle:Yp},install:Fp,effects:Uh,ticker:$n,updateRoot:En.updateRoot,plugins:Jn,globalTimeline:Gt,core:{PropTween:Bn,globals:Op,Tween:$t,Timeline:En,Animation:ho,getCache:zr,_removeLinkedListItem:Fl,reverting:function(){return vn},context:function(e){return e&&Bt&&(Bt.data.push(e),e._ctx=Bt),Bt},suppressOverwrites:function(e){return Jh=e}}};On("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Dl[r]=$t[r]});$n.add(En.updateRoot);na=Dl.to({},{duration:0});var P_=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},I_=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=P_(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},kh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(un(s)&&(l={},On(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}I_(o,s)}}}},Rn=Dl.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)vn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},kh("roundProps",Yh),kh("modifiers"),kh("snap",Jp))||Dl;$t.version=En.version=Rn.version="3.15.1";Up=1;$h()&&aa();var L_=ct.Power0,D_=ct.Power1,N_=ct.Power2,U_=ct.Power3,F_=ct.Power4,O_=ct.Linear,B_=ct.Quad,z_=ct.Cubic,k_=ct.Quart,G_=ct.Quint,V_=ct.Strong,H_=ct.Elastic,W_=ct.Back,X_=ct.SteppedEase,q_=ct.Bounce,Y_=ct.Sine,Z_=ct.Expo,J_=ct.Circ;var lm,Vr,ca,yf,Ss,$_,cm,Mf,K_=function(){return typeof window<"u"},mr={},Ms=180/Math.PI,ua=Math.PI/180,la=Math.atan2,um=1e8,Sf=/([A-Z])/g,Q_=/(left|right|width|margin|padding|x)/i,j_=/[\s,\(]\S/,Zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},gf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ex=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},tx=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},nx=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ix=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},xm=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},vm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},rx=function(e,t,n){return e.style[t]=n},sx=function(e,t,n){return e.style.setProperty(t,n)},ax=function(e,t,n){return e._gsap[t]=n},ox=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},lx=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},cx=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Vt="transform",jn=Vt+"Origin",ux=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in mr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Zi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=pr(i,o)}):this.tfm[e]=a.x?a[e]:pr(i,e),e===jn&&(this.tfm.zOrigin=a.zOrigin);else return Zi.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(Vt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(jn,t,"")),e=Vt}(s||t)&&this.props.push(e,t,s[e])},ym=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},hx=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Sf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Mf(),(!s||!s.isStart)&&!n[Vt]&&(ym(n),i.zOrigin&&n[jn]&&(n[jn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Mm=function(e,t){var n={target:e,props:[],revert:hx,save:ux};return e._gsap||Rn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Sm,_f=function(e,t){var n=Vr.createElementNS?Vr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Vr.createElement(e);return n&&n.style?n:Vr.createElement(e)},ci=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Sf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,ha(t)||t,1)||""},hm="O,Moz,ms,Ms,Webkit".split(","),ha=function(e,t,n){var i=t||Ss,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(hm[a]+e in s););return a<0?null:(a===3?"ms":a>=0?hm[a]:"")+e},xf=function(){K_()&&window.document&&(lm=window,Vr=lm.document,ca=Vr.documentElement,Ss=_f("div")||{style:{}},$_=_f("div"),Vt=ha(Vt),jn=Vt+"Origin",Ss.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Sm=!!ha("perspective"),Mf=Rn.core.reverting,yf=1)},fm=function(e){var t=e.ownerSVGElement,n=_f("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),ca.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),ca.removeChild(n),s},dm=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},bm=function(e){var t,n;try{t=e.getBBox()}catch{t=fm(e),n=1}return t&&(t.width||t.height)||n||(t=fm(e)),t&&!t.width&&!t.x&&!t.y?{x:+dm(e,["x","cx","x1"])||0,y:+dm(e,["y","cy","y1"])||0,width:0,height:0}:t},Tm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&bm(e))},Wr=function(e,t){if(t){var n=e.style,i;t in mr&&t!==jn&&(t=Vt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Sf,"-$1").toLowerCase())):n.removeAttribute(t)}},Hr=function(e,t,n,i,s,a){var o=new Bn(e._pt,t,n,0,1,a?vm:xm);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},pm={deg:1,rad:1,turn:1},fx={grid:1,flex:1},Xr=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=Ss.style,l=Q_.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",p,x,m,g;if(i===a||!s||pm[i]||pm[a])return s;if(a!=="px"&&!f&&(s=r(e,t,n,"px")),g=e.getCTM&&Tm(e),(h||a==="%")&&(mr[t]||~t.indexOf("adius")))return p=g?e.getBBox()[l?"width":"height"]:e[u],Zt(h?s/p*d:s/100*p);if(o[l?"width":"height"]=d+(f?a:i),x=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Vr||!x.appendChild)&&(x=Vr.body),m=x._gsap,m&&h&&m.width&&l&&m.time===$n.time&&!m.uncache)return Zt(s/m.width*d);if(h&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+i,p=e[u],v?e.style[t]=v:Wr(e,t)}else(h||a==="%")&&!fx[ci(x,"display")]&&(o.position=ci(e,"position")),x===e&&(o.position="static"),x.appendChild(Ss),p=Ss[u],x.removeChild(Ss),o.position="absolute";return l&&h&&(m=zr(x),m.time=$n.time,m.width=x[u]),Zt(f?p*s/d:p&&s?d/p*s:0)},pr=function(e,t,n,i){var s;return yf||xf(),t in Zi&&t!=="transform"&&(t=Zi[t],~t.indexOf(",")&&(t=t.split(",")[0])),mr[t]&&t!=="transform"?(s=_o(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Gl(ci(e,jn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=kl[t]&&kl[t](e,t,n)||ci(e,t)||rf(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Xr(e,t,s,n)+n:s},dx=function(e,t,n,i){if(!n||n==="none"){var s=ha(t,e,1),a=s&&ci(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=ci(e,"borderTopColor"))}var o=new Bn(this._pt,e.style,t,0,1,ff),l=0,c=0,u,d,f,h,p,x,m,g,v,T,y,S;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ci(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=e.style[t],e.style[t]=i,i=ci(e,t)||i,x?e.style[t]=x:Wr(e,t)),u=[n,i],af(u),n=u[0],i=u[1],f=n.match(gs)||[],S=i.match(gs)||[],S.length){for(;d=gs.exec(i);)m=d[0],v=i.substring(l,d.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(x=f[c++]||"")&&(h=parseFloat(x)||0,y=x.substr((h+"").length),m.charAt(1)==="="&&(m=_s(h,m)+y),g=parseFloat(m),T=m.substr((g+"").length),l=gs.lastIndex-T.length,T||(T=T||Qn.units[t]||y,l===i.length&&(i+=T,o.e+=T)),y!==T&&(h=Xr(e,t,x,T)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:h,c:g-h,m:p&&p<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?vm:xm;return Qh.test(i)&&(o.e=0),this._pt=o,o},mm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},px=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=mm[n]||n,t[1]=mm[i]||i,t.join(" ")},mx=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],mr[o]&&(l=1,o=o==="transformOrigin"?jn:Vt),Wr(n,o);l&&(Wr(n,Vt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",_o(n,1),a.uncache=1,ym(i)))}},kl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Bn(e._pt,t,n,0,0,mx);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},go=[1,0,0,1,0,0],wm={},Em=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},gm=function(e){var t=ci(e,Vt);return Em(t)?go:t.substr(7).match(Kh).map(Zt)},bf=function(e,t){var n=e._gsap||zr(e),i=e.style,s=gm(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?go:s):(s===go&&!e.offsetParent&&e!==ca&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,ca.appendChild(e)),s=gm(e),l?i.display=l:Wr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):ca.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},vf=function(e,t,n,i,s,a){var o=e._gsap,l=s||bf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],p=l[1],x=l[2],m=l[3],g=l[4],v=l[5],T=t.split(" "),y=parseFloat(T[0])||0,S=parseFloat(T[1])||0,M,_,b,C;n?l!==go&&(_=h*m-p*x)&&(b=y*(m/_)+S*(-x/_)+(x*v-m*g)/_,C=y*(-p/_)+S*(h/_)-(h*v-p*g)/_,y=b,S=C):(M=bm(e),y=M.x+(~T[0].indexOf("%")?y/100*M.width:y),S=M.y+(~(T[1]||T[0]).indexOf("%")?S/100*M.height:S)),i||i!==!1&&o.smooth?(g=y-c,v=S-u,o.xOffset=d+(g*h+v*x)-g,o.yOffset=f+(g*p+v*m)-v):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=S,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[jn]="0px 0px",a&&(Hr(a,o,"xOrigin",c,y),Hr(a,o,"yOrigin",u,S),Hr(a,o,"xOffset",d,o.xOffset),Hr(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+S)},_o=function(e,t){var n=e._gsap||new of(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=ci(e,jn)||"0",u,d,f,h,p,x,m,g,v,T,y,S,M,_,b,C,A,L,N,D,B,V,q,O,Z,H,P,le,Me,ke,$,pe;return u=d=f=x=m=g=v=T=y=0,h=p=1,n.svg=!!(e.getCTM&&Tm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Vt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Vt]!=="none"?l[Vt]:"")),i.scale=i.rotate=i.translate="none"),_=bf(e,n.svg),n.svg&&(n.uncache?(Z=e.getBBox(),c=n.xOrigin-Z.x+"px "+(n.yOrigin-Z.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),vf(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,_)),S=n.xOrigin||0,M=n.yOrigin||0,_!==go&&(L=_[0],N=_[1],D=_[2],B=_[3],u=V=_[4],d=q=_[5],_.length===6?(h=Math.sqrt(L*L+N*N),p=Math.sqrt(B*B+D*D),x=L||N?la(N,L)*Ms:0,v=D||B?la(D,B)*Ms+x:0,v&&(p*=Math.abs(Math.cos(v*ua))),n.svg&&(u-=S-(S*L+M*D),d-=M-(S*N+M*B))):(pe=_[6],ke=_[7],P=_[8],le=_[9],Me=_[10],$=_[11],u=_[12],d=_[13],f=_[14],b=la(pe,Me),m=b*Ms,b&&(C=Math.cos(-b),A=Math.sin(-b),O=V*C+P*A,Z=q*C+le*A,H=pe*C+Me*A,P=V*-A+P*C,le=q*-A+le*C,Me=pe*-A+Me*C,$=ke*-A+$*C,V=O,q=Z,pe=H),b=la(-D,Me),g=b*Ms,b&&(C=Math.cos(-b),A=Math.sin(-b),O=L*C-P*A,Z=N*C-le*A,H=D*C-Me*A,$=B*A+$*C,L=O,N=Z,D=H),b=la(N,L),x=b*Ms,b&&(C=Math.cos(b),A=Math.sin(b),O=L*C+N*A,Z=V*C+q*A,N=N*C-L*A,q=q*C-V*A,L=O,V=Z),m&&Math.abs(m)+Math.abs(x)>359.9&&(m=x=0,g=180-g),h=Zt(Math.sqrt(L*L+N*N+D*D)),p=Zt(Math.sqrt(q*q+pe*pe)),b=la(V,q),v=Math.abs(b)>2e-4?b*Ms:0,y=$?1/($<0?-$:$):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Em(ci(e,Vt)),O&&e.setAttribute("transform",O))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(h*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Zt(h),n.scaleY=Zt(p),n.rotation=Zt(x)+o,n.rotationX=Zt(m)+o,n.rotationY=Zt(g)+o,n.skewX=v+o,n.skewY=T+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[jn]=Gl(c)),n.xOffset=n.yOffset=0,n.force3D=Qn.force3D,n.renderTransform=n.svg?_x:Sm?Am:gx,n.uncache=0,n},Gl=function(e){return(e=e.split(" "))[0]+" "+e[1]},mf=function(e,t,n){var i=yn(t);return Zt(parseFloat(t)+parseFloat(Xr(e,"x",n+"px",i)))+i},gx=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Am(e,t)},vs="0deg",mo="0px",ys=") ",Am=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,p=n.scaleX,x=n.scaleY,m=n.transformPerspective,g=n.force3D,v=n.target,T=n.zOrigin,y="",S=g==="auto"&&e&&e!==1||g===!0;if(T&&(d!==vs||u!==vs)){var M=parseFloat(u)*ua,_=Math.sin(M),b=Math.cos(M),C;M=parseFloat(d)*ua,C=Math.cos(M),a=mf(v,a,_*C*-T),o=mf(v,o,-Math.sin(M)*-T),l=mf(v,l,b*C*-T+T)}m!==mo&&(y+="perspective("+m+ys),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(S||a!==mo||o!==mo||l!==mo)&&(y+=l!==mo||S?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ys),c!==vs&&(y+="rotate("+c+ys),u!==vs&&(y+="rotateY("+u+ys),d!==vs&&(y+="rotateX("+d+ys),(f!==vs||h!==vs)&&(y+="skew("+f+", "+h+ys),(p!==1||x!==1)&&(y+="scale("+p+", "+x+ys),v.style[Vt]=y||"translate(0, 0)"},_x=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,p=n.xOrigin,x=n.yOrigin,m=n.xOffset,g=n.yOffset,v=n.forceCSS,T=parseFloat(a),y=parseFloat(o),S,M,_,b,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ua,c*=ua,S=Math.cos(l)*d,M=Math.sin(l)*d,_=Math.sin(l-c)*-f,b=Math.cos(l-c)*f,c&&(u*=ua,C=Math.tan(c-u),C=Math.sqrt(1+C*C),_*=C,b*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),S*=C,M*=C)),S=Zt(S),M=Zt(M),_=Zt(_),b=Zt(b)):(S=d,b=f,M=_=0),(T&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(T=Xr(h,"x",a,"px"),y=Xr(h,"y",o,"px")),(p||x||m||g)&&(T=Zt(T+p-(p*S+x*_)+m),y=Zt(y+x-(p*M+x*b)+g)),(i||s)&&(C=h.getBBox(),T=Zt(T+i/100*C.width),y=Zt(y+s/100*C.height)),C="matrix("+S+","+M+","+_+","+b+","+T+","+y+")",h.setAttribute("transform",C),v&&(h.style[Vt]=C)},xx=function(e,t,n,i,s){var a=360,o=un(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Ms:1),c=l-i,u=i+c+"deg",d,f;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*um)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*um)%a-~~(c/a)*a)),e._pt=f=new Bn(e._pt,t,n,i,c,ex),f.e=u,f.u="deg",e._props.push(n),f},_m=function(e,t){for(var n in t)e[n]=t[n];return e},vx=function(e,t,n){var i=_m({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,f,h,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Vt]=t,o=_o(n,1),Wr(n,Vt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Vt],a[Vt]=t,o=_o(n,1),a[Vt]=c);for(l in mr)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(h=yn(c),p=yn(u),d=h!==p?Xr(n,l,c,p):parseFloat(c),f=parseFloat(u),e._pt=new Bn(e._pt,o,l,d,f-d,gf),e._pt.u=p||0,e._props.push(l));_m(o,i)};On("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});kl[e>1?"border"+r:r]=function(o,l,c,u,d){var f,h;if(arguments.length<4)return f=a.map(function(p){return pr(o,p,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},a.forEach(function(p,x){return h[p]=f[x]=f[x]||f[(x-1)/2|0]}),o.init(l,h,d)}});var Tf={name:"css",register:xf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,f,h,p,x,m,g,v,T,y,S,M,_,b,C;yf||xf(),this.styles=this.styles||Mm(e),b=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(u=t[x],!(Jn[x]&&cf(x,t,n,i,e,s)))){if(h=typeof u,p=kl[x],h==="function"&&(u=u.call(n,i,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=oa(u)),p)p(this,e,x,u,n)&&(_=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),u+="",fr.lastIndex=0,fr.test(c)||(m=yn(c),g=yn(u),g?m!==g&&(c=Xr(e,x,c,g)+g):m&&(u+=m)),this.add(o,"setProperty",c,u,i,s,0,0,x),a.push(x),b.push(x,0,o[x]);else if(h!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,e,s):l[x],un(c)&&~c.indexOf("random(")&&(c=oa(c)),yn(c+"")||c==="auto"||(c+=Qn.units[x]||yn(pr(e,x))||""),(c+"").charAt(1)==="="&&(c=pr(e,x))):c=pr(e,x),f=parseFloat(c),v=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),x in Zi&&(x==="autoAlpha"&&(f===1&&pr(e,"visibility")==="hidden"&&d&&(f=0),b.push("visibility",0,o.visibility),Hr(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),x!=="scale"&&x!=="transform"&&(x=Zi[x],~x.indexOf(",")&&(x=x.split(",")[0]))),T=x in mr,T){if(this.styles.save(x),C=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=ci(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=ci(e,"perspective"),A?e.style.perspective=A:Wr(e,"perspective")}d=parseFloat(u)}if(y||(S=e._gsap,S.renderTransform&&!t.parseTransform||_o(e,t.parseTransform),M=t.smoothOrigin!==!1&&S.smooth,y=this._pt=new Bn(this._pt,o,Vt,0,1,S.renderTransform,S,0,-1),y.dep=1),x==="scale")this._pt=new Bn(this._pt,S,"scaleY",S.scaleY,(v?_s(S.scaleY,v+d):d)-S.scaleY||0,gf),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){b.push(jn,0,o[jn]),u=px(u),S.svg?vf(e,u,0,M,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==S.zOrigin&&Hr(this,S,"zOrigin",S.zOrigin,g),Hr(this,o,x,Gl(c),Gl(u)));continue}else if(x==="svgOrigin"){vf(e,u,1,M,0,this);continue}else if(x in wm){xx(this,S,x,f,v?_s(f,v+u):u);continue}else if(x==="smoothOrigin"){Hr(this,S,"smooth",S.smooth,u);continue}else if(x==="force3D"){S[x]=u;continue}else if(x==="transform"){vx(this,u,e);continue}}else x in o||(x=ha(x)||x);if(T||(d||d===0)&&(f||f===0)&&!j_.test(u)&&x in o)m=(c+"").substr((f+"").length),d||(d=0),g=yn(u)||(x in Qn.units?Qn.units[x]:m),m!==g&&(f=Xr(e,x,c,g)),this._pt=new Bn(this._pt,T?S:o,x,f,(v?_s(f,v+d):d)-f,!T&&(g==="px"||x==="zIndex")&&t.autoRound!==!1?ix:gf),this._pt.u=g||0,T&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=nx):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=tx);else if(x in o)dx.call(this,e,x,c,v?v+u:u);else if(x in e)this.add(e,x,c||e[x],v?v+u:u,i,s);else if(x!=="parseTransform"){Ul(x,u);continue}T||(x in o?b.push(x,0,o[x]):typeof e[x]=="function"?b.push(x,2,e[x]()):b.push(x,1,c||e[x])),a.push(x)}}_&&pf(this)},render:function(e,t){if(t.tween._time||!Mf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:pr,aliases:Zi,getSetter:function(e,t,n){var i=Zi[t];return i&&i.indexOf(",")<0&&(t=i),t in mr&&t!==jn&&(e._gsap.x||pr(e,"x"))?n&&cm===n?t==="scale"?ox:ax:(cm=n||{})&&(t==="scale"?lx:cx):e.style&&!Nl(e.style[t])?rx:~t.indexOf("-")?sx:zl(e,t)},core:{_removeProperty:Wr,_getMatrix:bf}};Rn.utils.checkPrefix=ha;Rn.core.getStyleSaver=Mm;(function(r,e,t,n){var i=On(r+","+e+","+t,function(s){mr[s]=1});On(e,function(s){Qn.units[s]="deg",wm[s]=1}),Zi[i[13]]=r+","+e,On(n,function(s){var a=s.split(":");Zi[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");On("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Qn.units[r]="px"});Rn.registerPlugin(Tf);var ei=Rn.registerPlugin(Tf)||Rn,ZS=ei.core.Tween;function Rm(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function yx(r,e,t){return e&&Rm(r.prototype,e),t&&Rm(r,t),r}var Mn,Wl,Mx,ti,qr,Yr,da,Pm,bs,pa,Im,gr,Li,Lm,Dm=function(){return Mn||typeof window<"u"&&(Mn=window.gsap)&&Mn.registerPlugin&&Mn},Nm=1,fa=[],$e=[],Di=[],vo=Date.now,wf=function(e,t){return t},Sx=function(){var e=pa.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,$e),i.push.apply(i,Di),$e=n,Di=i,wf=function(a,o){return t[a](o)}},xr=function(e,t){return~Di.indexOf(e)&&Di[Di.indexOf(e)+1][t]},yo=function(e){return!!~Im.indexOf(e)},kn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},zn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Vl="scrollLeft",Hl="scrollTop",Ef=function(){return gr&&gr.isPressed||$e.cache++},Xl=function(e,t){var n=function i(s){if(s||s===0){Nm&&ti.history.scrollRestoration!=="manual"&&(ti.history.scrollRestoration="manual");var a=gr&&gr.isPressed;s=i.v=Math.round(s)||(gr&&gr.iOS?1:0),e(s),i.cacheID=$e.cache,a&&wf("ss",s)}else(t||$e.cache!==i.cacheID||wf("ref"))&&(i.cacheID=$e.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Cn={s:Vl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Xl(function(r){return arguments.length?ti.scrollTo(r,tn.sc()):ti.pageXOffset||qr[Vl]||Yr[Vl]||da[Vl]||0})},tn={s:Hl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Cn,sc:Xl(function(r){return arguments.length?ti.scrollTo(Cn.sc(),r):ti.pageYOffset||qr[Hl]||Yr[Hl]||da[Hl]||0})},Gn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Mn.utils.toArray)(e)[0]||(typeof e=="string"&&Mn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},bx=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},_r=function(e,t){var n=t.s,i=t.sc;yo(e)&&(e=qr.scrollingElement||Yr);var s=$e.indexOf(e),a=i===tn.sc?1:2;!~s&&(s=$e.push(e)-1),$e[s+a]||kn(e,"scroll",Ef);var o=$e[s+a],l=o||($e[s+a]=Xl(xr(e,n),!0)||(yo(e)?i:Xl(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=Mn.getProperty(e,"scrollBehavior")==="smooth"),l},ql=function(e,t,n){var i=e,s=e,a=vo(),o=a,l=t||50,c=Math.max(500,l*3),u=function(p,x){var m=vo();x||m-a>l?(s=i,i=p,o=a,a=m):n?i+=p:i=s+(p-s)/(m-o)*(a-o)},d=function(){s=i=n?0:i,o=a=0},f=function(p){var x=o,m=s,g=vo();return(p||p===0)&&p!==i&&u(p),a===o||g-o>c?0:(i+(n?m:-m))/((n?g:a)-x)*1e3};return{update:u,reset:d,getVelocity:f}},xo=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Cm=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Um=function(){pa=Mn.core.globals().ScrollTrigger,pa&&pa.core&&Sx()},Fm=function(e){return Mn=e||Dm(),!Wl&&Mn&&typeof document<"u"&&document.body&&(ti=window,qr=document,Yr=qr.documentElement,da=qr.body,Im=[ti,qr,Yr,da],Mx=Mn.utils.clamp,Lm=Mn.core.context||function(){},bs="onpointerenter"in da?"pointer":"mouse",Pm=Jt.isTouch=ti.matchMedia&&ti.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ti||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Li=Jt.eventTypes=("ontouchstart"in Yr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Yr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Nm=0},500),Wl=1),pa||Um(),Wl};Cn.op=tn;$e.cache=0;var Jt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Wl||Fm(Mn)||console.warn("Please gsap.registerPlugin(Observer)"),pa||Um();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,p=n.wheelSpeed,x=n.event,m=n.onDragStart,g=n.onDragEnd,v=n.onDrag,T=n.onPress,y=n.onRelease,S=n.onRight,M=n.onLeft,_=n.onUp,b=n.onDown,C=n.onChangeX,A=n.onChangeY,L=n.onChange,N=n.onToggleX,D=n.onToggleY,B=n.onHover,V=n.onHoverEnd,q=n.onMove,O=n.ignoreCheck,Z=n.isNormalizer,H=n.onGestureStart,P=n.onGestureEnd,le=n.onWheel,Me=n.onEnable,ke=n.onDisable,$=n.onClick,pe=n.scrollSpeed,ve=n.capture,Te=n.allowClicks,ge=n.lockAxis,Q=n.onLockAxis;this.target=o=Gn(o)||Yr,this.vars=n,h&&(h=Mn.utils.toArray(h)),i=i||1e-9,s=s||0,p=p||1,pe=pe||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ti.getComputedStyle(da).lineHeight)||22);var Re,he,Ce,Pe,Ie,at,Je,J=this,Ye=0,Nt=0,pt=n.passive||!u&&n.passive!==!1,it=_r(o,Cn),Rt=_r(o,tn),Ut=it(),F=Rt(),ut=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Li[0]==="pointerdown",ot=yo(o),Be=o.ownerDocument||qr,fe=[0,0,0],ht=[0,0,0],Oe=0,Ge=function(){return Oe=vo()},R=function(ue,ee){return(J.event=ue)&&h&&bx(ue.target,h)||ee&&ut&&ue.pointerType!=="touch"||O&&O(ue,ee)},w=function(){J._vx.reset(),J._vy.reset(),he.pause(),d&&d(J)},k=function(){var ue=J.deltaX=Cm(fe),ee=J.deltaY=Cm(ht),re=Math.abs(ue)>=i,oe=Math.abs(ee)>=i;L&&(re||oe)&&L(J,ue,ee,fe,ht),re&&(S&&J.deltaX>0&&S(J),M&&J.deltaX<0&&M(J),C&&C(J),N&&J.deltaX<0!=Ye<0&&N(J),Ye=J.deltaX,fe[0]=fe[1]=fe[2]=0),oe&&(b&&J.deltaY>0&&b(J),_&&J.deltaY<0&&_(J),A&&A(J),D&&J.deltaY<0!=Nt<0&&D(J),Nt=J.deltaY,ht[0]=ht[1]=ht[2]=0),(Pe||Ce)&&(q&&q(J),Ce&&(m&&Ce===1&&m(J),v&&v(J),Ce=0),Pe=!1),at&&!(at=!1)&&Q&&Q(J),Ie&&(le(J),Ie=!1),Re=0},se=function(ue,ee,re){fe[re]+=ue,ht[re]+=ee,J._vx.update(ue),J._vy.update(ee),c?Re||(Re=requestAnimationFrame(k)):k()},ne=function(ue,ee){ge&&!Je&&(J.axis=Je=Math.abs(ue)>Math.abs(ee)?"x":"y",at=!0),Je!=="y"&&(fe[2]+=ue,J._vx.update(ue,!0)),Je!=="x"&&(ht[2]+=ee,J._vy.update(ee,!0)),c?Re||(Re=requestAnimationFrame(k)):k()},me=function(ue){if(!R(ue,1)){ue=xo(ue,u);var ee=ue.clientX,re=ue.clientY,oe=ee-J.x,te=re-J.y,ye=J.isDragging;J.x=ee,J.y=re,(ye||(oe||te)&&(Math.abs(J.startX-ee)>=s||Math.abs(J.startY-re)>=s))&&(Ce||(Ce=ye?2:1),ye||(J.isDragging=!0),ne(oe,te))}},_e=J.onPress=function(ie){R(ie,1)||ie&&ie.button||(J.axis=Je=null,he.pause(),J.isPressed=!0,ie=xo(ie),Ye=Nt=0,J.startX=J.x=ie.clientX,J.startY=J.y=ie.clientY,J._vx.reset(),J._vy.reset(),kn(Z?o:Be,Li[1],me,pt,!0),J.deltaX=J.deltaY=0,T&&T(J))},W=J.onRelease=function(ie){if(!R(ie,1)){zn(Z?o:Be,Li[1],me,!0);var ue=!isNaN(J.y-J.startY),ee=J.isDragging,re=ee&&(Math.abs(J.x-J.startX)>3||Math.abs(J.y-J.startY)>3),oe=xo(ie);!re&&ue&&(J._vx.reset(),J._vy.reset(),u&&Te&&Mn.delayedCall(.08,function(){if(vo()-Oe>300&&!ie.defaultPrevented){if(ie.target.click)ie.target.click();else if(Be.createEvent){var te=Be.createEvent("MouseEvents");te.initMouseEvent("click",!0,!0,ti,1,oe.screenX,oe.screenY,oe.clientX,oe.clientY,!1,!1,!1,!1,0,null),ie.target.dispatchEvent(te)}}})),J.isDragging=J.isGesturing=J.isPressed=!1,d&&ee&&!Z&&he.restart(!0),Ce&&k(),g&&ee&&g(J),y&&y(J,re)}},j=function(ue){return ue.touches&&ue.touches.length>1&&(J.isGesturing=!0)&&H(ue,J.isDragging)},de=function(){return(J.isGesturing=!1)||P(J)},we=function(ue){if(!R(ue)){var ee=it(),re=Rt();se((ee-Ut)*pe,(re-F)*pe,1),Ut=ee,F=re,d&&he.restart(!0)}},I=function(ue){if(!R(ue)){ue=xo(ue,u),le&&(Ie=!0);var ee=(ue.deltaMode===1?l:ue.deltaMode===2?ti.innerHeight:1)*p;se(ue.deltaX*ee,ue.deltaY*ee,0),d&&!Z&&he.restart(!0)}},K=function(ue){if(!R(ue)){var ee=ue.clientX,re=ue.clientY,oe=ee-J.x,te=re-J.y;J.x=ee,J.y=re,Pe=!0,d&&he.restart(!0),(oe||te)&&ne(oe,te)}},ae=function(ue){J.event=ue,B(J)},ce=function(ue){J.event=ue,V(J)},xe=function(ue){return R(ue)||xo(ue,u)&&$(J)};he=J._dc=Mn.delayedCall(f||.25,w).pause(),J.deltaX=J.deltaY=0,J._vx=ql(0,50,!0),J._vy=ql(0,50,!0),J.scrollX=it,J.scrollY=Rt,J.isDragging=J.isGesturing=J.isPressed=!1,Lm(this),J.enable=function(ie){return J.isEnabled||(kn(ot?Be:o,"scroll",Ef),a.indexOf("scroll")>=0&&kn(ot?Be:o,"scroll",we,pt,ve),a.indexOf("wheel")>=0&&kn(o,"wheel",I,pt,ve),(a.indexOf("touch")>=0&&Pm||a.indexOf("pointer")>=0)&&(kn(o,Li[0],_e,pt,ve),kn(Be,Li[2],W),kn(Be,Li[3],W),Te&&kn(o,"click",Ge,!0,!0),$&&kn(o,"click",xe),H&&kn(Be,"gesturestart",j),P&&kn(Be,"gestureend",de),B&&kn(o,bs+"enter",ae),V&&kn(o,bs+"leave",ce),q&&kn(o,bs+"move",K)),J.isEnabled=!0,J.isDragging=J.isGesturing=J.isPressed=Pe=Ce=!1,J._vx.reset(),J._vy.reset(),Ut=it(),F=Rt(),ie&&ie.type&&_e(ie),Me&&Me(J)),J},J.disable=function(){J.isEnabled&&(fa.filter(function(ie){return ie!==J&&yo(ie.target)}).length||zn(ot?Be:o,"scroll",Ef),J.isPressed&&(J._vx.reset(),J._vy.reset(),zn(Z?o:Be,Li[1],me,!0)),zn(ot?Be:o,"scroll",we,ve),zn(o,"wheel",I,ve),zn(o,Li[0],_e,ve),zn(Be,Li[2],W),zn(Be,Li[3],W),zn(o,"click",Ge,!0),zn(o,"click",xe),zn(Be,"gesturestart",j),zn(Be,"gestureend",de),zn(o,bs+"enter",ae),zn(o,bs+"leave",ce),zn(o,bs+"move",K),J.isEnabled=J.isPressed=J.isDragging=!1,ke&&ke(J))},J.kill=J.revert=function(){J.disable();var ie=fa.indexOf(J);ie>=0&&fa.splice(ie,1),gr===J&&(gr=0)},fa.push(J),Z&&yo(o)&&(gr=J),J.enable(x)},yx(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Jt.version="3.15.1";Jt.create=function(r){return new Jt(r)};Jt.register=Fm;Jt.getAll=function(){return fa.slice()};Jt.getById=function(r){return fa.filter(function(e){return e.vars.id===r})[0]};Dm()&&Mn.registerPlugin(Jt);var Le,xa,tt,vt,fi,_t,kf,lc,Do,Ao,So,Yl,Pn,hc,Df,Hn,Om,Bm,va,e0,Af,t0,Vn,Nf,n0,i0,Zr,Uf,Gf,ya,Vf,Jr,Ff,Rf,Zl=1,In=Date.now,Cf=In(),wi=0,bo=0,zm=function(e,t,n){var i=hi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},km=function(e,t){return t&&(!hi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Tx=function r(){return bo&&requestAnimationFrame(r)},Gm=function(){return hc=1},Vm=function(){return hc=0},Ji=function(e){return e},To=function(e){return Math.round(e*1e5)/1e5||0},r0=function(){return typeof window<"u"},s0=function(){return Le||r0()&&(Le=window.gsap)&&Le.registerPlugin&&Le},Cs=function(e){return!!~kf.indexOf(e)},a0=function(e){return(e==="Height"?Vf:tt["inner"+e])||fi["client"+e]||_t["client"+e]},o0=function(e){return xr(e,"getBoundingClientRect")||(Cs(e)?function(){return oc.width=tt.innerWidth,oc.height=Vf,oc}:function(){return vr(e)})},wx=function(e,t,n){var i=n.d,s=n.d2,a=n.a;return(a=xr(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?a0(s):e["client"+s])||0}},Ex=function(e,t){return!t||~Di.indexOf(e)?o0(e):function(){return oc}},$i=function(e,t){var n=t.s,i=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=xr(e,n))?a()-o0(e)()[s]:Cs(e)?(fi[n]||_t[n])-a0(i):e[n]-e["offset"+i])},Jl=function(e,t){for(var n=0;n<va.length;n+=3)(!t||~t.indexOf(va[n+1]))&&e(va[n],va[n+1],va[n+2])},hi=function(e){return typeof e=="string"},Ln=function(e){return typeof e=="function"},wo=function(e){return typeof e=="number"},Ts=function(e){return typeof e=="object"},Mo=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},ma=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},ga=Math.abs,l0="left",c0="top",Hf="right",Wf="bottom",Es="width",As="height",Ro="Right",Co="Left",Po="Top",Io="Bottom",nn="padding",bi="margin",Sa="Width",Xf="Height",hn="px",Ti=function(e){return tt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Ax=function(e){var t=Ti(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Hm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},vr=function(e,t){var n=t&&Ti(e)[Df]!=="matrix(1, 0, 0, 1, 0, 0)"&&Le.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},cc=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},u0=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},Rx=function(e){return function(t){return Le.utils.snap(u0(e),t)}},qf=function(e){var t=Le.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return t(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=t(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:t(s<0?i-e:i+e)}},Cx=function(e){return function(t,n){return qf(u0(e))(t,n.direction)}},$l=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},xn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},_n=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Kl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Wm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ql={toggleActions:"play",anticipatePin:0},uc={top:0,left:0,center:.5,bottom:1,right:1},ic=function(e,t){if(hi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in uc?uc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},jl=function(e,t,n,i,s,a,o,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,p=vt.createElement("div"),x=Cs(n)||xr(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,g=x?_t:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,T=v?c:u,y="border-color:"+T+";font-size:"+d+";color:"+T+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&x?"fixed;":"absolute;"),(m||l||!x)&&(y+=(i===tn?Hf:Wf)+":"+(a+parseFloat(f))+"px;"),o&&(y+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],rc(p,0,i,v),p},rc=function(e,t,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+Sa]=1,s["border"+o+Sa]=0,s[n.p]=t+"px",Le.set(e,s)},et=[],Of={},No,Xm=function(){return In()-wi>34&&(No||(No=requestAnimationFrame(yr)))},_a=function(){(!Vn||!Vn.isPressed||Vn.startX>_t.clientWidth)&&($e.cache++,Vn?No||(No=requestAnimationFrame(yr)):yr(),wi||Is("scrollStart"),wi=In())},Pf=function(){i0=tt.innerWidth,n0=tt.innerHeight},Eo=function(e){$e.cache++,(e===!0||!Pn&&!t0&&!vt.fullscreenElement&&!vt.webkitFullscreenElement&&(!Nf||i0!==tt.innerWidth||Math.abs(tt.innerHeight-n0)>tt.innerHeight*.25))&&lc.restart(!0)},Ps={},Px=[],h0=function r(){return _n(Ze,"scrollEnd",r)||ws(!0)},Is=function(e){return Ps[e]&&Ps[e].map(function(t){return t()})||Px},ui=[],f0=function(e){for(var t=0;t<ui.length;t+=5)(!e||ui[t+4]&&ui[t+4].query===e)&&(ui[t].style.cssText=ui[t+1],ui[t].getBBox&&ui[t].setAttribute("transform",ui[t+2]||""),ui[t+3].uncache=1)},d0=function(){$e.cache++,$e.forEach(function(e){return Ln(e)&&(e.rec=e())})},Yf=function(e,t){var n;for(Hn=0;Hn<et.length;Hn++)n=et[Hn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Jr=!0,t&&f0(t),t||Is("revert")},p0=function(e,t){$e.cache++,(t||!Wn)&&$e.forEach(function(n){return Ln(n)&&n.cacheID++&&(n.rec=0)}),hi(e)&&(Gf=e,tt.history.scrollRestoration!==e&&(tt.history.scrollRestoration=e))},Wn,Rs=0,qm,Ix=function(){if(qm!==Rs){var e=qm=Rs;requestAnimationFrame(function(){return e===Rs&&ws(!0)})}},m0=function(){_t.appendChild(ya),Vf=!Vn&&ya.offsetHeight||tt.innerHeight,_t.removeChild(ya)},Ym=function(e){return Do(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},ws=function(e,t){if(fi=vt.documentElement,_t=vt.body,kf=[tt,vt,fi,_t],wi&&!e&&!Jr){xn(Ze,"scrollEnd",h0);return}m0(),Wn=Ze.isRefreshing=!0,Jr||d0();var n=Is("refreshInit");e0&&Ze.sort(),t||Yf(),$e.forEach(function(i){Ln(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),et.slice(0).forEach(function(i){return i.refresh()}),Jr=!1,et.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),Ff=1,Ym(!0),et.forEach(function(i){var s=$i(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),Ym(!1),Ff=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),$e.forEach(function(i){Ln(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),p0(Gf,1),lc.pause(),Rs++,Wn=2,yr(2),et.forEach(function(i){return Ln(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Wn=Ze.isRefreshing=!1,Is("refresh")},Bf=0,sc=1,Lo,yr=function(e){if(e===2||!Wn&&!Jr){Ze.isUpdating=!0,Lo&&Lo.update(0);var t=et.length,n=In(),i=n-Cf>=50,s=t&&et[0].scroll();if(sc=Bf>s?-1:1,Wn||(Bf=s),i&&(wi&&!hc&&n-wi>200&&(wi=0,Is("scrollEnd")),So=Cf,Cf=n),sc<0){for(Hn=t;Hn-- >0;)et[Hn]&&et[Hn].update(0,i);sc=1}else for(Hn=0;Hn<t;Hn++)et[Hn]&&et[Hn].update(0,i);Ze.isUpdating=!1}No=0},zf=[l0,c0,Wf,Hf,bi+Io,bi+Ro,bi+Po,bi+Co,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ac=zf.concat([Es,As,"boxSizing","max"+Sa,"max"+Xf,"position",bi,nn,nn+Po,nn+Ro,nn+Io,nn+Co]),Lx=function(e,t,n){Ma(n);var i=e._gsap;if(i.spacerIsNative)Ma(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},If=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=zf.length,a=t.style,o=e.style,l;s--;)l=zf[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Wf]=o[Hf]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Es]=cc(e,Cn)+hn,a[As]=cc(e,tn)+hn,a[nn]=o[bi]=o[c0]=o[l0]="0",Ma(i),o[Es]=o["max"+Sa]=n[Es],o[As]=o["max"+Xf]=n[As],o[nn]=n[nn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Dx=/([A-Z])/g,Ma=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,a;for((e.t._gsap||Le.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],s=e[i],a?t[s]=a:t[s]&&t.removeProperty(s.replace(Dx,"-$1").toLowerCase())}},ec=function(e){for(var t=ac.length,n=e.style,i=[],s=0;s<t;s++)i.push(ac[s],n[ac[s]]);return i.t=e,i},Nx=function(e,t,n){for(var i=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},oc={left:0,top:0},Zm=function(e,t,n,i,s,a,o,l,c,u,d,f,h,p){Ln(e)&&(e=e(l)),hi(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?ic("0"+e.substr(3),n):0));var x=h?h.time():0,m,g,v;if(h&&h.seek(0),isNaN(e)||(e=+e),wo(e))h&&(e=Le.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),o&&rc(o,n,i,!0);else{Ln(t)&&(t=t(l));var T=(e||"0").split(" "),y,S,M,_;v=Gn(t,l)||_t,y=vr(v)||{},(!y||!y.left&&!y.top)&&Ti(v).display==="none"&&(_=v.style.display,v.style.display="block",y=vr(v),_?v.style.display=_:v.style.removeProperty("display")),S=ic(T[0],y[i.d]),M=ic(T[1]||"0",n),e=y[i.p]-c[i.p]-u+S+s-M,o&&rc(o,M,i,n-M<20||o._isStart&&M>20),n-=n-M}if(p&&(l[p]=e||-.001,e<0&&(e=0)),a){var b=e+n,C=a._isStart;m="scroll"+i.d2,rc(a,b,i,C&&b>20||!C&&(d?Math.max(_t[m],fi[m]):a.parentNode[m])<=b+1),d&&(c=vr(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+hn))}return h&&v&&(m=vr(v),h.seek(f),g=vr(v),h._caScrollDist=m[i.p]-g[i.p],e=e/h._caScrollDist*f),h&&h.seek(x),h?e:Math.round(e)},Ux=/(webkit|moz|length|cssText|inset)/i,Jm=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,a,o;if(t===_t){e._stOrig=s.cssText,o=Ti(e);for(a in o)!+a&&!Ux.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=e._stOrig;Le.core.getCache(e).uncache=1,t.appendChild(e)}},g0=function(e,t,n){var i=t,s=i;return function(a){var o=Math.round(e());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},tc=function(e,t,n){var i={};i[t.p]="+="+n,Le.set(e,i)},$m=function(e,t){var n=_r(e,t),i="_scroll"+t.p2,s=function a(o,l,c,u,d){var f=a.tween,h=l.onComplete,p={};c=c||n();var x=g0(n,c,function(){f.kill(),a.tween=0});return d=u&&d||0,u=u||o-c,f&&f.kill(),l[i]=o,l.inherit=!1,l.modifiers=p,p[i]=function(){return x(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){$e.cache++,a.tween&&yr()},l.onComplete=function(){a.tween=0,h&&h.call(f)},f=a.tween=Le.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},xn(e,"wheel",n.wheelHandler),Ze.isTouch&&xn(e,"touchmove",n.wheelHandler),s},Ze=(function(){function r(t,n){xa||r.register(Le)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Uf(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!bo){this.update=this.refresh=this.kill=Ji;return}n=Hm(hi(n)||wo(n)||n.nodeType?{trigger:n}:n,Ql);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,p=s.pinSpacing,x=s.invalidateOnRefresh,m=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,T=s.once,y=s.snap,S=s.pinReparent,M=s.pinSpacer,_=s.containerAnimation,b=s.fastScrollEnd,C=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Cn:tn,L=!d&&d!==0,N=Gn(n.scroller||tt),D=Le.core.getCache(N),B=Cs(N),V=("pinType"in n?n.pinType:xr(N,"pinType")||B&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=L&&n.toggleActions.split(" "),Z="markers"in n?n.markers:Ql.markers,H=B?0:parseFloat(Ti(N)["border"+A.p2+Sa])||0,P=this,le=n.onRefreshInit&&function(){return n.onRefreshInit(P)},Me=wx(N,B,A),ke=Ex(N,B),$=0,pe=0,ve=0,Te=_r(N,A),ge,Q,Re,he,Ce,Pe,Ie,at,Je,J,Ye,Nt,pt,it,Rt,Ut,F,ut,ot,Be,fe,ht,Oe,Ge,R,w,k,se,ne,me,_e,W,j,de,we,I,K,ae,ce;if(P._startClamp=P._endClamp=!1,P._dir=A,m*=45,P.scroller=N,P.scroll=_?_.time.bind(_):Te,he=Te(),Jr&&Te.rec==null&&(Te.rec=he),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(e0=1,n.refreshPriority===-9999&&(Lo=P)),D.tweenScroll=D.tweenScroll||{top:$m(N,tn),left:$m(N,Cn)},P.tweenTo=ge=D.tweenScroll[A.p],P.scrubDuration=function(re){j=wo(re)&&re,j?W?W.duration(re):W=Le.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:j,paused:!0,onComplete:function(){return g&&g(P)}}):(W&&W.progress(1).kill(),W=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(d),me=0,l||(l=i.vars.id)),y&&((!Ts(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in _t.style&&Le.set(B?[_t,fi]:N,{scrollBehavior:"auto"}),$e.forEach(function(re){return Ln(re)&&re.target===(B?vt.scrollingElement||fi:N)&&(re.smooth=!1)}),Re=Ln(y.snapTo)?y.snapTo:y.snapTo==="labels"?Rx(i):y.snapTo==="labelsDirectional"?Cx(i):y.directional!==!1?function(re,oe){return qf(y.snapTo)(re,In()-pe<500?0:oe.direction)}:Le.utils.snap(y.snapTo),de=y.duration||{min:.1,max:2},de=Ts(de)?Ao(de.min,de.max):Ao(de,de),we=Le.delayedCall(y.delay||j/2||.1,function(){var re=Te(),oe=In()-pe<500,te=ge.tween;if((oe||Math.abs(P.getVelocity())<10)&&!te&&!hc&&$!==re){var ye=(re-Pe)/it,je=i&&!L?i.totalProgress():ye,qe=oe?0:(je-_e)/(In()-So)*1e3||0,Ft=Le.utils.clamp(-ye,1-ye,ga(qe/2)*qe/.185),jt=ye+(y.inertia===!1?0:Ft),Ot,Mt,gt=y,an=gt.onStart,St=gt.onInterrupt,bn=gt.onComplete;if(Ot=Re(jt,P),wo(Ot)||(Ot=jt),Mt=Math.max(0,Math.round(Pe+Ot*it)),re<=Ie&&re>=Pe&&Mt!==re){if(te&&!te._initted&&te.data<=ga(Mt-re))return;y.inertia===!1&&(Ft=Ot-ye),ge(Mt,{duration:de(ga(Math.max(ga(jt-je),ga(Ot-je))*.185/qe/.05||0)),ease:y.ease||"power3",data:ga(Mt-re),onInterrupt:function(){return we.restart(!0)&&St&&ma(P,St)},onComplete:function(){P.update(),$=Te(),i&&!L&&(W?W.resetTo("totalProgress",Ot,i._tTime/i._tDur):i.progress(Ot)),me=_e=i&&!L?i.totalProgress():P.progress,v&&v(P),bn&&ma(P,bn)}},re,Ft*it,Mt-re-Ft*it),an&&ma(P,an,ge.tween)}}else P.isActive&&$!==re&&we.restart(!0)}).pause()),l&&(Of[l]=P),f=P.trigger=Gn(f||h!==!0&&h),ce=f&&f._gsap&&f._gsap.stRevert,ce&&(ce=ce(P)),h=h===!0?f:Gn(h),hi(o)&&(o={targets:f,className:o}),h&&(p===!1||p===bi||(p=!p&&h.parentNode&&h.parentNode.style&&Ti(h.parentNode).display==="flex"?!1:nn),P.pin=h,Q=Le.core.getCache(h),Q.spacer?Rt=Q.pinState:(M&&(M=Gn(M),M&&!M.nodeType&&(M=M.current||M.nativeElement),Q.spacerIsNative=!!M,M&&(Q.spacerState=ec(M))),Q.spacer=ut=M||vt.createElement("div"),ut.classList.add("pin-spacer"),l&&ut.classList.add("pin-spacer-"+l),Q.pinState=Rt=ec(h)),n.force3D!==!1&&Le.set(h,{force3D:!0}),P.spacer=ut=Q.spacer,ne=Ti(h),Ge=ne[p+A.os2],Be=Le.getProperty(h),fe=Le.quickSetter(h,A.a,hn),If(h,ut,ne),F=ec(h)),Z){Nt=Ts(Z)?Hm(Z,Wm):Wm,J=jl("scroller-start",l,N,A,Nt,0),Ye=jl("scroller-end",l,N,A,Nt,0,J),ot=J["offset"+A.op.d2];var xe=Gn(xr(N,"content")||N);at=this.markerStart=jl("start",l,xe,A,Nt,ot,0,_),Je=this.markerEnd=jl("end",l,xe,A,Nt,ot,0,_),_&&(ae=Le.quickSetter([at,Je],A.a,hn)),!V&&!(Di.length&&xr(N,"fixedMarkers")===!0)&&(Ax(B?_t:N),Le.set([J,Ye],{force3D:!0}),w=Le.quickSetter(J,A.a,hn),se=Le.quickSetter(Ye,A.a,hn))}if(_){var ie=_.vars.onUpdate,ue=_.vars.onUpdateParams;_.eventCallback("onUpdate",function(){P.update(0,0,1),ie&&ie.apply(_,ue||[])})}if(P.previous=function(){return et[et.indexOf(P)-1]},P.next=function(){return et[et.indexOf(P)+1]},P.revert=function(re,oe){if(!oe)return P.kill(!0);var te=re!==!1||!P.enabled,ye=Pn;te!==P.isReverted&&(te&&(I=Math.max(Te(),P.scroll.rec||0),ve=P.progress,K=i&&i.progress()),at&&[at,Je,J,Ye].forEach(function(je){return je.style.display=te?"none":"block"}),te&&(Pn=P,P.update(te)),h&&(!S||!P.isActive)&&(te?Lx(h,ut,Rt):If(h,ut,Ti(h),R)),te||P.update(te),Pn=ye,P.isReverted=te)},P.refresh=function(re,oe,te,ye){if(!((Pn||!P.enabled)&&!oe)){if(h&&re&&wi){xn(r,"scrollEnd",h0);return}!Wn&&le&&le(P),Pn=P,ge.tween&&!te&&(ge.tween.kill(),ge.tween=0),W&&W.pause(),x&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(G){return G.vars.immediateRender&&G.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var je=Me(),qe=ke(),Ft=_?_.duration():$i(N,A),jt=it<=.01||!it,Ot=0,Mt=ye||0,gt=Ts(te)?te.end:n.end,an=n.endTrigger||f,St=Ts(te)?te.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),bn=P.pinnedContainer=n.pinnedContainer&&Gn(n.pinnedContainer,P),ri=f&&Math.max(0,et.indexOf(P))||0,Wt=ri,en,on,si,ta,ln,Xt,vi,to,Ml,Ur,E,U,Y;for(Z&&Ts(te)&&(U=Le.getProperty(J,A.p),Y=Le.getProperty(Ye,A.p));Wt-- >0;)Xt=et[Wt],Xt.end||Xt.refresh(0,1)||(Pn=P),vi=Xt.pin,vi&&(vi===f||vi===h||vi===bn)&&!Xt.isReverted&&(Ur||(Ur=[]),Ur.unshift(Xt),Xt.revert(!0,!0)),Xt!==et[Wt]&&(ri--,Wt--);for(Ln(St)&&(St=St(P)),St=zm(St,"start",P),Pe=Zm(St,f,je,A,Te(),at,J,P,qe,H,V,Ft,_,P._startClamp&&"_startClamp")||(h?-.001:0),Ln(gt)&&(gt=gt(P)),hi(gt)&&!gt.indexOf("+=")&&(~gt.indexOf(" ")?gt=(hi(St)?St.split(" ")[0]:"")+gt:(Ot=ic(gt.substr(2),je),gt=hi(St)?St:(_?Le.utils.mapRange(0,_.duration(),_.scrollTrigger.start,_.scrollTrigger.end,Pe):Pe)+Ot,an=f)),gt=zm(gt,"end",P),Ie=Math.max(Pe,Zm(gt||(an?"100% 0":Ft),an,je,A,Te()+Ot,Je,Ye,P,qe,H,V,Ft,_,P._endClamp&&"_endClamp"))||-.001,Ot=0,Wt=ri;Wt--;)Xt=et[Wt]||{},vi=Xt.pin,vi&&Xt.start-Xt._pinPush<=Pe&&!_&&Xt.end>0&&(en=Xt.end-(P._startClamp?Math.max(0,Xt.start):Xt.start),(vi===f&&Xt.start-Xt._pinPush<Pe||vi===bn)&&isNaN(St)&&(Ot+=en*(1-Xt.progress)),vi===h&&(Mt+=en));if(Pe+=Ot,Ie+=Ot,P._startClamp&&(P._startClamp+=Ot),P._endClamp&&!Wn&&(P._endClamp=Ie||-.001,Ie=Math.min(Ie,$i(N,A))),it=Ie-Pe||(Pe-=.01)&&.001,jt&&(ve=Le.utils.clamp(0,1,Le.utils.normalize(Pe,Ie,I))),P._pinPush=Mt,at&&Ot&&(en={},en[A.a]="+="+Ot,bn&&(en[A.p]="-="+Te()),Le.set([at,Je],en)),h&&!(Ff&&P.end>=$i(N,A)))en=Ti(h),ta=A===tn,si=Te(),ht=parseFloat(Be(A.a))+Mt,!Ft&&Ie>1&&(E=(B?vt.scrollingElement||fi:N).style,E={style:E,value:E["overflow"+A.a.toUpperCase()]},B&&Ti(_t)["overflow"+A.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+A.a.toUpperCase()]="scroll")),If(h,ut,en),F=ec(h),on=vr(h,!0),to=V&&_r(N,ta?Cn:tn)(),p?(R=[p+A.os2,it+Mt+hn],R.t=ut,Wt=p===nn?cc(h,A)+it+Mt:0,Wt&&(R.push(A.d,Wt+hn),ut.style.flexBasis!=="auto"&&(ut.style.flexBasis=Wt+hn)),Ma(R),bn&&et.forEach(function(G){G.pin===bn&&G.vars.pinSpacing!==!1&&(G._subPinOffset=!0)}),V&&Te(I)):(Wt=cc(h,A),Wt&&ut.style.flexBasis!=="auto"&&(ut.style.flexBasis=Wt+hn)),V&&(ln={top:on.top+(ta?si-Pe:to)+hn,left:on.left+(ta?to:si-Pe)+hn,boxSizing:"border-box",position:"fixed"},ln[Es]=ln["max"+Sa]=Math.ceil(on.width)+hn,ln[As]=ln["max"+Xf]=Math.ceil(on.height)+hn,ln[bi]=ln[bi+Po]=ln[bi+Ro]=ln[bi+Io]=ln[bi+Co]="0",ln[nn]=en[nn],ln[nn+Po]=en[nn+Po],ln[nn+Ro]=en[nn+Ro],ln[nn+Io]=en[nn+Io],ln[nn+Co]=en[nn+Co],Ut=Nx(Rt,ln,S),Wn&&Te(0)),i?(Ml=i._initted,Af(1),i.render(i.duration(),!0,!0),Oe=Be(A.a)-ht+it+Mt,k=Math.abs(it-Oe)>1,V&&k&&Ut.splice(Ut.length-2,2),i.render(0,!0,!0),Ml||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Af(0)):Oe=it,E&&(E.value?E.style["overflow"+A.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+A.a));else if(f&&Te()&&!_)for(on=f.parentNode;on&&on!==_t;)on._pinOffset&&(Pe-=on._pinOffset,Ie-=on._pinOffset),on=on.parentNode;Ur&&Ur.forEach(function(G){return G.revert(!1,!0)}),P.start=Pe,P.end=Ie,he=Ce=Wn?I:Te(),!_&&!Wn&&!Jr&&(he<I&&Te(I),P.scroll.rec=0),P.revert(!1,!0),pe=In(),we&&($=-1,we.restart(!0)),Pn=0,i&&L&&(i._initted||K)&&i.progress()!==K&&i.progress(K||0,!0).render(i.time(),!0,!0),(jt||ve!==P.progress||_||x||i&&!i._initted)&&(i&&!L&&(i._initted||ve||i.vars.immediateRender!==!1)&&i.totalProgress(_&&Pe<-.001&&!ve?Le.utils.normalize(Pe,Ie,0):ve,!0),P.progress=jt||(he-Pe)/it===ve?0:ve),h&&p&&(ut._pinOffset=Math.round(P.progress*Oe)),W&&W.invalidate(),isNaN(U)||(U-=Le.getProperty(J,A.p),Y-=Le.getProperty(Ye,A.p),tc(J,A,U),tc(at,A,U-(ye||0)),tc(Ye,A,Y),tc(Je,A,Y-(ye||0))),jt&&!Wn&&P.update(),u&&!Wn&&!pt&&(pt=!0,u(P),pt=!1)}},P.getVelocity=function(){return(Te()-Ce)/(In()-So)*1e3||0},P.endAnimation=function(){Mo(P.callbackAnimation),i&&(W?W.progress(1):i.paused()?L||Mo(i,P.direction<0,1):Mo(i,i.reversed()))},P.labelToScroll=function(re){return i&&i.labels&&(Pe||P.refresh()||Pe)+i.labels[re]/i.duration()*it||0},P.getTrailing=function(re){var oe=et.indexOf(P),te=P.direction>0?et.slice(0,oe).reverse():et.slice(oe+1);return(hi(re)?te.filter(function(ye){return ye.vars.preventOverlaps===re}):te).filter(function(ye){return P.direction>0?ye.end<=Pe:ye.start>=Ie})},P.update=function(re,oe,te){if(!(_&&!te&&!re)){var ye=Wn===!0?I:P.scroll(),je=re?0:(ye-Pe)/it,qe=je<0?0:je>1?1:je||0,Ft=P.progress,jt,Ot,Mt,gt,an,St,bn,ri;if(oe&&(Ce=he,he=_?Te():ye,y&&(_e=me,me=i&&!L?i.totalProgress():qe)),m&&h&&!Pn&&!Zl&&wi&&(!qe&&Pe<ye+(ye-Ce)/(In()-So)*m?qe=1e-4:qe===1&&Ie>ye+(ye-Ce)/(In()-So)*m&&(qe=.9999)),qe!==Ft&&P.enabled){if(jt=P.isActive=!!qe&&qe<1,Ot=!!Ft&&Ft<1,St=jt!==Ot,an=St||!!qe!=!!Ft,P.direction=qe>Ft?1:-1,P.progress=qe,an&&!Pn&&(Mt=qe&&!Ft?0:qe===1?1:Ft===1?2:3,L&&(gt=!St&&O[Mt+1]!=="none"&&O[Mt+1]||O[Mt],ri=i&&(gt==="complete"||gt==="reset"||gt in i))),C&&(St||ri)&&(ri||d||!i)&&(Ln(C)?C(P):P.getTrailing(C).forEach(function(si){return si.endAnimation()})),L||(W&&!Pn&&!Zl?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo("totalProgress",qe,i._tTime/i._tDur):(W.vars.totalProgress=qe,W.invalidate().restart())):i&&i.totalProgress(qe,!!(Pn&&(pe||re)))),h){if(re&&p&&(ut.style[p+A.os2]=Ge),!V)fe(To(ht+Oe*qe));else if(an){if(bn=!re&&qe>Ft&&Ie+1>ye&&ye+1>=$i(N,A),S)if(!re&&(jt||bn)){var Wt=vr(h,!0),en=ye-Pe;Jm(h,_t,Wt.top+(A===tn?en:0)+hn,Wt.left+(A===tn?0:en)+hn)}else Jm(h,ut);Ma(jt||bn?Ut:F),k&&qe<1&&jt||fe(ht+(qe===1&&!bn?Oe:0))}}y&&!ge.tween&&!Pn&&!Zl&&we.restart(!0),o&&(St||T&&qe&&(qe<1||!Rf))&&Do(o.targets).forEach(function(si){return si.classList[jt||T?"add":"remove"](o.className)}),a&&!L&&!re&&a(P),an&&!Pn?(L&&(ri&&(gt==="complete"?i.pause().totalProgress(1):gt==="reset"?i.restart(!0).pause():gt==="restart"?i.restart(!0):i[gt]()),a&&a(P)),(St||!Rf)&&(c&&St&&ma(P,c),q[Mt]&&ma(P,q[Mt]),T&&(qe===1?P.kill(!1,1):q[Mt]=0),St||(Mt=qe===1?1:3,q[Mt]&&ma(P,q[Mt]))),b&&!jt&&Math.abs(P.getVelocity())>(wo(b)?b:2500)&&(Mo(P.callbackAnimation),W?W.progress(1):Mo(i,gt==="reverse"?1:!qe,1))):L&&a&&!Pn&&a(P)}if(se){var on=_?ye/_.duration()*(_._caScrollDist||0):ye;w(on+(J._isFlipped?1:0)),se(on)}ae&&ae(-ye/_.duration()*(_._caScrollDist||0))}},P.enable=function(re,oe){P.enabled||(P.enabled=!0,xn(N,"resize",Eo),B||xn(N,"scroll",_a),le&&xn(r,"refreshInit",le),re!==!1&&(P.progress=ve=0,he=Ce=$=Te()),oe!==!1&&P.refresh())},P.getTween=function(re){return re&&ge?ge.tween:W},P.setPositions=function(re,oe,te,ye){if(_){var je=_.scrollTrigger,qe=_.duration(),Ft=je.end-je.start;re=je.start+Ft*re/qe,oe=je.start+Ft*oe/qe}P.refresh(!1,!1,{start:km(re,te&&!!P._startClamp),end:km(oe,te&&!!P._endClamp)},ye),P.update()},P.adjustPinSpacing=function(re){if(R&&re){var oe=R.indexOf(A.d)+1;R[oe]=parseFloat(R[oe])+re+hn,R[1]=parseFloat(R[1])+re+hn,Ma(R)}},P.disable=function(re,oe){if(re!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,oe||W&&W.pause(),I=0,Q&&(Q.uncache=1),le&&_n(r,"refreshInit",le),we&&(we.pause(),ge.tween&&ge.tween.kill()&&(ge.tween=0)),!B)){for(var te=et.length;te--;)if(et[te].scroller===N&&et[te]!==P)return;_n(N,"resize",Eo),B||_n(N,"scroll",_a)}},P.kill=function(re,oe){P.disable(re,oe),W&&!oe&&W.kill(),l&&delete Of[l];var te=et.indexOf(P);te>=0&&et.splice(te,1),te===Hn&&sc>0&&Hn--,te=0,et.forEach(function(ye){return ye.scroller===P.scroller&&(te=1)}),te||Wn||Jr||(P.scroll.rec=0),i&&(i.scrollTrigger=null,re&&i.revert({kill:!1}),oe||i.kill()),at&&[at,Je,J,Ye].forEach(function(ye){return ye.parentNode&&ye.parentNode.removeChild(ye)}),Lo===P&&(Lo=0),h&&(Q&&(Q.uncache=1),te=0,et.forEach(function(ye){return ye.pin===h&&te++}),te||(Q.spacer=0)),n.onKill&&n.onKill(P)},et.push(P),P.enable(!1,!1),ce&&ce(P),i&&i.add&&!it){var ee=P.update;P.update=function(){P.update=ee,$e.cache++,Pe||Ie||P.refresh()},Le.delayedCall(.01,P.update),it=.01,Pe=Ie=0}else P.refresh();h&&Ix()},r.register=function(n){return xa||(Le=n||s0(),r0()&&window.document&&r.enable(),xa=bo),xa},r.defaults=function(n){if(n)for(var i in n)Ql[i]=n[i];return Ql},r.disable=function(n,i){bo=0,et.forEach(function(a){return a[i?"kill":"disable"](n)}),_n(tt,"wheel",_a),_n(vt,"scroll",_a),clearInterval(Yl),_n(vt,"touchcancel",Ji),_n(_t,"touchstart",Ji),$l(_n,vt,"pointerdown,touchstart,mousedown",Gm),$l(_n,vt,"pointerup,touchend,mouseup",Vm),lc.kill(),Jl(_n);for(var s=0;s<$e.length;s+=3)Kl(_n,$e[s],$e[s+1]),Kl(_n,$e[s],$e[s+2])},r.enable=function(){if(tt=window,vt=document,fi=vt.documentElement,_t=vt.body,Le){if(Do=Le.utils.toArray,Ao=Le.utils.clamp,Uf=Le.core.context||Ji,Af=Le.core.suppressOverwrites||Ji,Gf=tt.history.scrollRestoration||"auto",Bf=tt.pageYOffset||0,Le.core.globals("ScrollTrigger",r),_t){bo=1,ya=document.createElement("div"),ya.style.height="100vh",ya.style.position="absolute",m0(),Tx(),Jt.register(Le),r.isTouch=Jt.isTouch,Zr=Jt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Nf=Jt.isTouch===1,xn(tt,"wheel",_a),kf=[tt,vt,fi,_t],Le.matchMedia?(r.matchMedia=function(u){var d=Le.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},Le.addEventListener("matchMediaInit",function(){d0(),Yf()}),Le.addEventListener("matchMediaRevert",function(){return f0()}),Le.addEventListener("matchMedia",function(){ws(0,1),Is("matchMedia")}),Le.matchMedia().add("(orientation: portrait)",function(){return Pf(),Pf})):console.warn("Requires GSAP 3.11.0 or later"),Pf(),xn(vt,"scroll",_a);var n=_t.hasAttribute("style"),i=_t.style,s=i.borderTopStyle,a=Le.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=vr(_t),tn.m=Math.round(o.top+tn.sc())||0,Cn.m=Math.round(o.left+Cn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(_t.setAttribute("style",""),_t.removeAttribute("style")),Yl=setInterval(Xm,250),Le.delayedCall(.5,function(){return Zl=0}),xn(vt,"touchcancel",Ji),xn(_t,"touchstart",Ji),$l(xn,vt,"pointerdown,touchstart,mousedown",Gm),$l(xn,vt,"pointerup,touchend,mouseup",Vm),Df=Le.utils.checkPrefix("transform"),ac.push(Df),xa=In(),lc=Le.delayedCall(.2,ws).pause(),va=[vt,"visibilitychange",function(){var u=tt.innerWidth,d=tt.innerHeight;vt.hidden?(Om=u,Bm=d):(Om!==u||Bm!==d)&&Eo()},vt,"DOMContentLoaded",ws,tt,"load",ws,tt,"resize",Eo],Jl(xn),et.forEach(function(u){return u.enable(0,1)}),l=0;l<$e.length;l+=3)Kl(_n,$e[l],$e[l+1]),Kl(_n,$e[l],$e[l+2])}else if(vt){var c=function u(){r.enable(),vt.removeEventListener("DOMContentLoaded",u)};vt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Rf=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Yl)||(Yl=i)&&setInterval(Xm,i),"ignoreMobileResize"in n&&(Nf=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Jl(_n)||Jl(xn,n.autoRefreshEvents||"none"),t0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Gn(n),a=$e.indexOf(s),o=Cs(s);~a&&$e.splice(a,o?6:2),i&&(o?Di.unshift(tt,i,_t,i,fi,i):Di.unshift(s,i))},r.clearMatchMedia=function(n){et.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(hi(n)?Gn(n):n).getBoundingClientRect(),o=a[s?Es:As]*i||0;return s?a.right-o>0&&a.left+o<tt.innerWidth:a.bottom-o>0&&a.top+o<tt.innerHeight},r.positionInViewport=function(n,i,s){hi(n)&&(n=Gn(n));var a=n.getBoundingClientRect(),o=a[s?Es:As],l=i==null?o/2:i in uc?uc[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/tt.innerWidth:(a.top+l)/tt.innerHeight},r.killAll=function(n){if(et.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ps.killAll||[];Ps={},i.forEach(function(s){return s()})}},r})();Ze.version="3.15.1";Ze.saveStyles=function(r){return r?Do(r).forEach(function(e){if(e&&e.style){var t=ui.indexOf(e);t>=0&&ui.splice(t,5),ui.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Le.core.getCache(e),Uf())}}):ui};Ze.revert=function(r,e){return Yf(!r,e)};Ze.create=function(r,e){return new Ze(r,e)};Ze.refresh=function(r){return r?Eo(!0):(xa||Ze.register())&&ws(!0)};Ze.update=function(r){return++$e.cache&&yr(r===!0?2:0)};Ze.clearScrollMemory=p0;Ze.maxScroll=function(r,e){return $i(r,e?Cn:tn)};Ze.getScrollFunc=function(r,e){return _r(Gn(r),e?Cn:tn)};Ze.getById=function(r){return Of[r]};Ze.getAll=function(){return et.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Ze.isScrolling=function(){return!!wi};Ze.snapDirectional=qf;Ze.addEventListener=function(r,e){var t=Ps[r]||(Ps[r]=[]);~t.indexOf(e)||t.push(e)};Ze.removeEventListener=function(r,e){var t=Ps[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Ze.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var d=[],f=[],h=Le.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(p){d.length||h.restart(!0),d.push(p.trigger),f.push(p),s<=d.length&&h.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Ln(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Ln(s)&&(s=s(),xn(Ze,"refresh",function(){return s=e.batchMax()})),Do(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(Ze.create(c))}),t};var Km=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Lf=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Jt.isTouch?" pinch-zoom":""):"none",e===fi&&r(_t,t)},nc={auto:1,scroll:1},Fx=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Le.core.getCache(s),o=In(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==_t&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(nc[(l=Ti(s)).overflowY]||nc[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!Cs(s)&&(nc[(l=Ti(s)).overflowY]||nc[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},_0=function(e,t,n,i){return Jt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Fx,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&xn(vt,Jt.eventTypes[0],jm,!1,!0)},onDisable:function(){return _n(vt,Jt.eventTypes[0],jm,!0)}})},Ox=/(input|label|select|textarea)/i,Qm,jm=function(e){var t=Ox.test(e.target.tagName);(t||Qm)&&(e._gsapAllow=!0,Qm=t)},Bx=function(e){Ts(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=Gn(e.target)||fi,u=Le.core.globals().ScrollSmoother,d=u&&u.get(),f=Zr&&(e.content&&Gn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=_r(c,tn),p=_r(c,Cn),x=1,m=(Jt.isTouch&&tt.visualViewport?tt.visualViewport.scale*tt.visualViewport.width:tt.outerWidth)/tt.innerWidth,g=0,v=Ln(i)?function(){return i(o)}:function(){return i||2.8},T,y,S=_0(c,e.type,!0,s),M=function(){return y=!1},_=Ji,b=Ji,C=function(){l=$i(c,tn),b=Ao(Zr?1:0,l),n&&(_=Ao(0,$i(c,Cn))),T=Rs},A=function(){f._gsap.y=To(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},L=function(){if(y){requestAnimationFrame(M);var Z=To(o.deltaY/2),H=b(h.v-Z);if(f&&H!==h.v+h.offset){h.offset=H-h.v;var P=To((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",f._gsap.y=P+"px",h.cacheID=$e.cache,yr()}return!0}h.offset&&A(),y=!0},N,D,B,V,q=function(){C(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return f&&Le.set(f,{y:"+=0"}),e.ignoreCheck=function(O){return Zr&&O.type==="touchmove"&&L(O)||x>1.05&&O.type!=="touchstart"||o.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){y=!1;var O=x;x=To((tt.visualViewport&&tt.visualViewport.scale||1)/m),N.pause(),O!==x&&Lf(c,x>1.01?!0:n?!1:"x"),D=p(),B=h(),C(),T=Rs},e.onRelease=e.onGestureStart=function(O,Z){if(h.offset&&A(),!Z)V.restart(!0);else{$e.cache++;var H=v(),P,le;n&&(P=p(),le=P+H*.05*-O.velocityX/.227,H*=Km(p,P,le,$i(c,Cn)),N.vars.scrollX=_(le)),P=h(),le=P+H*.05*-O.velocityY/.227,H*=Km(h,P,le,$i(c,tn)),N.vars.scrollY=b(le),N.invalidate().duration(H).play(.01),(Zr&&N.vars.scrollY>=l||P>=l-1)&&Le.to({},{onUpdate:q,duration:H})}a&&a(O)},e.onWheel=function(){N._ts&&N.pause(),In()-g>1e3&&(T=0,g=In())},e.onChange=function(O,Z,H,P,le){if(Rs!==T&&C(),Z&&n&&p(_(P[2]===Z?D+(O.startX-O.x):p()+Z-P[1])),H){h.offset&&A();var Me=le[2]===H,ke=Me?B+O.startY-O.y:h()+H-le[1],$=b(ke);Me&&ke!==$&&(B+=$-ke),h($)}(H||Z)&&yr()},e.onEnable=function(){Lf(c,n?!1:"x"),Ze.addEventListener("refresh",q),xn(tt,"resize",q),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=p.smooth=!1),S.enable()},e.onDisable=function(){Lf(c,!0),_n(tt,"resize",q),Ze.removeEventListener("refresh",q),S.kill()},e.lockAxis=e.lockAxis!==!1,o=new Jt(e),o.iOS=Zr,Zr&&!h()&&h(1),Zr&&Le.ticker.add(Ji),V=o._dc,N=Le.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:g0(h,h(),function(){return N.pause()})},onUpdate:yr,onComplete:V.vars.onComplete}),o};Ze.sort=function(r){if(Ln(r))return et.sort(r);var e=tt.pageYOffset||0;return Ze.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+tt.innerHeight}),et.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Ze.observe=function(r){return new Jt(r)};Ze.normalizeScroll=function(r){if(typeof r>"u")return Vn;if(r===!0&&Vn)return Vn.enable();if(r===!1){Vn&&Vn.kill(),Vn=r;return}var e=r instanceof Jt?r:Bx(r);return Vn&&Vn.target===e.target&&Vn.kill(),Cs(e.target)&&(Vn=e),e};Ze.core={_getVelocityProp:ql,_inputObserver:_0,_scrollers:$e,_proxies:Di,bridge:{ss:function(){wi||Is("scrollStart"),wi=In()},ref:function(){return Pn}}};s0()&&Le.registerPlugin(Ze);var K0=0,Rd=1,Q0=2;var sl=1,j0=2,Xa=3,os=0,Yn=1,sr=2,Ws=0,qa=1,Xs=2,Cd=3,Pd=4,eg=5;var qs=100,tg=101,ng=102,ig=103,rg=104,sg=200,ag=201,og=202,lg=203,Id=204,Ld=205,cg=206,ug=207,hg=208,fg=209,dg=210,pg=211,mg=212,gg=213,_g=214,Hc=0,Wc=1,Xc=2,Oa=3,qc=4,Yc=5,Zc=6,Jc=7,Dd=0,xg=1,vg=2,ar=0,Nd=1,Ud=2,Fd=3,Od=4,Bd=5,zd=6,kd=7;var Gd=300,Cr=301,ls=302,al=303,ol=304,$c=1e3,ji=1001,Kc=1002,Ht=1003,Iu=1004;var Vd=1005;var qn=1006,yg=1007;var Ys=1008;var xi=1009,Hd=1010,Wd=1011,Ya=1012,Lu=1013,ki=1014,ii=1015,Gi=1016,Du=1017,Nu=1018,Zs=1020,Xd=35902,qd=35899,Yd=1021,Zd=1022,Vi=1023,tr=1026,or=1027,Jd=1028,Uu=1029,cs=1030,Fu=1031;var Ou=1033,ll=33776,cl=33777,ul=33778,hl=33779,Bu=35840,zu=35841,ku=35842,Gu=35843,Vu=36196,Hu=37492,Wu=37496,Xu=37488,qu=37489,fl=37490,Yu=37491,Zu=37808,Ju=37809,$u=37810,Ku=37811,Qu=37812,ju=37813,eh=37814,th=37815,nh=37816,ih=37817,rh=37818,sh=37819,ah=37820,oh=37821,lh=36492,ch=36494,uh=36495,hh=36283,fh=36284,dl=36285,dh=36286;var Vo=2300,Qc=2301,Gc=2302,Md=2303,Sd=2400,bd=2401,Td=2402;var Mg=3200;var $d=0,Sg=1,Pr="",mi="srgb",Os="srgb-linear",Ho="linear",xt="srgb";var Vc=7680;var bg=519,Tg=512,wg=513,Eg=514,Kd=515,Ag=516,Rg=517,Qd=518,jd=519,Cg=35044;var ep="300 es",Ai=2e3,Wo=2001;function zx(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var kx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kx.Float16Array=Float16Array);function Gx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Xo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Pg(){let r=Xo("canvas");return r.style.display="block",r}var x0={},Ba=null;function tp(...r){let e="THREE."+r.shift();Ba?Ba("log",e,...r):console.log(e,...r)}function Ig(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ve(...r){r=Ig(r);let e="THREE."+r.shift();if(Ba)Ba("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function He(...r){r=Ig(r);let e="THREE."+r.shift();if(Ba)Ba("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function er(...r){let e=r.join(" ");e in x0||(x0[e]=!0,Ve(...r))}function Lg(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Dg={[Hc]:Hc,[Xc]:Zc,[qc]:qc,[Oa]:Yc,[Wc]:Wc,[Zc]:Xc,[Jc]:Jc,[Yc]:Oa},nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zf=Math.PI/180,jc=180/Math.PI;function pl(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[r&255]+Dn[r>>8&255]+Dn[r>>16&255]+Dn[r>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function nt(r,e,t){return Math.max(e,Math.min(t,r))}function Vx(r,e){return(r%e+e)%e}function Jf(r,e,t){return(1-t)*r+t*e}function ph(r){return Math.pow(2,Math.floor(Math.log2(r)))}function np(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hx(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=np(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Wx(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=np(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=s[a+0],h=s[a+1],p=s[a+2],x=s[a+3];if(d!==x||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*x;m<0&&(f=-f,h=-h,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,o=Math.sin(o*v)/T,l=l*g+f*o,c=c*g+h*o,u=u*g+p*o,d=d*g+x*o}else{l=l*g+f*o,c=c*g+h*o,u=u*g+p*o,d=d*g+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[a],f=s[a+1],h=s[a+2],p=s[a+3];return e[t]=o*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-o*h,e[t+2]=c*p+u*h+o*f-l*d,e[t+3]=u*p-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(s/2),f=l(n/2),h=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-i)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(s+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(s-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(v0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(v0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=i+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $f.copy(this).projectOnVector(e),this.sub($f)}reflect(e){return this.sub($f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$f=new z,v0=new Ri,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],T=i[4],y=i[7],S=i[2],M=i[5],_=i[8];return s[0]=a*x+o*v+l*S,s[3]=a*m+o*T+l*M,s[6]=a*g+o*y+l*_,s[1]=c*x+u*v+d*S,s[4]=c*m+u*T+d*M,s[7]=c*g+u*y+d*_,s[2]=f*x+h*v+p*S,s[5]=f*m+h*T+p*M,s[8]=f*g+h*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,h=c*s-a*l,p=t*d+n*f+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*c-u*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(u*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=h*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kf.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kf.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kf=new Xe,y0=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),M0=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xx(){let r={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(i.r=Er(i.r),i.g=Er(i.g),i.b=Er(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(i.r=Fa(i.r),i.g=Fa(i.g),i.b=Fa(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pr?Ho:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Os]:{primaries:e,whitePoint:n,transfer:Ho,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),r}var st=Xx();function Er(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Fa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ba,eu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ba===void 0&&(ba=Xo("canvas")),ba.width=e.width,ba.height=e.height;let i=ba.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ba}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Er(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Er(t[n]/255)*255):t[n]=Er(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qx=0,za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=pl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Qf(i[a].image)):s.push(Qf(i[a]))}else s=Qf(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Qf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?eu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Yx=0,jf=new z,ni=class r extends nr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ji,i=ji,s=qn,a=Ys,o=Vi,l=xi,c=r.DEFAULT_ANISOTROPY,u=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=pl(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jf).x}get height(){return this.source.getSize(jf).y}get depth(){return this.source.getSize(jf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $c:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $c:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Gd;ni.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(h+1)/2,S=(g+1)/2,M=(u+f)/4,_=(d+x)/4,b=(p+m)/4;return T>y&&T>S?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=M/n,s=_/n):y>S?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=M/i,s=b/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=_/s,i=b/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tu=class extends nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ni({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new za(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends tu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qo=class extends ni{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nu=class extends ni{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,a,o,l,c,u,d,f,h,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,d,f,h,p,x,m)}set(e,t,n,i,s,a,o,l,c,u,d,f,h,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ta.setFromMatrixColumn(e,0).length(),s=1/Ta.setFromMatrixColumn(e,1).length(),a=1/Ta.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=a*u,h=a*d,p=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+h*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,p=c*u,x=c*d;t[0]=f+x*o,t[4]=p*o-h,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,p=c*u,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=p+h*o,t[1]=h+p*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,h=a*d,p=o*u,x=o*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=h*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,h=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-f*d,t[8]=p*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,h=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=a*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=o*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zx,e,Jx)}lookAt(e,t,n){let i=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),$r.crossVectors(n,di),$r.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),$r.crossVectors(n,di)),$r.normalize(),fc.crossVectors(di,$r),i[0]=$r.x,i[4]=fc.x,i[8]=di.x,i[1]=$r.y,i[5]=fc.y,i[9]=di.y,i[2]=$r.z,i[6]=fc.z,i[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],T=n[7],y=n[11],S=n[15],M=i[0],_=i[4],b=i[8],C=i[12],A=i[1],L=i[5],N=i[9],D=i[13],B=i[2],V=i[6],q=i[10],O=i[14],Z=i[3],H=i[7],P=i[11],le=i[15];return s[0]=a*M+o*A+l*B+c*Z,s[4]=a*_+o*L+l*V+c*H,s[8]=a*b+o*N+l*q+c*P,s[12]=a*C+o*D+l*O+c*le,s[1]=u*M+d*A+f*B+h*Z,s[5]=u*_+d*L+f*V+h*H,s[9]=u*b+d*N+f*q+h*P,s[13]=u*C+d*D+f*O+h*le,s[2]=p*M+x*A+m*B+g*Z,s[6]=p*_+x*L+m*V+g*H,s[10]=p*b+x*N+m*q+g*P,s[14]=p*C+x*D+m*O+g*le,s[3]=v*M+T*A+y*B+S*Z,s[7]=v*_+T*L+y*V+S*H,s[11]=v*b+T*N+y*q+S*P,s[15]=v*C+T*D+y*O+S*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*h-c*f,T=o*h-c*d,y=o*f-l*d,S=a*h-c*u,M=a*f-l*u,_=a*d-o*u;return t*(x*v-m*T+g*y)-n*(p*v-m*S+g*M)+i*(p*T-x*S+g*_)-s*(p*y-x*M+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,T=t*l-i*a,y=t*c-s*a,S=n*l-i*o,M=n*c-s*o,_=i*c-s*l,b=u*x-d*p,C=u*m-f*p,A=u*g-h*p,L=d*m-f*x,N=d*g-h*x,D=f*g-h*m,B=v*D-T*N+y*L+S*A-M*C+_*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(o*D-l*N+c*L)*V,e[1]=(i*N-n*D-s*L)*V,e[2]=(x*_-m*M+g*S)*V,e[3]=(f*M-d*_-h*S)*V,e[4]=(l*A-a*D-c*C)*V,e[5]=(t*D-i*A+s*C)*V,e[6]=(m*y-p*_-g*T)*V,e[7]=(u*_-f*y+h*T)*V,e[8]=(a*N-o*A+c*b)*V,e[9]=(n*A-t*N-s*b)*V,e[10]=(p*M-x*y+g*v)*V,e[11]=(d*y-u*M-h*v)*V,e[12]=(o*C-a*L-l*b)*V,e[13]=(t*L-n*C+i*b)*V,e[14]=(x*T-p*S-m*v)*V,e[15]=(u*S-d*T+f*v)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,h=s*u,p=s*d,x=a*u,m=a*d,g=o*d,v=l*c,T=l*u,y=l*d,S=n.x,M=n.y,_=n.z;return i[0]=(1-(x+g))*S,i[1]=(h+y)*S,i[2]=(p-T)*S,i[3]=0,i[4]=(h-y)*M,i[5]=(1-(f+g))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(p+T)*_,i[9]=(m-v)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Ta.set(i[0],i[1],i[2]).length(),o=Ta.set(i[4],i[5],i[6]).length(),l=Ta.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Ni.copy(this);let c=1/a,u=1/o,d=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,t.setFromRotationMatrix(Ni),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Ai,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Ai)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Wo)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Ai,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Ai)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Wo)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ta=new z,Ni=new wt,Zx=new z(0,0,0),Jx=new z(1,1,1),$r=new z,fc=new z,di=new z,S0=new wt,b0=new Ri,ir=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return S0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return b0.setFromEuler(this),this.setFromQuaternion(b0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ir.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$x=0,T0=new z,wa=new Ri,Mr=new wt,dc=new z,Uo=new z,Kx=new z,Qx=new Ri,w0=new z(1,0,0),E0=new z(0,1,0),A0=new z(0,0,1),R0={type:"added"},jx={type:"removed"},Ea={type:"childadded",child:null},ed={type:"childremoved",child:null},td=!0,nd=!0,Ci=class r extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=pl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new z,t=new ir,n=new Ri,i=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new Xe}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=td,this.matrixWorldAutoUpdate=nd,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(w0,e)}rotateY(e){return this.rotateOnAxis(E0,e)}rotateZ(e){return this.rotateOnAxis(A0,e)}translateOnAxis(e,t){return T0.copy(e).applyQuaternion(this.quaternion),this.position.add(T0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(w0,e)}translateY(e){return this.translateOnAxis(E0,e)}translateZ(e){return this.translateOnAxis(A0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dc.copy(e):dc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(Uo,dc,this.up):Mr.lookAt(dc,Uo,this.up),this.quaternion.setFromRotationMatrix(Mr),i&&(Mr.extractRotation(i.matrixWorld),wa.setFromRotationMatrix(Mr),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(R0),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jx),ed.child=e,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(R0),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,Kx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return er('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_AUTO_UPDATE(e){er('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return er('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){er('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd=e}};Ci.DEFAULT_UP=new z(0,1,0);var fn=class extends Ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},ev={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function id(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Vx(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=id(a,s,e+1/3),this.g=id(a,s,e),this.b=id(a,s,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=mi){function n(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mi){let n=Ng[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}copyLinearToSRGB(e){return this.r=Fa(e.r),this.g=Fa(e.g),this.b=Fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mi){return st.workingToColorSpace(Nn.copy(this),e),Math.round(nt(Nn.r*255,0,255))*65536+Math.round(nt(Nn.g*255,0,255))*256+Math.round(nt(Nn.b*255,0,255))}getHexString(e=mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,i=Nn.g,s=Nn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=mi){st.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,i=Nn.b;return e!==mi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Ls),Ui.s===0&&(Ui.h=Ls.h),Ls.s===0&&(Ls.h=Ui.h);let n=Jf(Ui.h,Ls.h,t),i=Jf(Ui.s,Ls.s,t),s=Jf(Ui.l,Ls.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ke;Ke.NAMES=Ng;var Zo=class extends Ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new z,Sr=new z,rd=new z,br=new z,Aa=new z,Ra=new z,C0=new z,sd=new z,ad=new z,od=new z,ld=new Pt,cd=new Pt,ud=new Pt,Jo=class r{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fi.subVectors(e,t),i.cross(Fi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Fi.subVectors(i,t),Sr.subVectors(n,t),rd.subVectors(e,t);let a=Fi.dot(Fi),o=Fi.dot(Sr),l=Fi.dot(rd),c=Sr.dot(Sr),u=Sr.dot(rd),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-o*u)*f,p=(a*u-o*l)*f;return s.set(1-h-p,p,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,br)===null?!1:br.x>=0&&br.y>=0&&br.x+br.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,br)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,br.x),l.addScaledVector(a,br.y),l.addScaledVector(o,br.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return ld.setScalar(0),cd.setScalar(0),ud.setScalar(0),ld.fromBufferAttribute(e,t),cd.fromBufferAttribute(e,n),ud.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ld,s.x),a.addScaledVector(cd,s.y),a.addScaledVector(ud,s.z),a}static isFrontFacing(e,t,n,i){return Fi.subVectors(n,t),Sr.subVectors(e,t),Fi.cross(Sr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Fi.cross(Sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Aa.subVectors(i,n),Ra.subVectors(s,n),sd.subVectors(e,n);let l=Aa.dot(sd),c=Ra.dot(sd);if(l<=0&&c<=0)return t.copy(n);ad.subVectors(e,i);let u=Aa.dot(ad),d=Ra.dot(ad);if(u>=0&&d<=u)return t.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Aa,a);od.subVectors(e,s);let h=Aa.dot(od),p=Ra.dot(od);if(p>=0&&h<=p)return t.copy(s);let x=h*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ra,o);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return C0.subVectors(s,i),o=(d-u)/(d-u+(h-p)),t.copy(i).addScaledVector(C0,o);let g=1/(m+x+f);return a=x*g,o=f*g,t.copy(n).addScaledVector(Aa,a).addScaledVector(Ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},es=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(s,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fo),mc.subVectors(this.max,Fo),Ca.subVectors(e.a,Fo),Pa.subVectors(e.b,Fo),Ia.subVectors(e.c,Fo),!hd(tv,Ca,Pa,Ia,mc)))return!1;Kr.subVectors(Pa,Ca),Qr.subVectors(Ia,Pa),Ds.subVectors(Ca,Ia);let t=[0,-Kr.z,Kr.y,0,-Qr.z,Qr.y,0,-Ds.z,Ds.y,Kr.z,0,-Kr.x,Qr.z,0,-Qr.x,Ds.z,0,-Ds.x,-Kr.y,Kr.x,0,-Qr.y,Qr.x,0,-Ds.y,Ds.x,0];return hd(t,Ca,Pa,Ia,mc)?(gc.crossVectors(Kr,Qr),t=[gc.x,gc.y,gc.z],hd(t,Ca,Pa,Ia,mc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tr=[new z,new z,new z,new z,new z,new z,new z,new z],Oi=new z,pc=new es,Ca=new z,Pa=new z,Ia=new z,Kr=new z,Qr=new z,Ds=new z,Fo=new z,mc=new z,gc=new z,Ns=new z,tv=[1,0,0,0,1,0,0,0,1];function hd(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ns.fromArray(r,s);let o=i.x*Math.abs(Ns.x)+i.y*Math.abs(Ns.y)+i.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),u=n.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var rn=new z,_c=new Fe,nv=0,Sn=class extends nr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cg,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?np(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wx(e,this.array)}};var Ga=class extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Va=class extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},iv=new es,Oo=new z,fd=new z,ts=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):iv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Oo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(fd)),this.expandByPoint(Oo.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rv=0,Ei=new wt,dd=new Ci,La=new z,pi=new es,Bo=new es,Ki=new z,xc=new z,vc=new z,Et=class r extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=pl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zx(e)?Va:Ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return dd.lookAt(e),dd.updateMatrix(),this.applyMatrix4(dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(La).negate(),this.translate(La.x,La.y,La.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(xc.addVectors(this.boundingBox.min,pi.min),vc.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(xc),this.boundingBox.expandByPoint(vc)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Bo.setFromBufferAttribute(o),this.morphTargetsRelative?(xc.addVectors(pi.min,Bo.min),vc.addVectors(pi.max,Bo.max),pi.expandByPoint(xc),pi.expandByPoint(vc)):(pi.expandByPoint(Bo.min),pi.expandByPoint(Bo.max))}pi.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Ki.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ki));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ki.fromBufferAttribute(o,c),l&&(La.fromBufferAttribute(e,c),Ki.add(La)),i=Math.max(i,n.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new z,l[C]=new z;let u=new z,d=new z,f=new z,h=new Fe,p=new Fe,x=new Fe,m=new z,g=new z;function v(C,A,L){c[C]=c[A]=c[L]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),h.fromBufferAttribute(s,C),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,L),d.sub(u),f.sub(u),p.sub(h),x.sub(h);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(N),o[C].add(m),o[A].add(m),o[L].add(m),l[C].add(g),l[A].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,A=T.length;C<A;++C){let L=T[C],N=L.start,D=L.count;for(let B=N,V=Math.min(e.count,N+D);B<V;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new z,S=new z,M=new z,_=new z;function b(C){M.fromBufferAttribute(i,C),_.copy(M);let A=o[C];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),S.crossVectors(_,A);let N=S.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,A=n.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new z,s=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ki.fromBufferAttribute(e,t),Ki.normalize(),e.setXYZ(t,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let g=0;g<u;g++)f[p++]=c[h++]}return new Sn(f,u,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pd=new z,sv=new z,av=new Xe,Bi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=pd.subVectors(n,t).cross(sv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(pd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||av.getNormalMatrix(e),i=this.coplanarPoint(pd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ov=0,Ar=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=pl(),this.name="",this.type="Material",this.blending=qa,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Ld,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wr=new z,md=new z,yc=new z,Mc=new z,Ha=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wr.copy(this.origin).addScaledVector(this.direction,t),wr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){md.copy(e).add(t).multiplyScalar(.5),yc.copy(t).sub(e).normalize(),Mc.copy(this.origin).sub(md);let s=e.distanceTo(t)*.5,a=-this.direction.dot(yc),o=Mc.dot(this.direction),l=-Mc.dot(yc),c=Mc.lengthSq(),u=Math.abs(1-a*a),d,f,h,p;if(u>0)if(d=a*l-o,f=a*o-l,p=s*u,d>=0)if(f>=-p)if(f<=p){let x=1/u;d*=x,f*=x,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(md).addScaledVector(yc,f),h}intersectSphere(e,t){if(e.radius<0)return null;wr.subVectors(e.center,this.origin);let n=wr.dot(this.direction),i=wr.dot(wr)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wr)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,T=n.z-a.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(u),_,b,C,A,L,N,D,B,V,q,O,Z;if(y>=S&&y>=M?(C=l,N=d,V=p,Z=g,l>=0?(_=c,b=u,A=f,L=h,D=x,B=m,q=v,O=T):(_=u,b=c,A=h,L=f,D=m,B=x,q=T,O=v)):S>=M?(C=c,N=f,V=x,Z=v,c>=0?(_=u,b=l,A=h,L=d,D=m,B=p,q=T,O=g):(_=l,b=u,A=d,L=h,D=p,B=m,q=g,O=T)):(C=u,N=h,V=m,Z=T,u>=0?(_=l,b=c,A=d,L=f,D=p,B=x,q=g,O=v):(_=c,b=l,A=f,L=d,D=x,B=p,q=v,O=g)),C===0)return null;let H=_/C,P=b/C,le=1/C,Me=A-H*N,ke=L-P*N,$=D-H*V,pe=B-P*V,ve=q-H*Z,Te=O-P*Z,ge=ve*pe-Te*$,Q=Me*Te-ke*ve,Re=$*ke-pe*Me;if(i){if(ge<0||Q<0||Re<0)return null}else if((ge<0||Q<0||Re<0)&&(ge>0||Q>0||Re>0))return null;let he=ge+Q+Re;if(he===0)return null;let Ce=le*(ge*N+Q*V+Re*Z);return(he>0?Ce<0:Ce>0)?null:this.at(Ce/he,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rr=class extends Ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},P0=new wt,Us=new Ha,Sc=new ts,I0=new z,bc=new z,Tc=new z,wc=new z,L0=new z,D0=new z,N0=new z,Ec=new Fe,Ac=new Fe,Rc=new Fe,gd=new Pt,Cc=new Pt,U0=new z,Pc=new z,dn=class extends Ci{constructor(e=new Et,t=new rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Cc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(gd.fromBufferAttribute(a[c],t),o?Cc.addScaledVector(gd,d):Cc.addScaledVector(gd.sub(n),d))}n.add(Cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(s),Us.copy(e.ray).recast(e.near),!(Sc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Sc,I0)===null||Us.origin.distanceToSquared(I0)>(e.far-e.near)**2))&&(P0.copy(s).invert(),Us.copy(e.ray).applyMatrix4(P0),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,h.start),T=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,S=T;y<S;y+=3){let M=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);i=Ic(this,g,e,n,c,u,d,M,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),T=o.getX(m+1),y=o.getX(m+2);i=Ic(this,a,e,n,c,u,d,v,T,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,S=T;y<S;y+=3){let M=y,_=y+1,b=y+2;i=Ic(this,g,e,n,c,u,d,M,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){let v=m,T=m+1,y=m+2;i=Ic(this,a,e,n,c,u,d,v,T,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function lv(r,e,t,n,i,s,a,o){let l;if(e.side===Yn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===os,o),l===null)return null;Pc.copy(o),Pc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Pc);return c<t.near||c>t.far?null:{distance:c,point:Pc.clone(),object:r}}function Ic(r,e,t,n,i,s,a,o,l,c){r.getVertexAttribute("position",o,bc),r.getVertexAttribute("position",l,Tc),r.getVertexAttribute("position",c,wc);let u=lv(r,e,t,n,bc,Tc,wc,U0);if(u){let d=new z;Jo.getBarycoord(U0,bc,Tc,wc,d),i&&(r.getVertexAttribute("uv",o,Ec),r.getVertexAttribute("uv",l,Ac),r.getVertexAttribute("uv",c,Rc),u.uv=new Fe().addScaledVector(Ec,d.x).addScaledVector(Ac,d.y).addScaledVector(Rc,d.z)),s&&(r.getVertexAttribute("uv1",o,Ec),r.getVertexAttribute("uv1",l,Ac),r.getVertexAttribute("uv1",c,Rc),u.uv1=new Fe().addScaledVector(Ec,d.x).addScaledVector(Ac,d.y).addScaledVector(Rc,d.z)),a&&(r.getVertexAttribute("normal",o,L0),r.getVertexAttribute("normal",l,D0),r.getVertexAttribute("normal",c,N0),u.normal=new z().addScaledVector(L0,d.x).addScaledVector(D0,d.y).addScaledVector(N0,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};Jo.getNormal(bc,Tc,wc,f.normal),u.face=f,u.barycoord=d}return u}var iu=class extends ni{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Ht,u=Ht,d,f){super(null,a,o,l,c,u,i,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=new ts,cv=new Fe(.5,.5),Lc=new z,Bs=class{constructor(e=new Bi,t=new Bi,n=new Bi,i=new Bi,s=new Bi,a=new Bi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],x=s[9],m=s[10],g=s[11],v=s[12],T=s[13],y=s[14],S=s[15];if(i[0].setComponents(c-a,h-u,g-p,S-v).normalize(),i[1].setComponents(c+a,h+u,g+p,S+v).normalize(),i[2].setComponents(c+o,h+d,g+x,S+T).normalize(),i[3].setComponents(c-o,h-d,g-x,S-T).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,h-f,g-m,S-y).normalize();else if(i[4].setComponents(c-l,h-f,g-m,S-y).normalize(),t===Ai)i[5].setComponents(c+l,h+f,g+m,S+y).normalize();else if(t===Wo)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=cv.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Lc.x=i.normal.x>0?e.max.x:e.min.x,Lc.y=i.normal.y>0?e.max.y:e.min.y,Lc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},F0=new wt,ru=class r{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];F0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Bs),n[i].setFromProjectionMatrix(F0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Bs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var zs=class extends Ar{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},su=new z,au=new z,O0=new wt,zo=new Ha,Dc=new ts,_d=new z,B0=new z,ou=class extends Ci{constructor(e=new Et,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)su.fromBufferAttribute(t,i-1),au.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=su.distanceTo(au);e.setAttribute("lineDistance",new ft(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(i),Dc.radius+=s,e.ray.intersectsSphere(Dc)===!1)return;O0.copy(i).invert(),zo.copy(e.ray).applyMatrix4(O0);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=h,m=p-1;x<m;x+=c){let g=u.getX(x),v=u.getX(x+1),T=Nc(this,e,zo,l,g,v,x);T&&t.push(T)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(h),g=Nc(this,e,zo,l,x,m,p-1);g&&t.push(g)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=h,m=p-1;x<m;x+=c){let g=Nc(this,e,zo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Nc(this,e,zo,l,p-1,h,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Nc(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(su.fromBufferAttribute(o,i),au.fromBufferAttribute(o,s),t.distanceSqToSegment(su,au,_d,B0)>n)return;_d.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(_d);if(!(c<e.near||c>e.far))return{distance:c,point:B0.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var z0=new z,k0=new z,ks=class extends ou{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)z0.fromBufferAttribute(t,i),k0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+z0.distanceTo(k0);e.setAttribute("lineDistance",new ft(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lu=class extends Ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},G0=new wt,wd=new Ha,Uc=new ts,Fc=new z,zi=class extends Ci{constructor(e=new Et,t=new lu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(i),Uc.radius+=s,e.ray.intersectsSphere(Uc)===!1)return;G0.copy(i).invert(),wd.copy(e.ray).applyMatrix4(G0);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let p=f,x=h;p<x;p++){let m=c.getX(p);Fc.fromBufferAttribute(d,m),V0(Fc,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let p=f,x=h;p<x;p++)Fc.fromBufferAttribute(d,p),V0(Fc,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function V0(r,e,t,n,i,s,a){let o=wd.distanceSqToPoint(r);if(o<t){let l=new z;wd.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $o=class extends ni{constructor(e=[],t=Cr,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Rr=class extends ni{constructor(e,t,n=ki,i,s,a,o=Ht,l=Ht,c,u=tr,d=1){if(u!==tr&&u!==or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ko=class extends Rr{constructor(e,t=ki,n=Cr,i,s,a=Ht,o=Ht,l,c=tr){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qo=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ns=class r extends Et{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function p(x,m,g,v,T,y,S,M,_,b,C){let A=y/_,L=S/b,N=y/2,D=S/2,B=M/2,V=_+1,q=b+1,O=0,Z=0,H=new z;for(let P=0;P<q;P++){let le=P*L-D;for(let Me=0;Me<V;Me++){let ke=Me*A-N;H[x]=ke*v,H[m]=le*T,H[g]=B,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[g]=M>0?1:-1,u.push(H.x,H.y,H.z),d.push(Me/_),d.push(1-P/b),O+=1}}for(let P=0;P<b;P++)for(let le=0;le<_;le++){let Me=f+le+V*P,ke=f+le+V*(P+1),$=f+(le+1)+V*(P+1),pe=f+(le+1)+V*P;l.push(Me,ke,pe),l.push(ke,$,pe),Z+=6}o.addGroup(h,Z,C),h+=Z,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let u=n[i],f=n[i+1]-u,h=(a-u)/f;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Fe:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],s=[],a=[],o=new z,l=new wt;for(let h=0;h<=e;h++){let p=h/e;i[h]=this.getTangentAt(p,new z)}s[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(nt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(nt(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],h*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},jo=class extends Pi{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Fe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cu=class extends jo{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ip(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,i(a,o,f,h)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var H0=new z,W0=new z,xd=new ip,vd=new ip,yd=new ip,is=class extends Pi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%s]:(W0.subVectors(i[0],i[1]).add(i[0]),c=W0);let d=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(H0.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=H0),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),xd.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,x,m),vd.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,x,m),yd.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(xd.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),vd.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),yd.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(xd.calc(l),vd.calc(l),yd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function X0(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function uv(r,e){let t=1-r;return t*t*e}function hv(r,e){return 2*(1-r)*r*e}function fv(r,e){return r*r*e}function ko(r,e,t,n){return uv(r,e)+hv(r,t)+fv(r,n)}function dv(r,e){let t=1-r;return t*t*t*e}function pv(r,e){let t=1-r;return 3*t*t*r*e}function mv(r,e){return 3*(1-r)*r*r*e}function gv(r,e){return r*r*r*e}function Go(r,e,t,n,i){return dv(r,e)+pv(r,t)+mv(r,n)+gv(r,i)}var uu=class extends Pi{constructor(e=new Fe,t=new Fe,n=new Fe,i=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Fe){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Go(e,i.x,s.x,a.x,o.x),Go(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends Pi{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Go(e,i.x,s.x,a.x,o.x),Go(e,i.y,s.y,a.y,o.y),Go(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fu=class extends Pi{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends Pi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends Pi{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ko(e,i.x,s.x,a.x),ko(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Pi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ko(e,i.x,s.x,a.x),ko(e,i.y,s.y,a.y),ko(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(X0(o,l.x,c.x,u.x,d.x),X0(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Fe().fromArray(i))}return this}},_v=Object.freeze({__proto__:null,ArcCurve:cu,CatmullRomCurve3:is,CubicBezierCurve:uu,CubicBezierCurve3:hu,EllipseCurve:jo,LineCurve:fu,LineCurve3:du,QuadraticBezierCurve:pu,QuadraticBezierCurve3:el,SplineCurve:mu});var tl=class r extends Et{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=nt(i,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/t,d=new z,f=new Fe,h=new z,p=new z,x=new z,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,h.x=g*1,h.y=-m,h.z=g*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(p)}for(let v=0;v<=t;v++){let T=n+v*u*i,y=Math.sin(T),S=Math.cos(T);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*y,d.y=e[M].y,d.z=e[M].x*S,a.push(d.x,d.y,d.z),f.x=v/t,f.y=M/(e.length-1),o.push(f.x,f.y);let _=l[3*M+0]*y,b=l[3*M+1],C=l[3*M+0]*S;c.push(_,b,C)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let y=T+v*e.length,S=y,M=y+e.length,_=y+e.length+1,b=y+1;s.push(S,M,b),s.push(_,b,M)}this.setIndex(s),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var Gs=class r extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,f=t/l,h=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*f-a;for(let T=0;T<c;T++){let y=T*d-s;p.push(y,-v,0),x.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let T=v+c*g,y=v+c*(g+1),S=v+1+c*(g+1),M=v+1+c*g;h.push(T,y,M),h.push(y,S,M)}this.setIndex(h),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},nl=class r extends Et{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],d=e,f=(t-e)/i,h=new z,p=new Fe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=s+m/n*a;h.x=d*Math.cos(g),h.y=d*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}d+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,T=v,y=v+n+1,S=v+n+2,M=v+1;o.push(T,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vs=class r extends Et{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new z,f=new z,h=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],T=g/n,y=a+T*o,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let C=b/t,A=i+C*s;d.x=-M*Math.cos(A),d.y=S,d.z=M*Math.sin(A),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(C+_,1-T),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let T=u[g][v+1],y=u[g][v],S=u[g+1][v],M=u[g+1][v+1];(g!==0||a>0)&&h.push(T,y,M),(g!==n-1||l<Math.PI)&&h.push(y,S,M)}this.setIndex(h),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hs=class r extends Et{constructor(e=new el(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Fe,u=new z,d=[],f=[],h=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(h,2));function x(){for(let T=0;T<t;T++)m(T);m(s===!1?t:0),v(),g()}function m(T){u=e.getPointAt(T/t,u);let y=a.normals[T],S=a.binormals[T];for(let M=0;M<=i;M++){let _=M/i*Math.PI*2,b=Math.sin(_),C=-Math.cos(_);l.x=C*y.x+b*S.x,l.y=C*y.y+b*S.y,l.z=C*y.z+b*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=t;T++)for(let y=1;y<=i;y++){let S=(i+1)*(T-1)+(y-1),M=(i+1)*T+(y-1),_=(i+1)*T+y,b=(i+1)*(T-1)+y;p.push(S,M,b),p.push(M,_,b)}}function v(){for(let T=0;T<=t;T++)for(let y=0;y<=i;y++)c.x=T/t,c.y=y/i,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new _v[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Js(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(q0(i))i.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(q0(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Un(r){let e={};for(let t=0;t<r.length;t++){let n=Js(r[t]);for(let i in n)e[i]=n[i]}return e}function q0(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function xv(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function rp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Ug={clone:Js,merge:Un},vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vv,this.fragmentShader=yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=xv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gu=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var _u=class extends Ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends Ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Oc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var rs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vu=class extends rs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sd,endingEnd:Sd}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case bd:s=e,o=2*t-n;break;case Td:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bd:a=e,l=2*n-t;break;case Td:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,T=(-1-h)*m+(1.5+h)*x+.5*p,y=h*m-h*x;for(let S=0;S!==o;++S)s[S]=g*a[u+S]+v*a[c+S]+T*a[l+S]+y*a[d+S];return s}},yu=class extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*u;return s}},Mu=class extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Su=class extends rs{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let f=o*2,h=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=h*f+p*2,v=d[g],T=d[g+1],y=e*f+p*2,S=u[y],M=u[y+1],_=Sv(n,t,v,S,i);s[p]=Fg(_,x,T,M,m)}return s}};function Fg(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Mv(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Sv(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=Fg(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let l=Mv(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var _i=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Oc(e.settings)&&(n.settings={inTangents:Da(e.settings.inTangents,Array),outTangents:Da(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Su(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Qc:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break;case Md:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return Gc;case this.InterpolantFactoryMethodBezier:return Md}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Oc(this.settings)&&(Y0(this.settings.inTangents,e),Y0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Oc(this.settings)&&(Z0(this.settings.inTangents,e),Z0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Gx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[f+p]||x!==t[h+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Oc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Y0(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Z0(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Qc;var ss=class extends _i{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Vo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}};bu.prototype.ValueTypeName="color";var Tu=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}};Tu.prototype.ValueTypeName="number";var wu=class extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ri.slerpFlat(s,0,a,c-o,a,c,l);return s}},il=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}};il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends _i{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Vo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}};Eu.prototype.ValueTypeName="vector";var Au=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Og=new Au,Ru=class{constructor(e){this.manager=e!==void 0?e:Og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ru.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bc=new z,zc=new Ri,Qi=new z,rl=class extends Ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bc,zc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Bc,zc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,Qi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},jr=new z,J0=new Fe,$0=new Fe,Xn=class extends rl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(Zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jr.x,jr.y).multiplyScalar(-e/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jr.x,jr.y).multiplyScalar(-e/jr.z)}getViewSize(e,t){return this.getViewBounds(e,J0,$0),t.subVectors($0,J0)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zf*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cu=class extends rl{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Na=-90,Ua=1,Wa=class extends Ci{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xn(Na,Ua,e,t);i.layers=this.layers,this.add(i);let s=new Xn(Na,Ua,e,t);s.layers=this.layers,this.add(s);let a=new Xn(Na,Ua,e,t);a.layers=this.layers,this.add(a);let o=new Xn(Na,Ua,e,t);o.layers=this.layers,this.add(o);let l=new Xn(Na,Ua,e,t);l.layers=this.layers,this.add(l);let c=new Xn(Na,Ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pu=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sp="\\[\\]\\.:\\/",bv=new RegExp("["+sp+"]","g"),ap="[^"+sp+"]",Tv="[^"+sp.replace("\\.","")+"]",wv=/((?:WC+[\/:])*)/.source.replace("WC",ap),Ev=/(WCOD+)?/.source.replace("WCOD",Tv),Av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ap),Rv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ap),Cv=new RegExp("^"+wv+Ev+Av+Rv+"$"),Pv=["material","materials","bones","map"],kc=["__proto__","constructor","prototype"],Ed=class{constructor(e,t,n){let i=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bv,"")}static parseTrackName(e){let t=Cv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Pv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(kc.includes(n)||kc.includes(t.objectIndex)||kc.includes(i)||kc.includes(s)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Ed;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jS=new Float32Array(1);var Ad=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function op(r,e,t,n){let i=Iv(n);switch(t){case Yd:return r*e;case Jd:return r*e/i.components*i.byteLength;case Uu:return r*e/i.components*i.byteLength;case cs:return r*e*2/i.components*i.byteLength;case Fu:return r*e*2/i.components*i.byteLength;case Zd:return r*e*3/i.components*i.byteLength;case Vi:return r*e*4/i.components*i.byteLength;case Ou:return r*e*4/i.components*i.byteLength;case ll:case cl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ul:case hl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case zu:case Gu:return Math.max(r,16)*Math.max(e,8)/4;case Bu:case ku:return Math.max(r,8)*Math.max(e,8)/2;case Vu:case Hu:case Xu:case qu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wu:case fl:case Yu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case $u:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ju:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case rh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case sh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ah:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case oh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case lh:case ch:case uh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case hh:case fh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case dl:case dh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Iv(r){switch(r){case xi:case Hd:return{byteLength:1,components:1};case Ya:case Wd:case Gi:return{byteLength:2,components:1};case Du:case Nu:return{byteLength:2,components:4};case ki:case Lu:case ii:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function s1(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function kv(r){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,f=u.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let d=c.array,f=c.updateRanges;if(r.bindBuffer(u,l),f.length===0)r.bufferSubData(u,0,d);else{f.sort(i);let h=0;for(let p=1;p<f.length;p++){let x=f[h],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++h,f[h]=m)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];r.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var Gv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vv=`#ifdef USE_ALPHAHASH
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
#endif`,Hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jv=`#ifdef USE_BATCHING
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
#endif`,$v=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ey=`#ifdef USE_IRIDESCENCE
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
#endif`,ty=`#ifdef USE_BUMPMAP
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uy=`#define PI 3.141592653589793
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
} // validated`,hy=`vec3 transformedNormal = objectNormal;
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
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,py=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,my=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gy="gl_FragColor = linearToOutputTexel( gl_FragColor );",_y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sy=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ay=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ly=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oy=`PhysicalMaterial material;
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
#endif`,By=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,zy=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ky=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$y=`#if defined( USE_POINTS_UV )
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
#endif`,Ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e2=`#if defined( USE_MORPHCOLORS )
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
#endif`,t2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n2=`#ifdef USE_MORPHTARGETS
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
#endif`,i2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c2=`#ifdef USE_NORMALMAP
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
#endif`,u2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,b2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w2=`float getShadowMask() {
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
}`,E2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A2=`#ifdef USE_SKINNING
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
#endif`,R2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C2=`#ifdef USE_SKINNING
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
#endif`,P2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N2=`#ifdef USE_TRANSMISSION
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
#endif`,U2=`#ifdef USE_TRANSMISSION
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
#endif`,F2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G2=`uniform sampler2D t2D;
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
}`,V2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q2=`#include <common>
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
}`,Y2=`#if DEPTH_PACKING == 3200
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
}`,Z2=`#define DISTANCE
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
}`,J2=`#define DISTANCE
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
}`,$2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q2=`uniform float scale;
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
}`,j2=`uniform vec3 diffuse;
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
}`,e3=`#include <common>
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
}`,t3=`uniform vec3 diffuse;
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
}`,n3=`#define LAMBERT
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
}`,i3=`#define LAMBERT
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
}`,r3=`#define MATCAP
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
}`,s3=`#define MATCAP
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
}`,a3=`#define NORMAL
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
}`,o3=`#define NORMAL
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
}`,l3=`#define PHONG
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
}`,c3=`#define PHONG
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
}`,u3=`#define STANDARD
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
}`,h3=`#define STANDARD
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
}`,f3=`#define TOON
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
}`,d3=`#define TOON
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
}`,p3=`uniform float size;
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
}`,m3=`uniform vec3 diffuse;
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
}`,g3=`#include <common>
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
}`,_3=`uniform vec3 color;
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
}`,x3=`uniform float rotation;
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
}`,v3=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Gv,alphahash_pars_fragment:Vv,alphamap_fragment:Hv,alphamap_pars_fragment:Wv,alphatest_fragment:Xv,alphatest_pars_fragment:qv,aomap_fragment:Yv,aomap_pars_fragment:Zv,batching_pars_vertex:Jv,batching_vertex:$v,begin_vertex:Kv,beginnormal_vertex:Qv,bsdfs:jv,iridescence_fragment:ey,bumpmap_pars_fragment:ty,clipping_planes_fragment:ny,clipping_planes_pars_fragment:iy,clipping_planes_pars_vertex:ry,clipping_planes_vertex:sy,color_fragment:ay,color_pars_fragment:oy,color_pars_vertex:ly,color_vertex:cy,common:uy,defaultnormal_vertex:hy,displacementmap_pars_vertex:fy,displacementmap_vertex:dy,emissivemap_fragment:py,emissivemap_pars_fragment:my,colorspace_fragment:gy,colorspace_pars_fragment:_y,envmap_fragment:xy,envmap_common_pars_fragment:vy,envmap_pars_fragment:yy,envmap_pars_vertex:My,envmap_physical_pars_fragment:Ly,envmap_vertex:Sy,fog_vertex:by,fog_pars_vertex:Ty,fog_fragment:wy,fog_pars_fragment:Ey,gradientmap_pars_fragment:Ay,lightmap_pars_fragment:Ry,lights_lambert_fragment:Cy,lights_lambert_pars_fragment:Py,lights_pars_begin:Iy,lights_toon_fragment:Dy,lights_toon_pars_fragment:Ny,lights_phong_fragment:Uy,lights_phong_pars_fragment:Fy,lights_physical_fragment:Oy,lights_physical_pars_fragment:By,lights_fragment_begin:zy,lights_fragment_maps:ky,lights_fragment_end:Gy,lightprobes_pars_fragment:Vy,logdepthbuf_fragment:Hy,logdepthbuf_pars_fragment:Wy,logdepthbuf_pars_vertex:Xy,logdepthbuf_vertex:qy,map_fragment:Yy,map_pars_fragment:Zy,map_particle_fragment:Jy,map_particle_pars_fragment:$y,metalnessmap_fragment:Ky,metalnessmap_pars_fragment:Qy,morphinstance_vertex:jy,morphcolor_vertex:e2,morphnormal_vertex:t2,morphtarget_pars_vertex:n2,morphtarget_vertex:i2,normal_fragment_begin:r2,normal_fragment_maps:s2,normal_pars_fragment:a2,normal_pars_vertex:o2,normal_vertex:l2,normalmap_pars_fragment:c2,clearcoat_normal_fragment_begin:u2,clearcoat_normal_fragment_maps:h2,clearcoat_pars_fragment:f2,iridescence_pars_fragment:d2,opaque_fragment:p2,packing:m2,premultiplied_alpha_fragment:g2,project_vertex:_2,dithering_fragment:x2,dithering_pars_fragment:v2,roughnessmap_fragment:y2,roughnessmap_pars_fragment:M2,shadowmap_pars_fragment:S2,shadowmap_pars_vertex:b2,shadowmap_vertex:T2,shadowmask_pars_fragment:w2,skinbase_vertex:E2,skinning_pars_vertex:A2,skinning_vertex:R2,skinnormal_vertex:C2,specularmap_fragment:P2,specularmap_pars_fragment:I2,tonemapping_fragment:L2,tonemapping_pars_fragment:D2,transmission_fragment:N2,transmission_pars_fragment:U2,uv_pars_fragment:F2,uv_pars_vertex:O2,uv_vertex:B2,worldpos_vertex:z2,background_vert:k2,background_frag:G2,backgroundCube_vert:V2,backgroundCube_frag:H2,cube_vert:W2,cube_frag:X2,depth_vert:q2,depth_frag:Y2,distance_vert:Z2,distance_frag:J2,equirect_vert:$2,equirect_frag:K2,linedashed_vert:Q2,linedashed_frag:j2,meshbasic_vert:e3,meshbasic_frag:t3,meshlambert_vert:n3,meshlambert_frag:i3,meshmatcap_vert:r3,meshmatcap_frag:s3,meshnormal_vert:a3,meshnormal_frag:o3,meshphong_vert:l3,meshphong_frag:c3,meshphysical_vert:u3,meshphysical_frag:h3,meshtoon_vert:f3,meshtoon_frag:d3,points_vert:p3,points_frag:m3,shadow_vert:g3,shadow_frag:_3,sprite_vert:x3,sprite_frag:v3},_l=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new $o(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ns(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Ws});s.uniforms.tEquirect.value=t;let a=new dn(i,s),o=t.minFilter;return t.minFilter===Ys&&(t.minFilter=qn),new Wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},_h=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new dn(new ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Cr||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=zg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xh(r,e,t){return new _l(r,{minFilter:Ys,generateMipmaps:e,type:Gi,colorSpace:Os,depthBuffer:t})}function Ja(r,e,t){return new sn({name:r,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Yn,blending:Ws,depthTest:!1,depthWrite:!1})}function Bg(r){return Ja(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zg(r){return Ja(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var y3=256,kg=256,M3=512,up=class{constructor(e){this._cubeMapGenerator=new _h(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ph(6/s),16),y3),o=Math.min(2*a,kg),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xh(a,!1,!1),n.texture.minFilter=qn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=S3());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Cr||e.mapping===ls?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(ph(i),kg),M3);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function S3(){return Ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ee={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},cr={basic:{uniforms:Un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Un([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Un([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Un([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Un([Ee.points,Ee.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Un([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Un([Ee.common,Ee.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Un([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Un([Ee.sprite,Ee.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Un([Ee.common,Ee.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Un([Ee.lights,Ee.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};cr.physical={uniforms:Un([cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var mh={r:0,b:0,g:0},b3=new wt,a1=new Xe;a1.set(-1,0,0,0,1,0,0,0,1);function T3(r,e,t,n,i,s){let a=new Ke(0),o=i===!0?0:1,l,c,u=null,d=0,f=null,h=new WeakMap,p=null;function x(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let _=M.mapping;(_===Cr||_===ls||_===al||_===ol)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(S):M=e.get(M)}return M}function m(S){let M=S.background,_=h.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(S,_));let b=S.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==b){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new up(r)),_.renderTarget=p.fromTexture(M,b,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(S){let M=!1,_=x(S);_===null?T(a,o):_&&_.isColor&&(T(_,1),M=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(S,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new dn(new ns(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Js(cr.backgroundCube.uniforms),vertexShader:cr.backgroundCube.vertexShader,fragmentShader:cr.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b3.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a1),c.material.toneMapped=st.getTransfer(_.colorSpace)!==xt,(u!==_||d!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new dn(new Gs(2,2),new sn({name:"BackgroundMaterial",uniforms:Js(cr.background.uniforms),vertexShader:cr.background.vertexShader,fragmentShader:cr.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,M){S.getRGB(mh,rp(r)),t.buffers.color.setClear(mh.r,mh.g,mh.b,M,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,T(a,o)},render:g,addToRenderList:v,dispose:y}}function w3(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,a=!1;function o(L,N,D,B,V){let q=!1,O=d(L,B,D,N);s!==O&&(s=O,c(s.object)),q=h(L,B,D,V),q&&p(L,B,D,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(L,N,D,B),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function u(L){return r.deleteVertexArray(L)}function d(L,N,D,B){let V=B.wireframe===!0,q=n[N.id];q===void 0&&(q={},n[N.id]=q);let O=L.isInstancedMesh===!0?L.id:0,Z=q[O];Z===void 0&&(Z={},q[O]=Z);let H=Z[D.id];H===void 0&&(H={},Z[D.id]=H);let P=H[V];return P===void 0&&(P=f(l()),H[V]=P),P}function f(L){let N=[],D=[],B=[];for(let V=0;V<t;V++)N[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:B,object:L,attributes:{},index:null}}function h(L,N,D,B){let V=s.attributes,q=N.attributes,O=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let le=V[H],Me=q[H];if(Me===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),le===void 0||le.attribute!==Me||Me&&le.data!==Me.data)return!0;O++}return s.attributesNum!==O||s.index!==B}function p(L,N,D,B){let V={},q=N.attributes,O=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let le=q[H];le===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(le=L.instanceColor));let Me={};Me.attribute=le,le&&le.data&&(Me.data=le.data),V[H]=Me,O++}s.attributes=V,s.attributesNum=O,s.index=B}function x(){let L=s.newAttributes;for(let N=0,D=L.length;N<D;N++)L[N]=0}function m(L){g(L,0)}function g(L,N){let D=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;D[L]=1,B[L]===0&&(r.enableVertexAttribArray(L),B[L]=1),V[L]!==N&&(r.vertexAttribDivisor(L,N),V[L]=N)}function v(){let L=s.newAttributes,N=s.enabledAttributes;for(let D=0,B=N.length;D<B;D++)N[D]!==L[D]&&(r.disableVertexAttribArray(D),N[D]=0)}function T(L,N,D,B,V,q,O){O===!0?r.vertexAttribIPointer(L,N,D,V,q):r.vertexAttribPointer(L,N,D,B,V,q)}function y(L,N,D,B){x();let V=B.attributes,q=D.getAttributes(),O=N.defaultAttributeValues;for(let Z in q){let H=q[Z];if(H.location>=0){let P=V[Z];if(P===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(P=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(P=L.instanceColor)),P!==void 0){let le=P.normalized,Me=P.itemSize,ke=e.get(P);if(ke===void 0)continue;let $=ke.buffer,pe=ke.type,ve=ke.bytesPerElement,Te=pe===r.INT||pe===r.UNSIGNED_INT||P.gpuType===Lu;if(P.isInterleavedBufferAttribute){let ge=P.data,Q=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Re=P.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)g(H.location+he,ge.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let he=0;he<H.locationSize;he++)m(H.location+he);r.bindBuffer(r.ARRAY_BUFFER,$);for(let he=0;he<H.locationSize;he++)T(H.location+he,Me/H.locationSize,pe,le,Q*ve,(Re+Me/H.locationSize*he)*ve,Te)}else{if(P.isInstancedBufferAttribute){for(let ge=0;ge<H.locationSize;ge++)g(H.location+ge,P.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ge=0;ge<H.locationSize;ge++)m(H.location+ge);r.bindBuffer(r.ARRAY_BUFFER,$);for(let ge=0;ge<H.locationSize;ge++)T(H.location+ge,Me/H.locationSize,pe,le,Me*ve,Me/H.locationSize*ge*ve,Te)}}else if(O!==void 0){let le=O[Z];if(le!==void 0)switch(le.length){case 2:r.vertexAttrib2fv(H.location,le);break;case 3:r.vertexAttrib3fv(H.location,le);break;case 4:r.vertexAttrib4fv(H.location,le);break;default:r.vertexAttrib1fv(H.location,le)}}}}v()}function S(){C();for(let L in n){let N=n[L];for(let D in N){let B=N[D];for(let V in B){let q=B[V];for(let O in q)u(q[O].object),delete q[O];delete B[V]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let D in N){let B=N[D];for(let V in B){let q=B[V];for(let O in q)u(q[O].object),delete q[O];delete B[V]}}delete n[L.id]}function _(L){for(let N in n){let D=n[N];for(let B in D){let V=D[B];if(V[L.id]===void 0)continue;let q=V[L.id];for(let O in q)u(q[O].object),delete q[O];delete V[L.id]}}}function b(L){for(let N in n){let D=n[N],B=L.isInstancedMesh===!0?L.id:0,V=D[B];if(V!==void 0){for(let q in V){let O=V[q];for(let Z in O)u(O[Z].object),delete O[Z];delete V[q]}delete D[B],Object.keys(D).length===0&&delete n[N]}}}function C(){A(),a=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function E3(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function A3(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Vi&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==xi&&_!==ii&&!b&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:S,samples:M}}function R3(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Bi,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,T=v*4,y=g.clippingState||null;l.value=y,y=u(p,f,T,h);for(let S=0;S!==T;++S)y[S]=t[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=h+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,y=h;T!==x;++T,y+=4)a.copy(d[T]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Gg=256,C3=3,P3=20,o1=256,l1=16,I3=3,L3=new z,D3=new Ke,vh=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=L3}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(D3));let m=new Wa(n,i,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gg,ph(e))}_fromTexture(e,t){e.mapping===Cr||e.mapping===ls?this._setSize(e.image.length===0?Gg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xh(e,!1,!1),n=Math.log2(e)-C3;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=N3(),this._integrationMaterial=U3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/l1);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-I3)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(o1*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=F3());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function N3(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o1}u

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
	`)}function U3(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l1}},`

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
	`)}function F3(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P3}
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
	`)}function O3(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){let h=f.mapping;if(h===al||h===ol)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new _l(p.height);return x.fromEquirectangularTexture(r,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===al||h===ol,x=h===Cr||h===ls;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new vh(r)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new vh(r)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,h){return h===al?f.mapping=Cr:h===ol&&(f.mapping=ls),f}function l(f){let h=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function B3(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&er("WebGLRenderer: "+n+" extension not supported."),i}}}function z3(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],r.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,T=m.count>=65535?Va:Ga,y=new T(Math.ceil(v/3)*6,1),S=y.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,C=0;b<v;b+=3){let A=_[b+0],L=_[b+1],N=_[b+2];S[C++]=A,S[C++]=L,S[C++]=L,S[C++]=N,S[C++]=N,S[C++]=A}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){let C=_+0,A=_+1,L=_+2;S[b++]=C,S[b++]=A,S[b++]=A,S[b++]=L,S[b++]=L,S[b++]=C}}y.version=g;let M=s.get(p);M&&e.remove(M),s.set(p,y)}function f(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return s.get(p)}function h(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function k3(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,h){h!==0&&(r.drawElementsInstanced(n,f,s,d*a,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,h);let x=0;for(let m=0;m<h;m++)x+=f[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function G3(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function V3(r,e,t){let n=new WeakMap,i=new Pt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;h===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let y=o.attributes.position.count*T,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*d),_=new qo(M,y,S,d);_.type=ii,_.needsUpdate=!0;let b=T*4;for(let A=0;A<d;A++){let L=m[A],N=g[A],D=v[A],B=y*S*4*A;for(let V=0;V<L.count;V++){let q=V*b;h===!0&&(i.fromBufferAttribute(L,V),M[B+q+0]=i.x,M[B+q+1]=i.y,M[B+q+2]=i.z,M[B+q+3]=0),p===!0&&(i.fromBufferAttribute(N,V),M[B+q+4]=i.x,M[B+q+5]=i.y,M[B+q+6]=i.z,M[B+q+7]=0),x===!0&&(i.fromBufferAttribute(D,V),M[B+q+8]=i.x,M[B+q+9]=i.y,M[B+q+10]=i.z,M[B+q+11]=D.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new Fe(y,S)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function H3(r,e,t,n,i){let s=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var W3={[Nd]:"LINEAR_TONE_MAPPING",[Ud]:"REINHARD_TONE_MAPPING",[Fd]:"CINEON_TONE_MAPPING",[Od]:"ACES_FILMIC_TONE_MAPPING",[zd]:"AGX_TONE_MAPPING",[kd]:"NEUTRAL_TONE_MAPPING",[Bd]:"CUSTOM_TONE_MAPPING"};function X3(r,e,t,n,i,s){let a=new gi(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Et;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let d=new gu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dn(u,d),h=new Cu(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,T=[],y=!1,S=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let b=0;b<T.length;b++){let C=T[b];C.setSize&&C.setSize(M,_)}},this.setEffects=function(M){T=M,y=T.length>0&&T[0].isRenderPass===!0;let _=a.width,b=a.height;T.length>0&&o===null&&(o=new gi(_,b,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new gi(_,b,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&T.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Rr(_,b),s===!0&&(c.format=or,c.type=Zs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<T.length;A++){let L=T[A];L.setSize&&L.setSize(_,b),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===ar&&T.length===0)return!1;if(v=_,_!==null){let b=_.width,C=_.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ar,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),b=(_-S)/1e3;S=_;let C=a,A=o;for(let L=0;L<T.length;L++){let N=T[L];N.enabled!==!1&&(N.render(M,A,C,b),N.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},st.getTransfer(p)===xt&&(d.defines.SRGB_TRANSFER="");let L=W3[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(f,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var c1=new ni,u1=new Rr(1,1),h1=new Ko(1),f1=new qo,d1=new nu,p1=new $o,Vg=[],Hg=[],Wg=new Float32Array(16),Xg=new Float32Array(9),qg=new Float32Array(4);function $a(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Vg[i];if(s===void 0&&(s=new Float32Array(i),Vg[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function pn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function mn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Mh(r,e){let t=Hg[e];t===void 0&&(t=new Int32Array(e),Hg[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function q3(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Y3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2fv(this.addr,e),mn(t,e)}}function Z3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;r.uniform3fv(this.addr,e),mn(t,e)}}function J3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4fv(this.addr,e),mn(t,e)}}function $3(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;qg.set(n),r.uniformMatrix2fv(this.addr,!1,qg),mn(t,n)}}function K3(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Xg.set(n),r.uniformMatrix3fv(this.addr,!1,Xg),mn(t,n)}}function Q3(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Wg.set(n),r.uniformMatrix4fv(this.addr,!1,Wg),mn(t,n)}}function j3(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function eM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2iv(this.addr,e),mn(t,e)}}function tM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3iv(this.addr,e),mn(t,e)}}function nM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4iv(this.addr,e),mn(t,e)}}function iM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function rM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2uiv(this.addr,e),mn(t,e)}}function sM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3uiv(this.addr,e),mn(t,e)}}function aM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4uiv(this.addr,e),mn(t,e)}}function Sh(r){return r.version===0&&(r.compareFunction=jd,r.needsUpdate=!0),r}function oM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Sh(u1):s=c1,t.setTexture2D(e||s,i)}function lM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||d1,i)}function cM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Sh(h1):s=p1,t.setTextureCube(e||s,i)}function uM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||f1,i)}function hM(r){switch(r){case 5126:return q3;case 35664:return Y3;case 35665:return Z3;case 35666:return J3;case 35674:return $3;case 35675:return K3;case 35676:return Q3;case 5124:case 35670:return j3;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return rM;case 36295:return sM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return uM}}function fM(r,e){r.uniform1fv(this.addr,e)}function dM(r,e){let t=$a(e,this.size,2);r.uniform2fv(this.addr,t)}function pM(r,e){let t=$a(e,this.size,3);r.uniform3fv(this.addr,t)}function mM(r,e){let t=$a(e,this.size,4);r.uniform4fv(this.addr,t)}function gM(r,e){let t=$a(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function _M(r,e){let t=$a(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function xM(r,e){let t=$a(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function vM(r,e){r.uniform1iv(this.addr,e)}function yM(r,e){r.uniform2iv(this.addr,e)}function MM(r,e){r.uniform3iv(this.addr,e)}function SM(r,e){r.uniform4iv(this.addr,e)}function bM(r,e){r.uniform1uiv(this.addr,e)}function TM(r,e){r.uniform2uiv(this.addr,e)}function wM(r,e){r.uniform3uiv(this.addr,e)}function EM(r,e){r.uniform4uiv(this.addr,e)}function AM(r,e,t){let n=this.cache,i=e.length,s=Mh(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Sh(u1):a=c1;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function RM(r,e,t){let n=this.cache,i=e.length,s=Mh(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||d1,s[a])}function CM(r,e,t){let n=this.cache,i=e.length,s=Mh(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Sh(h1):a=p1;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function PM(r,e,t){let n=this.cache,i=e.length,s=Mh(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||f1,s[a])}function IM(r){switch(r){case 5126:return fM;case 35664:return dM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return _M;case 35676:return xM;case 5124:case 35670:return vM;case 35667:case 35671:return yM;case 35668:case 35672:return MM;case 35669:case 35673:return SM;case 5125:return bM;case 36294:return TM;case 36295:return wM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return PM}}var hp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hM(t.type)}},fp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=IM(t.type)}},dp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},lp=/(\w+)(\])?(\[|\.)?/g;function Yg(r,e){r.seq.push(e),r.map[e.id]=e}function LM(r,e,t){let n=r.name,i=n.length;for(lp.lastIndex=0;;){let s=lp.exec(n),a=lp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Yg(t,c===void 0?new hp(o,r,e):new fp(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new dp(o),Yg(t,d)),t=d}}}var Za=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);LM(o,l,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Zg(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var DM=37297,NM=0;function UM(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jg=new Xe;function FM(r){st._getMatrix(Jg,st.workingColorSpace,r);let e=`mat3( ${Jg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case Ho:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function $g(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+UM(r.getShaderSource(e),o)}else return s}function OM(r,e){let t=FM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var BM={[Nd]:"Linear",[Ud]:"Reinhard",[Fd]:"Cineon",[Od]:"ACESFilmic",[zd]:"AgX",[kd]:"Neutral",[Bd]:"Custom"};function zM(r,e){let t=BM[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gh=new z;function kM(){st.getLuminanceCoefficients(gh);let r=gh.x.toFixed(4),e=gh.y.toFixed(4),t=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function VM(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function HM(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function gl(r){return r!==""}function Kg(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var WM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pp(r){return r.replace(WM,XM)}function XM(r,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pp(t)}var qM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jg(r){return r.replace(qM,YM)}function YM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function e1(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ZM={[sl]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function JM(r){return ZM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $M={[ls]:"ENVMAP_MODE_REFRACTION"};function KM(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":$M[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QM={[Dd]:"ENVMAP_BLENDING_MULTIPLY",[xg]:"ENVMAP_BLENDING_MIX",[vg]:"ENVMAP_BLENDING_ADD"};function jM(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":QM[r.combine]||"ENVMAP_BLENDING_NONE"}function eS(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=JM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=KM(t),d=jM(t),f=GM(t),h=VM(s),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(gl).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(gl).join(`
`),m.length>0&&(m+=`
`)):(x=[e1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),m=[e1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?Qe.tonemapping_pars_fragment:"",t.toneMapping!==ar?zM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,OM("linearToOutputTexel",t.outputColorSpace),kM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gl).join(`
`)),a=pp(a),a=Kg(a,t),a=Qg(a,t),o=pp(o),o=Kg(o,t),o=Qg(o,t),a=jg(a),o=jg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ep?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ep?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,T=g+m+o,y=Zg(i,i.VERTEX_SHADER,v),S=Zg(i,i.FRAGMENT_SHADER,T);i.attachShader(p,y),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(A){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(y)||"",D=i.getShaderInfoLog(S)||"",B=L.trim(),V=N.trim(),q=D.trim(),O=!0,Z=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,S);else{let H=$g(i,y,"vertex"),P=$g(i,S,"fragment");He("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+H+`
`+P)}else B!==""?Ve("WebGLProgram: Program Info Log:",B):(V===""||q==="")&&(Z=!1);Z&&(A.diagnostics={runnable:O,programLog:B,vertexShader:{log:V,prefix:x},fragmentShader:{log:q,prefix:m}})}i.deleteShader(y),i.deleteShader(S),_=new Za(i,p),b=HM(i,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,DM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var tS=0,mp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gp(e),t.set(e,n)),n}},gp=class{constructor(e){this.id=tS++,this.code=e,this.usedTimes=0}};function nS(r){return r===cs||r===fl||r===dl}function iS(r,e,t,n,i,s){let a=new Yo,o=new mp,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,C,A,L,N){let D=A.fog,B=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||V,q),Z=f[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Ve("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let P=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,le=P!==void 0?P.length:0,Me=0;B.morphAttributes.position!==void 0&&(Me=1),B.morphAttributes.normal!==void 0&&(Me=2),B.morphAttributes.color!==void 0&&(Me=3);let ke,$,pe,ve;if(Z){let te=cr[Z];ke=te.vertexShader,$=te.fragmentShader}else{ke=_.vertexShader,$=_.fragmentShader;let te=o.getVertexShaderStage(_),ye=o.getFragmentShaderStage(_);o.update(_,te,ye),pe=te.id,ve=ye.id}let Te=r.getRenderTarget(),ge=r.state.buffers.depth.getReversed(),Q=L.isInstancedMesh===!0,Re=L.isBatchedMesh===!0,he=!!_.map,Ce=!!_.matcap,Pe=!!O,Ie=Pe&&O.isPMREMTexture===!0,at=!!_.aoMap,Je=!!_.lightMap,J=!!_.bumpMap&&_.wireframe===!1,Ye=!!_.normalMap,Nt=!!_.displacementMap,pt=!!_.emissiveMap,it=!!_.metalnessMap,Rt=!!_.roughnessMap,Ut=_.anisotropy>0,F=_.clearcoat>0,ut=_.diffuseRoughness>0,ot=_.dispersion>0,Be=_.retroreflectivity>0,fe=_.iridescence>0,ht=_.sheen>0,Oe=_.transmission>0,Ge=Ut&&!!_.anisotropyMap,R=F&&!!_.clearcoatMap,w=F&&!!_.clearcoatNormalMap,k=F&&!!_.clearcoatRoughnessMap,se=ut&&!!_.diffuseRoughnessMap,ne=fe&&!!_.iridescenceMap,me=fe&&!!_.iridescenceThicknessMap,_e=ht&&!!_.sheenColorMap,W=ht&&!!_.sheenRoughnessMap,j=!!_.specularMap,de=!!_.specularColorMap,we=!!_.specularIntensityMap,I=Oe&&!!_.transmissionMap,K=Oe&&!!_.thicknessMap,ae=!!_.gradientMap,ce=!!_.alphaMap,xe=_.alphaTest>0,ie=!!_.alphaHash,ue=!!_.extensions,ee=ar;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ee=r.toneMapping);let re=Ie?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,oe={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:ke,fragmentShader:$,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Re,batchingColor:Re&&L._colorsTexture!==null,instancing:Q,instancingColor:Q&&L.instanceColor!==null,instancingMorph:Q&&L.morphTexture!==null,outputColorSpace:Te===null?r.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:he,matcap:Ce,envMap:Pe,envMapMode:Pe&&O.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?re.length-1:null,envMapSize:Ie?re[0].width:null,aoMap:at,lightMap:Je,bumpMap:J,normalMap:Ye,displacementMap:Nt,emissiveMap:pt,normalMapObjectSpace:Ye&&_.normalMapType===Sg,normalMapTangentSpace:Ye&&_.normalMapType===$d,packedNormalMap:Ye&&_.normalMapType===$d&&nS(_.normalMap.format),metalnessMap:it,roughnessMap:Rt,anisotropy:Ut,anisotropyMap:Ge,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:k,diffuseRoughness:ut,diffuseRoughnessMap:se,dispersion:ot,retroreflection:Be,iridescence:fe,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:ht,sheenColorMap:_e,sheenRoughnessMap:W,specularMap:j,specularColorMap:de,specularIntensityMap:we,transmission:Oe,transmissionMap:I,thicknessMap:K,gradientMap:ae,opaque:_.transparent===!1&&_.blending===qa&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:xe,alphaHash:ie,combine:_.combine,mapUv:he&&h(_.map.channel),aoMapUv:at&&h(_.aoMap.channel),lightMapUv:Je&&h(_.lightMap.channel),bumpMapUv:J&&h(_.bumpMap.channel),normalMapUv:Ye&&h(_.normalMap.channel),displacementMapUv:Nt&&h(_.displacementMap.channel),emissiveMapUv:pt&&h(_.emissiveMap.channel),metalnessMapUv:it&&h(_.metalnessMap.channel),roughnessMapUv:Rt&&h(_.roughnessMap.channel),anisotropyMapUv:Ge&&h(_.anisotropyMap.channel),clearcoatMapUv:R&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:W&&h(_.sheenRoughnessMap.channel),specularMapUv:j&&h(_.specularMap.channel),specularColorMapUv:de&&h(_.specularColorMap.channel),specularIntensityMapUv:we&&h(_.specularIntensityMap.channel),transmissionMapUv:I&&h(_.transmissionMap.channel),thicknessMapUv:K&&h(_.thicknessMap.channel),alphaMapUv:ce&&h(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ye||Ut),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(he||ce),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&Ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(te=>te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:ee,decodeVideoTexture:he&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:pt&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sr,flipSided:_.side===Yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=f[_.type],C;if(b){let A=cr[b];C=Ug.clone(A.uniforms)}else C=_.uniforms;return C}function T(_,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new eS(r,b,_,i),c.push(C),u.set(b,C)),C}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function rS(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function sS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function t1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function n1(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,x,m,g){let v=r[e];return v===void 0?(v={id:f.id,object:f,geometry:h,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},r[e]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,h,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let T=o(f,h,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):t.push(T)}function c(f,h,p,x,m,g){let v=o(f,h,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function u(f,h){t.length>1&&t.sort(f||sS),n.length>1&&n.sort(h||t1),i.length>1&&i.sort(h||t1)}function d(){for(let f=e,h=r.length;f<h;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function aS(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new n1,r.set(n,[a])):i>=s.length?(a=new n1,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function oS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ke};break;case"SpotLight":t={position:new z,direction:new z,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new z,halfWidth:new z,halfHeight:new z};break}return r[e.id]=t,t}}}function lS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var cS=0;function uS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function hS(r){let e=new oS,t=lS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,s=new wt,a=new wt;function o(c){let u=0,d=0,f=0,h=0,p=0,x=0,m=0,g=0,v=0,T=0,y=0,S=0,M=0,_=0,b=0,C=0;c.sort(uS);for(let L=0,N=c.length;L<N;L++){let D=c[L],B=D.color,V=D.intensity,q=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===cs?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*V,d+=B.g*V,f+=B.b*V;else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,P=t.get(D);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=P,n.sunShadowMap[p]=O;let le=H.getViewportCount();for(let Me=0;Me<le;Me++)n.sunShadowMatrix[x+Me]=H.getMatrix(Me),n.sunShadowCascade[x+Me]=H._cascadeData[Me];x+=le,p++}n.sun[h]=Z,h++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,P=t.get(D);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,n.directionalShadow[m]=P,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=D.shadow.matrix,S++}n.directional[m]=Z,m++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(B).multiplyScalar(V),Z.distance=q,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[v]=Z;let H=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,H.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=H.matrix,D.castShadow){let P=t.get(D);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,n.spotShadow[v]=P,n.spotShadowMap[v]=O,_++}v++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(B).multiplyScalar(V),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=Z,T++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let H=D.shadow,P=t.get(D);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,P.shadowCameraNear=H.camera.near,P.shadowCameraFar=H.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=Z,g++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(V),Z.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[y]=Z,y++}}T>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let A=n.hash;(A.sunLength!==h||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==b)&&(n.sun.length=h,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=h,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=b,n.version=cS++)}function l(c,u){let d=0,f=0,h=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),f++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=n.point[h];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function i1(r){let e=new hS(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fS(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new i1(r),e.set(i,[o])):s>=a.length?(o=new i1(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pS=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mS=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],gS=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],r1=new wt,ml=new z,cp=new z;function _S(r,e,t){let n=new Bs,i=new Fe,s=new Fe,a=new Pt,o=new _u,l=new xu,c={},u=t.maxTextureSize,d={[os]:Yn,[Yn]:os,[sr]:sr},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:dS,fragmentShader:pS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dn(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let g=this.type;this.render=function(M,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===j0&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sl);let C=r.getRenderTarget(),A=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Ws),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=M.length;B<V;B++){let q=M[B],O=q.shadow;if(O===void 0){Ve("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let Z=O.getFrameExtents();i.multiply(Z),s.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/Z.x),i.x=s.x*Z.x,O.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/Z.y),i.y=s.y*Z.y,O.mapSize.y=s.y));let H=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Xa){if(q.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new gi(i.x,i.y,{format:cs,type:Gi,minFilter:qn,magFilter:qn,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new Rr(i.x,i.y,ii),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=tr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ht,O.map.depthTexture.magFilter=Ht}else q.isPointLight?(O.map=new _l(i.x),O.map.depthTexture=new Ko(i.x,ki)):(O.map=new gi(i.x,i.y),O.map.depthTexture=new Rr(i.x,i.y,ki)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=tr,this.type===sl?(O.map.depthTexture.compareFunction=H?Qd:Kd,O.map.depthTexture.minFilter=qn,O.map.depthTexture.magFilter=qn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ht,O.map.depthTexture.magFilter=Ht);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let P=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,b);let le=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let Me=0;Me<P;Me++){let ke=O.getCamera(Me);if(q.isPointLight){let $=O.camera,pe=O.matrix,ve=q.distance||$.far;ve!==$.far&&($.far=ve,$.updateProjectionMatrix()),ml.setFromMatrixPosition(q.matrixWorld),$.position.copy(ml),cp.copy($.position),cp.add(mS[Me]),$.up.copy(gS[Me]),$.lookAt(cp),$.updateMatrixWorld(),pe.makeTranslation(-ml.x,-ml.y,-ml.z),r1.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(r1,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,Me),r.clear();else{Me===0&&(r.setRenderTarget(O.map),r.clear());let $=O.getViewport(Me);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),N.viewport(a)}n=O.getFrustum(Me),y(_,b,ke,q,le,this.type)}O.isPointLightShadow!==!0&&this.type===Xa&&v(O,b),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(C,A,L)};function v(M,_){let b=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new gi(i.x,i.y,{format:cs,type:Gi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(_,null,b,f,x,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(_,null,b,h,x,null)}function T(M,_,b,C){let A=null,L=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:o,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,D=_.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let V=B[D];V===void 0&&(V=A.clone(),B[D]=V,_.addEventListener("dispose",S)),A=V}if(A.visible=_.visible,A.wireframe=_.wireframe,C===Xa?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=r.properties.get(A);N.light=b}return A}function y(M,_,b,C,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Xa)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let B=e.update(M),V=M.material;if(Array.isArray(V)){let q=B.groups;for(let O=0,Z=q.length;O<Z;O++){let H=q[O],P=V[H.materialIndex];if(P&&P.visible){let le=T(M,P,C,L);M.onBeforeShadow(r,M,_,b,B,le,H),r.renderBufferDirect(b,null,B,le,M,H),M.onAfterShadow(r,M,_,b,B,le,H)}}}else if(V.visible){let q=T(M,V,C,L);M.onBeforeShadow(r,M,_,b,B,q,null),r.renderBufferDirect(b,null,B,q,M,null),M.onAfterShadow(r,M,_,b,B,q,null)}}let D=M.children;for(let B=0,V=D.length;B<V;B++)y(D[B],_,b,C,A,L)}function S(M){M.target.removeEventListener("dispose",S);for(let b in c){let C=c[b],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function xS(r,e){function t(){let I=!1,K=new Pt,ae=null,ce=new Pt(0,0,0,0);return{setMask:function(xe){ae!==xe&&!I&&(r.colorMask(xe,xe,xe,xe),ae=xe)},setLocked:function(xe){I=xe},setClear:function(xe,ie,ue,ee,re){re===!0&&(xe*=ee,ie*=ee,ue*=ee),K.set(xe,ie,ue,ee),ce.equals(K)===!1&&(r.clearColor(xe,ie,ue,ee),ce.copy(K))},reset:function(){I=!1,ae=null,ce.set(-1,0,0,0)}}}function n(){let I=!1,K=!1,ae=null,ce=null,xe=null;return{setReversed:function(ie){if(K!==ie){let ue=e.get("EXT_clip_control");ie?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),K=ie;let ee=xe;xe=null,this.setClear(ee)}},getReversed:function(){return K},setTest:function(ie){ie?ge(r.DEPTH_TEST):Q(r.DEPTH_TEST)},setMask:function(ie){ae!==ie&&!I&&(r.depthMask(ie),ae=ie)},setFunc:function(ie){if(K&&(ie=Dg[ie]),ce!==ie){switch(ie){case Hc:r.depthFunc(r.NEVER);break;case Wc:r.depthFunc(r.ALWAYS);break;case Xc:r.depthFunc(r.LESS);break;case Oa:r.depthFunc(r.LEQUAL);break;case qc:r.depthFunc(r.EQUAL);break;case Yc:r.depthFunc(r.GEQUAL);break;case Zc:r.depthFunc(r.GREATER);break;case Jc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ce=ie}},setLocked:function(ie){I=ie},setClear:function(ie){xe!==ie&&(xe=ie,K&&(ie=1-ie),r.clearDepth(ie))},reset:function(){I=!1,ae=null,ce=null,xe=null,K=!1}}}function i(){let I=!1,K=null,ae=null,ce=null,xe=null,ie=null,ue=null,ee=null,re=null;return{setTest:function(oe){I||(oe?ge(r.STENCIL_TEST):Q(r.STENCIL_TEST))},setMask:function(oe){K!==oe&&!I&&(r.stencilMask(oe),K=oe)},setFunc:function(oe,te,ye){(ae!==oe||ce!==te||xe!==ye)&&(r.stencilFunc(oe,te,ye),ae=oe,ce=te,xe=ye)},setOp:function(oe,te,ye){(ie!==oe||ue!==te||ee!==ye)&&(r.stencilOp(oe,te,ye),ie=oe,ue=te,ee=ye)},setLocked:function(oe){I=oe},setClear:function(oe){re!==oe&&(r.clearStencil(oe),re=oe)},reset:function(){I=!1,K=null,ae=null,ce=null,xe=null,ie=null,ue=null,ee=null,re=null}}}let s=new t,a=new n,o=new i,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,y=null,S=null,M=null,_=null,b=new Ke(0,0,0),C=0,A=!1,L=null,N=null,D=null,B=null,V=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=Z>=2);let P=null,le={},Me=r.getParameter(r.SCISSOR_BOX),ke=r.getParameter(r.VIEWPORT),$=new Pt().fromArray(Me),pe=new Pt().fromArray(ke);function ve(I,K,ae,ce){let xe=new Uint8Array(4),ie=r.createTexture();r.bindTexture(I,ie),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ue=0;ue<ae;ue++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(K,0,r.RGBA,1,1,ce,0,r.RGBA,r.UNSIGNED_BYTE,xe):r.texImage2D(K+ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xe);return ie}let Te={};Te[r.TEXTURE_2D]=ve(r.TEXTURE_2D,r.TEXTURE_2D,1),Te[r.TEXTURE_CUBE_MAP]=ve(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[r.TEXTURE_2D_ARRAY]=ve(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Te[r.TEXTURE_3D]=ve(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(r.DEPTH_TEST),a.setFunc(Oa),Ye(!1),Nt(Rd),ge(r.CULL_FACE),Je(Ws);function ge(I){u[I]!==!0&&(r.enable(I),u[I]=!0)}function Q(I){u[I]!==!1&&(r.disable(I),u[I]=!1)}function Re(I,K){return I===r.FRAMEBUFFER?f[r.DRAW_FRAMEBUFFER]===K&&f[r.READ_FRAMEBUFFER]===K?!1:(r.bindFramebuffer(r.FRAMEBUFFER,K),f[r.DRAW_FRAMEBUFFER]=K,f[r.READ_FRAMEBUFFER]=K,!0):f[I]===K?!1:(r.bindFramebuffer(I,K),f[I]=K,!0)}function he(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),f[I]||null}function Ce(I,K){let ae=p,ce=!1;if(I){ae=h.get(K),ae===void 0&&(ae=[],h.set(K,ae));let xe=I.textures;if(ae.length!==xe.length||ae[0]!==r.COLOR_ATTACHMENT0){for(let ie=0,ue=xe.length;ie<ue;ie++)ae[ie]=r.COLOR_ATTACHMENT0+ie;ae.length=xe.length,ce=!0}}else ae[0]!==r.BACK&&(ae[0]=r.BACK,ce=!0);ce&&r.drawBuffers(ae)}function Pe(I){return x!==I?(r.useProgram(I),x=I,!0):!1}let Ie={[qs]:r.FUNC_ADD,[tg]:r.FUNC_SUBTRACT,[ng]:r.FUNC_REVERSE_SUBTRACT};Ie[ig]=r.MIN,Ie[rg]=r.MAX;let at={[sg]:r.ZERO,[ag]:r.ONE,[og]:r.SRC_COLOR,[Id]:r.SRC_ALPHA,[dg]:r.SRC_ALPHA_SATURATE,[hg]:r.DST_COLOR,[cg]:r.DST_ALPHA,[lg]:r.ONE_MINUS_SRC_COLOR,[Ld]:r.ONE_MINUS_SRC_ALPHA,[fg]:r.ONE_MINUS_DST_COLOR,[ug]:r.ONE_MINUS_DST_ALPHA,[pg]:r.CONSTANT_COLOR,[mg]:r.ONE_MINUS_CONSTANT_COLOR,[gg]:r.CONSTANT_ALPHA,[_g]:r.ONE_MINUS_CONSTANT_ALPHA};function Je(I,K,ae,ce,xe,ie,ue,ee,re,oe){if(I===Ws){m===!0&&(Q(r.BLEND),m=!1);return}if(m===!1&&(ge(r.BLEND),m=!0),I!==eg){if(I!==g||oe!==A){if((v!==qs||S!==qs)&&(r.blendEquation(r.FUNC_ADD),v=qs,S=qs),oe)switch(I){case qa:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xs:r.blendFunc(r.ONE,r.ONE);break;case Cd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Pd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:He("WebGLState: Invalid blending: ",I);break}else switch(I){case qa:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Cd:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pd:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",I);break}T=null,y=null,M=null,_=null,b.set(0,0,0),C=0,g=I,A=oe}return}xe=xe||K,ie=ie||ae,ue=ue||ce,(K!==v||xe!==S)&&(r.blendEquationSeparate(Ie[K],Ie[xe]),v=K,S=xe),(ae!==T||ce!==y||ie!==M||ue!==_)&&(r.blendFuncSeparate(at[ae],at[ce],at[ie],at[ue]),T=ae,y=ce,M=ie,_=ue),(ee.equals(b)===!1||re!==C)&&(r.blendColor(ee.r,ee.g,ee.b,re),b.copy(ee),C=re),g=I,A=!1}function J(I,K){I.side===sr?Q(r.CULL_FACE):ge(r.CULL_FACE);let ae=I.side===Yn;K&&(ae=!ae),Ye(ae),I.blending===qa&&I.transparent===!1?Je(Ws):Je(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let ce=I.stencilWrite;o.setTest(ce),ce&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),it(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ge(r.SAMPLE_ALPHA_TO_COVERAGE):Q(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(I){L!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),L=I)}function Nt(I){I!==K0?(ge(r.CULL_FACE),I!==N&&(I===Rd?r.cullFace(r.BACK):I===Q0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Q(r.CULL_FACE),N=I}function pt(I){I!==D&&(O&&r.lineWidth(I),D=I)}function it(I,K,ae){I?(ge(r.POLYGON_OFFSET_FILL),(B!==K||V!==ae)&&(B=K,V=ae,a.getReversed()&&(K=-K,ae=-ae),r.polygonOffset(K,ae))):Q(r.POLYGON_OFFSET_FILL)}function Rt(I){I?ge(r.SCISSOR_TEST):Q(r.SCISSOR_TEST)}function Ut(I){I===void 0&&(I=r.TEXTURE0+q-1),P!==I&&(r.activeTexture(I),P=I)}function F(I,K,ae){ae===void 0&&(P===null?ae=r.TEXTURE0+q-1:ae=P);let ce=le[ae];ce===void 0&&(ce={type:void 0,texture:void 0},le[ae]=ce),(ce.type!==I||ce.texture!==K)&&(P!==ae&&(r.activeTexture(ae),P=ae),r.bindTexture(I,K||Te[I]),ce.type=I,ce.texture=K)}function ut(){let I=le[P];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ot(){try{r.compressedTexImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function Be(){try{r.compressedTexImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function fe(){try{r.texSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function ht(){try{r.texSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function Oe(){try{r.compressedTexSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function Ge(){try{r.compressedTexSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function R(){try{r.texStorage2D(...arguments)}catch(I){He("WebGLState:",I)}}function w(){try{r.texStorage3D(...arguments)}catch(I){He("WebGLState:",I)}}function k(){try{r.texImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function se(){try{r.texImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function ne(I){return d[I]!==void 0?d[I]:r.getParameter(I)}function me(I,K){d[I]!==K&&(r.pixelStorei(I,K),d[I]=K)}function _e(I){$.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function W(I){pe.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function j(I,K){let ae=c.get(K);ae===void 0&&(ae=new WeakMap,c.set(K,ae));let ce=ae.get(I);ce===void 0&&(ce=r.getUniformBlockIndex(K,I.name),r.uniformBlockBinding(K,ce,ce),ae.set(I,ce))}function de(I,K,ae){let xe=c.get(K).get(I);l[xe]!==ae&&(r.bindBufferBase(r.UNIFORM_BUFFER,xe,ae),l[xe]=ae)}function we(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,le={},f={},l={},h=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,y=null,S=null,M=null,_=null,b=new Ke(0,0,0),C=0,A=!1,L=null,N=null,D=null,B=null,V=null,$.set(0,0,r.canvas.width,r.canvas.height),pe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Q,bindFramebuffer:Re,getBoundFramebuffer:he,drawBuffers:Ce,useProgram:Pe,setBlending:Je,setMaterial:J,setFlipSided:Ye,setCullFace:Nt,setLineWidth:pt,setPolygonOffset:it,setScissorTest:Rt,activeTexture:Ut,bindTexture:F,unbindTexture:ut,compressedTexImage2D:ot,compressedTexImage3D:Be,texImage2D:k,texImage3D:se,pixelStorei:me,getParameter:ne,updateUBOMapping:j,uniformBlockBinding:de,texStorage2D:R,texStorage3D:w,texSubImage2D:fe,texSubImage3D:ht,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ge,scissor:_e,viewport:W,reset:we}}function vS(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):Xo("canvas")}function v(R,w,k){let se=1,ne=Ge(R);if((ne.width>k||ne.height>k)&&(se=k/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(se*ne.width),_e=Math.floor(se*ne.height);f===void 0&&(f=g(me,_e));let W=w?g(me,_e):f;return W.width=me,W.height=_e,W.getContext("2d").drawImage(R,0,0,me,_e),Ve("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+_e+")."),W}else return"data"in R&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function T(R){return R.type===ii&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){r.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(R,w,k,se,ne,me=!1){if(R!==null){if(r[R]!==void 0)return r[R];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;se&&(_e=e.get("EXT_texture_norm16"),_e||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=w;if(w===r.RED&&(k===r.FLOAT&&(W=r.R32F),k===r.HALF_FLOAT&&(W=r.R16F),k===r.UNSIGNED_BYTE&&(W=r.R8),k===r.UNSIGNED_SHORT&&_e&&(W=_e.R16_EXT),k===r.SHORT&&_e&&(W=_e.R16_SNORM_EXT)),w===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(W=r.R8UI),k===r.UNSIGNED_SHORT&&(W=r.R16UI),k===r.UNSIGNED_INT&&(W=r.R32UI),k===r.BYTE&&(W=r.R8I),k===r.SHORT&&(W=r.R16I),k===r.INT&&(W=r.R32I)),w===r.RG&&(k===r.FLOAT&&(W=r.RG32F),k===r.HALF_FLOAT&&(W=r.RG16F),k===r.UNSIGNED_BYTE&&(W=r.RG8),k===r.UNSIGNED_SHORT&&_e&&(W=_e.RG16_EXT),k===r.SHORT&&_e&&(W=_e.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(W=r.RG8UI),k===r.UNSIGNED_SHORT&&(W=r.RG16UI),k===r.UNSIGNED_INT&&(W=r.RG32UI),k===r.BYTE&&(W=r.RG8I),k===r.SHORT&&(W=r.RG16I),k===r.INT&&(W=r.RG32I)),w===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(W=r.RGB8UI),k===r.UNSIGNED_SHORT&&(W=r.RGB16UI),k===r.UNSIGNED_INT&&(W=r.RGB32UI),k===r.BYTE&&(W=r.RGB8I),k===r.SHORT&&(W=r.RGB16I),k===r.INT&&(W=r.RGB32I)),w===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(W=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(W=r.RGBA16UI),k===r.UNSIGNED_INT&&(W=r.RGBA32UI),k===r.BYTE&&(W=r.RGBA8I),k===r.SHORT&&(W=r.RGBA16I),k===r.INT&&(W=r.RGBA32I)),w===r.RGB&&(k===r.UNSIGNED_SHORT&&_e&&(W=_e.RGB16_EXT),k===r.SHORT&&_e&&(W=_e.RGB16_SNORM_EXT),k===r.UNSIGNED_INT_5_9_9_9_REV&&(W=r.RGB9_E5),k===r.UNSIGNED_INT_10F_11F_11F_REV&&(W=r.R11F_G11F_B10F)),w===r.RGBA){let j=me?Ho:st.getTransfer(ne);k===r.FLOAT&&(W=r.RGBA32F),k===r.HALF_FLOAT&&(W=r.RGBA16F),k===r.UNSIGNED_BYTE&&(W=j===xt?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT&&_e&&(W=_e.RGBA16_EXT),k===r.SHORT&&_e&&(W=_e.RGBA16_SNORM_EXT),k===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return(W===r.R16F||W===r.R32F||W===r.RG16F||W===r.RG32F||W===r.RGBA16F||W===r.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function _(R,w){let k;return R?w===null||w===ki||w===Zs?k=r.DEPTH24_STENCIL8:w===ii?k=r.DEPTH32F_STENCIL8:w===Ya&&(k=r.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===Zs?k=r.DEPTH_COMPONENT24:w===ii?k=r.DEPTH_COMPONENT32F:w===Ya&&(k=r.DEPTH_COMPONENT16),k}function b(R,w){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ht&&R.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function A(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function L(R){D(R.target)}function N(R){B(R.target)}function D(R){R.removeEventListener("dispose",L),A(R),q(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function B(R){R.removeEventListener("dispose",N),A(R),Z(R)}function V(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):D(w))}p.clear(),d.clear()}function q(R){let w=n.get(R);if(w.__webglInit===void 0)return;let k=R.source,se=h.get(k);if(se){let ne=se[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&O(R),Object.keys(se).length===0&&h.delete(k)}n.remove(R)}function O(R){let w=n.get(R);r.deleteTexture(w.__webglTexture);let k=R.source,se=h.get(k);delete se[w.__cacheKey],a.memory.textures--}function Z(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&D(k),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let me=0;me<w.__webglFramebuffer[ne].length;me++)r.deleteFramebuffer(w.__webglFramebuffer[ne][me]);else r.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)r.deleteFramebuffer(w.__webglFramebuffer[ne]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let se=R.textures;for(let ne=0,me=se.length;ne<me;ne++){let _e=n.get(se[ne]);_e.__webglTexture&&(r.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(se[ne])}n.remove(R)}let H=0;function P(){H=0}function le(){return H}function Me(R){H=R}function ke(){let R=H;return R>=i.maxTextures&&Ve("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,R}function $(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function pe(R,w){let k=n.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let se=R.image;if(se===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(k,R,w);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+w)}function ve(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Je(k,R,w);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+w)}function Te(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Je(k,R,w);return}t.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+w)}function ge(R,w){let k=n.get(R);if(R.version>0&&k.__version!==R.version){J(k,R,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+w)}let Q={[$c]:r.REPEAT,[ji]:r.CLAMP_TO_EDGE,[Kc]:r.MIRRORED_REPEAT},Re={[Ht]:r.NEAREST,[Iu]:r.NEAREST_MIPMAP_NEAREST,[Vd]:r.NEAREST_MIPMAP_LINEAR,[qn]:r.LINEAR,[yg]:r.LINEAR_MIPMAP_NEAREST,[Ys]:r.LINEAR_MIPMAP_LINEAR},he={[Tg]:r.NEVER,[jd]:r.ALWAYS,[wg]:r.LESS,[Kd]:r.LEQUAL,[Eg]:r.EQUAL,[Qd]:r.GEQUAL,[Ag]:r.GREATER,[Rg]:r.NOTEQUAL};function Ce(R,w){let k=w.magFilter,se=w.minFilter;if(w.type===ii&&w.format!==tr&&w.format!==or&&e.has("OES_texture_float_linear")===!1&&((k!==Ht||se!==Ht&&se!==Iu)&&er("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ht,se=se!==Ht&&se!==qn&&w.mipmaps.length>0?Iu:Ht),r.texParameteri(R,r.TEXTURE_WRAP_S,Q[w.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Q[w.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Q[w.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,Re[k]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,Re[se]),w.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,he[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ht||w.minFilter!==Vd&&w.minFilter!==Ys||w.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Pe(R,w){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",L),C(w));let se=w.source,ne=h.get(se);ne===void 0&&(ne={},h.set(se,ne));let me=$(w);if(me!==R.__cacheKey){ne[me]===void 0&&(ne[me]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ne[me].usedTimes++;let _e=ne[R.__cacheKey];_e!==void 0&&(ne[R.__cacheKey].usedTimes--,_e.usedTimes===0&&O(w)),R.__cacheKey=me,R.__webglTexture=ne[me].texture}return k}function Ie(R,w,k){return Math.floor(Math.floor(R/k)/w)}function at(R,w,k,se){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,k,se,w.data);else{me.sort((we,I)=>we.start-I.start);let _e=0;for(let we=1;we<me.length;we++){let I=me[_e],K=me[we],ae=I.start+I.count,ce=Ie(K.start,w.width,4),xe=Ie(I.start,w.width,4);K.start<=ae+1&&ce===xe&&Ie(K.start+K.count-1,w.width,4)===ce?I.count=Math.max(I.count,K.start+K.count-I.start):(++_e,me[_e]=K)}me.length=_e+1;let W=t.getParameter(r.UNPACK_ROW_LENGTH),j=t.getParameter(r.UNPACK_SKIP_PIXELS),de=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let we=0,I=me.length;we<I;we++){let K=me[we],ae=Math.floor(K.start/4),ce=Math.ceil(K.count/4),xe=ae%w.width,ie=Math.floor(ae/w.width),ue=ce,ee=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(r.UNPACK_SKIP_ROWS,ie),t.texSubImage2D(r.TEXTURE_2D,0,xe,ie,ue,ee,k,se,w.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,W),t.pixelStorei(r.UNPACK_SKIP_PIXELS,j),t.pixelStorei(r.UNPACK_SKIP_ROWS,de)}}function Je(R,w,k){let se=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=r.TEXTURE_3D);let ne=Pe(R,w),me=w.source;t.bindTexture(se,R.__webglTexture,r.TEXTURE0+k);let _e=n.get(me);if(me.version!==_e.__version||ne===!0){if(t.activeTexture(r.TEXTURE0+k),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ee=st.getPrimaries(st.workingColorSpace),re=w.colorSpace===Pr?null:st.getPrimaries(w.colorSpace),oe=w.colorSpace===Pr||ee===re?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let j=v(w.image,!1,i.maxTextureSize);j=Oe(w,j);let de=s.convert(w.format,w.colorSpace),we=s.convert(w.type),I=M(w.internalFormat,de,we,w.normalized,w.colorSpace,w.isVideoTexture);Ce(se,w);let K,ae=w.mipmaps,ce=w.isVideoTexture!==!0,xe=_e.__version===void 0||ne===!0,ie=me.dataReady,ue=b(w,j);if(w.isDepthTexture)I=_(w.format===or,w.type),xe&&(ce?t.texStorage2D(r.TEXTURE_2D,1,I,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,I,j.width,j.height,0,de,we,null));else if(w.isDataTexture)if(ae.length>0){ce&&xe&&t.texStorage2D(r.TEXTURE_2D,ue,I,ae[0].width,ae[0].height);for(let ee=0,re=ae.length;ee<re;ee++)K=ae[ee],ce?ie&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,K.width,K.height,de,we,K.data):t.texImage2D(r.TEXTURE_2D,ee,I,K.width,K.height,0,de,we,K.data);w.generateMipmaps=!1}else ce?(xe&&t.texStorage2D(r.TEXTURE_2D,ue,I,j.width,j.height),ie&&at(w,j,de,we)):t.texImage2D(r.TEXTURE_2D,0,I,j.width,j.height,0,de,we,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ce&&xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,I,ae[0].width,ae[0].height,j.depth);for(let ee=0,re=ae.length;ee<re;ee++)if(K=ae[ee],w.format!==Vi)if(de!==null)if(ce){if(ie)if(w.layerUpdates.size>0){let oe=op(K.width,K.height,w.format,w.type);for(let te of w.layerUpdates){let ye=K.data.subarray(te*oe/K.data.BYTES_PER_ELEMENT,(te+1)*oe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,te,K.width,K.height,1,de,ye)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,K.width,K.height,j.depth,de,K.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ee,I,K.width,K.height,j.depth,0,K.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ie&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,K.width,K.height,j.depth,de,we,K.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ee,I,K.width,K.height,j.depth,0,de,we,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ce&&xe&&t.texStorage2D(r.TEXTURE_2D,ue,I,ae[0].width,ae[0].height);for(let ee=0,re=ae.length;ee<re;ee++)K=ae[ee],w.format!==Vi?de!==null?ce?ie&&t.compressedTexSubImage2D(r.TEXTURE_2D,ee,0,0,K.width,K.height,de,K.data):t.compressedTexImage2D(r.TEXTURE_2D,ee,I,K.width,K.height,0,K.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ie&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,K.width,K.height,de,we,K.data):t.texImage2D(r.TEXTURE_2D,ee,I,K.width,K.height,0,de,we,K.data)}else if(w.isDataArrayTexture)if(ce){if(xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,I,j.width,j.height,j.depth),ie)if(w.layerUpdates.size>0){let ee=op(j.width,j.height,w.format,w.type);for(let re of w.layerUpdates){let oe=j.data.subarray(re*ee/j.data.BYTES_PER_ELEMENT,(re+1)*ee/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,re,j.width,j.height,1,de,we,oe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,de,we,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,I,j.width,j.height,j.depth,0,de,we,j.data);else if(w.isData3DTexture)ce?(xe&&t.texStorage3D(r.TEXTURE_3D,ue,I,j.width,j.height,j.depth),ie&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,de,we,j.data)):t.texImage3D(r.TEXTURE_3D,0,I,j.width,j.height,j.depth,0,de,we,j.data);else if(w.isFramebufferTexture){if(xe)if(ce)t.texStorage2D(r.TEXTURE_2D,ue,I,j.width,j.height);else{let ee=j.width,re=j.height;for(let oe=0;oe<ue;oe++)t.texImage2D(r.TEXTURE_2D,oe,I,ee,re,0,de,we,null),ee>>=1,re>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ee=r.canvas;if(ee.getAttribute("content")!=="drawable"&&ee.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ee){ee.appendChild(j),d.add(w),ee.onpaint=ye=>{let je=ye.changedElements;for(let qe of d)je.includes(qe.image)&&(qe.needsUpdate=!0)},ee.requestPaint();return}let re;try{re=ee.getElementImageDefaultSize(j)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;ee.requestPaint();return}let oe=Math.ceil(re.width),te=Math.ceil(re.height);if(oe===0||te===0)return;(xe||R.__width!==oe||R.__height!==te)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,oe,te,0,r.RGBA,r.UNSIGNED_BYTE,null),R.__width=oe,R.__height=te),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,j,{width:oe,height:te}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ce&&xe){let ee=Ge(ae[0]);t.texStorage2D(r.TEXTURE_2D,ue,I,ee.width,ee.height)}for(let ee=0,re=ae.length;ee<re;ee++)K=ae[ee],ce?ie&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,de,we,K):t.texImage2D(r.TEXTURE_2D,ee,I,de,we,K);w.generateMipmaps=!1}else if(ce){if(xe){let ee=Ge(j);t.texStorage2D(r.TEXTURE_2D,ue,I,ee.width,ee.height)}ie&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,de,we,j)}else t.texImage2D(r.TEXTURE_2D,0,I,de,we,j);T(w)&&w.mipmapsAutoUpdate===!0&&y(se),_e.__version=me.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function J(R,w,k){if(w.image.length!==6)return;let se=Pe(R,w),ne=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+k);let me=n.get(ne);if(ne.version!==me.__version||se===!0){t.activeTexture(r.TEXTURE0+k);let _e=st.getPrimaries(st.workingColorSpace),W=w.colorSpace===Pr?null:st.getPrimaries(w.colorSpace),j=w.colorSpace===Pr||_e===W?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let de=w.isCompressedTexture||w.image[0].isCompressedTexture,we=w.image[0]&&w.image[0].isDataTexture,I=[];for(let te=0;te<6;te++)!de&&!we?I[te]=v(w.image[te],!0,i.maxCubemapSize):I[te]=we?w.image[te].image:w.image[te],I[te]=Oe(w,I[te]);let K=I[0],ae=s.convert(w.format,w.colorSpace),ce=s.convert(w.type),xe=M(w.internalFormat,ae,ce,w.normalized,w.colorSpace),ie=w.isVideoTexture!==!0,ue=me.__version===void 0||se===!0,ee=ne.dataReady,re=b(w,K);Ce(r.TEXTURE_CUBE_MAP,w);let oe;if(w.isDepthTexture){if(xe=_(w.format===or,w.type),ue)if(ie)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,xe,K.width,K.height);else for(let te=0;te<6;te++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,xe,K.width,K.height,0,ae,ce,null)}else if(de){ie&&ue&&t.texStorage2D(r.TEXTURE_CUBE_MAP,re,xe,K.width,K.height);for(let te=0;te<6;te++){oe=I[te].mipmaps;for(let ye=0;ye<oe.length;ye++){let je=oe[ye];w.format!==Vi?ae!==null?ie?ee&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,je.width,je.height,ae,je.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,xe,je.width,je.height,0,je.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,je.width,je.height,ae,ce,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,xe,je.width,je.height,0,ae,ce,je.data)}}}else{if(oe=w.mipmaps,ie&&ue){oe.length>0&&re++;let te=Ge(I[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,re,xe,te.width,te.height)}for(let te=0;te<6;te++)if(we){ie?ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,I[te].width,I[te].height,ae,ce,I[te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,xe,I[te].width,I[te].height,0,ae,ce,I[te].data);for(let ye=0;ye<oe.length;ye++){let qe=oe[ye].image[te].image;ie?ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,qe.width,qe.height,ae,ce,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,xe,qe.width,qe.height,0,ae,ce,qe.data)}}else{ie?ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ae,ce,I[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,xe,ae,ce,I[te]);for(let ye=0;ye<oe.length;ye++){let je=oe[ye];ie?ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,ae,ce,je.image[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,xe,ae,ce,je.image[te])}}}T(w)&&w.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),me.__version=ne.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ye(R,w,k,se,ne,me){let _e=s.convert(k.format,k.colorSpace),W=s.convert(k.type),j=M(k.internalFormat,_e,W,k.normalized,k.colorSpace),de=n.get(w),we=n.get(k);if(we.__renderTarget=w,!de.__hasExternalTextures){let I=Math.max(1,w.width>>me),K=Math.max(1,w.height>>me);ne===r.TEXTURE_3D||ne===r.TEXTURE_2D_ARRAY?t.texImage3D(ne,me,j,I,K,w.depth,0,_e,W,null):t.texImage2D(ne,me,j,I,K,0,_e,W,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),fe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,ne,we.__webglTexture,0,Be(w)):(ne===r.TEXTURE_2D||ne>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,ne,we.__webglTexture,me),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Nt(R,w,k){if(r.bindRenderbuffer(r.RENDERBUFFER,R),w.depthBuffer){let se=w.depthTexture,ne=se&&se.isDepthTexture?se.type:null,me=_(w.stencilBuffer,ne),_e=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;fe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be(w),me,w.width,w.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be(w),me,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,me,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,R)}else{let se=w.textures;for(let ne=0;ne<se.length;ne++){let me=se[ne],_e=s.convert(me.format,me.colorSpace),W=s.convert(me.type),j=M(me.internalFormat,_e,W,me.normalized,me.colorSpace);fe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be(w),j,w.width,w.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be(w),j,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,j,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function pt(R,w,k){let se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(w.depthTexture);ne.__renderTarget=w;let me=se?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||me.width!==w.width||me.height!==w.height)&&(me.width=w.width,me.height=w.height,w.depthTexture.needsUpdate=!0),se?ge(w.depthTexture,0):pe(w.depthTexture,0);let _e=ne.__webglTexture,W=Be(w),j=se?r.TEXTURE_CUBE_MAP_POSITIVE_X+k:r.TEXTURE_2D,de=w.depthTexture.format===or?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===tr)fe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,j,_e,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,de,j,_e,0);else if(w.depthTexture.format===or)fe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,j,_e,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,de,j,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(R){let w=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=se}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)pt(w.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?pt(w.__webglFramebuffer[0],R,0):pt(w.__webglFramebuffer,R,0);else if(k){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=r.createRenderbuffer(),Nt(w.__webglDepthbuffer[se],R,!1);else{let ne=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[se];r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Nt(w.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,me)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(R,w,k){let se=n.get(R);w!==void 0&&Ye(se.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&it(R)}function Ut(R){let w=R.texture,k=n.get(R),se=n.get(w);R.addEventListener("dispose",N),C(R);let ne=R.textures,me=R.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=w.version,a.memory.textures++),me){k.__webglFramebuffer=[];for(let W=0;W<6;W++)if(w.mipmaps.length>0){k.__webglFramebuffer[W]=[];for(let j=0;j<w.mipmaps.length;j++)k.__webglFramebuffer[W][j]=r.createFramebuffer()}else k.__webglFramebuffer[W]=r.createFramebuffer()}else{if(w.mipmaps.length>0){k.__webglFramebuffer=[];for(let W=0;W<w.mipmaps.length;W++)k.__webglFramebuffer[W]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(_e)for(let W=0,j=ne.length;W<j;W++){let de=n.get(ne[W]);de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&fe(R)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let W=0;W<ne.length;W++){let j=ne[W];k.__webglColorRenderbuffer[W]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[W]);let de=s.convert(j.format,j.colorSpace),we=s.convert(j.type),I=M(j.internalFormat,de,we,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),K=Be(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,I,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,k.__webglColorRenderbuffer[W])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),Nt(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(me){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),Ce(r.TEXTURE_CUBE_MAP,w);for(let W=0;W<6;W++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Ye(k.__webglFramebuffer[W][j],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,j);else Ye(k.__webglFramebuffer[W],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);T(w)?y(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let W=0,j=ne.length;W<j;W++){let de=ne[W],we=n.get(de),I=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,we.__webglTexture),Ce(I,de),Ye(k.__webglFramebuffer,R,de,r.COLOR_ATTACHMENT0+W,I,0),T(de)&&y(I)}t.unbindTexture()}else{let W=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(W=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(W,se.__webglTexture),Ce(W,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Ye(k.__webglFramebuffer[j],R,w,r.COLOR_ATTACHMENT0,W,j);else Ye(k.__webglFramebuffer,R,w,r.COLOR_ATTACHMENT0,W,0);T(w)?y(W):w.mipmaps.length>0&&r.texParameteri(W,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&it(R)}function F(R){let w=R.textures;for(let k=0,se=w.length;k<se;k++){let ne=w[k];if(T(ne)&&ne.mipmapsAutoUpdate===!0){let me=S(R),_e=n.get(ne).__webglTexture;t.bindTexture(me,_e),y(me),t.unbindTexture()}}}let ut=[];function ot(R){if(R.samples>0){if(fe(R)===!1){let w=R.textures,k=R.width,se=R.height,ne=r.COLOR_BUFFER_BIT,me=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=n.get(R),W=w.length>1;if(W)for(let de=0;de<w.length;de++)t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let de=0;de<w.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=r.STENCIL_BUFFER_BIT)),W){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_e.__webglColorRenderbuffer[de]);let we=n.get(w[de]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,we,0)}r.blitFramebuffer(0,0,k,se,0,0,k,se,ne,r.NEAREST),l===!0&&(ut.length=0,ut.push(r.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ut.push(me),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),W)for(let de=0;de<w.length;de++){t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,_e.__webglColorRenderbuffer[de]);let we=n.get(w[de]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,we,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Be(R){return Math.min(i.maxSamples,R.samples)}function fe(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(R){let w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Oe(R,w){let k=R.colorSpace,se=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Os&&k!==Pr&&(st.getTransfer(k)===xt?(se!==Vi||ne!==xi)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",k)),w}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=P,this.getTextureUnits=le,this.setTextureUnits=Me,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=Te,this.setTextureCube=ge,this.rebindTextures=Rt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=fe,this.dispose=V}function yS(r,e){function t(n,i=Pr){let s,a=st.getTransfer(i);if(n===xi)return r.UNSIGNED_BYTE;if(n===Du)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Nu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hd)return r.BYTE;if(n===Wd)return r.SHORT;if(n===Ya)return r.UNSIGNED_SHORT;if(n===Lu)return r.INT;if(n===ki)return r.UNSIGNED_INT;if(n===ii)return r.FLOAT;if(n===Gi)return r.HALF_FLOAT;if(n===Yd)return r.ALPHA;if(n===Zd)return r.RGB;if(n===Vi)return r.RGBA;if(n===tr)return r.DEPTH_COMPONENT;if(n===or)return r.DEPTH_STENCIL;if(n===Jd)return r.RED;if(n===Uu)return r.RED_INTEGER;if(n===cs)return r.RG;if(n===Fu)return r.RG_INTEGER;if(n===Ou)return r.RGBA_INTEGER;if(n===ll||n===cl||n===ul||n===hl)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ll)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ll)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bu||n===zu||n===ku||n===Gu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Bu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ku)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vu||n===Hu||n===Wu||n===Xu||n===qu||n===fl||n===Yu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vu||n===Hu)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wu)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xu)return s.COMPRESSED_R11_EAC;if(n===qu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===fl)return s.COMPRESSED_RG11_EAC;if(n===Yu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zu||n===Ju||n===$u||n===Ku||n===Qu||n===ju||n===eh||n===th||n===nh||n===ih||n===rh||n===sh||n===ah||n===oh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Zu)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ju)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$u)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ku)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qu)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ju)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eh)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===th)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sh)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oh)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lh||n===ch||n===uh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===lh)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hh||n===fh||n===dl||n===dh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===hh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var MS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SS=`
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

}`,_p=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:MS,fragmentShader:SS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dn(new Gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xp=class extends nr{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,x=typeof XRWebGLBinding<"u",m=new _p,g={},v=t.getContextAttributes(),T=null,y=null,S=[],M=[],_=new Fe,b=null,C=null,A=new Xn;A.viewport=new Pt;let L=new Xn;L.viewport=new Pt;let N=[A,L],D=new Pu,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=S[$];return pe===void 0&&(pe=new ka,S[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=S[$];return pe===void 0&&(pe=new ka,S[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=S[$];return pe===void 0&&(pe=new ka,S[$]=pe),pe.getHandSpace()};function q($){let pe=M.indexOf($.inputSource);if(pe===-1)return;let ve=S[pe];ve!==void 0&&(ve.update($.inputSource,$.frame,c||a),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",Z);for(let $=0;$<S.length;$++){let pe=M[$];pe!==null&&(M[$]=null,S[$].disconnect(pe))}B=null,V=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(T),h=null,f=null,d=null,i=null,y=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",O),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Te=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?or:tr,Te=v.stencil?Zs:ki);let Q={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Q),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new gi(f.textureWidth,f.textureHeight,{format:Vi,type:xi,depthTexture:new Rr(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new gi(h.framebufferWidth,h.framebufferHeight,{format:Vi,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z($){for(let pe=0;pe<$.removed.length;pe++){let ve=$.removed[pe],Te=M.indexOf(ve);Te>=0&&(M[Te]=null,S[Te].disconnect(ve))}for(let pe=0;pe<$.added.length;pe++){let ve=$.added[pe],Te=M.indexOf(ve);if(Te===-1){for(let Q=0;Q<S.length;Q++)if(Q>=M.length){M.push(ve),Te=Q;break}else if(M[Q]===null){M[Q]=ve,Te=Q;break}if(Te===-1)break}let ge=S[Te];ge&&ge.connect(ve)}}function H($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let pe=$.near,ve=$.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),D.near=L.near=A.near=pe,D.far=L.far=A.far=ve,(B!==D.near||V!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,V=D.far),D.layers.mask=$.layers.mask|6,A.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Te=$.parent,ge=D.cameras;H(D,Te);for(let Q=0;Q<ge.length;Q++)H(ge[Q],Te);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),P($,D,Te)};function P($,pe,ve){ve===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=jc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return g[$]};let le=null;function Me($,pe){if(u=pe.getViewerPose(c||a),p=pe,u!==null){let ve=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Te=!1;ve.length!==D.cameras.length&&(D.cameras.length=0,Te=!0);for(let he=0;he<ve.length;he++){let Ce=ve[he],Pe=null;if(h!==null)Pe=h.getViewport(Ce);else{let at=d.getViewSubImage(f,Ce);Pe=at.viewport,he===0&&(e.setRenderTargetTextures(y,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(y))}let Ie=N[he];Ie===void 0&&(Ie=new Xn,Ie.layers.enable(he),Ie.viewport=new Pt,N[he]=Ie),Ie.matrix.fromArray(Ce.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ce.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),he===0&&(D.matrix.copy(Ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Te===!0&&D.cameras.push(Ie)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let he=d.getDepthInformation(ve[0]);he&&he.isValid&&he.texture&&m.init(he,i.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let he=0;he<ve.length;he++){let Ce=ve[he].camera;if(Ce){let Pe=g[Ce];Pe||(Pe=new Qo,g[Ce]=Pe);let Ie=d.getCameraImage(Ce);Pe.sourceTexture=Ie}}}}for(let ve=0;ve<S.length;ve++){let Te=M[ve],ge=S[ve];Te!==null&&ge!==void 0&&ge.update(Te,pe,c||a)}le&&le($,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let ke=new s1;ke.setAnimationLoop(Me),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},bS=new wt,m1=new Xe;m1.set(-1,0,0,0,1,0,0,0,1);function TS(r,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,rp(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,T,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,y=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(bS.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(m1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wS(r,e,t,n){let i={},s={};function a(v,T){let y=T.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,T){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(v,S);let M=e.render.frame;s[v.id]!==M&&(c(v),s[v.id]=M)}function l(v){let T=r.createBuffer(),y=v.__size,S=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,y,S),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function c(v){let T=i[v.id],y=v.uniforms,S=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let M=0,_=y.length;M<_;M++){let b=y[M];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)u(b[C],M,C,S);else u(b,M,0,S)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,T,y,S){if(f(v,T,y,S)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){let A=_[C],L=x(A,!0);d(A,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,v.__data)}}function d(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function f(v,T,y,S){let M=v.value,_=T+"_"+y;if(Array.isArray(M)){S[_]===void 0&&(S[_]=[]);let b=S[_],C=!1;for(let A=0;A<M.length;A++)h(M[A],b,A)===!0&&(C=!0);return C}return h(M,S,_)}function h(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let S=T[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let T=v.uniforms,y=0,S=16;for(let _=0,b=T.length;_<b;_++){let C=Array.isArray(T[_])?T[_]:[T[_]];for(let A=0,L=C.length;A<L;A++){let N=C[A],D=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(T[_])||Array.isArray(N.value),V=y;for(let O=0,Z=D.length;O<Z;O++){let H=D[O],P=x(H,B),le=y%S,Me=le%P.boundary,ke=le+Me;y+=Me,ke!==0&&S-ke<P.storage&&(y+=S-ke),O===0&&(V=y),y+=P.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((y-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let M=y%S;return M>0&&(y+=S-M),v.__size=y,v.__cache={},this}function x(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let T=v.target;T.removeEventListener("dispose",m),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:a,update:o,dispose:g}}var ES=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lr=null;function AS(){return lr===null&&(lr=new iu(ES,16,16,cs,Gi),lr.name="DFG_LUT",lr.minFilter=qn,lr.magFilter=qn,lr.wrapS=ji,lr.wrapT=ji,lr.generateMipmaps=!1,lr.needsUpdate=!0),lr}var yh=class{constructor(e={}){let{canvas:t=Pg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=xi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=h,m=new Set([Ou,Fu,Uu]),g=new Set([xi,ki,Ya,Zs,Du,Nu]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,_=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,N=null,D=null,B=null,V=null;this._outputColorSpace=mi;let q=0,O=0,Z=null,H=-1,P=null,le=new Pt,Me=new Pt,ke=null,$=new Ke(0),pe=0,ve=t.width,Te=t.height,ge=1,Q=null,Re=null,he=new Pt(0,0,ve,Te),Ce=new Pt(0,0,ve,Te),Pe=!1,Ie=new Bs,at=new ru,Je=!1,J=!1,Ye=new wt,Nt=new z,pt=new Pt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Ut(){return Z===null?ge:1}let F=n;function ut(E,U){return t.getContext(E,U)}let ot,Be,fe,ht,Oe,Ge,R,w,k,se,ne,me,_e,W,j,de,we,I,K,ae,ce,xe,ie;try{let E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",te,!1),F===null){let U="webgl2";if(F=ut(U,E),F===null)throw ut(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(E){throw t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",te,!1),He("WebGLRenderer: "+E.message),E}function ue(){ot=new B3(F),ot.init(),ce=new yS(F,ot),Be=new A3(F,ot,e,ce),fe=new xS(F,ot),Be.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),D=F.createFramebuffer(),B=F.createFramebuffer(),V=F.createFramebuffer(),ht=new G3(F),Oe=new rS,Ge=new vS(F,ot,fe,Oe,Be,ce,ht),R=new O3(A),w=new kv(F),xe=new w3(F,w),k=new z3(F,w,ht,xe),se=new H3(F,k,w,xe,ht),I=new V3(F,Be,Ge),j=new R3(Oe),ne=new iS(A,R,ot,Be,xe,j),me=new TS(A,Oe),_e=new aS,W=new fS(ot),we=new T3(A,R,fe,se,p,l),de=new _S(A,se,Be),ie=new wS(F,ht,Be,fe),K=new E3(F,ot,ht),ae=new k3(F,ot,ht),ht.programs=ne.programs,A.capabilities=Be,A.extensions=ot,A.properties=Oe,A.renderLists=_e,A.shadowMap=de,A.state=fe,A.info=ht}x!==xi&&(C=new X3(x,t.width,t.height,o,i,s));let ee=new xp(A,F);this.xr=ee,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(E){E===void 0||E===ge||(ge=E,this.setSize(ve,Te,!1))},this.getSize=function(E){return E.set(ve,Te)},this.setSize=function(E,U,Y=!0){if(ee.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=E,Te=U,t.width=Math.floor(E*ge),t.height=Math.floor(U*ge),Y===!0&&(t.style.width=E+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(ve*ge,Te*ge).floor()},this.setDrawingBufferSize=function(E,U,Y){ve=E,Te=U,ge=Y,t.width=Math.floor(E*Y),t.height=Math.floor(U*Y),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===xi){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(le)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,U,Y,G){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,U,Y,G),fe.viewport(le.copy(he).multiplyScalar(Ut()).round())},this.getScissor=function(E){return E.copy(Ce)},this.setScissor=function(E,U,Y,G){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,U,Y,G),fe.scissor(Me.copy(Ce).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(E){fe.setScissorTest(Pe=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){Re=E},this.getClearColor=function(E){return E.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Y=!0){let G=0;if(E){let X=!1;if(Z!==null){let Se=Z.texture.format;X=m.has(Se)}if(X){let Se=Z.texture.type,De=g.has(Se),be=we.getClearColor(),Ae=we.getClearAlpha(),ze=be.r,We=be.g,lt=be.b;De?(v[0]=ze,v[1]=We,v[2]=lt,v[3]=Ae,F.clearBufferuiv(F.COLOR,0,v)):(T[0]=ze,T[1]=We,T[2]=lt,T[3]=Ae,F.clearBufferiv(F.COLOR,0,T))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",te,!1),C!==null&&C.dispose(),we.dispose(),_e.dispose(),W.dispose(),Ge.dispose(),Oe.dispose(),R.dispose(),se.dispose(),k.dispose(),xe.dispose(),ie.dispose(),ne.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Mt),ee.removeEventListener("sessionend",gt),an.stop()};function re(E){E.preventDefault(),tp("WebGLRenderer: Context Lost."),L=!0}function oe(){tp("WebGLRenderer: Context Restored."),L=!1;let E=ht.autoReset,U=de.enabled,Y=de.autoUpdate,G=de.needsUpdate,X=de.type;ue(),ht.autoReset=E,de.enabled=U,de.autoUpdate=Y,de.needsUpdate=G,de.type=X}function te(E){He("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ye(E){let U=E.target;U.removeEventListener("dispose",ye),je(U)}function je(E){qe(E),Oe.remove(E)}function qe(E){let U=Oe.get(E).programs;U!==void 0&&(U.forEach(function(Y){ne.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Y,G,X,Se){U===null&&(U=it);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=vi(E,U,Y,G,X);fe.setMaterial(G,De);let Ae=Y.index,ze=1;if(G.wireframe===!0){if(Ae=k.getWireframeAttribute(Y),Ae===void 0)return;ze=2}let We=Y.drawRange,lt=Y.attributes.position,Ue=We.start*ze,rt=(We.start+We.count)*ze;Se!==null&&(Ue=Math.max(Ue,Se.start*ze),rt=Math.min(rt,(Se.start+Se.count)*ze)),Ae!==null?(Ue=Math.max(Ue,0),rt=Math.min(rt,Ae.count)):lt!=null&&(Ue=Math.max(Ue,0),rt=Math.min(rt,lt.count));let qt=rt-Ue;if(qt<0||qt===1/0)return;xe.setup(X,G,be,Y,Ae);let Ct,bt=K;if(Ae!==null&&(Ct=w.get(Ae),bt=ae,bt.setIndex(Ct)),X.isMesh)G.wireframe===!0?(fe.setLineWidth(G.wireframeLinewidth*Ut()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(X.isLine){let Tn=G.linewidth;Tn===void 0&&(Tn=1),fe.setLineWidth(Tn*Ut()),X.isLineSegments?bt.setMode(F.LINES):X.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else X.isPoints?bt.setMode(F.POINTS):X.isSprite&&bt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Tn=X._multiDrawStarts,Ne=X._multiDrawCounts,Fn=X._multiDrawCount,mt=Ae?w.get(Ae).bytesPerElement:1,hs=Oe.get(G).currentProgram.getUniforms();for(let wn=0;wn<Fn;wn++)hs.setValue(F,"_gl_DrawID",wn),bt.render(Tn[wn]/mt,Ne[wn])}else if(X.isInstancedMesh)bt.renderInstances(Ue,qt,X.count);else if(Y.isInstancedBufferGeometry){let Tn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ne=Math.min(Y.instanceCount,Tn);bt.renderInstances(Ue,qt,Ne)}else bt.render(Ue,qt)};function Ft(E,U,Y,G){N!==null&&E.isNodeMaterial&&N.setObject(G,E),Je===!0&&j.setState(E,Y,!1),E.transparent===!0&&E.side===sr&&E.forceSinglePass===!1?(E.side=Yn,E.needsUpdate=!0,si(E,U,G),E.side=os,E.needsUpdate=!0,si(E,U,G),E.side=sr):si(E,U,G)}this.compile=function(E,U,Y=null){Y===null&&(Y=E),N!==null&&N.renderStart(E,U,Y),M=W.get(Y),M.init(U),b.push(M),Y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),J=this.localClippingEnabled,Je=j.init(this.clippingPlanes,J),Je===!0&&j.setGlobalState(this.clippingPlanes,U),N!==null&&de.render(M.state.shadowsArray,Y,U);let G=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Se=X.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let be=Se[De];Ft(be,Y,U,X),G.add(be)}else Ft(Se,Y,U,X),G.add(Se)}),M=b.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(E,U,Y=null){let G=this.compile(E,U,Y);return new Promise(X=>{function Se(){if(G.forEach(function(De){let Ae=Oe.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(De)}),G.size===0){X(E);return}setTimeout(Se,10)}ot.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let jt=null;function Ot(E){jt&&jt(E)}function Mt(){an.stop()}function gt(){an.start()}let an=new s1;an.setAnimationLoop(Ot),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(E){jt=E,ee.setAnimationLoop(E),E===null?an.stop():an.start()},ee.addEventListener("sessionstart",Mt),ee.addEventListener("sessionend",gt),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,U);let Y=ee.enabled===!0&&ee.isPresenting===!0,G=C!==null&&(Z===null||Y)&&C.begin(A,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(U),U=ee.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,U,Z),M=W.get(E,b.length),M.init(U),M.state.textureUnits=Ge.getTextureUnits(),b.push(M),Ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?at.setFromArrayCamera(U):Ie.setFromProjectionMatrix(Ye,Ai,U.reversedDepth),J=this.localClippingEnabled,Je=j.init(this.clippingPlanes,J),S=_e.get(E,_.length),S.init(),_.push(S),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){let De=A.xr.getDepthSensingMesh();De!==null&&St(De,U,-1/0,A.sortObjects)}St(E,U,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(Q,Re),Rt=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Rt&&we.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Je===!0&&j.beginShadows();let X=M.state.shadowsArray;if(de.render(X,E,U),Je===!0&&j.endShadows(),(G&&C.hasRenderPass())===!1){let De=S.opaque,be=S.transmissive;if(M.setupLights(),U.isArrayCamera){let Ae=U.cameras;if(be.length>0)for(let ze=0,We=Ae.length;ze<We;ze++){let lt=Ae[ze];ri(De,be,E,lt)}Rt&&we.render(E);for(let ze=0,We=Ae.length;ze<We;ze++){let lt=Ae[ze];bn(S,E,lt,lt.viewport)}}else be.length>0&&ri(De,be,E,U),Rt&&we.render(E),bn(S,E,U)}Z!==null&&O===0&&(Ge.updateMultisampleRenderTarget(Z),Ge.updateRenderTargetMipmap(Z)),G&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,U),xe.resetDefaultState(),H=-1,P=null,b.pop(),b.length>0?(M=b[b.length-1],Ge.setTextureUnits(M.state.textureUnits),Je===!0&&j.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,N!==null&&N.renderEnd()};function St(E,U,Y,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let De=U.isArrayCamera?at:Ie;if(!E.frustumCulled||E.intersectsFrustum(De)){G&&pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ye);let be=se.update(E),Ae=E.material;Ae.visible&&S.push(E,be,Ae,Y,pt.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let De=U.isArrayCamera?at:Ie;if(!E.frustumCulled||E.intersectsFrustum(De)){let be=se.update(E),Ae=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pt.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),pt.copy(be.boundingSphere.center)),pt.applyMatrix4(E.matrixWorld).applyMatrix4(Ye)),Array.isArray(Ae)){let ze=be.groups;for(let We=0,lt=ze.length;We<lt;We++){let Ue=ze[We],rt=Ae[Ue.materialIndex];rt&&rt.visible&&S.push(E,be,rt,Y,pt.z,Ue,U)}}else Ae.visible&&S.push(E,be,Ae,Y,pt.z,null,U)}}}let Se=E.children;for(let De=0,be=Se.length;De<be;De++)St(Se[De],U,Y,G)}function bn(E,U,Y,G){let{opaque:X,transmissive:Se,transparent:De}=E;M.setupLightsView(Y),Je===!0&&j.setGlobalState(A.clippingPlanes,Y),G&&fe.viewport(le.copy(G)),X.length>0&&Wt(X,U,Y),Se.length>0&&Wt(Se,U,Y),De.length>0&&Wt(De,U,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function ri(E,U,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Ue=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new gi(1,1,{generateMipmaps:!0,type:Ue?Gi:xi,minFilter:Ys,samples:Math.max(4,Be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Se=M.state.transmissionRenderTarget[G.id],De=G.viewport||le;Se.setSize(De.z*A.transmissionResolutionScale,De.w*A.transmissionResolutionScale);let be=A.getRenderTarget(),Ae=A.getActiveCubeFace(),ze=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor($),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),Rt&&we.render(Y);let We=A.toneMapping;A.toneMapping=ar;let lt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),Je===!0&&j.setGlobalState(A.clippingPlanes,G),Wt(E,Y,G),Ge.updateMultisampleRenderTarget(Se),Ge.updateRenderTargetMipmap(Se),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let rt=0,qt=U.length;rt<qt;rt++){let Ct=U[rt],{object:bt,geometry:Tn,material:Ne,group:Fn}=Ct;if(Ne.side===sr&&bt.layers.test(G.layers)){let mt=Ne.side;Ne.side=Yn,Ne.needsUpdate=!0,en(bt,Y,G,Tn,Ne,Fn),Ne.side=mt,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ge.updateMultisampleRenderTarget(Se),Ge.updateRenderTargetMipmap(Se))}A.setRenderTarget(be,Ae,ze),A.setClearColor($,pe),lt!==void 0&&(G.viewport=lt),A.toneMapping=We}function Wt(E,U,Y){let G=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Se=E.length;X<Se;X++){let De=E[X],{object:be,geometry:Ae,group:ze}=De,We=De.material;We.allowOverride===!0&&G!==null&&(We=G),be.layers.test(Y.layers)&&en(be,U,Y,Ae,We,ze)}}function en(E,U,Y,G,X,Se){N!==null&&X.isNodeMaterial&&N.setObject(E,X),E.onBeforeRender(A,U,Y,G,X,Se),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(A,U,Y,G,E,Se),X.transparent===!0&&X.side===sr&&X.forceSinglePass===!1?(X.side=Yn,X.needsUpdate=!0,A.renderBufferDirect(Y,U,G,X,E,Se),X.side=os,X.needsUpdate=!0,A.renderBufferDirect(Y,U,G,X,E,Se),X.side=sr):A.renderBufferDirect(Y,U,G,X,E,Se),E.onAfterRender(A,U,Y,G,X,Se)}function on(E){let U=0;for(let Y of E)Y.texture!==null&&U++;return U}function si(E,U,Y){U.isScene!==!0&&(U=it);let G=Oe.get(E),X=M.state.lights,Se=M.state.shadowsArray,De=X.state.version,be=ne.getParameters(E,X.state,Se,U,Y,M.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(be),ze=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",ye),ze=new Map,G.programs=ze,G.programVariants=new Map);let lt=ze.get(Ae);if(lt!==void 0){if(G.currentProgram===lt&&G.lightsStateVersion===De)return Xt(E,be),lt}else be.uniforms=ne.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Y,be),E.onBeforeCompile(be,A),lt=ne.acquireProgram(be,Ae),ze.set(Ae,lt),G.uniforms=be.uniforms;let Ue=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=j.uniform),Xt(E,be),G.needsLights=Ml(E),G.lightsStateVersion=De,G.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.sunLights.value=X.state.sun,Ue.sunLightShadows.value=X.state.sunShadow,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.sunShadowMatrix.value=X.state.sunShadowMatrix,Ue.sunShadowCascade.value=X.state.sunShadowCascade,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=on(M.state.lightProbeGridArray),G.currentProgram=lt,G.uniformsList=null,lt}function ta(E,U,Y,G,X){let Se=Oe.get(E),De=Se.currentProgram.id+","+G+","+X,be=Se.programVariants.get(De);return be===void 0?(be=si(E,U,Y),Se.programVariants.set(De,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=G,Se.toneMapping=X),be}function ln(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Za.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Xt(E,U){let Y=Oe.get(E);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function vi(E,U,Y,G,X){U.isScene!==!0&&(U=it),Ge.resetTextureUnits();let Se=U.fog,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,be=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:st.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,ze=R.get(G.envMap||De,Ae),We=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,lt=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!Y.morphAttributes.position,rt=!!Y.morphAttributes.normal,qt=!!Y.morphAttributes.color,Ct=ar;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ct=A.toneMapping);let bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Tn=bt!==void 0?bt.length:0,Ne=Oe.get(G),Fn=M.state.lights;if(Je===!0&&(J===!0||E!==P)){let Lt=E===P&&G.id===H;j.setState(G,E,Lt)}let mt=!1,hs=!1;G.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Fn.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==ze||G.fog===!0&&Ne.fog!==Se||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==j.numPlanes||Ne.numIntersection!==j.numIntersection)||Ne.vertexAlphas!==We||Ne.vertexTangents!==lt||Ne.morphTargets!==Ue||Ne.morphNormals!==rt||Ne.morphColors!==qt||Ne.morphTargetsCount!==Tn||Ne.numLightProbeGrids!==on(M.state.lightProbeGridArray)?mt=!0:(Ne.outputColorSpace!==be||Ne.toneMapping!==Ct)&&(hs=!0):(mt=!0,Ne.__version=G.version);let wn=Ne.currentProgram;(mt===!0||hs===!0)&&(wn=hs===!0?ta(G,U,X,be,Ct):si(G,U,X),N&&G.isNodeMaterial&&N.onUpdateProgram(G,wn,Ne));let Sl=!1,Fr=!1,fs=!1,dt=wn.getUniforms(),gn=Ne.uniforms;if(fe.useProgram(wn.program)&&(Sl=!0,Fr=!0,fs=!0),G.id!==H&&(H=G.id,Fr=!0),Sl||P!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),dt.setValue(F,"projectionMatrix",E.projectionMatrix),dt.setValue(F,"viewMatrix",E.matrixWorldInverse);let cn=dt.map.cameraPosition;cn!==void 0&&cn.setValue(F,Nt.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&dt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,Fr=!0,fs=!0)}if(Ne.needsLights&&(Fn.state.sunShadowMap.length>0&&dt.setValue(F,"sunShadowMap",Fn.state.sunShadowMap,Ge),Fn.state.directionalShadowMap.length>0&&dt.setValue(F,"directionalShadowMap",Fn.state.directionalShadowMap,Ge),Fn.state.spotShadowMap.length>0&&dt.setValue(F,"spotShadowMap",Fn.state.spotShadowMap,Ge),Fn.state.pointShadowMap.length>0&&dt.setValue(F,"pointShadowMap",Fn.state.pointShadowMap,Ge)),X.isSkinnedMesh){dt.setOptional(F,X,"bindMatrix"),dt.setOptional(F,X,"bindMatrixInverse");let Lt=X.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),dt.setValue(F,"boneTexture",Lt.boneTexture,Ge))}X.isBatchedMesh&&(dt.setOptional(F,X,"batchingTexture"),dt.setValue(F,"batchingTexture",X._matricesTexture,Ge),dt.setOptional(F,X,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",X._indirectTexture,Ge),dt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",X._colorsTexture,Ge));let Ii=Y.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&I.update(X,Y,wn),(Fr||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,dt.setValue(F,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(gn.envMapIntensity.value=U.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=AS()),Fr){if(dt.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&to(gn,fs),Se&&G.fog===!0&&me.refreshFogUniforms(gn,Se),me.refreshMaterialUniforms(gn,G,ge,Te,M.state.transmissionRenderTarget[E.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Lt=y,cn=0;for(let Wi of M.state.lightProbeGridArray)Wi.texture!==null&&(Lt.textures[cn]=Wi.texture,Lt.min[cn]=Wi.boundingBox.min,Lt.max[cn]=Wi.boundingBox.max,Lt.resolution[cn]=Wi.resolution,Lt.intensity[cn]=Wi.intensity,cn++);for(let Wi in Lt)Lt[Wi].length=cn;gn.probesSH.value=Lt.textures,gn.probesMin.value=Lt.min,gn.probesMax.value=Lt.max,gn.probesResolution.value=Lt.resolution,gn.probesIntensity.value=Lt.intensity}Za.upload(F,ln(Ne),gn,Ge)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Za.upload(F,ln(Ne),gn,Ge),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&dt.setValue(F,"center",X.center),dt.setValue(F,"modelViewMatrix",X.modelViewMatrix),dt.setValue(F,"normalMatrix",X.normalMatrix),dt.setValue(F,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Lt=G.uniformsGroups;for(let cn=0,Wi=Lt.length;cn<Wi;cn++){let bp=Lt[cn];ie.update(bp,wn),ie.bind(bp,wn)}}return wn}function to(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Ml(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,U,Y){let G=Oe.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Oe.get(E.texture).__webglTexture=U,Oe.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let Y=Oe.get(E);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Y=0){Z=E,q=U,O=Y;let G=null,X=!1,Se=!1;if(E){let be=Oe.get(E);if(be.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(F.FRAMEBUFFER,be.__webglFramebuffer),le.copy(E.viewport),Me.copy(E.scissor),ke=E.scissorTest,fe.viewport(le),fe.scissor(Me),fe.setScissorTest(ke),H=-1;return}else if(be.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(be.__hasExternalTextures)Ge.rebindTextures(E,Oe.get(E.texture).__webglTexture,Oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let We=E.depthTexture;if(be.__boundDepthTexture!==We){if(We!==null&&Oe.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let Ae=E.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Se=!0);let ze=Oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?G=ze[U][Y]:G=ze[U],X=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?G=Oe.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?G=ze[Y]:G=ze,le.copy(E.viewport),Me.copy(E.scissor),ke=E.scissorTest}else le.copy(he).multiplyScalar(ge).round(),Me.copy(Ce).multiplyScalar(ge).round(),ke=Pe;if(Y!==0&&(G=D),fe.bindFramebuffer(F.FRAMEBUFFER,G)&&fe.drawBuffers(E,G),fe.viewport(le),fe.scissor(Me),fe.setScissorTest(ke),X){let be=Oe.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,Y)}else if(Se){let be=U;for(let Ae=0;Ae<E.textures.length;Ae++){let ze=Oe.get(E.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,ze.__webglTexture,Y,be)}}else if(E!==null&&Y!==0){let be=Oe.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,Y)}H=-1};function Ur(E){let U=Oe.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Be.textureFormatReadable(E.format),U.__typeReadable=Be.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Y,G,X,Se,De,be=0){if(!(E&&E.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let ze=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);try{let We=E.textures[be],lt=We.format,Ue=We.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);let rt=Ur(We);if(rt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&Y>=0&&Y<=E.height-X&&F.readPixels(U,Y,G,X,ce.convert(lt),ce.convert(Ue),Se)}finally{fe.bindFramebuffer(F.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,U,Y,G,X,Se,De,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(U>=0&&U<=E.width-G&&Y>=0&&Y<=E.height-X){let ze=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);let We=E.textures[be],lt=We.format,Ue=We.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);let rt=Ur(We);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,qt),F.bufferData(F.PIXEL_PACK_BUFFER,Se.byteLength,F.STREAM_READ),F.readPixels(U,Y,G,X,ce.convert(lt),ce.convert(Ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(F.READ_FRAMEBUFFER,ze);let Ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Lg(F,Ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,qt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Se),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(qt),F.deleteSync(Ct),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Y=0){let G=Math.pow(2,-Y),X=Math.floor(E.image.width*G),Se=Math.floor(E.image.height*G),De=U!==null?U.x:0,be=U!==null?U.y:0;Ge.setTexture2D(E,0),fe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,De,be,X,Se),fe.unbindTexture()},this.copyTextureToTexture=function(E,U,Y=null,G=null,X=0,Se=0){let De,be,Ae,ze,We,lt,Ue,rt,qt,Ct=E.isCompressedTexture?E.mipmaps[Se]:E.image;if(Y!==null)De=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,ze=Y.min.x,We=Y.min.y,lt=Y.isBox3?Y.min.z:0;else{let dt=Math.pow(2,-X);De=Math.floor(E.width*dt),be=Math.floor(E.height*dt),E.isDataArrayTexture?Ae=Ct.depth:E.isData3DTexture?Ae=Math.floor(Ct.depth*dt):Ae=1,ze=0,We=0,lt=0}G!==null?(Ue=G.x,rt=G.y,qt=G.z):(Ue=0,rt=0,qt=0);let bt=ce.convert(U.format),Tn=ce.convert(U.type),Ne;U.isData3DTexture?(Ge.setTexture3D(U,0),Ne=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),Ne=F.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),Ne=F.TEXTURE_2D),fe.activeTexture(F.TEXTURE0),fe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),fe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),fe.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Fn=fe.getParameter(F.UNPACK_ROW_LENGTH),mt=fe.getParameter(F.UNPACK_IMAGE_HEIGHT),hs=fe.getParameter(F.UNPACK_SKIP_PIXELS),wn=fe.getParameter(F.UNPACK_SKIP_ROWS),Sl=fe.getParameter(F.UNPACK_SKIP_IMAGES);fe.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),fe.pixelStorei(F.UNPACK_SKIP_ROWS,We),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);let Fr=E.isDataArrayTexture||E.isData3DTexture,fs=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let dt=Oe.get(E),gn=Oe.get(U),Ii=Oe.get(dt.__renderTarget),Lt=Oe.get(gn.__renderTarget);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ii.__webglFramebuffer),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let cn=0;cn<Ae;cn++)Fr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(E).__webglTexture,X,lt+cn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(U).__webglTexture,Se,qt+cn)),F.blitFramebuffer(ze,We,ze+De,We+be,Ue,rt,Ue+De,rt+be,F.DEPTH_BUFFER_BIT,F.NEAREST);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Oe.has(E)){let dt=Oe.get(E),gn=Oe.get(U);fe.bindFramebuffer(F.READ_FRAMEBUFFER,B),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let Ii=0;Ii<Ae;Ii++)Fr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,X,lt+Ii):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,X),fs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,Se,qt+Ii):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,Se),X!==0?F.blitFramebuffer(ze,We,ze+De,We+be,Ue,rt,Ue+De,rt+be,F.COLOR_BUFFER_BIT,F.NEAREST):fs?F.copyTexSubImage3D(Ne,Se,Ue,rt,qt+Ii,ze,We,De,be):F.copyTexSubImage2D(Ne,Se,Ue,rt,ze,We,De,be);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fs?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ne,Se,Ue,rt,qt,De,be,Ae,bt,Tn,Ct.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,Se,Ue,rt,qt,Ct.width,Ct.height,Ae,bt,Ct.data):F.texSubImage3D(Ne,Se,Ue,rt,qt,De,be,Ae,bt,Tn,Ct):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Se,Ue,rt,De,be,bt,Tn,Ct.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Se,Ue,rt,Ct.width,Ct.height,bt,Ct.data):F.texSubImage2D(F.TEXTURE_2D,Se,Ue,rt,De,be,bt,Tn,Ct);fe.pixelStorei(F.UNPACK_ROW_LENGTH,Fn),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,hs),fe.pixelStorei(F.UNPACK_SKIP_ROWS,wn),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,Sl),Se===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Ne),fe.unbindTexture()},this.initRenderTarget=function(E){Oe.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){q=0,O=0,Z=null,fe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function _1(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Et;l.morphTargetsRelative=o;let c=0;for(let u=0;u<r.length;++u){let d=r[u],f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let f=0;f<r.length;++f){let h=r[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=r[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=g1(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let x=0;x<a[u].length;++x)h.push(a[u][x][f]);let p=g1(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function g1(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?ii:u.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Sn(a,t,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<t;p++){let x=u.getComponent(f,p);o.setComponent(f+d,p,x)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}var RS=new Float64Array(1),_E=new Int32Array(RS.buffer);st.enabled=!1;var Kt=new URLSearchParams(location.search).has("still"),Zn=matchMedia("(prefers-reduced-motion:reduce)").matches,Hi={x:0,y:0};addEventListener("pointermove",r=>{Hi.x=r.clientX/innerWidth*2-1,Hi.y=1-r.clientY/innerHeight*2},{passive:!0});function Ka(r,e,t,n){let i;try{i=new yh({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return r.style.display="none",null}i.outputColorSpace=Os;let s=new Xn(e,1,.1,100),a=new Zo,o={r:i,cam:s,scene:a,w:0,h:0,px:{value:1}},l=()=>{let m=r.clientWidth,g=r.clientHeight;if(!m||!g)return;let v=Kt?1:Math.min(devicePixelRatio||1,m<800?1.75:2);o.w=m,o.h=g,i.setPixelRatio(v),i.setSize(m,g,!1),s.aspect=m/g,n&&n(o),s.updateProjectionMatrix(),o.px.value=g*v/(2*Math.tan(s.fov*Math.PI/360)),Zn&&o.ready&&h(6)},c=!1,u=0,d=0,f=0,h=(m,g=.016)=>{t(o,m,g),i.render(a,s)};o.draw=h,o.start=()=>{if(l(),o.ready=!0,new ResizeObserver(l).observe(r),Zn){h(6);return}Kt||new IntersectionObserver(m=>{c=m[0].isIntersecting,c&&(u=performance.now(),requestAnimationFrame(x))}).observe(r)};let p=!1,x=m=>{if(!c){p=!1;return}if(p&&m===u)return;let g=Math.min((m-u)/1e3,.05);u=m,d+=g,g>.03?f++:f=Math.max(0,f-1),f>40&&i.getPixelRatio()>1&&(i.setPixelRatio(Math.max(1,i.getPixelRatio()*.7)),o.px.value=o.h*i.getPixelRatio()/(2*Math.tan(s.fov*Math.PI/360)),f=0),h(d,g),requestAnimationFrame(x)};return o}var Lr=z,CS=wt,Th=.036,zt=Math.PI,Qt=(r=0,e=0,t=0,n=0,i=0,s=0,a=1,o=1,l=1)=>new CS().compose(new Lr(r,e,t),new Ri().setFromEuler(new ir(n,i,s)),new Lr(a,o,l)),Ir=class{constructor(){this.p=[],this.n=[],this.g=[]}push(e,t,n){let i=new Xe().getNormalMatrix(n),s=new Lr,a=new Lr;for(let o=0;o<e.length;o+=6)s.set(e[o],e[o+1],e[o+2]).applyMatrix4(n),a.set(e[o+3],e[o+4],e[o+5]).applyMatrix3(i).normalize(),s.addScaledVector(a,.007),this.p.push(s.x,s.y,s.z),this.n.push(a.x,a.y,a.z);return t=t.toNonIndexed(),t.applyMatrix4(n),t.deleteAttribute("uv"),this.g.push(t),this}lathe(e,t=Qt(),n=Th){let i=[],s=0;for(let a=1;a<e.length;a++){let[o,l]=e[a-1],[c,u]=e[a],d=Math.hypot(c-o,u-l),f=Math.max(1,Math.round(d/n)),h=(u-l)/d,p=-(c-o)/d;for(let x=0;x<f;x++){let m=(x+.5)/f,g=o+(c-o)*m,v=l+(u-l)*m,T=Math.max(3,Math.round(2*zt*g/n));s++;for(let y=0;y<T;y++){let S=(y+s%2/2)/T*2*zt;i.push(g*Math.sin(S),v,g*Math.cos(S),h*Math.sin(S),p,h*Math.cos(S))}}}return this.push(i,new tl(e.map(a=>new Fe(...a)),40),t)}box(e,t,n,i=Qt(),s=Th){let a=[],o=(l,c,u,d,f,h,p)=>{let x=Math.max(1,Math.round(l/s)),m=Math.max(1,Math.round(c/s));for(let g=0;g<x;g++)for(let v=0;v<m;v++){let T=[0,0,0],y=[0,0,0];T[d]=((g+.5)/x-.5)*l,T[f]=((v+.5)/m-.5)*c,T[h]=p*u/2,y[h]=p,a.push(...T,...y)}};for(let l of[1,-1])o(e,t,n,0,1,2,l),o(e,n,t,0,2,1,l),o(t,n,e,1,2,0,l);return this.push(a,new ns(e,t,n),i)}tube(e,t,n=Qt(),i=Th){let s=new is(e.map(u=>new Lr(...u))),a=Math.round(s.getLength()/i),o=s.computeFrenetFrames(a,!1),l=[],c=Math.max(5,Math.round(2*zt*t/i));for(let u=0;u<=a;u++){let d=s.getPointAt(u/a);for(let f=0;f<c;f++){let h=(f+u%2/2)/c*2*zt,p=o.normals[u].clone().multiplyScalar(Math.cos(h)).addScaledVector(o.binormals[u],Math.sin(h));l.push(d.x+p.x*t,d.y+p.y*t,d.z+p.z*t,p.x,p.y,p.z)}}return this.push(l,new Hs(s,a,t,8),n)}build(e){let t=new Et;t.setAttribute("position",new ft(this.p,3)),t.setAttribute("normal",new ft(this.n,3));let n=new Float32Array(this.p.length/3).map(()=>Math.random());t.setAttribute("rnd",new Sn(n,1));let i=new zi(t,new sn({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`uniform float px,asmb,glow;uniform vec3 core;attribute float rnd;varying vec3 c;varying float a;
  void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*normal);
  float k=smoothstep(0.,1.,clamp(asmb*1.9-rnd*.35-(5.8-w.y)*.09,0.,1.));w.xyz+=(1.-k)*(n*(1.2+rnd*3.)+vec3(0.,rnd*2.5,0.));
  vec3 v=normalize(cameraPosition-w.xyz),L=normalize(vec3(.55,.75,.5));float d=max(dot(n,L),0.),rim=pow(1.-max(dot(n,v),0.),2.2);
  vec3 q=core-w.xyz;float r2=dot(q,q);float cl=(.35+.65*max(dot(n,normalize(q)),0.))*glow*2.1/(.7+r2);
  float l=.2+d*.75+rim*.35;c=mix(vec3(.50,.60,.80),vec3(.96,.98,1.),d);c=mix(c,vec3(.24,.45,1.),clamp(rim*.5,0.,.6));c=mix(c,vec3(1.,.50,.24),clamp(cl,0.,1.));l+=cl*.7;
  a=k*clamp(.25+l,0.,1.);vec4 mv=viewMatrix*w;gl_Position=projectionMatrix*mv;gl_PointSize=max(1.,px*${Th}*clamp(.2+l*.72,.2,1.02)/-mv.z);}`,fragmentShader:"varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c,a*smoothstep(.5,.36,d));}"})),s=new dn(_1(this.g),e.solid),a=new fn;return a.add(s,i),i.frustumCulled=!1,a}};function x1(r,e){let t=new Lr(-3.2,4.5,1),n=t.clone(),i=new Lr,s=e?[...e.children]:[],a=0,o=Ka(r,30,ge,pe);if(!o)return;let l={px:o.px,asmb:{value:Zn||Kt?1:0},glow:{value:1},core:{value:i}},c=new sn({uniforms:l,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexShader:"varying vec3 n,w;void main(){n=mat3(modelMatrix)*normal;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"uniform vec3 core;uniform float asmb;varying vec3 n,w;void main(){vec3 N=normalize(n);float d=max(dot(N,normalize(vec3(.55,.75,.5))),0.);vec3 q=core-w;float cl=max(dot(N,normalize(q)),0.)/(.8+dot(q,q));vec3 c=vec3(.035,.06,.12)+vec3(.05,.085,.17)*d+vec3(.75,.27,.08)*cl;gl_FragColor=vec4(c,1.);if(asmb<.62)discard;}"});l.solid=c;let u=new fn;o.scene.add(u);let d=Q=>[[0,-.5],[Q*.55,-.5],[Q*.62,-.46],[Q*.62,-.4],[Q,-.4],[Q,.4],[Q*.62,.4],[Q*.62,.46],[Q*.55,.5],[0,.5]],f=new Ir().lathe([[1.5,0],[1.5,.12],[1.38,.2],[1.05,.2],[1,.34],[.92,.62],[.92,.7],[0,.7]]);for(let Q=0;Q<8;Q++){let Re=Q/8*2*zt;f.lathe([[.07,0],[.07,.07],[0,.07]],Qt(1.24*Math.cos(Re),.2,1.24*Math.sin(Re)))}u.add(f.build(l));let h=new Ir().lathe([[.96,.74],[.96,.9],[.8,1],[.62,1.02],[0,1.02]]).box(.62,.95,.2,Qt(0,1.35,.56)).box(.62,.95,.2,Qt(0,1.35,-.56)).lathe([[0,-.2],[.3,-.2],[.3,.2],[0,.2]],Qt(0,1.7,.86,zt/2)).lathe([[.2,-0],[.2,.5],[0,.5]],Qt(-.62,1,.2)).tube([[-.3,1,-.75],[-.7,1.5,-.8],[-.4,2.1,-.6],[.1,2.2,-.5]],.055).build(l);u.add(h);let p=new fn;p.position.y=1.7,h.add(p);let x=2.5,m=2.25;p.add(new Ir().lathe(d(.56),Qt(0,0,0,zt/2,0,0,1,.92,1)).lathe([[.3,0],[.44,.3],[.4,.8],[.34,1.5],[.32,1.9],[.36,2.1]],Qt(.25,0,0,0,0,-zt/2,1,1,.82)).lathe([[.42,-.05],[.47,-.05],[.47,.05],[.42,.05]],Qt(.72,0,0,0,0,-zt/2,1,1,.9)).tube([[.2,.42,.28],[.8,.6,.25],[1.6,.5,.2],[2.2,.42,.22]],.05).tube([[.2,.36,.4],[.8,.5,.4],[1.6,.42,.36],[2.2,.34,.36]],.035).build(l));let g=new fn;g.position.x=x,p.add(g),g.add(new Ir().lathe(d(.45),Qt(0,0,0,zt/2,0,0,1,.86,1)).lathe([[0,-.55],[.3,-.55],[.34,-.45],[.34,-.1]],Qt(-.05,0,0,0,0,-zt/2)).lathe([[.3,.2],[.36,.45],[.3,.6],[.27,.62],[.21,1.5],[.21,1.65],[.25,1.68],[.25,1.85],[.18,1.95]],Qt(0,0,0,0,0,-zt/2)).tube([[-.2,.34,.2],[.5,.52,.16],[1.1,.4,.1],[1.7,.27,.08]],.035).build(l));let v=new fn;v.position.x=m,g.add(v),v.add(new Ir().lathe(d(.26),Qt(0,0,0,zt/2,0,0,1,.7,1),.03).lathe([[.17,.1],[.17,.32],[.3,.36],[.34,.42],[.34,.56],[.26,.6],[0,.6]],Qt(0,0,0,0,0,-zt/2),.03).build(l));let T=[];for(let Q=0;Q<4;Q++){let Re=new fn;Re.rotation.x=Q/4*2*zt+zt/4,v.add(Re);let he=new fn;he.position.set(.55,.28,0),Re.add(he),he.add(new Ir().box(.6,.13,.16,Qt(.27,0,0),.028).lathe([[0,-.12],[.1,-.12],[.1,.12],[0,.12]],Qt(0,0,0,zt/2),.028).build(l));let Ce=new fn;Ce.position.x=.56,he.add(Ce),Ce.add(new Ir().box(.5,.1,.13,Qt(.24,0,0),.028).lathe([[0,-.1],[.09,-.1],[.09,.1],[0,.1]],Qt(0,0,0,zt/2),.028).lathe([[0,0],[.08,.02],[.08,.1],[0,.14]],Qt(.46,-.02,0,0,0,zt),.024).build(l)),T.push([he,Ce])}let y=new fn;o.scene.add(y);let S=[],M=110;for(let Q=0;Q<M;Q++){let Re=1-2*(Q+.5)/M,he=Math.sqrt(1-Re*Re),Ce=Q*2.39996,Pe=Q%4==0?.42:Q%7==0?.7:.98;S.push(new Lr(he*Math.cos(Ce)*Pe,Re*Pe,he*Math.sin(Ce)*Pe))}let _=[],b=[],C=[],A=[];S.forEach((Q,Re)=>S.map((he,Ce)=>[Q.distanceTo(he),Ce]).sort((he,Ce)=>he[0]-Ce[0]).slice(1,5).forEach(([,he])=>{if(he>Re||Math.random()<.2){_.push(...Q,...S[he]);for(let Ce=0;Ce<2;Ce++)b.push(...Q),C.push(...S[he]),A.push(Math.random())}}));let L=Q=>new ft(Q,3),N=new Et;N.setAttribute("position",L(_)),y.add(new ks(N,new zs({color:16753783,transparent:!0,opacity:.42,blending:Xs,depthWrite:!1})));let D=(Q,Re)=>new sn({uniforms:{...Re,px:o.px},transparent:!0,depthWrite:!1,blending:Xs,vertexShader:Q,fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,smoothstep(1.,.75,d*1.6)+pow(max(1.-d,0.),2.5)*.45);}"}),B={value:0},V=new Et;V.setAttribute("position",L(S.flatMap(Q=>[...Q]))),y.add(new zi(V,D("uniform float px;varying vec3 c;void main(){c=vec3(1.,.83,.70);vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=px*.05/-m.z;}",{})));let q=new Et;q.setAttribute("position",L(b)),q.setAttribute("b",L(C)),q.setAttribute("ph",new ft(A,1));let O=new zi(q,D("uniform float px,time;attribute vec3 b;attribute float ph;varying vec3 c;void main(){float t=fract(time*.45+ph);c=vec3(1.,.8,.6)*step(fract(ph*7.+floor(time*.45+ph)*.37),.5);vec4 m=modelViewMatrix*vec4(mix(position,b,t),1.);gl_Position=projectionMatrix*m;gl_PointSize=px*.055/-m.z;}",{time:B}));y.add(O);let Z=new dn(new Gs(6,6),new sn({transparent:!0,depthWrite:!1,depthTest:!0,blending:Xs,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float d=length(u-.5)*2.;gl_FragColor=vec4(1.,.42,.17,pow(max(1.-d,0.),3.)*.42);}"}));o.scene.add(Z);let H=[],P=(Q,Re,he,Ce=160)=>{for(let Pe=0;Pe<Ce;Pe++){let Ie=Pe/Ce*2*zt,at=(Pe+(he||1))/Ce*2*zt;H.push(Q*Math.cos(Ie),Re,Q*Math.sin(Ie),Q*Math.cos(at),Re,Q*Math.sin(at))}};for(let Q=-14;Q<=14;Q++)H.push(Q,0,-9,Q,0,7),Q>-10&&Q<8&&H.push(-14,0,Q,14,0,Q);P(2,0),P(3.4,0,.5),P(4.8,0);for(let Q=0;Q<72;Q++){let Re=Q/72*2*zt;H.push(2*Math.cos(Re),0,2*Math.sin(Re),(Q%6?2.1:2.3)*Math.cos(Re),0,(Q%6?2.1:2.3)*Math.sin(Re))}let le=new Et;le.setAttribute("position",L(H)),u.add(new ks(le,new sn({transparent:!0,depthWrite:!1,vertexShader:"varying float d;void main(){d=length(position.xz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float d;void main(){gl_FragColor=vec4(.45,.6,1.,.34*smoothstep(12.,1.,d));}"})));let Me=[];for(let Q=0;Q<110;Q++){let Re=.05+Q/110*2.6,he=.05+(Q+.6)/110*2.6,Ce=x+m;Me.push(Ce*Math.cos(Re),Ce*Math.sin(Re),0,Ce*Math.cos(he),Ce*Math.sin(he),0)}let ke=new Et;ke.setAttribute("position",L(Me));let $=new ks(ke,new zs({color:8233727,transparent:!0,opacity:.4,depthWrite:!1}));$.position.y=1.7,h.add($);function pe(Q){let Re=Q.w/Q.h;if(Re<.95){Q.cam.position.set(0,3.5,17.5),u.position.set(1.7,1.05,0),Q.cam.lookAt(0,1.6,0);let he=Math.max(1.28,.62/Re);Q.cam.position.z=17.5*he}else{let he=Math.min(1,Re/1.7);Q.cam.position.set(0,3.6,13.4),u.position.set(1+3.1*he,0,0),Q.cam.lookAt(0,2.75,0)}Q.mob=Re<.95}let ve=new Lr,Te=[0,0,0];function ge(Q,Re,he){let Ce=1-Math.exp(-he*3.2),Pe=Kt?0:Hi.x,Ie=Kt?0:Hi.y;l.asmb.value<1&&(l.asmb.value=Math.min(1,l.asmb.value+he/2.3)),a=Math.min(1,scrollY/innerHeight),t.set(-3.1+Pe*.85+Math.sin(Re*.5)*.14,4.4+Ie*(Ie>0?.18:.75)+Math.sin(Re*.8)*.1+a*.6,1+Ie*-.3+Math.cos(Re*.4)*.2),n.lerp(t,Kt?1:Ce);let at=Math.atan2(-n.z,n.x);h.rotation.y=at;let Je=.72+Math.sin(Re*.6)*.05+Ie*.12,J=1.42,Ye=Math.hypot(n.x,n.z)-Math.cos(Je)*J,Nt=n.y-1.7-Math.sin(Je)*J,pt=Math.min(Math.hypot(Ye,Nt),x+m-.02),it=Math.atan2(Nt,Ye),Rt=it+Math.acos((x*x+pt*pt-m*m)/(2*x*pt)),Ut=Math.acos((x*x+m*m-pt*pt)/(2*x*m)),F=Ut-zt;p.rotation.z=Rt,g.rotation.z=F,v.rotation.z=Je-Rt-F,Te=[Rt,Ut,v.rotation.z];let ut=a*.35+Math.sin(Re*1.1)*.025;T.forEach(([ot,Be])=>{ot.rotation.z=.62+ut,Be.rotation.z=-.72+ut*.4}),o.scene.updateMatrixWorld(!0),i.set(J+.08,0,0).applyMatrix4(v.matrixWorld),y.position.copy(i),Z.position.copy(i),Z.lookAt(Q.cam.position),y.scale.setScalar(.7*l.asmb.value**3*(1+Math.sin(Re*2)*.012)),y.rotation.set(Re*.12,Re*.32,0),B.value=Re,l.glow.value=l.asmb.value**2*(1+.12*Math.sin(Re*2.2)),Z.scale.setScalar(l.glow.value),s.length&&Q.w>1e3&&(e.classList.toggle("on",l.asmb.value>.95&&a<.3),[p,g,v].forEach((ot,Be)=>{ot.getWorldPosition(ve).project(Q.cam);let fe=(ve.x+1)/2*Q.w+[112,44,18][Be],ht=(1-ve.y)/2*Q.h-[10,40,-34][Be];s[Be].style.transform=`translate(${fe.toFixed(1)}px,${ht.toFixed(1)}px)`,s[Be].lastChild.textContent=Math.round(Math.abs(Te[Be])*180/zt%360)+"\xB0"}))}return o.start(),o}var Qa=17e3,$s=Math.PI,Ks=(r=1)=>(Math.random()-.5)*2*r,Dr=(r,e,t,n,i=0,s=0)=>{for(let a=0;a<n;a++){let o=(a+.5)/n;r.push([e[0]+(t[0]-e[0])*o+Ks(s),e[1]+(t[1]-e[1])*o+Ks(s),e[2]+(t[2]-e[2])*o+Ks(s),i])}},PS=(r,e,t,n,i=1)=>{for(let s=0;s<n;s++){let a=1-2*(s+.5)/n,o=Math.sqrt(1-a*a),l=s*2.39996;r.push([e[0]+t*o*Math.cos(l),e[1]+t*a,e[2]+t*o*Math.sin(l),i])}},IS=(r,e,t,n,i=0)=>{let[s,a,o]=t;for(let[l,c,u]of[[0,1,2],[0,2,1],[1,2,0]])for(let d of[-1,1])for(let f=-t[l];f<=t[l];f+=n)for(let h=-t[c];h<=t[c];h+=n){let p=[0,0,0];p[l]=f,p[c]=h,p[u]=d*t[u],r.push([e[0]+p[0],e[1]+p[1],e[2]+p[2],i])}},LS=[()=>{let r=[],e=[6,10,12,10,5],t=e.map((n,i)=>Array.from({length:n},(s,a)=>{let o=a/n*2*$s+i*.4,l=[1.1,1.6,1.8,1.5,.8][i];return[(i-2)*1.5,l*Math.sin(o),l*Math.cos(o)]}));t.flat().forEach(n=>PS(r,n,.14,70));for(let n=0;n<4;n++)t[n].forEach(i=>t[n+1].forEach((s,a)=>{Math.random()<.62&&Dr(r,i,s,34,Math.random()<.12?1:0)}));return r},()=>{let r=[];for(let e of[-.5,.5])Dr(r,[-4,-.55,e],[4,-.55,e],420,1);for(let e=-4;e<=4;e+=.09)for(let t=-.5;t<=.5;t+=.1)r.push([e,-.6,t,0]);for(let e of[-1.65,1.65])for(let t of[-1,1]){for(let n=0;n<6;n++){let i=(n%3-1)*.07,s=n>2?.07:-.07;Dr(r,[e+i,-1.9,t*.75+s],[e+i,2.5,t*.16+s],170,1)}for(let n=1;n<=11;n++)for(let i of[-1,1]){let s=e+i*n*.205*1;Dr(r,[e,2.5-n*.12,t*.2],[Math.max(-4,Math.min(4,s)),-.55,t*.5],62,0)}}for(let e=0;e<2600;e++){let t=Ks(4.4),n=Ks(2.6);r.push([t,-1.95+.05*Math.sin(t*4+n*3),n,0])}return r},()=>{let r=[];IS(r,[0,.12,0],[1.05,.13,1.05],.05,1);for(let t=-.6;t<=.6;t+=.05)for(let n=-.6;n<=.6;n+=.05)r.push([t,.12+.2,n,(Math.floor(t*5)+Math.floor(n*5))%2?1:0]);for(let t=0;t<4;t++)for(let n=0;n<13;n++){let i=-.9+n*.15,s=(f,h)=>[[f,h],[-h,f],[-f,-h],[h,-f]][t],a=(f,h)=>{let p=s(f,h);return[p[0],-.05,p[1]]};Dr(r,a(1.05,i),a(1.3,i),9,1);let o=i*(1.9+Math.random()*.6),l=Math.abs(o-i),c=1.45+Math.abs(i)*.35;Dr(r,a(1.3,i),a(c,i),12),Dr(r,a(c,i),a(c+l,o),Math.ceil(l*38)+1);let u=c+l+Math.random()*.9;Dr(r,a(c+l,o),a(u,o),Math.ceil((u-c-l)*38)+1);let d=a(u,o);for(let f=0;f<14;f++)r.push([d[0]+.06*Math.cos(f/14*2*$s),d[1],d[2]+.06*Math.sin(f/14*2*$s),1])}for(let t=-3.4;t<=3.4;t+=.14)for(let n=-3.4;n<=3.4;n+=.14)r.push([t,-.2,n,0]);return r},()=>{let r=[],e=(t,n,i,s,a,o,l,c=0)=>{let u=(h,p,x,m)=>r.push([t+h,n+p,c+x,m,t,n,a]),f=s*36;for(let h=0;h<f;h++){let p=h/f*2*$s+o,x=h%36/36,m=i+(x<.12?x/.12:x<.42?1:x<.54?1-(x-.42)/.12:0)*.24-.12;for(let g=-.3;g<=.3;g+=.1)u(m*Math.cos(p),m*Math.sin(p),g,l);for(let g of[-.3,.3])for(let v=m;v>i*.78;v-=.06)h%2&&u(v*Math.cos(p),v*Math.sin(p),g,l)}for(let h of[-.18,.18]){for(let p=0;p<5;p++)for(let x=i*.26;x<i*.78;x+=.045)for(let m of[-.09,0,.09]){let g=p/5*2*$s+o+m/x*i*.5;u(x*Math.cos(g),x*Math.sin(g),h,0)}for(let p=.1;p<i*.28;p+=.055)for(let x=0;x<p*110;x++){let m=x/(p*110)*2*$s;u(p*Math.cos(m),p*Math.sin(m),h,1)}}};return e(-.85,-.1,1.75,24,.24,0,1),e(1.6,.95,.875,12,-.48,.105+$s/12*0,0),e(1.25,-1.62,.73,10,-.576,.2,0),r},()=>{let r=[],e=(n,i,s,a,o=.045)=>{for(let l=-n;l<=n;l+=o)r.push([l,i,s,a],[l,-i,s,a]);for(let l=-i;l<=i;l+=o)r.push([n,l,s,a],[-n,l,s,a])},t=(n,i,s,a,o,l,c=.055)=>{for(let u=-s;u<=s;u+=c)for(let d=-a;d<=a;d+=c)r.push([n+u,i+d,o,l])};for(let n of[-1.75,-1.68])e(1.2,2.3,n,1);t(0,0,1.15,2.25,-1.7,0,.085),e(1.2,2.3,-.6,0),t(0,1.7,1,.35,-.6,1),t(-.52,.4,.45,.7,-.6,0),t(.52,.4,.45,.7,-.6,0),t(0,-1.3,1,.75,-.6,0),e(1.2,2.3,.5,0);for(let n=0;n<4;n++)for(let i=0;i<3;i++)t((i-1)*.7,1.5-n*.8,.24,.24,.5,(n+i)%3==0?1:0,.05);e(1.2,2.3,1.6,1);for(let n=0;n<5;n++)t(-.2+n%2*.1,1.6-n*.32,.8-n%3*.2,.03,1.6,1,.04);t(0,-1.75,.8,.2,1.6,1,.045);for(let n of[-1.2,1.2])for(let i of[-2.3,2.3])Dr(r,[n,i,-1.7],[n,i,1.6],50,0);return r}];function v1(r,e){let t=Ka(r,34,y,T);if(!t)return null;let n=LS.map(S=>{let M=S();M.sort(()=>Math.random()-.5);let _=new Float32Array(Qa*4),b=new Float32Array(Qa*3);for(let C=0;C<Qa;C++){let A=M[C%M.length],L=C>=M.length;_.set([A[0]+(L?Ks(.012):0),A[1]+(L?Ks(.012):0),A[2],A[3]||0],C*4),b.set([A[4]||0,A[5]||0,A[6]||0],C*3)}return{p:_,v:b}}),i=new Et,s=(S,M)=>{let _=new Sn(new Float32Array(Qa*M),M);return i.setAttribute(S,_),_},a=s("A",4),o=s("B",4),l=s("va",3),c=s("vb",3),u=s("r",1);i.setAttribute("position",new Sn(new Float32Array(Qa*3),3));for(let S=0;S<Qa;S++)u.array[S]=Math.random();let d={px:t.px,t:{value:1},time:{value:0},c:{value:new Ke(e[0])}},f=new zi(i,new sn({uniforms:d,transparent:!0,depthWrite:!1,vertexShader:`uniform float px,t,time;uniform vec3 c;attribute vec4 A,B;attribute vec3 va,vb;attribute float r;varying vec4 k;
 vec3 sp(vec3 p,vec3 v){float a=v.z*time,s=sin(a),q=cos(a);vec2 d=p.xy-v.xy;return vec3(v.xy+mat2(q,s,-s,q)*d,p.z);}
 void main(){float e=clamp(t*1.6-r*.6,0.,1.);e=e*e*(3.-2.*e);vec3 p=mix(sp(A.xyz,va),sp(B.xyz,vb),e);float m=e*(1.-e)*4.;float w=r*6.283*7.;p+=m*vec3(cos(w),sin(w*1.7),sin(w))*(.5+r);
 float h=mix(A.w,B.w,e);vec4 mv=modelViewMatrix*vec4(p,1.);float z=clamp((-mv.z-7.)/7.,0.,1.);k=vec4(mix(c,vec3(1.),h*.12+(1.-h)*.12),mix(.42,1.,h)*mix(1.,.35,z));gl_Position=projectionMatrix*mv;gl_PointSize=max(1.,px*mix(.024,.036,h)/-mv.z);}`,fragmentShader:"varying vec4 k;void main(){gl_FragColor=vec4(k.rgb,k.a*smoothstep(.5,.34,length(gl_PointCoord-.5)));}"}));f.frustumCulled=!1,t.scene.add(f);let h=[.88,.78,.86,.95,.84],p=[[.16,.42],[.14,.62],[.72,.5],[.18,-.5],[.16,-.62]],x={x:.25,y:.55},m=0,g=new Ke(e[0]),v=(S,M,_)=>{S.array.set(_.p),M.array.set(_.v),S.needsUpdate=M.needsUpdate=!0};v(a,l,n[0]),v(o,c,n[0]),t.go=S=>{S!==m&&(v(a,l,n[m]),v(o,c,n[S]),m=S,d.t.value=Kt?1:0,g.set(e[S]),Kt&&d.c.value.copy(g),t.ready&&matchMedia("(prefers-reduced-motion:reduce)").matches&&(d.t.value=1,d.c.value.copy(g),t.draw(6)))};function T(S){let M=S.w/S.h;if(M<1){let _=Math.max(14.5,10.4/M);S.cam.position.set(0,-.205*.611*_,_),f.position.set(0,0,0)}else S.cam.position.set(0,0,11.2),f.position.set(Math.min(2.5,1.5*M),.1,0);S.cam.updateMatrixWorld()}function y(S,M,_){d.time.value=M,d.t.value=Math.min(1,d.t.value+_/1.5);let b=Kt?1:1-Math.exp(-_*3);d.c.value.lerp(g,b);let C=p[m];x.x+=(C[0]-(Kt?0:Hi.y)*.18-x.x)*b,x.y+=(C[1]+Math.sin(M*.25)*.28+(Kt?0:Hi.x)*.3-x.y)*b,f.rotation.set(x.x,x.y,0),f.scale.setScalar(f.scale.x+(h[m]-f.scale.x)*b)}return t.start(),t}var wh=[831,-720,824,-844,823,-319,820,-644,816,-443,814,-768,813,-242,810,-567,808,-892,807,-366,802,-490,800,-815,799,-290,798,235,797,-614,795,-939,794,-414,793,961,793,111,791,-213,789,-538,787,-862,786,-337,786,1038,785,188,785,-662,782,-461,780,-786,779,-260,779,-1110,778,-585,775,-384,774,141,771,-508,770,-833,769,-308,769,1067,767,-632,766,-957,765,-432,763,-231,761,-556,759,-355,759,1020,756,-1004,756,-479,755,1421,754,-804,754,571,753,-279,753,1096,753,-1128,750,-403,750,973,749,1498,748,-202,747,-527,745,-851,745,-326,744,1049,741,-450,741,925,739,-249,736,-373,736,1002,736,-1223,733,-497,733,878,732,-822,732,553,731,-297,731,1078,731,-1147,729,1279,729,-946,728,-421,728,954,726,1155,726,-1070,725,-545,725,830,724,-869,724,-344,723,1031,722,706,722,1232,721,-993,721,-468,721,907,720,1432,720,-793,719,-267,719,1108,719,-1117,718,783,716,-391,716,984,716,-1241,714,1184,713,-515,713,860,713,1385,712,-840,712,535,712,-315,712,1060,711,-1165,710,1261,710,-964,709,-439,709,936,708,1462,708,-763,707,-238,707,1137,707,-1088,707,287,706,812,706,1338,705,-887,705,-362,705,1013,704,1538,704,-687,704,688,703,-1537,703,1214,702,-486,702,889,701,1414,701,-811,701,-286,700,1090,700,-1135,700,240,699,765,699,-1460,699,1290,699,-935,698,-409,698,966,697,1491,697,-734,697,-1584,696,1166,696,-1059,696,316,696,-533,695,842,695,1367,694,-333,694,1042,693,192,693,1567,693,718,693,-1507,692,1243,692,-982,692,1768,692,-457,691,918,691,-1307,691,1443,690,-1631,690,1119,690,-1106,689,269,689,1644,689,794,689,-1431,688,1319,688,-380,687,995,687,-1230,687,1520,687,-705,686,-1555,686,1195,686,346,685,1721,685,-504,685,871,685,-1354,684,1396,684,-829,684,-304,684,1071,683,-1153,683,222,683,1597,683,747,682,-1478,682,1272,682,1797,681,-428,681,947,681,-1277,681,1473,680,-752,680,623,680,-1602,680,1148,680,-1077,679,298,679,1673,679,823,679,-1401,678,1349,678,499,678,-351,677,1024,677,-1201,677,174,677,1549,677,-676,677,700,676,-1525,676,1225,676,-1e3,676,375,675,1750,675,-475,675,900,675,-1325,675,1425,674,576,674,1101,674,-1124,673,251,673,1626,673,776,673,-1449,672,1301,672,-924,672,452,672,-1773,672,-398,671,977,671,-1248,671,1502,671,-723,671,652,670,-1573,670,1177,670,-1048,670,328,670,1703,669,-522,669,853,669,-1372,669,1378,668,-847,668,528,668,1053,668,-1172,667,204,667,1579,667,-646,667,-1496,666,1254,666,-971,666,404,666,1779,666,-446,666,929,665,-1296,665,1455,665,605,665,-1620,664,1130,664,-1095,664,280,664,1655,663,805,663,-1420,663,1331,663,-894,663,481,662,-1744,662,-369,662,1006,662,-1219,662,156,662,1531,661,-694,661,681,661,-1544,661,-168,661,1207,661,-1018,660,1732,660,-493,660,882,660,-1343,659,1407,659,557,659,-1667,659,1083,658,-1142,658,1608,658,758,658,-1467,657,1283,657,-942,657,433,657,-416,656,959,656,-1266,656,1484,656,634,655,-1591,655,-216,655,1159,655,-1066,655,309,655,1685,654,835,654,-1390,654,1360,654,510,653,1035,653,-1190,653,185,653,1561,652,711,652,-1514,652,-139,652,1236,652,-989,651,1761,651,-464,651,911,651,-1314,650,1437,650,587,650,-1638,650,1112,650,-1113,649,262,649,1637,649,787,649,-1438,648,1313,648,-912,648,463,648,988,647,-1237,647,138,647,1513,647,-712,647,663,647,-1562,646,-187,646,1189,646,-1036,646,339,646,1714,646,-511,646,864,645,-1361,645,1389,645,-836,645,539,644,1065,644,-1160,644,1590,644,740,643,-1485,643,1265,643,-960,643,415,642,-435,642,941,642,-1284,642,1466,642,616,641,-1609,641,1141,641,-1084,641,291,641,1666,640,817,640,-1408,640,1342,640,492,639,1017,639,-1208,639,167,639,1542,638,-682,638,693,638,-1532,638,1218,638,-1007,638,368,637,1743,637,-482,637,893,637,-1332,637,1418,636,-806,636,569,636,1094,636,-1131,636,244,635,1619,635,769,635,-1456,635,1294,634,-930,634,445,634,970,634,-1255,634,120,633,1495,633,645,633,-1580,633,1170,633,-1054,632,321,632,1696,632,846,632,-1379,631,1371,631,-854,631,521,631,1046,631,-1178,630,1572,630,-653,630,722,630,-1503,630,1247,629,-978,629,397,629,1772,629,-453,629,922,629,-1302,629,73,628,1448,628,598,628,-1627,628,1123,627,-1102,627,273,627,1648,627,798,627,-1426,626,1324,626,474,626,999,626,-1226,625,149,625,1524,625,674,625,-1550,625,1200,624,-1025,624,350,624,1725,624,875,624,-1350,623,1400,623,551,623,1076,623,-1149,622,226,622,1601,622,751,622,-1474,622,1276,621,-949,621,427,621,952,621,-1273,620,102,620,1477,620,-748,620,627,620,-1598,620,1152,619,-1073,619,303,619,1678,619,828,619,-1397,618,1353,618,503,618,1028,618,-1197,617,1554,617,704,617,-1521,617,1229,616,-996,616,379,616,-471,616,904,616,-1321,616,55,616,1430,615,580,615,-1645,615,1105,615,-1120,615,255,614,780,614,-1445,614,1306,613,456,613,981,613,-1244,613,131,613,1506,612,-719,612,656,612,-1569,612,1182,612,-1043,612,332,611,1707,611,857,611,-1368,611,1382,610,532,610,1058,610,-1167,609,733,609,-1492,609,1258,609,-967,609,408,608,-441,608,934,608,-1291,608,84,608,1459,608,-766,608,609,607,-1616,607,1134,607,-1091,607,284,607,1660,606,810,606,-1415,606,1335,606,485,605,1010,605,-1215,605,160,605,1536,605,686,605,-1539,604,1211,604,-1014,604,361,604,886,603,-1339,603,1412,603,562,603,-1663,602,1087,602,-1138,602,237,602,762,601,1288,601,438,601,963,601,-1262,600,113,600,1488,600,-737,600,638,600,-1587,600,1164,599,-1061,599,314,599,839,599,-1386,599,1364,598,514,598,1040,598,-1185,597,715,597,-1510,597,1240,597,-985,597,390,596,916,596,-1309,596,66,596,1441,595,591,595,1116,595,-1109,595,266,594,792,594,1317,594,467,593,992,593,-1233,593,142,593,1517,593,-708,593,668,593,-1557,592,1193,592,-1032,592,343,592,868,592,-1357,591,1393,591,544,591,1069,590,-1156,590,744,590,1269,589,-955,589,420,589,945,589,-1280,588,-755,588,620,588,1145,588,-1079,588,296,587,821,587,1346,587,496,586,1021,586,-1203,586,697,585,1222,585,-1003,585,372,584,897,584,-1327,584,573,583,1098,583,-1127,583,248,583,773,582,1299,582,449,582,974,582,-1251,582,124,581,-726,581,649,581,-1575,581,1175,581,-1050,581,325,580,850,580,1375,580,525,579,1051,579,-1174,579,1576,579,-649,578,726,578,1251,578,-974,578,402,577,927,577,-1298,577,602,576,1127,576,-1098,576,278,576,803,576,-47,575,1328,575,478,575,1003,575,-1222,575,154,574,-696,574,679,574,-1546,574,1204,574,-1021,574,354,573,879,573,555,572,1080,572,-1145,572,230,572,1605,572,-620,572,755,571,1281,571,-944,571,431,571,956,570,-1269,570,-744,570,631,570,1157,569,-1068,569,307,569,832,569,1357,568,507,568,1033,568,-1192,568,-667,567,708,567,1233,567,-992,567,383,566,909,566,-1316,566,584,565,1109,565,-1116,565,259,565,785,564,1310,564,-915,564,460,564,985,564,-1240,564,135,563,-714,563,661,563,1186,563,-1039,563,336,562,861,562,537,561,1062,561,-1163,561,212,561,1587,561,-638,561,737,560,1263,560,-962,560,413,560,938,560,-1287,559,88,559,-762,559,613,559,-1612,559,1139,559,-1086,559,289,558,814,558,-36,558,1339,558,-886,558,489,557,1015,557,-1210,557,-685,557,690,556,1215,556,-1010,556,365,556,891,555,566,555,1091,555,-1134,554,241,554,1616,554,-609,554,767,554,1292,554,-933,554,442,553,967,553,-1258,553,117,553,-733,553,643,552,1168,552,-1057,552,318,552,843,551,-857,551,519,551,1044,551,-1181,550,1569,550,-656,550,719,550,1244,550,-980,549,395,549,920,549,-1305,549,-780,549,595,548,-1630,548,1120,548,-1104,548,271,548,-579,548,796,547,1321,547,-904,547,471,547,996,547,-1228,546,-703,546,672,546,1197,546,-1028,546,347,545,872,545,-827,545,548,544,1073,544,-1152,544,223,544,1598,544,-627,544,748,543,1274,543,-951,543,424,543,949,543,-1276,543,99,542,-751,542,624,542,1150,542,-1075,542,300,541,825,541,-25,541,1350,541,-875,541,500,540,1026,540,-1199,540,176,540,-674,540,701,539,1226,539,-999,539,376,539,902,539,-1323,538,1427,538,577,538,1102,538,-1123,538,252,537,-597,537,778,537,-72,537,1303,537,-922,537,453,536,978,536,-1247,536,129,536,-721,536,654,536,1179,535,-1046,535,329,535,854,535,1380,535,-845,534,530,534,1055,534,-1170,534,205,534,1580,534,-645,533,730,533,1256,533,-969,533,406,533,931,532,81,532,-769,532,606,532,1132,532,-1093,531,282,531,-568,531,807,531,-43,531,1332,531,-893,531,482,530,1008,530,-1217,530,158,530,-692,530,683,529,1208,529,-1017,529,358,529,884,528,1409,528,559,528,1084,528,-1141,528,234,527,-615,527,760,527,-90,527,1285,527,-940,527,435,526,960,526,-1265,526,110,526,-739,526,636,526,1161,525,-1064,525,311,525,836,525,-14,525,1361,525,-863,524,512,524,1037,524,-1188,524,187,524,-663,524,712,523,1238,523,-987,523,388,523,913,522,63,522,-787,522,588,522,1114,522,-1111,522,264,521,-586,521,789,521,1314,521,-911,521,464,520,990,520,-1235,520,140,520,-710,520,665,519,1190,519,-1035,519,340,519,866,519,1391,519,-834,518,541,518,1066,518,-1159,518,216,518,-634,518,742,517,1267,517,-958,517,417,517,942,516,92,516,-758,516,618,516,1143,516,-1082,516,293,515,-557,515,818,515,-32,515,1343,515,-882,515,494,514,1019,514,-1206,514,169,514,-681,514,694,514,1219,513,-1006,513,370,513,895,513,45,513,1420,513,-805,512,570,512,1095,512,-1130,512,246,512,-604,512,771,511,1296,511,-929,511,446,511,971,511,-1253,511,122,510,-728,510,647,510,1172,510,-1053,510,322,509,847,509,-2,509,1373,509,-852,509,523,508,1048,508,-1177,508,198,508,-652,508,723,508,1249,508,-976,507,399,507,924,507,74,507,-776,507,599,506,1125,506,-1100,506,275,506,800,505,-50,505,1325,505,-900,505,475,505,1001,505,-1224,505,151,504,-699,504,676,504,1201,504,-1024,504,351,503,877,503,27,503,1402,503,-823,503,552,503,1077,503,-1148,502,227,502,-622,502,753,502,1278,502,-947,502,428,501,953,501,-1272,501,103,501,-746,501,629,500,1154,500,-1071,500,304,500,829,500,1355,499,-870,499,505,499,1030,499,-1195,499,180,499,-670,499,705,498,1231,498,-994,498,381,498,906,498,56,497,1431,497,-794,497,581,497,1107,497,-1118,497,257,496,782,496,1307,496,-918,496,457,496,983,495,133,495,-717,495,658,495,1183,495,-1042,494,333,494,859,494,9,494,1384,494,-841,494,534,493,1059,493,-1166,493,209,493,735,493,1260,492,-965,492,410,492,935,492,85,492,-764,491,611,491,1136,491,-1089,491,286,491,-564,491,811,490,1336,490,-888,490,487,490,1012,490,-1213,490,162,489,-688,489,687,489,1212,489,-1012,489,363,489,888,488,38,488,-812,488,563,488,1089,488,-1136,487,239,487,764,487,1289,487,-936,487,439,486,965,486,115,486,-735,486,640,486,1165,485,-1060,485,315,485,-535,485,841,485,-9,485,1366,485,-859,485,516,484,1041,484,-1184,484,191,484,-659,484,717,483,1242,483,-983,483,392,483,917,483,67,483,-783,482,593,482,1118,482,-1107,482,268,482,-582,482,793,481,1318,481,-907,481,469,481,994,481,144,480,-706,480,669,480,1194,480,-1031,480,345,479,870,479,20,479,-830,479,545,479,1070,479,-1155,478,221,478,746,478,1271,478,-954,478,421,477,946,477,97,477,-753,477,622,477,1147,476,-1078,476,297,476,-553,476,822,476,-27,476,1348,476,-877,476,498,475,1023,475,-1202,475,173,475,-677,475,698,474,1224,474,-1001,474,374,474,899,474,49,474,1424,474,-801,473,574,473,1100,473,-1125,473,250,473,775,472,1300,472,-925,472,450,472,976,472,126,471,-724,471,651,471,1176,471,-1049,471,326,471,852,470,2,470,1377,470,-848,470,527,470,1052,470,-1173,470,202,469,728,469,1253,469,-972,469,403,469,928,468,78,468,-771,468,604,468,1129,468,-1096,468,279,467,804,467,1330,467,-895,467,480,466,1005,466,-1220,466,155,466,-695,466,680,466,1206,466,-1019,465,356,465,881,465,31,465,-819,465,556,464,1082,464,-1143,464,232,464,757,464,1282,464,-943,463,432,463,958,463,108,463,-742,463,633,462,1158,462,-1067,462,834,462,1359,461,-866,461,1034,461,-1191,461,184,461,-665,461,710,460,1235,460,-990,460,385,460,910,460,60,459,-789,459,586,459,1111,459,-1114,459,261,459,786,458,1311,458,-913,458,462,458,987,458,-1238,458,137,457,-713,457,662,457,1187,457,-1037,457,338,457,863,456,13,456,-837,456,538,456,1063,456,-1161,456,214,455,-636,455,739,455,1264,455,-961,455,414,455,939,454,90,454,-760,454,615,454,1140,454,-1085,454,290,453,816,453,1341,453,-884,452,1016,452,-1209,452,166,452,-684,452,692,452,1217,452,-1008,451,892,451,42,451,-808,451,568,450,1093,450,-1132,450,243,450,768,450,1293,450,-932,450,444,449,969,449,119,449,-731,449,644,448,1169,448,-1056,448,845,448,-5,448,-855,448,520,447,1045,447,-1180,447,196,447,-654,447,721,446,1246,446,-979,446,396,446,921,446,72,446,-778,446,597,445,1122,445,-1103,445,272,445,797,445,1323,444,-902,444,998,444,-1227,444,-702,444,673,443,1199,443,-1026,443,874,443,24,442,-826,442,549,442,1075,442,-1150,442,225,442,750,441,1275,441,-950,441,425,441,951,441,101,440,-749,440,626,440,1151,440,-1074,440,827,439,1352,439,-873,439,1027,439,-1198,439,177,438,703,438,1228,438,-997,438,903,437,53,437,1429,437,-796,437,579,437,1104,437,-1121,437,254,436,779,436,1305,436,-920,436,455,436,980,436,130,435,-720,435,655,435,1181,435,-1044,434,856,434,6,434,-844,434,531,434,1057,434,-1168,434,207,433,732,433,1257,433,-968,433,407,433,933,432,-767,432,608,432,1133,432,-1092,431,809,431,-41,431,1334,431,-891,431,1009,431,-1216,430,685,430,1210,430,-1015,429,885,429,1410,429,-814,429,561,429,1086,429,-1139,428,236,428,761,428,-89,428,1286,428,-938,428,437,427,962,427,112,427,-738,427,637,427,1162,427,-1062,426,838,426,-12,426,-862,426,1038,425,-1186,425,189,425,714,425,1239,425,-986,424,914,424,-785,424,590,424,1115,424,-1110,423,265,423,790,423,-59,423,-909,423,466,422,991,422,-1234,422,141,422,-709,422,667,422,1192,422,-1033,421,867,421,17,421,-833,421,543,421,1068,420,-1157,420,218,420,743,420,1268,420,-957,420,419,419,944,419,94,419,-756,419,619,419,1144,419,-1081,418,820,418,-30,418,-880,417,1020,417,-1205,417,696,417,1221,417,-1004,416,896,416,-803,416,572,416,1097,415,-1128,415,247,415,772,415,-77,415,-927,415,448,414,973,414,-727,414,648,414,1174,414,-1051,413,324,413,849,413,-1,413,-851,413,1050,412,-1175,412,200,412,725,412,1250,412,-975,411,926,411,-774,411,601,411,1126,411,-1099,410,276,410,802,410,-48,410,-898,410,477,409,1002,409,-1223,409,152,409,678,409,1203,409,-1022,409,353,408,878,408,1404,408,-821,408,554,408,1079,408,-1146,407,229,407,754,407,1280,407,-945,407,430,406,955,406,-745,406,630,406,1156,406,-1069,406,306,405,831,405,-19,405,-869,405,1032,404,-1193,404,182,404,707,404,1232,404,-993,404,382,403,908,403,-792,403,583,403,1108,403,-1117,402,784,402,-66,402,-916,402,459,402,984,401,-1241,401,660,401,1185,401,-1040,401,335,400,860,400,-839,400,536,400,1061,400,-1164,400,211,399,736,399,1261,399,-963,399,412,399,937,398,87,398,-763,398,612,398,1137,398,-1087,398,288,397,813,397,-37,397,-887,397,488,397,1013,397,-1211,397,164,396,689,396,-1011,396,364,396,889,395,1415,395,-810,395,565,395,1090,395,-1135,394,765,394,-84,394,-934,394,441,394,966,393,641,393,1167,393,-1058,393,317,393,842,392,-8,392,-858,392,1043,392,-1182,392,718,391,-982,391,394,391,919,390,-781,390,594,390,1119,390,-1106,390,270,390,795,390,-55,389,-905,389,470,389,995,389,-1230,389,671,388,-1029,388,346,388,871,388,-828,387,547,387,1072,387,-1153,387,222,387,747,386,1273,386,-952,386,423,386,948,386,-752,386,623,385,1149,385,-1076,385,299,385,824,385,-26,385,-876,384,1025,384,-1200,384,700,383,-1e3,383,375,383,901,383,-799,383,576,382,1101,382,-1124,382,777,382,-73,382,-923,382,452,381,977,381,653,381,1178,381,-1047,380,328,380,853,380,-846,380,1054,379,-1171,379,729,379,1255,379,-970,379,405,378,930,378,-770,378,605,378,1131,378,-1094,378,281,377,806,377,-44,377,-894,377,481,377,1007,377,-1218,376,682,376,1207,376,-1018,376,357,376,883,375,1408,375,-817,375,558,375,1083,375,-1142,375,233,374,759,374,1284,374,-941,374,434,374,959,373,635,373,1160,373,-1065,373,310,373,835,372,-864,372,1036,372,-1189,372,711,371,-988,371,387,371,912,371,62,371,-788,370,587,370,1112,370,-1112,370,788,370,-62,369,-912,369,463,369,988,369,664,368,1189,368,-1036,368,339,368,864,368,1390,368,-835,368,540,367,1065,367,-1160,367,740,367,1266,367,-959,366,416,366,941,366,91,366,616,366,1142,365,-1083,365,292,365,817,365,-883,365,492,364,1018,364,-1207,364,693,364,-1007,364,368,363,894,363,44,363,-806,363,569,363,1094,363,-1131,362,770,362,-930,362,445,362,970,361,646,361,1171,361,-1054,361,846,360,1372,360,-853,360,522,360,1047,360,-1178,359,722,359,-977,359,398,359,923,359,73,358,-777,358,598,358,1124,358,-1101,358,799,357,-901,357,474,357,1e3,357,675,356,-1025,356,876,356,26,356,1401,356,-824,356,551,355,1076,355,-1149,355,752,355,1277,355,-948,354,427,354,952,354,102,354,628,354,1153,353,-1072,353,828,353,1354,353,-871,353,504,352,1029,352,-1196,352,704,352,-995,352,380,351,905,351,55,351,-795,351,580,351,1106,351,-1119,351,256,350,781,350,-919,350,456,350,982,349,657,349,1182,349,-1043,349,332,349,858,348,8,348,1383,348,-842,348,533,348,1058,348,-1167,348,734,347,-966,347,409,347,934,347,84,346,610,346,1135,346,-1090,346,810,346,-40,346,1335,345,-890,345,486,345,1011,345,686,344,-1014,344,362,344,887,344,37,344,-813,344,562,343,1087,343,-1137,343,763,343,-937,343,438,342,963,342,639,342,1164,342,-1061,341,839,341,-10,341,1365,341,-860,341,515,341,1040,341,-1185,340,715,340,-984,340,391,340,916,339,66,339,-784,339,591,339,1117,339,-1108,339,792,338,-58,338,-908,338,467,338,993,338,668,337,1193,337,-1032,337,869,337,19,337,-831,336,544,336,1069,336,-1156,336,745,335,-955,335,420,335,945,335,96,335,621,335,1146,334,-1079,334,821,334,-28,334,-878,334,497,333,1022,333,697,333,-1002,333,373,332,898,332,48,332,-802,332,573,332,1099,332,-1126,331,774,331,-76,331,1299,331,-926,331,449,331,975,330,650,330,1175,330,-1050,330,851,330,1,329,-849,329,526,329,1051,329,727,328,-973,328,402,328,927,328,77,328,603,327,1128,327,-1097,327,803,327,-47,327,-896,327,479,326,1004,326,679,326,1205,326,-1020,326,355,325,880,325,30,325,-820,325,555,325,1081,325,-1144,324,756,324,-944,324,431,324,957,323,107,323,632,323,1157,323,-1068,323,833,322,-17,322,-867,322,508,322,1033,322,709,321,-991,321,384,321,909,321,59,320,585,320,1110,320,-1115,320,785,320,-65,320,1310,320,-915,319,461,319,986,319,136,319,661,319,1186,319,-1039,318,862,318,12,318,-838,318,537,318,1062,317,-1163,317,213,317,738,317,-962,317,413,317,938,316,89,316,614,316,1139,316,-1086,315,814,315,-35,315,-885,315,490,315,1015,314,690,314,1216,314,-1009,314,366,314,891,314,41,313,566,313,1092,313,-1133,313,242,313,767,313,-83,312,-933,312,442,312,968,312,118,312,643,312,1168,311,-1057,311,318,311,844,311,-6,311,-856,311,519,311,1044,310,720,310,-980,310,395,310,920,309,70,309,596,309,1121,309,-1104,309,271,308,796,308,-54,308,-903,308,472,308,997,308,147,307,672,307,1198,307,-1027,307,348,307,873,307,23,307,-827,306,548,306,1074,306,-1151,306,224,306,749,306,-951,305,424,305,950,305,100,305,625,305,1150,304,-1075,304,300,304,826,304,-24,304,-874,304,501,304,1026,303,176,303,702,303,-998,303,377,303,902,302,52,302,578,302,1103,302,-1122,302,253,302,778,301,-72,301,-921,301,454,301,979,301,129,301,654,300,1179,300,-1045,300,330,300,855,300,5,300,-845,299,530,299,1055,299,206,299,731,299,-969,298,406,298,932,298,82,298,607,298,1132,298,-1093,297,282,297,808,297,-42,297,1008,296,158,296,684,296,1209,296,-1016,296,359,296,884,295,34,295,-816,295,560,295,1085,295,235,295,760,294,-90,294,436,294,961,294,111,294,636,293,1161,293,-1064,293,312,293,837,293,-13,293,512,292,1037,292,188,292,713,292,-987,292,388,291,913,291,64,291,589,291,1114,291,-1111,291,264,290,789,290,-60,290,465,290,990,290,140,289,665,289,1191,289,-1034,289,341,289,866,289,16,288,541,288,1067,288,217,288,742,288,-108,287,-958,287,417,287,943,287,93,287,618,287,1143,286,-1082,286,293,286,819,286,-31,286,1019,285,169,285,695,285,-1005,285,370,285,895,284,45,284,571,284,1096,284,246,284,771,283,-79,283,447,283,972,283,122,283,647,282,1173,282,-1052,282,323,282,848,282,-2,282,523,281,1049,281,199,281,724,281,-976,281,399,280,925,280,75,280,600,280,1125,280,-1100,280,275,279,801,279,-49,279,476,279,1001,279,151,278,677,278,1202,278,-1023,278,877,278,27,277,-822,277,553,277,1078,277,-1147,277,228,277,753,277,-97,276,429,276,954,276,104,276,629,276,1154,275,-1070,275,305,275,830,275,-20,275,1030,274,181,274,706,274,-994,274,381,274,906,273,57,273,582,273,1107,273,257,273,783,272,-67,272,458,272,983,272,133,272,659,271,1184,271,-1041,271,334,271,859,271,9,271,535,270,1060,270,210,270,735,270,-115,270,411,269,936,269,86,269,611,269,1136,269,-1089,269,287,268,812,268,-38,268,487,268,1012,268,163,267,688,267,-1012,267,363,267,888,267,39,266,-811,266,1089,266,239,266,764,266,-85,265,440,265,965,265,115,265,640,265,1166,265,-1059,264,316,264,841,264,-9,264,1042,263,192,263,717,263,-133,263,-983,263,392,263,918,263,68,262,593,262,1118,262,268,262,794,262,-56,261,469,261,994,261,144,261,670,260,1195,260,-1030,260,870,260,20,260,1071,259,221,259,746,259,-104,259,422,259,947,258,97,258,622,258,1148,258,-1077,258,298,258,823,257,-27,257,498,257,1024,257,174,257,699,256,-1001,256,374,256,900,256,50,255,1100,255,250,255,776,255,-74,255,451,254,976,254,126,254,652,254,1177,254,-1048,254,327,253,852,253,2,253,1053,253,203,252,728,252,-122,252,404,252,929,252,79,251,1129,251,280,251,805,251,-45,251,480,250,1005,250,156,250,681,250,-1019,249,881,249,32,249,557,249,1082,249,232,248,757,248,-92,248,433,248,958,248,108,247,1159,247,-1066,247,309,247,834,247,-16,246,510,246,1035,246,185,246,710,246,-140,246,-990,245,386,245,911,245,61,245,1111,245,-1114,245,262,244,787,244,-63,244,462,244,987,244,138,243,-1037,243,338,243,863,243,14,242,1064,242,214,242,739,242,-110,241,415,241,940,241,90,241,1141,240,291,240,816,240,-34,240,491,240,1017,240,167,239,692,239,-158,239,-1008,239,893,239,43,238,568,238,1093,238,243,238,769,238,-81,237,444,237,969,237,119,237,1170,236,-1055,236,320,236,845,236,-5,236,521,236,1046,235,196,235,721,235,-129,235,-978,235,397,235,922,234,72,234,1123,234,-1102,234,273,234,798,234,-52,233,473,233,999,233,149,232,-1026,232,349,232,875,232,25,232,550,232,1075,231,225,231,751,231,-99,231,426,231,951,230,101,230,1152,230,302,230,827,230,-23,229,503,229,1028,229,178,229,703,229,-147,228,-996,228,904,228,54,228,579,228,1104,227,255,227,780,227,-70,227,455,227,980,226,131,226,-1044,226,331,226,856,225,7,225,532,225,1057,225,207,225,732,225,-117,224,408,224,933,224,83,224,1134,223,284,223,809,223,-41,223,484,223,1010,222,160,222,-165,222,-1015,222,361,222,886,221,36,221,561,221,1086,221,237,221,762,221,-88,220,437,220,962,220,113,219,313,219,838,219,-11,219,514,219,1039,218,189,218,714,218,-135,218,-985,217,65,217,-785,217,590,217,1116,217,266,217,791,217,-59,216,466,216,992,216,142,215,-1033,215,342,215,868,215,18,215,543,215,1068,214,218,214,744,214,-106,214,419,214,944,213,94,213,295,213,820,213,-30,212,-879,212,496,212,1021,212,171,212,-154,211,-1003,211,47,211,572,211,1098,210,248,210,773,210,-77,210,448,210,974,210,124,209,-1051,209,324,209,850,209,0,208,525,208,1050,208,200,208,-124,208,-974,207,401,207,926,207,76,207,-774,206,277,206,802,206,-48,206,-898,206,478,206,1003,206,153,205,-1021,205,354,205,29,204,554,204,230,204,755,204,-95,203,430,203,955,203,106,203,-744,203,306,202,831,202,-18,202,507,202,1032,202,182,201,-142,201,-992,201,58,200,259,200,784,200,-66,200,459,199,985,199,135,199,-1040,199,335,198,11,198,536,198,211,197,737,197,-113,197,412,197,937,197,88,196,288,196,813,196,-36,196,-886,196,489,195,1014,195,164,195,-160,195,-1010,195,365,194,40,194,565,194,1091,194,241,194,766,193,-84,193,441,193,967,193,117,192,317,192,843,192,-7,192,518,191,1043,191,193,191,-131,191,-981,190,69,190,270,190,795,189,-55,189,-904,189,471,189,996,189,146,189,-704,188,-1028,188,347,188,22,188,547,187,223,187,748,187,-102,187,423,187,949,186,99,186,299,186,825,186,-25,185,500,185,1025,185,175,185,-149,184,-999,184,376,184,51,183,252,183,777,183,-73,183,-923,183,453,183,978,183,128,182,-722,182,329,182,4,181,529,181,1054,181,205,181,-120,181,-970,180,81,180,-769,180,281,179,806,179,-43,179,-893,179,482,179,1007,179,157,178,1208,178,-1017,178,358,178,33,177,234,177,759,177,-91,177,-941,177,434,176,960,176,110,176,310,175,-14,175,511,175,1036,175,186,174,-138,174,-988,174,62,173,263,173,788,173,-61,173,-911,173,464,172,989,172,139,172,340,171,15,171,540,171,1066,171,216,171,741,171,-109,170,-959,170,92,169,292,169,818,169,-32,169,493,169,1018,168,168,168,-156,168,1219,168,369,168,44,167,245,167,770,167,-80,167,-929,166,446,166,121,166,322,165,-3,165,522,165,1048,165,198,164,-127,164,-977,164,74,163,274,163,800,163,-50,163,-900,163,475,162,1e3,162,150,162,1201,162,351,161,26,161,1077,161,227,161,752,160,-98,160,953,160,103,159,304,159,-21,159,504,158,1029,158,180,158,-145,158,380,157,56,157,256,157,781,157,-68,156,-918,156,457,156,982,156,132,155,333,155,8,155,-842,155,1059,155,209,154,-116,154,85,153,285,153,-39,153,-889,152,486,152,1011,152,161,152,-163,152,1212,152,362,151,37,151,1088,151,238,150,763,150,-87,150,439,150,114,149,315,149,-10,149,-860,148,1041,148,191,148,-134,148,391,147,67,147,267,147,793,146,-57,146,-907,146,468,146,993,146,143,145,344,145,19,145,1070,144,220,144,745,144,-105,144,96,143,297,143,-28,143,-878,142,1022,142,173,142,-152,142,1223,142,373,141,49,141,249,140,775,140,-75,140,450,140,125,139,326,139,1,139,-849,138,1052,138,202,138,-123,138,403,137,78,137,279,136,-46,136,-896,136,1004,136,155,135,355,135,31,135,1081,134,231,134,756,134,-93,134,107,133,308,133,-17,133,-867,132,1034,132,184,132,-141,132,1234,132,384,131,60,131,260,130,786,130,-64,130,986,130,136,129,337,129,12,129,-837,128,1063,128,213,128,-112,128,414,127,89,127,290,127,-35,126,166,126,-159,125,366,125,42,125,1092,125,242,124,768,124,-82,124,118,123,319,123,-6,123,-855,122,1045,122,195,122,-130,122,396,121,71,121,272,120,797,120,-53,120,997,120,148,119,348,119,24,119,1074,118,224,118,-100,118,425,117,100,117,301,117,-24,116,502,116,177,116,-148,116,1227,115,378,115,53,115,254,114,779,114,-71,114,130,114,-720,113,330,113,6,113,-844,112,1056,112,206,112,-118,112,1257,112,407,111,82,111,283,110,-42,110,483,110,159,110,-691,109,359,109,35,108,235,108,761,108,-89,108,436,108,111,107,-738,107,312,107,-13,106,1038,106,188,106,-662,106,-137,106,1239,106,389,105,64,105,265,104,790,104,-60,104,465,104,991,104,141,104,-709,103,1191,103,341,103,17,103,-833,102,1067,102,217,102,-632,102,-107,102,418,101,93,101,294,101,-31,100,495,100,170,100,-680,99,371,99,46,99,247,98,772,98,-78,98,447,98,123,98,-727,97,323,97,-1,97,-851,96,199,96,-651,96,-125,96,400,95,75,95,276,95,801,94,-49,94,477,94,152,94,-698,93,353,93,28,93,229,92,-621,92,-96,92,429,92,105,91,-745,91,305,91,-19,90,181,90,-669,90,382,89,57,89,258,88,-67,88,458,88,984,88,134,88,-716,87,334,87,10,86,210,86,-639,86,-114,86,1261,86,411,86,86,85,-763,85,287,85,812,85,-38,84,488,84,163,84,-687,84,364,83,39,83,-811,83,240,83,-610,82,-85,82,440,82,116,82,-734,81,316,81,-8,80,192,80,-658,80,1243,80,393,79,68,79,-782,79,269,79,-56,78,470,78,995,78,145,78,-705,78,346,77,21,77,222,76,-628,76,-103,76,422,76,98,76,-752,75,298,75,-26,74,174,74,-676,74,1225,74,375,73,50,73,251,73,-599,73,-74,72,451,72,127,72,-723,71,327,71,3,71,204,70,-646,70,1254,70,404,70,80,70,-770,69,280,69,805,69,-44,69,481,68,1006,68,156,68,-694,68,357,67,32,67,233,67,-617,67,-92,66,433,66,109,66,-741,65,309,65,-15,65,185,64,-664,64,386,64,61,63,262,63,-588,63,-63,63,463,62,138,62,-712,62,339,61,14,61,215,61,-635,60,415,60,91,60,-759,59,291,59,-559,59,-33,59,1017,59,167,58,-683,58,368,57,244,57,-606,57,-81,57,445,56,120,56,-730,56,1170,56,321,55,-4,55,197,55,-653,54,397,54,73,53,273,53,-577,53,-51,53,474,52,149,52,-701,52,350,51,226,51,-624,51,426,50,102,50,-748,50,1152,50,302,50,-547,49,-22,49,1028,49,178,49,-671,48,379,48,55,47,255,47,-595,47,-69,47,456,46,131,46,-719,46,1182,46,332,45,208,45,-642,44,408,44,-766,44,284,43,-565,43,1010,43,160,43,-689,42,361,41,237,41,-613,41,438,41,963,40,113,40,-737,40,1164,40,314,40,-536,39,190,39,-660,38,390,38,266,37,-584,37,467,37,142,37,-708,36,343,35,219,35,-631,35,420,34,-755,34,1145,34,296,34,-554,33,1021,33,172,33,-678,32,372,32,248,31,-602,31,449,31,974,31,124,31,-726,30,1175,30,325,30,-525,29,201,29,-649,29,401,28,-773,28,1127,28,277,28,-572,27,153,27,-696,26,354,26,230,25,-620,25,431,25,106,25,-744,24,1157,24,307,24,-543,23,1033,23,183,23,-667,23,383,22,259,22,-590,21,985,21,135,21,-714,20,336,20,-514,20,212,19,-638,19,413,19,-762,18,1138,18,289,18,-561,17,1015,17,165,17,-685,17,365,16,241,16,-609,15,442,15,117,15,-733,15,1168,14,318,14,-532,14,194,13,-656,13,395,13,-780,12,1120,12,271,12,-579,11,996,11,147,11,-703,11,347,11,-503,10,223,10,-627,9,424,9,99,9,-751,9,1150,8,300,8,-550,8,1026,8,176,7,-674,7,1226,7,376,7,-798,6,1102,6,252,6,-597,5,128,5,-721,5,329,5,-521,4,205,4,-645,3,406,3,-769,3,1132,2,282,2,-568,2,1008,2,158,1,-692,1,358,0,234,0,-615,-1,110,-1,-739,-1,1161,-1,311,-1,-539,-2,1037,-2,187,-2,-663,-3,388,-3,-787,-3,1113,-4,264,-4,-586,-4,140,-5,-710,-5,340,-5,-510,-6,216,-6,-634,-6,417,-7,92,-7,-758,-7,1143,-7,293,-7,-557,-8,1019,-8,169,-8,-681,-9,370,-9,-480,-9,-805,-9,1095,-10,246,-10,-604,-10,122,-11,-728,-11,322,-11,-528,-12,198,-12,-652,-12,399,-13,-776,-13,1125,-13,275,-13,-575,-14,1325,-14,151,-14,-699,-15,1201,-15,351,-15,-498,-16,227,-16,-622,-16,103,-17,-746,-17,1154,-17,304,-17,-546,-18,1030,-18,180,-18,-670,-18,381,-19,-469,-19,-794,-19,1107,-19,257,-19,-593,-20,133,-20,-717,-21,333,-21,-516,-21,1384,-22,209,-22,-640,-23,-764,-23,1136,-23,286,-23,-564,-24,1012,-24,162,-24,-688,-24,1212,-24,363,-25,-487,-25,239,-25,-611,-26,115,-26,-735,-27,315,-27,-535,-27,1366,-27,1041,-28,191,-28,-659,-28,392,-28,-458,-29,-783,-29,1118,-29,268,-29,-582,-30,144,-30,-706,-30,1194,-30,345,-31,-505,-31,1395,-31,221,-31,-629,-32,-429,-32,-753,-33,1147,-33,297,-33,-553,-33,1348,-33,1023,-34,173,-34,-677,-34,374,-34,-476,-34,1424,-35,-801,-35,250,-35,-600,-36,-399,-36,126,-36,-724,-36,326,-37,-523,-37,1377,-37,1052,-37,202,-37,-647,-38,-447,-38,-771,-39,279,-39,-571,-39,1330,-40,155,-40,-695,-40,356,-40,-494,-41,1406,-41,232,-41,-618,-42,-418,-42,-742,-42,308,-43,-542,-43,1359,-43,1034,-43,184,-43,-666,-44,385,-44,-465,-44,1435,-44,-789,-45,261,-45,-589,-45,-388,-46,137,-46,-713,-46,338,-46,-512,-47,1388,-47,214,-47,-636,-48,-436,-48,-760,-48,290,-49,-560,-49,166,-49,-684,-50,367,-50,-483,-50,1417,-50,-808,-51,243,-51,-607,-51,-406,-52,-731,-52,320,-52,-530,-53,1045,-53,196,-53,-654,-54,-454,-54,1447,-54,-778,-54,272,-55,-578,-55,-377,-55,148,-55,-702,-56,1199,-56,349,-56,-501,-56,1399,-57,225,-57,-625,-57,-424,-58,-749,-58,301,-58,-548,-59,177,-59,1553,-59,-672,-60,378,-60,-472,-60,1429,-60,-796,-60,254,-61,-596,-61,-395,-61,130,-61,1505,-61,-720,-62,331,-62,-519,-63,207,-63,-643,-63,-443,-64,1458,-64,-767,-64,283,-64,-567,-65,-366,-65,159,-65,-691,-66,360,-66,-490,-66,1410,-67,236,-67,-614,-67,-413,-68,-738,-68,313,-68,-537,-69,189,-69,-661,-69,389,-69,-461,-70,1440,-70,-785,-70,1115,-70,265,-70,-585,-71,-384,-71,141,-71,-709,-72,342,-72,-508,-72,1392,-72,1068,-73,218,-73,-632,-73,-431,-74,1469,-74,-756,-74,294,-74,-555,-75,-355,-75,171,-75,-679,-75,371,-76,-479,-76,1422,-76,1097,-76,247,-76,-603,-77,-402,-77,-727,-78,324,-78,-526,-79,200,-79,-650,-79,-449,-80,-774,-80,1126,-80,276,-80,-573,-81,-373,-81,152,-81,-697,-81,353,-82,-497,-82,1403,-82,229,-82,-621,-83,-420,-83,1480,-83,-745,-84,1156,-84,306,-84,-544,-85,182,-85,-668,-85,382,-85,-468,-86,1433,-86,258,-86,-592,-87,-391,-87,134,-87,-716,-87,1185,-88,335,-88,-515,-88,211,-89,-639,-89,1261,-89,-438,-89,-763,-90,288,-90,-562,-91,-362,-91,164,-91,-686,-91,364,-91,-486,-92,240,-92,-610,-93,-409,-93,1491,-93,-734,-94,317,-94,-533,-94,193,-95,-657,-95,1243,-95,393,-95,-456,-96,-781,-96,269,-96,-580,-97,-380,-97,145,-97,-704,-97,1196,-97,346,-98,-504,-98,222,-98,-628,-99,-427,-99,-752,-100,299,-100,-551,-101,175,-101,-675,-101,375,-101,-474,-102,251,-102,-598,-103,-398,-103,1502,-103,-722,-103,328,-104,-522,-104,204,-104,-646,-105,-445,-105,-770,-106,281,-106,-569,-106,-369,-107,157,-107,-693,-107,357,-107,-493,-108,233,-108,-617,-109,-416,-109,-741,-110,310,-110,-540,-110,186,-111,-664,-111,387,-111,-463,-112,263,-112,-587,-113,-387,-113,139,-113,-711,-113,339,-113,-511,-114,215,-114,-635,-115,-434,-115,-759,-116,292,-116,-558,-117,168,-117,-682,-117,368,-117,-481,-118,244,-118,-605,-119,-405,-119,-729,-119,321,-120,-529,-120,197,-120,-653,-121,398,-121,-452,-122,274,-122,-576,-122,1324,-123,150,-123,-700,-123,350,-123,-499,-124,226,-124,-623,-125,-423,-125,-747,-126,303,-126,-547,-126,1353,-127,179,-127,-671,-127,380,-127,-470,-127,1430,-128,256,-128,-594,-128,1306,-129,-394,-129,132,-129,-718,-129,332,-130,-518,-130,208,-130,-642,-131,-441,-132,285,-132,-565,-132,1335,-133,161,-133,-689,-133,362,-133,-488,-134,238,-134,-612,-135,-412,-135,-736,-136,314,-136,-536,-136,190,-137,-660,-137,391,-137,-459,-138,267,-138,-583,-138,1317,-139,143,-139,-707,-139,343,-140,-506,-140,219,-140,-630,-141,1270,-141,-430,-141,-754,-142,296,-142,-554,-142,1347,-142,497,-143,172,-143,-678,-143,373,-143,-477,-144,1423,-144,249,-144,-601,-145,1299,-145,-401,-145,125,-145,-725,-146,325,-146,-524,-146,201,-147,-648,-147,1252,-147,402,-147,-448,-148,278,-148,-572,-148,1328,-149,479,-149,154,-149,-696,-149,355,-150,-495,-150,231,-150,-619,-151,1281,-151,-419,-151,-743,-152,307,-152,-543,-152,1358,-153,183,-153,-667,-153,384,-153,-466,-154,1434,-154,260,-154,-590,-155,1310,-155,-389,-155,136,-155,-714,-156,337,-156,-513,-157,213,-157,-637,-157,1263,-157,-437,-158,289,-158,-561,-158,1340,-159,490,-159,165,-159,-685,-159,366,-160,-484,-160,1416,-160,242,-161,-608,-161,1292,-161,-407,-161,118,-161,-732,-162,318,-162,-531,-162,1369,-163,194,-163,-655,-163,1245,-163,395,-163,-455,-164,1446,-164,271,-164,-579,-165,1322,-165,472,-165,147,-165,-703,-166,348,-166,-502,-167,224,-167,-626,-167,1274,-167,-426,-168,300,-168,-550,-169,1351,-169,176,-169,-673,-169,1227,-170,377,-170,-473,-170,1427,-171,253,-171,-597,-171,1303,-171,454,-171,-396,-171,129,-172,330,-172,-520,-172,1380,-173,206,-173,-644,-173,1256,-174,-444,-174,1457,-174,282,-175,-568,-175,1333,-175,483,-175,158,-175,-692,-176,359,-176,-491,-176,1409,-177,235,-177,-615,-177,1285,-178,-414,-178,312,-178,-538,-179,1362,-179,188,-179,-662,-180,1238,-180,-462,-180,1439,-181,264,-181,-586,-181,1315,-181,465,-182,140,-182,341,-182,-509,-183,1391,-183,217,-183,-633,-184,1267,-184,-432,-185,293,-185,-556,-185,1344,-186,169,-186,-680,-186,1220,-186,-480,-187,1421,-187,246,-187,-604,-187,1297,-188,447,-188,-403,-189,323,-189,-527,-189,1373,-189,199,-190,-651,-190,1249,-190,-451,-190,1450,-191,275,-191,-575,-191,1326,-192,476,-192,151,-192,-699,-192,352,-193,-498,-193,1402,-193,228,-194,-622,-194,1278,-194,-421,-195,305,-195,-545,-195,1355,-196,181,-196,-669,-196,1231,-197,-469,-197,1432,-197,257,-197,-593,-198,1308,-198,458,-198,133,-199,334,-199,-516,-199,1384,-200,210,-200,-640,-200,1260,-200,-439,-201,1461,-201,287,-201,-563,-202,1337,-202,163,-202,-687,-203,1213,-203,-487,-203,1414,-204,239,-204,-611,-204,1290,-204,-410,-205,316,-205,-534,-206,1366,-206,192,-206,-658,-207,1242,-207,-457,-207,1443,-208,268,-208,-581,-208,1319,-208,469,-209,144,-209,1195,-209,345,-209,-505,-210,1396,-210,221,-210,-629,-211,1272,-211,-428,-211,1472,-212,298,-212,-552,-212,1348,-213,174,-213,-676,-213,1224,-213,-476,-214,1425,-214,250,-214,-600,-215,1301,-215,451,-215,1177,-216,327,-216,-523,-216,1377,-217,203,-217,-647,-217,1253,-217,-446,-218,1454,-218,280,-218,-570,-218,1330,-219,480,-219,156,-219,-694,-219,1206,-220,-494,-220,1407,-221,232,-221,-618,-221,1283,-221,433,-221,-417,-222,1483,-222,1159,-222,309,-222,-541,-222,1359,-223,185,-223,-665,-223,1235,-224,-464,-224,1436,-225,261,-225,-588,-225,1312,-225,462,-226,1188,-226,338,-226,-512,-227,1389,-227,214,-227,-636,-227,1265,-228,-435,-228,1465,-228,1141,-229,291,-229,-559,-229,1341,-230,167,-230,-683,-230,1217,-230,-482,-231,1418,-231,243,-231,-606,-231,1294,-232,444,-232,1494,-232,1170,-233,320,-233,-530,-233,1370,-234,196,-234,-654,-234,1246,-234,-453,-235,1447,-235,273,-235,-577,-236,1323,-236,473,-236,149,-236,-701,-236,1199,-237,349,-237,-501,-237,1400,-238,225,-238,-625,-238,1276,-239,1476,-239,1152,-239,302,-239,-548,-240,1352,-240,178,-240,-672,-241,1228,-241,-471,-241,1429,-242,255,-242,-595,-242,1305,-242,455,-243,1506,-243,1181,-243,331,-243,-519,-244,1382,-244,207,-244,-643,-245,1258,-245,1458,-246,284,-246,-566,-246,1334,-247,160,-247,-690,-247,1210,-247,-489,-248,1411,-248,236,-248,-613,-249,1287,-249,1488,-250,1163,-250,313,-250,-537,-250,1364,-251,189,-251,-661,-251,1240,-252,1440,-252,266,-252,-584,-253,1316,-253,1517,-254,1192,-254,-507,-254,1393,-255,218,-255,-631,-255,1269,-256,1469,-256,1145,-256,295,-257,-555,-257,1345,-257,171,-258,-679,-258,1221,-258,1422,-259,248,-259,-602,-259,1298,-260,1499,-260,1174,-261,324,-261,-526,-261,1375,-262,200,-262,-650,-262,1251,-263,1451,-263,277,-263,-573,-264,1327,-264,153,-264,1528,-264,-697,-265,1203,-265,-496,-265,1404,-266,230,-266,-620,-266,1280,-267,1481,-267,1156,-267,306,-267,-544,-268,1357,-268,182,-268,-668,-269,1233,-269,1433,-270,259,-270,-591,-270,1309,-271,1510,-271,1185,-272,-514,-272,1386,-272,211,-273,-638,-273,1262,-273,1463,-274,288,-274,-562,-274,1339,-275,164,-275,-686,-275,1215,-276,1415,-277,241,-277,-609,-277,1291,-278,1492,-278,1167,-278,317,-278,-532,-279,1368,-279,193,-279,-656,-280,1244,-280,1444,-281,270,-281,-580,-281,1320,-282,1521,-282,-704,-282,1196,-283,-503,-283,1397,-283,223,-284,-627,-284,1273,-284,1474,-285,1149,-285,299,-285,-551,-285,1350,-286,175,-286,-675,-286,1226,-287,1426,-288,252,-288,-598,-288,1302,-289,1503,-289,1178,-289,-521,-290,1379,-290,205,-290,-645,-291,1255,-291,1456,-292,281,-292,-569,-292,1332,-293,1532,-293,-693,-293,1208,-294,1408,-294,234,-295,-616,-295,1284,-296,1485,-296,1160,-296,310,-296,-539,-297,1361,-297,186,-297,-663,-298,1237,-298,1438,-299,263,-299,-587,-299,1314,-300,1514,-300,-711,-300,1190,-301,-510,-301,1390,-301,216,-302,-634,-302,1266,-302,1467,-303,292,-303,-557,-303,1343,-304,-681,-304,1219,-305,1419,-306,245,-306,-605,-306,1295,-307,1496,-307,1171,-307,-528,-308,1372,-308,198,-308,-652,-309,1248,-309,1449,-310,274,-310,-576,-310,1325,-311,1525,-311,-700,-311,1201,-312,1401,-313,227,-313,-623,-313,1277,-314,1478,-314,-546,-315,1354,-315,-670,-316,1230,-316,1431,-317,256,-317,-594,-318,1507,-319,1183,-319,1383,-320,209,-320,-641,-320,1259,-321,1460,-321,285,-322,-564,-322,1336,-323,-688,-323,1212,-324,1413,-324,238,-324,-612,-325,1489,-326,1165,-326,-535,-326,1365,-327,191,-327,-659,-327,1241,-328,1442,-328,267,-329,-583,-330,-707,-330,1194,-331,1394,-331,220,-331,-630,-332,1471,-333,-553,-334,-677,-334,1223,-335,1424,-336,249,-336,-601,-337,1500,-337,1176,-338,202,-339,-648,-340,1453,-340,-571,-341,-695,-342,1406,-343,-619,-344,1482,-344,1158,-345,-542,-345,1358,-346,-666,-347,1435,-348,-589,-349,-713,-350,1388,-350,-637,-351,1464,-353,-684,-354,1741,-354,1417,-355,-608,-356,1493,-358,-655,-359,1446,-359,-578,-361,-702,-362,1399,-362,-626,-363,1475,-365,-673,-366,1428,-367,-596,-368,-720,-370,-644,-371,1457,-373,-691,-374,1410,-374,-614,-375,1486,-377,-662,-378,1764,-378,1439,-379,-585,-380,-709,-382,-633,-383,1468,-385,-680,-387,-603,-388,-727,-390,-651,-390,1775,-393,-698,-394,-621,-397,-669,-398,1757,-400,-716,-402,-639,-405,-687,-408,-734,-410,-658,-413,-705,-414,1721,-416,1473,-418,-676,-421,-723,-423,-646,-424,1455,-426,-694,-427,1732,-429,-741,-431,-664,-434,-712,-435,1714,-440,-683,-443,-730,-443,1696,-445,-653,-448,-701,-452,1678,-453,-671,-457,-719,-457,1707,-462,-689,-465,-737,-466,1689,-471,-708,-476,-678,-479,-726,-485,-696,-489,-744,-494,-714,-500,-685,-503,-733,-509,-703,-513,-751,-518,-597,-519,-721,-535,-710,-541,-681,-548,-652,-552,-699];var xl=(r,e,t=1)=>(r*=Math.PI/180,e*=Math.PI/180,new z(t*Math.cos(r)*Math.sin(e),t*Math.sin(r),t*Math.cos(r)*Math.cos(e)));function y1(r,e){let t=Ka(r,30,g,m);if(!t)return null;let n=new fn;t.scene.add(n);let i=(v,T,y,S)=>{let M=new Et;M.setAttribute("position",new ft(v,3));let _=new zi(M,new sn({uniforms:{px:t.px,c:{value:new Ke(y)}},transparent:!0,depthWrite:!1,vertexShader:`uniform float px;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*position);float f=dot(n,normalize(-m.xyz));float l=max(dot(n,normalize(vec3(-.5,.7,.6))),0.);a=(f>0.?${S.toFixed(2)}*(.3+.7*l):.07);gl_Position=projectionMatrix*m;gl_PointSize=max(1.,px*${T.toFixed(4)}*(.6+.5*l)/-m.z);}`,fragmentShader:"uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*smoothstep(.5,.34,length(gl_PointCoord-.5)));}"}));n.add(_)},s=[];for(let v=0;v<wh.length;v+=2)s.push(...xl(wh[v]/10,wh[v+1]/10));i(s,.0165,"#a9c3ff",1);let a=[];for(let v=-75;v<=75;v+=15)for(let T=0;T<360;T+=2/Math.cos(v*Math.PI/180))a.push(...xl(v,T));for(let v=0;v<360;v+=15)for(let T=-80;T<=80;T+=2)a.push(...xl(T,v));i(a,.005,"#4b78ff",.8);let o=xl(28.46,76.9),l="#ff6a2b",c=e.map(v=>{let T=xl(v[2],v[3]),y=[],S=o.angleTo(T);for(let A=0;A<=80;A++){let L=A/80;y.push(o.clone().multiplyScalar(Math.sin((1-L)*S)/Math.sin(S)).addScaledVector(T,Math.sin(L*S)/Math.sin(S)).normalize().multiplyScalar(1.004+Math.sin(L*Math.PI)*S*.28))}let M=new Hs(new is(y),80,.0045,6),_=new dn(M,new rr({color:l,transparent:!0}));n.add(_);let b=new dn(new Vs(.02,16,16),new rr({color:"#fff"}));b.position.copy(T),n.add(b);let C=new dn(new Vs(.013,12,12),new rr({color:"#fff"}));return n.add(C),{m:_,pts:y,mv:C,s:b,len:M.index.count}}),u=new dn(new Vs(.028,16,16),new rr({color:l}));u.position.copy(o),n.add(u);let d=new dn(new nl(.9,1,48),new rr({color:l,transparent:!0,side:2,depthWrite:!1}));d.position.copy(o.clone().multiplyScalar(1.006)),d.lookAt(o.clone().multiplyScalar(2)),n.add(d);let f=0,h=-.9,p=.4,x=Zn||Kt?1:0;t.pick=v=>{f=v,x=Zn||Kt?1:0,Zn&&t.draw(6)};function m(v){let T=v.w/v.h;T<1.15||innerWidth<1001?(v.cam.position.set(0,0,4.6),n.position.set(0,-.05,0)):(v.cam.position.set(0,0,4.35),n.position.set(Math.min(.95,.55*T),0,0))}function g(v,T,y){x=Math.min(1,x+y/1.3);let S=e[f],M=(28.46+S[2])/2,_=(76.9+S[3])/2,b=Kt||Zn?1:1-Math.exp(-y*2.4);p+=((M-4)*Math.PI/180-(Kt?0:Hi.y)*.12-p)*b,h+=(-_*Math.PI/180+(Kt?0:Hi.x)*.22-h)*b,n.rotation.set(p,h,0,"XYZ"),c.forEach((A,L)=>{let N=L===f;A.m.material.opacity=N?1:.3,A.m.geometry.setDrawRange(0,N?Math.floor(A.len*x/6)*6:A.len),A.mv.visible=N,A.mv.position.copy(A.pts[Math.floor(T*.35%1*80)]),A.s.scale.setScalar(N?1.3:.7)});let C=T*.6%1;d.scale.setScalar(.03+C*.11),d.material.opacity=1-C}return t.start(),t}var ur="https://sgtuniversity.ac.in/",Qs=ur+"engineering/",js=ur+"assets/images/faculty/engineering-&-technology/",M1=Qs+"programmes/",ea=Qs+"news-and-events/",S1=js+"news-and-events/",CE={live:Qs,faculty:Qs+"about.html",prog:M1+"index.html",place:Qs+"training-and-placement.html",news:ea+"index.html",blogs:Qs+"blogs/index.html",apply:"https://admission.sgtuniversity.ac.in/?utm_source=Website&utm_medium=Website_Apply_Now&utm_campaign=Direct_Portal_Registration",brochure:ur+"assets/brochures-2026/eng-brochure-i.pdf",how:ur+"admissions/admission-procedure.html",schol:ur+"about/docs/scholarship-policy-2026-27-I.pdf",faq:ur+"faq.html",contact:ur+"contact-us.html",intl:ur+"office-of-external-affairs.html"},PE={logo:ur+"assets/images/sgtuFootLogo.svg",intro:js+"home/e&t-intro.webp",campus:ur+"assets/images/about-sgt/university/universityLPBanner.jpg"},vl=[{k:"cse",n:"Computer Science & Engineering",s:"Computer Science",c:"#6fa0ff",u:"departments/computer-science.html",img:js+"department/inside/dept_of_cs.webp",d:"Artificial intelligence, cyber security, cloud and full stack development, from undergraduate study through to a doctorate.",labs:["Cloud Computing Lab","Cyber Security Lab","Data Science Lab","iOS Lab","Java Lab","Machine Learning Lab"],alt:"a neural network"},{k:"civil",n:"Civil Engineering",s:"Civil",c:"#f0c75e",u:"departments/civil-engineering.html",img:js+"department/inside/civil-engg.webp",d:"Smart infrastructure, sustainable construction and transport systems, with a materials centre set up alongside UltraTech Cement.",labs:["Surveying","Transportation Engineering Laboratory","Construction Engineering Laboratory","Environmental Engineering Laboratory"],alt:"a cable-stayed bridge"},{k:"ece",n:"Electronics & Communication",s:"Electronics",c:"#45dca0",u:"departments/electronics-and-communications.html",img:js+"department/inside/ec-img.jpeg",d:"Chip design, embedded systems and communications, including a B.Tech route dedicated to VLSI.",labs:["VLSI Design Lab","IoT and Embedded Systems Lab","Measurement & Instrumentation Lab","Communication Systems Lab","Digital Electronics Lab"],alt:"a microchip and its circuit traces"},{k:"me",n:"Mechanical Engineering",s:"Mechanical",c:"#ff7a45",u:"departments/mechanical-engineering.html",img:js+"department/inside/me-dept-homepage-1.jpg",d:"Robotics, electric vehicles and digital manufacturing. Home to the LEADS Centre and the green hydrogen project.",labs:["Robotics Labs","SMC Lab","Electric Vehicles Lab","Workshop Technology Lab","Internal Combustion Engine Lab","Automation in Manufacturing Lab","Advanced Graphics Design Lab"],alt:"a set of meshing gears"},{k:"ca",n:"Computer Applications",s:"Applications",c:"#ff8fc4",u:"departments/computer-applications.html",img:null,d:"Software people use. BCA and MCA with routes in AI, cloud computing, cyber security, web development and data science.",labs:[],alt:"an app screen separated into layers"}].map(r=>({...r,u:Qs+r.u})),IE=[["UG","cse","B.Tech Computer Science & Engineering",["Blockchain","Cyber Security","Data Science","AI & Machine Learning","iOS and Mobile Application","Cloud Computing","Gaming & Augmented Reality"],"b-tech-in-computer-science-and-engineering.html"],["UG","cse","B.Tech CSE, Software Product Engineering",["Work Integrated Program"],"btech-cse-software-product-engineering-wip.html"],["UG","cse","B.Tech Artificial Intelligence",[],"btech-cse-in-artificial-intelligence.html"],["UG","cse","B.Tech Artificial Intelligence & Data Science",[],"btech-cse-in-artificial-intelligence-and-data-science.html"],["UG","me","B.Tech Mechanical Engineering",["Robotics","Electric Vehicle","Digital Manufacturing"],"b-tech-in-mechanical-engineering.html"],["UG","civil","B.Tech Civil Engineering",["Green Technology and Sustainable Engineering","Construction Technology","Structural Engineering"],"b-tech-in-civil-engineering"],["UG","ece","B.Tech Electronics & Communication Engineering",[],"b-tech-in-electronics-and-communication-engineering.html"],["UG","ece","B.Tech Electronics & Communication Engineering, VLSI",["VLSI"],"b-tech-in-electronics-and-communication-engineering-vlsi.html"],["UG","ca","BCA (Honours / Honours with Research)",["AI & Machine Learning","Cloud Computing","Cyber Security","Full Stack Web Development","Data Science"],"bca-in-computer-application.html"],["PG","ca","MCA",["AI & Machine Learning","Cyber Security","Data Science"],"mca-master-of-computer-applications.html"],["PG","cse","M.Tech Computer Science & Engineering",["AI & ML","Data Science","Big Data Analytics","Cyber Security"],"m-tech-in-computer-science-and-engineering"],["PG","civil","M.Tech Civil Engineering",["Structural Engineering","Transportation Engineering","Remote Sensing and GIS","Construction Technology & Management","Environmental Engineering"],"m-tech-in-civil-engineering.html"],["PG","me","M.Tech Mechanical Engineering",[],"m-tech-in-mechanical-engineering.html"],["PG","ece","M.Tech Electronics & Communication Engineering",[],"m-tech-electronics-communication-engineering.html"],["PhD","cse","PhD Computer Science and Engineering",[],"phd-in-computer-science-and-engineering.html"],["PhD","ece","PhD Electronics and Communication Engineering",[],"phd-in-electronics-and-communication-engineering.html"],["PhD","me","PhD Mechanical Engineering",["Thermal engineering","Design","Manufacturing","Green energy","Robotics"],"phd-in-mechanical-and-engineering"],["PhD","civil","PhD Civil Engineering",[],"phd-in-civil-engineering.html"],["PhD","ca","PhD Computer Applications",[],"phd-in-computer-applications.html"]].map(([r,e,t,n,i])=>({l:r,d:e,n:t,s:n,u:M1+i})),LE=[["Advanced Manufacturing Lab","3D printing and additive processes, one layer at a time.","3D-Printing-Lab.webp","print"],["Artificial Intelligence Lab","Where models are built, trained and tested.","Artificial-Intelligence-Lab.webp","ai"],["Concrete Technology Lab","Mixes and materials for structures that last.","Concrete-Technology-Lab.webp","concrete"],["EV Lab","Batteries, motors and the vehicle around them.","EV-Lab.webp","ev"],["iOS Lab","App development for Apple devices.","iOS-Lab.webp","ios"]].map(([r,e,t,n])=>({n:r,d:e,a:n,img:js+"labs/"+t})),DE=[{n:"LEADS Centre",by:"FORVIA HELLA",d:"An automotive R&D facility for vehicle electronics, simulation and electric mobility. Weiss Technik environmental chambers test parts under extreme conditions.",f:"\u20B92 crore",fl:"CSR grant",u:ea+"leads-centre-powered-by-forvia-hella.html",a:"chamber"},{n:"Centre of Excellence in Advanced Construction Materials",by:"UltraTech Cement",d:"A materials centre run with the Department of Civil Engineering, set up in collaboration with UltraTech.",f:"2026",fl:"MoU signed",u:ea+"sgt-university-ultratech-cement-mou-centre-of-excellence.html",a:"concrete"},{n:"Green Hydrogen Lab",by:"Mankind Pharma",d:"A prototype energy system that turns green hydrogen into process steam and power, with oxygen as a by-product.",f:"\u20B935 lakh",fl:"CSR grant",u:ea+"green-hydrogen-lab-powered-by-mankind-pharma.html",a:"h2"}];var b1=[["Ajman University","United Arab Emirates",25.41,55.44],["Vilnius Gediminas Technical University","Lithuania",54.72,25.34],["AIMST University","Malaysia",5.66,100.5]],NE=[["Delhi Metro casting yard","Pushpa Bhawan, New Delhi","February 2026","technical-exposure-visit-delhi-metro-casting-yard.html","yard"],["Delhi Metro Rail Corporation","Tughlakabad, New Delhi","January 2026","academic-site-visit-dmrc-tughlakabad-new-delhi.html","metro"],["Forvia Hella plant","Dhankot","December 2024","industrial-visit-to-forvia-hella-dhankot-plant.html","plant"],["Terminal 3, IGI Airport","New Delhi","May 2023","site-visit-to-terminal-3-igi-airport-new-delhi.html","airport"],["MRG: The Balcony","High-rise construction site","May 2023","a-site-visit-to-mrg-the-balcony.html","tower"]].map(([r,e,t,n,i])=>({n:r,p:e,t,a:i,u:ea+n})),UE=[["Pradarshan 4.0","Three days of quizzes, an ideathon, Byte Code and a bamboo bridge contest, run by the Code Club.","April 2025","pradarshan-4.0.html","pradarshan.webp"],["ISHINE AI 2025","Artificial intelligence for a Viksit Bharat, hosted at SGT.","April 2025","sgt-university-hosts-historic-ishine-ai-2025.html","ishine-2025.webp"],["Code Sangam '24","A hackathon on campus.","April 2024","Code-Sangam-24.html","code-sangam-24.webp"],["SOHA Exhibition","Student work on show.","December 2024","soha-exhibition.html","soha.webp"],["Siddhant Katyal, MCA 2024\u201326","A student recognised for achievements and patents in technology.","December 2024","siddhant-katyal-achievements.html","siddhant.webp"]].map(([r,e,t,n,i])=>({n:r,d:e,t,u:ea+n,img:S1+i}));var FE=[["10 December 2026","LEADS Centre powered by FORVIA HELLA","leads-centre-powered-by-forvia-hella.html","LEADS CENTRE 1.jpg"],["10 December 2026","Green Hydrogen Lab powered by Mankind Pharma","green-hydrogen-lab-powered-by-mankind-pharma.html"],["15 September 2026","Engineers' Day 2026","engineers-day-2026.html"],["26 August 2026","Expert lecture on corrosion in concrete","expert-lecture-corrosion-in-concrete-silent-killer-rcc.html"],["29 July 2026","MoU signed with UltraTech Cement","sgt-university-ultratech-cement-mou-centre-of-excellence.html"],["14 November 2025","VLSI design lab inaugurated","inauguration-of-state-of-the-art-vlsi-design-lab.html"]].map(([r,e,t,n])=>({t:r,n:e,u:ea+t,img:n&&S1+n}));ei.registerPlugin(Ze);var It=(r,e=document)=>e.querySelector(r),At=(r,e=document)=>[...e.querySelectorAll(r)],eo=(r,e)=>r.forEach(t=>t.setAttribute("aria-pressed",t===e)),C1=r=>{r.onload=()=>r.classList.add("ok"),r.onerror=()=>r.remove(),r.src=r.dataset.src},P1=new IntersectionObserver(r=>r.forEach(e=>{e.isIntersecting&&(C1(e.target),P1.unobserve(e.target))}),{rootMargin:"600px"});At("img[data-src]").forEach(r=>r.classList.contains("file")?0:r.classList.contains("logo")?C1(r):P1.observe(r));var yl=It("header"),I1=At("[data-menu]"),Sp=It(".burger"),Ih=It("#sheet"),us=r=>{I1.forEach(e=>{let t=e.dataset.menu===r;e.setAttribute("aria-expanded",t),It("#"+e.dataset.menu).hidden=!t}),yl.classList.toggle("open",!!r)};I1.forEach(r=>{r.onclick=()=>us(r.getAttribute("aria-expanded")==="true"&&!r._h?null:r.dataset.menu),r.onpointerenter=e=>{e.pointerType==="mouse"&&(r._h=1,us(r.dataset.menu),setTimeout(()=>r._h=0,400))}});yl.addEventListener("pointerleave",r=>r.pointerType==="mouse"&&us(null));At(".bar nav>a").forEach(r=>r.onpointerenter=()=>us(null));var Lh=r=>{Ih.hidden=!r,Sp.setAttribute("aria-expanded",r),yl.classList.toggle("open",r),document.body.style.overflow=r?"hidden":""};Sp.onclick=()=>Lh(Ih.hidden);At("a",Ih).forEach(r=>r.addEventListener("click",()=>Lh(!1)));addEventListener("keydown",r=>{r.key==="Escape"&&(us(null),Ih.hidden||(Lh(!1),Sp.focus()))});document.addEventListener("click",r=>{yl.contains(r.target)||us(null)});matchMedia("(min-width:1001px)").addEventListener("change",()=>Lh(!1));var L1=()=>yl.classList.toggle("solid",scrollY>40);addEventListener("scroll",L1,{passive:!0});L1();var D1=(r,e)=>{let t=new IntersectionObserver(n=>{n[0].isIntersecting&&(t.disconnect(),e())},{rootMargin:"900px"});t.observe(r)},Nr=window.__sgt={};Nr.arm=x1(It("#arm"),It(".tags"));var Ah=0,Rh=It("#departments"),NS=At(".dp"),Eh=At(".dtabs button"),N1=It(".pattern"),US=It(".stick");N1.dataset.k=vl[0].k;var FS=r=>{r!==Ah&&(Ah=r,NS.forEach((e,t)=>e.classList.toggle("on",t===r)),eo(Eh,Eh[r]),US.style.setProperty("--c",vl[r].c),N1.dataset.k=vl[r].k,Nr.morph&&Nr.morph.go(r),Eh[r].parentNode.scrollTo({left:Eh[r].offsetLeft-60,behavior:"smooth"}))},OS=()=>{let r=Rh.getBoundingClientRect(),e=-r.top/(r.height-innerHeight);e>-.5&&e<1.5&&FS(Math.max(0,Math.min(4,Math.floor(e*5))))};addEventListener("scroll",OS,{passive:!0});var BS=r=>{let e=Rh.getBoundingClientRect().top+scrollY;scrollTo({top:e+(Rh.offsetHeight-innerHeight)*(r+.5)/5,behavior:Zn?"auto":"smooth"})};At("[data-dept]").forEach(r=>r.addEventListener("click",e=>{e.preventDefault(),us(null),BS(+r.dataset.dept)}));D1(Rh,()=>{Nr.morph=v1(It("#morph"),vl.map(r=>r.c)),Nr.morph&&Ah&&Nr.morph.go(Ah)});D1(It(".world"),()=>Nr.globe=y1(It("#globe"),b1));var T1=At(".wlist button");T1.forEach(r=>r.onclick=()=>{eo(T1,r),Nr.globe&&Nr.globe.pick(+r.dataset.p)});var ja={l:"",d:""},zS=At(".plist details"),kS=()=>{let r=0;zS.forEach(e=>{let t=(!ja.l||e.dataset.l===ja.l)&&(!ja.d||e.dataset.d===ja.d);e.hidden=!t,t?r++:e.open=!1}),It("#pcount").textContent=r+(r===1?" programme":" programmes"),Ze.refresh()};At(".filters>div").forEach(r=>{let e=At("button",r);e.forEach(t=>t.onclick=()=>{eo(e,t),"l"in t.dataset?ja.l=t.dataset.l:ja.d=t.dataset.d,kS()})});At("[data-level]").forEach(r=>r.addEventListener("click",()=>{us(null),It(`.filters [data-l="${r.dataset.level}"]`).click()}));var vp=At(".lab"),w1=r=>{vp.forEach(e=>e.classList.toggle("on",e===r)),eo(vp,r)};vp.forEach(r=>{r.onclick=()=>w1(r),r.onpointerenter=e=>e.pointerType==="mouse"&&innerWidth>700&&w1(r)});var Dh=At(".rd button"),U1=At(".rt li"),E1=It("#rlines"),yp="cse",Ch=()=>{let r=E1.getBoundingClientRect();if(!r.width)return;let e="";Dh.forEach(t=>{let n=t.getBoundingClientRect(),i=t.dataset.k;U1.forEach(s=>{if(!s.dataset.k.split(" ").includes(i))return;let a=s.getBoundingClientRect(),o=n.right-r.left,l=n.top+n.height/2-r.top,c=a.left-r.left,u=a.top+a.height/2-r.top,d=(c-o)*.5;e+=`<path class="${i===yp?"on":""}" d="M${o} ${l}C${o+d} ${l} ${c-d} ${u} ${c} ${u}"/>`})}),E1.innerHTML=e},Mp=r=>{yp=r.dataset.k,eo(Dh,r),U1.forEach(e=>e.classList.toggle("on",e.dataset.k.split(" ").includes(yp))),Ch(),setTimeout(Ch,320)};Dh.forEach(r=>{r.onclick=()=>Mp(r),r.onpointerenter=e=>e.pointerType==="mouse"&&Mp(r)});Mp(Dh[0]);new ResizeObserver(Ch).observe(It(".rmap"));document.fonts?.ready.then(Ch);var Ph=It(".vtrack");At("[data-v]").forEach(r=>r.onclick=()=>Ph.scrollBy({left:r.dataset.v*Ph.firstElementChild.offsetWidth,behavior:Zn?"auto":"smooth"}));Ph.addEventListener("keydown",r=>{let e={ArrowRight:1,ArrowLeft:-1}[r.key];e&&r.target===Ph&&(r.preventDefault(),It(`[data-v="${e}"]`).click())});var A1=At(".anames button"),R1=It(".anote p");A1.forEach(r=>r.onclick=()=>{eo(A1,r),R1.textContent=r.dataset.n,Zn||ei.fromTo(R1,{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)",duration:.8,ease:"power3.out"})});{let r=It(".field"),e=It(".mqb");e.onclick=()=>{let t=r.classList.toggle("paused");e.setAttribute("aria-pressed",t),e.textContent=t?"Resume movement":"Pause movement"},new IntersectionObserver(t=>r.classList.toggle("off",!t[0].isIntersecting)).observe(r)}At(".co .file").forEach(r=>{let e=r.closest(".co");r.onload=()=>{r.classList.add("ok"),e.classList.remove("wait"),At("[data-also]").forEach(t=>t.dataset.also===e.dataset.n&&t.remove())},r.onerror=()=>{},r.src=r.dataset.src});At(".slots i").forEach(r=>r.onpointerenter=()=>{r.classList.add("f"),setTimeout(()=>r.classList.remove("f"),1400)});{let r=It("#field"),e=r.getContext("2d"),t,n,i={x:-999,y:-999},s=0,a=!1,o=()=>{let u=Math.min(2,devicePixelRatio);t=r.clientWidth,n=r.clientHeight,r.width=t*u,r.height=n*u,e.setTransform(u,0,0,u,0,0),l()},l=()=>{e.clearRect(0,0,t,n),e.fillStyle="rgba(255,255,255,.34)",e.beginPath();let u=t<700?20:24;for(let d=u/2;d<n;d+=u)for(let f=u/2;f<t;f+=u){let h=Math.hypot(f-i.x,d-i.y),p=Math.max(.6,1.5+1.5*Math.sin(f*.006+d*.009+s)+Math.max(0,1-h/260)*7);e.moveTo(f+p,d),e.arc(f,d,p,0,6.29)}e.fill()},c=()=>{a&&(s+=.014,l(),requestAnimationFrame(c))};new ResizeObserver(o).observe(r),It(".final").addEventListener("pointermove",u=>{let d=r.getBoundingClientRect();i={x:u.clientX-d.left,y:u.clientY-d.top}}),It(".final").addEventListener("pointerleave",()=>i={x:-999,y:-999}),!Zn&&!Kt&&new IntersectionObserver(u=>{let d=u[0].isIntersecting;d&&!a?(a=!0,c()):a=d}).observe(r)}if(!Zn){let r=It(".words");r.innerHTML=r.textContent.split(" ").map(e=>`<span>${e}</span>`).join(" "),ei.to(".words span",{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:r,start:"top 82%",end:"bottom 45%",scrub:.4}}),At("[data-count]").forEach(e=>{let t={v:0},n=+e.dataset.count;Ze.create({trigger:e,start:"top 88%",once:!0,onEnter:()=>ei.to(t,{v:n,duration:1.8,ease:"power3.out",onUpdate:()=>e.textContent=Math.round(t.v)})})}),At(".pay>div").forEach(e=>ei.from(At("u",e),{scaleX:0,duration:1.1,stagger:.07,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 80%",once:!0}})),At(".draw svg,.cart svg,.vart svg").forEach(e=>{let t=At("path,rect,circle",e).filter(n=>!n.closest("[stroke-dasharray]")).slice(0,260);t.forEach(n=>n.setAttribute("pathLength",1)),ei.fromTo(t,{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDashoffset:0,duration:1.4,stagger:{amount:.9},ease:"power2.inOut",scrollTrigger:{trigger:e,start:"top 85%",once:!0},onComplete:()=>t.forEach(n=>{n.style.strokeDasharray="none"})})}),ei.fromTo(".rechead h2 span",{fontStretch:"62%"},{fontStretch:"120%",ease:"none",scrollTrigger:{trigger:".rechead",start:"top 95%",end:"top 35%",scrub:.5}}),At(".rrow").forEach((e,t)=>ei.from(It(".mq",e),{xPercent:t%2?-22:22,opacity:0,duration:1.5,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 94%",once:!0}})),ei.to(".rule i",{scaleX:1,ease:"none",scrollTrigger:{trigger:".rule",start:"top bottom",end:"top 15%",scrub:.3}}),ei.fromTo(".final h2 span",{fontStretch:"62%"},{fontStretch:"125%",ease:"none",scrollTrigger:{trigger:".final",start:"top 90%",end:"top 15%",scrub:.5}}),matchMedia("(hover:hover)").matches&&At(".mag").forEach(e=>{let t=ei.quickTo(e,"x",{duration:.5,ease:"power3"}),n=ei.quickTo(e,"y",{duration:.5,ease:"power3"});e.onpointermove=i=>{let s=e.getBoundingClientRect();t((i.clientX-s.left-s.width/2)*.22),n((i.clientY-s.top-s.height/2)*.3)},e.onpointerleave=()=>{t(0),n(0)}}),document.fonts?.ready.then(()=>Ze.refresh())}})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
