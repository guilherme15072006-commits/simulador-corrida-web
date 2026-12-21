(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Ti=9.80665,bi=Math.PI/180,Ct=(r,t,e)=>r<t?t:r>e?e:r,ve=r=>r<0?0:r>1?1:r,en=(r,t,e)=>r+(t-r)*e;function Ts(r,t,e){const n=Math.abs(t-r)<1e-12?0:ve((e-r)/(t-r));return n*n*(3-2*n)}const Vu=(r,t)=>r/Math.max(Math.abs(r),t),wi=(r,t,e)=>Math.abs(t-r)<=e?t:r+Math.sign(t-r)*e,il=r=>r*Math.PI/30,ic=r=>r*30/Math.PI;function kn(r,t,e){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,2246822519)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n&16777215)/16777216}function sc(r,t,e){const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=s*s*(3-2*s),c=a*a*(3-2*a),l=kn(n,i,e),h=kn(n+1,i,e),u=kn(n,i+1,e),d=kn(n+1,i+1,e),f=l+(h-l)*o;return(f+(u+(d-u)*o-f)*c)*2-1}let no=class{xs;ys;constructor(...t){if(t.length<2||t.length%2!==0)throw new Error("Curve: pares (x, y)");const e=t.length/2;this.xs=new Float64Array(e),this.ys=new Float64Array(e);for(let n=0;n<e;n++)if(this.xs[n]=t[2*n],this.ys[n]=t[2*n+1],n>0&&this.xs[n]<=this.xs[n-1])throw new Error("Curve: x precisa crescer")}eval(t){const{xs:e,ys:n}=this,i=e.length;if(t<=e[0])return n[0];if(t>=e[i-1])return n[i-1];let s=0,a=i-1;for(;a-s>1;){const c=s+a>>1;e[c]<=t?s=c:a=c}const o=(t-e[s])/(e[a]-e[s]);return n[s]+(n[a]-n[s])*o}};const Ka=0,ba=1,Ia=2,sl=[{name:"Asfalto",gripDry:1,gripWetSlick:.42,rollingResistance:.011,deformationDrag:0,roughAmp:.0016,roughWave:3.2,roughFine:4e-4,heatContact:1,drainTime:220,waterHold:1},{name:"Zebra",gripDry:.88,gripWetSlick:.38,rollingResistance:.013,deformationDrag:0,roughAmp:.001,roughWave:1.2,roughFine:3e-4,heatContact:.9,drainTime:25,waterHold:.5},{name:"Grama",gripDry:.55,gripWetSlick:.3,rollingResistance:.025,deformationDrag:.012,roughAmp:.006,roughWave:2,roughFine:.0018,heatContact:.4,drainTime:400,waterHold:1.6},{name:"Brita",gripDry:.52,gripWetSlick:.42,rollingResistance:.045,deformationDrag:.08,roughAmp:.01,roughWave:.9,roughFine:.004,heatContact:.5,drainTime:15,waterHold:.2}];class of{height=0;nx=0;ny=1;nz=0;kind=Ka;water=0;rubber=0;temperature=28;distance=0;lateral=0}class cf{pen=0;nx=0;nz=0}function rr(r,t,e){const n=sl[r];let i=sc(t/n.roughWave,e/(n.roughWave*.7),101)*n.roughAmp+sc(t/.7,e/.5,202)*n.roughFine;if(r===ba){const s=t/.6-Math.floor(t/.6);i+=.012+.009*(s<.5?s*2:2-s*2)}return i}function lf(r,t,e,n){const s=(rr(r,t+.05,e)-rr(r,t-.05,e))/.1,a=(rr(r,t,e+.05)-rr(r,t,e-.05))/(2*.05),o=Math.sqrt(a*a+1+s*s);n.nx=-a/o,n.ny=1/o,n.nz=-s/o}class hf{ambient=26;sun=0;wind=2;rainMmPerHour=0;pressure=101325;humidity=.5;get airDensity(){return this.pressure/(287.05*(this.ambient+273.15))*(1-.0038*this.humidity*Math.max(0,this.ambient-10)/20)}}class uf{constructor(t,e,n=4,i=12,s=7){this.halfWidth=e,this.cellLen=n,this.cellsL=i,this.length=Math.max(1,t),this.cellsS=Math.max(1,Math.ceil(this.length/n));const a=this.cellsS*i;this.water=new Float64Array(a),this.rubber=new Float64Array(a),this.poca=new Float64Array(a);for(let o=0;o<this.cellsS;o++)for(let c=0;c<i;c++){const l=sc(o*.35,c*.9,s);this.poca[o*i+c]=l>.55?(l-.55)/.45*.004:0}}length;cellsS;water;rubber;poca;trackTemp=28;molhada=!1;acumulado=0;cell(t,e){t=(t%this.length+this.length)%this.length;const n=Math.min(this.cellsS-1,Math.floor(t/this.cellLen)),i=Math.floor((e+this.halfWidth)/(2*this.halfWidth)*this.cellsL);return n*this.cellsL+(i<0?0:i>=this.cellsL?this.cellsL-1:i)}waterAt(t){return this.water[t]}rubberAt(t){return this.rubber[t]}seedRubber(t,e){for(let n=0;n<this.cellsS;n++){const i=t((n+.5)*this.cellLen);for(let s=0;s<this.cellsL;s++){const a=(-this.halfWidth+(s+.5)*2*this.halfWidth/this.cellsL-i)/1.6;this.rubber[n*this.cellsL+s]=e*Math.exp(-a*a)}}}setUniformWater(t){for(let e=0;e<this.water.length;e++)this.water[e]=t+(t>0?this.poca[e]:0);this.molhada=t>0}tireContact(t,e,n,i,s,a){const o=this.cell(t,e);if(this.molhada){const c=2*this.halfWidth/this.cellsL,l=Math.min(1,Math.abs(n)*a*i/(this.cellLen*c));this.water[o]=this.water[o]*(1-.6*l*Math.min(1,i/c*2))}s>0&&(this.rubber[o]=Math.min(1,this.rubber[o]+s*a*2e-9))}step(t,e){const n=t.rainMmPerHour>.1?1:0,i=t.ambient+t.sun*22*(1-.8*n)-n*2;if(this.trackTemp+=(i-this.trackTemp)*Math.min(1,e/600),!this.molhada&&t.rainMmPerHour<=0||(this.acumulado+=e,this.acumulado<.1))return;const s=this.acumulado;this.acumulado=0;const a=t.rainMmPerHour/36e5*s,o=Math.max(0,(this.trackTemp-5)/30)*(.4+.6*t.wind/5)*16e-7*s,c=s/sl[Ka].drainTime;let l=0;for(let h=0;h<this.water.length;h++){let u=this.water[h]+a;const d=this.poca[h];u>d&&(u-=(u-d)*c),u-=o*(u<d?.6:1),u=u<0?0:u>.012?.012:u,this.water[h]=u,u>l&&(l=u)}this.molhada=l>0}}class df{constructor(t){this.d=t;const e=this.n=t.pontos.length/2,[n,i,s,a,o,c]=[0,0,0,0,0,0].map(()=>new Float64Array(e));let l=0,h=0;for(let d=0;d<e;d++)l+=t.pontos[2*d],h+=t.pontos[2*d+1],n[d]=l/100,i[d]=h/100;let u=0;for(let d=0;d<e;d++){const f=d+1===e?0:d+1,p=n[f]-n[d],v=i[f]-i[d],m=Math.hypot(p,v);s[d]=u,c[d]=m,a[d]=p/m,o[d]=v/m,u+=m}this.px=n,this.pz=i,this.s=s,this.tx=a,this.tz=o,this.seg=c,this.length=u,this.passo=u/e,this.ideal=Float64Array.from(t.ideal,d=>d/100),this.kCentro=this.curvatura(new Float64Array(e)),this.kIdeal=this.curvatura(this.ideal),this.zonasDrs=this.acharZonas()}n;length;px;pz;s;tx;tz;seg;ideal;kIdeal;kCentro;passo;zonasDrs;condicoes=null;q={i:0,t:0,s:0,lat:0,tx:0,tz:1};idx(t){const e=this.n;return(t%e+e)%e}curvatura(t){const e=this.n,n=new Float64Array(e),i=new Float64Array(e);for(let o=0;o<e;o++){const[c,l]=this.direita(o);n[o]=this.px[o]+c*t[o],i[o]=this.pz[o]+l*t[o]}const s=new Float64Array(e);for(let o=0;o<e;o++){const c=this.idx(o-5),l=this.idx(o+5),h=n[o]-n[c],u=i[o]-i[c],d=n[l]-n[o],f=i[l]-i[o],p=Math.hypot(h,u)*Math.hypot(d,f)*Math.hypot(n[l]-n[c],i[l]-i[c]);s[o]=p>1e-9?2*(u*d-h*f)/p:0}const a=new Float64Array(e);for(let o=0;o<e;o++){let c=0;for(let l=-3;l<=3;l++)c+=s[this.idx(o+l)];a[o]=c/7}return a}direita(t){const e=this.idx(t-2),n=this.idx(t+2),i=this.px[n]-this.px[e],s=this.pz[n]-this.pz[e],a=Math.hypot(i,s)||1;return[s/a,-i/a]}acharZonas(){const t=this.n,e=new Uint8Array(t);for(let s=0;s<t;s++){let a=0;for(let o=-6;o<=6;o++)a=Math.max(a,Math.abs(this.kIdeal[this.idx(s+o)]));e[s]=a<1/350?1:0}let n=0;for(;n<t&&e[n];)n++;if(n>=t)return[];const i=[];for(let s=0;s<t;){if(!e[this.idx(n+s)]){s++;continue}const a=s;for(;s<t&&e[this.idx(n+s)];)s++;const o=this.s[this.idx(n+a)],c=this.volta(this.s[this.idx(n+s-1)]-o);i.push({ini:o,comp:c})}return i.sort((s,a)=>a.comp-s.comp).slice(0,2).filter(s=>s.comp>=300).map(s=>({ini:this.volta(s.ini+80),fim:this.volta(s.ini+s.comp-40)}))}volta(t){const e=this.length;return(t%e+e)%e}naZonaDrs(t){for(const e of this.zonasDrs)if(e.ini<=e.fim?t>=e.ini&&t<=e.fim:t>=e.ini||t<=e.fim)return!0;return!1}indiceEm(t){const e=this.volta(t);let n=0,i=this.n-1;for(;n<i;){const s=n+i+1>>1;this.s[s]<=e?n=s:i=s-1}return n}dist2(t,e,n){const i=e-this.px[t],s=n-this.pz[t];let a=i*this.tx[t]+s*this.tz[t];a=a<0?0:a>this.seg[t]?this.seg[t]:a;const o=i-this.tx[t]*a,c=s-this.tz[t]*a;return o*o+c*c}projetar(t,e,n){const i=this.n;let s=n,a;if(s<0){a=1/0,s=0;for(let p=0;p<i;p+=6){const v=this.dist2(p,t,e);v<a&&(a=v,s=p)}}a=this.dist2(s,t,e);for(let p=0;p<200;p++){const v=s+1===i?0:s+1,m=this.dist2(v,t,e);if(m<a){s=v,a=m;continue}const g=s===0?i-1:s-1,_=this.dist2(g,t,e);if(_<a){s=g,a=_;continue}break}const o=this.q,c=t-this.px[s],l=e-this.pz[s],h=this.tx[s],u=this.tz[s],d=this.seg[s];let f=c*h+l*u;return f=f<0?0:f>d?d:f,o.i=s,o.t=f/d,o.s=this.s[s]+f,o.s>=this.length&&(o.s-=this.length),o.tx=h,o.tz=u,o.lat=c*u-l*h,o}sample(t,e,n,i){const s=this.projetar(t,e,n),a=Math.abs(s.lat),{meia:o,zebra:c}=this.d;i.distance=s.s,i.lateral=s.lat;const l=i.kind=a<=o?Ka:a<=o+c?ba:Ia;i.height=rr(l,s.s,s.lat),lf(l,s.s,s.lat,i),l===ba?i.height+=.025*Math.sin(Math.PI*Ct((a-o)/c,0,1)):l===Ia&&(i.height-=.03);const h=this.condicoes;if(h){const u=h.cell(s.s,s.lat);i.water=h.waterAt(u),i.rubber=l<=ba?h.rubberAt(u):0,i.temperature=h.trackTemp}else i.water=i.rubber=0,i.temperature=28;return s.i}muro(t,e,n,i){const s=this.projetar(t,e,n);if(i.pen=Math.abs(s.lat)-this.d.muro,i.pen>0){const a=s.lat>0?-1:1;i.nx=s.tz*a,i.nz=-s.tx*a}return s.i}pose(t,e=0){const n=this.indiceEm(t),i=this.volta(t)-this.s[n],[s,a]=this.direita(n);return{x:this.px[n]+this.tx[n]*i+s*e,z:this.pz[n]+this.tz[n]*i+a*e,yaw:Math.atan2(-a,s)}}}const rl=()=>({steer:0,throttle:0,brake:0,handbrake:0,shiftUp:!1,shiftDown:!1});class br{constructor(t=1.2,e=.6,n=1){this.minCutoff=t,this.beta=e,this.dCutoff=n}x=0;dx=0;init=!1;static alpha(t,e){return 1/(1+1/(2*Math.PI*t)/e)}filter(t,e){return e<=0?this.x:this.init?(this.dx+=br.alpha(this.dCutoff,e)*((t-this.x)/e-this.dx),this.x+=br.alpha(this.minCutoff+this.beta*Math.abs(this.dx),e)*(t-this.x),this.x):(this.x=t,this.dx=0,this.init=!0,t)}reset(){this.init=!1}}const Wu={abs:!0,tc:!0,esc:!0,brakeAssist:!0,steerAssist:!0,absLevel:5,absGanho:160,absAntecipa:2.5,absCurva:.5,tcLevel:5,tcVelMin:12,escFolga:.06,escDeriva:.14},ff={abs:!0,tc:!0,esc:!1,brakeAssist:!1,steerAssist:!1,absLevel:7,absGanho:160,absAntecipa:2.5,absCurva:.5,tcLevel:8,tcVelMin:12,escFolga:.06,escDeriva:.14},pf=1,mf=2,gf=4;class vf{cfg=Wu;absScale=new Float64Array([1,1,1,1]);escPressure=new Float64Array(4);torqueCut=0;active=0;absEscala=new Float64Array([1,1,1,1]);absAtivo=[!1,!1,!1,!1];corteTc=0;pedalAnt=0;baAtivo=!1;guinadaRef=0;brakePedal(t,e){const n=(t-this.pedalAnt)/Math.max(e,1e-6);return this.pedalAnt=t,this.cfg.brakeAssist?(n>6&&t>.35&&(this.baAtivo=!0),t<.2&&(this.baAtivo=!1),this.baAtivo?1:t):t}steer(t,e,n,i,s){if(!this.cfg.steerAssist)return t;const a=t/(1+e/32*(e/32)*.8);if(e<=6)return a;const o=Ts(6,14,e),c=a*n,l=Ct(c,s-i,s+i);return Ct((c+(l-c)*o)/n,-1,1)}step(t,e,n){const{cfg:i,absScale:s,escPressure:a}=this;this.active=0,this.torqueCut=0;const o=Math.abs(t.forwardSpeed);for(let c=0;c<4;c++)s[c]=1,a[c]=0;if(i.abs){const c=-(.08+.006*(10-i.absLevel));for(let l=0;l<4;l++){const h=t.slipRatio(l);if(o<2.5||e<.02){this.absAtivo[l]=!1,this.absEscala[l]=1;continue}const u=c*(1-(1-i.absCurva)*ve(Math.abs(t.slipAngle(l))/.1)),d=h-u;!this.absAtivo[l]&&d<0&&(this.absAtivo[l]=!0),this.absAtivo[l]&&(this.absEscala[l]=Ct(this.absEscala[l]+(d<0?i.absGanho:6)*d*n,.03,1),this.absEscala[l]>=1&&h>u*.3&&(this.absAtivo[l]=!1)),s[l]=d<0?Ct(this.absEscala[l]+i.absAntecipa*d,.03,1):this.absEscala[l],this.absAtivo[l]&&(this.active|=pf)}}if(i.tc){const c=o<i.tcVelMin?Math.max(o,.5)/i.tcVelMin:1,l=Math.max(0,t.slipRatio(2),t.slipRatio(3))*c,h=.06+.014*(10-i.tcLevel)+(o<1?.12:0),u=l-h;this.corteTc=u>0?Math.min(.95,this.corteTc+u*180*n):Math.max(0,this.corteTc-n*3.5),this.torqueCut=this.corteTc,this.corteTc>.01&&(this.active|=mf)}if(i.esc&&o>=5){const c=o*t.steerRoad/(t.wheelbase+.0018*o*o);this.guinadaRef+=(c-this.guinadaRef)*Math.min(1,n/.15);const l=this.guinadaRef,h=t.sideSlip,u=Math.max(Math.abs(t.yawRate-l)-i.escFolga-.15*Math.abs(l),(Math.abs(h)-i.escDeriva)*3);u>0&&(Math.abs(t.yawRate)>Math.abs(l)||Math.abs(h)>i.escDeriva)&&(a[t.yawRate>0?0:1]=Ct(u*2e7,0,5e6),this.torqueCut=Math.max(this.torqueCut,ve(u*5)),this.active|=gf)}else this.guinadaRef=0}}const Wr={name:"Médio",muX:1.62,muY:1.55,loadSensitivity:.11,stiffX:34,stiffY:29,camberStiff:.08,slideDrop:.28,slideVRef:8,tempOpt:92,tempWindow:32,tempLoss:.16,tempFloor:.7,treadDepth:.003,grooveDepth:0,wearRate:1,wetFactor:1,hysteresis:1},dr={Macio:{...Wr,name:"Macio",muX:1.72,muY:1.64,stiffX:33,stiffY:28,tempOpt:88,tempWindow:26,wearRate:1.9,slideDrop:.3},Médio:Wr,Duro:{...Wr,name:"Duro",muX:1.53,muY:1.47,stiffX:36,stiffY:31,tempOpt:100,tempWindow:36,wearRate:.55,slideDrop:.26},Chuva:{...Wr,name:"Chuva",muX:1.38,muY:1.32,stiffX:24,stiffY:20,tempOpt:55,tempWindow:26,treadDepth:.008,grooveDepth:.0035,wearRate:2.6,wetFactor:.38,slideDrop:.18,hysteresis:1.3}},qu={escala:1},zi={wi:0,wm:0,wo:0};class xf{kappaT=0;tanAlphaT=0;fx=0;fy=0;fz=0;mz=0;slipRatio=0;slipAngle=0;mu=0;slideSpeed=0;slidePower=0;contactFz=0;aquaplane=0;saturated=!1;tInner=30;tMid=30;tOuter=30;tCarcass=30;tGas=30;pressureCold=14e4;pressure=14e4;tread=0;treadFraction=1;get surfaceMean(){return(this.tInner+this.tMid+this.tOuter)/3}reset(t,e){this.kappaT=this.tanAlphaT=0,this.tInner=this.tMid=this.tOuter=this.tCarcass=this.tGas=e,this.tread=t.compound.treadDepth,this.treadFraction=1,this.pressure=this.pressureCold}weights(t,e){const n=Ct(-t/(4*bi),-1,1),i=Ct(this.pressure/e.pressureOptHot-1,-.5,.5),s=Math.max(.1,1+.6*n-.4*i),a=Math.max(.1,1-.6*n-.4*i),o=Math.max(.1,1+.8*i),c=s+o+a;zi.wi=s/c,zi.wm=o/c,zi.wo=a/c}compute(t,e,n,i,s,a,o,c,l,h){const u=t.compound,d=Math.max(0,e),f=Math.abs(n),p=s*t.radius-n;if(this.kappaT=Ct((this.kappaT+h*p/t.relaxX)/(1+h*f/t.relaxX),-1.5,1.5),this.tanAlphaT=Ct((this.tanAlphaT+h*i/t.relaxY)/(1+h*f/t.relaxY),-3,3),this.slipRatio=f>.5?p/f:this.kappaT,this.slipAngle=f>.5?Math.atan2(i,f):Math.atan(this.tanAlphaT),d<=1){this.fx=this.fy=this.mz=this.fz=this.contactFz=this.mu=this.slideSpeed=this.slidePower=this.aquaplane=0,this.saturated=!1;return}const v=Math.max(.6,1-u.loadSensitivity*(d/t.loadNominal-1));this.weights(o,t);const g=(.75*(zi.wi*this.tInner+zi.wm*this.tMid+zi.wo*this.tOuter)+.25*this.tCarcass-u.tempOpt)/u.tempWindow,_=Math.max(u.tempFloor,1-u.tempLoss*g*g),y=this.pressure/t.pressureOptHot-1,M=Math.max(.75,1-.45*y*y-(y<0?.05*-y:0)),T=o-t.camberOpt,S=Math.max(.8,1-t.camberLoss*T*T),x=Xu(this.treadFraction);let b=d;if(this.aquaplane=0,l>0){let Wt=u.grooveDepth*Math.max(0,(this.tread-(u.treadDepth-u.grooveDepth))/Math.max(1e-9,u.grooveDepth));Wt=Math.max(0,Math.min(u.grooveDepth,Wt));const it=Math.max(0,l-Wt*.8),Q=6.36*Math.sqrt(Math.max(50,this.pressure/1e3))/3.6*(1+2.5*Wt/Math.max(l,1e-4)*.3);this.aquaplane=Ts(6e-4,.003,it)*Ts(.8*Q,1.15*Q,f),b=d*(1-.92*this.aquaplane)}this.contactFz=b;const C=c*v*_*M*S*x,A=Math.sqrt(p*p+i*i),P=A/u.slideVRef,I=1-u.slideDrop*(1-Math.exp(-P*P)),B=u.muX*C*I,L=u.muY*C*I;this.mu=Math.sqrt(B*L);const k=Math.pow(Math.max(.05,d/t.loadNominal),-.15),V=u.stiffX*b*k*(1+.15*y),F=u.stiffY*b*k*(1+.3*y),tt=u.camberStiff*u.stiffY*b,G=V*this.kappaT,K=F*this.tanAlphaT-tt*a,$=B*b,at=L*b,Mt=G/Math.max($,1e-6),X=K/Math.max(at,1e-6),st=Math.sqrt(Mt*Mt+X*X),wt=st<3?st-st*st/3+st*st*st/27:1;this.saturated=st>=3;let Nt=st>1e-9?wt*Mt/st*$:0,yt=st>1e-9?-(wt*X/st)*at:0;const Ot=1-Ts(.5,3,f);if(Ot>0){const Wt=d/Ti,it=F/Math.max(t.relaxY,.05),Q=V/Math.max(t.relaxX,.03);yt=Ct(yt-i*.5*Math.sqrt(it*Wt)*Ot,-at,at),Nt=Ct(Nt+p*.5*Math.sqrt(Q*Wt)*Ot,-$,$)}this.fx=Nt,this.fy=yt;const fe=Ct(.035+.5*d/((Math.max(0,this.pressure)+4e4)*t.width),.03,.12),zt=Math.min(1,st/3),Zt=fe/3*(1-zt)*(1-zt)*(1-zt)/Math.max(1-zt*.5,.2);this.mz=-Zt*yt,this.fz=d,this.slideSpeed=A,this.slidePower=Math.abs(Nt*p)+Math.abs(yt*i)}thermal(t,e,n,i,s,a,o,c,l,h){const u=t.compound;this.weights(e,t);const{wi:d,wm:f,wo:p}=zi,v=this.fz>1?1:0,m=t.mass*.22*1800/3,g=t.mass*.5*1500,_=.09*1005*(t.radius/.3)*(t.radius/.3),y=this.slidePower*.7,M=c*.6*u.hysteresis,T=2*Math.PI*t.radius*t.width/3,S=12+5.5*Math.pow(Math.max(0,s),.8),x=a>2e-4,b=S*T*(x?1+40*Math.min(1,a/.002):1)*.6,C=900*o*v*(t.width*.14)*(x?3:1),A=25*.33,P=this.tCarcass,I=h/m;this.tInner+=(y*d-b*(this.tInner-i)-C*d*(this.tInner-n)-A*(this.tInner-P))*I,this.tMid+=(y*f-b*(this.tMid-i)-C*f*(this.tMid-n)-A*(this.tMid-P))*I,this.tOuter+=(y*p-b*(this.tOuter-i)-C*p*(this.tOuter-n)-A*(this.tOuter-P))*I;const B=6*I,L=this.tMid;this.tMid+=B*(this.tInner-L+(this.tOuter-L)),this.tInner+=B*(L-this.tInner),this.tOuter+=B*(L-this.tOuter);const k=M+25*(this.surfaceMean-P)-18*(P-this.tGas)-4*(P-i)+l*.15;this.tCarcass+=k/g*h;const V=18*(this.tCarcass-this.tGas)-2.5*(this.tGas-i)*(1+s/30)+l*.05;this.tGas+=V/_*h,this.pressure=(this.pressureCold+101325)*(this.tGas+273.15)/293.15-101325}wear(t,e){const n=t.compound,i=this.surfaceMean,s=1+Math.max(0,(i-n.tempOpt-n.tempWindow*.5)/n.tempWindow)*2.5,a=i<n.tempOpt-n.tempWindow?1.4:1;this.tread=Math.max(0,this.tread-this.slidePower*3e-10*qu.escala*n.wearRate*s*a*e),this.treadFraction=n.treadDepth>0?this.tread/n.treadDepth:0}}function Xu(r){const t=r<.3?.12*((.3-r)/.3)**2:0;return Math.max(.72,1-.1*Math.pow(Math.max(0,1-r),1.4)-t)}const io=100,so=420,_f={curva:.9,freada:.92};class Ta{constructor(t,e,n,i=1,s=_f){this.pista=t,this.mu=e,this.ajuste=s,this.ritmo=i;const a=n.aeroP,o=n.cfg.massDry+n.fuel;this.aeroK=.5*1.19*(a.clA+a.wingFront*a.frontClPerStep+a.wingRear*a.rearClPerStep)/o,this.arrastoK=.5*1.19*(a.cdA+a.wingFront*a.frontCdPerStep+a.wingRear*a.rearCdPerStep)/o}latAlvo=0;mistura=0;tetoVel=1/0;grip=1;aero=1;ritmo;fora=!1;olhar=.38;alvoV=0;perfil=new Float64Array(so);iPerfil=0;passos=0;dica=-1;aeroK;arrastoK;lateral(t){const e=this.pista.ideal[t];if(this.mistura===0)return e;const n=this.pista.d.meia-1.15;return Ct(e+(this.latAlvo-e)*this.mistura,-n,n)}curvatura(t){const e=Math.abs(this.pista.kIdeal[t]);if(this.mistura===0)return e;const n=this.pista.kCentro[t],i=Math.abs(n/Math.max(.3,1-n*this.latAlvo));return Math.max(e*(1-this.mistura),e+(i-e)*this.mistura)}planejar(t){const{pista:e,perfil:n}=this,i=e.n,s=this.mu*this.grip*this.ritmo,a=this.aeroK*this.aero,o=s*this.ajuste.curva,c=s*this.ajuste.freada;this.iPerfil=t;let l=io;for(let h=so-1;h>=0;h--){const u=t+h>=i?t+h-i:t+h,d=this.curvatura(u),f=d-o*a,p=d>1e-5&&f>1e-6?Math.min(io,Math.sqrt(o*Ti/f)):io,v=l*l,m=Ti+a*v,g=Math.min(1,v*d/(o*m)),_=c*m*Math.sqrt(Math.max(.04,1-g*g))+this.arrastoK*v;l=Math.min(p,Math.sqrt(v+2*_*e.seg[u])),n[h]=l}}vPerfil(t){const e=this.pista.n,n=t-this.iPerfil;return this.perfil[Math.min(so-1,n<0?n+e:n)]}prever(t){this.planejar(t)}limiteEm(t){return this.vPerfil(t)}comando(t,e){const{pista:n}=this,i=n.projetar(t.x,t.z,this.dica),s=this.dica=i.i,a=Math.max(0,t.forwardSpeed);this.fora=Math.abs(i.lat)>n.d.meia+n.d.zebra-.8,this.passos++%8===0&&this.planejar(s);const o=Ct(5+this.olhar*a,7,90),c=n.idx(s+Math.max(2,Math.round(o/n.passo))),l=this.lateral(c),h=n.px[c]+n.tz[c]*l-t.x,u=n.pz[c]-n.tx[c]*l-t.z,d=h*t.rx+u*t.rz,f=Math.max(.1,h*t.fx+u*t.fz),p=2*d/(d*d+f*f);let v=Math.atan(t.cfg.wheelbase*p)+p*a*a*.0012+(p*a-t.yawRate)*.05;if(a>8){const C=t.rumoDianteiro;v=Ct(v,C-.115,C+.115)}e.steer=Ct(v/t.cfg.maxRoadWheel,-1,1);const m=n.idx(s+Math.round(a*.1/n.passo));let g=Math.min(this.vPerfil(m),this.vPerfil(s)+1.5,this.tetoVel);this.fora&&(g=Math.min(g,25)),this.alvoV=g;const _=g-a,y=Math.min(1,Math.abs(t.accLat)/(this.mu*this.grip*.95*(Ti+this.aeroK*this.aero*a*a))),M=Math.sqrt(Math.max(0,1-y*y)),T=a<60?Math.min(1,.22+1.15*M+a/60*.35):1,S=Math.abs(t.sideSlip),x=a>12?1-Ct((S-.055)/.07,0,.9):1;e.throttle=_>-.4?Ct(.25+_*.5,0,this.fora?.4:T)*x:0;const b=a>12?Math.max(.12,M):1;e.brake=_<-.4?Ct((-_-.4)*.35,0,b):0,e.handbrake=0,e.shiftUp=e.shiftDown=!1}}function Mf(r){let t=1;for(let e=0;e<4;e+=2){let n=0;for(let i=e;i<e+2;i++){const s=r.corners[i],a=s.tireP.compound,o=(s.tire.surfaceMean-a.tempOpt)/a.tempWindow;n+=Math.max(a.tempFloor,1-a.tempLoss*o*o)*Xu(s.tire.treadFraction)}t=Math.min(t,n/2)}return Ct(t,.6,1)}const Da=0,Na=1,fr=2,yf=[{torque:.92,curva:1.35,deploy:.3,harvest:1,turbo:1,fuel:.88,heat:.85},{torque:.97,curva:1.8,deploy:.65,harvest:.8,turbo:1,fuel:1,heat:1},{torque:1,curva:2.6,deploy:1,harvest:.5,turbo:.2,fuel:1.09,heat:1.18}];class Sf{constructor(t){this.p=t,this.omega=il(t.idleRpm),this.ersEnergy=t.ersCapacity}omega;throttleEff=0;torque=0;coolant=70;fuelRate=0;power=0;running=!0;limiterCut=!1;ersEnergy;ersTorque=0;ersDeploy=!0;mode=Na;coolingFactor=1;semCombustivel=!1;get rpm(){return ic(this.omega)}get mapa(){return yf[this.mode]}calcTorque(t,e,n){const i=this.p,s=this.rpm;if(!this.running)return this.throttleEff=0,this.torque=-i.friction.eval(s)*Vu(this.omega,5);s>i.limiterRpm?this.limiterCut=!0:s<i.limiterRpm-i.limiterHyst&&(this.limiterCut=!1);let a=Math.max(t,ve((i.idleRpm-s)/400)*.18);(this.limiterCut||this.semCombustivel)&&(a=0),a*=1-ve(e),this.throttleEff=a;const o=this.coolant>i.overheat?Math.max(.6,1-(this.coolant-i.overheat)*.03):1,c=this.mapa,l=1-Math.pow(1-a,c.curva);if(this.torque=i.fullLoad.eval(s)*o*c.torque*l-i.friction.eval(s)*(1-.35*l),this.ersTorque=0,i.ersKw>0){const h=Math.max(this.omega,150);if(this.ersDeploy&&a>.9&&!this.limiterCut&&this.ersEnergy>0&&c.deploy>0){const u=i.ersKw*c.deploy;this.ersTorque=u/h,this.ersEnergy=Math.max(0,this.ersEnergy-u*n)}else t<.05&&s>i.idleRpm+800&&this.ersEnergy<i.ersCapacity&&(this.ersTorque=-i.ersHarvestKw*c.harvest/h,this.ersEnergy=Math.min(i.ersCapacity,this.ersEnergy+i.ersHarvestKw*c.harvest*.85*n));a>.9&&!this.limiterCut&&(this.ersEnergy=Math.min(i.ersCapacity,this.ersEnergy+i.ersTurboKw*c.turbo*n)),this.torque+=this.ersTorque}return s<i.stallRpm&&t<.05&&(this.running=!1),this.torque}thermal(t,e,n){const i=this.p,s=this.mapa;this.power=Math.max(0,(this.torque-this.ersTorque)*this.omega);const a=this.throttleEff>.01&&this.running?Math.max(this.power,4e3*this.throttleEff)/.33:0;this.fuelRate=a*.33*i.bsfc*s.fuel;const o=a*i.coolantHeatFrac*s.heat+(this.running?2500:0),c=Ts(i.thermostat-4,i.thermostat+6,this.coolant),l=(i.radiatorBase+i.radiatorPerMs*Math.max(0,t)*this.coolingFactor)*(.05+.95*c);this.coolant+=(o-l*(this.coolant-e))/i.coolantCap*n}}class bf{constructor(t,e,n,i){this.engine=t,this.gb=e,this.diff=n,this.wheelInertia=i}gear=1;gearTarget=1;shiftTimer=0;clutchTorque=0;clutchEngage=1;declutchRequest=!1;auto=!1;wL=0;wR=0;rodaOmega=0;desdeTroca=1;ratio(t){return t>0?this.gb.ratios[t-1]*this.gb.finalDrive:t<0?-this.gb.reverse*this.gb.finalDrive:0}get shifting(){return this.shiftTimer>0}reset(){this.gear=this.gearTarget=1,this.shiftTimer=0}requestShift(t){if(this.shifting)return;const e=Ct(this.gear+t,-1,this.gb.ratios.length);e!==this.gear&&(this.gearTarget=e,this.shiftTimer=this.gb.shiftTime)}step(t,e,n,i,s){const{engine:a,gb:o}=this,c=this.wheelInertia;this.rodaOmega=.5*(this.wL+this.wR),this.desdeTroca+=s,this.shiftTimer>0&&(this.shiftTimer-=s,this.shiftTimer<=0&&(this.gear=this.gearTarget,this.desdeTroca=0));const l=this.ratio(this.gear),h=this.gear!==0&&this.shiftTimer<=0;let u=1;if(h){const T=a.p,S=ic(Math.abs(this.rodaOmega*l)),x=T.limiterRpm-T.idleRpm,b=T.idleRpm+Math.max(2600,x*.45)*t,C=ve((S-T.idleRpm*.8)/Math.max(300,b-T.idleRpm*.8)),A=Math.max(T.idleRpm*1.05,b*.85),P=ve((a.rpm-A)/Math.max(1800,x*.2));u=Math.max(C,P*(.35+.65*t)),t<.05&&S<T.idleRpm*1.05&&(u=Math.min(u,C)),this.declutchRequest&&t<.05&&(u=0)}this.clutchEngage=h?u:0;const d=a.calcTorque(t,e,s),f=a.p.inertia,p=a.omega+d*s/f;let v=0;if(h&&this.clutchEngage>.001){const T=.5/c*l*l,S=(p-this.rodaOmega*l)/(s*(1/f+T)),x=o.clutchCapacity*this.clutchEngage;v=Ct(S,-x,x)}this.clutchTorque=v,a.omega=Ct(p-v*s/f,0,il(a.p.maxRpm));const m=this.rodaOmega;let g=v*l;g-=((1-o.efficiency)*Math.abs(g)+o.spinLoss*Math.abs(m))*Vu(m,.5),this.wL+=.5*g*s/c,this.wR+=.5*g*s/c;const _=(this.wL-this.wR)/(s*(2/c)),y=this.diff.preload+(g>=0?this.diff.rampPower:this.diff.rampCoast)*Math.abs(g),M=Ct(_,-y,y);this.wL-=M*s/c,this.wR+=M*s/c,a.thermal(n,i,s)}autoShift(t,e){if(!this.auto||this.shifting||this.gear<=0||this.desdeTroca<.45)return;const{gb:n,engine:i}=this,s=Math.max(ic(Math.abs(this.rodaOmega)*this.ratio(this.gear)),this.clutchEngage>.9?i.rpm:0);if(s>en(n.autoUpRpm*.68,n.autoUpRpm,t)&&this.gear<n.ratios.length&&t>.1){this.requestShift(1);return}s<en(n.autoDownRpm*.7,n.autoDownRpm,Math.max(t,e))&&this.gear>1&&s*this.ratio(this.gear-1)/this.ratio(this.gear)<i.p.limiterRpm-300&&this.requestShift(-1)}}class Tf{pressure=0;disc=60;pad=50;torque(t,e){const n=t.padMu.eval(.6*this.pad+.4*this.disc);return this.pressure*(e?t.caliperAreaF:t.caliperAreaR)*2*n*(e?t.radiusF:t.radiusR)}thermal(t,e,n,i,s,a,o){const c=(e?t.discMassF:t.discMassR)*460,l=(10+3.2*Math.max(0,i)*t.coolingDuct*a)*t.discArea,h=this.disc+273.15,u=s+273.15,d=.62*567e-10*t.discArea*2*(h*h*h*h-u*u*u*u),f=3*(this.disc-this.pad),p=n*.88-l*(this.disc-s)-d-f,v=n*.12+f-1.2*(this.pad-s);this.disc+=p/c*o,this.pad+=v/(.35*1100)*o}}function Vl(r,t,e){const n=Math.max(r,0);let i=1+e.heightGain*(t-n)/t;return n<e.minHeight&&(i*=.6+.4*n/e.minHeight),Ct(i,.4,1.5)}const Ef={massDry:798,cgHeight:.27,wheelbase:3.6,weightFront:.45,trackF:1.6,trackR:1.55,inertiaPitch:1100,inertiaYaw:1150,inertiaRoll:240,suspF:{spring:35e4,bump:8300,rebound:15e3,bumpFast:3500,reboundFast:7e3,knee:.08,travel:.05,bumpStopGap:.008,bumpStopRate:25e5,antiRoll:16e4,camberGain:-.3*bi/.01,rollCenter:.03,staticFraction:.3,unsprungMass:22,wheelInertia:.95},suspR:{spring:3e5,bump:7800,rebound:14e3,bumpFast:3300,reboundFast:6600,knee:.08,travel:.05,bumpStopGap:.008,bumpStopRate:25e5,antiRoll:9e4,camberGain:-.25*bi/.01,rollCenter:.06,staticFraction:.3,unsprungMass:24,wheelInertia:.95},tireF:{radius:.36,width:.305,loadNominal:3500,radialStiff:3e5,radialDamp:450,relaxX:.12,relaxY:.36,pressureOptHot:165e3,mass:10,camberOpt:-.9*bi,camberLoss:12},tireR:{radius:.36,width:.405,loadNominal:4500,radialStiff:32e4,radialDamp:450,relaxX:.12,relaxY:.42,pressureOptHot:16e4,mass:12,camberOpt:-.9*bi,camberLoss:12},maxRoadWheel:20*bi,steeringWheelLock:360,ackermann:.1,rackSpeed:2.4,engine:{fullLoad:new no(4e3,250,6e3,345,8e3,450,9e3,495,1e4,530,10500,540,11e3,540,11500,525,12e3,502,12500,472,13e3,440),friction:new no(0,15,4e3,30,8e3,55,12e3,85,15e3,105),inertia:.06,idleRpm:4e3,limiterRpm:12600,limiterHyst:200,stallRpm:2500,maxRpm:15e3,bsfc:230/36e8,coolantHeatFrac:.22,coolantCap:26e3,radiatorBase:400,radiatorPerMs:170,thermostat:105,overheat:128,ersKw:12e4,ersHarvestKw:12e4,ersTurboKw:48e3,ersCapacity:4e6},gearbox:{ratios:[3.79,2.78,2.29,1.97,1.74,1.56,1.39,1.2],reverse:3.5,finalDrive:4,efficiency:.96,spinLoss:.05,shiftTime:.03,clutchCapacity:1100,autoUpRpm:12200,autoDownRpm:8e3},diffR:{preload:60,rampPower:.5,rampCoast:.35},brakes:{pedalForce:1300,pedalRatio:3.2,masterArea:314e-6,caliperAreaF:.0038,caliperAreaR:.0022,radiusF:.14,radiusR:.13,bias:.57,padMu:new no(20,.18,150,.3,300,.46,450,.56,700,.6,950,.58,1100,.5,1300,.38),discMassF:1.4,discMassR:1.1,discArea:.09,coolingDuct:2.2,handbrakeTorque:1400,hydraulicLag:.025},aero:{cdA:1.06,clA:3.55,balance:.4,wingRear:5,wingFront:5,rearClPerStep:.18,rearCdPerStep:.036,frontClPerStep:.07,frontCdPerStep:.008,refHeightF:.03,refHeightR:.07,heightGain:.4,minHeight:.01,dragHeight:.35},fuelCapacity:148,fuelDensity:.745,halfWidth:1,front:2.6,rear:2.8,floorBelowCg:.24,restitutionWall:.25,frictionWall:.45},Bi={pressureF:115e3,pressureR:11e4,camberF:-3.5,camberR:-2,toeF:0,toeR:.1,brakeDuct:1};class wf{constructor(t,e,n){this.index=t,this.susp=e,this.tireP=n}tire=new xf;brake=new Tf;mx=0;my=0;mz=0;preload=0;camber=0;toe=0;comp=0;wheelVelUp=0;omega=0;spin=0;steer=0;fz=0;kind=0;water=0;height=0;hint=-1;cpx=0;cpy=0;cpz=0;camberInward=0;rx=0;ry=0;rz=0;vmx=0;vmy=0;vmz=0;compRate=0;force=0;get front(){return this.index<2}get left(){return this.index%2===0}}const Ve=new of,ro=new cf,Af={airDensity:1.2,ambient:24};class Rf{cfg=Ef;corners;drivetrain;assists=new vf;compound="Médio";aeroP;brakeBias;x=0;y=0;z=0;vx=0;vy=0;vz=0;wx=0;wy=0;wz=0;qw=1;qx=0;qy=0;qz=0;rx=1;ry=0;rz=0;ux=0;uy=1;uz=0;fx=0;fy=0;fz=1;wakeDrag=1;wakeDownF=1;wakeDownR=1;sprungMass=1;fuel=0;ix=1;iy=1;iz=1;accLong=0;accLat=0;accUp=0;downF=0;downR=0;cdA=0;steerRoad=0;throttleApplied=0;brakeApplied=0;bottoming=!1;wallHit=!1;lastImpact=0;time=0;pvx=0;pvy=0;pvz=0;t=new Float64Array(3);constructor(t="Médio",e=60){const n=this.cfg;this.compound=t,this.aeroP={...n.aero},this.brakeBias=n.brakes.bias;const i=dr[t];this.corners=[0,1,2,3].map(h=>new wf(h,h<2?n.suspF:n.suspR,{...h<2?n.tireF:n.tireR,compound:i})),this.drivetrain=new bf(new Sf(n.engine),n.gearbox,n.diffR,n.suspR.wheelInertia),this.fuel=Ct(e,0,n.fuelCapacity)*n.fuelDensity;const s=2*n.suspF.unsprungMass+2*n.suspR.unsprungMass;this.sprungMass=n.massDry+this.fuel-s;const a=n.wheelbase*(1-n.weightFront),o=n.wheelbase*n.weightFront,c=n.massDry+n.fuelCapacity*.5*n.fuelDensity-s;for(const h of this.corners){const u=(h.front?n.trackF:n.trackR)/2,d=c*Ti*(h.front?n.weightFront:1-n.weightFront)/2,f=(d+h.susp.unsprungMass*Ti)/h.tireP.radialStiff,p=h.susp.travel*h.susp.staticFraction;h.mx=h.left?-u:u,h.my=h.tireP.radius-f-n.cgHeight+(h.susp.travel-p),h.mz=h.front?a:-o,h.preload=d/h.susp.spring-p,h.camber=(h.front?Bi.camberF:Bi.camberR)*bi,h.toe=(h.front?Bi.toeF:Bi.toeR)*bi,h.tire.pressureCold=h.front?Bi.pressureF:Bi.pressureR}const l=this.sprungMass/Math.max(1,n.massDry-s);this.ix=n.inertiaPitch*l,this.iy=n.inertiaYaw*l,this.iz=n.inertiaRoll*l}get forwardSpeed(){return this.vx*this.fx+this.vy*this.fy+this.vz*this.fz}get speed(){return Math.sqrt(this.vx*this.vx+this.vy*this.vy+this.vz*this.vz)}get yawRate(){return this.wx*this.ux+this.wy*this.uy+this.wz*this.uz}get sideSlip(){const t=this.forwardSpeed;return Math.abs(t)<3?0:Math.atan2(this.vx*this.rx+this.vy*this.ry+this.vz*this.rz,Math.abs(t))}get wheelbase(){return this.cfg.wheelbase}get rumoDianteiro(){const t=Math.max(3,Math.abs(this.forwardSpeed)),e=this.vx*this.rx+this.vy*this.ry+this.vz*this.rz;return Math.atan2(e+this.yawRate*this.cfg.wheelbase*(1-this.cfg.weightFront),t)}slipRatio(t){return this.corners[t].tire.slipRatio}slipAngle(t){return this.corners[t].tire.slipAngle}get litros(){return this.fuel/this.cfg.fuelDensity}get yaw(){return Math.atan2(this.fx,this.fz)}base(){const{qw:t,qx:e,qy:n,qz:i}=this;this.rx=1-2*(n*n+i*i),this.ry=2*(e*n+t*i),this.rz=2*(e*i-t*n),this.ux=2*(e*n-t*i),this.uy=1-2*(e*e+i*i),this.uz=2*(n*i+t*e),this.fx=2*(e*i+t*n),this.fy=2*(n*i-t*e),this.fz=1-2*(e*e+n*n)}place(t,e,n,i,s,a=!0){this.qw=Math.cos(n/2),this.qx=this.qz=0,this.qy=Math.sin(n/2),this.base(),this.x=t,this.y=this.cfg.cgHeight+.05,this.z=e,this.vx=this.vy=this.vz=this.wx=this.wy=this.wz=this.pvx=this.pvy=this.pvz=0;for(const c of this.corners)c.comp=c.susp.travel*c.susp.staticFraction,c.wheelVelUp=0,c.omega=0,a?c.tire.reset(c.tireP,i):c.tire.kappaT=c.tire.tanAlphaT=0,c.brake.disc=c.brake.pad=s,c.brake.pressure=0,c.hint=-1;this.steerRoad=0;const o=this.drivetrain.engine;o.omega=il(o.p.idleRpm),o.running=!0,a&&(o.coolant=80),this.drivetrain.reset()}lancar(t){this.vx=this.fx*t,this.vy=this.fy*t,this.vz=this.fz*t;for(const e of this.corners)e.omega=t/e.tireP.radius}invInertia(t,e,n){const i=(t*this.rx+e*this.ry+n*this.rz)/this.ix,s=(t*this.ux+e*this.uy+n*this.uz)/this.iy,a=(t*this.fx+e*this.fy+n*this.fz)/this.iz;this.t[0]=this.rx*i+this.ux*s+this.fx*a,this.t[1]=this.ry*i+this.uy*s+this.fy*a,this.t[2]=this.rz*i+this.uz*s+this.fz*a}applyImpulse(t,e,n,i,s,a){const o=1/this.sprungMass;this.vx+=i*o,this.vy+=s*o,this.vz+=a*o,this.invInertia(e*a-n*s,n*i-t*a,t*s-e*i),this.wx+=this.t[0],this.wy+=this.t[1],this.wz+=this.t[2]}effMass(t,e,n,i,s,a){this.invInertia(e*a-n*s,n*i-t*a,t*s-e*i);const[o,c,l]=[this.t[0],this.t[1],this.t[2]];return 1/(1/this.sprungMass+(c*n-l*e)*i+(l*t-o*n)*s+(o*e-c*t)*a)}step(t,e,n,i,s){this.time+=s;const a=this.cfg,o=this.corners,{rx:c,ry:l,rz:h,ux:u,uy:d,uz:f,fx:p,fy:v,fz:m}=this;let g=0,_=-Ti*this.sprungMass,y=0,M=0,T=0,S=0;const x=i??Af,b=x.airDensity,C=x.ambient,A=this.assists,P=this.forwardSpeed,I=this.speed,B=A.brakePedal(ve(t.brake),s),L=o[0].tireP.compound,k=1.95*L.muY/L.stiffY,V=A.steer(Ct(t.steer,-1,1),Math.abs(P),a.maxRoadWheel,k,this.rumoDianteiro);this.steerRoad=wi(this.steerRoad,V*a.maxRoadWheel,a.rackSpeed*s),this.throttleApplied=ve(t.throttle),this.brakeApplied=B,A.step(this,B,s);for(let Q=0;Q<4;Q++){const U=o[Q];U.rx=c*U.mx+u*U.my+p*U.mz,U.ry=l*U.mx+d*U.my+v*U.mz,U.rz=h*U.mx+f*U.my+m*U.mz,U.vmx=this.vx+this.wy*U.rz-this.wz*U.ry,U.vmy=this.vy+this.wz*U.rx-this.wx*U.rz,U.vmz=this.vz+this.wx*U.ry-this.wy*U.rx;const pt=U.compRate=U.wheelVelUp-(U.vmx*u+U.vmy*d+U.vmz*f),rt=U.susp,Rt=pt>0?pt<rt.knee?rt.bump*pt:rt.bump*rt.knee+rt.bumpFast*(pt-rt.knee):pt>-rt.knee?rt.rebound*pt:-rt.rebound*rt.knee+rt.reboundFast*(pt+rt.knee);let St=0;const Ht=rt.travel-rt.bumpStopGap;if(U.comp>Ht){const Xt=U.comp-Ht;St=rt.bumpStopRate*Xt*(1+Xt/rt.bumpStopGap*3)}U.comp<0&&(St=rt.bumpStopRate*U.comp*2),U.force=rt.spring*(U.comp+U.preload)+Rt+St}for(let Q=0;Q<4;Q+=2){const U=o[Q].susp.antiRoll*(o[Q].comp-o[Q+1].comp);o[Q].force+=U,o[Q+1].force-=U}for(let Q=0;Q<4;Q++){const U=o[Q],pt=U.tireP.radius,rt=U.left?1:-1;let Rt=0;if(Q<2&&(Rt=this.steerRoad,Math.abs(Rt)>1e-5)){const H=a.wheelbase/Math.tan(Math.abs(Rt)),W=Rt>0!==U.left,vt=Math.atan(a.wheelbase/(H+(W?-a.trackF/2:a.trackF/2)));Rt=Math.sign(Rt)*en(Math.abs(Rt),vt,a.ackermann)}Rt+=rt*U.toe,U.steer=Rt;const St=Math.cos(Rt),Ht=Math.sin(Rt),Xt=p*St+c*Ht,te=v*St+l*Ht,z=m*St+h*Ht,_e=rt*(U.camber+U.susp.camberGain*(U.comp-U.susp.travel*U.susp.staticFraction)),$t=Math.cos(_e),le=Math.sin(_e),gt=(c*St-p*Ht)*$t+u*le,be=(l*St-v*Ht)*$t+d*le,Gt=(h*St-m*Ht)*$t+f*le,Vt=U.susp.travel-U.comp,R=U.rx-u*Vt,E=U.ry-d*Vt,q=U.rz-f*Vt;U.hint=e.sample(this.x+R,this.z+q,U.hint,Ve);const ot=sl[Ve.kind];U.kind=Ve.kind,U.water=Ve.water,U.height=Ve.height;const{nx:et,ny:lt,nz:ut}=Ve,nt=(this.y+E-Ve.height)*lt,Z=U.tire,xt=Z.pressure/Math.max(1,U.tireP.pressureOptHot),D=pt-nt;let j=0;if(D>0){const H=-((U.vmx+u*U.compRate)*et+(U.vmy+d*U.compRate)*lt+(U.vmz+f*U.compRate)*ut);j=Math.max(0,U.tireP.radialStiff*(.45+.55*Ct(xt,.4,1.6))*D+U.tireP.radialDamp*H)}U.fz=j;const J=Math.max(Math.min(nt,pt),0),mt=R-et*J,dt=E-lt*J,ft=q-ut*J;U.cpx=this.x+mt,U.cpy=this.y+dt,U.cpz=this.z+ft;const Ut=et*Xt+lt*te+ut*z;let Yt=Xt-et*Ut,ct=te-lt*Ut,It=z-ut*Ut;const Jt=Math.sqrt(Yt*Yt+ct*ct+It*It)||1;Yt/=Jt,ct/=Jt,It/=Jt;const bt=lt*It-ut*ct,ue=ut*Yt-et*It,Le=et*ct-lt*Yt,rn=this.vx+this.wy*ft-this.wz*dt,Ii=this.vy+this.wz*mt-this.wx*ft,hi=this.vz+this.wx*dt-this.wy*mt,Ws=rn*Yt+Ii*ct+hi*It,Gr=rn*bt+Ii*ue+hi*Le,ji=-(gt*et+be*lt+Gt*ut),Nn=U.camberInward=-(U.left?ji:-ji),ts=Ve.water>0?Ts(5e-5,.0015,Ve.water):0;let qs=ot.gripDry*(1-(1-ot.gripWetSlick)*ts*U.tireP.compound.wetFactor);qs*=1+Ve.rubber*(.045-.11*ts),Z.compute(U.tireP,j,Ws,Gr,U.omega,ji,Nn,qs,Ve.water*ot.waterHold,s);let Di=Yt*Z.fx+bt*Z.fy,qn=ct*Z.fx+ue*Z.fy,Ni=It*Z.fx+Le*Z.fy;if(ot.deformationDrag>0&&j>0){const H=rn*et+Ii*lt+hi*ut,W=rn-et*H,vt=Ii-lt*H,At=hi-ut*H,_t=Math.sqrt(W*W+vt*vt+At*At);if(_t>.05){const Tt=-j*ot.deformationDrag*(1-Math.exp(-_t/2))/_t;Di+=W*Tt,qn+=vt*Tt,Ni+=At*Tt}}g+=Di,_+=qn,y+=Ni;const es=U.susp.rollCenter,ui=mt+et*es,Hr=dt+lt*es,Xs=ft+ut*es;M+=Hr*Ni-Xs*qn+et*Z.mz,T+=Xs*Di-ui*Ni+lt*Z.mz,S+=ui*qn-Hr*Di+ut*Z.mz;const Ui=j*(et*u+lt*d+ut*f),Xn=U.force;U.wheelVelUp+=((Ui-Xn)/U.susp.unsprungMass-Ti*d)*s;const Ys=et*j-u*Ui,Ks=lt*j-d*Ui,ns=ut*j-f*Ui;g+=Ys+u*Xn,_+=Ks+d*Xn,y+=ns+f*Xn,M+=dt*ns-ft*Ks+(U.ry*f-U.rz*d)*Xn,T+=ft*Ys-mt*ns+(U.rz*u-U.rx*f)*Xn,S+=mt*Ks-dt*Ys+(U.rx*d-U.ry*u)*Xn;const w=pt-Math.max(0,D)/3,O=ot.rollingResistance*(1+.25*(1/Math.max(.4,xt)-1)),Y=U.susp.wheelInertia;U.omega=wi(U.omega-Z.fx*w*s/Y,0,O*j*w*s/Y),Z.thermal(U.tireP,Nn,Ve.temperature,C,I,Ve.water,ot.heatContact,O*j*Math.abs(Ws),Math.max(0,U.brake.disc-250)*2,s),Z.wear(U.tireP,s),n&&j>0&&n.tireContact(Ve.distance,Ve.lateral,Ws,U.tireP.width,Z.slidePower,s)}const F=this.drivetrain,tt=A.absScale,G=tt[0]<.999||tt[1]<.999||tt[2]<.999||tt[3]<.999;F.declutchRequest=G||B>.6&&this.throttleApplied<.05,t.shiftUp&&F.requestShift(1),t.shiftDown&&F.requestShift(-1),F.autoShift(this.throttleApplied,B),F.wL=o[2].omega,F.wR=o[3].omega,F.step(this.throttleApplied,A.torqueCut,I,C,s),o[2].omega=F.wL,o[3].omega=F.wR;const K=a.brakes,$=B*K.pedalForce*K.pedalRatio/K.masterArea;for(let Q=0;Q<4;Q++){const U=o[Q],pt=Q<2,rt=$*(pt?this.brakeBias:1-this.brakeBias)*tt[Q]+A.escPressure[Q],Rt=rt<U.brake.pressure&&tt[Q]<.999?K.hydraulicLag*.2:K.hydraulicLag;U.brake.pressure+=(rt-U.brake.pressure)*Math.min(1,s/Rt);let St=U.brake.torque(K,pt);pt||(St+=K.handbrakeTorque*ve(t.handbrake));const Ht=U.susp.wheelInertia,Xt=U.omega;U.omega=wi(Xt,0,St*s/Ht);const te=Math.abs(Xt-U.omega)*Ht/s*Math.abs(U.omega+Xt)*.5;U.brake.thermal(K,pt,te,I,C,Bi.brakeDuct,s),U.spin+=U.omega*s}{const Q=this.aeroP,U=.5*b*P*P,pt=(Q.clA*Q.balance+Q.wingFront*Q.frontClPerStep)*Vl(this.rideHeight(!0),Q.refHeightF,Q),rt=(Q.clA*(1-Q.balance)+Q.wingRear*Q.rearClPerStep)*Vl(this.rideHeight(!1),Q.refHeightR,Q);this.cdA=(Q.cdA+Q.wingRear*Q.rearCdPerStep+Q.wingFront*Q.frontCdPerStep)*this.wakeDrag;const Rt=this.downF=U*pt*this.wakeDownF,St=this.downR=U*rt*this.wakeDownR,Ht=a.wheelbase*(1-a.weightFront),Xt=a.wheelbase*a.weightFront;g-=u*(Rt+St),_-=d*(Rt+St),y-=f*(Rt+St);const te=Ht*Rt-Xt*St;if(M+=c*te,T+=l*te,S+=h*te,I>.01){const z=-.5*b*I*this.cdA,_e=this.vx*z,$t=this.vy*z,le=this.vz*z,gt=Q.dragHeight-a.cgHeight;g+=_e,_+=$t,y+=le,M+=(d*le-f*$t)*gt,T+=(f*_e-u*le)*gt,S+=(u*$t-d*_e)*gt}}const at=s/this.sprungMass;this.vx+=g*at,this.vy+=_*at,this.vz+=y*at;let Mt=this.wx*c+this.wy*l+this.wz*h,X=this.wx*u+this.wy*d+this.wz*f,st=this.wx*p+this.wy*v+this.wz*m;const wt=Mt*this.ix,Nt=X*this.iy,yt=st*this.iz,Ot=X*yt-st*Nt,fe=st*wt-Mt*yt,zt=Mt*Nt-X*wt;Mt+=(M*c+T*l+S*h-Ot)/this.ix*s,X+=(M*u+T*d+S*f-fe)/this.iy*s,st+=(M*p+T*v+S*m-zt)/this.iz*s,this.wx=c*Mt+u*X+p*st,this.wy=l*Mt+d*X+v*st,this.wz=h*Mt+f*X+m*st,this.x+=this.vx*s,this.y+=this.vy*s,this.z+=this.vz*s,this.integrarRotacao(s);for(let Q=0;Q<4;Q++){const U=o[Q],pt=this.rx*U.mx+this.ux*U.my+this.fx*U.mz,rt=this.ry*U.mx+this.uy*U.my+this.fy*U.mz,Rt=this.rz*U.mx+this.uz*U.my+this.fz*U.mz,St=(this.vx+this.wy*Rt-this.wz*rt)*this.ux+(this.vy+this.wz*pt-this.wx*Rt)*this.uy+(this.vz+this.wx*rt-this.wy*pt)*this.uz;U.comp+=(U.wheelVelUp-St)*s,U.comp>U.susp.travel+.01&&(U.comp=U.susp.travel+.01,U.wheelVelUp=Math.min(U.wheelVelUp,St)),U.comp<-.02&&(U.comp=-.02,U.wheelVelUp=Math.max(U.wheelVelUp,St))}this.contatos(e),this.fuel=Math.max(0,this.fuel-F.engine.fuelRate*s),F.engine.semCombustivel=this.fuel<=0;const Zt=(this.vx-this.pvx)/s,Wt=(this.vy-this.pvy)/s,it=(this.vz-this.pvz)/s;this.pvx=this.vx,this.pvy=this.vy,this.pvz=this.vz,this.accLat=Zt*this.rx+Wt*this.ry+it*this.rz,this.accUp=Zt*this.ux+Wt*this.uy+it*this.uz,this.accLong=Zt*this.fx+Wt*this.fy+it*this.fz}integrarRotacao(t){const e=Math.sqrt(this.wx*this.wx+this.wy*this.wy+this.wz*this.wz),n=e*t;if(n>=1e-12){const i=Math.sin(n*.5)/e,s=Math.cos(n*.5),a=this.wx*i,o=this.wy*i,c=this.wz*i,{qw:l,qx:h,qy:u,qz:d}=this,f=s*l-a*h-o*u-c*d,p=s*h+a*l+o*d-c*u,v=s*u-a*d+o*l+c*h,m=s*d+a*u-o*h+c*l,g=Math.sqrt(f*f+p*p+v*v+m*m)||1;this.qw=f/g,this.qx=p/g,this.qy=v/g,this.qz=m/g}this.base()}rideHeight(t){const e=this.cfg,n=this.corners[t?0:2],i=this.corners[t?1:3],s=t?e.wheelbase*(1-e.weightFront):-e.wheelbase*e.weightFront;return this.y-this.uy*e.floorBelowCg+this.fy*s-.5*(n.height+i.height)}contatos(t){const e=this.cfg;this.bottoming=!1,this.wallHit=!1;let n=this.corners[0].hint;for(let i=0;i<6;i++){const s=e.halfWidth*Cf[i],a=ao[i]>0?e.front*ao[i]:e.rear*ao[i],o=-e.floorBelowCg,c=this.rx*s+this.ux*o+this.fx*a,l=this.ry*s+this.uy*o+this.fy*a,h=this.rz*s+this.uz*o+this.fz*a;if(this.y+l>Lf)continue;n=t.sample(this.x+c,this.z+h,n,Ve);const u=Ve.height-(this.y+l);if(u<=0)continue;this.bottoming=!0;const{nx:d,ny:f,nz:p}=Ve;this.x+=d*u*.5,this.y+=f*u*.5,this.z+=p*u*.5,this.impulsoContato(c-d*u*.5,l-f*u*.5,h-p*u*.5,d,f,p,0,.35)}if(this.rodasFora!==0)for(let i=0;i<6;i++){const s=e.halfWidth*Pf[i],a=Wl[i]>0?e.front:Wl[i]<0?-e.rear:0,o=this.rx*s+this.fx*a,c=this.ry*s+this.fy*a,l=this.rz*s+this.fz*a;if(n=t.muro(this.x+o,this.z+l,n,ro),ro.pen<=0)continue;this.wallHit=!0;const{pen:h,nx:u,nz:d}=ro;this.x+=u*h,this.z+=d*h;const f=this.impulsoContato(o-u*h,c,l-d*h,u,0,d,e.restitutionWall,e.frictionWall);f<0&&(this.lastImpact=Math.max(this.lastImpact,-f))}}impulsoContato(t,e,n,i,s,a,o,c){const l=this.vx+this.wy*n-this.wz*e,h=this.vy+this.wz*t-this.wx*n,u=this.vz+this.wx*e-this.wy*t,d=l*i+h*s+u*a;if(d>=0)return d;const f=this.effMass(t,e,n,i,s,a),p=-(1+o)*d*f,v=l-i*d,m=h-s*d,g=u-a*d,_=Math.sqrt(v*v+m*m+g*g),y=_>1e-4?-Math.min(c*p,_*f)/_:0;return this.applyImpulse(t,e,n,i*p+v*y,s*p+m*y,a*p+g*y),d}get rodasFora(){let t=0;for(const e of this.corners)e.kind>=Ia&&t++;return t}isFinite(){return Number.isFinite(this.x+this.y+this.z+this.vx+this.vy+this.vz+this.wx+this.wy+this.wz+this.corners[0].tire.fy+this.corners[3].omega)}assentar(t,e,n){const i=rl();i.brake=1;for(let s=0;s<480;s++)this.step(i,t,e,n,.0025)}}const Cf=[-.6,.6,-.7,.7,-.6,.6],ao=[.7,.7,0,0,-.7,-.7],Pf=[-1,1,-1,1,-1,1],Wl=[1,1,-1,-1,0,0],Lf=.06,pr=3,Ua=5,ql={Fácil:1.93,Normal:2.01,Difícil:2.13,Lenda:2.25},If=.28,Df=2.5,Nf=80/3.6,_s=.01,Yu=4,Uf=_s/Yu,fi=5.4,Ff={Fácil:.7,Normal:.78,Difícil:.87,Lenda:.96},Of=[0,.006,.012,.018],zf=[{nome:"Você",sigla:"VOC",cor:2059263},{nome:"Vermelho",sigla:"VER",cor:14163480},{nome:"Laranja",sigla:"LAR",cor:16742922},{nome:"Verde",sigla:"VDE",cor:825947},{nome:"Prata",sigla:"PRA",cor:12174028}];class Bf{constructor(t,e,n,i,s){this.indice=t,this.equipe=e,this.v=n,this.ia=i,this.ritmoBase=s,this.asaBase=n.aeroP.wingRear}cmd=rl();dica=-1;s=0;lat=0;dist=0;cruzou=0;voltas=[];inicioVolta=0;setor=0;inicioSetor=0;setores=[0,0,0];chegada=-1;detectado=-1;drsLiberado=!1;drsAberto=!1;asaBase;lado=0;defendeu=!1;parado=0;seco=-1;freando=0;vacuo=0;reacao=0;get volta(){return Math.max(1,Math.min(pr,this.cruzou))}get melhorVolta(){return this.voltas.length?Math.min(...this.voltas):1/0}get bateria(){const t=this.v.drivetrain.engine;return t.ersEnergy/t.p.ersCapacity}}const Xl=1.75;class kf{constructor(t,e,n={},i=1,s="Médio",a=Ua-1){this.pista=t,this.dificuldade=e,this.eventos=n,this.semente=i,this.gridJogador=a,qu.escala=Df,this.clima.ambient=26,this.cond=new uf(t.length,t.d.meia+t.d.zebra),this.cond.seedRubber(l=>t.ideal[t.indiceEm(l)],.6),this.cond.trackTemp=34,t.condicoes=this.cond;const o=pr*ql[e]+If;let c=0;for(let l=0;l<Ua;l++){const h=new Rf(s,o);h.drivetrain.auto=!0,h.assists.cfg=l===0?Wu:ff;const u=l===0?1:Ff[e]-Of[l-1],d=l===0?null:new Ta(t,dr[s].muY,h,u),f=new Bf(l,zf[l],h,d,u);c===a&&c++;const p=l===0?a:c++;f.reacao=.2+.16*kn(l,i,5);const v=t.pose(t.length-12-11*p,p%2===0?-2.4:2.4);h.place(v.x,v.z,v.yaw,88,300),h.assentar(t,this.cond,this.clima),this.carros.push(f)}for(const l of this.carros)this.medir(l);this.ordenar()}carros=[];clima=new hf;cond;ordem=[];fase="grid";tempo=0;luzes=0;espera=0;apaga=0;contatos=0;ultrapassagens=0;melhorSetor=[1/0,1/0,1/0];get jogador(){return this.carros[0]}posicao(t){return this.ordem.indexOf(t)+1}intervalo(t,e){const n=this.ordem[this.ordem.indexOf(t)-e];if(!n)return 1/0;const[i,s]=e===1?[t,n]:[n,t];return(s.dist-i.dist)/Math.max(20,i.v.forwardSpeed)}largar(){this.fase="luzes",this.luzes=0,this.espera=0,this.apaga=5+.6+1.6*kn(7,this.semente,9)}passo(t){this.fase==="luzes"&&(this.espera+=_s,this.luzes=Math.min(5,Math.floor(this.espera)),this.espera>=this.apaga&&(this.fase="corrida",this.luzes=0,this.tempo=0,this.eventos.largada?.()));const e=this.fase==="corrida"||this.fase==="fim";e&&(this.tempo+=_s),this.esteiras();for(const n of this.carros){const{v:i,ia:s}=n,a=n.indice===0&&t?null:s;a?(this.trafego(n,a),a.comando(i,n.cmd),n.chegada>=0&&(n.cmd.throttle=Math.min(n.cmd.throttle,.35)),this.drsAutomatico(n)):t&&Object.assign(n.cmd,t),(!e||a&&this.tempo<n.reacao)&&(n.cmd.throttle=0,n.cmd.brake=1,n.cmd.shiftUp=n.cmd.shiftDown=!1),n.drsAberto&&(i.brakeApplied>.05||!this.pista.naZonaDrs(n.s))&&this.abrirDrs(n,!1);for(let o=0;o<Yu;o++)i.step(n.cmd,this.pista,this.cond,this.clima,Uf),n.cmd.shiftUp=n.cmd.shiftDown=!1}this.cond.step(this.clima,_s);for(let n=0;n<this.carros.length;n++)for(let i=n+1;i<this.carros.length;i++)this.contato(this.carros[n],this.carros[i]);if(e){for(const n of this.carros)this.medir(n),n.freando+=(n.v.accLong-n.freando)*(_s/.15),n.seco<0&&n.v.fuel<=0&&(n.seco=this.tempo),(n.indice!==0||!t)&&this.resgatar(n);this.ordenar()}}esteiras(){for(const t of this.carros){let e=1,n=1,i=1;for(const s of this.carros){if(s===t)continue;const a=t.v.x-s.v.x,o=t.v.z-s.v.z,c=-(a*s.v.fx+o*s.v.fz);if(c<=0||c>95)continue;const l=Math.max(0,c-fi),h=Math.abs(a*s.v.rx+o*s.v.rz),u=ve(1-(h-(.9+.012*l))/1.4)*ve(s.v.forwardSpeed/30),d=1-.36*Math.exp(-l/24)*u;d>=e||(e=d,n=1-.3*Math.exp(-l/17)*u,i=1-.2*Math.exp(-l/17)*u)}t.v.wakeDrag=e,t.v.wakeDownF=n,t.v.wakeDownR=i,t.v.drivetrain.engine.coolingFactor=1-(1-e)*1.2,t.vacuo=1-e}}medir(t){const e=this.pista.length,n=this.pista.projetar(t.v.x,t.v.z,t.dica),i=t.dica<0;t.dica=n.i,t.lat=n.lat;const s=n.s;if(i){t.s=s,t.dist=s>e/2?s-e:s;return}let a=s-t.s;a<-e/2?a+=e:a>e/2&&(a-=e);for(const c of this.pista.zonasDrs)Gf(t.s,s,this.pista.volta(c.ini-60))&&this.detectar(t);const o=this.tempo;if(a>0&&t.s>e*.8&&s<e*.2)t.cruzou++,t.cruzou>1&&t.chegada<0&&(t.setores[2]=o-t.inicioSetor,t.voltas.push(o-t.inicioVolta),this.eventos.setor?.(t,2,t.setores[2]),this.eventos.volta?.(t,o-t.inicioVolta)),t.inicioVolta=t.inicioSetor=o,t.setor=0,t.cruzou===pr+1&&(t.chegada=o,this.ordenar(),this.eventos.chegada?.(t,this.posicao(t)),t.indice===0&&(this.fase="fim"));else if(a<0&&s>e*.8&&t.s<e*.2)t.cruzou--;else if(t.cruzou>0){const c=s<e/3?0:s<2*e/3?1:2;c===t.setor+1&&(t.setores[t.setor]=o-t.inicioSetor,this.eventos.setor?.(t,t.setor,o-t.inicioSetor),t.inicioSetor=o,t.setor=c)}t.s=s,t.dist+=a}setorRoxo(t,e){return e>=this.melhorSetor[t]?!1:(this.melhorSetor[t]=e,!0)}ordenar(){const t=this.posicao(this.jogador);this.ordem.length===0&&this.ordem.push(...this.carros),this.ordem.sort((n,i)=>n.chegada>=0&&i.chegada>=0?n.chegada-i.chegada:n.chegada>=0?-1:i.chegada>=0?1:i.dist-n.dist);const e=this.posicao(this.jogador);t>0&&e<t&&(this.ultrapassagens+=t-e)}detectar(t){t.detectado=this.tempo,t.drsLiberado=this.tempo>5&&this.carros.some(e=>e!==t&&e.detectado>=0&&this.tempo-e.detectado<1&&e.detectado<this.tempo)}podeDrs(t){return t.drsLiberado&&t.v.forwardSpeed>Nf&&this.pista.naZonaDrs(t.s)}abrirDrs(t,e){e&&!this.podeDrs(t)||(t.drsAberto=e,t.v.aeroP.wingRear=e?t.asaBase*.15-3.2:t.asaBase)}drsAutomatico(t){const e=this.podeDrs(t)&&t.cmd.brake<.05&&Math.abs(t.v.accLat)<9;e!==t.drsAberto&&this.abrirDrs(t,e)}proximaCurva(t){const e=this.pista;for(let n=0;n<420;n+=6){const i=e.kIdeal[e.idx(t+n)];if(Math.abs(i)>1/130)return{lado:Math.sign(i),dist:n*e.passo}}return{lado:0,dist:500}}trafego(t,e){const n=this.pista,{v:i}=t,s=n.d.meia-1.15,a=n.length,o=this.proximaCurva(t.dica);let c=null,l=60,h=null,u=40,d=1/0,f=-s,p=s;const v=Math.max(0,i.forwardSpeed);for(const A of this.carros){if(A===t)continue;let P=A.s-t.s;if(P>a/2?P-=a:P<-a/2&&(P+=a),Math.abs(A.lat)>n.d.meia+n.d.zebra+1)continue;const I=A.lat-t.lat,B=P-fi;P>0&&B<l&&(l=B,c=A),P<0&&-P-fi<u&&(u=-P-fi,h=A),Math.abs(P)<fi+1.5&&Math.abs(I)>1.2&&(I>0?p=Math.min(p,A.lat-2.45):f=Math.max(f,A.lat+2.45));const L=I>0?A.v.vx*i.rx+A.v.vz*i.rz<-.8:A.v.vx*i.rx+A.v.vz*i.rz>.8;if(P>0&&B<70&&Math.abs(I)<(L?3.2:2.15)){const V=o.dist<25+v*1.1?2.2:7-4.8*ve((-A.freando-2)/8),F=1.5+.04*v;d=Math.min(d,Math.max(0,A.v.forwardSpeed)+Math.sqrt(2*V*Math.max(0,B-F))-(B<F?1.5:0))}}if(o.lado!==0&&o.dist<25+v*.9)for(const A of this.carros){if(A===t)continue;let P=A.s-t.s;P>a/2?P-=a:P<-a/2&&(P+=a);const I=A.lat-t.lat;P>-2.6&&P<fi&&Math.sign(I)===o.lado&&Math.abs(I)>1.5&&Math.abs(I)<6&&(d=Math.min(d,Math.max(12,A.v.forwardSpeed-1.2)))}const m=n.ideal[t.dica];let g=e.latAlvo,_=0;const y=o.dist>60;if(c&&l<32){const A=v-c.v.forwardSpeed,P=l<1,I=25+v*.9,B=o.dist>I,L=P||B&&(t.lado!==0?A>-1.5:A>1.2&&l<A*2.6+4||l<8&&A>-.5);if(L||(t.lado=0),L){if(t.lado===0){const k=c.lat+s,V=s-c.lat,F=Math.min(k,5)+(o.lado<0?2.2:0),G=Math.min(V,5)+(o.lado>0?2.2:0)>F?1:-1;(G>0?V:k)>2.5&&(t.lado=G)}t.lado!==0&&(g=Ct(c.lat+t.lado*2.7,-s,s),_=1,Math.abs(g-c.lat)<2.2&&(t.lado=0))}}if((!c||l>38)&&(t.lado=0),y===!1&&o.dist<20&&(t.defendeu=!1),_===0&&h&&u<14&&o.dist>90&&o.dist<420&&h.v.forwardSpeed>v+1&&kn(t.indice,t.cruzou,this.semente)<.6){const A=o.lado*(s-2.2);(Math.abs(h.lat-A)>2.6||u>6)&&(g=A,_=.55,t.defendeu=!0)}const M=m+(g-m)*_;if(p<s||f>-s){f>p&&(f=p=(f+p)/2);const A=Ct(M,f,p);(A!==M||_>0)&&(g=A,_=1)}e.mistura===0&&_>0&&(e.latAlvo=Ct(t.lat,-s,s)),_>0&&(e.latAlvo=wi(e.latAlvo,g,.045)),e.mistura=wi(e.mistura,_,_>e.mistura?.03:.014),e.tetoVel=d,e.grip=Mf(i),e.aero=.5*(i.wakeDownF+i.wakeDownR);const T=this.intervalo(t,-1),S=this.intervalo(t,1),x=Number.isFinite(T)?Ct((T-1.2)*.02,0,.05):0,b=Number.isFinite(S)?Ct((S-1.5)*.01,0,.03):0,C=t.lado!==0&&t.lado===o.lado?.035:0;e.ritmo=Math.min(.985,t.ritmoBase*(1+b+C-x+.024*(kn(t.indice*31+t.cruzou,Math.floor(t.s/250),this.semente)-.5))),i.drivetrain.engine.mode=this.empenho(t,l,u,c,h,y)}voltasFaltando(t){return Math.max(0,pr-Math.max(0,t.dist)/this.pista.length)}sobraCombustivel(t){return t.v.litros-this.voltasFaltando(t)*ql[this.dificuldade]}conselho(t){const e=this.ordem.indexOf(t),n=this.ordem[e-1]??null,i=this.ordem[e+1]??null,s=n&&n.chegada<0?n.dist-t.dist-fi:1/0,a=i?t.dist-i.dist-fi:1/0;return this.empenho(t,s,a,n,i,this.proximaCurva(t.dica).dist>60)}empenho(t,e,n,i,s,a){const o=this.voltasFaltando(t),c=this.sobraCombustivel(t),l=Math.max(20,t.v.forwardSpeed),h=i!==null&&e/l<.9||s!==null&&n/l<.5,u=t.bateria,d=o<.5;return c<.02?Da:h&&a&&c>.05&&(u>.1||c>.12)||d&&u>.05&&c>.05?fr:u<.12&&!h?Da:Na}contato(t,e){const n=t.v,i=e.v,s=n.x-i.x,a=n.z-i.z;if(s*s+a*a>36)return;const o=1.85,c=n.fx*i.fx+n.fz*i.fz,l=s*n.fx+a*n.fz,h=s*i.fx+a*i.fz,u=1-c*c;let d=u>1e-6?Ct((c*h-l)/u,-o,o):0,f=Ct(c*d+h,-o,o);d=Ct(c*f-l,-o,o),f=Ct(c*d+h,-o,o);const p=s+n.fx*d-i.fx*f,v=a+n.fz*d-i.fz*f,m=Math.hypot(p,v);if(m>=Xl)return;const g=m>1e-6?p/m:n.rx,_=m>1e-6?v/m:n.rz,y=Xl-m;n.x+=g*y*.5,n.z+=_*y*.5,i.x-=g*y*.5,i.z-=_*y*.5;const M=n.fx*d-g*.87,T=n.fz*d-_*.87,S=i.fx*f+g*.87,x=i.fz*f+_*.87,b=n.vx+n.wy*T-(i.vx+i.wy*x),C=n.vz-n.wy*M-(i.vz-i.wy*S),A=b*g+C*_;if(A>=0)return;const P=1/n.sprungMass+1/i.sprungMass,I=1/1150,B=T*g-M*_,L=x*g-S*_,k=-1.15*A/(P+(B*B+L*L)*I),V=b-g*A,F=C-_*A,tt=Math.hypot(V,F),G=tt>1e-4?-Math.min(.3*k,tt/P)/tt:0,K=.35;n.applyImpulse(M*K,0,T*K,g*k+V*G,0,_*k+F*G),i.applyImpulse(S*K,0,x*K,-(g*k+V*G),0,-(_*k+F*G)),-A>.4&&(this.contatos++,this.eventos.contato?.(t,e,-A))}resgatar(t){const{v:e}=t,n=e.fx*this.pista.tx[t.dica]+e.fz*this.pista.tz[t.dica]<0,i=e.speed<6||Math.abs(t.lat)>this.pista.d.meia+this.pista.d.zebra&&e.speed<18||Math.abs(e.sideSlip)>1.2||n;t.parado=i&&this.tempo>5?t.parado+_s:0,!(e.isFinite()&&t.parado<2.5)&&this.recolocar(t,22)}recolocar(t,e=0){t.parado=0;let n=t.s;for(let a=0;a<6&&this.carros.some(c=>c!==t&&Math.abs((c.s-n+this.pista.length*1.5)%this.pista.length-this.pista.length/2)<12);a++)n-=14;const i=this.pista.indiceEm(n),s=this.pista.pose(n,this.pista.ideal[i]);if(t.v.place(s.x,s.z,s.yaw,88,t.v.corners[0].brake.disc||300,!Number.isFinite(t.v.corners[0].tire.tMid)),e>0){let a=0;for(let o=0;o<40;o++)a=Math.max(a,Math.abs(this.pista.kIdeal[this.pista.idx(i+o)]));t.v.lancar(Math.min(e,Math.sqrt(7/Math.max(a,.001)))),t.v.drivetrain.gear=2}t.dica=i,t.ia&&(t.ia.mistura=0,t.ia.tetoVel=1/0)}}const Gf=(r,t,e)=>r<=t?r<e&&t>=e&&t-r<100:r-t>100&&(r<e||t>=e);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const al="187",Hf=0,Yl=1,Vf=2,Ea=1,Wf=2,ar=3,oi=0,Ze=1,Te=2,Es=0,mr=1,ws=2,Kl=3,$l=4,ol=5,Ms=100,qf=101,Xf=102,Yf=103,Kf=104,rc=200,cl=201,Ku=202,$f=203,$u=204,ll=205,Zf=206,Jf=207,Qf=208,jf=209,tp=210,ep=211,np=212,ip=213,sp=214,ac=0,oc=1,cc=2,Tr=3,lc=4,hc=5,uc=6,dc=7,Zu=0,rp=1,ap=2,ii=0,Ju=1,Qu=2,ju=3,hl=4,td=5,ed=6,nd=7,Zl="attached",op="detached",id=300,Ps=301,Er=302,oo=303,co=304,ci=1e3,En=1001,Fa=1002,Fe=1003,sd=1004,or=1005,Ue=1006,wa=1007,wn=1008,cn=1009,rd=1010,ad=1011,wr=1012,ul=1013,Pn=1014,pn=1015,vn=1016,dl=1017,fl=1018,Ls=1020,od=35902,pl=35899,cd=1021,ml=1022,mn=1023,Ri=1026,Ei=1027,gl=1028,vl=1029,$i=1030,xl=1031,_l=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,fc=35840,pc=35841,mc=35842,gc=35843,vc=36196,xc=37492,_c=37496,Mc=37488,yc=37489,Oa=37490,Sc=37491,bc=37808,Tc=37809,Ec=37810,wc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Lc=37816,Ic=37817,Dc=37818,Nc=37819,Uc=37820,Fc=37821,Oc=36492,zc=36494,Bc=36495,kc=36283,Gc=36284,za=36285,Hc=36286,Ar=2300,Rr=2301,lo=2302,Jl=2303,Ql=2400,jl=2401,th=2402,cp=2500,lp=0,ld=1,Vc=2,hp=3200,Wc=0,up=1,bn="",ye="srgb",hn="srgb-linear",Ba="linear",pe="srgb",ho=7680,dp=7681,fp=5386,pp=514,mp=519,gp=512,vp=513,xp=514,Ml=515,_p=516,Mp=517,hd=518,ud=519,dd=35044,gr=35048,eh="300 es",An=2e3,Cr=2001;function yp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Sp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Pr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bp(){const r=Pr("canvas");return r.style.display="block",r}const nh={};function ka(...r){const t="THREE."+r.shift();console.log(t,...r)}function fd(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Bt(...r){r=fd(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Kt(...r){r=fd(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function As(...r){const t=r.join(" ");t in nh||(nh[t]=!0,Bt(...r))}function Tp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Ep={[ac]:ac,[cc]:uc,[lc]:lc,[Tr]:hc,[oc]:oc,[uc]:cc,[dc]:dc,[hc]:Tr};class Qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ih=1234567;const vr=Math.PI/180,Is=180/Math.PI;function Ln(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[r&255]+Ke[r>>8&255]+Ke[r>>16&255]+Ke[r>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function ne(r,t,e){return Math.max(t,Math.min(e,r))}function yl(r,t){return(r%t+t)%t}function wp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ap(r,t,e){return r!==t?(e-r)/(t-r):0}function xr(r,t,e){return(1-e)*r+e*t}function Rp(r,t,e,n){return xr(r,t,1-Math.exp(-e*n))}function Cp(r,t=1){return t-Math.abs(yl(r,t*2)-t)}function Pp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Lp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Ip(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Dp(r,t){return r+Math.random()*(t-r)}function Np(r){return r*(.5-Math.random())}function Up(r){r!==void 0&&(ih=r);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fp(r){return r*vr}function Op(r){return r*Is}function zp(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Bp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function pd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function kp(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),f=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*p,c*f,o*l);break;case"YXY":r.set(c*f,o*h,c*p,o*l);break;case"ZYZ":r.set(c*p,c*f,o*h,o*l);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $a(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sl(r,t){if(t.constructor===Float32Array)return r;const e=$a(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function bl(r,t){if(t.constructor===Float32Array)return r;const e=$a(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}const Gp={DEG2RAD:vr,RAD2DEG:Is,generateUUID:Ln,clamp:ne,euclideanModulo:yl,mapLinear:wp,inverseLerp:Ap,lerp:xr,damp:Rp,pingpong:Cp,smoothstep:Pp,smootherstep:Lp,randInt:Ip,randFloat:Dp,randFloatSpread:Np,seededRandom:Up,degToRad:Fp,radToDeg:Op,isPowerOfTwo:zp,ceilPowerOfTwo:Bp,floorPowerOfTwo:pd,setQuaternionFromProperEuler:kp,normalize:bl,denormalize:Sl};class ht{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(u!==v||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+v*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+v*o;const _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),f=c(i/2),p=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uo.copy(this).projectOnVector(t),this.sub(uo)}reflect(t){return this.sub(uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uo=new N,sh=new Oe;class jt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],_=i[1],y=i[4],M=i[7],T=i[2],S=i[5],x=i[8];return s[0]=a*v+o*_+c*T,s[3]=a*m+o*y+c*S,s[6]=a*g+o*M+c*x,s[1]=l*v+h*_+u*T,s[4]=l*m+h*y+u*S,s[7]=l*g+h*M+u*x,s[2]=d*v+f*_+p*T,s[5]=d*m+f*y+p*S,s[8]=d*g+f*M+p*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-o*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fo.makeScale(t,e)),this}rotate(t){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fo=new jt,rh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){const r={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pe&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bn?Ba:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[hn]:{primaries:t,whitePoint:n,transfer:Ba,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),r}const re=Hp();function si(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Rs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let is;class Vp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=Pr("canvas")),is.width=t.width,is.height=t.height;const i=is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=si(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wp=0;class Tl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Ln(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(po(i[a].image)):s.push(po(i[a]))}else s=po(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function po(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Vp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}let qp=0;const mo=new N;class Be extends Qi{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=En,i=En,s=Ue,a=wn,o=mn,c=cn,l=Be.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Ln(),this.name="",this.source=new Tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ci:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ci:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=id;Be.DEFAULT_ANISOTROPY=1;class ge{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(f+1)/2,T=(g+1)/2,S=(h+d)/4,x=(u+v)/4,b=(p+m)/4;return y>M&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=x/n):M>T?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=S/i,s=b/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=x/s,i=b/s),this.set(n,i,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xp extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Be({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Tl(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends Xp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class md extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yp extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class kt{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,o,c,l,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,u,d,f,p,v,m)}set(t,e,n,i,s,a,o,c,l,h,u,d,f,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/ss.setFromMatrixColumn(t,0).length(),s=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,p=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-v*l,e[9]=-o*c,e[2]=v-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d-v*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,p=o*h,v=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,$p)}lookAt(t,e,n){const i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),pi.crossVectors(n,an),pi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),pi.crossVectors(n,an)),pi.normalize(),qr.crossVectors(an,pi),i[0]=pi.x,i[4]=qr.x,i[8]=an.x,i[1]=pi.y,i[5]=qr.y,i[9]=an.y,i[2]=pi.z,i[6]=qr.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],M=n[11],T=n[15],S=i[0],x=i[4],b=i[8],C=i[12],A=i[1],P=i[5],I=i[9],B=i[13],L=i[2],k=i[6],V=i[10],F=i[14],tt=i[3],G=i[7],K=i[11],$=i[15];return s[0]=a*S+o*A+c*L+l*tt,s[4]=a*x+o*P+c*k+l*G,s[8]=a*b+o*I+c*V+l*K,s[12]=a*C+o*B+c*F+l*$,s[1]=h*S+u*A+d*L+f*tt,s[5]=h*x+u*P+d*k+f*G,s[9]=h*b+u*I+d*V+f*K,s[13]=h*C+u*B+d*F+f*$,s[2]=p*S+v*A+m*L+g*tt,s[6]=p*x+v*P+m*k+g*G,s[10]=p*b+v*I+m*V+g*K,s[14]=p*C+v*B+m*F+g*$,s[3]=_*S+y*A+M*L+T*tt,s[7]=_*x+y*P+M*k+T*G,s[11]=_*b+y*I+M*V+T*K,s[15]=_*C+y*B+M*F+T*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=c*f-l*d,y=o*f-l*u,M=o*d-c*u,T=a*f-l*h,S=a*d-c*h,x=a*u-o*h;return e*(v*_-m*y+g*M)-n*(p*_-m*T+g*S)+i*(p*y-v*T+g*x)-s*(p*M-v*S+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(s*h-o*c)+i*(s*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,y=e*c-i*a,M=e*l-s*a,T=n*c-i*o,S=n*l-s*o,x=i*l-s*c,b=h*v-u*p,C=h*m-d*p,A=h*g-f*p,P=u*m-d*v,I=u*g-f*v,B=d*g-f*m,L=_*B-y*I+M*P+T*A-S*C+x*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return t[0]=(o*B-c*I+l*P)*k,t[1]=(i*I-n*B-s*P)*k,t[2]=(v*x-m*S+g*T)*k,t[3]=(d*S-u*x-f*T)*k,t[4]=(c*A-a*B-l*C)*k,t[5]=(e*B-i*A+s*C)*k,t[6]=(m*M-p*x-g*y)*k,t[7]=(h*x-d*M+f*y)*k,t[8]=(a*I-o*A+l*b)*k,t[9]=(n*A-e*I-s*b)*k,t[10]=(p*S-v*M+g*_)*k,t[11]=(u*M-h*S-f*_)*k,t[12]=(o*C-a*P-c*b)*k,t[13]=(e*P-n*C+i*b)*k,t[14]=(v*y-p*T-m*_)*k,t[15]=(h*T-u*y+d*_)*k,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,p=s*u,v=a*h,m=a*u,g=o*u,_=c*l,y=c*h,M=c*u,T=n.x,S=n.y,x=n.z;return i[0]=(1-(v+g))*T,i[1]=(f+M)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(d+g))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(p+y)*x,i[9]=(m-_)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=ss.set(i[0],i[1],i[2]).length();const o=ss.set(i[4],i[5],i[6]).length(),c=ss.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Mn.copy(this);const l=1/a,h=1/o,u=1/c;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,s,a,o=An,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let p,v;if(c)p=s/(a-s),v=a*s/(a-s);else if(o===An)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Cr)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=An,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let p,v;if(c)p=1/(a-s),v=a/(a-s);else if(o===An)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===Cr)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new N,Mn=new kt,Kp=new N(0,0,0),$p=new N(1,1,1),pi=new N,qr=new N,an=new N,oh=new kt,ch=new Oe;class Hn{constructor(t=0,e=0,n=0,i=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zp=0;const lh=new N,rs=new Oe,Kn=new kt,Xr=new N,$s=new N,Jp=new N,Qp=new Oe,hh=new N(1,0,0),uh=new N(0,1,0),dh=new N(0,0,1),fh={type:"added"},jp={type:"removed"},as={type:"childadded",child:null},go={type:"childremoved",child:null};class Ee extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new N,e=new Hn,n=new Oe,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new jt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(hh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(dh,t)}translateOnAxis(t,e){return lh.copy(t).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt($s,Xr,this.up):Kn.lookAt(Xr,$s,this.up),this.quaternion.setFromRotationMatrix(Kn),i&&(Kn.extractRotation(i.matrixWorld),rs.setFromRotationMatrix(Kn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),as.child=t,this.dispatchEvent(as),as.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ee.DEFAULT_UP=new N(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gn extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tm={type:"move"};class vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function xo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=yl(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=xo(a,s,t+1/3),this.g=xo(a,s,t),this.b=xo(a,s,t-1/3)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e=ye){function n(s){s!==void 0&&parseFloat(s)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return re.workingToColorSpace($e.copy(this),t),Math.round(ne($e.r*255,0,255))*65536+Math.round(ne($e.g*255,0,255))*256+Math.round(ne($e.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace($e.copy(this),e);const n=$e.r,i=$e.g,s=$e.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=ye){re.workingToColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,i=$e.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Yr);const n=xr(mi.h,Yr.h,e),i=xr(mi.s,Yr.s,e),s=xr(mi.l,Yr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Dt;Dt.NAMES=vd;class El{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new El(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ga extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const yn=new N,$n=new N,_o=new N,Zn=new N,os=new N,cs=new N,ph=new N,Mo=new N,yo=new N,So=new N,bo=new ge,To=new ge,Eo=new ge;class Tn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),yn.subVectors(t,e),i.cross(yn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){yn.subVectors(i,e),$n.subVectors(n,e),_o.subVectors(t,e);const a=yn.dot(yn),o=yn.dot($n),c=yn.dot(_o),l=$n.dot($n),h=$n.dot(_o),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Zn.x),c.addScaledVector(a,Zn.y),c.addScaledVector(o,Zn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return bo.setScalar(0),To.setScalar(0),Eo.setScalar(0),bo.fromBufferAttribute(t,e),To.fromBufferAttribute(t,n),Eo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(bo,s.x),a.addScaledVector(To,s.y),a.addScaledVector(Eo,s.z),a}static isFrontFacing(t,e,n,i){return yn.subVectors(n,e),$n.subVectors(t,e),yn.cross($n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),yn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;os.subVectors(i,n),cs.subVectors(s,n),Mo.subVectors(t,n);const c=os.dot(Mo),l=cs.dot(Mo);if(c<=0&&l<=0)return e.copy(n);yo.subVectors(t,i);const h=os.dot(yo),u=cs.dot(yo);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(os,a);So.subVectors(t,s);const f=os.dot(So),p=cs.dot(So);if(p>=0&&f<=p)return e.copy(s);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(cs,o);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return ph.subVectors(s,i),o=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(ph,o);const g=1/(m+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(os,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Vn{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),$r.subVectors(this.max,Zs),ls.subVectors(t.a,Zs),hs.subVectors(t.b,Zs),us.subVectors(t.c,Zs),gi.subVectors(hs,ls),vi.subVectors(us,hs),ki.subVectors(ls,us);let e=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-ki.z,ki.y,gi.z,0,-gi.x,vi.z,0,-vi.x,ki.z,0,-ki.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-ki.y,ki.x,0];return!wo(e,ls,hs,us,$r)||(e=[1,0,0,0,1,0,0,0,1],!wo(e,ls,hs,us,$r))?!1:(Zr.crossVectors(gi,vi),e=[Zr.x,Zr.y,Zr.z],wo(e,ls,hs,us,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Jn=[new N,new N,new N,new N,new N,new N,new N,new N],Sn=new N,Kr=new Vn,ls=new N,hs=new N,us=new N,gi=new N,vi=new N,ki=new N,Zs=new N,$r=new N,Zr=new N,Gi=new N;function wo(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Gi.fromArray(r,s);const o=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ne=new N,Jr=new ht;let em=0;class ze extends Qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?$a(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):bl(t,this.array)}}class xd extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _d extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}const nm=new Vn,Js=new N,Ao=new N;class In{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Ao)),this.expandByPoint(Js.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let im=0;const dn=new kt,Ro=new Ee,ds=new N,on=new Vn,Qs=new Vn,We=new N;class xe extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?_d:xd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];on.setFromBufferAttribute(s),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(on.min,Qs.min),on.expandByPoint(We),We.addVectors(on.max,Qs.max),on.expandByPoint(We)):(on.expandByPoint(Qs.min),on.expandByPoint(Qs.max))}on.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)We.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(We));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)We.fromBufferAttribute(o,l),c&&(ds.fromBufferAttribute(t,l),We.add(ds)),i=Math.max(i,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,c[C]=new N;const h=new N,u=new N,d=new N,f=new ht,p=new ht,v=new ht,m=new N,g=new N;function _(C,A,P){l[C]=l[A]=l[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,P),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,A),v.fromBufferAttribute(s,P),u.sub(h),d.sub(h),p.sub(f),v.sub(f);const I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(I),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(I),o[C].add(m),o[A].add(m),o[P].add(m),c[C].add(g),c[A].add(g),c[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,A=y.length;C<A;++C){const P=y[C],I=P.start,B=P.count;for(let L=I,k=I+B;L<k;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new N,T=new N,S=new N,x=new N;function b(C){S.fromBufferAttribute(i,C),x.copy(S);const A=o[C];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),T.crossVectors(x,A);const I=T.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,A=n.count;C<A;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new N,s=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,p=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new ze(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dd,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=mh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=mh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function mh(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Ln()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const Qe=new N;class wl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?$a(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new wl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):bl(t,this.data.array)}}const Co=new N,rm=new N,am=new jt;class yi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Co.subVectors(n,e).cross(rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Co),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||am.getNormalMatrix(t),i=this.coplanarPoint(Co).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let om=0;class Gn extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=mr,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=ll,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Qn=new N,Po=new N,Qr=new N,jr=new N;class Za{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Po.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(Po);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Qr),o=jr.dot(this.direction),c=-jr.dot(Qr),l=jr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=s*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Po).addScaledVector(Qr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,i,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(c),T=Math.abs(l),S=Math.abs(h);let x,b,C,A,P,I,B,L,k,V,F,tt;if(M>=T&&M>=S?(C=c,I=u,k=p,tt=g,c>=0?(x=l,b=h,A=d,P=f,B=v,L=m,V=_,F=y):(x=h,b=l,A=f,P=d,B=m,L=v,V=y,F=_)):T>=S?(C=l,I=d,k=v,tt=_,l>=0?(x=h,b=c,A=f,P=u,B=m,L=p,V=y,F=g):(x=c,b=h,A=u,P=f,B=p,L=m,V=g,F=y)):(C=h,I=f,k=m,tt=y,h>=0?(x=c,b=l,A=u,P=d,B=p,L=v,V=g,F=_):(x=l,b=c,A=d,P=u,B=v,L=p,V=_,F=g)),C===0)return null;const G=x/C,K=b/C,$=1/C,at=A-G*I,Mt=P-K*I,X=B-G*k,st=L-K*k,wt=V-G*tt,Nt=F-K*tt,yt=wt*st-Nt*X,Ot=at*Nt-Mt*wt,fe=X*Mt-st*at;if(i){if(yt<0||Ot<0||fe<0)return null}else if((yt<0||Ot<0||fe<0)&&(yt>0||Ot>0||fe>0))return null;const zt=yt+Ot+fe;if(zt===0)return null;const Zt=$*(yt*I+Ot*k+fe*tt);return(zt>0?Zt<0:Zt>0)?null:this.at(Zt/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gh=new kt,Hi=new Za,ta=new In,vh=new N,ea=new N,na=new N,ia=new N,Lo=new N,sa=new N,xh=new N,ra=new N;class se extends Ee{constructor(t=new xe,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){sa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(Lo.fromBufferAttribute(u,t),a?sa.addScaledVector(Lo,h):sa.addScaledVector(Lo.sub(e),h))}e.add(sa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),Hi.copy(t.ray).recast(t.near),!(ta.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ta,vh)===null||Hi.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(gh.copy(s).invert(),Hi.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=y;M<T;M+=3){const S=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);i=aa(this,g,t,n,l,h,u,S,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const _=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);i=aa(this,a,t,n,l,h,u,_,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=y;M<T;M+=3){const S=M,x=M+1,b=M+2;i=aa(this,g,t,n,l,h,u,S,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const _=m,y=m+1,M=m+2;i=aa(this,a,t,n,l,h,u,_,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function cm(r,t,e,n,i,s,a,o){let c;if(t.side===Ze?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===oi,o),c===null)return null;ra.copy(o),ra.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(ra);return l<e.near||l>e.far?null:{distance:l,point:ra.clone(),object:r}}function aa(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,ea),r.getVertexPosition(c,na),r.getVertexPosition(l,ia);const h=cm(r,t,e,n,ea,na,ia,xh);if(h){const u=new N;Tn.getBarycoord(xh,ea,na,ia,u),i&&(h.uv=Tn.getInterpolatedAttribute(i,o,c,l,u,new ht)),s&&(h.uv1=Tn.getInterpolatedAttribute(s,o,c,l,u,new ht)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new N,materialIndex:0};Tn.getNormal(ea,na,ia,d.normal),h.face=d,h.barycoord=u}return h}const js=new ge,_h=new ge,Mh=new ge,lm=new ge,yh=new kt,oa=new N,Io=new In,Sh=new kt,Do=new Za;class hm extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,oa),this.boundingBox.expandByPoint(oa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,oa),this.boundingSphere.expandByPoint(oa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(i),t.ray.intersectsSphere(Io)!==!1&&(Sh.copy(i).invert(),Do.copy(t.ray).applyMatrix4(Sh),!(this.boundingBox!==null&&Do.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Do)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ge,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===op?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;_h.fromBufferAttribute(i.attributes.skinIndex,t),Mh.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(js.copy(e),e.set(0,0,0,0)):(js.set(e.x,e.y,e.z,1),e.set(0,0,0)),js.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const a=Mh.getComponent(s);if(a!==0){const o=_h.getComponent(s);yh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(lm.copy(js).applyMatrix4(yh),a)}}return e.isVector4&&(e.w=js.w),e.applyMatrix4(this.bindMatrixInverse)}}class Md extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Al extends Be{constructor(t=null,e=1,n=1,i,s,a,o,c,l=Fe,h=Fe,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bh=new kt,um=new kt;class Rl{constructor(t=[],e=[]){this.uuid=Ln(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:um;bh.multiplyMatrices(o,e[s]),bh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Rl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Al(e,t,t,mn,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(Bt("Skeleton: No bone found with UUID:",s),a=new Md),this.bones.push(a),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class tn extends ze{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const fs=new kt,Th=new kt,ca=[],Eh=new Vn,dm=new kt,tr=new se,er=new In;class ri extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Eh.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(Eh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),er.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,fs),Th.multiplyMatrices(n,fs),tr.matrixWorld=Th,tr.raycast(t,ca);for(let a=0,o=ca.length;a<o;a++){const c=ca[a];c.instanceId=s,c.object=this,e.push(c)}ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Al(new Float32Array(i*this.count),i,this.count,gl,pn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vi=new In,fm=new ht(.5,.5),la=new N;class Lr{constructor(t=new yi,e=new yi,n=new yi,i=new yi,s=new yi,a=new yi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],v=s[9],m=s[10],g=s[11],_=s[12],y=s[13],M=s[14],T=s[15];if(i[0].setComponents(l-a,f-h,g-p,T-_).normalize(),i[1].setComponents(l+a,f+h,g+p,T+_).normalize(),i[2].setComponents(l+o,f+u,g+v,T+y).normalize(),i[3].setComponents(l-o,f-u,g-v,T-y).normalize(),n)i[4].setComponents(c,d,m,M).normalize(),i[5].setComponents(l-c,f-d,g-m,T-M).normalize();else if(i[4].setComponents(l-c,f-d,g-m,T-M).normalize(),e===An)i[5].setComponents(l+c,f+d,g+m,T+M).normalize();else if(e===Cr)i[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);const e=fm.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(la.x=i.normal.x>0?t.max.x:t.min.x,la.y=i.normal.y>0?t.max.y:t.min.y,la.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wh=new kt;class Cl{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const s=e[i];wh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Lr),n[i].setFromProjectionMatrix(wh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Lr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Cl().copy(this)}}class yd extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ha=new N,Va=new N,Ah=new kt,nr=new Za,ha=new In,No=new N,Rh=new N;class Pl extends Ee{constructor(t=new xe,e=new yd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ha.fromBufferAttribute(e,i-1),Va.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ha.distanceTo(Va);t.setAttribute("lineDistance",new qt(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(i),ha.radius+=s,t.ray.intersectsSphere(ha)===!1)return;Ah.copy(i).invert(),nr.copy(t.ray).applyMatrix4(Ah);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=l){const g=h.getX(v),_=h.getX(v+1),y=ua(this,t,nr,c,g,_,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=ua(this,t,nr,c,v,m,p-1);g&&e.push(g)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=l){const g=ua(this,t,nr,c,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=ua(this,t,nr,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ua(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(Ha.fromBufferAttribute(o,i),Va.fromBufferAttribute(o,s),e.distanceSqToSegment(Ha,Va,No,Rh)>n)return;No.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(No);if(!(l<t.near||l>t.far))return{distance:l,point:Rh.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Ch=new N,Ph=new N;class pm extends Pl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Ch.fromBufferAttribute(e,i),Ph.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ch.distanceTo(Ph);t.setAttribute("lineDistance",new qt(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mm extends Pl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Sd extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lh=new kt,qc=new Za,da=new In,fa=new N;class bd extends Ee{constructor(t=new xe,e=new Sd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(i),da.radius+=s,t.ray.intersectsSphere(da)===!1)return;Lh.copy(i).invert(),qc.copy(t.ray).applyMatrix4(Lh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,v=f;p<v;p++){const m=l.getX(p);fa.fromBufferAttribute(u,m),Ih(fa,m,c,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)fa.fromBufferAttribute(u,p),Ih(fa,p,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ih(r,t,e,n,i,s,a){const o=qc.distanceSqToPoint(r);if(o<e){const c=new N;qc.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Td extends Be{constructor(t=[],e=Ps,n,i,s,a,o,c,l,h){super(t,e,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xn extends Be{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zi extends Be{constructor(t,e,n=Pn,i,s,a,o=Fe,c=Fe,l,h=Ri,u=1){if(h!==Ri&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Ed extends Zi{constructor(t,e=Pn,n=Ps,i,s,a=Fe,o=Fe,c,l=Ri){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class wd extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class li extends xe{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function p(v,m,g,_,y,M,T,S,x,b,C){const A=M/x,P=T/b,I=M/2,B=T/2,L=S/2,k=x+1,V=b+1;let F=0,tt=0;const G=new N;for(let K=0;K<V;K++){const $=K*P-B;for(let at=0;at<k;at++){const Mt=at*A-I;G[v]=Mt*_,G[m]=$*y,G[g]=L,l.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(at/x),u.push(1-K/b),F+=1}}for(let K=0;K<b;K++)for(let $=0;$<x;$++){const at=d+$+k*K,Mt=d+$+k*(K+1),X=d+($+1)+k*(K+1),st=d+($+1)+k*K;c.push(at,Mt,st),c.push(Mt,X,st),tt+=6}o.addGroup(f,tt,C),f+=tt,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ll extends xe{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+s,v=i+1,m=new N,g=new N;for(let _=0;_<=p;_++){let y=0,M=0,T=0,S=0;if(_<=n){const C=_/n,A=C*Math.PI/2;M=-h-t*Math.cos(A),T=t*Math.sin(A),S=-t*Math.cos(A),y=C*u}else if(_<=n+s){const C=(_-n)/s;M=-h+C*e,T=t,S=0,y=u+C*d}else{const C=(_-n-s)/n,A=C*Math.PI/2;M=h+t*Math.sin(A),T=t*Math.cos(A),S=t*Math.sin(A),y=u+d+C*u}const x=Math.max(0,Math.min(1,y/f));let b=0;_===0?b=.5/i:_===p&&(b=-.5/i);for(let C=0;C<=i;C++){const A=C/i,P=A*Math.PI*2,I=Math.sin(P),B=Math.cos(P);g.x=-T*B,g.y=M,g.z=T*I,o.push(g.x,g.y,g.z),m.set(-T*B,S,T*I),m.normalize(),c.push(m.x,m.y,m.z),l.push(A+b,x)}if(_>0){const C=(_-1)*v;for(let A=0;A<i;A++){const P=C+A,I=C+A+1,B=_*v+A,L=_*v+A+1;a.push(P,I,B),a.push(I,L,B)}}}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ll(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ds extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],c=[],l=new N,h=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ai extends xe{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let p=0;const v=[],m=n/2;let g=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function _(){const M=new N,T=new N;let S=0;const x=(e-t)/n;for(let b=0;b<=s;b++){const C=[],A=b/s,P=A*(e-t)+t;for(let I=0;I<=i;I++){const B=I/i,L=B*c+o,k=Math.sin(L),V=Math.cos(L);T.x=P*k,T.y=-A*n+m,T.z=P*V,u.push(T.x,T.y,T.z),M.set(k,x,V).normalize(),d.push(M.x,M.y,M.z),f.push(B,1-A),C.push(p++)}v.push(C)}for(let b=0;b<i;b++)for(let C=0;C<s;C++){const A=v[C][b],P=v[C+1][b],I=v[C+1][b+1],B=v[C][b+1];(t>0||C!==0)&&(h.push(A,P,B),S+=3),(e>0||C!==s-1)&&(h.push(P,I,B),S+=3)}l.addGroup(g,S,0),g+=S}function y(M){const T=p,S=new ht,x=new N;let b=0;const C=M===!0?t:e,A=M===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;const P=p;for(let I=0;I<=i;I++){const L=I/i*c+o,k=Math.cos(L),V=Math.sin(L);x.x=C*V,x.y=m*A,x.z=C*k,u.push(x.x,x.y,x.z),d.push(0,A,0),S.x=k*.5+.5,S.y=V*.5*A+.5,f.push(S.x,S.y),p++}for(let I=0;I<i;I++){const B=T+I,L=P+I;M===!0?h.push(L,L+1,B):h.push(L+1,L,B),b+=3}l.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),c=e||(a.isVector2?new ht:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,i=[],s=[],a=[],o=new N,c=new kt;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new N)}s[0]=new N,a[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ne(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ne(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Il extends Wn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gm extends Il{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Dl(){let r=0,t=0,e=0,n=0;function i(s,a,o,c){r=s,t=o,e=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const Dh=new N,Nh=new N,Uo=new Dl,Fo=new Dl,Oo=new Dl;class vm extends Wn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%s]:(Nh.subVectors(i[0],i[1]).add(i[0]),l=Nh);const u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Dh.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Dh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Uo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,v,m),Fo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,v,m),Oo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Uo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Fo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Oo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Uo.calc(c),Fo.calc(c),Oo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uh(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,c=r*o;return(2*e-2*n+s+a)*c+(-3*e+3*n-2*s-a)*o+s*r+e}function xm(r,t){const e=1-r;return e*e*t}function _m(r,t){return 2*(1-r)*r*t}function Mm(r,t){return r*r*t}function _r(r,t,e,n){return xm(r,t)+_m(r,e)+Mm(r,n)}function ym(r,t){const e=1-r;return e*e*e*t}function Sm(r,t){const e=1-r;return 3*e*e*r*t}function bm(r,t){return 3*(1-r)*r*r*t}function Tm(r,t){return r*r*r*t}function Mr(r,t,e,n,i){return ym(r,t)+Sm(r,e)+bm(r,n)+Tm(r,i)}class Ad extends Wn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Mr(t,i.x,s.x,a.x,o.x),Mr(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Em extends Wn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Mr(t,i.x,s.x,a.x,o.x),Mr(t,i.y,s.y,a.y,o.y),Mr(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rd extends Wn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wm extends Wn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cd extends Wn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(_r(t,i.x,s.x,a.x),_r(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Am extends Wn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(_r(t,i.x,s.x,a.x),_r(t,i.y,s.y,a.y),_r(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pd extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Uh(o,c.x,l.x,h.x,u.x),Uh(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var Xc=Object.freeze({__proto__:null,ArcCurve:gm,CatmullRomCurve3:vm,CubicBezierCurve:Ad,CubicBezierCurve3:Em,EllipseCurve:Il,LineCurve:Rd,LineCurve3:wm,QuadraticBezierCurve:Cd,QuadraticBezierCurve3:Am,SplineCurve:Pd});class Rm extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Xc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Fh extends Rm{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Rd(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Cd(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const o=new Ad(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Pd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,a,o,c),this}absellipse(t,e,n,i,s,a,o,c){const l=new Il(t,e,n,i,s,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ja extends Fh{constructor(t){super(t),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Fh().fromJSON(i))}return this}}function Cm(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Ld(r,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=Nm(r,t,s,e)),r.length>80*e){o=r[0],c=r[1];let h=o,u=c;for(let d=e;d<i;d+=e){const f=r[d],p=r[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ir(s,a,e,o,c,l,0),a}function Ld(r,t,e,n,i){let s;if(i===qm(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=Oh(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Oh(a/n|0,r[a],r[a+1],s);return s&&Ns(s,s.next)&&(Nr(s),s=s.next),s}function Ji(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Ns(e,e.next)||Re(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(r,t,e,n,i,s,a){if(!r)return;!a&&s&&Bm(r,n,i,s);let o=r;for(;r.prev!==r.next;){const c=r.prev,l=r.next;if(s?Lm(r,n,i,s):Pm(r)){t.push(c.i,r.i,l.i),Nr(r),r=l.next,o=l.next;continue}if(r=l,r===o){a?a===1?(r=Im(Ji(r),t),Ir(r,t,e,n,i,s,2)):a===2&&Dm(r,t,e,n,i,s):Ir(Ji(r),t,e,n,i,s,1);break}}}function Pm(r){const t=r.prev,e=r,n=r.next;if(Re(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(i,s,a),u=Math.min(o,c,l),d=Math.max(i,s,a),f=Math.max(o,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&cr(i,o,s,c,a,l,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lm(r,t,e,n){const i=r.prev,s=r,a=r.next;if(Re(i,s,a)>=0)return!1;const o=i.x,c=s.x,l=a.x,h=i.y,u=s.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),v=Math.max(o,c,l),m=Math.max(h,u,d),g=Yc(f,p,t,e,n),_=Yc(v,m,t,e,n);let y=r.prevZ,M=r.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&cr(o,h,c,u,l,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&cr(o,h,c,u,l,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&cr(o,h,c,u,l,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&cr(o,h,c,u,l,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Im(r,t){let e=r;do{const n=e.prev,i=e.next.next;!Ns(n,i)&&Dd(n,e,e.next,i)&&Dr(n,i)&&Dr(i,n)&&(t.push(n.i,e.i,i.i),Nr(e),Nr(e.next),e=r=i),e=e.next}while(e!==r);return Ji(e)}function Dm(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hm(a,o)){let c=Nd(a,o);a=Ji(a,a.next),c=Ji(c,c.next),Ir(a,t,e,n,i,s,0),Ir(c,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function Nm(r,t,e,n){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*n,c=s<a-1?t[s+1]*n:r.length,l=Ld(r,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Gm(l))}i.sort(Um);for(let s=0;s<i.length;s++)e=Fm(i[s],e);return e}function Um(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Fm(r,t){const e=Om(r,t);if(!e)return t;const n=Nd(e,r);return Ji(n,n.next),Ji(e,e.next)}function Om(r,t){let e=t;const n=r.x,i=r.y;let s=-1/0,a;if(Ns(r,e))return e;do{if(Ns(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Id(i<l?n:s,i,c,l,i<l?s:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Dr(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&zm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function zm(r,t){return Re(r.prev,r,t.prev)<0&&Re(t.next,r,r.next)<0}function Bm(r,t,e,n){let i=r;do i.z===0&&(i.z=Yc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,km(i)}function km(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function Yc(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Gm(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Id(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function cr(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&Id(r,t,e,n,i,s,a,o)}function Hm(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Vm(r,t)&&(Dr(r,t)&&Dr(t,r)&&Wm(r,t)&&(Re(r.prev,r,t.prev)||Re(r,t.prev,t))||Ns(r,t)&&Re(r.prev,r,r.next)>0&&Re(t.prev,t,t.next)>0)}function Re(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Ns(r,t){return r.x===t.x&&r.y===t.y}function Dd(r,t,e,n){const i=ma(Re(r,t,e)),s=ma(Re(r,t,n)),a=ma(Re(e,n,r)),o=ma(Re(e,n,t));return!!(i!==s&&a!==o||i===0&&pa(r,e,t)||s===0&&pa(r,n,t)||a===0&&pa(e,r,n)||o===0&&pa(e,t,n))}function pa(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ma(r){return r>0?1:r<0?-1:0}function Vm(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Dd(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Dr(r,t){return Re(r.prev,r,r.next)<0?Re(r,t,r.next)>=0&&Re(r,r.prev,t)>=0:Re(r,t,r.prev)<0||Re(r,r.next,t)<0}function Wm(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Nd(r,t){const e=Kc(r.i,r.x,r.y),n=Kc(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Oh(r,t,e,n){const i=Kc(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Nr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Kc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qm(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class Xm{static triangulate(t,e,n=2){return Cm(t,e,n)}}class ti{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return ti.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];zh(t),Bh(n,t);let a=t.length;e.forEach(zh);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Bh(n,e[c]);const o=Xm.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function zh(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Bh(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class Nl extends xe{constructor(t=new Ja([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new qt(i,3)),this.setAttribute("uv",new qt(s,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ym;let y,M=!1,T,S,x,b;if(g){y=g.getSpacedPoints(h),M=!0,d=!1;const it=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,it),S=new N,x=new N,b=new N}d||(m=0,f=0,p=0,v=0);const C=o.extractPoints(l);let A=C.shape;const P=C.holes;if(!ti.isClockWise(A)){A=A.reverse();for(let it=0,Q=P.length;it<Q;it++){const U=P[it];ti.isClockWise(U)&&(P[it]=U.reverse())}}function B(it){const U=10000000000000001e-36;let pt=it[0];for(let rt=1;rt<=it.length;rt++){const Rt=rt%it.length,St=it[Rt],Ht=St.x-pt.x,Xt=St.y-pt.y,te=Ht*Ht+Xt*Xt,z=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(pt.x),Math.abs(pt.y)),_e=U*z*z;if(te<=_e){it.splice(Rt,1),rt--;continue}pt=St}}B(A),P.forEach(B);const L=P.length,k=A;for(let it=0;it<L;it++){const Q=P[it];A=A.concat(Q)}function V(it,Q,U){return Q||Kt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Q,U)}const F=A.length;function tt(it,Q,U){let pt,rt,Rt;const St=it.x-Q.x,Ht=it.y-Q.y,Xt=U.x-it.x,te=U.y-it.y,z=St*St+Ht*Ht,_e=St*te-Ht*Xt;if(Math.abs(_e)>Number.EPSILON){const $t=Math.sqrt(z),le=Math.sqrt(Xt*Xt+te*te),gt=Q.x-Ht/$t,be=Q.y+St/$t,Gt=U.x-te/le,Vt=U.y+Xt/le,R=((Gt-gt)*te-(Vt-be)*Xt)/(St*te-Ht*Xt);pt=gt+St*R-it.x,rt=be+Ht*R-it.y;const E=pt*pt+rt*rt;if(E<=2)return new ht(pt,rt);Rt=Math.sqrt(E/2)}else{let $t=!1;St>Number.EPSILON?Xt>Number.EPSILON&&($t=!0):St<-Number.EPSILON?Xt<-Number.EPSILON&&($t=!0):Math.sign(Ht)===Math.sign(te)&&($t=!0),$t?(pt=-Ht,rt=St,Rt=Math.sqrt(z)):(pt=St,rt=Ht,Rt=Math.sqrt(z/2))}return new ht(pt/Rt,rt/Rt)}const G=[];for(let it=0,Q=k.length,U=Q-1,pt=it+1;it<Q;it++,U++,pt++)U===Q&&(U=0),pt===Q&&(pt=0),G[it]=tt(k[it],k[U],k[pt]);const K=[];let $,at=G.concat();for(let it=0,Q=L;it<Q;it++){const U=P[it];$=[];for(let pt=0,rt=U.length,Rt=rt-1,St=pt+1;pt<rt;pt++,Rt++,St++)Rt===rt&&(Rt=0),St===rt&&(St=0),$[pt]=tt(U[pt],U[Rt],U[St]);K.push($),at=at.concat($)}let Mt;if(m===0)Mt=ti.triangulateShape(k,P);else{const it=[],Q=[];for(let U=0;U<m;U++){const pt=U/m,rt=f*Math.cos(pt*Math.PI/2),Rt=p*Math.sin(pt*Math.PI/2)+v;for(let St=0,Ht=k.length;St<Ht;St++){const Xt=V(k[St],G[St],Rt);Ot(Xt.x,Xt.y,-rt),pt===0&&it.push(Xt)}for(let St=0,Ht=L;St<Ht;St++){const Xt=P[St];$=K[St];const te=[];for(let z=0,_e=Xt.length;z<_e;z++){const $t=V(Xt[z],$[z],Rt);Ot($t.x,$t.y,-rt),pt===0&&te.push($t)}pt===0&&Q.push(te)}}Mt=ti.triangulateShape(it,Q)}const X=Mt.length,st=p+v;for(let it=0;it<F;it++){const Q=d?V(A[it],at[it],st):A[it];M?(x.copy(T.normals[0]).multiplyScalar(Q.x),S.copy(T.binormals[0]).multiplyScalar(Q.y),b.copy(y[0]).add(x).add(S),Ot(b.x,b.y,b.z)):Ot(Q.x,Q.y,0)}for(let it=1;it<=h;it++)for(let Q=0;Q<F;Q++){const U=d?V(A[Q],at[Q],st):A[Q];M?(x.copy(T.normals[it]).multiplyScalar(U.x),S.copy(T.binormals[it]).multiplyScalar(U.y),b.copy(y[it]).add(x).add(S),Ot(b.x,b.y,b.z)):Ot(U.x,U.y,u/h*it)}for(let it=m-1;it>=0;it--){const Q=it/m,U=f*Math.cos(Q*Math.PI/2),pt=p*Math.sin(Q*Math.PI/2)+v;for(let rt=0,Rt=k.length;rt<Rt;rt++){const St=V(k[rt],G[rt],pt);Ot(St.x,St.y,u+U)}for(let rt=0,Rt=P.length;rt<Rt;rt++){const St=P[rt];$=K[rt];for(let Ht=0,Xt=St.length;Ht<Xt;Ht++){const te=V(St[Ht],$[Ht],pt);M?Ot(te.x,te.y+y[h-1].y,y[h-1].x+U):Ot(te.x,te.y,u+U)}}}wt(),Nt();function wt(){const it=i.length/3;if(d){let Q=0,U=F*Q;for(let pt=0;pt<X;pt++){const rt=Mt[pt];fe(rt[2]+U,rt[1]+U,rt[0]+U)}Q=h+m*2,U=F*Q;for(let pt=0;pt<X;pt++){const rt=Mt[pt];fe(rt[0]+U,rt[1]+U,rt[2]+U)}}else{for(let Q=0;Q<X;Q++){const U=Mt[Q];fe(U[2],U[1],U[0])}for(let Q=0;Q<X;Q++){const U=Mt[Q];fe(U[0]+F*h,U[1]+F*h,U[2]+F*h)}}n.addGroup(it,i.length/3-it,0)}function Nt(){const it=i.length/3;let Q=0;yt(k,Q),Q+=k.length;for(let U=0,pt=P.length;U<pt;U++){const rt=P[U];yt(rt,Q),Q+=rt.length}n.addGroup(it,i.length/3-it,1)}function yt(it,Q){let U=it.length;for(;--U>=0;){const pt=U;let rt=U-1;rt<0&&(rt=it.length-1);for(let Rt=0,St=h+m*2;Rt<St;Rt++){const Ht=F*Rt,Xt=F*(Rt+1),te=Q+pt+Ht,z=Q+rt+Ht,_e=Q+rt+Xt,$t=Q+pt+Xt;zt(te,z,_e,$t)}}}function Ot(it,Q,U){c.push(it),c.push(Q),c.push(U)}function fe(it,Q,U){Zt(it),Zt(Q),Zt(U);const pt=i.length/3,rt=_.generateTopUV(n,i,pt-3,pt-2,pt-1);Wt(rt[0]),Wt(rt[1]),Wt(rt[2])}function zt(it,Q,U,pt){Zt(it),Zt(Q),Zt(pt),Zt(Q),Zt(U),Zt(pt);const rt=i.length/3,Rt=_.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);Wt(Rt[0]),Wt(Rt[1]),Wt(Rt[3]),Wt(Rt[1]),Wt(Rt[2]),Wt(Rt[3])}function Zt(it){i.push(c[it*3+0]),i.push(c[it*3+1]),i.push(c[it*3+2])}function Wt(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Km(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Xc[i.type]().fromJSON(i)),new Nl(n,t.options)}}const Ym={generateTopUV:function(r,t,e,n,i){const s=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ht(s,a),new ht(o,c),new ht(l,h)]},generateSideWallUV:function(r,t,e,n,i,s){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ht(a,1-c),new ht(l,1-u),new ht(d,1-p),new ht(v,1-g)]:[new ht(o,1-c),new ht(h,1-u),new ht(f,1-p),new ht(m,1-g)]}};function Km(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ul extends xe{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ne(i,0,Math.PI*2);const s=[],a=[],o=[],c=[],l=[],h=1/e,u=new N,d=new ht,f=new N,p=new N,v=new N;let m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=e;_++){const y=n+_*h*i,M=Math.sin(y),T=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*T,a.push(u.x,u.y,u.z),d.x=_/e,d.y=S/(t.length-1),o.push(d.x,d.y);const x=c[3*S+0]*M,b=c[3*S+1],C=c[3*S+0]*T;l.push(x,b,C)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const M=y+_*t.length,T=M,S=M+t.length,x=M+t.length+1,b=M+1;s.push(T,S,b),s.push(x,b,S)}this.setIndex(s),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.points,t.segments,t.phiStart,t.phiLength)}}class ln extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const _=g*d-a;for(let y=0;y<l;y++){const M=y*u-s;p.push(M,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){const y=_+l*g,M=_+l*(g+1),T=_+1+l*(g+1),S=_+1+l*g;f.push(y,M,S),f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class Wa extends xe{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new N,p=new ht;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const g=s+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let g=0;g<n;g++){const _=g+m,y=_,M=_+n+1,T=_+n+2,S=_+1;o.push(y,M,S),o.push(M,T,S)}}this.setIndex(o),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Fl extends xe{constructor(t=new Ja([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new qt(i,3)),this.setAttribute("normal",new qt(s,3)),this.setAttribute("uv",new qt(a,2));function l(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const p=d.holes;ti.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const _=p[m];ti.isClockWise(_)===!0&&(p[m]=_.reverse())}const v=ti.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){const _=f[m];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){const _=v[m],y=_[0]+u,M=_[1]+u,T=_[2]+u;n.push(y,M,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return $m(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const a=e[t.shapes[i]];n.push(a)}return new Fl(n,t.curveSegments)}}function $m(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class Pi extends xe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new N,d=new N,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const _=[],y=g/n,M=a+y*o,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T);let x=0;g===0&&a===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const C=b/e,A=i+C*s;u.x=-S*Math.cos(A),u.y=T,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(C+x,1-y),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const y=h[g][_+1],M=h[g][_],T=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&f.push(y,M,S),(g!==n-1||c<Math.PI)&&f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ol extends xe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],u=[],d=new N,f=new N,p=new N;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let g=0;g<=i;g++){const _=g/i*s;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const g=(i+1)*v+m-1,_=(i+1)*(v-1)+m-1,y=(i+1)*(v-1)+m,M=(i+1)*v+m;c.push(g,_,M),c.push(_,y,M)}this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Us(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];if(kh(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(kh(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function je(r){const t={};for(let e=0;e<r.length;e++){const n=Us(r[e]);for(const i in n)t[i]=n[i]}return t}function kh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Zm(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ud(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Jm={clone:Us,merge:je};var Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(i.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class t0 extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ei extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class un extends ei{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class e0 extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class n0 extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Si(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function lr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function i0(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Gh(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let c=0;c!==t;++c)i[a++]=r[o+c]}return i}function s0(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class Os{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class r0 extends Os{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case jl:s=t,o=2*e-n;break;case th:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jl:a=t,c=2*n-e;break;case th:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*v+.5*p,M=f*m-f*v;for(let T=0;T!==o;++T)s[T]=g*a[h+T]+_*a[l+T]+y*a[c+T]+M*a[u+T];return s}}class a0 extends Os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}}class o0 extends Os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class c0 extends Os{interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-e)/(i-e),v=1-p;for(let m=0;m!==o;++m)s[m]=a[l+m]*v+a[c+m]*p;return s}const d=o*2,f=t-1;for(let p=0;p!==o;++p){const v=a[l+p],m=a[c+p],g=f*d+p*2,_=u[g],y=u[g+1],M=t*d+p*2,T=h[M],S=h[M+1],x=h0(n,e,_,T,i);s[p]=Fd(x,v,y,S,m)}return s}}function Fd(r,t,e,n,i){const s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function l0(r,t,e,n,i){const s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function h0(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){const o=Fd(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;const c=l0(s,t,e,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}class Dn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Si(e,this.TimeBufferType),this.values=Si(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Si(t.times,Array),values:Si(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),lr(t.settings)&&(n.settings={inTangents:Si(t.settings.inTangents,Array),outTangents:Si(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new o0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new a0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new r0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new c0(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case Rr:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break;case Jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;lr(this.settings)&&(Hh(this.settings.inTangents,t),Hh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;lr(this.settings)&&(Vh(this.settings.inTangents,t),Vh(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Sp(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===lo,s=t.length-1;let a=1;for(let o=1;o<s;++o){let c=!1;const l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{const u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,lr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Hh(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Vh(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Rr;class zs extends Dn{constructor(t,e,n){super(t,e,n)}}zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ar;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Od extends Dn{constructor(t,e,n,i){super(t,e,n,i)}}Od.prototype.ValueTypeName="color";class Ur extends Dn{constructor(t,e,n,i){super(t,e,n,i)}}Ur.prototype.ValueTypeName="number";class u0 extends Os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e);let l=t*o;for(let h=l+o;l!==h;l+=4)Oe.slerpFlat(s,0,a,l-o,a,l,c);return s}}class Fr extends Dn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new u0(this.times,this.values,this.getValueSize(),t)}}Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Bs extends Dn{constructor(t,e,n){super(t,e,n)}}Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Ar;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class qa extends Dn{constructor(t,e,n,i){super(t,e,n,i)}}qa.prototype.ValueTypeName="vector";class d0{constructor(t="",e=-1,n=[],i=cp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ln(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(p0(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(Dn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const h=i0(c);c=Gh(c,1,h),l=Gh(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Ur(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function f0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ur;case"vector":case"vector2":case"vector3":case"vector4":return qa;case"color":return Od;case"quaternion":return Fr;case"bool":case"boolean":return zs;case"string":return Bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function p0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=f0(r.type);if(r.times===void 0){const n=[],i=[];s0(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),lr(r.settings)&&(e.settings={inTangents:Si(r.settings.inTangents,Float32Array),outTangents:Si(r.settings.outTangents,Float32Array)}),e}const ni={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Wh(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Wh(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Wh(r){try{const t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class m0{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const g0=new m0;class ks{constructor(t){this.manager=t!==void 0?t:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ks.DEFAULT_MATERIAL_NAME="__DEFAULT";const jn={};class v0 extends Error{constructor(t,e){super(t),this.response=e}}class zd extends ks{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=ni.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(jn[t]!==void 0){jn[t].push({onLoad:e,onProgress:n,onError:i});return}jn[t]=[],jn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=jn[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let v=0;const m=new ReadableStream({start(g){_();function _(){u.read().then(({done:y,value:M})=>{if(y)g.close();else{v+=M.byteLength;const T=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let S=0,x=h.length;S<x;S++){const b=h[S];b.onProgress&&b.onProgress(T)}g.enqueue(M),_()}},y=>{g.error(y)})}}});return new Response(m)}else throw new v0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{ni.add(`file:${t}`,l);const h=jn[t];delete jn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=jn[t];if(h===void 0)throw this.manager.itemError(t),l;delete jn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ps=new WeakMap;class x0 extends ks{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ni.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=ps.get(a);u===void 0&&(u=[],ps.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=Pr("img");function c(){h(),e&&e(this);const u=ps.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ps.delete(this),s.manager.itemEnd(t)}function l(u){h(),i&&i(u),ni.remove(`image:${t}`);const d=ps.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}ps.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ni.add(`image:${t}`,o),s.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class Bd extends ks{constructor(t){super(t)}load(t,e,n,i){const s=new Be,a=new x0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class zl extends Ee{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const zo=new kt,qh=new N,Xh=new N;class Bl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zo,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;t.coordinateSystem===Cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ga=new N,va=new Oe,Un=new N;let kd=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ga,va,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,va,Un.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ga,va,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,va,Un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const xi=new N,Yh=new ht,Kh=new ht;class nn extends kd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Yh,Kh),e.subVectors(Kh,Yh)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class _0 extends Bl{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Is*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class M0 extends zl{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new _0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class y0 extends Bl{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}}class S0 extends zl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new y0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Br extends kd{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class b0 extends Bl{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class T0 extends zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new b0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class yr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Qa extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Bo=new WeakMap;class E0 extends ks{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Bt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Bt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ni.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(l=>{Bo.has(a)===!0?(i&&i(Bo.get(a)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(l),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return ni.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Bo.set(c,l),ni.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});ni.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ms=-90,gs=1;class Xa extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new nn(ms,gs,t,e);i.layers=this.layers,this.add(i);const s=new nn(ms,gs,t,e);s.layers=this.layers,this.add(s);const a=new nn(ms,gs,t,e);a.layers=this.layers,this.add(a);const o=new nn(ms,gs,t,e);o.layers=this.layers,this.add(o);const c=new nn(ms,gs,t,e);c.layers=this.layers,this.add(c);const l=new nn(ms,gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class w0 extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const kl="\\[\\]\\.:\\/",A0=new RegExp("["+kl+"]","g"),Gl="[^"+kl+"]",R0="[^"+kl.replace("\\.","")+"]",C0=/((?:WC+[\/:])*)/.source.replace("WC",Gl),P0=/(WCOD+)?/.source.replace("WCOD",R0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),D0=new RegExp("^"+C0+P0+L0+I0+"$"),N0=["material","materials","bones","map"];class U0{constructor(t,e,n){const i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class me{constructor(t,e,n){this.path=e,this.parsedPath=n||me.parseTrackName(e),this.node=me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new me.Composite(t,e,n):new me(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(t){const e=D0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);N0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=me.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[i];if(a===void 0){const l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}me.Composite=U0;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function $h(r,t,e,n){const i=F0(n);switch(e){case cd:return r*t;case gl:return r*t/i.components*i.byteLength;case vl:return r*t/i.components*i.byteLength;case $i:return r*t*2/i.components*i.byteLength;case xl:return r*t*2/i.components*i.byteLength;case ml:return r*t*3/i.components*i.byteLength;case mn:return r*t*4/i.components*i.byteLength;case _l:return r*t*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Pa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pc:case gc:return Math.max(r,16)*Math.max(t,8)/4;case fc:case mc:return Math.max(r,8)*Math.max(t,8)/2;case vc:case xc:case Mc:case yc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _c:case Oa:case Sc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Oc:case zc:case Bc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case kc:case Gc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case za:case Hc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(r){switch(r){case cn:case rd:return{byteLength:1,components:1};case wr:case ad:case vn:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case Pn:case ul:case pn:return{byteLength:4,components:1};case od:case pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:al}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=al);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gd(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function O0(r){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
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
}`,Fg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sv=`float getShadowMask() {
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
}`,bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Iv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zv=`uniform sampler2D t2D;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`uniform float backgroundBlurriness;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`#include <common>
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
}`,Wv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Xv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`uniform float scale;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,jv=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,ox=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:z0,alphahash_pars_fragment:B0,alphamap_fragment:k0,alphamap_pars_fragment:G0,alphatest_fragment:H0,alphatest_pars_fragment:V0,aomap_fragment:W0,aomap_pars_fragment:q0,batching_pars_vertex:X0,batching_vertex:Y0,begin_vertex:K0,beginnormal_vertex:$0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:eg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:ag,common:og,defaultnormal_vertex:cg,displacementmap_pars_vertex:lg,displacementmap_vertex:hg,emissivemap_fragment:ug,emissivemap_pars_fragment:dg,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:vg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Cg,envmap_vertex:_g,fog_vertex:Mg,fog_pars_vertex:yg,fog_fragment:Sg,fog_pars_fragment:bg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Eg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Rg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ng,lights_physical_pars_fragment:Ug,lights_fragment_begin:Fg,lights_fragment_maps:Og,lights_fragment_end:zg,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Vg,map_fragment:Wg,map_pars_fragment:qg,map_particle_fragment:Xg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Zg,morphcolor_vertex:Jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:jg,morphtarget_vertex:tv,normal_fragment_begin:ev,normal_fragment_maps:nv,normal_pars_fragment:iv,normal_pars_vertex:sv,normal_vertex:rv,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:ov,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:lv,iridescence_pars_fragment:hv,opaque_fragment:uv,packing:dv,premultiplied_alpha_fragment:fv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:vv,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:Mv,shadowmap_vertex:yv,shadowmask_pars_fragment:Sv,skinbase_vertex:bv,skinning_pars_vertex:Tv,skinning_vertex:Ev,skinnormal_vertex:wv,specularmap_fragment:Av,specularmap_pars_fragment:Rv,tonemapping_fragment:Cv,tonemapping_pars_fragment:Pv,transmission_fragment:Lv,transmission_pars_fragment:Iv,uv_pars_fragment:Dv,uv_pars_vertex:Nv,uv_vertex:Uv,worldpos_vertex:Fv,background_vert:Ov,background_frag:zv,backgroundCube_vert:Bv,backgroundCube_frag:kv,cube_vert:Gv,cube_frag:Hv,depth_vert:Vv,depth_frag:Wv,distance_vert:qv,distance_frag:Xv,equirect_vert:Yv,equirect_frag:Kv,linedashed_vert:$v,linedashed_frag:Zv,meshbasic_vert:Jv,meshbasic_frag:Qv,meshlambert_vert:jv,meshlambert_frag:tx,meshmatcap_vert:ex,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ax,meshphysical_vert:ox,meshphysical_frag:cx,meshtoon_vert:lx,meshtoon_frag:hx,points_vert:ux,points_frag:dx,shadow_vert:fx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},Et={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Bn={basic:{uniforms:je([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:je([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:je([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:je([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:je([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:je([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:je([Et.points,Et.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:je([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:je([Et.common,Et.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:je([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:je([Et.sprite,Et.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:je([Et.common,Et.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:je([Et.lights,Et.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Bn.physical={uniforms:je([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const xa={r:0,b:0,g:0},vx=new kt,Hd=new jt;Hd.set(-1,0,0,0,1,0,0,0,1);function xx(r,t,e,n,i,s){const a=new Dt(0);let o=i===!0?0:1,c,l,h=null,u=0,d=null;function f(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(_){let y=!1;const M=f(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),y=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(_,y){const M=f(y);M&&M.isCubeTexture?(l===void 0&&(l=new se(new li(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Us(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hd),l.material.toneMapped=re.getTransfer(M.colorSpace)!==pe,(h!==M||u!==M.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new se(new ln(2,2),new Pe({name:"BackgroundMaterial",uniforms:Us(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=re.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(xa,Ud(r)),e.buffers.color.setClear(xa.r,xa.g,xa.b,y,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:v,dispose:g}}function _x(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(P,I,B,L,k){let V=!1;const F=u(P,L,B,I);s!==F&&(s=F,l(s.object)),V=f(P,L,B,k),V&&p(P,L,B,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(P,I,B,L),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return r.createVertexArray()}function l(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function u(P,I,B,L){const k=L.wireframe===!0;let V=n[I.id];V===void 0&&(V={},n[I.id]=V);const F=P.isInstancedMesh===!0?P.id:0;let tt=V[F];tt===void 0&&(tt={},V[F]=tt);let G=tt[B.id];G===void 0&&(G={},tt[B.id]=G);let K=G[k];return K===void 0&&(K=d(c()),G[k]=K),K}function d(P){const I=[],B=[],L=[];for(let k=0;k<e;k++)I[k]=0,B[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,I,B,L){const k=s.attributes,V=I.attributes;let F=0;const tt=B.getAttributes();for(const G in tt)if(tt[G].location>=0){const $=k[G];let at=V[G];if(at===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(at=P.instanceColor)),$===void 0||$.attribute!==at||at&&$.data!==at.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function p(P,I,B,L){const k={},V=I.attributes;let F=0;const tt=B.getAttributes();for(const G in tt)if(tt[G].location>=0){let $=V[G];$===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&($=P.instanceColor));const at={};at.attribute=$,$&&$.data&&(at.data=$.data),k[G]=at,F++}s.attributes=k,s.attributesNum=F,s.index=L}function v(){const P=s.newAttributes;for(let I=0,B=P.length;I<B;I++)P[I]=0}function m(P){g(P,0)}function g(P,I){const B=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;B[P]=1,L[P]===0&&(r.enableVertexAttribArray(P),L[P]=1),k[P]!==I&&(r.vertexAttribDivisor(P,I),k[P]=I)}function _(){const P=s.newAttributes,I=s.enabledAttributes;for(let B=0,L=I.length;B<L;B++)I[B]!==P[B]&&(r.disableVertexAttribArray(B),I[B]=0)}function y(P,I,B,L,k,V,F){F===!0?r.vertexAttribIPointer(P,I,B,k,V):r.vertexAttribPointer(P,I,B,L,k,V)}function M(P,I,B,L){v();const k=L.attributes,V=B.getAttributes(),F=I.defaultAttributeValues;for(const tt in V){const G=V[tt];if(G.location>=0){let K=k[tt];if(K===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){const $=K.normalized,at=K.itemSize,Mt=t.get(K);if(Mt===void 0)continue;const X=Mt.buffer,st=Mt.type,wt=Mt.bytesPerElement,Nt=st===r.INT||st===r.UNSIGNED_INT||K.gpuType===ul;if(K.isInterleavedBufferAttribute){const yt=K.data,Ot=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,fe=K.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt,yt.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let zt=0;zt<G.locationSize;zt++)y(G.location+zt,at/G.locationSize,st,$,Ot*wt,(fe+at/G.locationSize*zt)*wt,Nt)}else{if(K.isInstancedBufferAttribute){for(let yt=0;yt<G.locationSize;yt++)g(G.location+yt,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let yt=0;yt<G.locationSize;yt++)m(G.location+yt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let yt=0;yt<G.locationSize;yt++)y(G.location+yt,at/G.locationSize,st,$,at*wt,at/G.locationSize*yt*wt,Nt)}}else if(F!==void 0){const $=F[tt];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(G.location,$);break;case 3:r.vertexAttrib3fv(G.location,$);break;case 4:r.vertexAttrib4fv(G.location,$);break;default:r.vertexAttrib1fv(G.location,$)}}}}_()}function T(){C();for(const P in n){const I=n[P];for(const B in I){const L=I[B];for(const k in L){const V=L[k];for(const F in V)h(V[F].object),delete V[F];delete L[k]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;const I=n[P.id];for(const B in I){const L=I[B];for(const k in L){const V=L[k];for(const F in V)h(V[F].object),delete V[F];delete L[k]}}delete n[P.id]}function x(P){for(const I in n){const B=n[I];for(const L in B){const k=B[L];if(k[P.id]===void 0)continue;const V=k[P.id];for(const F in V)h(V[F].object),delete V[F];delete k[P.id]}}}function b(P){for(const I in n){const B=n[I],L=P.isInstancedMesh===!0?P.id:0,k=B[L];if(k!==void 0){for(const V in k){const F=k[V];for(const tt in F)h(F[tt].object),delete F[tt];delete k[V]}delete B[L],Object.keys(B).length===0&&delete n[I]}}}function C(){A(),a=!0,s!==i&&(s=i,l(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Mx(r,t,e){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function yx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==mn&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const b=x===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==cn&&x!==pn&&!b&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Bt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:S}}function Sx(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new yi,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=r.get(u);if(!i||p===null||p.length===0||s&&!m)s?h(null):l();else{const _=s?0:n,y=_*4;let M=g.clippingState||null;c.value=M,M=h(p,d,y,f);for(let T=0;T!==y;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=f;y!==v;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class ja extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Td(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new li(5,5,5),s=new Pe({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Es});s.uniforms.tEquirect.value=e;const a=new se(i,s),o=e.minFilter;return e.minFilter===wn&&(e.minFilter=Ue),new Xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const Zh=256,bx=3,Tx=20,Vd=256,Wd=16,Ex=3,wx=new N,Ax=new Dt;class Or{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new se(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=wx}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Ax));const m=new Xa(n,i,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zh,pd(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===Er?this._setSize(t.image.length===0?Zh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Jh(t,!1,!1),n=Math.log2(t)-bx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ps||t.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rx(),this._integrationMaterial=Cx());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Wd);for(let a=0;a<=n;a++){const o=Or.lodToRoughness(a,n);if(a>n-Ex)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Vd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Px());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function Jh(r,t,e){return new ja(r,{minFilter:wn,generateMipmaps:t,type:vn,colorSpace:hn,depthBuffer:e})}function kr(r,t,e){return new Pe({name:r,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Ze,blending:Es,depthTest:!1,depthWrite:!1})}function Rx(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function Cx(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wd}},`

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
	`)}function Px(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tx}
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
	`)}function Qh(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jh(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lx(r){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===oo||f===co)if(t.has(d)){const p=t.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new ja(p.height);return v.fromEquirectangularTexture(r,d),t.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===oo||f===co,v=f===Ps||f===Er;if(p||v){let m=e.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Or(r)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return p&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Or(r)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===oo?d.mapping=Ps:f===co&&(d.mapping=Er),d}function c(d){let f=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Ix(r){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&As("WebGLRenderer: "+n+" extension not supported."),i}}}function Dx(r,t,e,n){const i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const v=s.get(p);v&&(t.remove(v),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],r.ARRAY_BUFFER)}function u(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?_d:xd,M=new y(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){const x=v.array;g=v.version;for(let b=0,C=0;b<_;b+=3){const A=x[b+0],P=x[b+1],I=x[b+2];T[C++]=A,T[C++]=P,T[C++]=P,T[C++]=I,T[C++]=I,T[C++]=A}}else{g=m.version;for(let x=0,b=0;x<_;x+=3){const C=x+0,A=x+1,P=x+2;T[b++]=C,T[b++]=A,T[b++]=A,T[b++]=P,T[b++]=P,T[b++]=C}}M.version=g;const S=s.get(p);S&&t.remove(S),s.set(p,M)}function d(p){const v=s.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return s.get(p)}function f(){for(const p in i){const v=i[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Nx(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,d){r.drawElements(n,d,s,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ux(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Fx(r,t,e){const n=new WeakMap,i=new ge;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let A=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var f=A;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let T=o.attributes.position.count*M,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const x=new Float32Array(T*S*4*u),b=new md(x,T,S,u);b.type=pn,b.needsUpdate=!0;const C=M*4;for(let P=0;P<u;P++){const I=g[P],B=_[P],L=y[P],k=T*S*4*P;for(let V=0;V<I.count;V++){const F=V*C;p===!0&&(i.fromBufferAttribute(I,V),x[k+F+0]=i.x,x[k+F+1]=i.y,x[k+F+2]=i.z,x[k+F+3]=0),v===!0&&(i.fromBufferAttribute(B,V),x[k+F+4]=i.x,x[k+F+5]=i.y,x[k+F+6]=i.z,x[k+F+7]=0),m===!0&&(i.fromBufferAttribute(L,V),x[k+F+8]=i.x,x[k+F+9]=i.y,x[k+F+10]=i.z,x[k+F+11]=L.itemSize===4?i.w:1)}}d={count:u,texture:b,size:new ht(T,S)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",v),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Ox(r,t,e,n,i){let s=new WeakMap;function a(l){const h=i.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const zx={[Ju]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[ju]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[td]:"CUSTOM_TONE_MAPPING"};function Bx(r,t,e,n,i,s){const a=new sn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new xe;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));const u=new t0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new se(h,u),f=new Br(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,_=null,y=[],M=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),c!==null&&c.setSize(T,S);for(let x=0;x<y.length;x++){const b=y[x];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){y=T,M=y.length>0&&y[0].isRenderPass===!0;const S=a.width,x=a.height;y.length>0&&o===null&&(o=new sn(S,x,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(S,x,{type:vn,depthBuffer:!1,stencilBuffer:!1}));const b=i===!0&&y.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new Zi(S,x),s===!0&&(l.format=Ei,l.type=Ls)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<y.length;C++){const A=y[C];A.setSize&&A.setSize(S,x),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(T,S){if(m||T.toneMapping===ii&&y.length===0)return!1;if(_=S,S!==null){const x=S.width,b=S.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(T,S){T.toneMapping=g,m=!0;let x=a,b=o;for(let C=0;C<y.length;C++){const A=y[C];A.enabled!==!1&&(A.render(T,b,x,S),A.needsSwap!==!1&&(x=b,b=b===o?c:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,u.defines={},re.getTransfer(p)===pe&&(u.defines.SRGB_TRANSFER="");const C=zx[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const qd=new Be,Xd=new Zi(1,1),Yd=new Ed(1),Kd=new md,$d=new Yp,Zd=new Td,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Gs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=tu[i];if(s===void 0&&(s=new Float32Array(i),tu[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ke(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ge(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function to(r,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function kx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Gx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;r.uniform2fv(this.addr,t),Ge(e,t)}}function Hx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;r.uniform3fv(this.addr,t),Ge(e,t)}}function Vx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;r.uniform4fv(this.addr,t),Ge(e,t)}}function Wx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;su.set(n),r.uniformMatrix2fv(this.addr,!1,su),Ge(e,n)}}function qx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;iu.set(n),r.uniformMatrix3fv(this.addr,!1,iu),Ge(e,n)}}function Xx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;nu.set(n),r.uniformMatrix4fv(this.addr,!1,nu),Ge(e,n)}}function Yx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Kx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;r.uniform2iv(this.addr,t),Ge(e,t)}}function $x(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;r.uniform3iv(this.addr,t),Ge(e,t)}}function Zx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;r.uniform4iv(this.addr,t),Ge(e,t)}}function Jx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Qx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;r.uniform2uiv(this.addr,t),Ge(e,t)}}function jx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;r.uniform3uiv(this.addr,t),Ge(e,t)}}function t_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;r.uniform4uiv(this.addr,t),Ge(e,t)}}function eo(r){return r.version===0&&(r.compareFunction=ud,r.needsUpdate=!0),r}function e_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=eo(Xd):s=qd,e.setTexture2D(t||s,i)}function n_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||$d,i)}function i_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=eo(Yd):s=Zd,e.setTextureCube(t||s,i)}function s_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Kd,i)}function r_(r){switch(r){case 5126:return kx;case 35664:return Gx;case 35665:return Hx;case 35666:return Vx;case 35674:return Wx;case 35675:return qx;case 35676:return Xx;case 5124:case 35670:return Yx;case 35667:case 35671:return Kx;case 35668:case 35672:return $x;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Qx;case 36295:return jx;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function a_(r,t){r.uniform1fv(this.addr,t)}function o_(r,t){const e=Gs(t,this.size,2);r.uniform2fv(this.addr,e)}function c_(r,t){const e=Gs(t,this.size,3);r.uniform3fv(this.addr,e)}function l_(r,t){const e=Gs(t,this.size,4);r.uniform4fv(this.addr,e)}function h_(r,t){const e=Gs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function u_(r,t){const e=Gs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function d_(r,t){const e=Gs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function f_(r,t){r.uniform1iv(this.addr,t)}function p_(r,t){r.uniform2iv(this.addr,t)}function m_(r,t){r.uniform3iv(this.addr,t)}function g_(r,t){r.uniform4iv(this.addr,t)}function v_(r,t){r.uniform1uiv(this.addr,t)}function x_(r,t){r.uniform2uiv(this.addr,t)}function __(r,t){r.uniform3uiv(this.addr,t)}function M_(r,t){r.uniform4uiv(this.addr,t)}function y_(r,t,e){const n=this.cache,i=t.length,s=to(e,i);ke(n,s)||(r.uniform1iv(this.addr,s),Ge(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=eo(Xd):a=qd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function S_(r,t,e){const n=this.cache,i=t.length,s=to(e,i);ke(n,s)||(r.uniform1iv(this.addr,s),Ge(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||$d,s[a])}function b_(r,t,e){const n=this.cache,i=t.length,s=to(e,i);ke(n,s)||(r.uniform1iv(this.addr,s),Ge(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=eo(Yd):a=Zd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,s[o])}function T_(r,t,e){const n=this.cache,i=t.length,s=to(e,i);ke(n,s)||(r.uniform1iv(this.addr,s),Ge(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Kd,s[a])}function E_(r){switch(r){case 5126:return a_;case 35664:return o_;case 35665:return c_;case 35666:return l_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return v_;case 36294:return x_;case 36295:return __;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return T_}}class w_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r_(e.type)}}class A_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E_(e.type)}}class R_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function ru(r,t){r.seq.push(t),r.map[t.id]=t}function C_(r,t,e){const n=r.name,i=n.length;for(ko.lastIndex=0;;){const s=ko.exec(n),a=ko.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){ru(e,l===void 0?new w_(o,r,t):new A_(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new R_(o),ru(e,u)),e=u}}}class La{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);C_(o,c,this)}const i=[],s=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function au(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const P_=37297;let L_=0;function I_(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ou=new jt;function D_(r){re._getMatrix(ou,re.workingColorSpace,r);const t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(r)){case Ba:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function cu(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+I_(r.getShaderSource(t),o)}else return s}function N_(r,t){const e=D_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const U_={[Ju]:"Linear",[Qu]:"Reinhard",[ju]:"Cineon",[hl]:"ACESFilmic",[ed]:"AgX",[nd]:"Neutral",[td]:"Custom"};function F_(r,t){const e=U_[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _a=new N;function O_(){re.getLuminanceCoefficients(_a);const r=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function B_(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k_(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function hr(r){return r!==""}function lu(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(r){return r.replace(G_,H_)}function H_(r,t){const e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $c(e)}const V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(r){return r.replace(V_,W_)}function W_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function du(r){let t=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const q_={[Ea]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function X_(r){return q_[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Y_={[Er]:"ENVMAP_MODE_REFRACTION"};function K_(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $_={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function Z_(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":$_[r.combine]||"ENVMAP_BLENDING_NONE"}function J_(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=X_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K_(e),u=Z_(e),d=z_(e),f=B_(s),p=i.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hr).join(`
`),m.length>0&&(m+=`
`)):(v=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),m=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ee.tonemapping_pars_fragment:"",e.toneMapping!==ii?F_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,N_("linearToOutputTexel",e.outputColorSpace),O_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=$c(a),a=lu(a,e),a=hu(a,e),o=$c(o),o=lu(o,e),o=hu(o,e),a=uu(a),o=uu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+v+a,y=g+m+o,M=au(i,i.VERTEX_SHADER,_),T=au(i,i.FRAGMENT_SHADER,y);i.attachShader(p,M),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(r.debug.checkShaderErrors){const P=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(M)||"",B=i.getShaderInfoLog(T)||"",L=P.trim(),k=I.trim(),V=B.trim();let F=!0,tt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,T);else{const G=cu(i,M,"vertex"),K=cu(i,T,"fragment");Kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+G+`
`+K)}else L!==""?Bt("WebGLProgram: Program Info Log:",L):(k===""||V==="")&&(tt=!1);tt&&(A.diagnostics={runnable:F,programLog:L,vertexShader:{log:k,prefix:v},fragmentShader:{log:V,prefix:m}})}i.deleteShader(M),i.deleteShader(T),x=new La(i,p),b=k_(i,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,P_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}let Q_=0;class j_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tM(t),e.set(t,n)),n}}class tM{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}}function eM(r){return r===$i||r===Oa||r===za}function nM(r,t,e,n,i,s){const a=new gd,o=new j_,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,C,A,P,I){const B=A.fog,L=P.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||k,V),tt=d[x.type];let G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=K!==void 0?K.length:0;let at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let Mt,X,st,wt;if(tt){const bt=Bn[tt];Mt=bt.vertexShader,X=bt.fragmentShader}else{Mt=x.vertexShader,X=x.fragmentShader;const bt=o.getVertexShaderStage(x),ue=o.getFragmentShaderStage(x);o.update(x,bt,ue),st=bt.id,wt=ue.id}const Nt=r.getRenderTarget(),yt=r.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,fe=P.isBatchedMesh===!0,zt=!!x.map,Zt=!!x.matcap,Wt=!!F,it=Wt&&F.isPMREMTexture===!0,Q=!!x.aoMap,U=!!x.lightMap,pt=!!x.bumpMap&&x.wireframe===!1,rt=!!x.normalMap,Rt=!!x.displacementMap,St=!!x.emissiveMap,Ht=!!x.metalnessMap,Xt=!!x.roughnessMap,te=x.anisotropy>0,z=x.clearcoat>0,_e=x.diffuseRoughness>0,$t=x.dispersion>0,le=x.retroreflectivity>0,gt=x.iridescence>0,be=x.sheen>0,Gt=x.transmission>0,Vt=te&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,E=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,ot=_e&&!!x.diffuseRoughnessMap,et=gt&&!!x.iridescenceMap,lt=gt&&!!x.iridescenceThicknessMap,ut=be&&!!x.sheenColorMap,nt=be&&!!x.sheenRoughnessMap,Z=!!x.specularMap,xt=!!x.specularColorMap,D=!!x.specularIntensityMap,j=Gt&&!!x.transmissionMap,J=Gt&&!!x.thicknessMap,mt=!!x.gradientMap,dt=!!x.alphaMap,ft=x.alphaTest>0,Ut=!!x.alphaHash,Yt=!!x.extensions;let ct=ii;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ct=r.toneMapping);const It=it?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Jt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Mt,fragmentShader:X,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:fe,batchingColor:fe&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,outputColorSpace:Nt===null?r.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:Zt,envMap:Wt,envMapMode:Wt&&F.mapping,envMapPMREM:it,envMapMaxLod:it?It.length-1:null,envMapSize:it?It[0].width:null,aoMap:Q,lightMap:U,bumpMap:pt,normalMap:rt,displacementMap:Rt,emissiveMap:St,normalMapObjectSpace:rt&&x.normalMapType===up,normalMapTangentSpace:rt&&x.normalMapType===Wc,packedNormalMap:rt&&x.normalMapType===Wc&&eM(x.normalMap.format),metalnessMap:Ht,roughnessMap:Xt,anisotropy:te,anisotropyMap:Vt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:_e,diffuseRoughnessMap:ot,dispersion:$t,retroreflection:le,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:be,sheenColorMap:ut,sheenRoughnessMap:nt,specularMap:Z,specularColorMap:xt,specularIntensityMap:D,transmission:Gt,transmissionMap:j,thicknessMap:J,gradientMap:mt,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:Ut,combine:x.combine,mapUv:zt&&f(x.map.channel),aoMapUv:Q&&f(x.aoMap.channel),lightMapUv:U&&f(x.lightMap.channel),bumpMapUv:pt&&f(x.bumpMap.channel),normalMapUv:rt&&f(x.normalMap.channel),displacementMapUv:Rt&&f(x.displacementMap.channel),emissiveMapUv:St&&f(x.emissiveMap.channel),metalnessMapUv:Ht&&f(x.metalnessMap.channel),roughnessMapUv:Xt&&f(x.roughnessMap.channel),anisotropyMapUv:Vt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:xt&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:j&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:dt&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(rt||te),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(zt||dt),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:at,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:ct,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:St&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Te,flipSided:x.side===Ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&x.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function v(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(r.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const b=d[x.type];let C;if(b){const A=Bn[b];C=Jm.clone(A.uniforms)}else C=x.uniforms;return C}function y(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new J_(r,b,x,i),l.push(C),h.set(b,C)),C}function M(x){if(--x.usedTimes===0){const b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:S}}function iM(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function sM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function fu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function pu(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,m,g){let _=r[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},r[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function c(d,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);const y=o(d,f,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):e.push(y)}function l(d,f,p,v,m,g){const _=o(d,f,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||sM),n.length>1&&n.sort(f||fu),i.length>1&&i.sort(f||fu)}function u(){for(let d=t,f=r.length;d<f;d++){const p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:u,sort:h}}function rM(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new pu,r.set(n,[a])):i>=s.length?(a=new pu,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function aM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Dt};break;case"SpotLight":e={position:new N,direction:new N,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function oM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let cM=0;function lM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function hM(r){const t=new aM,e=oM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,s=new kt,a=new kt;function o(l){let h=0,u=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,_=0,y=0,M=0,T=0,S=0,x=0,b=0,C=0,A=0;l.sort(lM);for(let I=0,B=l.length;I<B;I++){const L=l[I],k=L.color,V=L.intensity,F=L.distance;let tt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$i?tt=L.shadow.map.texture:tt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*V,u+=k.g*V,d+=k.b*V;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],V);A++}else if(L.isSunLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,$=e.get(L);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=tt;const at=K.getViewportCount();for(let Mt=0;Mt<at;Mt++)n.sunShadowMatrix[v+Mt]=K.getMatrix(Mt),n.sunShadowCascade[v+Mt]=K._cascadeData[Mt];v+=at,p++}n.sun[f]=G,f++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,$=e.get(L);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=L.shadow.matrix,T++}n.directional[m]=G,m++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(k).multiplyScalar(V),G.distance=F,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[_]=G;const K=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,K.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=K.matrix,L.castShadow){const $=e.get(L);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=tt,x++}_++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(k).multiplyScalar(V),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=G,y++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const K=L.shadow,$=e.get(L);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=G,g++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(V),G.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[M]=G,M++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==M||P.numSunShadows!==p||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==b||P.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=M,P.numSunShadows=p,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=b,P.numLightProbes=A,n.version=cM++)}function c(l,h){let u=0,d=0,f=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){const M=l[_];if(M.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),d++}else if(M.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function mu(r){const t=new hM(r),e=[],n=[],i=[];function s(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function uM(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new mu(r),t.set(i,[o])):s>=a.length?(o=new mu(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
}`,pM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],mM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],gu=new kt,ir=new N,Go=new N;function gM(r,t,e){let n=new Lr;const i=new ht,s=new ht,a=new ge,o=new e0,c=new n0,l={},h=e.maxTextureSize,u={[oi]:Ze,[Ze]:oi,[Te]:Te},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:dM,fragmentShader:fM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new xe;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let g=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Wf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);const C=r.getRenderTarget(),A=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Es),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const B=g!==this.type;B&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=S.length;L<k;L++){const V=S[L],F=V.shadow;if(F===void 0){Bt("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const tt=F.getFrameExtents();i.multiply(tt),s.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,F.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,F.mapSize.y=s.y));const G=r.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||B===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ar){if(V.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new sn(i.x,i.y,{format:$i,type:vn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new Zi(i.x,i.y,pn),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=Ri,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Fe,F.map.depthTexture.magFilter=Fe}else V.isPointLight?(F.map=new ja(i.x),F.map.depthTexture=new Ed(i.x,Pn)):(F.map=new sn(i.x,i.y),F.map.depthTexture=new Zi(i.x,i.y,Pn)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=Ri,this.type===Ea?(F.map.depthTexture.compareFunction=G?hd:Ml,F.map.depthTexture.minFilter=Ue,F.map.depthTexture.magFilter=Ue):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Fe,F.map.depthTexture.magFilter=Fe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);const K=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,b);const $=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let at=0;at<K;at++){const Mt=F.getCamera(at);if(V.isPointLight){const X=F.camera,st=F.matrix,wt=V.distance||X.far;wt!==X.far&&(X.far=wt,X.updateProjectionMatrix()),ir.setFromMatrixPosition(V.matrixWorld),X.position.copy(ir),Go.copy(X.position),Go.add(pM[at]),X.up.copy(mM[at]),X.lookAt(Go),X.updateMatrixWorld(),st.makeTranslation(-ir.x,-ir.y,-ir.z),gu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),F._frustum.setFromProjectionMatrix(gu,X.coordinateSystem,X.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)r.setRenderTarget(F.map,at),r.clear();else{at===0&&(r.setRenderTarget(F.map),r.clear());const X=F.getViewport(at);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),I.viewport(a)}n=F.getFrustum(at),M(x,b,Mt,V,$,this.type)}F.isPointLightShadow!==!0&&this.type===ar&&_(F,b),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(C,A,P)};function _(S,x){const b=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new sn(i.x,i.y,{format:$i,type:vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(x,null,b,f,v,null)}function y(S,x,b,C){let A=null;const P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)A=P;else if(A=b.isPointLight===!0?c:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=A.uuid,B=x.uuid;let L=l[I];L===void 0&&(L={},l[I]=L);let k=L[B];k===void 0&&(k=A.clone(),L[B]=k,x.addEventListener("dispose",T)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,C===ar?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const I=r.properties.get(A);I.light=b}return A}function M(S,x,b,C,A,P){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===ar)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const L=t.update(S),k=S.material;if(Array.isArray(k)){const V=L.groups;for(let F=0,tt=V.length;F<tt;F++){const G=V[F],K=k[G.materialIndex];if(K&&K.visible){const $=y(S,K,C,P);S.onBeforeShadow(r,S,x,b,L,$,G),r.renderBufferDirect(b,null,L,$,S,G),S.onAfterShadow(r,S,x,b,L,$,G)}}}else if(k.visible){const V=y(S,k,C,P);S.onBeforeShadow(r,S,x,b,L,V,null),r.renderBufferDirect(b,null,L,V,S,null),S.onAfterShadow(r,S,x,b,L,V,null)}}const B=S.children;for(let L=0,k=B.length;L<k;L++)M(B[L],x,b,C,A,P)}function T(S){S.target.removeEventListener("dispose",T);for(const b in l){const C=l[b],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function vM(r,t){function e(){let D=!1;const j=new ge;let J=null;const mt=new ge(0,0,0,0);return{setMask:function(dt){J!==dt&&!D&&(r.colorMask(dt,dt,dt,dt),J=dt)},setLocked:function(dt){D=dt},setClear:function(dt,ft,Ut,Yt,ct){ct===!0&&(dt*=Yt,ft*=Yt,Ut*=Yt),j.set(dt,ft,Ut,Yt),mt.equals(j)===!1&&(r.clearColor(dt,ft,Ut,Yt),mt.copy(j))},reset:function(){D=!1,J=null,mt.set(-1,0,0,0)}}}function n(){let D=!1,j=!1,J=null,mt=null,dt=null;return{setReversed:function(ft){if(j!==ft){const Ut=t.get("EXT_clip_control");ft?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),j=ft;const Yt=dt;dt=null,this.setClear(Yt)}},getReversed:function(){return j},setTest:function(ft){ft?yt(r.DEPTH_TEST):Ot(r.DEPTH_TEST)},setMask:function(ft){J!==ft&&!D&&(r.depthMask(ft),J=ft)},setFunc:function(ft){if(j&&(ft=Ep[ft]),mt!==ft){switch(ft){case ac:r.depthFunc(r.NEVER);break;case oc:r.depthFunc(r.ALWAYS);break;case cc:r.depthFunc(r.LESS);break;case Tr:r.depthFunc(r.LEQUAL);break;case lc:r.depthFunc(r.EQUAL);break;case hc:r.depthFunc(r.GEQUAL);break;case uc:r.depthFunc(r.GREATER);break;case dc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}mt=ft}},setLocked:function(ft){D=ft},setClear:function(ft){dt!==ft&&(dt=ft,j&&(ft=1-ft),r.clearDepth(ft))},reset:function(){D=!1,J=null,mt=null,dt=null,j=!1}}}function i(){let D=!1,j=null,J=null,mt=null,dt=null,ft=null,Ut=null,Yt=null,ct=null;return{setTest:function(It){D||(It?yt(r.STENCIL_TEST):Ot(r.STENCIL_TEST))},setMask:function(It){j!==It&&!D&&(r.stencilMask(It),j=It)},setFunc:function(It,Jt,bt){(J!==It||mt!==Jt||dt!==bt)&&(r.stencilFunc(It,Jt,bt),J=It,mt=Jt,dt=bt)},setOp:function(It,Jt,bt){(ft!==It||Ut!==Jt||Yt!==bt)&&(r.stencilOp(It,Jt,bt),ft=It,Ut=Jt,Yt=bt)},setLocked:function(It){D=It},setClear:function(It){ct!==It&&(r.clearStencil(It),ct=It)},reset:function(){D=!1,j=null,J=null,mt=null,dt=null,ft=null,Ut=null,Yt=null,ct=null}}}const s=new e,a=new n,o=new i;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,M=null,T=null,S=null,x=null,b=new Dt(0,0,0),C=0,A=!1,P=null,I=null,B=null,L=null,k=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,tt=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=tt>=2);let K=null,$={};const at=r.getParameter(r.SCISSOR_BOX),Mt=r.getParameter(r.VIEWPORT),X=new ge().fromArray(at),st=new ge().fromArray(Mt);function wt(D,j,J,mt){const dt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(D,ft),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ut=0;Ut<J;Ut++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,mt,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(j+Ut,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return ft}const Nt={};Nt[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),Nt[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Nt[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(r.DEPTH_TEST),a.setFunc(Tr),pt(!1),rt(Yl),yt(r.CULL_FACE),Q(Es);function yt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Ot(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function fe(D,j){return d[D]!==j?(r.bindFramebuffer(D,j),d[D]=j,D===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=j),D===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=j),!0):!1}function zt(D,j){let J=p,mt=!1;if(D){J=f.get(j),J===void 0&&(J=[],f.set(j,J));const dt=D.textures;if(J.length!==dt.length||J[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Ut=dt.length;ft<Ut;ft++)J[ft]=r.COLOR_ATTACHMENT0+ft;J.length=dt.length,mt=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,mt=!0);mt&&r.drawBuffers(J)}function Zt(D){return v!==D?(r.useProgram(D),v=D,!0):!1}const Wt={[Ms]:r.FUNC_ADD,[qf]:r.FUNC_SUBTRACT,[Xf]:r.FUNC_REVERSE_SUBTRACT};Wt[Yf]=r.MIN,Wt[Kf]=r.MAX;const it={[rc]:r.ZERO,[cl]:r.ONE,[Ku]:r.SRC_COLOR,[$u]:r.SRC_ALPHA,[tp]:r.SRC_ALPHA_SATURATE,[Qf]:r.DST_COLOR,[Zf]:r.DST_ALPHA,[$f]:r.ONE_MINUS_SRC_COLOR,[ll]:r.ONE_MINUS_SRC_ALPHA,[jf]:r.ONE_MINUS_DST_COLOR,[Jf]:r.ONE_MINUS_DST_ALPHA,[ep]:r.CONSTANT_COLOR,[np]:r.ONE_MINUS_CONSTANT_COLOR,[ip]:r.CONSTANT_ALPHA,[sp]:r.ONE_MINUS_CONSTANT_ALPHA};function Q(D,j,J,mt,dt,ft,Ut,Yt,ct,It){if(D===Es){m===!0&&(Ot(r.BLEND),m=!1);return}if(m===!1&&(yt(r.BLEND),m=!0),D!==ol){if(D!==g||It!==A){if((_!==Ms||T!==Ms)&&(r.blendEquation(r.FUNC_ADD),_=Ms,T=Ms),It)switch(D){case mr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ws:r.blendFunc(r.ONE,r.ONE);break;case Kl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $l:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Kt("WebGLState: Invalid blending: ",D);break}else switch(D){case mr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ws:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Kl:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",D);break}y=null,M=null,S=null,x=null,b.set(0,0,0),C=0,g=D,A=It}return}dt=dt||j,ft=ft||J,Ut=Ut||mt,(j!==_||dt!==T)&&(r.blendEquationSeparate(Wt[j],Wt[dt]),_=j,T=dt),(J!==y||mt!==M||ft!==S||Ut!==x)&&(r.blendFuncSeparate(it[J],it[mt],it[ft],it[Ut]),y=J,M=mt,S=ft,x=Ut),(Yt.equals(b)===!1||ct!==C)&&(r.blendColor(Yt.r,Yt.g,Yt.b,ct),b.copy(Yt),C=ct),g=D,A=!1}function U(D,j){D.side===Te?Ot(r.CULL_FACE):yt(r.CULL_FACE);let J=D.side===Ze;j&&(J=!J),pt(J),D.blending===mr&&D.transparent===!1?Q(Es):Q(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const mt=D.stencilWrite;o.setTest(mt),mt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),St(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):Ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function pt(D){P!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),P=D)}function rt(D){D!==Hf?(yt(r.CULL_FACE),D!==I&&(D===Yl?r.cullFace(r.BACK):D===Vf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ot(r.CULL_FACE),I=D}function Rt(D){D!==B&&(F&&r.lineWidth(D),B=D)}function St(D,j,J){D?(yt(r.POLYGON_OFFSET_FILL),(L!==j||k!==J)&&(L=j,k=J,a.getReversed()&&(j=-j,J=-J),r.polygonOffset(j,J))):Ot(r.POLYGON_OFFSET_FILL)}function Ht(D){D?yt(r.SCISSOR_TEST):Ot(r.SCISSOR_TEST)}function Xt(D){D===void 0&&(D=r.TEXTURE0+V-1),K!==D&&(r.activeTexture(D),K=D)}function te(D,j,J){J===void 0&&(K===null?J=r.TEXTURE0+V-1:J=K);let mt=$[J];mt===void 0&&(mt={type:void 0,texture:void 0},$[J]=mt),(mt.type!==D||mt.texture!==j)&&(K!==J&&(r.activeTexture(J),K=J),r.bindTexture(D,j||Nt[D]),mt.type=D,mt.texture=j)}function z(){const D=$[K];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _e(){try{r.compressedTexImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function $t(){try{r.compressedTexImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function le(){try{r.texSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function gt(){try{r.texSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function be(){try{r.compressedTexSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Gt(){try{r.compressedTexSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Vt(){try{r.texStorage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function R(){try{r.texStorage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function E(){try{r.texImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function q(){try{r.texImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function ot(D){return u[D]!==void 0?u[D]:r.getParameter(D)}function et(D,j){u[D]!==j&&(r.pixelStorei(D,j),u[D]=j)}function lt(D){X.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),X.copy(D))}function ut(D){st.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),st.copy(D))}function nt(D,j){let J=l.get(j);J===void 0&&(J=new WeakMap,l.set(j,J));let mt=J.get(D);mt===void 0&&(mt=r.getUniformBlockIndex(j,D.name),r.uniformBlockBinding(j,mt,mt),J.set(D,mt))}function Z(D,j,J){const dt=l.get(j).get(D);c[dt]!==J&&(r.bindBufferBase(r.UNIFORM_BUFFER,dt,J),c[dt]=J)}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,$={},d={},c={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,M=null,T=null,S=null,x=null,b=new Dt(0,0,0),C=0,A=!1,P=null,I=null,B=null,L=null,k=null,X.set(0,0,r.canvas.width,r.canvas.height),st.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:yt,disable:Ot,bindFramebuffer:fe,drawBuffers:zt,useProgram:Zt,setBlending:Q,setMaterial:U,setFlipSided:pt,setCullFace:rt,setLineWidth:Rt,setPolygonOffset:St,setScissorTest:Ht,activeTexture:Xt,bindTexture:te,unbindTexture:z,compressedTexImage2D:_e,compressedTexImage3D:$t,texImage2D:E,texImage3D:q,pixelStorei:et,getParameter:ot,updateUBOMapping:nt,uniformBlockBinding:Z,texStorage2D:Vt,texStorage3D:R,texSubImage2D:le,texSubImage3D:gt,compressedTexSubImage2D:be,compressedTexSubImage3D:Gt,scissor:lt,viewport:ut,reset:xt}}function xM(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):Pr("canvas")}function _(R,E,q){let ot=1;const et=Vt(R);if((et.width>q||et.height>q)&&(ot=q/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const lt=Math.floor(ot*et.width),ut=Math.floor(ot*et.height);d===void 0&&(d=g(lt,ut));const nt=E?g(lt,ut):d;return nt.width=lt,nt.height=ut,nt.getContext("2d").drawImage(R,0,0,lt,ut),Bt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+ut+")."),nt}else return"data"in R&&Bt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function y(R){return R.generateMipmaps}function M(R){r.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(R,E,q,ot,et,lt=!1){if(R!==null){if(r[R]!==void 0)return r[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;ot&&(ut=t.get("EXT_texture_norm16"),ut||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=E;if(E===r.RED&&(q===r.FLOAT&&(nt=r.R32F),q===r.HALF_FLOAT&&(nt=r.R16F),q===r.UNSIGNED_BYTE&&(nt=r.R8),q===r.UNSIGNED_SHORT&&ut&&(nt=ut.R16_EXT),q===r.SHORT&&ut&&(nt=ut.R16_SNORM_EXT)),E===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.R8UI),q===r.UNSIGNED_SHORT&&(nt=r.R16UI),q===r.UNSIGNED_INT&&(nt=r.R32UI),q===r.BYTE&&(nt=r.R8I),q===r.SHORT&&(nt=r.R16I),q===r.INT&&(nt=r.R32I)),E===r.RG&&(q===r.FLOAT&&(nt=r.RG32F),q===r.HALF_FLOAT&&(nt=r.RG16F),q===r.UNSIGNED_BYTE&&(nt=r.RG8),q===r.UNSIGNED_SHORT&&ut&&(nt=ut.RG16_EXT),q===r.SHORT&&ut&&(nt=ut.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RG8UI),q===r.UNSIGNED_SHORT&&(nt=r.RG16UI),q===r.UNSIGNED_INT&&(nt=r.RG32UI),q===r.BYTE&&(nt=r.RG8I),q===r.SHORT&&(nt=r.RG16I),q===r.INT&&(nt=r.RG32I)),E===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),q===r.UNSIGNED_INT&&(nt=r.RGB32UI),q===r.BYTE&&(nt=r.RGB8I),q===r.SHORT&&(nt=r.RGB16I),q===r.INT&&(nt=r.RGB32I)),E===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),q===r.UNSIGNED_INT&&(nt=r.RGBA32UI),q===r.BYTE&&(nt=r.RGBA8I),q===r.SHORT&&(nt=r.RGBA16I),q===r.INT&&(nt=r.RGBA32I)),E===r.RGB&&(q===r.UNSIGNED_SHORT&&ut&&(nt=ut.RGB16_EXT),q===r.SHORT&&ut&&(nt=ut.RGB16_SNORM_EXT),q===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(nt=r.R11F_G11F_B10F)),E===r.RGBA){const Z=lt?Ba:re.getTransfer(et);q===r.FLOAT&&(nt=r.RGBA32F),q===r.HALF_FLOAT&&(nt=r.RGBA16F),q===r.UNSIGNED_BYTE&&(nt=Z===pe?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT&&ut&&(nt=ut.RGBA16_EXT),q===r.SHORT&&ut&&(nt=ut.RGBA16_SNORM_EXT),q===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(R,E){let q;return R?E===null||E===Pn||E===Ls?q=r.DEPTH24_STENCIL8:E===pn?q=r.DEPTH32F_STENCIL8:E===wr&&(q=r.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pn||E===Ls?q=r.DEPTH_COMPONENT24:E===pn?q=r.DEPTH_COMPONENT32F:E===wr&&(q=r.DEPTH_COMPONENT16),q}function b(R,E){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==Ue?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){const E=new WeakRef(R);n.get(R).__ref=E,p.add(E),v.register(R,E,E)}function A(R){const E=n.get(R).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function P(R){B(R.target)}function I(R){L(R.target)}function B(R){R.removeEventListener("dispose",P),A(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",I),A(R),tt(R)}function k(){for(const R of p){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):B(E))}p.clear(),u.clear()}function V(R){const E=n.get(R);if(E.__webglInit===void 0)return;const q=R.source,ot=f.get(q);if(ot){const et=ot[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&F(R),Object.keys(ot).length===0&&f.delete(q)}n.remove(R)}function F(R){const E=n.get(R);r.deleteTexture(E.__webglTexture);const q=R.source,ot=f.get(q);delete ot[E.__cacheKey],a.memory.textures--}function tt(R){const E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const q=R.depthTexture;if(q&&q.renderTarget===R&&B(q),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let lt=0;lt<E.__webglFramebuffer[et].length;lt++)r.deleteFramebuffer(E.__webglFramebuffer[et][lt]);else r.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)r.deleteFramebuffer(E.__webglFramebuffer[et]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ot=R.textures;for(let et=0,lt=ot.length;et<lt;et++){const ut=n.get(ot[et]);ut.__webglTexture&&(r.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(ot[et])}n.remove(R)}let G=0;function K(){G=0}function $(){return G}function at(R){G=R}function Mt(){const R=G;return R>=i.maxTextures&&Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,R}function X(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function st(R,E){const q=n.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){const ot=R.image;if(ot===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{U(q,R,E);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+E)}function wt(R,E){const q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){U(q,R,E);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+E)}function Nt(R,E){const q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){U(q,R,E);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+E)}function yt(R,E){const q=n.get(R);if(R.version>0&&q.__version!==R.version){pt(q,R,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+E)}const Ot={[ci]:r.REPEAT,[En]:r.CLAMP_TO_EDGE,[Fa]:r.MIRRORED_REPEAT},fe={[Fe]:r.NEAREST,[sd]:r.NEAREST_MIPMAP_NEAREST,[or]:r.NEAREST_MIPMAP_LINEAR,[Ue]:r.LINEAR,[wa]:r.LINEAR_MIPMAP_NEAREST,[wn]:r.LINEAR_MIPMAP_LINEAR},zt={[gp]:r.NEVER,[ud]:r.ALWAYS,[vp]:r.LESS,[Ml]:r.LEQUAL,[xp]:r.EQUAL,[hd]:r.GEQUAL,[_p]:r.GREATER,[Mp]:r.NOTEQUAL};function Zt(R,E){if(E.type===pn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ue||E.magFilter===wa||E.magFilter===or||E.magFilter===wn||E.minFilter===Ue||E.minFilter===wa||E.minFilter===or||E.minFilter===wn)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,Ot[E.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Ot[E.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Ot[E.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,fe[E.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,fe[E.minFilter]),E.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,zt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Fe||E.minFilter!==or&&E.minFilter!==wn||E.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Wt(R,E){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",P),C(E));const ot=E.source;let et=f.get(ot);et===void 0&&(et={},f.set(ot,et));const lt=X(E);if(lt!==R.__cacheKey){et[lt]===void 0&&(et[lt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,q=!0),et[lt].usedTimes++;const ut=et[R.__cacheKey];ut!==void 0&&(et[R.__cacheKey].usedTimes--,ut.usedTimes===0&&F(E)),R.__cacheKey=lt,R.__webglTexture=et[lt].texture}return q}function it(R,E,q){return Math.floor(Math.floor(R/q)/E)}function Q(R,E,q,ot){const lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,q,ot,E.data);else{lt.sort((D,j)=>D.start-j.start);let ut=0;for(let D=1;D<lt.length;D++){const j=lt[ut],J=lt[D],mt=j.start+j.count,dt=it(J.start,E.width,4),ft=it(j.start,E.width,4);J.start<=mt+1&&dt===ft&&it(J.start+J.count-1,E.width,4)===dt?j.count=Math.max(j.count,J.start+J.count-j.start):(++ut,lt[ut]=J)}lt.length=ut+1;const nt=e.getParameter(r.UNPACK_ROW_LENGTH),Z=e.getParameter(r.UNPACK_SKIP_PIXELS),xt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let D=0,j=lt.length;D<j;D++){const J=lt[D],mt=Math.floor(J.start/4),dt=Math.ceil(J.count/4),ft=mt%E.width,Ut=Math.floor(mt/E.width),Yt=dt,ct=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(r.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(r.TEXTURE_2D,0,ft,Ut,Yt,ct,q,ot,E.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,nt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(r.UNPACK_SKIP_ROWS,xt)}}function U(R,E,q){let ot=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=r.TEXTURE_3D);const et=Wt(R,E),lt=E.source;e.bindTexture(ot,R.__webglTexture,r.TEXTURE0+q);const ut=n.get(lt);if(lt.version!==ut.__version||et===!0){if(e.activeTexture(r.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ct=re.getPrimaries(re.workingColorSpace),It=E.colorSpace===bn?null:re.getPrimaries(E.colorSpace),Jt=E.colorSpace===bn||ct===It?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=_(E.image,!1,i.maxTextureSize);Z=Gt(E,Z);const xt=s.convert(E.format,E.colorSpace),D=s.convert(E.type);let j=S(E.internalFormat,xt,D,E.normalized,E.colorSpace,E.isVideoTexture);Zt(ot,E);let J;const mt=E.mipmaps,dt=E.isVideoTexture!==!0,ft=ut.__version===void 0||et===!0,Ut=lt.dataReady,Yt=b(E,Z);if(E.isDepthTexture)j=x(E.format===Ei,E.type),ft&&(dt?e.texStorage2D(r.TEXTURE_2D,1,j,Z.width,Z.height):e.texImage2D(r.TEXTURE_2D,0,j,Z.width,Z.height,0,xt,D,null));else if(E.isDataTexture)if(mt.length>0){dt&&ft&&e.texStorage2D(r.TEXTURE_2D,Yt,j,mt[0].width,mt[0].height);for(let ct=0,It=mt.length;ct<It;ct++)J=mt[ct],dt?Ut&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,J.width,J.height,xt,D,J.data):e.texImage2D(r.TEXTURE_2D,ct,j,J.width,J.height,0,xt,D,J.data);E.generateMipmaps=!1}else dt?(ft&&e.texStorage2D(r.TEXTURE_2D,Yt,j,Z.width,Z.height),Ut&&Q(E,Z,xt,D)):e.texImage2D(r.TEXTURE_2D,0,j,Z.width,Z.height,0,xt,D,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&ft&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Yt,j,mt[0].width,mt[0].height,Z.depth);for(let ct=0,It=mt.length;ct<It;ct++)if(J=mt[ct],E.format!==mn)if(xt!==null)if(dt){if(Ut)if(E.layerUpdates.size>0){const Jt=$h(J.width,J.height,E.format,E.type);for(const bt of E.layerUpdates){const ue=J.data.subarray(bt*Jt/J.data.BYTES_PER_ELEMENT,(bt+1)*Jt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,bt,J.width,J.height,1,xt,ue)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,Z.depth,xt,J.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,j,J.width,J.height,Z.depth,0,J.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Ut&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,Z.depth,xt,D,J.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ct,j,J.width,J.height,Z.depth,0,xt,D,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&ft&&e.texStorage2D(r.TEXTURE_2D,Yt,j,mt[0].width,mt[0].height);for(let ct=0,It=mt.length;ct<It;ct++)J=mt[ct],E.format!==mn?xt!==null?dt?Ut&&e.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,J.width,J.height,xt,J.data):e.compressedTexImage2D(r.TEXTURE_2D,ct,j,J.width,J.height,0,J.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Ut&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,J.width,J.height,xt,D,J.data):e.texImage2D(r.TEXTURE_2D,ct,j,J.width,J.height,0,xt,D,J.data)}else if(E.isDataArrayTexture)if(dt){if(ft&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Yt,j,Z.width,Z.height,Z.depth),Ut)if(E.layerUpdates.size>0){const ct=$h(Z.width,Z.height,E.format,E.type);for(const It of E.layerUpdates){const Jt=Z.data.subarray(It*ct/Z.data.BYTES_PER_ELEMENT,(It+1)*ct/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,It,Z.width,Z.height,1,xt,D,Jt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,xt,D,Z.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,j,Z.width,Z.height,Z.depth,0,xt,D,Z.data);else if(E.isData3DTexture)dt?(ft&&e.texStorage3D(r.TEXTURE_3D,Yt,j,Z.width,Z.height,Z.depth),Ut&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,xt,D,Z.data)):e.texImage3D(r.TEXTURE_3D,0,j,Z.width,Z.height,Z.depth,0,xt,D,Z.data);else if(E.isFramebufferTexture){if(ft)if(dt)e.texStorage2D(r.TEXTURE_2D,Yt,j,Z.width,Z.height);else{let ct=Z.width,It=Z.height;for(let Jt=0;Jt<Yt;Jt++)e.texImage2D(r.TEXTURE_2D,Jt,j,ct,It,0,xt,D,null),ct>>=1,It>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in r){const ct=r.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Z.parentNode!==ct){ct.appendChild(Z),u.add(E),ct.onpaint=It=>{const Jt=It.changedElements;for(const bt of u)Jt.includes(bt.image)&&(bt.needsUpdate=!0)},ct.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Z);else{const Jt=r.RGBA,bt=r.RGBA,ue=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Jt,bt,ue,Z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(mt.length>0){if(dt&&ft){const ct=Vt(mt[0]);e.texStorage2D(r.TEXTURE_2D,Yt,j,ct.width,ct.height)}for(let ct=0,It=mt.length;ct<It;ct++)J=mt[ct],dt?Ut&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,xt,D,J):e.texImage2D(r.TEXTURE_2D,ct,j,xt,D,J);E.generateMipmaps=!1}else if(dt){if(ft){const ct=Vt(Z);e.texStorage2D(r.TEXTURE_2D,Yt,j,ct.width,ct.height)}Ut&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,D,Z)}else e.texImage2D(r.TEXTURE_2D,0,j,xt,D,Z);y(E)&&E.mipmapsAutoUpdate===!0&&M(ot),ut.__version=lt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function pt(R,E,q){if(E.image.length!==6)return;const ot=Wt(R,E),et=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+q);const lt=n.get(et);if(et.version!==lt.__version||ot===!0){e.activeTexture(r.TEXTURE0+q);const ut=re.getPrimaries(re.workingColorSpace),nt=E.colorSpace===bn?null:re.getPrimaries(E.colorSpace),Z=E.colorSpace===bn||ut===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const xt=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,j=[];for(let bt=0;bt<6;bt++)!xt&&!D?j[bt]=_(E.image[bt],!0,i.maxCubemapSize):j[bt]=D?E.image[bt].image:E.image[bt],j[bt]=Gt(E,j[bt]);const J=j[0],mt=s.convert(E.format,E.colorSpace),dt=s.convert(E.type);let ft=S(E.internalFormat,mt,dt,E.normalized,E.colorSpace);const Ut=E.isVideoTexture!==!0,Yt=lt.__version===void 0||ot===!0,ct=et.dataReady;let It=b(E,J);Zt(r.TEXTURE_CUBE_MAP,E);let Jt;if(E.isDepthTexture){if(ft=x(E.format===Ei,E.type),Yt)if(Ut)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,ft,J.width,J.height);else for(let bt=0;bt<6;bt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ft,J.width,J.height,0,mt,dt,null)}else if(xt){Ut&&Yt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,It,ft,J.width,J.height);for(let bt=0;bt<6;bt++){Jt=j[bt].mipmaps;for(let ue=0;ue<Jt.length;ue++){const Le=Jt[ue];E.format!==mn?mt!==null?Ut?ct&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,0,0,Le.width,Le.height,mt,Le.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,ft,Le.width,Le.height,0,Le.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,0,0,Le.width,Le.height,mt,dt,Le.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,ft,Le.width,Le.height,0,mt,dt,Le.data)}}}else{if(Jt=E.mipmaps,Ut&&Yt){Jt.length>0&&It++;const bt=Vt(j[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,It,ft,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(D){Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,j[bt].width,j[bt].height,mt,dt,j[bt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ft,j[bt].width,j[bt].height,0,mt,dt,j[bt].data);for(let ue=0;ue<Jt.length;ue++){const rn=Jt[ue].image[bt].image;Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,0,0,rn.width,rn.height,mt,dt,rn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,ft,rn.width,rn.height,0,mt,dt,rn.data)}}else{Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,mt,dt,j[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ft,mt,dt,j[bt]);for(let ue=0;ue<Jt.length;ue++){const Le=Jt[ue];Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,0,0,mt,dt,Le.image[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,ft,mt,dt,Le.image[bt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),lt.__version=et.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function rt(R,E,q,ot,et,lt){const ut=s.convert(q.format,q.colorSpace),nt=s.convert(q.type),Z=S(q.internalFormat,ut,nt,q.normalized,q.colorSpace),xt=n.get(E),D=n.get(q);if(D.__renderTarget=E,!xt.__hasExternalTextures){const j=Math.max(1,E.width>>lt),J=Math.max(1,E.height>>lt);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,Z,j,J,E.depth,0,ut,nt,null):e.texImage2D(et,lt,Z,j,J,0,ut,nt,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),gt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,et,D.__webglTexture,0,le(E)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ot,et,D.__webglTexture,lt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(R,E,q){if(r.bindRenderbuffer(r.RENDERBUFFER,R),E.depthBuffer){const ot=E.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,lt=x(E.stencilBuffer,et),ut=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;gt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le(E),lt,E.width,E.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,le(E),lt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,lt,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,R)}else{const ot=E.textures;for(let et=0;et<ot.length;et++){const lt=ot[et],ut=s.convert(lt.format,lt.colorSpace),nt=s.convert(lt.type),Z=S(lt.internalFormat,ut,nt,lt.normalized,lt.colorSpace);gt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le(E),Z,E.width,E.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,le(E),Z,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Z,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function St(R,E,q){const ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(E.depthTexture);et.__renderTarget=E;const lt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),ot?yt(E.depthTexture,0):st(E.depthTexture,0);const ut=et.__webglTexture,nt=le(E),Z=ot?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,xt=E.depthTexture.format===Ei?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ri)gt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,Z,ut,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,xt,Z,ut,0);else if(E.depthTexture.format===Ei)gt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,Z,ut,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,xt,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(R){const E=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const ot=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){const et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=ot}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let ot=0;ot<6;ot++)St(E.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?St(E.__webglFramebuffer[0],R,0):St(E.__webglFramebuffer,R,0);else if(q){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=r.createRenderbuffer(),Rt(E.__webglDepthbuffer[ot],R,!1);else{const et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[ot];r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Rt(E.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,lt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(R,E,q){const ot=n.get(R);E!==void 0&&rt(ot.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&Ht(R)}function te(R){const E=R.texture,q=n.get(R),ot=n.get(E);R.addEventListener("dispose",I),C(R);const et=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ut=et.length>1;if(ut||(ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture()),ot.__version=E.version,a.memory.textures++),lt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let Z=0;Z<E.mipmaps.length;Z++)q.__webglFramebuffer[nt][Z]=r.createFramebuffer()}else q.__webglFramebuffer[nt]=r.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)q.__webglFramebuffer[nt]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(ut)for(let nt=0,Z=et.length;nt<Z;nt++){const xt=n.get(et[nt]);xt.__webglTexture===void 0&&(xt.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<et.length;nt++){const Z=et[nt];q.__webglColorRenderbuffer[nt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);const xt=s.convert(Z.format,Z.colorSpace),D=s.convert(Z.type),j=S(Z.internalFormat,xt,D,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),J=le(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,j,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),Rt(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(lt){e.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture),Zt(r.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)rt(q.__webglFramebuffer[nt][Z],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Z);else rt(q.__webglFramebuffer[nt],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);y(E)?M(r.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let nt=0,Z=et.length;nt<Z;nt++){const xt=et[nt],D=n.get(xt);let j=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(j,D.__webglTexture),Zt(j,xt),rt(q.__webglFramebuffer,R,xt,r.COLOR_ATTACHMENT0+nt,j,0),y(xt)&&M(j)}e.unbindTexture()}else{let nt=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(nt,ot.__webglTexture),Zt(nt,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)rt(q.__webglFramebuffer[Z],R,E,r.COLOR_ATTACHMENT0,nt,Z);else rt(q.__webglFramebuffer,R,E,r.COLOR_ATTACHMENT0,nt,0);y(E)?M(nt):E.mipmaps.length>0&&r.texParameteri(nt,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ht(R)}function z(R){const E=R.textures;for(let q=0,ot=E.length;q<ot;q++){const et=E[q];if(y(et)&&et.mipmapsAutoUpdate===!0){const lt=T(R),ut=n.get(et).__webglTexture;e.bindTexture(lt,ut),M(lt),e.unbindTexture()}}}const _e=[];function $t(R){if(R.samples>0){if(gt(R)===!1){const E=R.textures,q=R.width,ot=R.height;let et=r.COLOR_BUFFER_BIT;const lt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=n.get(R),nt=E.length>1;if(nt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),nt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ut.__webglColorRenderbuffer[xt]);const D=n.get(E[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,D,0)}r.blitFramebuffer(0,0,q,ot,0,0,q,ot,et,r.NEAREST),c===!0&&(_e.length=0,_e.push(r.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&_e.push(lt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),nt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,ut.__webglColorRenderbuffer[xt]);const D=n.get(E[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,D,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const E=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function le(R){return Math.min(i.maxSamples,R.samples)}function gt(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(R){const E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Gt(R,E){const q=R.colorSpace,ot=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==hn&&q!==bn&&(re.getTransfer(q)===pe?(ot!==mn||et!==cn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",q)),E}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Mt,this.resetTextureUnits=K,this.getTextureUnits=$,this.setTextureUnits=at,this.setTexture2D=st,this.setTexture2DArray=wt,this.setTexture3D=Nt,this.setTextureCube=yt,this.rebindTextures=Xt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=gt,this.dispose=k}function _M(r,t){function e(n,i=bn){let s;const a=re.getTransfer(i);if(n===cn)return r.UNSIGNED_BYTE;if(n===dl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===od)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===rd)return r.BYTE;if(n===ad)return r.SHORT;if(n===wr)return r.UNSIGNED_SHORT;if(n===ul)return r.INT;if(n===Pn)return r.UNSIGNED_INT;if(n===pn)return r.FLOAT;if(n===vn)return r.HALF_FLOAT;if(n===cd)return r.ALPHA;if(n===ml)return r.RGB;if(n===mn)return r.RGBA;if(n===Ri)return r.DEPTH_COMPONENT;if(n===Ei)return r.DEPTH_STENCIL;if(n===gl)return r.RED;if(n===vl)return r.RED_INTEGER;if(n===$i)return r.RG;if(n===xl)return r.RG_INTEGER;if(n===_l)return r.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(a===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===pc||n===mc||n===gc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===xc||n===_c||n===Mc||n===yc||n===Oa||n===Sc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vc||n===xc)return a===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_c)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return s.COMPRESSED_R11_EAC;if(n===yc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return s.COMPRESSED_RG11_EAC;if(n===Sc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bc||n===Tc||n===Ec||n===wc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic||n===Dc||n===Nc||n===Uc||n===Fc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===zc||n===Bc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Oc)return a===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===Gc||n===za||n===Hc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===kc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`;class SM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new wd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pe({vertexShader:MM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bM extends Qi{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",m=new SM,g={},_=e.getContextAttributes();let y=null,M=null;const T=[],S=[],x=new ht;let b=null,C=null;const A=new nn;A.viewport=new ge;const P=new nn;P.viewport=new ge;const I=[A,P],B=new w0;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=T[X];return st===void 0&&(st=new vo,T[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=T[X];return st===void 0&&(st=new vo,T[X]=st),st.getGripSpace()},this.getHand=function(X){let st=T[X];return st===void 0&&(st=new vo,T[X]=st),st.getHandSpace()};function V(X){const st=S.indexOf(X.inputSource);if(st===-1)return;const wt=T[st];wt!==void 0&&(wt.update(X.inputSource,X.frame,l||a),wt.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",tt);for(let X=0;X<T.length;X++){const st=S[X];st!==null&&(S[X]=null,T[X].disconnect(st))}L=null,k=null,m.reset();for(const X in g)delete g[X];if(t.setRenderTarget(y),f=null,d=null,u=null,i=null,M=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){const X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",F),i.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Nt=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Ei:Ri,Nt=_.stencil?Ls:Pn);const Ot={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ot),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new sn(d.textureWidth,d.textureHeight,{format:mn,type:cn,depthTexture:new Zi(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:mn,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(X){for(let st=0;st<X.removed.length;st++){const wt=X.removed[st],Nt=S.indexOf(wt);Nt>=0&&(S[Nt]=null,T[Nt].disconnect(wt))}for(let st=0;st<X.added.length;st++){const wt=X.added[st];let Nt=S.indexOf(wt);if(Nt===-1){for(let Ot=0;Ot<T.length;Ot++)if(Ot>=S.length){S.push(wt),Nt=Ot;break}else if(S[Ot]===null){S[Ot]=wt,Nt=Ot;break}if(Nt===-1)break}const yt=T[Nt];yt&&yt.connect(wt)}}function G(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let st=X.near,wt=X.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),B.near=P.near=A.near=st,B.far=P.far=A.far=wt,(L!==B.near||k!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,k=B.far),B.layers.mask=X.layers.mask|6,A.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;const Nt=X.parent,yt=B.cameras;G(B,Nt);for(let Ot=0;Ot<yt.length;Ot++)G(yt[Ot],Nt);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),K(X,B,Nt)};function K(X,st,wt){wt===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(wt.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Is*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(X){return g[X]};let $=null;function at(X,st){if(h=st.getViewerPose(l||a),p=st,h!==null){const wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;wt.length!==B.cameras.length&&(B.cameras.length=0,Nt=!0);for(let zt=0;zt<wt.length;zt++){const Zt=wt[zt];let Wt=null;if(f!==null)Wt=f.getViewport(Zt);else{const Q=u.getViewSubImage(d,Zt);Wt=Q.viewport,zt===0&&(t.setRenderTargetTextures(M,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(M))}let it=I[zt];it===void 0&&(it=new nn,it.layers.enable(zt),it.viewport=new ge,I[zt]=it),it.matrix.fromArray(Zt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Zt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),zt===0&&(B.matrix.copy(it.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Nt===!0&&B.cameras.push(it)}const yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const zt=u.getDepthInformation(wt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,i.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<wt.length;zt++){const Zt=wt[zt].camera;if(Zt){let Wt=g[Zt];Wt||(Wt=new wd,g[Zt]=Wt);const it=u.getCameraImage(Zt);Wt.sourceTexture=it}}}}for(let wt=0;wt<T.length;wt++){const Nt=S[wt],yt=T[wt];Nt!==null&&yt!==void 0&&yt.update(Nt,st,l||a)}$&&$(X,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}const Mt=new Gd;Mt.setAnimationLoop(at),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}}const TM=new kt,Jd=new jt;Jd.set(-1,0,0,0,1,0,0,0,1);function EM(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ud(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ze&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ze&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(TM.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ze&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wM(r,t,e,n){let i={},s={};function a(_,y){const M=y.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,y){let M=i[_.id];M===void 0&&(p(_),M=c(_),i[_.id]=M,_.addEventListener("dispose",m));const T=y.program;n.updateUBOMapping(_,T);const S=t.render.frame;s[_.id]!==S&&(l(_),s[_.id]=S)}function c(_){const y=r.createBuffer(),M=_.__size,T=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,M,T),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function l(_){const y=i[_.id],M=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){const b=M[S];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],S,C,T);else h(b,S,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,y,M,T){if(d(_,y,M,T)===!0){const S=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){const A=x[C],P=v(A,!0);u(A,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function d(_,y,M,T){const S=_.value,x=y+"_"+M;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);const b=T[x];let C=!1;for(let A=0;A<S.length;A++)f(S[A],b,A)===!0&&(C=!0);return C}return f(S,T,x)}function f(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{const T=y[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){const y=_.uniforms;let M=0;const T=16;for(let x=0,b=y.length;x<b;x++){const C=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,P=C.length;A<P;A++){const I=C[A],B=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(y[x])||Array.isArray(I.value);let k=M;for(let F=0,tt=B.length;F<tt;F++){const G=B[F],K=v(G,L),$=M%T,at=$%K.boundary,Mt=$+at;M+=at,Mt!==0&&T-Mt<K.storage&&(M+=T-Mt),F===0&&(k=M),M+=K.storage}const V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((M-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}const S=M%T;return S>0&&(M+=T-S),_.__size=M,_.__cache={},this}function v(_,y){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const y=_.target;y.removeEventListener("dispose",m),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function g(){for(const _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:a,update:o,dispose:g}}const AM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fn=null;function RM(){return Fn===null&&(Fn=new Al(AM,16,16,$i,vn),Fn.name="DFG_LUT",Fn.minFilter=Ue,Fn.magFilter=Ue,Fn.wrapS=En,Fn.wrapT=En,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}class CM{constructor(t={}){const{canvas:e=bp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=f,m=new Set([_l,xl,vl]),g=new Set([cn,Pn,wr,Ls,dl,fl]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,S=null;const x=[],b=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1,I=null,B=null,L=null,k=null;this._outputColorSpace=ye;let V=0,F=0,tt=null,G=-1,K=null;const $=new ge,at=new ge;let Mt=null;const X=new Dt(0);let st=0,wt=e.width,Nt=e.height,yt=1,Ot=null,fe=null;const zt=new ge(0,0,wt,Nt),Zt=new ge(0,0,wt,Nt);let Wt=!1;const it=new Lr,Q=new Cl;let U=!1,pt=!1;const rt=new kt,Rt=new N,St=new ge,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function te(){return tt===null?yt:1}let z=n;function _e(w,O){return e.getContext(w,O)}let $t,le,gt,be,Gt,Vt,R,E,q,ot,et,lt,ut,nt,Z,xt,D,j,J,mt,dt,ft,Ut;try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${al}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),z===null){const O="webgl2";if(z=_e(O,w),z===null)throw _e(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(w){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Kt("WebGLRenderer: "+w.message),w}function Yt(){$t=new Ix(z),$t.init(),dt=new _M(z,$t),le=new yx(z,$t,t,dt),gt=new vM(z,$t),le.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),B=z.createFramebuffer(),L=z.createFramebuffer(),k=z.createFramebuffer(),be=new Ux(z),Gt=new iM,Vt=new xM(z,$t,gt,Gt,le,dt,be),R=new Lx(A),E=new O0(z),ft=new _x(z,E),q=new Dx(z,E,be,ft),ot=new Ox(z,q,E,ft,be),j=new Fx(z,le,Vt),Z=new Sx(Gt),et=new nM(A,R,$t,le,ft,Z),lt=new EM(A,Gt),ut=new rM,nt=new uM($t),D=new xx(A,R,gt,ot,p,c),xt=new gM(A,ot,le),Ut=new wM(z,be,le,gt),J=new Mx(z,$t,be),mt=new Nx(z,$t,be),be.programs=et.programs,A.capabilities=le,A.extensions=$t,A.properties=Gt,A.renderLists=ut,A.shadowMap=xt,A.state=gt,A.info=be}v!==cn&&(C=new Bx(v,e.width,e.height,o,i,s));const ct=new bM(A,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=$t.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=$t.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(w){w!==void 0&&(yt=w,this.setSize(wt,Nt,!1))},this.getSize=function(w){return w.set(wt,Nt)},this.setSize=function(w,O,Y=!0){if(ct.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=w,Nt=O,e.width=Math.floor(w*yt),e.height=Math.floor(O*yt),Y===!0&&(e.style.width=w+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(wt*yt,Nt*yt).floor()},this.setDrawingBufferSize=function(w,O,Y){wt=w,Nt=O,yt=Y,e.width=Math.floor(w*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===cn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(zt)},this.setViewport=function(w,O,Y,H){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,O,Y,H),gt.viewport($.copy(zt).multiplyScalar(te()).round())},this.getScissor=function(w){return w.copy(Zt)},this.setScissor=function(w,O,Y,H){w.isVector4?Zt.set(w.x,w.y,w.z,w.w):Zt.set(w,O,Y,H),gt.scissor(at.copy(Zt).multiplyScalar(te()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){gt.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){Ot=w},this.setTransparentSort=function(w){fe=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Y=!0){let H=0;if(w){let W=!1;if(tt!==null){const vt=tt.texture.format;W=m.has(vt)}if(W){const vt=tt.texture.type,At=g.has(vt),_t=D.getClearColor(),Tt=D.getClearAlpha(),Ft=_t.r,Qt=_t.g,ae=_t.b;At?(_[0]=Ft,_[1]=Qt,_[2]=ae,_[3]=Tt,z.clearBufferuiv(z.COLOR,0,_)):(y[0]=Ft,y[1]=Qt,y[2]=ae,y[3]=Tt,z.clearBufferiv(z.COLOR,0,y))}else H|=z.COLOR_BUFFER_BIT}O&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),D.dispose(),ut.dispose(),nt.dispose(),Vt.dispose(),Gt.dispose(),R.dispose(),ot.dispose(),q.dispose(),ft.dispose(),Ut.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Gr),ct.removeEventListener("sessionend",ji),Nn.stop()};function It(w){w.preventDefault(),ka("WebGLRenderer: Context Lost."),P=!0}function Jt(){ka("WebGLRenderer: Context Restored."),P=!1;const w=be.autoReset,O=xt.enabled,Y=xt.autoUpdate,H=xt.needsUpdate,W=xt.type;Yt(),be.autoReset=w,xt.enabled=O,xt.autoUpdate=Y,xt.needsUpdate=H,xt.type=W}function bt(w){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ue(w){const O=w.target;O.removeEventListener("dispose",ue),Le(O)}function Le(w){rn(w),Gt.remove(w)}function rn(w){const O=Gt.get(w).programs;O!==void 0&&(O.forEach(function(Y){et.releaseProgram(Y)}),w.isShaderMaterial&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Y,H,W,vt){O===null&&(O=Ht);const At=W.isMesh&&W.matrixWorld.determinantAffine()<0,_t=Xn(w,O,Y,H,W);gt.setMaterial(H,At);let Tt=Y.index,Ft=1;if(H.wireframe===!0){if(Tt=q.getWireframeAttribute(Y),Tt===void 0)return;Ft=2}const Qt=Y.drawRange,ae=Y.attributes.position;let Pt=Qt.start*Ft,oe=(Qt.start+Qt.count)*Ft;vt!==null&&(Pt=Math.max(Pt,vt.start*Ft),oe=Math.min(oe,(vt.start+vt.count)*Ft)),Tt!==null?(Pt=Math.max(Pt,0),oe=Math.min(oe,Tt.count)):ae!=null&&(Pt=Math.max(Pt,0),oe=Math.min(oe,ae.count));const De=oe-Pt;if(De<0||De===1/0)return;ft.setup(W,H,_t,Y,Tt);let Se,Me=J;if(Tt!==null&&(Se=E.get(Tt),Me=mt,Me.setIndex(Se)),W.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*te()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(W.isLine){let Xe=H.linewidth;Xe===void 0&&(Xe=1),gt.setLineWidth(Xe*te()),W.isLineSegments?Me.setMode(z.LINES):W.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else W.isPoints?Me.setMode(z.POINTS):W.isSprite&&Me.setMode(z.TRIANGLES);if(W.isBatchedMesh)if($t.get("WEBGL_multi_draw"))Me.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Xe=W._multiDrawStarts,Lt=W._multiDrawCounts,Je=W._multiDrawCount,de=Tt?E.get(Tt).bytesPerElement:1,Fi=Gt.get(H).currentProgram.getUniforms();for(let Ye=0;Ye<Je;Ye++)Fi.setValue(z,"_gl_DrawID",Ye),Me.render(Xe[Ye]/de,Lt[Ye])}else if(W.isInstancedMesh)Me.renderInstances(Pt,De,W.count);else if(Y.isInstancedBufferGeometry){const Xe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Lt=Math.min(Y.instanceCount,Xe);Me.renderInstances(Pt,De,Lt)}else Me.render(Pt,De)};function Ii(w,O,Y,H){I!==null&&w.isNodeMaterial&&I.setObject(H,w),U===!0&&Z.setState(w,Y,!1),w.transparent===!0&&w.side===Te&&w.forceSinglePass===!1?(w.side=Ze,w.needsUpdate=!0,ui(w,O,H),w.side=oi,w.needsUpdate=!0,ui(w,O,H),w.side=Te):ui(w,O,H)}this.compile=function(w,O,Y=null){Y===null&&(Y=w),I!==null&&I.renderStart(w,O,Y),S=nt.get(Y),S.init(O),b.push(S),Y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),w!==Y&&w.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),pt=this.localClippingEnabled,U=Z.init(this.clippingPlanes,pt),U===!0&&Z.setGlobalState(this.clippingPlanes,O),I!==null&&xt.render(S.state.shadowsArray,Y,O);const H=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const vt=W.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){const _t=vt[At];Ii(_t,Y,O,W),H.add(_t)}else Ii(vt,Y,O,W),H.add(vt)}),S=b.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(w,O,Y=null){const H=this.compile(w,O,Y);return new Promise(W=>{function vt(){if(H.forEach(function(At){const Tt=Gt.get(At).currentProgram;(Tt===void 0||Tt.isReady())&&H.delete(At)}),H.size===0){W(w);return}setTimeout(vt,10)}$t.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let hi=null;function Ws(w){hi&&hi(w)}function Gr(){Nn.stop()}function ji(){Nn.start()}const Nn=new Gd;Nn.setAnimationLoop(Ws),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(w){hi=w,ct.setAnimationLoop(w),w===null?Nn.stop():Nn.start()},ct.addEventListener("sessionstart",Gr),ct.addEventListener("sessionend",ji),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(w,O);const Y=ct.enabled===!0&&ct.isPresenting===!0,H=C!==null&&(tt===null||Y)&&C.begin(A,tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,O,tt),S=nt.get(w,b.length),S.init(O),S.state.textureUnits=Vt.getTextureUnits(),b.push(S),rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Q.setFromArrayCamera(O):it.setFromProjectionMatrix(rt,An,O.reversedDepth),pt=this.localClippingEnabled,U=Z.init(this.clippingPlanes,pt),T=ut.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const At=A.xr.getDepthSensingMesh();At!==null&&ts(At,O,-1/0,A.sortObjects)}ts(w,O,0,A.sortObjects),T.finish(),I!==null&&I.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(Ot,fe),Xt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Xt&&D.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),U===!0&&Z.beginShadows();const W=S.state.shadowsArray;if(xt.render(W,w,O),U===!0&&Z.endShadows(),(H&&C.hasRenderPass())===!1){const At=T.opaque,_t=T.transmissive;if(S.setupLights(),O.isArrayCamera){const Tt=O.cameras;if(_t.length>0)for(let Ft=0,Qt=Tt.length;Ft<Qt;Ft++){const ae=Tt[Ft];Di(At,_t,w,ae)}Xt&&D.render(w);for(let Ft=0,Qt=Tt.length;Ft<Qt;Ft++){const ae=Tt[Ft];qs(T,w,ae,ae.viewport)}}else _t.length>0&&Di(At,_t,w,O),Xt&&D.render(w),qs(T,w,O)}tt!==null&&F===0&&(Vt.updateMultisampleRenderTarget(tt),Vt.updateRenderTargetMipmap(tt)),H&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,O),ft.resetDefaultState(),G=-1,K=null,b.pop(),b.length>0?(S=b[b.length-1],Vt.setTextureUnits(S.state.textureUnits),U===!0&&Z.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,I!==null&&I.renderEnd()};function ts(w,O,Y,H){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){const At=O.isArrayCamera?Q:it;if(!w.frustumCulled||w.intersectsFrustum(At)){H&&St.setFromMatrixPosition(w.matrixWorld).applyMatrix4(rt);const _t=ot.update(w),Tt=w.material;Tt.visible&&T.push(w,_t,Tt,Y,St.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){const At=O.isArrayCamera?Q:it;if(!w.frustumCulled||w.intersectsFrustum(At)){const _t=ot.update(w),Tt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),St.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),St.copy(_t.boundingSphere.center)),St.applyMatrix4(w.matrixWorld).applyMatrix4(rt)),Array.isArray(Tt)){const Ft=_t.groups;for(let Qt=0,ae=Ft.length;Qt<ae;Qt++){const Pt=Ft[Qt],oe=Tt[Pt.materialIndex];oe&&oe.visible&&T.push(w,_t,oe,Y,St.z,Pt,O)}}else Tt.visible&&T.push(w,_t,Tt,Y,St.z,null,O)}}}const vt=w.children;for(let At=0,_t=vt.length;At<_t;At++)ts(vt[At],O,Y,H)}function qs(w,O,Y,H){const{opaque:W,transmissive:vt,transparent:At}=w;S.setupLightsView(Y),U===!0&&Z.setGlobalState(A.clippingPlanes,Y),H&&gt.viewport($.copy(H)),W.length>0&&qn(W,O,Y),vt.length>0&&qn(vt,O,Y),At.length>0&&qn(At,O,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Di(w,O,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){const Pt=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new sn(1,1,{generateMipmaps:!0,type:Pt?vn:cn,minFilter:wn,samples:Math.max(4,le.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}const vt=S.state.transmissionRenderTarget[H.id],At=H.viewport||$;vt.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);const _t=A.getRenderTarget(),Tt=A.getActiveCubeFace(),Ft=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(X),st=A.getClearAlpha(),st<1&&A.setClearColor(16777215,.5),A.clear(),Xt&&D.render(Y);const Qt=A.toneMapping;A.toneMapping=ii;const ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),U===!0&&Z.setGlobalState(A.clippingPlanes,H),qn(w,Y,H),Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let oe=0,De=O.length;oe<De;oe++){const Se=O[oe],{object:Me,geometry:Xe,material:Lt,group:Je}=Se;if(Lt.side===Te&&Me.layers.test(H.layers)){const de=Lt.side;Lt.side=Ze,Lt.needsUpdate=!0,Ni(Me,Y,H,Xe,Lt,Je),Lt.side=de,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt))}A.setRenderTarget(_t,Tt,Ft),A.setClearColor(X,st),ae!==void 0&&(H.viewport=ae),A.toneMapping=Qt}function qn(w,O,Y){const H=O.isScene===!0?O.overrideMaterial:null;for(let W=0,vt=w.length;W<vt;W++){const At=w[W],{object:_t,geometry:Tt,group:Ft}=At;let Qt=At.material;Qt.allowOverride===!0&&H!==null&&(Qt=H),_t.layers.test(Y.layers)&&Ni(_t,O,Y,Tt,Qt,Ft)}}function Ni(w,O,Y,H,W,vt){I!==null&&W.isNodeMaterial&&I.setObject(w,W),w.onBeforeRender(A,O,Y,H,W,vt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(A,O,Y,H,w,vt),W.transparent===!0&&W.side===Te&&W.forceSinglePass===!1?(W.side=Ze,W.needsUpdate=!0,A.renderBufferDirect(Y,O,H,W,w,vt),W.side=oi,W.needsUpdate=!0,A.renderBufferDirect(Y,O,H,W,w,vt),W.side=Te):A.renderBufferDirect(Y,O,H,W,w,vt),w.onAfterRender(A,O,Y,H,W,vt)}function es(w){let O=0;for(const Y of w)Y.texture!==null&&O++;return O}function ui(w,O,Y){O.isScene!==!0&&(O=Ht);const H=Gt.get(w),W=S.state.lights,vt=S.state.shadowsArray,At=W.state.version,_t=et.getParameters(w,W.state,vt,O,Y,S.state.lightProbeGridArray),Tt=et.getProgramCacheKey(_t);let Ft=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const Qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=R.get(w.envMap||H.environment,Qt),H.envMapRotation=H.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",ue),Ft=new Map,H.programs=Ft,H.programVariants=new Map);let ae=Ft.get(Tt);if(ae!==void 0){if(H.currentProgram===ae&&H.lightsStateVersion===At)return Ui(w,_t),ae}else _t.uniforms=et.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,Y,_t),w.onBeforeCompile(_t,A),ae=et.acquireProgram(_t,Tt),Ft.set(Tt,ae),H.uniforms=_t.uniforms;const Pt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=Z.uniform),Ui(w,_t),H.needsLights=Ks(w),H.lightsStateVersion=At,H.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.lightProbe.value=W.state.probe,Pt.sunLights.value=W.state.sun,Pt.sunLightShadows.value=W.state.sunShadow,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.sunShadowMatrix.value=W.state.sunShadowMatrix,Pt.sunShadowCascade.value=W.state.sunShadowCascade,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=es(S.state.lightProbeGridArray),H.currentProgram=ae,H.uniformsList=null,ae}function Hr(w,O,Y,H,W){const vt=Gt.get(w),At=vt.currentProgram.id+","+H+","+W;let _t=vt.programVariants.get(At);return _t===void 0?(_t=ui(w,O,Y),vt.programVariants.set(At,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=H,vt.toneMapping=W),_t}function Xs(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=La.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Ui(w,O){const Y=Gt.get(w);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Xn(w,O,Y,H,W){O.isScene!==!0&&(O=Ht),Vt.resetTextureUnits();const vt=O.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,_t=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:re.workingColorSpace,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ft=R.get(H.envMap||At,Tt),Qt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ae=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!Y.morphAttributes.position,oe=!!Y.morphAttributes.normal,De=!!Y.morphAttributes.color;let Se=ii;H.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Se=A.toneMapping);const Me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Xe=Me!==void 0?Me.length:0,Lt=Gt.get(H),Je=S.state.lights;if(U===!0&&(pt===!0||w!==K)){const we=w===K&&H.id===G;Z.setState(H,w,we)}let de=!1,Fi=!1;H.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Je.state.version||W.isBatchedMesh&&Lt.batching===!1||!W.isBatchedMesh&&Lt.batching===!0||W.isBatchedMesh&&Lt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Lt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Lt.instancing===!1||!W.isInstancedMesh&&Lt.instancing===!0||W.isSkinnedMesh&&Lt.skinning===!1||!W.isSkinnedMesh&&Lt.skinning===!0||W.isInstancedMesh&&Lt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Lt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Lt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Lt.instancingMorph===!1&&W.morphTexture!==null||Lt.envMap!==Ft||H.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Z.numPlanes||Lt.numIntersection!==Z.numIntersection)||Lt.vertexAlphas!==Qt||Lt.vertexTangents!==ae||Lt.morphTargets!==Pt||Lt.morphNormals!==oe||Lt.morphColors!==De||Lt.morphTargetsCount!==Xe||Lt.numLightProbeGrids!==es(S.state.lightProbeGridArray)?de=!0:(Lt.outputColorSpace!==_t||Lt.toneMapping!==Se)&&(Fi=!0):(de=!0,Lt.__version=H.version);let Ye=Lt.currentProgram;(de===!0||Fi===!0)&&(Ye=Fi===!0?Hr(H,O,W,_t,Se):ui(H,O,W),I&&H.isNodeMaterial&&I.onUpdateProgram(H,Ye,Lt));let Vr=!1,di=!1,Oi=!1;const he=Ye.getUniforms(),qe=Lt.uniforms;if(gt.useProgram(Ye.program)&&(Vr=!0,di=!0,Oi=!0),H.id!==G&&(G=H.id,di=!0),Vr||K!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),he.setValue(z,"projectionMatrix",w.projectionMatrix),he.setValue(z,"viewMatrix",w.matrixWorldInverse);const He=he.map.cameraPosition;He!==void 0&&He.setValue(z,Rt.setFromMatrixPosition(w.matrixWorld)),le.logarithmicDepthBuffer&&he.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&he.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,di=!0,Oi=!0)}if(Lt.needsLights&&(Je.state.sunShadowMap.length>0&&he.setValue(z,"sunShadowMap",Je.state.sunShadowMap,Vt),Je.state.directionalShadowMap.length>0&&he.setValue(z,"directionalShadowMap",Je.state.directionalShadowMap,Vt),Je.state.spotShadowMap.length>0&&he.setValue(z,"spotShadowMap",Je.state.spotShadowMap,Vt),Je.state.pointShadowMap.length>0&&he.setValue(z,"pointShadowMap",Je.state.pointShadowMap,Vt)),W.isSkinnedMesh){he.setOptional(z,W,"bindMatrix"),he.setOptional(z,W,"bindMatrixInverse");const we=W.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),he.setValue(z,"boneTexture",we.boneTexture,Vt))}W.isBatchedMesh&&(he.setOptional(z,W,"batchingTexture"),he.setValue(z,"batchingTexture",W._matricesTexture,Vt),he.setOptional(z,W,"batchingIdTexture"),he.setValue(z,"batchingIdTexture",W._indirectTexture,Vt),he.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&he.setValue(z,"batchingColorTexture",W._colorsTexture,Vt));const _n=Y.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&j.update(W,Y,Ye),(di||Lt.receiveShadow!==W.receiveShadow)&&(Lt.receiveShadow=W.receiveShadow,he.setValue(z,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(qe.envMapIntensity.value=O.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=RM()),di){if(he.setValue(z,"toneMappingExposure",A.toneMappingExposure),Lt.needsLights&&Ys(qe,Oi),vt&&H.fog===!0&&lt.refreshFogUniforms(qe,vt),lt.refreshMaterialUniforms(qe,H,yt,Nt,S.state.transmissionRenderTarget[w.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){const we=M;let He=0;for(const Yn of S.state.lightProbeGridArray)Yn.texture!==null&&(we.textures[He]=Yn.texture,we.min[He]=Yn.boundingBox.min,we.max[He]=Yn.boundingBox.max,we.resolution[He]=Yn.resolution,He++);for(const Yn in we)we[Yn].length=He;qe.probesSH.value=we.textures,qe.probesMin.value=we.min,qe.probesMax.value=we.max,qe.probesResolution.value=we.resolution}La.upload(z,Xs(Lt),qe,Vt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(La.upload(z,Xs(Lt),qe,Vt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&he.setValue(z,"center",W.center),he.setValue(z,"modelViewMatrix",W.modelViewMatrix),he.setValue(z,"normalMatrix",W.normalMatrix),he.setValue(z,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const we=H.uniformsGroups;for(let He=0,Yn=we.length;He<Yn;He++){const Hl=we[He];Ut.update(Hl,Ye),Ut.bind(Hl,Ye)}}return Ye}function Ys(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Ks(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(w,O,Y){const H=Gt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Gt.get(w.texture).__webglTexture=O,Gt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){const Y=Gt.get(w);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Y=0){tt=w,V=O,F=Y;let H=null,W=!1,vt=!1;if(w){const _t=Gt.get(w);if(_t.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(z.FRAMEBUFFER,_t.__webglFramebuffer),$.copy(w.viewport),at.copy(w.scissor),Mt=w.scissorTest,gt.viewport($),gt.scissor(at),gt.setScissorTest(Mt),G=-1;return}else if(_t.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(_t.__hasExternalTextures)Vt.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Qt=w.depthTexture;if(_t.__boundDepthTexture!==Qt){if(Qt!==null&&Gt.has(Qt)&&(w.width!==Qt.image.width||w.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}const Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);const Ft=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?H=Ft[O][Y]:H=Ft[O],W=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?H=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?H=Ft[Y]:H=Ft,$.copy(w.viewport),at.copy(w.scissor),Mt=w.scissorTest}else $.copy(zt).multiplyScalar(yt).floor(),at.copy(Zt).multiplyScalar(yt).floor(),Mt=Wt;if(Y!==0&&(H=B),gt.bindFramebuffer(z.FRAMEBUFFER,H)&&gt.drawBuffers(w,H),gt.viewport($),gt.scissor(at),gt.setScissorTest(Mt),W){const _t=Gt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,_t.__webglTexture,Y)}else if(vt){const _t=O;for(let Tt=0;Tt<w.textures.length;Tt++){const Ft=Gt.get(w.textures[Tt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Tt,Ft.__webglTexture,Y,_t)}}else if(w!==null&&Y!==0){const _t=Gt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_t.__webglTexture,Y)}G=-1};function ns(w){const O=Gt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=le.textureFormatReadable(w.format),O.__typeReadable=le.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Y,H,W,vt,At,_t=0){if(!(w&&w.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){gt.bindFramebuffer(z.FRAMEBUFFER,Tt);try{const Ft=w.textures[_t],Qt=Ft.format,ae=Ft.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_t);const Pt=ns(Ft);if(Pt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-H&&Y>=0&&Y<=w.height-W&&z.readPixels(O,Y,H,W,dt.convert(Qt),dt.convert(ae),vt)}finally{const Ft=tt!==null?Gt.get(tt).__webglFramebuffer:null;gt.bindFramebuffer(z.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,O,Y,H,W,vt,At,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(O>=0&&O<=w.width-H&&Y>=0&&Y<=w.height-W){gt.bindFramebuffer(z.FRAMEBUFFER,Tt);const Ft=w.textures[_t],Qt=Ft.format,ae=Ft.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_t);const Pt=ns(Ft);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,oe),z.bufferData(z.PIXEL_PACK_BUFFER,vt.byteLength,z.STREAM_READ),z.readPixels(O,Y,H,W,dt.convert(Qt),dt.convert(ae),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const De=tt!==null?Gt.get(tt).__webglFramebuffer:null;gt.bindFramebuffer(z.FRAMEBUFFER,De);const Se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Tp(z,Se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,vt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(oe),z.deleteSync(Se),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Y=0){const H=Math.pow(2,-Y),W=Math.floor(w.image.width*H),vt=Math.floor(w.image.height*H),At=O!==null?O.x:0,_t=O!==null?O.y:0;Vt.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,At,_t,W,vt),gt.unbindTexture()},this.copyTextureToTexture=function(w,O,Y=null,H=null,W=0,vt=0){let At,_t,Tt,Ft,Qt,ae,Pt,oe,De;const Se=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(Y!==null)At=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,Ft=Y.min.x,Qt=Y.min.y,ae=Y.isBox3?Y.min.z:0;else{const he=Math.pow(2,-W);At=Math.floor(Se.width*he),_t=Math.floor(Se.height*he),w.isDataArrayTexture?Tt=Se.depth:w.isData3DTexture?Tt=Math.floor(Se.depth*he):Tt=1,Ft=0,Qt=0,ae=0}H!==null?(Pt=H.x,oe=H.y,De=H.z):(Pt=0,oe=0,De=0);const Me=dt.convert(O.format),Xe=dt.convert(O.type);let Lt;O.isData3DTexture?(Vt.setTexture3D(O,0),Lt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),Lt=z.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),Lt=z.TEXTURE_2D),gt.activeTexture(z.TEXTURE0),gt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),gt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),gt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);const Je=gt.getParameter(z.UNPACK_ROW_LENGTH),de=gt.getParameter(z.UNPACK_IMAGE_HEIGHT),Fi=gt.getParameter(z.UNPACK_SKIP_PIXELS),Ye=gt.getParameter(z.UNPACK_SKIP_ROWS),Vr=gt.getParameter(z.UNPACK_SKIP_IMAGES);gt.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),gt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),gt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),gt.pixelStorei(z.UNPACK_SKIP_ROWS,Qt),gt.pixelStorei(z.UNPACK_SKIP_IMAGES,ae);const di=w.isDataArrayTexture||w.isData3DTexture,Oi=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const he=Gt.get(w),qe=Gt.get(O),_n=Gt.get(he.__renderTarget),we=Gt.get(qe.__renderTarget);gt.bindFramebuffer(z.READ_FRAMEBUFFER,_n.__webglFramebuffer),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let He=0;He<Tt;He++)di&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(w).__webglTexture,W,ae+He),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(O).__webglTexture,vt,De+He)),z.blitFramebuffer(Ft,Qt,Ft+At,Qt+_t,Pt,oe,Pt+At,oe+_t,z.DEPTH_BUFFER_BIT,z.NEAREST);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Gt.has(w)){const he=Gt.get(w),qe=Gt.get(O);gt.bindFramebuffer(z.READ_FRAMEBUFFER,L),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let _n=0;_n<Tt;_n++)di?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,he.__webglTexture,W,ae+_n):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,he.__webglTexture,W),Oi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qe.__webglTexture,vt,De+_n):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qe.__webglTexture,vt),W!==0?z.blitFramebuffer(Ft,Qt,Ft+At,Qt+_t,Pt,oe,Pt+At,oe+_t,z.COLOR_BUFFER_BIT,z.NEAREST):Oi?z.copyTexSubImage3D(Lt,vt,Pt,oe,De+_n,Ft,Qt,At,_t):z.copyTexSubImage2D(Lt,vt,Pt,oe,Ft,Qt,At,_t);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Oi?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Lt,vt,Pt,oe,De,At,_t,Tt,Me,Xe,Se.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,vt,Pt,oe,De,At,_t,Tt,Me,Se.data):z.texSubImage3D(Lt,vt,Pt,oe,De,At,_t,Tt,Me,Xe,Se):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,vt,Pt,oe,At,_t,Me,Xe,Se.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,vt,Pt,oe,Se.width,Se.height,Me,Se.data):z.texSubImage2D(z.TEXTURE_2D,vt,Pt,oe,At,_t,Me,Xe,Se);gt.pixelStorei(z.UNPACK_ROW_LENGTH,Je),gt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,de),gt.pixelStorei(z.UNPACK_SKIP_PIXELS,Fi),gt.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),gt.pixelStorei(z.UNPACK_SKIP_IMAGES,Vr),vt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Lt),gt.unbindTexture()},this.initRenderTarget=function(w){Gt.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){V=0,F=0,tt=null,gt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const ai=19,PM=62,vu=22.5,LM=13;class IM{constructor(t){this.pista=t;const e=Math.round(t.length/PM/2)*2;for(let n=0;n<e;n++){const i=(n+.5)/e*t.length,s=n%2?1:-1,a=t.pose(i,s*vu),o=t.pose(i,s*(vu-LM)),c=Math.hypot(o.x-a.x,o.z-a.z)||1;this.torres.push({x:-a.x,z:a.z,s:i,lado:s,fx:-o.x,fz:o.z,dx:-(o.x-a.x)/c,dz:(o.z-a.z)/c})}}torres=[];em(t,e,n,i=0){const{torres:s}=this,a=s.length,o=Math.floor(n/this.pista.length*a);let c=0;for(let l=-3;l<=3;l++){const h=s[((o+l)%a+a)%a],u=(t-h.fx)**2+(e-h.fz)**2,d=ai-i;c+=(1+u/(d*d*.8))**-1.5}return c}forca(t,e,n){return(1+((e-t.fx)**2+(n-t.fz)**2)/(ai*ai*.8))**-1.5}saida=[0,1,2].map(()=>({x:0,z:0,a:0}));vizinhas(t,e,n,i){const s=this.torres.length,a=Math.round(n/this.pista.length*s-.5),o=this.em(t,e,n)+.03,c=i===1?0:1;for(let l=-c;l<=c;l++){const h=((a+l)%s+s)%s,u=this.torres[h],d=this.saida[i===1?0:((a+l)%3+3)%3],f=this.forca(u,t,e)/o;d.x=u.x+u.dx*.6,d.z=u.z+u.dz*.6,d.a=Math.max(0,f-.05)*1.02}return i===1?this.saida.slice(0,1):this.saida}dominante(t,e,n){const i=this.torres.length,s=Math.round(n/this.pista.length*i-.5);let[a,o,c]=[0,0,this.torres[0]];for(let l=-2;l<=2;l++){const h=this.torres[((s+l)%i+i)%i],u=this.forca(h,t,e);u>a?[o,a,c]=[a,u,h]:u>o&&(o=u)}return[c,Math.min(1,(a-o)/a*3)]}}const Zc=new Dt(.02,.026,.045),Qd=.0034,DM="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";function Ho(r,t){return new Pe({vertexShader:DM,fragmentShader:r,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}class NM{constructor(t,e){this.canvas=t,this.qualidade=e;const n=e==="leve";this.renderer=new CM({canvas:t,antialias:n,stencil:!0,powerPreference:"high-performance",alpha:!1});const i=this.renderer;i.outputColorSpace=ye,i.toneMapping=hl,i.toneMappingExposure=1.25,i.info.autoReset=!1,this.scene.fog=new El(Zc,Qd),this.scene.background=Zc,this.cenaPasse.add(this.tri),this.tri.frustumCulled=!1,this.redimensionar()}renderer;scene=new Ga;camera=new nn(62,1,.12,1600);borrao=0;escala=1;hdr=null;mips=[];tri=new se(new ln(2,2));cenaPasse=new Ga;camPasse=new Br(-1,1,1,-1,0,1);mBrilho=Ho(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    vec3 a(vec2 o) { vec3 c = min(texture2D(t, vUv + o * px).rgb, vec3(24.0)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(0.85, 2.2, l); }
    void main() { gl_FragColor = vec4((a(vec2(-1., -1.)) + a(vec2(1., -1.)) + a(vec2(-1., 1.)) + a(vec2(1., 1.))) * 0.25, 1.0); }`,{t:{value:null},px:{value:new ht}});mBorra=Ho(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main() {
      vec3 c = texture2D(t, vUv).rgb * 0.227;
      c += (texture2D(t, vUv + px * 1.385).rgb + texture2D(t, vUv - px * 1.385).rgb) * 0.316;
      c += (texture2D(t, vUv + px * 3.231).rgb + texture2D(t, vUv - px * 3.231).rgb) * 0.0703;
      gl_FragColor = vec4(c, 1.0); }`,{t:{value:null},px:{value:new ht}});mFinal=Ho(`uniform sampler2D t, b0, b1, b2; uniform float uBorrao, uTempo, uAspecto, uLisa; uniform vec2 uPx; varying vec2 vUv;
    vec3 aces(vec3 x) { x *= 0.92; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    float lu(vec3 c) { float l = dot(c, vec3(0.299, 0.587, 0.114)); return sqrt(l / (1.0 + l)); }
    vec3 pesa(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b))); }
    vec3 solta(vec3 c) { return c / max(1.0 - max(c.r, max(c.g, c.b)), 0.02); }
    // FXAA compacto: acha a direção da borda pelos quatro cantos e mistura ao longo dela
    vec3 lisa(vec2 p) {
      vec3 cm = texture2D(t, p).rgb;
      float m = lu(cm);
      float a = lu(texture2D(t, p + vec2(-1.0, -1.0) * uPx).rgb), b = lu(texture2D(t, p + vec2(1.0, -1.0) * uPx).rgb);
      float c = lu(texture2D(t, p + vec2(-1.0, 1.0) * uPx).rgb), e = lu(texture2D(t, p + vec2(1.0, 1.0) * uPx).rgb);
      float mn = min(m, min(min(a, b), min(c, e))), mx = max(m, max(max(a, b), max(c, e)));
      // sem borda aqui: aproveita as mesmas leituras para devolver a nitidez do asfalto e da grama
      if (mx - mn < max(0.035, mx * 0.10)) return cm * clamp(1.0 + 1.5 * (m - 0.25 * (a + b + c + e)) / max(m, 0.03), 0.72, 1.35);
      vec2 d = vec2((c + e) - (a + b), (a + c) - (b + e));
      float k = 1.0 / (min(abs(d.x), abs(d.y)) + max((a + b + c + e) * 0.03, 0.008));
      d = clamp(d * k, -6.0, 6.0) * uPx;
      vec3 p1 = 0.5 * (pesa(texture2D(t, p - d * 0.1667).rgb) + pesa(texture2D(t, p + d * 0.1667).rgb));
      vec3 p2 = 0.5 * p1 + 0.25 * (pesa(texture2D(t, p - d * 0.5).rgb) + pesa(texture2D(t, p + d * 0.5).rgb));
      vec3 r2 = solta(p2);
      float l2 = lu(r2);
      return l2 < mn || l2 > mx ? solta(p1) : r2;
    }
    void main() {
      vec2 d = vUv - vec2(0.5, 0.52);
      vec3 c;
      float r = dot(d * vec2(uAspecto, 1.0), d * vec2(uAspecto, 1.0));
      float k = uBorrao * smoothstep(0.05, 0.75, r) * 0.055;
      if (k > 0.0008) {
        c = vec3(0.0);
        for (int i = 0; i < 6; i++) c += texture2D(t, vUv - d * k * (float(i) / 5.0)).rgb;
        c /= 6.0;
      } else c = uLisa > 0.5 ? lisa(vUv) : texture2D(t, vUv).rgb;
      c += texture2D(b0, vUv).rgb * 0.30 + texture2D(b1, vUv).rgb * 0.26 + texture2D(b2, vUv).rgb * 0.24;
      c = aces(c);
      // assinatura: azul-petróleo nas sombras, âmbar de refletor nas luzes
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += vec3(-0.006, 0.004, 0.012) * (1.0 - smoothstep(0.0, 0.35, l));
      c *= mix(vec3(1.0), vec3(1.035, 1.0, 0.94), smoothstep(0.35, 0.95, l));
      c = mix(vec3(l), c, 1.10);
      c *= 1.0 - 0.34 * smoothstep(0.18, 0.95, r);
      c += (fract(sin(dot(vUv * 911.0 + uTempo, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.0045;
      c = max(c, 0.0);
      gl_FragColor = vec4(mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)), 1.0); }`,{t:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},uBorrao:{value:0},uTempo:{value:0},uAspecto:{value:1},uLisa:{value:1},uPx:{value:new ht}});amostras=0;w=0;h=0;soma=0;quadros=0;folgados=0;subidas=0;trava=0;anterior=null;msQuadro=16.7;apertado=!1;get dpr(){const t=this.qualidade==="alta"?2:this.qualidade==="media"?1.5:1.15;return Math.min(window.devicePixelRatio||1,t)*this.escala}redimensionar(){const t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;if(this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.w=Math.max(2,Math.floor(t*this.dpr)),this.h=Math.max(2,Math.floor(e*this.dpr)),this.qualidade==="leve")return;const n=this.renderer.extensions.has("EXT_color_buffer_float"),i={type:n?pl:vn,format:n?ml:mn,depthBuffer:!1,minFilter:Ue,magFilter:Ue};this.hdr?.dispose(),this.hdr=new sn(this.w,this.h,{...i,depthBuffer:!0,stencilBuffer:!0,samples:this.amostras});for(const[s,a]of this.mips)s.dispose(),a.dispose();this.mips.length=0;for(const s of[4,8,16]){const[a,o]=[Math.max(2,Math.floor(this.w/s)),Math.max(2,Math.floor(this.h/s))];this.mips.push([new sn(a,o,i),new sn(a,o,i)])}}desenhar(t,e){this.tri.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.cenaPasse,this.camPasse)}render(t){const e=this.renderer;if(e.info.reset(),!this.hdr){e.setRenderTarget(null),e.render(this.scene,this.camera);return}e.setRenderTarget(this.hdr),e.render(this.scene,this.camera);const n=e.autoClear;e.autoClear=!1;let i=this.hdr;for(let a=0;a<3;a++){const[o,c]=this.mips[a],l=a===0?this.mBrilho:this.mBorra;l.uniforms.t.value=i.texture,l.uniforms.px.value.set(1/i.width,a===0?1/i.height:0),this.desenhar(l,o),this.mBorra.uniforms.t.value=o.texture,this.mBorra.uniforms.px.value.set(1/o.width,0),this.desenhar(this.mBorra,c),this.mBorra.uniforms.t.value=c.texture,this.mBorra.uniforms.px.value.set(0,1/o.height),this.desenhar(this.mBorra,o),i=o}const s=this.mFinal.uniforms;s.t.value=this.hdr.texture,s.b0.value=this.mips[0][0].texture,s.b1.value=this.mips[1][0].texture,s.b2.value=this.mips[2][0].texture,s.uBorrao.value=this.borrao,s.uTempo.value=t%7,s.uAspecto.value=this.w/this.h,s.uLisa.value=this.amostras?0:1,s.uPx.value.set(1/this.w,1/this.h),this.desenhar(this.mFinal,null),e.autoClear=n}calibrar(t){if(!this.hdr)return;const e=this.renderer.getContext(),n=new Uint8Array(4),i=o=>{let c=0;for(let l=0;l<o;l++){const h=performance.now();t(),this.render(0),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,n),l>0&&(c+=(performance.now()-h)/(o-1))}return c};let s=i(5);const a=11.5;s>a?(this.escala=Math.max(.6,Math.min(1,Math.sqrt(a/s))),this.redimensionar()):this.qualidade==="alta"&&s<5&&(this.amostras=4,this.redimensionar(),s=i(4),s>9&&(this.amostras=0,this.redimensionar()))}medir(t){if(t>120||document.hidden||(this.soma+=t,++this.quadros<45))return;const e=this.soma/this.quadros;if(this.msQuadro=e,this.soma=this.quadros=0,this.trava>0&&this.trava--,this.anterior){const{escala:n,media:i}=this.anterior;if(this.anterior=null,e>i*.93&&this.escala<n){this.escala=n,this.trava=40,this.redimensionar();return}}e>20.5&&this.amostras?(this.amostras=0,this.redimensionar()):e>20.5&&this.escala>.56&&this.trava===0?(this.apertado=this.escala<.7,this.anterior={escala:this.escala,media:e},this.escala=Math.max(.55,this.escala*(e>30?.75:.87)),this.folgados=0,this.redimensionar()):e<17.4&&this.escala<1&&this.subidas<2?++this.folgados>=8&&(this.folgados=0,this.subidas++,this.escala=Math.min(1,this.escala*1.12),this.redimensionar()):this.folgados=0}}const Hs=`
uniform vec3 uNeblina; uniform float uDensidade;
vec3 comNevoa(vec3 c, float dist) { float f = uDensidade * dist; return mix(uNeblina, c, exp(-f * f)); }`,Ci=()=>({uNeblina:{value:Zc},uDensidade:{value:Qd}}),Rn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>`;function Yi(r){let t=r>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Li(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function Vs(r,t,e=!0,n=!0){const i=new xn(r);return n&&(i.wrapS=i.wrapT=ci),i.anisotropy=t,e&&(i.colorSpace=ye),i}function Jc(r){const[e,n]=Li(256,256),i=n.createImageData(256,256),s=Yi(11),a=d=>{const f=Array.from({length:d*d},s);return(p,v)=>{const m=p/256*d,g=v/256*d,_=Math.floor(m),y=Math.floor(g),M=b=>b*b*(3-2*b),T=M(m-_),S=M(g-y),x=(b,C)=>f[b%d+C%d*d];return(x(_,y)*(1-T)+x(_+1,y)*T)*(1-S)+(x(_,y+1)*(1-T)+x(_+1,y+1)*T)*S}},[o,c,l,h,u]=[a(128),a(64),a(8),a(16),a(4)];for(let d=0;d<256;d++)for(let f=0;f<256;f++){const p=(d*256+f)*4;i.data[p]=(.5*s()+.3*o(f,d)+.2*c(f,d))*255,i.data[p+1]=(.45*u(f,d)+.35*l(f,d)+.2*h(f,d))*255,i.data[p+2]=(.35*s()+.65*o(f*3%256,d))*255,i.data[p+3]=255}return n.putImageData(i,0,0),Vs(e,r,!1)}const xu=[["#0d2f66","#ffffff","KART BRINQUEDO"],["#b3141a","#fff4e0","NOITE DE INTERLAGOS"],["#101418","#ffb545","VÁCUO · DRS · ATAQUE"],["#e9ecef","#12161c","GRANDE PRÊMIO"],["#0a5a3c","#ffffff","VOLTA RÁPIDA"],["#f0a01c","#15181d","FREIE MAIS TARDE"]];function UM(r){const[t,e]=Li(2048,64),n=Yi(5),i=2048/xu.length;xu.forEach(([s,a,o],c)=>{e.fillStyle=s,e.fillRect(c*i,0,i,64),e.fillStyle=a,e.font='italic 800 34px "Barlow Condensed", "Arial Narrow", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(o,(c+.5)*i,32,i*.88),e.fillStyle="rgba(0,0,0,.45)",e.fillRect(c*i,0,3,64)});for(let s=0;s<260;s++)e.fillStyle=`rgba(0,0,0,${n()*.12})`,e.fillRect(n()*2048,30+n()*34,10+n()*60,1+n()*2);return Vs(t,r)}function FM(r){const[t,e]=Li(256,256);e.strokeStyle="rgba(190,200,215,.55)",e.lineWidth=1.6;for(let n=-256;n<512;n+=16)e.beginPath(),e.moveTo(n,0),e.lineTo(n+256,256),e.moveTo(n+256,0),e.lineTo(n,256),e.stroke();e.fillStyle="rgba(150,158,170,.95)";for(const n of[4,84,166,250])e.fillRect(0,n,256,3.5);return e.fillRect(0,0,9,256),Vs(t,r)}function OM(){const[e,n]=Li(4096,256),i=Yi(77);n.fillStyle="#000",n.fillRect(0,0,4096,256),n.fillStyle="rgb(0,255,0)";const s=o=>34+16*Math.sin(o/4096*6.283*3+1)+9*Math.sin(o/4096*6.283*11)+4*Math.sin(o/4096*6.283*29+2);n.beginPath(),n.moveTo(0,256);for(let o=0;o<=4096;o+=4)n.lineTo(o,256-s(o));n.lineTo(4096,256),n.fill();for(let o=0;o<520;o++){const c=i()*4096,l=.35+.65*Math.max(0,Math.sin(c/4096*6.283*2+.6)),h=8+i()*22,u=s(c)+(10+i()*i()*130)*l;n.fillStyle="rgb(0,255,0)",n.fillRect(c,256-u,h,u);for(let d=256-u+4;d<248;d+=5)for(let f=c+2;f<c+h-2;f+=4)i()<.3&&(n.fillStyle=`rgb(${70+i()*185},255,0)`,n.fillRect(f,d,2,2))}const a=Vs(e,1,!1);return a.wrapT=En,a}function jd(r=1.6){const[e,n]=Li(128,128),i=n.createImageData(128,128);for(let a=0;a<128;a++)for(let o=0;o<128;o++){const c=Math.min(1,Math.hypot(o-63.5,a-63.5)/63),l=(a*128+o)*4;i.data[l]=i.data[l+1]=i.data[l+2]=255,i.data[l+3]=255*(1-c)**r}n.putImageData(i,0,0);const s=new xn(e);return s.colorSpace=bn,s}function zM(r){const[t,e]=Li(512,128),n=Yi(52);e.fillStyle="#1b1b1d",e.fillRect(0,0,512,128);for(let i=0;i<900;i++){const s=n()<.5?0:90;e.fillStyle=`rgba(${s},${s},${s},${.05+n()*.1})`,e.fillRect(n()*512,26+n()*76,30+n()*180,.6+n()*1.6)}for(let i=0;i<5e3;i++){const s=20+n()*60;e.fillStyle=`rgba(${s},${s},${s*.98},.35)`,e.fillRect(n()*512,20+n()*88,1.2,1.2)}for(const i of[0,108])e.fillStyle="#121214",e.fillRect(0,i,512,20);return e.fillStyle="rgba(120,120,124,.35)",e.fillRect(0,19,512,1),e.fillRect(0,108,512,1),Vs(t,r)}function BM(){const[t,e]=Li(64,64),n=e.createImageData(64,64);for(let s=0;s<64;s++)for(let a=0;a<64;a++){const o=Math.max(0,Math.abs(a-31.5)/31.5-.42)/.58,c=Math.max(0,Math.abs(s-31.5)/31.5-.68)/.32,l=Math.min(1,Math.hypot(o,c));n.data[(s*64+a)*4+3]=255*(1-l*l*(3-2*l))}e.putImageData(n,0,0);const i=new xn(t);return i.colorSpace=bn,i}function kM(){const[r,t]=Li(384,128);return["150","100","50"].forEach((e,n)=>{t.fillStyle="#f5f2ea",t.fillRect(n*128,0,128,128),t.fillStyle="#c4161c",t.fillRect(n*128,0,128,12),t.fillRect(n*128,116,128,12),t.fillStyle="#101216",t.font='800 74px "Barlow Condensed", "Arial Narrow", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(e,n*128+64,67)}),Vs(r,4,!0,!1)}const Cn=6,Ya={uT:{value:Array.from({length:Cn},()=>new ge(0,ai,0,0))},uF:{value:Array.from({length:Cn},()=>new ht)}};function GM(r,t,e){const n=r.torres.length,i=t/r.pista.length*n,s=Math.floor(i),a=i-s;for(let o=0;o<Cn;o++){const c=e>=0?s-1+o:s+1-o,l=r.torres[(c%n+n)%n],h=e>=0?o===0?1-a:o===Cn-1?a:1:o===0?a:o===Cn-1?1-a:1;Ya.uT.value[o].set(l.x+l.dx*.6,ai,l.z+l.dz*.6,h),Ya.uF.value[o].set(l.fx,l.fz)}}function HM(r){const t=r.n,e=new Float32Array(t);for(let n=0;n<t;n++){const i=Math.abs(r.kIdeal[n]);if(i<1/110)continue;const s=Math.min(1,i*60);for(let a=-100;a<26;a++){const o=r.idx(n+a),c=a<0?1-(-a/100)**2:1-a/26;e[o]=Math.max(e[o],s*c)}}return e}function VM(r,t,e,n,i,s,a){const o=new Pe({defines:a?{RICO:""}:{},uniforms:{...Ci(),...Ya,uRuido:{value:Jc(s)},uAsf:{value:t.asfalto},uConc:{value:t.concreto},uGra:{value:t.grama},uGraN:{value:t.gramaN},uMeia:{value:r.d.meia},uZebra:{value:r.d.zebra},uL:{value:r.length},uCeu:{value:e},uTorre:{value:n},uForca:{value:i}},vertexShader:`
      attribute vec4 dado; attribute vec2 luz; attribute vec2 tang; // dado: s, lateral, linha ideal, zebra. luz: claridade, freada
      varying vec4 vD; varying vec2 vL; varying vec2 vTg; varying vec3 vP; varying float vDist;
      void main() { vD = dado; vL = luz; vTg = tang; vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
      uniform sampler2D uRuido, uAsf, uConc, uGra, uGraN; uniform float uMeia, uZebra, uL, uForca; uniform vec3 uCeu, uTorre;
      uniform vec4 uT[${Cn}]; uniform vec2 uF[${Cn}];
      varying vec4 vD; varying vec2 vL; varying vec2 vTg; varying vec3 vP; varying float vDist;
      ${Hs}
      float faixa(float x, float a, float b, float w) { return smoothstep(a - w, a + w, x) * (1.0 - smoothstep(b - w, b + w, x)); }
      const mat2 R1 = mat2(0.809, 0.588, -0.588, 0.809);
      void main() {
        float s = vD.x, lat = vD.y, al = abs(lat);
        float wl = max(fwidth(lat) * 0.75, 0.004), ws = max(fwidth(s) * 0.75, 0.004);
        if (ws > 100.0) ws = 0.5;
        vec2 tg = normalize(vTg);
        vec3 medio = texture2D(uRuido, vP.xz * 0.051).rgb;
        vec3 largo = texture2D(uRuido, vP.xz * 0.0067).rgb;
        float mg = smoothstep(uMeia + uZebra - wl, uMeia + uZebra + wl, al + (medio.g - 0.5) * 0.16 * step(uMeia + uZebra * 0.5, al));
        vec3 alb; vec2 nm; float rug;

        if (mg < 0.999) {
          // ── asfalto ──
          vec3 a1 = texture2D(uAsf, vP.xz * 0.625).rgb;
          #ifdef RICO
            vec3 a2 = texture2D(uAsf, R1 * vP.xz * 0.41 + 0.37).rgb;
            a1 = mix(a1, a2, smoothstep(0.35, 0.65, medio.g));
          #endif
          nm = (a1.rg - 0.5) * 2.0;
          alb = vec3(0.080, 0.081, 0.085) * (0.22 + 2.2 * a1.b) * (0.62 + 0.76 * largo.g) * (0.84 + 0.32 * medio.g);
          rug = 0.60;
          // recapeamentos: trechos com asfalto mais novo (escuro) e emendas
          float novo = smoothstep(0.55, 0.58, texture2D(uRuido, vec2(s * 0.00093, 0.31)).g);
          alb *= mix(1.0, 0.74, novo);
          float junta = max(1.0 - smoothstep(0.012, 0.012 + wl * 1.5, abs(lat + 0.35 + 0.05 * medio.g)), 1.0 - smoothstep(0.015, 0.015 + ws * 1.5, abs(fract(s / 42.0) - 0.5) * 42.0));
          alb *= 1.0 - 0.26 * junta;
          // borracha: trilha larga, riscos longos de pneu e as marcas das freadas
          float dl = lat - vD.z;
          float trilha = exp(-pow(dl / 2.0, 2.0));
          float par = exp(-pow((abs(dl) - 0.80) / 0.26, 2.0));
          float riscos = texture2D(uRuido, vec2(lat * 0.33, s * 0.0021)).r * 0.6 + texture2D(uRuido, vec2(lat * 0.83 + 0.4, s * 0.0043)).r * 0.4;
          float mf = vL.y;
          float borr = clamp(trilha * (0.34 + 0.30 * riscos) + (par * 0.42 + trilha * 0.30) * mf * smoothstep(0.30, 0.80, riscos + 0.14 * mf), 0.0, 0.92);
          alb = mix(alb, vec3(0.016, 0.0155, 0.016) * (0.7 + 0.9 * a1.b), borr);
          rug = mix(rug, 0.36, borr);
          nm *= 1.0 - 0.55 * borr;
          // pedrisco e poeira fora da trilha
          float sujo = (1.0 - trilha) * smoothstep(1.0, 6.5, abs(dl)) * (0.4 + 0.9 * medio.g);
          alb = mix(alb, vec3(0.150, 0.136, 0.112) * (0.5 + a1.b), sujo * 0.30);
          rug += 0.12 * sujo;
          // ── tinta: bordas, largada, grid ──
          float linha = faixa(al, uMeia - 0.20, uMeia - 0.05, wl);
          float ds = min(s, uL - s);
          float xad = mod(floor(lat / 0.62) + floor(s / 0.5 + 400.0), 2.0);
          float lx = (1.0 - smoothstep(1.0 - ws, 1.0 + ws, ds)) * step(al, uMeia - 0.3);
          if (s > uL - 80.0) for (int g = 0; g < 5; g++) {
            float sg = uL - 12.0 - 11.0 * float(g) + 3.1, lg = mod(float(g), 2.0) < 0.5 ? -2.4 : 2.4;
            float d = abs(lat - lg);
            linha = max(linha, faixa(s, sg, sg + 0.16, ws) * (1.0 - smoothstep(1.35 - wl, 1.35 + wl, d)));
            linha = max(linha, faixa(s, sg - 1.1, sg + 0.1, ws) * faixa(d, 1.22, 1.38, wl));
          }
          float gasta = 0.55 + 0.45 * smoothstep(0.16, 0.42, a1.b + 0.35 * medio.r);
          linha *= gasta * (1.0 - 0.45 * borr);
          alb = mix(alb, vec3(0.50, 0.495, 0.475) * (0.72 + 0.5 * a1.b), linha);
          alb = mix(alb, mix(vec3(0.03), vec3(0.60), xad) * (0.75 + 0.4 * a1.b), lx * 0.9);
          rug = mix(rug, 0.42, max(linha, lx));
          // ── zebra e concreto ──
          float mz = smoothstep(uMeia - wl, uMeia + wl, al);
          if (mz > 0.001) {
            vec3 c1 = texture2D(uConc, vP.xz * 0.38).rgb;
            float ez = (al - uMeia) / uZebra;
            float dente = smoothstep(0.5 - ws * 0.45, 0.5 + ws * 0.45, abs(fract(s / 2.6) - 0.5) * 2.0);
            vec3 tinta = mix(vec3(0.43, 0.030, 0.024), vec3(0.60, 0.59, 0.565), dente);
            // tinta lascada mostrando o concreto e borracha arrastada na metade de dentro
            float lasca = smoothstep(0.60, 0.70, c1.b * 0.55 + medio.r * 0.45 + 0.10 * ez);
            tinta = mix(tinta, vec3(0.25) * (0.5 + c1.b), lasca * 0.55) * (0.62 + 0.62 * c1.b);
            float marca = smoothstep(0.42, 0.68, texture2D(uRuido, vec2(lat * 0.45, s * 0.0062 + 0.2)).r) * (1.0 - smoothstep(0.15, 0.85, ez));
            tinta = mix(tinta, vec3(0.030), marca * 0.62);
            vec3 conc = vec3(0.225, 0.220, 0.208) * (0.45 + c1.b) * (0.78 + 0.4 * medio.g);
            conc = mix(conc, vec3(0.035), marca * 0.4);
            float pint = step(0.5, vD.w);
            alb = mix(alb, mix(conc, tinta, pint), mz);
            vec2 nc = (c1.rg - 0.5) * 1.7;
            // degraus da zebra, atravessados
            float perto = 1.0 - smoothstep(0.10, 0.34, ws);
            nc += tg * sin(s * 17.95) * 0.30 * pint * perto * smoothstep(0.12, 0.3, ez);
            nm = mix(nm, nc, mz);
            rug = mix(rug, mix(0.72, 0.44, pint), mz);
          }
        } else { alb = vec3(0.0); nm = vec2(0.0); rug = 0.9; }

        if (mg > 0.001) {
          // ── grama ──
          vec3 g1 = texture2D(uGra, vP.xz * 0.78).rgb;
          vec3 n1 = texture2D(uGraN, vP.xz * 0.78).rgb;
          #ifdef RICO
            vec2 u2 = R1 * vP.xz * 0.47 + 0.21;
            float k = smoothstep(0.38, 0.62, medio.g);
            g1 = mix(g1, texture2D(uGra, u2).rgb, k); n1 = mix(n1, texture2D(uGraN, u2).rgb, k);
          #endif
          // faixas do cortador: a lâmina deita para um lado e para o outro e muda de tom conforme de onde se olha
          float corte = smoothstep(0.47, 0.53, abs(fract(s / 11.0) - 0.5) * 2.0) * 2.0 - 1.0;
          vec3 vv = normalize(cameraPosition - vP);
          float deita = corte * dot(normalize(vv.xz + 1e-4), tg);
          vec3 gra = mix(vec3(dot(g1, vec3(0.3, 0.6, 0.1))), g1, 0.72) * vec3(0.74, 0.70, 0.62) * (0.88 + 0.26 * deita) * (0.50 + 0.95 * largo.g) * (0.8 + 0.4 * medio.r);
          gra = mix(gra, gra * vec3(1.45, 1.16, 0.75), smoothstep(0.52, 0.78, largo.r * 0.5 + medio.g * 0.5) * 0.55);
          // beira batida: terra e capim seco junto da zebra
          float terra = (1.0 - smoothstep(0.0, 0.25 + 1.3 * medio.g, al - uMeia - uZebra)) * (0.4 + 0.6 * medio.r);
          gra = mix(gra, vec3(0.105, 0.080, 0.052) * (0.45 + n1.b), terra * 0.8);
          alb = mix(alb, gra, mg);
          nm = mix(nm, (n1.rg - 0.5) * 1.5, mg);
          rug = mix(rug, 0.86, mg);
          // sombra que o muro joga no pé dele
          alb *= 1.0 - 0.55 * smoothstep(18.0, 20.2, al);
        }

        // ── luz ──
        vec3 v = normalize(cameraPosition - vP);
        float amac = 1.0 / (1.0 + vDist * 0.028); // longe o relevo vira aspereza
        vec3 n = normalize(vec3(nm.x * amac * 1.15, 1.0, nm.y * amac * 1.15));
        rug = clamp(rug + 0.05 * (1.0 - amac), 0.2, 1.0);
        float base = vL.x;
        float a = rug * rug, a2 = a * a, kv = (rug + 1.0) * (rug + 1.0) * 0.125;
        float ndv = max(dot(n, v), 0.03);
        float dif = 0.0, tot = 0.0, esp = 0.0;
        #ifdef RICO
        for (int i = 0; i < ${Cn}; i++) {
          vec3 L = uT[i].xyz - vP; vec3 l = L * inversesqrt(dot(L, L));
          vec2 df = vP.xz - uF[i]; float r2 = dot(df, df);
          float e = uT[i].w / pow(1.0 + r2 / 288.8, 1.5);
          float ndl = max(dot(n, l), 0.0);
          dif += e * ndl / max(l.y, 0.22); tot += e;
          vec3 h = normalize(l + v);
          float nh = max(dot(n, h), 0.0), q = nh * nh * (a2 - 1.0) + 1.0;
          float fr = 0.04 + 0.96 * pow(1.0 - max(dot(v, h), 0.0), 5.0);
          esp += uT[i].w / (1.0 + r2 / 700.0) * a2 / (q * q) * fr * ndl / (4.0 * mix(ndl, 1.0, kv) * mix(ndv, 1.0, kv));
        }
        float peso = tot / (tot + 0.03);
        dif = mix(1.0, dif / max(tot, 1e-3), peso);
        #else
        dif = 1.0;
        esp = base * pow(1.0 - clamp(v.y, 0.0, 1.0), 7.0) * (1.0 - rug) * 0.18;
        #endif
        vec3 c = alb * (uCeu + uTorre * base * uForca * dif) + uTorre * uForca * min(esp, 6.0) * (1.0 - 0.85 * mg);
        gl_FragColor = vec4(comNevoa(c, vDist), 1.0);
        ${Rn}
      }`});return o.stencilWrite=!0,o.stencilRef=1,o.stencilZPass=dp,o}const Ss=new Dt(1,.95,.86),ur=new Dt(.04,.05,.075),Ma=3.1,WM=1.9,Fs=1,Ki={...Ya,uCorT:{value:Ss.clone().multiplyScalar(WM*Math.PI)},uCubo:{value:null},uTemCubo:{value:0},uSM:{value:null},uMS:{value:new kt},uPrinc:{value:new N}};function ys(r,t={}){const{verniz:e=0,sombra:n=!1,extra:i}=t;return r.onBeforeCompile=s=>{Object.assign(s.uniforms,Ki,i?.uniforms,{uVerniz:{value:e}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;
${i?.vertPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${i?.vert??""}`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 w = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            w = instanceMatrix * w;
          #endif
          vMundo = (modelMatrix * w).xyz; }`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vMundo; uniform vec4 uT[${Cn}]; uniform vec2 uF[${Cn}]; uniform vec3 uCorT, uPrinc; uniform float uVerniz, uTemCubo; uniform samplerCube uCubo;
        ${n?"uniform highp sampler2DShadow uSM; uniform mat4 uMS;":""}
        ${i?.fragPars??""}`).replace("#include <map_fragment>",`#include <map_fragment>
${i?.frag??""}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${i?.fragMat??""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${i?.fragNormal??""}`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
        float propria = 1.0;
        ${n?`{ vec3 nW = inverseTransformDirection(geometryNormal, viewMatrix);
          vec4 q = uMS * vec4(vMundo + nW * 0.018, 1.0);
          vec2 d = vec2(1.1 / 768.0);
          if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) {
            float z = q.z - 0.0016;
            propria = 0.25 * (texture(uSM, vec3(q.xy + d * vec2(-0.6, -0.9), z)) + texture(uSM, vec3(q.xy + d * vec2(0.9, -0.6), z)) + texture(uSM, vec3(q.xy + d * vec2(0.6, 0.9), z)) + texture(uSM, vec3(q.xy + d * vec2(-0.9, 0.6), z)));
          } }`:""}
        vec3 espVerniz = vec3(0.0);
        #if defined( RE_Direct )
        for (int i = 0; i < ${Cn}; i++) {
          vec3 L = uT[i].xyz - vMundo; float dl = length(L); L /= dl;
          vec2 df = vMundo.xz - uF[i];
          float e = uT[i].w * (0.05 + 1.0 / pow(1.0 + dot(df, df) / 288.8, 1.5));
          if (e < 0.012) continue;
          float so = distance(uT[i].xz, uPrinc.xy) < 1.0 ? mix(1.0, propria, uPrinc.z) : 1.0;
          directLight.color = uCorT * e * so / max(L.y, 0.22);
          directLight.direction = normalize((viewMatrix * vec4(L, 0.0)).xyz);
          directLight.visible = true;
          RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
          vec3 hh = normalize(directLight.direction + geometryViewDir);
          float nh = saturate(dot(nonPerturbedNormal, hh)), qq = nh * nh * (0.0022 - 1.0) + 1.0;
          espVerniz += directLight.color * saturate(dot(nonPerturbedNormal, directLight.direction)) * min(0.0022 / (qq * qq), 34.0) * 0.016;
        }
        #endif`).replace("#include <opaque_fragment>",`if (uVerniz > 0.0) {
          vec3 nW = inverseTransformDirection(nonPerturbedNormal, viewMatrix), vW = normalize(vMundo - cameraPosition), rW = reflect(vW, nW);
          float fr = (0.045 + 0.955 * pow(1.0 - saturate(dot(-vW, nW)), 5.0)) * uVerniz;
          vec3 esp = vec3(0.0);
          if (uTemCubo > 0.5) { esp = textureCube(uCubo, rW, 0.6).rgb; esp *= 1.0 + 3.0 * smoothstep(3.0, 8.0, esp.g); }
          // debaixo do carro o verniz só vê o próprio assoalho
          esp *= smoothstep(-0.75, 0.05, rW.y) * 0.85 + 0.15;
          outgoingLight = outgoingLight * (1.0 - fr) + esp * fr + espVerniz * uVerniz;
        }
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>`carro-${n?1:0}-${i?.chave??""}`,r}class qM{rt=new ja(128,{type:vn,generateMipmaps:!0,minFilter:wn});cubo=new Xa(.4,320,this.rt);k=0;passo(t,e,n,i,s,a=1){const{cubo:o}=this;o.coordinateSystem!==t.coordinateSystem&&(o.coordinateSystem=t.coordinateSystem,o.updateCoordinateSystem()),o.position.set(n,i,s),o.updateMatrixWorld(!0),Ki.uTemCubo.value=0;for(let c=0;c<a;c++){const l=this.k++%6;t.setRenderTarget(this.rt,l),t.render(e,o.children[l])}t.setRenderTarget(null),Ki.uCubo.value=this.rt.texture,Ki.uTemCubo.value=1}}class XM{cena=new Ga;cam=new Br(-3.1,3.1,3.1,-3.1,1,14);rt;bias=new kt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);constructor(){const t=new Zi(768,768,Pn);t.compareFunction=Ml,t.minFilter=t.magFilter=Ue,this.rt=new sn(768,768,{depthTexture:t,generateMipmaps:!1}),Ki.uSM.value=t}presa=new kt;inv=new kt;acompanhar(t){Ki.uMS.value.copy(this.presa).multiply(this.inv.copy(t).invert())}render(t,e,n,i,s){const a=this.cam,o=n.clone().sub(e).normalize();a.position.copy(e).addScaledVector(o,7),a.up.set(0,1,0),a.lookAt(e),a.updateMatrixWorld(!0),t.setRenderTarget(this.rt),t.render(this.cena,a),t.setRenderTarget(null),this.presa.copy(this.bias).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse).multiply(s),this.acompanhar(s),Ki.uPrinc.value.set(n.x,n.z,i)}}class YM{constructor(t,e,n,i,s){this.scene=t,this.torres=s;for(let a=0;a<s;a++){const o=2<<a,c=new Pe({vertexShader:`attribute vec4 lampada; varying float vA;
          void main() { vec3 p = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz; p.y = max(p.y, 0.0);
            vec3 q = lampada.xyz + (p - lampada.xyz) * (lampada.y - 0.02) / (lampada.y - p.y);
            vA = lampada.w; gl_Position = projectionMatrix * viewMatrix * vec4(q.x, 0.02, q.z, 1.0); }`,fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(mix(vec3(1.0), vec3(0.11, 0.12, 0.16), vA), 1.0); }",side:Te,transparent:!0,depthWrite:!1,depthTest:!1,blending:ol,blendSrc:rc,blendDst:Ku,blendSrcAlpha:rc,blendDstAlpha:cl,toneMapped:!1});c.stencilWrite=!0,c.stencilRef=1,c.stencilFuncMask=1|o,c.stencilWriteMask=o,c.stencilFunc=pp,c.stencilZPass=fp;for(const[l,h,u,d]of[[e,i,this.corpos,this.lampC],[n,i*4,this.rodas,this.lampR]]){const f=new xe;f.index=l.index,f.setAttribute("position",l.attributes.position);const p=new tn(new Float32Array(h*4),4);f.setAttribute("lampada",p);const v=new ri(f,c,h);v.frustumCulled=!1,v.renderOrder=3,v.layers.set(Fs),t.add(v),u.push(v),d.push(p)}}}corpos=[];rodas=[];lampC=[];lampR=[];corpo(t,e,n,i,s,a,o){this.corpos[t].setMatrixAt(e,n),this.lampC[t].setXYZW(e,i,s,a,o)}roda(t,e,n,i,s,a,o){this.rodas[t].setMatrixAt(e,n),this.lampR[t].setXYZW(e,i,s,a,o)}enviar(){for(const t of[...this.corpos,...this.rodas])t.instanceMatrix.needsUpdate=!0;for(const t of[...this.lampC,...this.lampR])t.needsUpdate=!0}descartar(){for(const t of[...this.corpos,...this.rodas])this.scene.remove(t),t.dispose(),t.material.dispose()}}const Vo=new N(0,.786,.074),Wo=new N(0,.642,.362),KM=.42,$M=new N(0,.812,.135);function ZM(){const r=new Pi(1,36,26),t=r.attributes.position;for(let e=0;e<t.count;e++){let[n,i,s]=[t.getX(e),t.getY(e),t.getZ(e)];if(i<-.1){const a=Math.min(1,(-.1-i)/.7);s>0&&(s+=.2*a*(1-Math.abs(n))),i=Math.max(i,-.86),n*=1+.03*a}s<0&&i>0&&(s*=1.06),t.setXYZ(e,n*.123,i*.138,s*.142)}return r.computeVertexNormals(),r}function JM(){const r=new Pi(1,28,8,Math.PI*.08,Math.PI*.84,Math.PI*.36,Math.PI*.185);return r.scale(.1265,.1415,.1465),r}function QM(){const r=document.createElement("canvas");r.width=256,r.height=128;const t=r.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,256,128),t.fillStyle="#16181d",t.fillRect(0,96,256,32),t.fillStyle="#8d949e",t.fillRect(0,88,256,5),t.fillStyle="#1b1e25";for(const n of[0,128,256])t.beginPath(),t.moveTo(n-26,0),t.lineTo(n-10,60),t.lineTo(n+10,60),t.lineTo(n+26,0),t.fill();const e=new xn(r);return e.colorSpace=ye,e}function jM(){const r=new Ja;r.moveTo(-.075,.068),r.lineTo(.075,.068),r.quadraticCurveTo(.142,.075,.142,.02),r.lineTo(.128,-.052),r.quadraticCurveTo(.115,-.082,.088,-.066),r.lineTo(.06,-.046),r.lineTo(-.06,-.046),r.lineTo(-.088,-.066),r.quadraticCurveTo(-.115,-.082,-.128,-.052),r.lineTo(-.142,.02),r.quadraticCurveTo(-.142,.075,-.075,.068);const t=new Nl(r,{depth:.016,bevelEnabled:!0,bevelSize:.007,bevelThickness:.007,bevelSegments:3,curveSegments:8});t.translate(0,0,-.008);const e=t.attributes.position,n=t.attributes.uv;for(let i=0;i<e.count;i++)n.setXY(i,.5-e.getX(i)/.3,.5+e.getY(i)/.18);return t}function ty(){const r=document.createElement("canvas");r.width=512,r.height=304;const t=r.getContext("2d");t.fillStyle="#15171b",t.fillRect(0,0,512,304);for(let s=0;s<1400;s++)t.fillStyle=`rgba(255,255,255,${s%5*.008})`,t.fillRect(s*37%512,s*91%304,6,2);const e=(s,a,o,c)=>{t.fillStyle="#050607",t.beginPath(),t.arc(s,a,o+4,0,7),t.fill(),t.fillStyle=c,t.beginPath(),t.arc(s,a,o,0,7),t.fill(),t.fillStyle="rgba(255,255,255,.35)",t.beginPath(),t.arc(s-o*.3,a-o*.35,o*.3,0,7),t.fill()},n=["#d9262b","#2f7de0","#f0b51f","#27a35a","#e8e8e8","#e0672a"];for(const s of[-1,1])for(let a=0;a<3;a++)e(256+s*148,70+a*46,12,n[(a*2+(s>0?1:0))%6]),e(256+s*(30+a*38),206,11,n[(a+(s>0?3:1))%6]);const i=new xn(r);return i.colorSpace=ye,i}class ey{constructor(t,e){this.scene=t;const n=e.length,i=(d,f,p,v=0)=>{const m=new ri(d,ys(f,{verniz:v}),p);return m.frustumCulled=!1,m.renderOrder=-4,m.layers.set(Fs),t.add(m),m},s=(d,f,p=0,v=null)=>new ei({color:d,roughness:f,metalness:p,map:v,envMapIntensity:.4});this.geoCabeca=ZM(),this.capacete=i(this.geoCabeca,s(16777215,.35,0,QM()),n,1),this.viseira=i(JM(),s(724242,.15,.4),n,2.2);const a=new Pi(1,24,16);a.scale(.215,.115,.125),this.tronco=i(a,s(16777215,.8),n),this.volante=i(jM(),s(12105912,.82,0,ty()),n,.03);const o=new Ai(.036,.05,1,14,1);o.translate(0,.5,0),this.braco=i(o,s(16777215,.8),n*4);const c=new Ll(.031,.05,6,14);this.luva=i(c,s(1513758,.65),n*2);const l=new Dt;e.forEach((d,f)=>{this.estado.push({rola:0,arfa:0,olha:0,vira:0}),l.set(f===0?16758085:d.c.equipe.cor),this.capacete.setColorAt(f,l),l.set(d.c.equipe.cor).multiplyScalar(.2),this.tronco.setColorAt(f,l);for(let p=0;p<4;p++)this.braco.setColorAt(f*4+p,l)});const h=document.createElement("canvas");h.width=192,h.height=112,this.painel=h.getContext("2d"),this.telaTex=new xn(h),this.telaTex.colorSpace=ye;const u=new ln(.098,.057);u.rotateY(Math.PI),this.tela=new se(u,new Ae({map:this.telaTex,color:new Dt(1.5,1.5,1.5),fog:!1})),this.tela.matrixAutoUpdate=!1,this.tela.frustumCulled=!1,this.tela.renderOrder=-4,this.tela.layers.set(Fs),t.add(this.tela)}capacete;viseira;tronco;volante;braco;luva;tela;painel;telaTex;estado=[];textoTela="";m=new kt;l=new kt;q=new Oe;e=new Hn;t=new N;s=new N(1,1,1);zero=new kt().makeScale(0,0,0);cabecaJogador=new kt;geoCabeca;osso(t,e,n,i,s){const a=this.t.copy(i).sub(n),o=a.length();this.q.setFromUnitVectors(ny,a.multiplyScalar(1/o)),this.l.compose(n,this.q,this.s.set(s,o,s)),this.braco.setMatrixAt(t,this.m.copy(e).multiply(this.l))}atualizar(t,e,n,i){t.forEach((h,u)=>{const d=this.estado[u],f=h.c.v,p=h.raiz.matrixWorld,v=1-Math.exp(-e*9),m=f.speed>5?Math.sin(n*61+u)*Math.sin(n*37.3+u*2)*Math.min(1,f.speed/80):0;d.rola=en(d.rola,Ct(f.accLat*.0062,-.24,.24),v),d.arfa=en(d.arfa,Ct(-f.accLong*.0058,-.09,.27),v),d.olha=en(d.olha,Ct(-f.steerRoad*2.6,-.42,.42),v*.6),d.vira=en(d.vira,Ct(f.steerRoad*7.5,-1.5,1.5)*Ct(f.speed/6,0,1),1-Math.exp(-e*16)),this.e.set(d.arfa+m*.012,d.olha,-d.rola+m*.008,"YXZ"),this.l.compose(this.t.set(Vo.x+d.rola*.17,Vo.y+m*.0025-Math.abs(d.arfa)*.03,Vo.z+d.arfa*.16),this.q.setFromEuler(this.e),this.s.set(1,1,1)),this.m.copy(p).multiply(this.l),u===0&&this.cabecaJogador.copy(this.m);const g=!h.raiz.visible||i&&u===0;this.capacete.setMatrixAt(u,g?this.zero:this.m),this.viseira.setMatrixAt(u,g?this.zero:this.m),this.l.makeRotationZ(-d.rola*.35).setPosition(d.rola*.05,.605,.045),this.tronco.setMatrixAt(u,g?this.zero:this.m.copy(p).multiply(this.l)),this.e.set(KM,0,0,"XYZ"),this.q.setFromEuler(this.e);const _=this.giro.setFromAxisAngle(iy,d.vira),y=this.qv.copy(this.q).multiply(_);this.l.compose(Wo,y,this.s.set(1,1,1)),this.m.copy(p).multiply(this.l),this.volante.setMatrixAt(u,this.m),u===0&&(this.tela.matrix.copy(this.m).multiply(this.l.makeTranslation(0,.024,-.0165)),this.tela.matrixWorldNeedsUpdate=!0);for(const M of[0,1]){const T=M?-1:1,S=this.mao.set(T*.129,-.008,-.022).applyQuaternion(y).add(Wo),x=this.ombro.set(T*.175+d.rola*.05,.63,.066),b=this.cotovelo.set(T*.205+(S.x-T*.129)*.35,.598+(S.y-Wo.y)*.3,.212);this.osso(u*4+M*2,p,x,b,1.12),this.osso(u*4+M*2+1,p,b,S,.86),this.l.compose(S,y,this.s.set(1,1,1)),this.luva.setMatrixAt(u*2+M,this.m.copy(p).multiply(this.l))}});const s=t[0].c.v,a=s.drivetrain.engine,o=s.drivetrain.gear,c=Math.round(Ct((a.rpm-8800)/(a.p.limiterRpm-9100),0,1)*10),l=`${o}|${Math.round(s.speed*1.2)*3}|${c}`;if(i&&l!==this.textoTela){this.textoTela=l;const h=this.painel;h.fillStyle="#04070c",h.fillRect(0,0,192,112);for(let u=0;u<10;u++)h.fillStyle=u<c?u<4?"#35e06a":u<8?"#ff3b30":"#6f7cff":"#1a202b",h.beginPath(),h.arc(15+u*18,11,6,0,7),h.fill();h.textAlign="center",h.textBaseline="middle",h.fillStyle="#ffffff",h.font='800 82px "Barlow Condensed", Arial, sans-serif',h.fillText(o>0?String(o):o<0?"R":"N",96,69),h.font='700 32px "Barlow Condensed", Arial, sans-serif',h.fillStyle="#ffb545",h.fillText(String(Math.round(s.speed*3.6)),36,92),h.fillStyle="#59d0ff",h.fillText(String(Math.round(s.corners[0].tire.tMid)),158,92),this.telaTex.needsUpdate=!0}this.tela.visible=t[0].raiz.visible;for(const h of this.todos())h.instanceMatrix.needsUpdate=!0}giro=new Oe;qv=new Oe;mao=new N;ombro=new N;cotovelo=new N;todos(){return[this.capacete,this.viseira,this.tronco,this.volante,this.braco,this.luva]}brilho(t){for(const e of this.todos())e.material.envMapIntensity=t}descartar(){for(const t of this.todos())this.scene.remove(t),t.dispose(),t.material.dispose();this.scene.remove(this.tela),this.telaTex.dispose()}}const ny=new N(0,1,0),iy=new N(0,0,1),qo=["perseguicao","cockpit","santantonio","bico"];class sy{constructor(t){this.cam=t}vista="perseguicao";yaw=0;dist=6;tremor=0;novo=!0;lado=0;gx=0;gz=0;aux=new N;olho=new N;alvo=new N;cortar(){this.novo=!0}bater(t){this.tremor=Math.min(1,this.tremor+t)}seguir(t,e,n,i){const{cam:s,olho:a,alvo:o}=this,c=t.c.v,l=t.raiz.position,h=c.speed,u=ve(h/88),d=Math.atan2(-c.fx,c.fz);let p=(h>6&&c.forwardSpeed>0?Math.atan2(-c.vx,c.vz):d)-d;p=Math.atan2(Math.sin(p),Math.cos(p));const v=d+Ct(p,-.5,.5)*.55;this.novo&&(this.yaw=v);const m=Math.atan2(Math.sin(v-this.yaw),Math.cos(v-this.yaw));this.yaw+=m*(1-Math.exp(-e*(6.5+5*u)));const g=Math.sin(this.yaw),_=Math.cos(this.yaw);this.tremor*=Math.exp(-e*6);const y=i?0:this.tremor*.1+u*u*.006+(c.corners.some(S=>S.kind===1)?.012*u:0),M=(Math.sin(n*47)+Math.sin(n*71.3))*y,T=(Math.sin(n*53.7)+Math.sin(n*83.1))*y;if(this.vista==="perseguicao"){const S=5.75+.75*u+Ct(c.accLong*.018,-.75,.3);this.dist=this.novo?S:en(this.dist,S,1-Math.exp(-e*5));const x=Ct(c.accLat*.012,-.45,.45);this.lado=this.novo?0:en(this.lado,x,1-Math.exp(-e*3)),a.set(l.x-g*this.dist+_*this.lado+M,1.98+.12*u+T,l.z-_*this.dist-g*this.lado),o.set(l.x+g*7,.62,l.z+_*7),s.up.set(0,1,0),s.position.copy(a),s.lookAt(o),s.fov=en(57,72,u*u*.6+u*.4)}else if(this.vista==="cockpit"){const S=1-Math.exp(-e*7);this.gx=this.novo?0:en(this.gx,Ct(c.accLat*.0011,-.045,.045),S),this.gz=this.novo?0:en(this.gz,Ct(-c.accLong*.0011,-.02,.05),S);const x=Ct(-c.steerRoad*1.9,-.3,.3);a.copy($M).add(this.aux.set(this.gx+M*.35,T*.35-Math.abs(this.gz)*.2,this.gz)).applyMatrix4(t.raiz.matrixWorld),o.set(Math.sin(x)*10+this.gx*4,.3-this.gz*5,10*Math.cos(x)).applyMatrix4(t.raiz.matrixWorld),s.up.set(this.gx*.9,1,0).applyQuaternion(t.raiz.quaternion).normalize(),s.position.copy(a),s.lookAt(o),s.fov=en(62,74,u)}else{const S=this.vista==="bico";a.set(M*.5,(S?.5:1.46)+T*.5,S?1.75:-.62).applyMatrix4(t.raiz.matrixWorld),o.set(0,S?.4:-.35,12).applyMatrix4(t.raiz.matrixWorld);const x=Ct(-c.steerRoad*1.3,-.16,.16);o.x+=Math.cos(d)*Math.tan(x)*12,o.z-=Math.sin(d)*Math.tan(x)*12,s.position.copy(a),s.up.set(0,1,0),s.lookAt(o),s.fov=en(66,80,u)}s.aspect<1.3&&(s.fov=Math.min(96,s.fov*(1.3/s.aspect)**.6)),window.innerHeight<500?s.setViewOffset(s.aspect*1e3,1e3,0,this.vista==="cockpit"?60:95,s.aspect*1e3,1e3):s.clearViewOffset(),s.updateProjectionMatrix(),this.novo=!1}passear(t,e){const n=t.raiz.position,i=.55+Math.sin(e*.11)*.55,s=Math.atan2(-t.c.v.fx,t.c.v.fz),a=6.4,o=Math.sin(s+i),c=Math.cos(s+i);this.cam.up.set(0,1,0),this.cam.position.set(n.x+o*a,1.05+.25*Math.sin(e*.17),n.z+c*a),this.cam.lookAt(n.x+c*-1.5,.75,n.z+o*1.5),this.cam.fov=46,this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.novo=!0}}function ry(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,c=new xe;c.morphTargetsRelative=o;let l=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(const h in s){const u=_u(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const p=_u(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function _u(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new ze(a,e,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const v=h.getComponent(d,p);o.setComponent(d+u,p,v)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function Mu(r,t){if(t===lp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Vc||t===ld){let e=r.getIndex();if(e===null){const s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Vc)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function ay(r){const t=new Map,e=new Map,n=r.clone();return tf(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,a=t.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return e.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function tf(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)tf(r.children[n],t.children[n],e)}class oy extends ks{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new dy(e)}),this.register(function(e){return new fy(e)}),this.register(function(e){return new py(e)}),this.register(function(e){return new by(e)}),this.register(function(e){return new Ty(e)}),this.register(function(e){return new Ey(e)}),this.register(function(e){return new gy(e)}),this.register(function(e){return new vy(e)}),this.register(function(e){return new xy(e)}),this.register(function(e){return new _y(e)}),this.register(function(e){return new uy(e)}),this.register(function(e){return new My(e)}),this.register(function(e){return new my(e)}),this.register(function(e){return new Sy(e)}),this.register(function(e){return new yy(e)}),this.register(function(e){return new ly(e)}),this.register(function(e){return new yu(e,ie.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new yu(e,ie.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new wy(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=yr.extractUrlBase(t);a=yr.resolveURL(l,this.path)}else a=yr.extractUrlBase(t);this.manager.itemStart(t);const o=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new zd(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===ef){try{a[ie.KHR_BINARY_GLTF]=new Ay(t)}catch(u){i&&i(u);return}s=JSON.parse(a[ie.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ky(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case ie.KHR_MATERIALS_UNLIT:a[u]=new hy;break;case ie.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ry(s,this.dracoLoader);break;case ie.KHR_TEXTURE_TRANSFORM:a[u]=new Cy;break;case ie.KHR_MESH_QUANTIZATION:a[u]=new Py;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function cy(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Ce(r,t,e){const n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const ie={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ly{constructor(t){this.parser=t,this.name=ie.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const h=new Dt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],hn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new T0(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new S0(h),l.distance=u;break;case"spot":l=new M0(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),zn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}}class hy{constructor(){this.name=ie.KHR_MATERIALS_UNLIT}getMaterialType(){return Ae}extendParams(t,e,n){const i=[];t.color=new Dt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],hn),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,ye))}return Promise.all(i)}}class uy{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class dy{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ht(s,s)}return Promise.all(i)}}class fy{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class py{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class my{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class gy{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];if(e.sheenColor=new Dt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],hn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,ye)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class vy{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class xy{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Dt().setRGB(s[0],s[1],s[2],hn),Promise.all(i)}}class _y{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_IOR}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class My{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return e.specularColor=new Dt().setRGB(s[0],s[1],s[2],hn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,ye)),Promise.all(i)}}class yy{constructor(t){this.parser=t,this.name=ie.EXT_MATERIALS_BUMP}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}}class Sy{constructor(t){this.parser=t,this.name=ie.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ce(this.parser,t,this.name)!==null?un:null}extendMaterialParams(t,e){const n=Ce(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class by{constructor(t){this.parser=t,this.name=ie.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class Ty{constructor(t){this.parser=t,this.name=ie.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}}class Ey{constructor(t){this.parser=t,this.name=ie.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}}class yu{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class wy{constructor(t){this.name=ie.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==fn.TRIANGLES&&l.mode!==fn.TRIANGLE_STRIP&&l.mode!==fn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const p of u){const v=new kt,m=new N,g=new Oe,_=new N(1,1,1),y=new ri(p.geometry,p.material,d);for(let T=0;T<d;T++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,T),c.SCALE&&_.fromBufferAttribute(c.SCALE,T),y.setMatrixAt(T,v.compose(m,g,_));let M=null;for(const T in c)if(T==="_COLOR_0"){const S=c[T];y.instanceColor=new tn(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){const x=y.geometry;M=new xe,M.name=x.name;for(const b in x.attributes)M.setAttribute(b,x.attributes[b]);for(const b in x.morphAttributes)M.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const b of x.groups)M.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),y.geometry=M}const S=c[T];M.setAttribute(T,new tn(S.array,S.itemSize,S.normalized))}Ee.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ef="glTF",sr=12,Su={JSON:1313821514,BIN:5130562};class Ay{constructor(t){this.name=ie.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,sr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ef)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-sr,s=new DataView(t,sr);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const c=s.getUint32(a,!0);if(a+=4,c===Su.JSON){const l=new Uint8Array(t,sr+a,o);this.content=n.decode(l)}else if(c===Su.BIN){const l=sr+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ry{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ie.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=Qc[h]||h.toLowerCase();o[u]=a[h]}for(const h in t.attributes){const u=Qc[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Cs[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const v=f.attributes[p],m=c[p];m!==void 0&&(v.normalized=m)}u(f)},o,l,hn,d)})})}}class Cy{constructor(){this.name=ie.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class Py{constructor(){this.name=ie.KHR_MESH_QUANTIZATION}}class nf extends Os{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,p=t*l,v=p-l,m=-2*f+3*d,g=f-d,_=1-m,y=g-d+u;for(let M=0;M!==o;M++){const T=a[v+M+o],S=a[v+M+c]*h,x=a[p+M+o],b=a[p+M]*h;s[M]=_*T+y*S+m*x+g*b}return s}}const Ly=new Oe;class Iy extends nf{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return Ly.fromArray(s).normalize().toArray(s),s}}const fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Cs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bu={9728:Fe,9729:Ue,9984:sd,9985:wa,9986:or,9987:wn},Tu={33071:En,33648:Fa,10497:ci},Xo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dy={CUBICSPLINE:void 0,LINEAR:Rr,STEP:Ar},Yo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ny(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ei({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:oi})),r.DefaultMaterial}function Wi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function zn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Uy(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){const u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){const u=t[l];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Fy(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Oy(r){let t;const e=r.extensions&&r.extensions[ie.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ko(e.attributes):t=r.indices+":"+Ko(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Ko(r.targets[n]);return t}function Ko(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function jc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zy(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const By=new kt;class ky{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new cy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new Bd(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new E0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zd(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Wi(s,o,i),zn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ie.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(yr.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=Xo[i.type],o=Cs[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new ze(l,a,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],c=Xo[i.type],l=Cs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(f&&f!==u){const g=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let y=e.cache.get(_);y||(v=new l(o,g*f,i.count*f/h),y=new sm(v,f/h),e.cache.add(_,y)),m=new wl(y,c,d%f/h,p)}else o===null?v=new l(i.count*c):v=new l(o,d,i.count*c),m=new ze(v,c,p);if(i.sparse!==void 0){const g=Xo.SCALAR,_=Cs[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,T=new _(a[1],y,i.sparse.count*g),S=new l(a[2],M,i.sparse.count*c);o!==null&&(m=new ze(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,b=T.length;x<b;x++){const C=T[x];if(m.setX(C,S[x*c]),c>=2&&m.setY(C,S[x*c+1]),c>=3&&m.setZ(C,S[x*c+2]),c>=4&&m.setW(C,S[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(s.samplers||{})[a.sampler]||{};return h.magFilter=bu[d.magFilter]||Ue,h.minFilter=bu[d.minFilter]||wn,h.wrapS=Tu[d.wrapS]||ci,h.wrapT=Tu[d.wrapT]||ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Fe&&h.minFilter!==Ue,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const a=i.images[t],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let v=f;e.isImageBitmapLoader===!0&&(v=function(m){const g=new Be(m);g.needsUpdate=!0,f(g)}),e.load(yr.resolveURL(d,s.path),v,void 0,p)})})}const u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),zn(d,a),d.userData.mimeType=a.mimeType||zy(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ie.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ie.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(a);a=s.extensions[ie.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Sd,Gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new yd,Gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ei}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},c=s.extensions||{},l=[];if(c[ie.KHR_MATERIALS_UNLIT]){const u=i[ie.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,e))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new Dt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],hn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",u.baseColorTexture,ye)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=Te);const h=s.alphaMode||Yo.OPAQUE;if(h===Yo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Yo.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ae&&(l.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ht(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Ae&&(l.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ae){const u=s.emissiveFactor;o.emissive=new Dt().setRGB(u[0],u[1],u[2],hn)}return s.emissiveTexture!==void 0&&a!==Ae&&l.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,ye)),Promise.all(l).then(function(){const u=new a(o);return s.name&&(u.name=s.name),zn(u,s),e.associations.set(u,{materials:t}),s.extensions&&Wi(i,u,s),u})}createUniqueName(t){const e=me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ie.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Eu(c,o,e)})}const a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o],h=Oy(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[ie.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Eu(new xe,l,e),l.mode===fn.TRIANGLE_STRIP?d=d.then(f=>Mu(f,ld)):l.mode===fn.TRIANGLE_FAN&&(d=d.then(f=>Mu(f,Vc))),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?Ny(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const v=h[f],m=a[f];let g;const _=l[f];if(m.mode===fn.TRIANGLES||m.mode===fn.TRIANGLE_STRIP||m.mode===fn.TRIANGLE_FAN||m.mode===void 0){const y=s.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new hm(v,_):new se(v,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===fn.LINES)g=new pm(v,_);else if(m.mode===fn.LINE_STRIP)g=new Pl(v,_);else if(m.mode===fn.LINE_LOOP)g=new mm(v,_);else if(m.mode===fn.POINTS)g=new bd(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Fy(g,s),g.name=e.createUniqueName(s.name||"mesh_"+t),zn(g,s),m.extensions&&Wi(i,g,m),e.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&Wi(i,u[0],s),u[0];const d=new gn;s.extensions&&Wi(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new nn(Gp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Br(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),zn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const d=new kt;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Rl(o,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],v=f.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let y=0,M=d.length;y<M;y++){const T=d[y],S=f[y],x=p[y],b=v[y],C=m[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const A=n._createAnimationTracks(T,S,x,b,C);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}const _=new d0(s,void 0,g);return zn(_,i),_})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,By)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,p=u[0];h.pivot=new N().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Md:l.length>1?h=new gn:l.length===1?h=l[0]:h=new Ee,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),zn(h,s),s.extensions&&Wi(n,h,s),s.matrix!==void 0){const u=new kt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new gn;n.name&&(s.name=i.createUniqueName(n.name)),zn(s,n),n.extensions&&Wi(e,s,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){const d=c[h];d.parent!==null?s.add(ay(d)):s.add(d)}const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Gn||d instanceof Be)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}_i[s.path]===_i.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(o);let h;switch(_i[s.path]){case _i.weights:h=Ur;break;case _i.rotation:h=Fr;break;case _i.translation:case _i.scale:h=qa;break;default:switch(n.itemSize){case 1:h=Ur;break;case 2:case 3:default:h=qa;break}break}const u=i.interpolation!==void 0?Dy[i.interpolation]:Rr,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){const v=new h(c[f]+"."+_i[s.path],e.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=jc(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Fr?Iy:nf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Gy(r,t,e){const n=t.attributes,i=new Vn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){const h=jc(Cs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new N,c=new N;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const v=jc(Cs[d.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new In;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Eu(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(const a in n){const o=Qc[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return re.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${re.workingColorSpace}" not supported.`),zn(r,t),Gy(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Uy(r,t.targets,e):r})}function Hy(r,t){const e=t/2,n=r*.66,i=Math.min(e*.45,r*.16),s=[];s.push(new ht(n,-e*.92)),s.push(new ht(r-i,-e));for(let o=1;o<=6;o++){const c=-Math.PI/2+o/6*(Math.PI/2);s.push(new ht(r-i+Math.cos(c)*i,-e+i+Math.sin(c)*i))}s.push(new ht(r,e-i));for(let o=1;o<=6;o++){const c=o/6*(Math.PI/2);s.push(new ht(r-i+Math.cos(c)*i,e-i+Math.sin(c)*i))}s.push(new ht(n,e*.92));const a=new Ul(s,56);return a.rotateZ(-Math.PI/2),a}function Vy(r,t){const e=t/2,n=r*.66,i=[],s=new Ai(n*1.01,n*1.01,t*.86,40,1,!0);s.rotateZ(Math.PI/2),i.push(s);const a=new Ol(n*.97,r*.035,8,40);a.rotateY(Math.PI/2),a.translate(e*.8,0,0),i.push(a);const o=new Ds(n*.98,40);o.rotateY(Math.PI/2),o.translate(e*.05,0,0),i.push(o);for(let c=0;c<5;c++){const l=new li(t*.12,n*.82,r*.11);l.translate(0,n*.48,0),l.rotateX(c/5*Math.PI*2),l.translate(e*.55,0,0),i.push(l)}return ry(i.map(c=>c.toNonIndexed()),!1)}function Wy(r,t){const e=t/2,n=new Pi(r*.2,20,10,0,Math.PI*2,0,Math.PI/2);return n.rotateZ(-Math.PI/2),n.scale(.55,1,1),n.translate(e*.7,0,0),n}let qi=null;function qy(r){if(qi)return qi;const t=document.createElement("canvas");t.width=512,t.height=64;const e=t.getContext("2d");e.fillStyle="#26262a",e.fillRect(0,0,512,64),e.fillStyle="#18181b";const n=48;for(let i=0;i<n;i++){const s=i/n*512;e.beginPath(),e.moveTo(s,16),e.lineTo(s+5,32),e.lineTo(s,48),e.lineTo(s+3,48),e.lineTo(s+8,32),e.lineTo(s+3,16),e.fill()}return e.fillStyle="#3a3a40",e.fillRect(0,5,512,2),e.fillRect(0,57,512,2),qi=new xn(t),qi.colorSpace=ye,qi.wrapS=ci,qi.anisotropy=r,qi}const wu=new Map;let Au=null,Ru=null;function Xy(r,t){Au??=new ei({map:qy(t),roughness:.86,metalness:0,envMapIntensity:.5}),Ru??=new un({color:"#d9dde3",metalness:.92,roughness:.24,clearcoat:.4,clearcoatRoughness:.2,side:Te});let e=wu.get(r);return e||(e=new un({color:r,metalness:.3,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),wu.set(r,e)),{pneu:Au,aro:Ru,calota:e}}function Yy(r,t,e,n,i){t.visible=!1;const{pneu:s,aro:a,calota:o}=Xy(n,i),c=`${e.raio.toFixed(3)}|${e.largura.toFixed(3)}`;let l=Cu.get(c);l||(l={pneu:Hy(e.raio,e.largura),aro:Vy(e.raio,e.largura),calota:Wy(e.raio,e.largura)},Cu.set(c,l));const h=r.position.x<0,u=new gn;u.name="roda_modelada",h&&(u.rotation.y=Math.PI);const d=new gn;u.add(d);for(const[f,p]of[[l.pneu,s],[l.aro,a],[l.calota,o]]){const v=new se(f,p);v.castShadow=!0,v.receiveShadow=!0,d.add(v)}return r.add(u),{giro:d,sinal:h?-1:1,raio:e.raio}}const Cu=new Map,Pu={VOC:{cores:["#0a2a86","#d9dcdf","#f5b81a"],numero:"7",nome:"BRINQUEDO"},VER:{cores:["#9c0a1a","#d9dcdf","#15161a"],numero:"28",nome:"VULCÃO"},LAR:{cores:["#dd5200","#14161c","#d9dcdf"],numero:"41",nome:"CÍTRICO"},VDE:{cores:["#03512f","#d9dcdf","#c3dd33"],numero:"15",nome:"MATA"},PRA:{cores:["#8b939c","#111419","#00b3a6"],numero:"62",nome:"CROMO"}};function Ky(r,t){const e=document.createElement("canvas");e.width=1024,e.height=256;const n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,1024,256),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle";const i=(a,o,c,l)=>{n.font=`italic 800 ${l}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`;const h=n.measureText(a).width;n.save(),n.translate(o,138),n.scale(Math.min(1,c/h),1),n.fillText(a,0,0),n.restore()};i(r.numero,124,210,250),i(r.nome,640,690,218);const s=new xn(e);return s.anisotropy=t,s}function $y(r,t,e,n){const i=Pu[r]??Pu.VOC,[s,a,o]=i.cores.map(c=>new Dt(c));return{chave:"pintura",uniforms:{uM:{value:s},uS:{value:a},uA:{value:o},uLetra:{value:Ky(i,n)},uAsa:t,uNo:{value:new ge(e.position.x,e.position.y,e.position.z,e.scale.x)}},vertPars:"uniform float uAsa; uniform vec4 uNo; varying vec3 vK, vNk;",vert:`{ vec3 k = transformed * uNo.w + uNo.xyz; vK = k; vNk = objectNormal;
      float f = (1.0 - smoothstep(-0.824, -0.806, k.z)) * step(0.357, k.y) * step(abs(k.x), 0.168) * uAsa;
      if (f > 0.0) { vec2 d = k.yz - vec2(0.390, -0.814); float a = 1.02 * f, c = cos(a), s = sin(a);
        k.yz = vec2(0.390, -0.814) + vec2(d.x * c + d.y * s, -d.x * s + d.y * c); transformed = (k - uNo.xyz) / uNo.w; } }`,fragPars:`uniform vec3 uM, uS, uA; uniform sampler2D uLetra; varying vec3 vK, vNk; float carbono = 0.0;
      float corta(float d) { return clamp(d / max(fwidth(d), 1e-5) + 0.5, 0.0, 1.0); }
      float faixa(float d, float meia) { return corta(meia - abs(d)); }
      /** Letreiro centrado em c, de tamanho t; parte 0 = número, 1 = patrocinador. */
      float letra(vec2 p, vec2 c, vec2 t, float parte) {
        vec2 q = (p - c) / t + 0.5; vec2 dx = dFdx(q), dy = dFdy(q);
        if (q.x <= 0.0 || q.x >= 1.0 || q.y <= 0.0 || q.y >= 1.0) return 0.0;
        vec2 e = vec2(parte > 0.5 ? 0.75 : 0.25, 1.0);
        return textureGrad(uLetra, vec2((parte > 0.5 ? 0.25 : 0.0) + q.x * e.x, q.y), dx * e, dy * e).r; }`,frag:`{
      vec3 t = diffuseColor.rgb, k = vK, n = normalize(vNk); float a = abs(k.x), lu = dot(t, vec3(0.3, 0.6, 0.1));
      bool tinta = t.b - t.r > 0.010 || lu > 0.16;
      // ── o que é carbono: assoalho, traseira, asas, aletas, halo e o interior do cockpit
      float c = 0.0;
      c = max(c, corta((k.z > 0.45 ? 0.072 : 0.088) - k.y));
      c = max(c, corta(-0.40 - k.z - 0.5 * (k.y - 0.1)) * corta(0.262 - k.y));
      c = max(c, corta(-0.655 - k.z));
      c = max(c, corta(a - 0.285));
      c = max(c, corta(k.z - 0.27) * corta(a - 0.14));
      c = max(c, step(0.45, k.z) * step(k.z, 0.72) * corta(a - 0.098));
      c = max(c, step(0.70, k.z) * corta(a - 0.092 * sqrt(clamp((0.985 - k.z) / 0.2, 0.0, 1.0))));
      c = max(c, corta(-0.55 - n.y) * step(0.3, k.z));
      if (a < 0.125 && k.z > -0.12 && k.y > 0.367) c = 1.0;               // halo
      if (a < 0.11 && k.z > 0.15 && k.y > 0.304) c = 1.0;                 // pilar do halo
      if (a < 0.10 && k.z > -0.32 && k.z < 0.16 && k.y > 0.18 && k.y < 0.38) c = 1.0; // banco e encosto
      if (k.z > -0.22 && k.y > 0.468) c = 1.0;                            // câmera em cima da tomada de ar
      if (k.z > -0.36 && k.z < 0.45 && k.y > 0.2 && !tinta) c = max(c, 1.0 - smoothstep(0.012, 0.03, lu)); // tomadas de ar
      // ── peças pintadas fora da carroceria: laterais das asas, lâminas da frente e espelhos
      float fora = max(corta(-0.63 - k.z) * corta(k.y - 0.245) * corta(a - 0.192), step(0.70, k.z) * corta(a - 0.335));
      float lamina = step(0.76, k.z) * step(k.z, 0.90) * step(0.14, a) * step(a, 0.325) * (tinta ? 1.0 : 0.0);
      c = c * (1.0 - fora) * (1.0 - lamina);
      // ── desenho
      float linha = 0.232 + 0.05 * (1.0 - smoothstep(-0.55, 0.0, k.z)) - 0.135 * smoothstep(0.35, 0.95, k.z);
      float cima = corta(k.y - linha);
      float capo = corta(k.y - 0.302 + 0.04 * (1.0 - smoothstep(-0.65, -0.30, k.z))) * corta(-0.06 - k.z) * corta(0.115 - a);
      float espinha = step(0.18, k.z) * corta(0.030 + 0.045 * (1.0 - smoothstep(0.20, 0.60, k.z)) - a) * cima;
      float ponta = corta(k.z + a * 0.7 - 0.80);
      vec3 cor = mix(uM, uS, cima * (1.0 - capo) * (1.0 - espinha));
      cor = mix(cor, uM, ponta);
      cor = mix(cor, uA, faixa(k.y - linha + 0.010, 0.0036) * (1.0 - ponta) * (1.0 - capo));
      cor = mix(cor, uA, faixa(k.z + a * 0.7 - 0.792, 0.006) * cima);
      float talho = k.z + 0.62 * (k.y - 0.1), baixo = (1.0 - cima) * step(k.z, 0.2);
      cor = mix(cor, uS, faixa(talho + 0.262, 0.026) * baixo);
      cor = mix(cor, uA, faixa(talho + 0.222, 0.006) * baixo);
      cor = mix(cor, uM, max(fora, lamina));
      cor = mix(cor, uA, fora * faixa(k.y - (k.z > 0.0 ? 0.030 : 0.268), 0.006));
      // ── números e patrocinador
      float sx = (fora > 0.5 ? n.x : k.x) > 0.0 ? 1.0 : -1.0, ld = -sx * k.z;
      if (k.z > -0.25 && k.z < 0.2) cor = mix(cor, uS, letra(vec2(ld, k.y), vec2(sx * 0.035, 0.158), vec2(0.250, 0.066), 1.0) * (1.0 - cima));
      if (abs(n.x) > 0.16) {
        cor = mix(cor, uS, letra(vec2(ld, k.y), vec2(sx * 0.272, 0.402), vec2(0.088, 0.066), 0.0) * capo);
        cor = mix(cor, uS, letra(vec2(ld, k.y), vec2(sx * 0.765, 0.350), vec2(0.175, 0.050), 1.0) * fora * step(k.z, 0.0));
        cor = mix(cor, uS, letra(vec2(ld, k.y), vec2(sx * -0.83, 0.075), vec2(0.075, 0.055), 0.0) * fora * step(0.0, k.z));
      }
      if (n.y > 0.3) cor = mix(cor, uS, letra(vec2(k.x, -k.z), vec2(0.0, -0.865), vec2(0.062, 0.05), 0.0) * ponta);
      // nas costas da asa traseira: é o que se vê seguindo o carro
      float costas = n.z < -0.25 && k.z < -0.74 && k.y > 0.33 && a < 0.19 ? letra(k.xy * vec2(-1.0, 1.0), vec2(0.0, 0.402), vec2(0.215, 0.050), 1.0) : 0.0;
      cor = mix(cor, uS, costas); c *= 1.0 - costas;
      // emendas da carenagem
      float junta = max(faixa(k.z - 0.705, 0.0011) * step(a, 0.1), max(faixa(k.z + 0.105 + k.y * 0.1, 0.0011) * step(0.09, a), faixa(k.y - linha + 0.022, 0.0009) * step(k.z, 0.15) * step(-0.38, k.z)));
      cor *= 1.0 - 0.7 * junta * (1.0 - fora);
      carbono = c;
      diffuseColor.rgb = mix(cor, vec3(0.011, 0.0115, 0.013) + min(vec3(lu), 0.12) * 0.16, c); }`,fragMat:"roughnessFactor = mix(0.24, 0.38, carbono); metalnessFactor = 0.0;",fragNormal:"normal = normalize(mix(nonPerturbedNormal, normal, mix(0.22, 0.7, carbono)));"}}const On=2.6,Zy={Macio:14689067,Médio:16040479,Duro:15921906,Chuva:2784737};function tl(r,t){const e=r.v;t.x=-e.x,t.y=e.y,t.z=e.z,t.q.set(e.qx,-e.qy,-e.qz,e.qw)}class Jy{constructor(t){this.c=t,this.altura0=t.v.y,tl(t,this.antes),tl(t,this.agora)}raiz=new gn;antes={x:0,y:0,z:0,q:new Oe};agora={x:0,y:0,z:0,q:new Oe};giro=[0,0,0,0];mats=[];altura0;luz=1;asa={value:0}}function Qy(r){const t=new Ga,e=new se(new Pi(50,24,16),new Pe({side:Ze,vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; void main() { float e = normalize(d).y;
        vec3 c = e > 0.0 ? mix(vec3(0.10, 0.10, 0.12), vec3(0.018, 0.024, 0.045), smoothstep(0.0, 0.5, e)) : mix(vec3(0.10, 0.10, 0.105), vec3(0.055), smoothstep(0.0, -0.5, e));
        gl_FragColor = vec4(c, 1.0); }`}));t.add(e);const n=new Ae({color:new Dt(9,8.4,7.4),side:Te}),i=new ln(3.4,1.7);for(let o=0;o<12;o++)for(const c of[-1,1]){const l=new se(i,n),h=(o+(c>0?.5:0))*Math.PI/6;Math.cos(h)<.05||(l.position.set(c*13,Math.cos(h)*24,Math.sin(h)*24),l.lookAt(0,0,0),t.add(l))}const s=new Or(r),a=s.fromScene(t,.015,.1,100).texture;return s.dispose(),a}const Lu=0,Iu=1,$o=2;class Du{constructor(t,e,n,i,s,a){this.scene=t,this.luz=i;const o=_=>e.getObjectByName(_),c=o("corpo"),l=o("corpo_leve"),h=o("corpo_sombra"),u=c.material;for(const _ of[u.map,u.normalMap,u.roughnessMap])_&&(_.anisotropy=Math.min(8,a));const d=["roda_dianteira_d","roda_dianteira_e","roda_traseira_d","roda_traseira_e"].map(_=>e.getObjectByName(_).position);for(const _ of d)this.pivos.push(_.clone().multiplyScalar(On));this.medidas.push({raio:.1478,largura:.124},{raio:.1478,largura:.164});const f=n.length;n.forEach((_,y)=>{const M=new Jy(_),T=y===0&&s!=="leve"?c:l,S=u.clone();S.side=oi,ys(S,{verniz:s==="leve"?0:1,sombra:y===0&&s!=="leve",extra:$y(_.equipe.sigla,M.asa,T,Math.min(8,a))}),M.mats.push(S);const x=new se(T.geometry,S);x.position.copy(T.position).multiplyScalar(On),x.scale.copy(T.scale).multiplyScalar(On),x.renderOrder=-5,x.layers.set(Fs),M.raiz.add(x),M.raiz.name=`carro_${_.equipe.sigla}`,t.add(M.raiz),this.carros.push(M)});const p=zM(Math.min(8,a));for(const _ of[0,1]){const y=this.medidas[_],M=new gn;M.position.x=1;const S=Yy(M,new Ee,y,"#ffffff",Math.min(8,a)).giro.children.map((at,Mt)=>{const X=at,st=Mt===Lu?new ei({map:p,roughness:.74,metalness:0}):X.material.clone();Mt===Iu&&(st.color.set(3422271),st.metalness=.85,st.roughness=.34);const wt=Mt===$o?X.geometry.clone().scale(1,.55,.55):X.geometry;return this.instancias(wt,ys(st),f*2)});this.rodas.push(S);const x=y.largura/2,b=y.raio,C=new Ds(b*.66,36);C.rotateY(Math.PI/2),C.translate(x*.5,0,0);const A=document.createElement("canvas");A.width=A.height=128;const P=A.getContext("2d"),I=P.createRadialGradient(64,64,2,64,64,64);for(const[at,Mt]of[[0,"#6a6f78"],[.2,"#2b2f36"],[.32,"#4b5059"],[.75,"#393e46"],[.86,"#8a9099"],[.95,"#a8aeb8"],[1,"#22252b"]])I.addColorStop(at,Mt);P.fillStyle=I,P.fillRect(0,0,128,128);const B=new xn(A);B.colorSpace=ye,this.borrado.push(this.instancias(C,ys(new ei({map:B,metalness:.75,roughness:.38})),f*2));const L=new Ai(b*.62,b*.55,x*1.1,28);L.rotateZ(Math.PI/2),L.translate(-x*.62,0,0),this.tambor.push(this.instancias(L,ys(new ei({color:1052948,roughness:.5,metalness:.2})),f*2));const k=new Wa(b*.795,b*.845,48);k.rotateY(Math.PI/2),k.translate(x+.0012,0,0),this.faixa.push(this.instancias(k,new Ae({color:new Dt(Zy[n[0].v.compound]??16777215).multiplyScalar(.5)}),f*2));const V=new Wa(b*.26,b*.47,36);V.rotateY(Math.PI/2),V.translate(x*.62,0,0);const F=document.createElement("canvas");F.width=F.height=128;const tt=F.getContext("2d"),G=tt.createRadialGradient(64,64,34,64,64,64);for(const[at,Mt]of[[0,0],[.18,90],[.5,255],[.8,130],[1,0]])G.addColorStop(at,`rgb(${Mt},${Mt},${Mt})`);tt.fillStyle=G,tt.fillRect(0,0,128,128),tt.fillStyle="rgba(0,0,0,.5)";for(let at=0;at<40;at++){const Mt=at/40*6.2832;tt.beginPath(),tt.arc(64+Math.cos(Mt)*(47+at%2*7),64+Math.sin(Mt)*(47+at%2*7),1.7,0,7),tt.fill()}const K=new Ae({map:new xn(F),color:16777215,transparent:!0,blending:ws,depthWrite:!1,side:Te}),$=this.instancias(V,K,f*2);$.renderOrder=5;for(let at=0;at<f*2;at++)$.setColorAt(at,this.cor.setRGB(0,0,0));this.disco.push($)}for(const _ of this.rodas)for(let y=0;y<f;y++)for(const M of[0,1])_[$o].setColorAt(y*2+M,this.cor.set(n[y].equipe.cor).multiplyScalar(.35));const v=new ln(1,1);v.rotateX(-Math.PI/2),this.sombras=this.instancias(v,new Ae({map:BM(),color:0,transparent:!0,opacity:.72,fog:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),f),this.sombras.renderOrder=3,this.lanterna=this.instancias(new li(.06,.12,.03),new Ae({color:16777215}),f);const m=new Ai(this.medidas[0].raio,this.medidas[0].raio,.145,22);m.rotateZ(Math.PI/2),this.chao=new YM(t,h.geometry,m,f,s==="leve"?1:3),this.baseSombra.compose(this.vet.copy(h.position).multiplyScalar(On),new Oe,this.tam.copy(h.scale).multiplyScalar(On));const g=new Ai(1,1,1,10,1);if(g.translate(0,.5,0),this.bracos=this.instancias(g,ys(new ei({color:1381914,roughness:.42,metalness:.25}),{verniz:.5}),f*4*Zo.length),this.pilotos=new ey(t,this.carros),s!=="leve"){this.propria=new XM;const _=new Ae({side:Te,colorWrite:!1});this.vulto=new se(l.geometry,_),this.vulto.matrixAutoUpdate=!1,this.vultoRodas=new ri(m,_,4),this.vultoRodas.frustumCulled=!1,this.vultoCabeca=new se(this.pilotos.geoCabeca,_),this.vultoCabeca.matrixAutoUpdate=!1,this.propria.cena.add(this.vulto,this.vultoRodas,this.vultoCabeca)}}carros=[];rodas=[];borrado=[];faixa=[];disco=[];tambor=[];bracos;sombras;chao;propria=null;vulto=null;vultoRodas=null;vultoCabeca=null;pilotos;baseSombra=new kt;lanterna;pivos=[];medidas=[];m=new kt;m2=new kt;zero=new kt().makeScale(0,0,0);cor=new Dt;q=new Oe;e=new Hn(0,0,0,"YXZ");vet=new N;um=new N(1,1,1);pa=new N;pb=new N;qb=new Oe;tam=new N;static async carregar(t,e){return(await new oy().loadAsync(t,i=>e(i.total?i.loaded/i.total:.5))).scene}sombrear(t,e=!0){if(!this.propria)return;const n=this.carros[0];if(!e)return this.propria.acompanhar(n.raiz.matrixWorld);const[i,s]=this.luz.dominante(n.raiz.position.x,n.raiz.position.z,n.c.s);this.vulto.matrix.copy(n.raiz.matrixWorld).multiply(this.baseSombra),this.vultoCabeca.matrix.copy(this.pilotos.cabecaJogador),this.vultoRodas.instanceMatrix.needsUpdate=!0,this.propria.render(t,this.vet.copy(n.raiz.position).setY(.5),this.tam.set(i.x+i.dx*.6,ai,i.z+i.dz*.6),s,n.raiz.matrixWorld)}instancias(t,e,n){const i=new ri(t,e,n);return i.frustumCulled=!1,i.renderOrder=-4,i.layers.set(Fs),this.scene.add(i),i}guardar(){for(const t of this.carros)t.antes.x=t.agora.x,t.antes.y=t.agora.y,t.antes.z=t.agora.z,t.antes.q.copy(t.agora.q)}ler(){for(const t of this.carros)tl(t.c,t.agora)}atualizar(t,e,n,i,s){const{m:a,m2:o,q:c,e:l}=this,h=i.c,u=Math.atan2(2*(i.raiz.quaternion.w*i.raiz.quaternion.y),1-2*i.raiz.quaternion.y**2);this.scene.environmentRotation.set(-(h.s/62%1*Math.PI)/6,u,0,"YXZ"),this.pilotos.brilho(.15+.3*i.luz),this.carros.forEach((d,f)=>{const{antes:p,agora:v,raiz:m}=d,g=d.c.v,y=Math.abs(p.x-v.x)+Math.abs(p.z-v.z)>6?1:t;m.position.set(p.x+(v.x-p.x)*y,0,p.z+(v.z-p.z)*y),m.quaternion.slerpQuaternions(p.q,v.q,y),m.position.y=Ct((p.y+(v.y-p.y)*y-d.altura0)*.8,-.03,.4),m.updateMatrixWorld(!0),d.luz=this.luz.em(m.position.x,m.position.z,d.c.s,.6);for(const C of d.mats)C.envMapIntensity=.25+.6*d.luz;d.asa.value+=((d.c.drsAberto?1:0)-d.asa.value)*(1-Math.exp(-e*16));const M=this.luz.vizinhas(m.position.x,m.position.z,d.c.s,this.chao.torres),T=m.visible&&(d===i||m.position.distanceToSquared(i.raiz.position)<25600);for(let C=0;C<4;C++){const A=C>>1,P=C%2===0,I=f*2+C%2,B=g.corners[C];d.giro[C]=(d.giro[C]+B.omega*e)%(Math.PI*200);const L=this.pivos[C];this.vet.set(L.x,0,L.z).applyMatrix4(m.matrixWorld);const k=this.medidas[A].raio*On;this.vet.y=k+Math.max(0,B.height)*.9;const V=this.rodas[A];if(!T)for(let G=0;G<this.chao.torres;G++)this.chao.roda(G,f*4+C,this.zero,0,30,0,0);if(!m.visible){for(const G of[...V,this.borrado[A],this.faixa[A],this.disco[A],this.tambor[A]])G.setMatrixAt(I,this.zero);continue}c.copy(m.quaternion),l.set(0,A===0?-g.steerRoad:0,(P?1:-1)*.035),c.multiply(this.qt(l)),P||c.multiply(this.qt(l.set(0,Math.PI,0))),a.compose(this.vet,c,this.um),a.scale(this.vet.set(On,On,On)),o.makeRotationX((P?1:-1)*d.giro[C]),this.disco[A].setMatrixAt(I,a),this.faixa[A].setMatrixAt(I,a),this.tambor[A].setMatrixAt(I,a);const F=Math.abs(B.omega)>34;this.borrado[A].setMatrixAt(I,F?a:this.zero),a.multiply(o),T&&M.forEach((G,K)=>this.chao.roda(K,f*4+C,a,G.x,ai,G.z,G.a)),f===0&&this.vultoRodas?.setMatrixAt(C,a),V[Lu].setMatrixAt(I,a),V[$o].setMatrixAt(I,a),V[Iu].setMatrixAt(I,F?this.zero:a),Zo.forEach((G,K)=>{const $=P?1:-1,at=this.pa.set($*G.xa,G.ya,L.z+G.za).applyMatrix4(m.matrixWorld),Mt=this.pb.set($*(Math.abs(L.x)-this.medidas[A].largura*On*.42),0,L.z+G.zb).applyMatrix4(m.matrixWorld);Mt.y=k+G.yb+Math.max(0,B.height)*.9;const X=Mt.sub(at),st=X.length();this.qb.setFromUnitVectors(Nu,X.multiplyScalar(1/st)),this.bracos.setMatrixAt((f*4+C)*Zo.length+K,a.compose(at,this.qb,this.tam.set(G.e,st,G.e*1.6)))});const tt=ve((B.brake.disc-520)/380);this.disco[A].setColorAt(I,this.cor.setRGB(tt*tt*2.8,tt**3*.75,tt**5*.08))}l.setFromQuaternion(m.quaternion,"YXZ"),c.setFromAxisAngle(Nu,l.y),a.compose(this.vet.set(m.position.x,.02,m.position.z),c,this.tam.set(2.3,1,5.5)),this.sombras.setMatrixAt(f,m.visible?a:this.zero),a.copy(m.matrixWorld).multiply(this.baseSombra),M.forEach((C,A)=>this.chao.corpo(A,f,T?a:this.zero,C.x,ai,C.z,C.a));const S=g.drivetrain.engine,b=g.brakeApplied>.05||g.throttleApplied<.05?Math.sin(n*38)>0?1.35:.12:S.mode===fr?1:.45;a.copy(m.matrixWorld).multiply(o.makeTranslation(0,.375,-2.205)),this.lanterna.setMatrixAt(f,a),this.lanterna.setColorAt(f,this.cor.setRGB(b,b*.006,b*.004))}),this.chao.enviar(),this.pilotos.atualizar(this.carros,e,n,s);for(const d of[...this.rodas.flat(),...this.borrado,...this.faixa,...this.disco,...this.tambor,this.bracos,this.sombras,this.lanterna])d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}qAux=new Oe;qt(t){return this.qAux.setFromEuler(t)}descartar(){for(const t of this.carros){this.scene.remove(t.raiz);for(const e of t.mats)e.dispose()}for(const t of[...this.rodas.flat(),...this.borrado,...this.faixa,...this.disco,...this.tambor,this.bracos,this.sombras,this.lanterna])this.scene.remove(t),t.dispose();this.chao.descartar(),this.pilotos.descartar()}}const Nu=new N(0,1,0),Zo=[{xa:.2,ya:.46,za:.2,yb:.13,zb:.02,e:.011},{xa:.2,ya:.47,za:-.24,yb:.13,zb:-.02,e:.011},{xa:.17,ya:.24,za:.22,yb:-.12,zb:.02,e:.012},{xa:.17,ya:.24,za:-.26,yb:-.12,zb:-.02,e:.012},{xa:.18,ya:.5,za:0,yb:-.1,zb:0,e:.01}];async function jy(r,t){const e=new Bd;let n=0;const i=async(d,f,p,v=r)=>{const m=await e.loadAsync(`./texturas/simulador/${d}.webp`);return m.colorSpace=f?ye:bn,p&&(m.wrapS=m.wrapT=ci),m.anisotropy=v,t(++n/7),m},[s,a,o,c,l,h,u]=await Promise.all([i("asfalto",!1,!0),i("concreto",!1,!0),i("grama",!0,!0),i("grama_normal",!1,!0,Math.min(4,r)),i("arvores",!0,!1,2),i("gente",!0,!1,1),i("boxes",!0,!1)]);return{asfalto:s,concreto:a,grama:o,gramaN:c,arvores:l,gente:h,boxes:u}}function Uu(r,t,e,n){return new Pe({side:Te,defines:r?{FOLHA:""}:{},uniforms:{...Ci(),uFolha:{value:r},uConc:{value:t.concreto},uRuido:{value:e},uBorracha:{value:n}},vertexShader:`attribute vec3 color; attribute vec2 metros; varying vec2 vUv, vM; varying vec3 vC; varying float vDist;
      void main() { vUv = uv; vM = metros; vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uFolha, uConc, uRuido; uniform float uBorracha; varying vec2 vUv, vM; varying vec3 vC; varying float vDist;
      ${Hs}
      void main() {
        vec3 c = texture2D(uConc, vM * 0.42).rgb;
        vec3 g = texture2D(uRuido, vM * vec2(0.021, 0.11)).rgb;
        float esc = texture2D(uRuido, vec2(vM.x * 0.31, vM.y * 0.018)).r; // escorridos
        vec3 conc = vec3(0.30, 0.295, 0.28) * (0.42 + 1.05 * c.b) * (0.72 + 0.5 * g.g);
        vec3 a = conc;
        #ifdef FOLHA
          vec3 f = texture2D(uFolha, vUv).rgb;
          float gasto = smoothstep(0.62, 0.72, 0.5 * g.r + 0.5 * c.b);
          a = mix(f * (0.70 + 0.55 * c.b), conc, gasto * 0.5);
        #endif
        a *= 1.0 - 0.34 * smoothstep(0.45, 0.75, esc) * smoothstep(0.1, 1.0, vM.y);
        // poeira e respingo no pé, riscos de pneu na altura da roda
        a = mix(a, vec3(0.10, 0.085, 0.065) * (0.6 + c.b), (1.0 - smoothstep(0.0, 0.42 + 0.3 * g.g, vM.y)) * 0.62);
        float risco = smoothstep(0.58, 0.74, texture2D(uRuido, vec2(vM.x * 0.013, vM.y * 1.9)).r) * smoothstep(0.15, 0.3, vM.y) * (1.0 - smoothstep(0.5, 0.75, vM.y));
        a = mix(a, vec3(0.018), risco * uBorracha);
        // relevo contra a luz de cima
        float rel = 1.0 + (c.g - 0.5) * 1.1 / (1.0 + vDist * 0.05);
        gl_FragColor = vec4(comNevoa(a * vC * rel, vDist), 1.0); ${Rn}
      }`})}const zr={uTempo:{value:0},uFoco:{value:new N}};function tS(r,t){zr.uTempo.value=r,zr.uFoco.value.copy(t)}function sf(r){const t=new Qa;return t.setAttribute("position",new qt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),t.setAttribute("uv",new qt([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=r,t}function rf(r,t,e){const n=new Vn,i=new N;for(let a=0;a<r.length;a+=t)n.expandByPoint(i.set(r[a],r[a+1],r[a+2]));const s=n.getBoundingSphere(new In);return s.radius+=e,s}let Fu=null;function eS(r,t,e){Fu??=new Pe({uniforms:{...Ci(),...zr,t:{value:e.gente}},vertexShader:`attribute vec4 pl, dd; uniform float uTempo; uniform vec3 uFoco; varying vec2 vUv; varying float vL, vDist;
      void main() {
        vec2 v = normalize(cameraPosition.xz - pl.xz + 1e-3);
        // a festa passa pela arquibancada junto com o carro
        float festa = dd.w + 1.1 * exp(-distance(uFoco.xz, pl.xz) * 0.020);
        float onda = sin(uTempo * (0.7 + 0.5 * fract(dd.y * 7.3)) + dd.y * 6.283);
        float pe = step(1.0 - festa * 0.95, onda * 0.5 + 0.5);
        float pulo = pe * abs(sin(uTempo * (4.6 + 1.6 * fract(dd.y * 3.1)) + dd.y * 40.0)) * 0.17;
        float gira = sin(uTempo * 1.3 + dd.y * 50.0) * 0.035;
        vec3 q = vec3(pl.x + v.y * position.x * 1.052 * dd.z, pl.y + position.y * 2.0 * dd.z + pulo, pl.z - v.x * position.x * 1.052 * dd.z);
        q.xz += vec2(v.y, -v.x) * position.y * gira;
        float col = mod(dd.x, 8.0), lin = floor(dd.x / 8.0) + pe * 2.0;
        vUv = vec2((col + 0.02 + uv.x * 0.96) / 8.0, 1.0 - (lin + 0.995 - uv.y * 0.99) / 4.0);
        vL = pl.w; vec4 mv = viewMatrix * vec4(q, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; varying float vL, vDist; ${Hs}
      void main() { vec4 c = texture2D(t, vUv); if (c.a < mix(0.45, 0.14, clamp(vDist / 130.0, 0.0, 1.0))) discard;
        vec3 k = mix(vec3(dot(c.rgb, vec3(0.3, 0.6, 0.1))), c.rgb, 0.72);
        gl_FragColor = vec4(comNevoa(k * vec3(1.0, 0.95, 0.86) * vL, vDist), 1.0); ${Rn} }`});const n=sf(r.length/4);n.setAttribute("pl",new tn(new Float32Array(r),4)),n.setAttribute("dd",new tn(new Float32Array(t),4)),n.boundingSphere=rf(r,4,3);const i=new se(n,Fu);return i.name="torcida",i}let Ou=null;function nS(r,t,e,n){Ou??=new Pe({side:Te,defines:n?{RICO:""}:{},uniforms:{...Ci(),...zr,t:{value:e.arvores},uCeu:{value:ur},uTorre:{value:Ss}},vertexShader:`attribute vec4 arv, arv2; uniform float uTempo; varying vec2 vUv, vUv2; varying float vL, vDist, vY, vMix, vTom;
      vec2 folha(float k, vec2 q) { return vec2((mod(k, 4.0) + 0.004 + q.x * 0.992) / 4.0, 1.0 - (floor(k / 4.0) + 0.998 - q.y * 0.994) / 2.0); }
      void main() {
        vec2 v = cameraPosition.xz - arv.xz; v /= max(length(v), 0.01);
        float an = mod((atan(v.x, v.y) + arv2.y) * 1.27324 * arv2.z, 8.0);
        float k = floor(an); vMix = smoothstep(0.35, 0.65, an - k);
        float moita = arv2.w;
        vec2 q = vec2(arv2.z > 0.0 ? uv.x : 1.0 - uv.x, mix(0.075 + uv.y * 0.925, 0.36 + uv.y * 0.64, moita));
        vUv = folha(k, q); vUv2 = folha(mod(k + 1.0, 8.0), q);
        float w = arv.w * 0.852;
        float bal = sin(uTempo * 0.9 + arv.x * 0.31) * 0.012 * position.y * position.y * arv.w;
        vec3 p = vec3(arv.x + v.y * (position.x * w + bal), arv.y + position.y * arv.w * mix(1.0, 0.64, moita), arv.z - v.x * (position.x * w + bal));
        vL = arv2.x; vY = mix(position.y, 0.5 + 0.5 * position.y, moita); vTom = fract(arv2.y * 3.7);
        vec4 mv = viewMatrix * vec4(p, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; uniform vec3 uCeu, uTorre; varying vec2 vUv, vUv2; varying float vL, vDist, vY, vMix, vTom; ${Hs}
      void main() {
        #ifdef RICO
          vec4 c = mix(texture2D(t, vUv), texture2D(t, vUv2), vMix);
        #else
          vec4 c = texture2D(t, vUv);
        #endif
        if (c.a < mix(0.45, 0.25, clamp(vDist / 200.0, 0.0, 1.0))) discard;
        vec3 cor = c.rgb * mix(vec3(0.88, 1.0, 0.86), vec3(1.14, 1.0, 0.80), vTom);
        // a luz chega de lado, da pista: o alto e a frente da copa acendem, o pé da mata fica no escuro
        vec3 luz = uCeu * 0.8 + uTorre * vL * (0.18 + 0.82 * smoothstep(0.05, 0.75, vY));
        gl_FragColor = vec4(comNevoa(cor * luz, vDist), 1.0); ${Rn} }`});const i=sf(r.length/4);i.setAttribute("arv",new tn(new Float32Array(r),4)),i.setAttribute("arv2",new tn(new Float32Array(t),4)),i.boundingSphere=rf(r,4,16);const s=new se(i,Ou);return s.name="mata",s}function iS(){const r=document.createElement("canvas");r.width=512,r.height=96;const t=r.getContext("2d");for(let n=0;n<6;n++)for(let i=0;i<8;i++)t.fillStyle=(i+n)%2?"#101114":"#eeece6",t.fillRect(i*16,n*16,16,16);t.fillStyle="#0a7a3c",t.fillRect(128,0,128,96),t.fillStyle="#f0c419",t.beginPath(),t.moveTo(192,10),t.lineTo(246,48),t.lineTo(192,86),t.lineTo(138,48),t.fill(),t.fillStyle="#1b3a8c",t.beginPath(),t.arc(192,48,20,0,7),t.fill();for(const[n,i,s]of[[256,"#c3161c","#f2efe8"],[384,"#1c4fa8","#f2efe8"]])t.fillStyle=i,t.fillRect(n,0,128,96),t.fillStyle=s,t.fillRect(n,32,128,32);const e=new xn(r);return e.colorSpace=ye,e}function sS(r){const t=new Qa,e=new ln(1,1,10,3);t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv),t.setAttribute("pl",new tn(new Float32Array(r),4)),t.instanceCount=r.length/4;const n=new se(t,new Pe({side:Te,uniforms:{...Ci(),...zr,t:{value:iS()}},vertexShader:`attribute vec4 pl; uniform float uTempo; varying vec2 vUv; varying float vL, vDist;
        void main() {
          float f = fract(pl.x * 0.137 + pl.z * 0.071), x = uv.x, fase = x * 7.5 - uTempo * (6.5 + f * 2.0) + f * 40.0;
          float amp = 0.20 * x;
          vec3 q = vec3(x * 2.1, 5.2 + (uv.y - 0.5) * 1.4 - x * x * 0.28 + 0.07 * x * sin(fase * 0.7), amp * sin(fase));
          float a = 0.9 + sin(uTempo * 0.4 + f * 9.0) * 0.25, c = cos(a), s = sin(a);
          vec3 w = vec3(pl.x + q.x * c - q.z * s, pl.y + q.y, pl.z + q.x * s + q.z * c);
          vL = pl.w * (0.72 + 0.42 * cos(fase) * x); vUv = vec2((floor(f * 97.0) - floor(floor(f * 97.0) / 4.0) * 4.0 + x) / 4.0, uv.y);
          vec4 mv = viewMatrix * vec4(w, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; varying float vL, vDist; ${Hs}
        void main() { gl_FragColor = vec4(comNevoa(texture2D(t, vUv).rgb * vL, vDist), 1.0); ${Rn} }`}));return n.frustumCulled=!1,n.name="bandeiras",n}const Xi=2,ya=26;class vs{p=[];uv=[];c=[];m=[];i=[];get n(){return this.p.length/3}v(t,e,n,i,s,a,o=a,c=a,l=0,h=0){return this.p.push(t,e,n),this.uv.push(i,s),this.c.push(a,o,c),this.m.push(l,h),this.n-1}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}geo(){const t=new xe;return t.setAttribute("position",new qt(this.p,3)),t.setAttribute("uv",new qt(this.uv,2)),t.setAttribute("color",new qt(this.c,3)),t.setAttribute("metros",new qt(this.m,2)),t.setIndex(this.i),t.computeBoundingSphere(),t}}class rS{constructor(t,e,n,i,s){this.scene=t,this.pista=e,this.aniso=n,this.rico=i,this.mat=s,this.luz=new IM(e),this.chao(),this.muros(),this.torres(),this.ceu=this.fazerCeu(),this.construcoes(),this.portico(),this.placasFreio(),this.mata()}luz;tempo={value:0};ceu;luzesLargada;corLuz=new Dt;luzEm(t,e,n,i,s=1){const a=this.luz.em(t,e,n,i)*Ma*s;return[ur.r+Ss.r*a,ur.g+Ss.g*a,ur.b+Ss.b*a]}longe(t,e){const n=this.pista.projetar(-t,e,-1),i=n.i,s=-t-this.pista.px[i],a=e-this.pista.pz[i];return Math.max(Math.abs(n.lat),Math.hypot(s,a)-1.5)}chao(){const{pista:t,scene:e}=this,{meia:n,zebra:i,muro:s}=t.d,a=n+i,o=[-s-.4,-14.5,-a-.01,-a,-n,-4.6,-2.2,0,2.2,4.6,n,a,a+.01,14.5,s+.4],c=t.n,l=Math.floor(c/Xi),h=new Float32Array(c);for(let m=0;m<c;m++){let g=0;for(let _=-14;_<=14;_+=2)g=Math.max(g,Math.abs(t.kIdeal[t.idx(m+_)]));h[m]=g>1/260?1:0}const u=VM(t,this.mat,ur,Ss,Ma,this.aniso,this.rico),d=HM(t),f=o.length,p=Math.ceil(l/ya);for(let m=0;m<ya;m++){const g=m*p,_=Math.min(l,g+p);if(g>=_)break;const y=[],M=[],T=[],S=[],x=[];for(let A=g;A<=_;A++){const P=A===l,I=P?0:A*Xi,B=P?t.length:t.s[I],[L,k]=t.direita(I);for(let V=0;V<f;V++){const F=o[V],tt=-(t.px[I]+L*F),G=t.pz[I]+k*F,K=Math.abs(F),$=K>a?-.03:K>n&&K<a?.012:0;y.push(tt,$,G),M.push(B,F,t.ideal[I],h[I]),T.push(this.luz.em(tt,G,B),d[I]),S.push(k,L)}if(A<_)for(let V=0;V<f-1;V++){const F=(A-g)*f+V;x.push(F,F+1,F+f,F+1,F+f+1,F+f)}}const b=new xe;b.setAttribute("position",new qt(y,3)),b.setAttribute("dado",new qt(M,4)),b.setAttribute("luz",new qt(T,2)),b.setAttribute("tang",new qt(S,2)),b.setIndex(x),b.computeBoundingSphere();const C=new se(b,u);C.name=`pista_${m}`,C.renderOrder=1,e.add(C)}const v=new se(new ln(6e3,6e3),new Ae({color:new Dt(.0035,.0055,.0035)}));v.rotation.x=-Math.PI/2,v.position.y=-.22,v.renderOrder=2,e.add(v)}muros(){const{pista:t,scene:e}=this,n=t.d.muro,i=t.n,s=Math.floor(i/Xi),a=Math.ceil(s/ya),o=Uu(UM(this.aniso),this.mat,Jc(this.aniso),.7),c=new Ae({map:FM(this.aniso),vertexColors:!0,transparent:!0,depthWrite:!1,side:Te,opacity:.8}),l=new Uint8Array(s*2);for(let h=0;h<s;h++)for(const u of[0,1]){const d=(u?1:-1)*n,[f,p]=t.direita(h*Xi);l[h*2+u]=this.longe(-(t.px[h*Xi]+f*d),t.pz[h*Xi]+p*d)>n-.6?1:0}for(let h=0;h<ya;h++){const u=h*a,d=Math.min(s,u+a);if(u>=d)break;const f=new vs,p=new vs;for(const v of[0,1]){const m=v?1:-1;let g=-1,_=-1;for(let y=u;y<=d;y++){const M=y%s,T=M*Xi,S=y===s?t.length:t.s[T];if(!l[M*2+v]){g=_=-1;continue}const[x,b]=t.direita(T),C=X=>[-(t.px[T]+x*X*m),t.pz[T]+b*X*m],[A,P]=C(n),[I,B]=C(n+.45),[L,k,V]=this.luzEm(A,P,S,.3,.52),[F,tt,G]=this.luzEm(A,P,S,1,.62),K=S/48*m*-1,$=f.v(A,-.05,P,K,0,L*.7,k*.7,V*.7,S,0);f.v(A,1.12,P,K,1,F,tt,G,S,1.15),f.v(I,1.12,B,K,.98,F*1.25,tt*1.25,G*1.25,S,1.6),g>=0&&(v?(f.quad(g,$,$+1,g+1),f.quad(g+1,$+1,$+2,g+2)):(f.quad($,g,g+1,$+1),f.quad($+1,g+1,g+2,$+2))),g=$;const at=.55,Mt=p.v(I,1.1,B,S/4,0,F*at,tt*at,G*at);p.v(I,4.1,B,S/4,1,F*at,tt*at,G*at),_>=0&&p.quad(_,Mt,Mt+1,_+1),_=Mt}}if(f.n){const v=new se(f.geo(),o);v.name=`muro_${h}`,e.add(v);const m=new se(p.geo(),c);m.name=`tela_${h}`,m.renderOrder=6,e.add(m)}}}torres(){const t=this.luz.torres,e=t.length,n=ai,i=[],s=new Ai(.16,.34,n,7,1,!0);s.translate(0,n/2,0),i.push(s);const a=new li(4.6,2.3,.22);a.rotateX(.62),a.translate(0,n,.25),i.push(a);const o=Jo(i),c=new ri(o,new Ae({color:new Dt(.05,.055,.066)}),e),l=[];for(let T=0;T<4;T++)for(let S=0;S<2;S++){const x=new Ds(.43,10);x.translate((T-1.5)*1.1,(S-.5)*1.08,.13),l.push(x)}const h=Jo(l);h.rotateX(.62),h.translate(0,n,.25);const u=new ri(h,new Ae({color:new Dt(9,8.4,7.2),fog:!1}),e),d=new kt,f=new Float32Array(e*3);t.forEach((T,S)=>{d.makeRotationY(Math.atan2(T.dx,T.dz)).setPosition(T.x,0,T.z),c.setMatrixAt(S,d),u.setMatrixAt(S,d),f.set([T.x+T.dx*.6,n-.1,T.z+T.dz*.6],S*3)});for(const T of[c,u])T.frustumCulled=!1,this.scene.add(T);const p=new Qa,v=new ln(1,1);p.index=v.index,p.setAttribute("position",v.attributes.position),p.setAttribute("uv",v.attributes.uv);const m=new tn(f,3);p.setAttribute("torre",m),p.instanceCount=e;const g=new se(p,new Pe({uniforms:{...Ci(),t:{value:jd(2.6)}},vertexShader:`attribute vec3 torre; varying vec2 vUv; varying float vF;
          void main() { vUv = uv; vec4 mv = viewMatrix * vec4(torre, 1.0); float d = length(mv.xyz);
            mv.xy += position.xy * (3.6 + d * 0.055); vF = exp(-d * 0.0022) * smoothstep(4.0, 26.0, d); mv.z += 1.0; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; varying float vF;
          void main() { gl_FragColor = vec4(vec3(1.0, 0.92, 0.78) * texture2D(t, vUv).a * vF * 0.55, 1.0); ${Rn} }`,blending:ws,depthWrite:!1,transparent:!0}));if(g.frustumCulled=!1,g.renderOrder=8,this.scene.add(g),!this.rico)return;const _=p.clone();_.instanceCount=e;const y=new Float32Array(e*2);t.forEach((T,S)=>y.set([T.fx,T.fz],S*2)),_.setAttribute("foco",new tn(y,2));const M=new se(_,new Pe({uniforms:{},vertexShader:`attribute vec3 torre; attribute vec2 foco; varying vec2 vQ; varying float vF;
          void main() { vec3 a = torre, b = vec3(foco.x, 0.0, foco.y); vec3 e = b - a, v = cameraPosition - (a + b) * 0.5; float d = length(v);
            vec3 lado = normalize(cross(e, v)); float t = 1.0 - uv.y;
            vF = smoothstep(16.0, 50.0, d) * (1.0 - smoothstep(170.0, 300.0, d));
            vec3 p = a + e * t + lado * position.x * 2.0 * mix(2.4, 15.0, t) * step(0.001, vF);
            vQ = vec2(position.x * 2.0, t); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`varying vec2 vQ; varying float vF;
          void main() { float x = 1.0 - vQ.x * vQ.x; float f = x * x * (1.0 - vQ.y) * (1.0 - vQ.y) * smoothstep(0.0, 0.04, vQ.y);
            gl_FragColor = vec4(vec3(1.0, 0.93, 0.80) * f * vF * 0.055, 1.0); ${Rn} }`,blending:ws,depthWrite:!1,transparent:!0,side:Te}));M.frustumCulled=!1,M.renderOrder=7,M.name="fachos",this.scene.add(M)}fazerCeu(){const t=new se(new Pi(1e3,32,20),new Pe({side:Ze,depthWrite:!1,uniforms:{...Ci(),h:{value:OM()}},vertexShader:"varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w * 0.999999; }",fragmentShader:`uniform sampler2D h; uniform vec3 uNeblina; varying vec3 vD;
          float hs(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
          void main() {
            vec3 d = normalize(vD);
            float el = d.y, az = atan(d.x, d.z) / 6.28318;
            vec3 c = mix(uNeblina * 1.2, vec3(0.0012, 0.0018, 0.0045), smoothstep(0.0, 0.45, el));
            // clarão da cidade
            float cid = 0.35 + 0.65 * max(0.0, sin(az * 12.566 + 0.6));
            c += vec3(0.075, 0.040, 0.018) * cid * exp(-max(el, 0.0) * 13.0);
            // estrelas
            vec3 g = d * 190.0, id = floor(g); float e = hs(id);
            float r = length(fract(g) - 0.5);
            c += vec3(0.8, 0.88, 1.0) * step(0.9965, e) * smoothstep(0.28, 0.0, r) * smoothstep(0.12, 0.5, el) * (0.05 + 0.45 * fract(e * 971.0));
            // lua
            float lua = dot(d, normalize(vec3(-0.45, 0.42, 0.79)));
            c += vec3(0.95, 0.96, 0.9) * smoothstep(0.999955, 0.999972, lua) * 0.8;
            // serra e prédios
            vec2 uv = vec2(az * 2.0, clamp(el / 0.105, 0.0, 1.0));
            vec2 dx = dFdx(d.xz) , dy = dFdy(d.xz); float q = max(length(dx), length(dy));
            vec4 s = textureGrad(h, uv, vec2(q * 0.32, 0.0), vec2(0.0, q * 9.5));
            float cobre = el < 0.105 ? s.g : 0.0;
            vec3 pred = mix(vec3(0.010, 0.013, 0.024), uNeblina, 0.45) + vec3(1.0, 0.74, 0.42) * s.r * 0.85;
            c = mix(c, pred, smoothstep(0.35, 0.65, cobre));
            c = mix(uNeblina, c, smoothstep(-0.004, 0.022, el));
            gl_FragColor = vec4(c, 1.0);
            ${Rn}
          }`}));return t.frustumCulled=!1,t.renderOrder=5,this.scene.add(t),t}ocupado=[];mata(){const{pista:t,rico:e}=this,n=Yi(91),i=14,s=Array.from({length:i},()=>[]),a=Array.from({length:i},()=>[]),o=[{d0:22.6,d1:24.4,passo:2.7,h0:3.6,h1:5.6,moita:1,chance:.95},{d0:25,d1:28,passo:5.4,h0:8.5,h1:12.5,moita:0,chance:.92},{d0:30,d1:36,passo:5.4,h0:11,h1:16,moita:0,chance:.9},{d0:38,d1:50,passo:7,h0:14,h1:20,moita:0,chance:.85}];for(const c of o)for(const l of[-1,1])for(let h=0;h<t.length;h+=c.passo*(e?1:1.5)){const u=n()*c.passo,d=c.d0+n()*(c.d1-c.d0),f=c.h0+n()*(c.h1-c.h0),p=n()*6.283,v=n()<.5?-1:1;if(n()>c.chance)continue;const m=t.pose(h+u,l*d),g=-m.x;if(this.longe(g,m.z)<c.d0-.6||this.ocupado.some(M=>(M.x-g)**2+(M.z-m.z)**2<M.r*M.r))continue;const _=Math.min(i-1,Math.floor(h/t.length*i)),y=this.luz.em(g,m.z,h,3)*Ma*(c.moita?.42:.5);s[_].push(g,-.25,m.z,f),a[_].push(y,p,v,c.moita)}for(let c=0;c<i;c++)s[c].length&&this.scene.add(nS(s[c],a[c],this.mat,e))}lance(t,e,n,i,s,a,o=0){const{pista:c}=this,l=Math.max(2,Math.ceil((n-e)/8)),h=t.n,u=s.length;for(let d=0;d<=l;d++){const f=e+(n-e)*d/l;let p=0;for(let v=0;v<u;v++){const m=s[v];v&&(p+=Math.hypot(m.d-s[v-1].d,m.y-s[v-1].y));const g=c.pose(f,i*m.d),[_,y,M]=this.luzEm(-g.x,g.z,c.volta(f),Math.min(m.y,6),a);t.v(-g.x,m.y,g.z,0,0,_+o,y+o*.93,M+o*.8,f,.8+p)}}for(let d=0;d<l;d++)for(let f=0;f<u-1;f++){const p=h+d*u+f;t.quad(p,p+u,p+u+1,p+1)}}viga(t,e,n,i,s,a,o){const c=(p,v,m)=>{const g=this.pista.pose(e+m,n*p);return new N(-g.x,v,g.z)},l=Math.abs(s.y-i.y)>Math.abs(s.d-i.d),[h,u]=l?[a,0]:[0,a],d=[[-h,-u,-a],[h,u,-a],[h,u,a],[-h,-u,a]],f=t.n;for(const p of[i,s])for(const[v,m,g]of d){const _=c(p.d+v,p.y+m,g);t.v(_.x,_.y,_.z,0,0,o*(g<0?1:.55),o*.95*(g<0?1:.55),o*.88*(g<0?1:.55),p.d,p.y)}for(let p=0;p<4;p++)t.quad(f+p,f+(p+1)%4,f+4+(p+1)%4,f+4+p)}construcoes(){const{pista:t}=this,e=t.length,n=new vs,i=new vs,s=Yi(17),a=[],o=(S,x,b,C)=>{for(let A=S;A<=x;A+=10){const P=t.pose(A,b*C);if(this.longe(-P.x,P.z)<21.5)return!1;const I=t.pose(A,b*25);if(this.longe(-I.x,I.z)<21.5)return!1}return!0},c=(S,x,b)=>{if(!o(S,S+x,b,44))return;const C=S+x;this.lance(n,S,C,b,[{d:24.2,y:0},{d:24.2,y:2.9},{d:24.35,y:2.9},{d:24.35,y:1.9}],.34);const A=[],P=[];for(let I=0;I<3;I++){const B=24.4+I*5.6,L=1.9+I*3.3,k=6,V=[{d:B,y:L}];for(let $=0;$<k;$++)V.push({d:B+($+1)*.85,y:L+$*.48},{d:B+($+1)*.85,y:L+($+1)*.48});V.push({d:B+5.55,y:L+k*.48}),I<2&&V.push({d:B+5.55,y:L+3.3+.95},{d:B+5.6,y:L+3.3+.95},{d:B+5.6,y:L+3.3}),this.lance(n,S,C,b,V,.3-I*.04);const F=this.rico?.6:1.1,[tt,G]=[t.pose((S+C)/2-5,b*(B+2)),t.pose((S+C)/2+5,b*(B+2))],K=Math.max(.8,Math.hypot(tt.x-G.x,tt.z-G.z)/10);for(let $=0;$<k;$++)for(let at=S+.6;at<C-.4;at+=F/K){if((at-S)%16.2>14.9||s()<.1)continue;const X=t.pose(at+(s()-.5)*.22,b*(B+$*.85+.5)),st=this.luz.em(-X.x,X.z,t.volta(at),4)*Ma*(.4-I*.05)*(.8+.4*s())+.1;A.push(-X.x,L+$*.48,X.z,st),P.push(Math.floor(s()*16),s(),.94+s()*.12,s()<.2?.45:.06)}}this.scene.add(eS(A,P,this.mat)),this.lance(n,S,C,b,[{d:41.2,y:11},{d:41.4,y:16.4}],.22),this.lance(n,S,C,b,[{d:41.4,y:16.4},{d:27.2,y:17.7}],.1,.03),this.lance(n,S,C,b,[{d:27.2,y:17.6},{d:27.1,y:18.5},{d:41.6,y:17.2},{d:41.6,y:0}],.12),this.lance(i,S,C,b,[{d:33,y:17},{d:32.7,y:17.03}],0,5.5),this.lance(i,S,C,b,[{d:27.08,y:17.95},{d:27.08,y:18.1}],0,2.6);for(let I=S+1;I<=C-.5;I+=8.05){this.viga(n,I,b,{d:41.1,y:16},{d:27.4,y:17.35},.16,.22),this.viga(n,I,b,{d:41,y:11},{d:41,y:16.2},.16,.26),this.viga(n,I,b,{d:41,y:12.6},{d:35.6,y:16.5},.09,.22);const B=t.pose(I,b*27.6);a.push(-B.x,13.6,B.z,1.1)}for(let I=S+3;I<C;I+=6)for(const B of[27,36]){const L=t.pose(I,b*B);this.ocupado.push({x:-L.x,z:L.z,r:9.5})}},l=o(e-190,e+90,1,40)?1:-1;c(e-200,130,-l),c(e-60,130,-l),o(e-170,e+70,l,38)&&this.boxes(n,i,e-170,e+70,l,a);for(const S of this.freadas()){const x=-S.lado;for(const b of[S.s-70,S.s-10,S.s+40]){const C=n.n;if(c(b,104,x),n.n>C)break}}const h=new se(n.geo(),Uu(null,this.mat,Jc(this.aniso),0));h.name="construcoes";const u={value:720},d=new Ae({vertexColors:!0,side:Te});d.onBeforeCompile=S=>{S.uniforms.uAlt=u,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
uniform float uAlt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { float reta = step(17.5, position.y), meio = mix(17.015, 18.025, reta), meia = mix(0.015, 0.075, reta);
          float ponto = distance(position, cameraPosition) * 2.0 / (projectionMatrix[1][1] * uAlt);
          float nova = max(meia, ponto * 0.75);
          transformed.y = meio + sign(position.y - meio) * nova;
          vColor.rgb *= max(meia, mix(0.15, 0.075, reta)) / max(nova, mix(0.15, 0.075, reta)); }`)};const f=new se(i.geo(),d),p=new ge;f.onBeforeRender=S=>void(u.value=S.getCurrentViewport(p).w),f.name="fitas",this.scene.add(h,f,sS(a));const v=240,m=new Float32Array(v*3),g=new Float32Array(v),_=Yi(8),y=this.ocupado.filter((S,x)=>x%1===0);for(let S=0;S<v&&y.length;S++){const x=y[Math.floor(_()*y.length)],b=_()*6.28;m.set([x.x+Math.cos(b)*_()*7,4+_()*7,x.z+Math.sin(b)*_()*9],S*3),g[S]=_()*60}const M=new xe;M.setAttribute("position",new ze(m,3)),M.setAttribute("fase",new ze(g,1));const T=new bd(M,new Pe({uniforms:{uT:this.tempo},vertexShader:`attribute float fase; uniform float uT; varying float vA;
          void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); float f = fract((uT + fase) / 11.0) * 11.0; vA = step(f, 0.09); gl_PointSize = vA * clamp(420.0 / -mv.z, 2.0, 16.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; void main() { float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(5.0, 5.4, 6.0) * smoothstep(0.5, 0.0, r) * vA, 1.0); ${Rn} }`,blending:ws,transparent:!0,depthWrite:!1}));T.frustumCulled=!1,T.renderOrder=9,this.scene.add(T)}boxes(t,e,n,i,s,a){const{pista:o}=this,c=Math.round((i-n)/8),l=new vs,h=(d,f,p,v,m,g,_,y)=>{const M=n+d*8,T=o.pose(M,s*f),S=o.pose(M+8,s*f),[x,b]=s>0?[m,m+.5]:[m+.5,m],C=l.v(-T.x,p,T.z,x,1-(g+_),y,y*.97,y*.92);l.v(-S.x,p,S.z,b,1-(g+_),y,y*.97,y*.92),l.v(-S.x,v,S.z,b,1-g,y,y*.97,y*.92),l.v(-T.x,v,T.z,x,1-g,y,y*.97,y*.92),l.quad(C,C+1,C+2,C+3)};for(let d=0;d<c;d++){const f=Math.floor(d/2)%4;h(d,24.6,0,4.3,f%2*.5,(f>>1)*(344/1024),343/1024,1.25),h(d,25.6,5.35,8.95,d*7%2*.5,688/1024,335/1024,1.9)}const u=new se(l.geo(),new Ae({map:this.mat.boxes,vertexColors:!0,side:Te}));u.name="boxes",this.scene.add(u),this.lance(t,n,i,s,[{d:24.6,y:4.3},{d:22.8,y:4.42},{d:22.8,y:5.25},{d:25.6,y:5.35}],.5),this.lance(t,n,i,s,[{d:25.6,y:8.95},{d:22.4,y:9.55},{d:22.4,y:10.1},{d:38,y:10.5},{d:38,y:0}],.4),this.lance(e,n,i,s,[{d:22.78,y:4.62},{d:22.78,y:4.74}],0,3.2),this.lance(e,n,i,s,[{d:22.38,y:9.75},{d:22.38,y:9.87}],0,3.2);for(let d=n;d<=i+.1;d+=8){this.viga(t,d,s,{d:24.4,y:0},{d:24.4,y:4.4},.16,.5);const f=o.pose(d,s*23.4);Math.round((d-n)/8)%2===0&&a.push(-f.x,6.4,f.z,1.2)}for(let d=n;d<i+6;d+=13)for(const f of[27,35]){const p=o.pose(d,s*f);this.ocupado.push({x:-p.x,z:p.z,r:9.5})}}freadas(){const{pista:t}=this,e=[];let n=400;for(let i=0;i<t.n;i++){const s=t.kIdeal[i];Math.abs(s)<1/160?n+=t.passo:Math.abs(s)>1/75&&(n>170&&e.push({s:t.s[i],lado:Math.sign(s)}),n=0)}return e}portico(){const{pista:t}=this,e=t.pose(9,0),n=new gn;n.position.set(-e.x,0,e.z),n.rotation.y=-e.yaw;const i=new Ae({color:new Dt(.1,.11,.13)}),s=t.d.meia+t.d.zebra+1.4,a=[],o=(p,v,m,g,_,y)=>{const M=new li(p,v,m);M.translate(g,_,y),a.push(M)};o(.5,8,.5,-s,4,0),o(.5,8,.5,s,4,0),o(s*2+.5,.18,.18,0,8.6,.5),o(s*2+.5,.18,.18,0,8.6,-.5),o(s*2+.5,.22,1.2,0,7.6,0);for(let p=-s;p<s;p+=1.6)o(.1,1.1,.1,p,8.1,-.5);o(5.6,1.5,.35,0,6.9,-.35),n.add(new se(Jo(a),i));const c=document.createElement("canvas");c.width=1024,c.height=80;const l=c.getContext("2d");l.fillStyle="#0b1220",l.fillRect(0,0,1024,80),l.fillStyle="#ffd9a0",l.font='italic 800 58px "Barlow Condensed", "Arial Narrow", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("GRANDE PRÊMIO DE INTERLAGOS",512,43);const h=new xn(c);h.colorSpace=ye,h.anisotropy=this.aniso;const u=new se(new ln(s*2,1.35),new Ae({map:h,color:new Dt(1.7,1.7,1.7)}));u.position.set(0,8.25,-.66),u.rotation.y=Math.PI,n.add(u);const d=new Ds(.33,20);d.rotateY(Math.PI),this.luzesLargada=new ri(d,new Ae({color:16777215}),10);const f=new kt;for(let p=0;p<10;p++)this.luzesLargada.setMatrixAt(p,f.makeTranslation(-(p%5-2)*1.02,p<5?7.22:6.52,-.55)),this.luzesLargada.setColorAt(p,this.corLuz.setRGB(.05,.01,.01));n.add(this.luzesLargada),this.scene.add(n)}luzes(t){for(let e=0;e<10;e++)this.luzesLargada.setColorAt(e,e%5<t?this.corLuz.setRGB(9,.35,.2):this.corLuz.setRGB(.05,.01,.01));this.luzesLargada.instanceColor.needsUpdate=!0}placasFreio(){const{pista:t}=this,e=new vs;for(const n of this.freadas())[150,100,50].forEach((i,s)=>{for(const a of[-1,1]){const o=n.s-i,c=t.d.meia+t.d.zebra+2.6,l=t.pose(o,a*c),[h,u]=[Math.cos(l.yaw),Math.sin(l.yaw)],[d,f,p]=this.luzEm(-l.x,l.z,t.volta(o),1,.6),v=(g,_,y,M)=>e.v(-(l.x+h*g),_,l.z-u*g,(s+y)/3,M,d+.35,f+.35,p+.35),m=v(-.75,.7,.02,0);v(.75,.7,.98,0),v(.75,2.2,.98,1),v(-.75,2.2,.02,1),e.quad(m,m+1,m+2,m+3)}});this.scene.add(new se(e.geo(),new Ae({map:kM(),vertexColors:!0})))}atualizar(t,e,n,i){this.ceu.position.copy(t.position),this.tempo.value=e,GM(this.luz,n,i),tS(e,t.position)}}function Jo(r){const t=[],e=[],n=[];for(const s of r){const a=t.length/3,o=s.attributes.position,c=s.attributes.normal;for(let h=0;h<o.count;h++)t.push(o.getX(h),o.getY(h),o.getZ(h)),e.push(c.getX(h),c.getY(h),c.getZ(h));const l=s.index;if(l)for(let h=0;h<l.count;h++)n.push(l.getX(h)+a);else for(let h=0;h<o.count;h++)n.push(h+a)}const i=new xe;return i.setAttribute("position",new qt(t,3)),i.setAttribute("normal",new qt(e,3)),i.setIndex(n),i}class aS{constructor(t,e){this.n=e,this.pos=new Float32Array(e*4),this.cor=new Float32Array(e*4),this.vel=new Float32Array(e*3),this.dado=new Float32Array(e*4),this.base=new Float32Array(e*5);const n=new ln(1,1);this.geo.index=n.index,this.geo.setAttribute("position",n.attributes.position),this.geo.setAttribute("uv",n.attributes.uv),this.geo.setAttribute("p",new tn(this.pos,4).setUsage(gr)),this.geo.setAttribute("c",new tn(this.cor,4).setUsage(gr)),this.geo.setAttribute("v",new tn(this.vel,3).setUsage(gr)),this.geo.instanceCount=e;const i=new se(this.geo,new Pe({uniforms:{t:{value:jd(1.2)},uCam:this.camera},vertexShader:`attribute vec4 p, c; attribute vec3 v; uniform vec3 uCam; varying vec4 vC; varying vec2 vUv;
          void main() { vUv = uv; vC = c; vec4 mv = viewMatrix * vec4(p.xyz, 1.0);
            if (c.a == 0.0 && c.r > 0.0) { // faísca: risco na direção do movimento
              vec3 r = (viewMatrix * vec4(v - uCam, 0.0)).xyz * 0.017; float k = length(r);
              vec3 d = k > 0.001 ? r / k : vec3(1.0, 0.0, 0.0); vec3 l = normalize(cross(d, mv.xyz));
              mv.xyz += d * position.x * (p.w + k) + l * position.y * p.w * 0.42;
            } else mv.xy += position.xy * p.w;
            gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; varying vec4 vC; varying vec2 vUv;
          void main() { gl_FragColor = vC * texture2D(t, vUv).a; ${Rn} }`,blending:ol,blendSrc:cl,blendDst:ll,depthWrite:!1,transparent:!0}));i.frustumCulled=!1,i.renderOrder=7,i.name="particulas",t.add(i)}pos;cor;vel;dado;base;geo=new Qa;prox=0;camera={value:new N};emitir(t,e,n,i,s,a,o,c,l,h,u,d,f,p,v=0){const m=this.prox;this.prox=(m+1)%this.n,this.pos.set([t,e,n,o],m*4),this.vel.set([i,s,a],m*3),this.dado.set([l,l,c,h],m*4),this.base.set([u,d,f,p,v],m*5)}atualizar(t){const{pos:e,cor:n,vel:i,dado:s,base:a}=this,o=Math.exp(-1.7*t);for(let c=0;c<this.n;c++){const l=s[c*4];if(l<=0)continue;const h=l-t;if(s[c*4]=h,h<=0){e[c*4+3]=0,n[c*4+3]=n[c*4]=n[c*4+1]=n[c*4+2]=0;continue}i[c*3+1]-=s[c*4+3]*t;for(let f=0;f<3;f++)e[c*4+f]+=i[c*3+f]*t,i[c*3+f]*=o;e[c*4+1]<.03&&(e[c*4+1]=.03,i[c*3+1]=Math.abs(i[c*3+1])*.4),e[c*4+3]+=s[c*4+2]*t;const u=h/s[c*4+1],d=a[c*5+3]*u*Math.min(1,(1-u)*8+.25);for(let f=0;f<3;f++)n[c*4+f]=a[c*5+f]*d;n[c*4+3]=a[c*5+4]?0:d}this.geo.attributes.p.needsUpdate=this.geo.attributes.v.needsUpdate=!0,this.geo.attributes.c.needsUpdate=!0}}class oS{constructor(t,e){this.n=e,this.pos=new Float32Array(e*12),this.alfa=new Float32Array(e*4);const n=new Uint32Array(e*6);for(let a=0;a<e;a++)n.set([a*4,a*4+1,a*4+2,a*4+2,a*4+1,a*4+3],a*6);this.geo.setAttribute("position",new ze(this.pos,3).setUsage(gr)),this.geo.setAttribute("alfa",new ze(this.alfa,1).setUsage(gr));const i=new Float32Array(e*4);for(let a=0;a<e*4;a++)i[a]=a%2?1:-1;this.geo.setAttribute("lado",new ze(i,1)),this.geo.setIndex(new ze(n,1));const s=new se(this.geo,new Pe({vertexShader:"attribute float alfa, lado; varying float a, u; varying vec2 p; void main() { a = alfa; u = lado; p = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying float a, u; varying vec2 p;
          float h(vec2 q) { return fract(sin(dot(floor(q), vec2(12.99, 78.23))) * 43758.55); }
          void main() { float r = 0.55 + 0.45 * h(vec2(u * 7.0, dot(p, vec2(0.31, 0.27)))); gl_FragColor = vec4(0.006, 0.006, 0.007, a * r * (1.0 - smoothstep(0.55, 1.0, abs(u)))); }`,transparent:!0,depthWrite:!1,side:Te,polygonOffset:!0,polygonOffsetFactor:-1}));s.frustumCulled=!1,s.renderOrder=2,s.name="marcas",t.add(s)}pos;alfa;geo=new xe;prox=0;ult=new Map;riscar(t,e,n,i,s){if(s<=.02){this.ult.delete(t);return}const a=this.ult.get(t);if(!a){this.ult.set(t,[e,n,0,0,0]);return}const o=e-a[0],c=n-a[1],l=Math.hypot(o,c);if(l<.5)return;if(l>8){this.ult.set(t,[e,n,0,0,0]);return}const h=-c/l*i,u=o/l*i,d=this.prox;this.prox=(d+1)%this.n;const[f,p]=a[2]||a[3]?[a[2],a[3]]:[h,u];this.pos.set([a[0]-f,.016,a[1]-p,a[0]+f,.016,a[1]+p,e-h,.016,n-u,e+h,.016,n+u],d*12);const v=a[4]+(Math.min(.6,s)-a[4])*.35;this.alfa.set([a[4],a[4],v,v],d*4),this.ult.set(t,[e,n,h,u,v]);const m=this.geo.attributes.position,g=this.geo.attributes.alfa;m.addUpdateRange(d*12,12),g.addUpdateRange(d*4,4),m.needsUpdate=g.needsUpdate=!0}}class cS{malha;N=46;m=new kt;q=new Oe;c=new Dt;v=new N;e=new N(1,1,1);constructor(t){const e=new Ja;e.moveTo(-.62,-.95),e.lineTo(0,.05),e.lineTo(.62,-.95),e.lineTo(.62,-.1),e.lineTo(0,.95),e.lineTo(-.62,-.1);const n=new Fl(e);n.rotateX(Math.PI/2),this.malha=new ri(n,new Pe({uniforms:Ci(),vertexShader:"varying vec3 vC; varying float vD; void main() { vC = instanceColor; vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vC; varying float vD; ${Hs} void main() { float a = smoothstep(4.0, 11.0, vD) * (1.0 - smoothstep(110.0, 190.0, vD)) * 0.62; gl_FragColor = vec4(comNevoa(vC, vD * 0.5), a); ${Rn} }`,transparent:!0,depthWrite:!1,side:Te,polygonOffset:!0,polygonOffsetFactor:-2}),this.N),this.malha.frustumCulled=!1,this.malha.renderOrder=3,this.malha.name="linha_freio";for(let i=0;i<this.N;i++)this.malha.setColorAt(i,this.c);t.add(this.malha)}atualizar(t,e,n){if(this.malha.visible=n!==null,!n)return;const i=Math.max(0,e.v.forwardSpeed),s=3,a=Math.ceil(e.dica/s)*s;for(let o=0;o<this.N;o++){const c=t.idx(a+(o+1)*s),l=t.ideal[c],[h,u]=t.direita(c);this.q.setFromAxisAngle(lS,Math.atan2(-t.tx[c],t.tz[c])),this.m.compose(this.v.set(-(t.px[c]+h*l),.03,t.pz[c]+u*l),this.q,this.e),this.malha.setMatrixAt(o,this.m);const d=n.limiteEm(c)-i,f=Math.min(1,Math.max(0,(5.5-d)/5)),p=Math.min(1,Math.max(0,(d+1.5)/4));this.malha.setColorAt(o,this.c.setRGB(.1+1.5*f,.05+.85*p,.05))}this.malha.instanceMatrix.needsUpdate=!0,this.malha.instanceColor.needsUpdate=!0}}const lS=new N(0,1,0);class hS{part;marcas;linha;n=0;raspa=new Float32Array(16);camAntes=new ht(NaN,0);constructor(t,e){this.part=new aS(t,e?560:220),this.marcas=new oS(t,e?1800:900),this.linha=new cS(t)}atualizar(t,e,n,i,s){const{part:a,camAntes:o}=this,[c,l]=[(e-o.x)/i,(n-o.y)/i];Math.hypot(c,l)<130&&a.camera.value.set(c,0,l),o.set(e,n);for(const h of t){const u=h.v;if((-u.x-e)**2+(u.z-n)**2>28900)continue;const d=u.speed,f=.12+.55*s(h),p=()=>kn(this.n++%9973,h.indice,3);for(let m=0;m<4;m++){const g=u.corners[m],_=-g.cpx,y=g.cpz,T=g.tire.slideSpeed,S=g.kind===Ka&&g.fz>400?Math.min(1,Math.max(0,(T-2.2)/9)):0;this.marcas.riscar(h.indice*4+m,_,y,m<2?.15:.19,S*.8),S>.28&&p()<i*70*S&&a.emitir(_,.16,y,-u.vx*.18+(p()-.5)*2,.7+p()*.8,u.vz*.18+(p()-.5)*2,.5,2.6,.7+p()*.7,-.5,f,f,f*1.04,.16+.24*S),g.kind===Ia&&d>7&&p()<i*60*Math.min(1,d/35)&&a.emitir(_,.12,y,-u.vx*.35+(p()-.5)*4,1.2+p()*2.6,u.vz*.35+(p()-.5)*4,.14+p()*.2,1.1,.55+p()*.5,7,.1*f*2,.085*f*2,.045*f*2,.8)}const v=h.indice;if(u.bottoming&&d>45?this.raspa[v]=Math.max(this.raspa[v],.1):d>66&&p()<i*.55*Math.min(1,(d-60)/20)&&(this.raspa[v]=.14+p()*.4),this.raspa[v]>0){this.raspa[v]-=i;for(let m=p()<i*170?4:p()<i*120?2:0;m>0;m--){const g=.72+p()*.2;a.emitir(-(u.x-u.fx*1.7)+(p()-.5)*.7,.05,u.z-u.fz*1.7,-u.vx*g+(p()-.5)*6,.6+p()*p()*5.5,u.vz*g+(p()-.5)*6,.03+p()*.035,-.02,.28+p()*.6,9,14,6.2,1.7,1,1)}}}a.atualizar(i)}batida(t,e,n){const i=Math.min(26,5+n*3);for(let s=0;s<i;s++){const a=()=>kn(this.n++%9973,77,5)-.5;this.part.emitir(t+a(),.35,e+a(),a()*16,1.5+(a()+.5)*4,a()*16,.045,-.03,.35+(a()+.5)*.5,9,13,6.5,2,1,1)}}}const Qo=.02,uS=1.25,zu=58,dS=30;function fS(r,t){const e=Ct(r,-1,1),n=Ct(t,-1,1),i=2+e*e-n*n,s=2-e*e+n*n,a=2*Math.SQRT2,o=(c,l)=>.5*Math.sqrt(Math.max(0,c+a*l))-.5*Math.sqrt(Math.max(0,c-a*l));return[Ct(o(i,e),-1,1),Ct(o(s,n),-1,1)]}const Bu={KeyE:"sobe",KeyQ:"desce",KeyR:"voltar",KeyF:"drs",KeyV:"camera",KeyC:"camera",Tab:"modo+",Digit1:"modo0",Digit2:"modo1",Digit3:"modo2",Escape:"pausa",KeyP:"pausa",Enter:"confirma",KeyM:"som",KeyX:"auto"},ku=["confirma","drs","modo+","camera","desce","sobe",null,null,"voltar","pausa",null,null,"modo2","modo0","modo1","auto"];class pS{constructor(t,e){this.raiz=t,this.pref=e,window.addEventListener("keydown",n=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&Bu[n.code]&&this.acoes.push(Bu[n.code]),this.teclas.add(n.code),this.toque=!1}),window.addEventListener("keyup",n=>this.teclas.delete(n.code)),window.addEventListener("blur",()=>this.soltarTudo()),window.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(this.toque=!0)}),this.ligarManche(t.querySelector("#manche")),this.ligarAlavanca(t.querySelector("#alavanca")),this.ligarPedal(t.querySelector("#pedal-acel"),n=>this.pedalA=n),this.ligarPedal(t.querySelector("#pedal-freio"),n=>this.pedalF=n),t.querySelectorAll("[data-acao]").forEach(n=>n.addEventListener("pointerdown",i=>{i.preventDefault(),this.acoes.push(n.dataset.acao)})),t.addEventListener("touchmove",n=>n.preventDefault(),{passive:!1}),t.addEventListener("contextmenu",n=>n.preventDefault())}cmd=rl();toque=!1;teclas=new Set;acoes=[];gpAntes=[];filtro=new br(3,.9);filtroInc=new br(1.5,.08);manche={x:0,y:0,id:-1};pedalA=0;pedalF=0;rampaDir=0;rampaA=0;rampaF=0;inclinacao=0;zero=null;temInclinacao=!1;soltarTudo(){this.teclas.clear(),this.manche={x:0,y:0,id:-1},this.pedalA=this.pedalF=0}aplicar(t){this.pref=t,this.raiz.classList.toggle("com-pedais",t.pedais||t.direcao==="inclinar"),this.raiz.classList.toggle("sem-manche",t.direcao==="inclinar"),this.raiz.style.setProperty("--tam",String(t.tamanho))}ligarManche(t){const e=t.querySelector(".pino"),n=s=>{const a=t.getBoundingClientRect(),o=a.width*.36;let c=(s.clientX-a.left-a.width/2)/o,l=-(s.clientY-a.top-a.height/2)/o;const h=Math.hypot(c,l);h>1&&(c/=h,l/=h),this.manche.x=c,this.manche.y=l,e.style.transform=`translate(${c*o}px, ${-l*o}px)`};t.addEventListener("pointerdown",s=>{s.preventDefault(),!(this.manche.id>=0)&&(this.manche.id=s.pointerId,t.setPointerCapture(s.pointerId),t.classList.add("ativo"),n(s))}),t.addEventListener("pointermove",s=>{s.pointerId===this.manche.id&&n(s)});const i=s=>{s.pointerId===this.manche.id&&(this.manche={x:0,y:0,id:-1},t.classList.remove("ativo"),e.style.transform="")};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}ligarAlavanca(t){const e=t.querySelector(".pino");let n=0,i=-1,s=!1,a=0;t.addEventListener("pointerdown",c=>{c.preventDefault(),i=c.pointerId,n=c.clientY,s=!1,a=0,t.setPointerCapture(i),t.classList.add("ativo")}),t.addEventListener("pointermove",c=>{if(c.pointerId!==i)return;const l=n-c.clientY;a=Math.max(a,Math.abs(l)),e.style.transform=`translateY(${-Ct(l,-zu,zu)*.7}px)`,!s&&Math.abs(l)>dS&&(s=!0,this.acoes.push(l>0?"sobe":"desce")),s&&Math.abs(l)<9&&(s=!1)});const o=c=>{c.pointerId===i&&(a<9&&this.acoes.push("auto"),i=-1,t.classList.remove("ativo"),e.style.transform="")};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",()=>{i=-1,e.style.transform=""})}ligarPedal(t,e){const n=s=>{s.preventDefault(),t.setPointerCapture(s.pointerId),t.classList.add("ativo"),e(1)},i=()=>{t.classList.remove("ativo"),e(0)};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}async ligarInclinacao(){const t=window.DeviceOrientationEvent;if(!t)return!1;if(t.requestPermission)try{if(await t.requestPermission()!=="granted")return!1}catch{return!1}return this.temInclinacao||window.addEventListener("devicemotion",e=>{const n=e.accelerationIncludingGravity;if(!n||n.x===null||n.y===null)return;this.temInclinacao=!0;const i=(screen.orientation?.angle??window.orientation??90)*Math.PI/180,s=/iPhone|iPad|Mac/.test(navigator.userAgent)?-1:1,a=(n.x*Math.cos(i)+n.y*Math.sin(i))*s,o=(-n.x*Math.sin(i)+n.y*Math.cos(i))*s;this.inclinacao=Math.atan2(-a,Math.hypot(o,n.z??0))*180/Math.PI,this.zero??=this.inclinacao}),!0}centrar(){this.zero=null}consumir(){const t=this.gamepad();return t&&t.buttons.forEach((e,n)=>{e.pressed&&!this.gpAntes[n]&&ku[n]&&this.acoes.push(ku[n]),this.gpAntes[n]=e.pressed}),this.acoes.splice(0)}gamepad(){for(const t of navigator.getGamepads?.()??[])if(t?.connected&&t.mapping==="standard")return t;return null}ler(t){const{teclas:e,cmd:n}=this;let i=0,s=0,a=0;if(this.manche.id>=0){const[d,f]=fS(this.manche.x,this.manche.y);a=d,i=ve((f-.18)/.55),s=ve((-f-.18)/.6)}if(this.pref.direcao==="inclinar"&&this.zero!==null){let d=this.inclinacao-this.zero;d=((d+180)%360+360)%360-180,a=this.filtroInc.filter(d,Math.max(.001,t))/30}this.rampaA=wi(this.rampaA,Math.max(this.pedalA,e.has("ArrowUp")||e.has("KeyW")?1:0),t*8),this.rampaF=wi(this.rampaF,Math.max(this.pedalF,e.has("ArrowDown")||e.has("KeyS")?1:0),t*(this.pedalF||e.has("KeyS")||e.has("ArrowDown")?11:16)),i=Math.max(i,this.rampaA),s=Math.max(s,this.rampaF);const o=(e.has("ArrowRight")||e.has("KeyD")?1:0)-(e.has("ArrowLeft")||e.has("KeyA")?1:0),c=o!==0&&Math.sign(o)===Math.sign(this.rampaDir||o);this.rampaDir=wi(this.rampaDir,o,t*(c?3.2:7)),this.rampaDir!==0&&(a=this.rampaDir);const l=this.gamepad();if(l){const d=l.axes[0]??0;Math.abs(d)>.06&&(a=Math.sign(d)*(Math.abs(d)-.06)/.94),i=Math.max(i,l.buttons[7]?.value??0),s=Math.max(s,l.buttons[6]?.value??0)}const h=this.filtro.filter(Ct(a,-1,1),Math.max(.001,t)),u=Math.abs(h);return n.steer=u<Qo?0:Math.sign(h)*((u-Qo)/(1-Qo))**uS,n.throttle=i,n.brake=s,n.handbrake=0,n.shiftUp=n.shiftDown=!1,n}}function Mi(r){navigator.userActivation?.hasBeenActive!==!1&&navigator.vibrate?.(r)}const el=["Defesa","Moderado","Ataque"],ce=r=>document.getElementById(r),jo=r=>`#${r.toString(16).padStart(6,"0")}`;function bs(r,t=3){if(!Number.isFinite(r))return"–";const e=Math.floor(r/60);return`${e}:${(r-e*60).toFixed(t).padStart(3+t,"0")}`}const Sa=240;class mS{constructor(t){this.pista=t;for(let e=0;e<15;e++){const n=document.createElement("i");n.style.setProperty("--c",e<6?"#39d98a":e<11?"#ff4a3d":"#6fb2ff"),ce("leds").append(n),this.leds.push(n)}for(let e=0;e<Ua;e++){const n=document.createElement("li");n.innerHTML="<em></em><i></i><b></b><span></span>";const[i,,s,a]=[...n.children];ce("torre").append(n),this.linhas.push({li:n,n:i,sigla:s,gap:a})}this.desenharFundo()}texto=new Map;leds=[];linhas=[];luzes=[...ce("luzes").children];pneus=[...ce("pneus").children];mapa=ce("mapa").getContext("2d");fundoMapa=document.createElement("canvas");mx=0;mz=0;me=1;lento=0;atual=new Float32Array(Sa);melhor=null;ultimoK=-1;fila=[];falando=0;silencio=0;por(t,e){this.texto.get(t)!==e&&(this.texto.set(t,e),t.textContent=e)}desenharFundo(){const{px:t,pz:e,n}=this.pista;let[i,s,a,o]=[1/0,-1/0,1/0,-1/0];for(let d=0;d<n;d++)i=Math.min(i,t[d]),s=Math.max(s,t[d]),a=Math.min(a,e[d]),o=Math.max(o,e[d]);this.me=228/Math.max(s-i,o-a),this.mx=(i+s)/2,this.mz=(a+o)/2,this.fundoMapa.width=this.fundoMapa.height=260;const c=this.fundoMapa.getContext("2d"),l=(d,f,p,v)=>{c.strokeStyle=p,c.lineWidth=v,c.beginPath();for(let m=d;m<=f;m+=4)c.lineTo(...this.ponto(t[this.pista.idx(m)],e[this.pista.idx(m)]));c.stroke()};c.lineJoin=c.lineCap="round",l(0,n,"rgba(6,10,18,.75)",13),l(0,n,"#e9edf3",5.5);for(const d of this.pista.zonasDrs){const f=this.pista.indiceEm(d.ini),p=this.pista.indiceEm(d.fim);l(f,p<f?p+n:p,"#39d98a",5.5)}const[h,u]=this.ponto(t[0],e[0]);c.fillStyle="#ff4a3d",c.fillRect(h-3,u-9,6,18)}ponto(t,e){return[130+(t-this.mx)*this.me,130-(e-this.mz)*this.me]}iniciar(){this.melhor=null,this.ultimoK=-1,this.fila=[],this.falando=this.silencio=0,ce("radio").className="",this.por(ce("delta"),"")}radio(t,e="",n=2.6,i=!1){i&&(this.fila=[],this.falando=0),this.fila.length<2&&this.fila.push({txt:t,tipo:e,dur:n})}luzesLargada(t,e){ce("luzes").hidden=!e,this.luzes.forEach((n,i)=>n.classList.toggle("on",i<t))}voltaFechada(t){t&&(this.melhor=this.atual.slice()),this.atual=new Float32Array(Sa),this.ultimoK=-1}atualizar(t,e,n,i,s){const a=e.v,o=a.drivetrain.engine,c=a.drivetrain.gear;this.por(ce("vel"),String(Math.round(Math.abs(a.forwardSpeed)*3.6)));const l=c>0?String(c):c<0?"R":"N";this.por(ce("marcha"),l),this.por(ce("alavanca-marcha"),l),this.por(ce("cambio"),a.drivetrain.auto?"auto":"manual");const h=ve((o.rpm-8800)/(o.p.limiterRpm-300-8800)),u=Math.round(h*15);if(this.leds.forEach((y,M)=>y.classList.toggle("on",M<u)),ce("leds").classList.toggle("corte",o.rpm>o.p.limiterRpm-260),ce("bateria").style.transform=`scaleX(${e.bateria.toFixed(3)})`,e.cruzou>0&&e.chegada<0){const y=t.tempo-e.inicioVolta;this.por(ce("tempo-volta"),bs(y,1));const M=Math.min(Sa-1,Math.floor(e.s/this.pista.length*Sa));if(M!==this.ultimoK){this.atual[M]=y,this.ultimoK=M;const T=this.melhor?.[M];if(T){const S=y-T;this.por(ce("delta"),`${S<0?"−":"+"}${Math.abs(S).toFixed(2)}`),ce("delta").className=S<0?"bom":"ruim"}}}else e.cruzou===0&&this.por(ce("tempo-volta"),"0:00.0");let d=!1,f=!1;for(const y of t.carros){if(y===e)continue;const M=y.v.x-a.x,T=y.v.z-a.z,S=M*a.fx+T*a.fz,x=M*a.rx+T*a.rz;Math.abs(S)<5.2&&Math.abs(x)<5&&(x>0?f=!0:d=!0)}if(ce("perto-e").classList.toggle("on",d),ce("perto-d").classList.toggle("on",f),this.falando-=n,this.silencio+=n,this.falando<=0){const y=this.fila.shift(),M=ce("radio");y?(M.textContent=y.txt,M.className=`vivo ${y.tipo}`,this.falando=y.dur,this.silencio=0):M.className&&(M.className=M.className.replace("vivo","").trim())}const p=ce("modo");p.dataset.modo!==String(o.mode)&&(p.dataset.modo=String(o.mode)),this.por(p.querySelector("b"),el[o.mode]),s&&i!==o.mode?p.dataset.pede=String(i):p.dataset.pede&&delete p.dataset.pede;const v=e.drsAberto?"aberta":t.podeDrs(e)?"abra":e.drsLiberado?"liberada":"fechada";ce("drs").dataset.e!==v&&(ce("drs").dataset.e=v),this.por(ce("drs").querySelector("span"),v==="abra"?"abra!":v);const m=`${el[o.mode]}${v==="fechada"?"":v==="abra"?" · DRS: aperte F":` · DRS ${v}`}`;if(ce("painel").dataset.estado!==m&&(ce("painel").dataset.estado=m,ce("painel").dataset.modo=String(o.mode)),this.lento-=n,this.lento>0)return;this.lento=.12,this.por(ce("pos"),String(t.posicao(e))),this.por(ce("pos-de"),`de ${Ua}`),this.por(ce("volta"),String(e.volta)),t.ordem.forEach((y,M)=>{const T=this.linhas[M];this.por(T.n,String(M+1)),this.por(T.sigla,y.equipe.sigla),T.li.style.setProperty("--cor",jo(y.equipe.cor)),T.li.classList.toggle("eu",y===e);const S=t.ordem[0],x=y.chegada>=0&&S.chegada>=0?y.chegada-S.chegada:(S.dist-y.dist)/Math.max(25,y.v.forwardSpeed);this.por(T.gap,M===0?S.chegada>=0?"fim":`volta ${S.volta}`:`+${x.toFixed(1)}`)});const g=t.sobraCombustivel(e),_=ce("tanque");_.style.transform=`scaleX(${Ct(g/.5,-1,1).toFixed(3)})`,_.parentElement.classList.toggle("falta",g<0),this.por(ce("tanque-texto"),a.fuel<=0?"tanque vazio":g<-.02?"poupe combustível":g>.15?"combustível sobrando":"combustível na conta"),a.corners.forEach((y,M)=>{const T=(y.tire.surfaceMean-y.tireP.compound.tempOpt)/y.tireP.compound.tempWindow,S=T<-.55?"#4aa3ff":T<.6?"#39d98a":T<1.1?"#ffb545":"#ff4a3d";this.pneus[M].style.setProperty("--c",S)}),this.desenharMapa(t,e)}desenharMapa(t,e){const n=this.mapa;n.clearRect(0,0,260,260),n.drawImage(this.fundoMapa,0,0);for(const i of[...t.carros].reverse()){const[s,a]=this.ponto(i.v.x,i.v.z);n.beginPath(),n.arc(s,a,i===e?11:8.5,0,6.29),n.fillStyle=jo(i.equipe.cor),n.fill(),n.lineWidth=i===e?4:2,n.strokeStyle=i===e?"#ffffff":"#0b1220",n.stroke()}}get mudoHa(){return this.silencio}resultado(t,e,n){const i=t.posicao(e),s=t.gridJogador+1-i;ce("resultado-titulo").textContent=i===1?"Vitória!":i<=3?`Pódio: ${i}º lugar`:`${i}º lugar`,ce("resultado-frase").textContent=`${s>0?`Você ganhou ${s} ${s>1?"posições":"posição"}. `:""}Melhor volta ${bs(e.melhorVolta)}${n?", seu novo recorde":""}.`;const a=Math.min(...t.carros.map(c=>c.melhorVolta)),o=t.ordem[0];ce("resultado-tabela").replaceChildren(...t.ordem.map((c,l)=>{const h=document.createElement("tr");h.className=c===e?"eu":"",h.style.setProperty("--cor",jo(c.equipe.cor));const u=(p,v="")=>Object.assign(document.createElement("td"),{textContent:p,className:v}),d=u("");d.append(document.createElement("i"),c.equipe.nome);const f=c.chegada<0?"na pista":l===0?bs(c.chegada):`+${(c.chegada-o.chegada).toFixed(3)}`;return h.append(u(`${l+1}`),d,u(f),u(bs(c.melhorVolta),c.melhorVolta===a?"roxo":"")),h}))}}class gS{constructor(t){this.mudo=t}ctx=null;mestre;ruido;eu;rivais=[];turbo;vento;pneu;chao;marcha=0;destravar(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.mestre=e.createGain(),this.mestre.gain.value=this.mudo?0:.75;const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.mestre.connect(n).connect(e.destination),this.ruido=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const i=this.ruido.getChannelData(0);for(let p=0;p<i.length;p++)i[p]=Math.random()*2-1;this.eu=this.voz([.5,1,1.5,2],[.5,.42,.2,.16]),this.rivais=[this.voz([.5,1],[.6,.45]),this.voz([.5,1],[.6,.45])];const s=e.createOscillator(),a=e.createGain();a.gain.value=0,s.connect(a).connect(this.mestre),s.start(),this.turbo={o:s,g:a},this.vento=this.chiado("bandpass",700,.5);const o=this.chiado("bandpass",1100,3),c=e.createOscillator();c.type="sawtooth";const l=e.createGain();l.gain.value=0;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=1500,h.Q.value=2,c.connect(h).connect(l).connect(this.mestre),c.start(),this.pneu={...o,o:c,go:l};const u=e.createOscillator();u.type="square";const d=e.createGain();d.gain.value=0;const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=260,u.connect(f).connect(d).connect(this.mestre),u.start(),this.chao={g:d,o:u}}voz(t,e){const n=this.ctx,i=n.createBiquadFilter();i.type="lowpass",i.Q.value=1.2;const s=n.createWaveShaper(),a=new Float32Array(257);for(let u=0;u<257;u++)a[u]=Math.tanh((u-128)/128*2.6);s.curve=a;const o=n.createGain();o.gain.value=0;const c=n.createStereoPanner(),l=n.createGain();l.gain.value=.8;const h=t.map((u,d)=>{const f=n.createOscillator();f.type=d===0||d===1?"sawtooth":"square",f.detune.value=d*4-5;const p=n.createGain();return p.gain.value=e[d],f.connect(p).connect(l),f.start(),f});return l.connect(s).connect(i).connect(o).connect(c).connect(this.mestre),{osc:h,g:o,f:i,pan:c}}chiado(t,e,n){const i=this.ctx,s=i.createBufferSource();s.buffer=this.ruido,s.loop=!0;const a=i.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=n;const o=i.createGain();return o.gain.value=0,s.connect(a).connect(o).connect(this.mestre),s.start(),{g:o,f:a}}definirMudo(t){this.mudo=t,this.ctx&&this.mestre.gain.setTargetAtTime(t?0:.75,this.ctx.currentTime,.04)}motor(t,e,n,i,s){const a=this.ctx.currentTime,o=e.v.drivetrain.engine,c=Ct(o.rpm/60*3,60,900)*i,l=e.v.throttleApplied;t.osc.forEach((h,u)=>h.frequency.setTargetAtTime(c*s[u],a,.012)),t.f.frequency.setTargetAtTime(700+4200*l+o.rpm*.12,a,.03),t.g.gain.setTargetAtTime(n*(.45+.55*l)*(e.v.drivetrain.shifting?.35:1),a,.015)}atualizar(t,e,n,i=1){if(!this.ctx)return;const s=this.ctx.currentTime,a=n?i:0,o=t.v;this.motor(this.eu,t,.2*a,1,[.5,1,1.5,2]);const c=o.drivetrain.engine;this.turbo.o.frequency.setTargetAtTime(2600+c.rpm*.34,s,.1),this.turbo.g.gain.setTargetAtTime(a*.006*o.throttleApplied,s,.12);const l=o.speed;this.vento.g.gain.setTargetAtTime(a*.13*ve((l/85)**2)*(t.drsAberto?1.35:1)*(1-t.vacuo*.8),s,.1),this.vento.f.frequency.setTargetAtTime(420+l*12,s,.1);let h=0,u=0,d=0;for(const m of o.corners)m.kind===0&&m.fz>300&&(h=Math.max(h,m.tire.slideSpeed)),m.kind===1&&u++,m.kind>=2&&d++;const f=ve((h-1.6)/6);this.pneu.g.gain.setTargetAtTime(a*(.09*f+.12*ve(d/3)*ve(l/20)),s,.04),this.pneu.f.frequency.setTargetAtTime(d?380:900+h*55,s,.05),this.pneu.o.frequency.setTargetAtTime(620+h*28,s,.05),this.pneu.go.gain.setTargetAtTime(a*.022*f,s,.05),this.chao.o.frequency.setTargetAtTime(Ct(l/1.3,6,70),s,.03),this.chao.g.gain.setTargetAtTime(a*(u?.16:o.bottoming?.12:0)*ve(l/15),s,.02);const p=o.drivetrain.gear;n&&p!==this.marcha&&this.marcha>0&&this.estalo(p<this.marcha?.1:.05,p<this.marcha?240:900),this.marcha=p;const v=e.filter(m=>m!==t).map(m=>({c:m,dx:m.v.x-o.x,dz:m.v.z-o.z,d:Math.hypot(m.v.x-o.x,m.v.z-o.z)})).sort((m,g)=>m.d-g.d);this.rivais.forEach((m,g)=>{const _=v[g];if(!_)return;const y=((_.c.v.vx-o.vx)*_.dx+(_.c.v.vz-o.vz)*_.dz)/Math.max(1,_.d);this.motor(m,_.c,a*.17*ve(1-_.d/150)**2,340/(340+Ct(y,-90,90)),[.5,1]),m.pan.pan.setTargetAtTime(Ct((_.dx*o.rx+_.dz*o.rz)/Math.max(4,_.d),-.85,.85),s,.05)})}pronto(){return this.ctx&&!this.mudo&&this.ctx.state==="running"?this.ctx:null}estalo(t,e){const n=this.pronto();if(!n)return;const i=n.createBufferSource();i.buffer=this.ruido;const s=n.createBiquadFilter();s.type="bandpass",s.frequency.value=e,s.Q.value=.8;const a=n.createGain();a.gain.setValueAtTime(t,n.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+.09),i.connect(s).connect(a).connect(this.mestre),i.start(0,Math.random()),i.stop(n.currentTime+.1)}bipe(t,e=.14,n=.12){const i=this.pronto();if(!i)return;const s=i.createOscillator();s.type="triangle",s.frequency.value=t;const a=i.createGain();a.gain.setValueAtTime(1e-4,i.currentTime),a.gain.exponentialRampToValueAtTime(n,i.currentTime+.008),a.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),s.connect(a).connect(this.mestre),s.start(),s.stop(i.currentTime+e+.02)}batida(t){this.estalo(Ct(.12+t*.05,0,.6),520),this.estalo(Ct(.1+t*.05,0,.6),110)}}const tc=.01,Ie=r=>document.getElementById(r),xs=document.body,Sr="simulador-interlagos",Gu=[["Fácil","Para aprender o traçado: os rivais viram perto de 1:42."],["Normal","Rivais perto de 1:34. Dá para ganhar errando pouco."],["Difícil","Rivais perto de 1:28. Precisa usar vácuo, asa e bateria."],["Lenda","Rivais perto de 1:23. Quase o limite do carro."]];function vS(){const r={dificuldade:"Normal",direcao:"manche",pedais:!1,tamanho:1,linha:!0,qualidade:"auto",mudo:!1};try{Object.assign(r,JSON.parse(localStorage.getItem(Sr)??"{}"))}catch{}return r}function ec(r,t){try{localStorage.setItem(r,JSON.stringify(t))}catch{}}function Hu(r){try{return Number(JSON.parse(localStorage.getItem(`${Sr}-recorde-${r}`)??"0"))||1/0}catch{return 1/0}}const nl=matchMedia("(pointer: coarse)").matches;function xS(){return nl?(navigator.deviceMemory??6)<=3||(navigator.hardwareConcurrency||8)<=4?"leve":"media":"alta"}function af(r){const t=Ie("falha");t.hidden=!1,t.textContent=`O jogo parou: ${r instanceof Error?r.message:String(r)}. Recarregue a página; se repetir, mude a imagem para Leve nos Ajustes.`}class _S{pref=vS();palco;cenario;reflexo=null;efeitos;modelo;pista;camera;hud;entrada;som;corrida;frota;guia=null;estado="menu";acumulado=0;antes=0;relogio=0;fimEm=0;preso=0;re=0;emRe=!1;pedido={modo:Na,ha:0};avisos=new Set;semente=1;bloqueio=null;piloto=!1;espelhar(t){const{renderer:e,scene:n,apertado:i}=this.palco,s=this.frota.carros[0],a=t>1?-1:this.vez++%(i?6:2);this.frota.sombrear(e,a<=0),(a===-1||a===(i?3:1))&&this.reflexo?.passo(e,n,s.raiz.position.x,.9,s.raiz.position.z,t)}vez=0;async carregar(){const t=Ie("carga-barra"),e=f=>void(t.style.width=`${Math.round(f*100)}%`);e(.04);const n=Promise.race([Promise.all([document.fonts.load('italic 800 34px "Barlow Condensed"'),document.fonts.load('700 34px "Barlow Condensed"')]),new Promise(f=>setTimeout(f,1800))]).catch(()=>{}),[i,s]=await Promise.all([fetch("./pistas/interlagos.json").then(f=>{if(!f.ok)throw new Error(`pista não baixou (${f.status})`);return f.json()}),Du.carregar("./modelos/simulador/carro.glb",f=>e(.05+.6*f)),n]);this.modelo=s,Ie("carga-texto").textContent="Acendendo os refletores",e(.7),await nc();const a=new URLSearchParams(location.search).get("imagem")??this.pref.qualidade,o=a==="leve"||a==="media"||a==="alta"?a:xS();this.palco=new NM(Ie("cena"),o);const{scene:c,renderer:l,camera:h}=this.palco,u=Math.min(l.capabilities.getMaxAnisotropy(),o==="alta"?16:o==="media"?8:4);this.pista=new df(i);const d=await jy(u,f=>e(.7+.12*f));this.cenario=new rS(c,this.pista,u,o!=="leve",d),e(.85),await nc(),c.environment=Qy(l),this.efeitos=new hS(c,o!=="leve"),this.camera=new sy(h),this.hud=new mS(this.pista),this.som=new gS(this.pref.mudo),this.entrada=new pS(xs,{direcao:this.pref.direcao,pedais:this.pref.pedais,tamanho:this.pref.tamanho}),this.entrada.toque=nl,this.entrada.aplicar(this.entrada.pref),this.montar(),this.ligarMenu(),Ie("carga-texto").textContent="Aquecendo os pneus",e(.94),await nc(),this.camera.passear(this.frota.carros[0],0),this.frota.atualizar(1,0,0,this.frota.carros[0],!1),h.layers.enable(Fs),o!=="leve"&&(this.reflexo=new qM),this.espelhar(6),await l.compileAsync(c,h),this.camera.seguir(this.frota.carros[0],.016,0,!0),this.cenario.atualizar(h,0,this.frota.carros[0].c.s,1),this.palco.calibrar(()=>this.espelhar(1)),e(1),xs.className=xs.className.replace("tela-carga","tela-menu"),window.addEventListener("resize",()=>this.palco.redimensionar()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.estado==="corrida"&&this.pausar(),document.hidden&&this.som.atualizar(this.corrida.jogador,this.corrida.carros,!1)}),this.antes=performance.now(),l.setAnimationLoop(f=>{try{this.quadro(f)}catch(p){throw l.setAnimationLoop(null),af(p),p}})}montar(){this.frota?.descartar(),this.semente=Math.floor(Math.random()*1e6),this.corrida=new kf(this.pista,this.pref.dificuldade,{volta:(e,n)=>this.fechouVolta(e,n),setor:(e,n,i)=>{const s=this.corrida.setorRoxo(n,i);e===this.corrida.jogador&&n<2&&this.hud.radio(`Setor ${n+1}: ${i.toFixed(1)} s${s?", o melhor da corrida":""}`,s?"roxo":"",1.8)},contato:(e,n,i)=>{const s=this.corrida.jogador;this.efeitos.batida(-(e.v.x+n.v.x)/2,(e.v.z+n.v.z)/2,i),!(e!==s&&n!==s)&&(this.camera.bater(ve(i/9)),this.som.batida(i),Mi(Math.min(120,20+i*12)))},largada:()=>{this.som.bipe(1180,.5,.2),this.hud.radio("Vai, vai, vai!","verde",1.4,!0),Mi(60)},chegada:(e,n)=>{e===this.corrida.jogador?this.chegou(n):n===1&&this.hud.radio(`${e.equipe.nome} vence a corrida`,"",2.4)}},this.semente);const t=this.corrida.jogador;this.guia=new Ta(this.pista,dr[t.v.compound].muY,t.v,.86),this.frota=new Du(this.palco.scene,this.modelo,this.corrida.carros,this.cenario.luz,this.palco.qualidade,this.palco.renderer.capabilities.getMaxAnisotropy()),this.cenario.luzes(0),this.acumulado=0,this.fimEm=this.preso=this.re=0,this.emRe=!1,this.pedido={modo:Na,ha:0},this.avisos.clear(),this.hud.iniciar(),this.camera.cortar()}fechouVolta(t,e){const n=this.corrida.jogador;if(t!==n)return;const i=e<=t.melhorVolta+1e-6;this.hud.voltaFechada(i);const s=this.corrida.carros.every(a=>a===n||a.melhorVolta>e);this.hud.radio(`Volta ${bs(e)}${s?", a mais rápida da corrida":i&&t.voltas.length>1?", sua melhor":""}`,s?"roxo":"",2.6,!0),t.cruzou===pr&&this.hud.radio("Última volta! Gaste a bateria","alerta",2.6)}chegou(t){const e=this.corrida.jogador;e.ia=new Ta(this.pista,dr[e.v.compound].muY,e.v,.6),e.v.drivetrain.auto=!0,this.emRe&&(e.v.drivetrain.gear=1),this.fimEm=this.relogio+3.2,this.hud.radio(t===1?"Vitória! Que corrida!":`Bandeirada em ${t}º`,t===1?"verde":"",3,!0),Mi([60,60,160]);for(const[n,i]of[660,880,1100].entries())setTimeout(()=>this.som.bipe(i,.22,.14),n*150)}tela(t){xs.classList.toggle("tela-menu",t==="menu"),xs.classList.toggle("tela-corrida",t==="corrida")}async largar(){this.som.destravar(),this.pref.direcao==="inclinar"&&(this.entrada.centrar(),await this.entrada.ligarInclinacao()||(this.pref.direcao="manche",this.salvar(),this.hud.radio("O aparelho não liberou a inclinação. Usando o manche.","alerta",3.5))),nl&&this.telaCheia(),Ie("resultado").hidden=Ie("pausa").hidden=!0,this.montar(),this.tela("corrida"),this.estado="corrida",this.corrida.largar(),this.hud.radio(this.entrada.toque?"Manche para cima acelera, para baixo freia":"W acelera, S freia, A e D viram","",3.4);try{const t=navigator.wakeLock;this.bloqueio??=await t?.request("screen")??null}catch{}}async telaCheia(){try{document.fullscreenElement||await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation.lock?.("landscape")}catch{}}pausar(){this.estado==="corrida"&&(this.estado="pausa",Ie("pausa").hidden=!1,this.som.atualizar(this.corrida.jogador,this.corrida.carros,!1))}seguir(){this.estado==="pausa"&&(this.estado="corrida",Ie("pausa").hidden=!0,this.som.destravar(),this.antes=performance.now())}sair(){this.estado="menu",Ie("pausa").hidden=Ie("resultado").hidden=!0,this.montar(),this.tela("menu"),this.mostrarRecorde(),this.bloqueio?.release(),this.bloqueio=null}mostrarRecorde(){const t=Hu(this.pref.dificuldade);Ie("recorde").textContent=Number.isFinite(t)?`Sua melhor volta no ${this.pref.dificuldade}: ${bs(t)}`:""}salvar(){ec(Sr,this.pref),this.entrada.aplicar({direcao:this.pref.direcao,pedais:this.pref.pedais,tamanho:this.pref.tamanho}),this.som.definirMudo(this.pref.mudo),document.querySelectorAll("[data-pref]").forEach(t=>{const e=String(this.pref[t.dataset.pref]);for(const n of t.children)n.setAttribute("aria-pressed",String(n.dataset.v===e))})}ligarMenu(){const t=Ie("dificuldade").querySelector(".pilulas"),e=()=>{for(const s of t.children)s.setAttribute("aria-pressed",String(s.textContent===this.pref.dificuldade));Ie("dificuldade-dica").textContent=Gu.find(([s])=>s===this.pref.dificuldade)[1],this.mostrarRecorde()};for(const[s]of Gu){const a=Object.assign(document.createElement("button"),{type:"button",textContent:s});a.addEventListener("click",()=>{this.pref.dificuldade=s,ec(Sr,this.pref),e()}),t.append(a)}e(),document.querySelectorAll("[data-pref]").forEach(s=>{for(const a of s.dataset.op.split("|")){const[o,c]=a.split(":"),l=Object.assign(document.createElement("button"),{type:"button",textContent:c});l.dataset.v=o,l.addEventListener("click",()=>{const h=s.dataset.pref,u=this.pref.qualidade;this.pref[h]=o==="true"?!0:o==="false"?!1:h==="tamanho"?Number(o):o,this.salvar(),h==="qualidade"&&u!==this.pref.qualidade&&this.estado==="menu"&&location.reload()}),s.append(l)}}),this.salvar();const n=Ie("ajustes"),i=()=>{const s=document.querySelector('[data-pref="qualidade"]').closest(".linha");s.hidden=this.estado!=="menu",n.showModal()};Ie("abrir-ajustes").addEventListener("click",i),Ie("fechar-ajustes").addEventListener("click",()=>n.close()),Ie("correr").addEventListener("click",()=>void this.largar()),document.querySelectorAll("[data-menu]").forEach(s=>s.addEventListener("click",()=>{const a=s.dataset.menu;a==="seguir"?this.seguir():a==="recomecar"?this.largar():a==="sair"?this.sair():i()}))}acoes(){const t=this.corrida.jogador,e=t.v.drivetrain,n=Ie("ajustes").open;for(const i of this.entrada.consumir()){if(i==="pausa"){if(n)continue;this.estado==="corrida"?this.pausar():this.seguir();continue}if(i==="som"){this.pref.mudo=!this.pref.mudo,this.salvar();continue}if(i==="confirma"){!n&&this.estado==="menu"&&document.activeElement?.tagName!=="BUTTON"&&this.largar();continue}if(this.estado==="corrida"&&(i==="camera"&&(this.camera.vista=qo[(qo.indexOf(this.camera.vista)+1)%qo.length],this.camera.cortar()),!(t.chegada>=0)))if(i==="sobe"||i==="desce")e.auto=!1,e.requestShift(i==="sobe"?1:-1),Mi(14);else if(i==="auto")e.auto=!0,e.gear<1&&(e.gear=1),Mi(8);else if(i.startsWith("modo")){const s=i==="modo+"?(e.engine.mode+1)%3:Number(i.slice(4));s!==e.engine.mode&&(e.engine.mode=s,this.hud.radio(s===fr?"Ataque: motor cheio e bateria":s===Da?"Defesa: poupa e recarrega":"Moderado: ritmo de corrida","",1.4,!0),this.som.bipe(420+s*180,.08),Mi(18))}else i==="drs"?t.drsAberto?this.corrida.abrirDrs(t,!1):this.corrida.podeDrs(t)?(this.corrida.abrirDrs(t,!0),this.som.bipe(1500,.07),Mi(24)):this.hud.radio(t.drsLiberado?"A asa só abre na zona verde":"DRS: chegue a menos de 1 segundo do carro da frente","",2,!0):i==="voltar"&&this.corrida.fase==="corrida"&&this.resgatar()}}resgatar(){const t=this.corrida.jogador;t.v.speed>14||(this.corrida.recolocar(t,0),t.v.drivetrain.gear=1,this.emRe=!1,this.frota.ler(),this.frota.guardar(),this.camera.cortar(),this.preso=0)}marchaRe(t,e){const n=this.corrida.jogador,i=n.v.drivetrain;if(this.corrida.fase!=="corrida"||(i.auto&&!this.emRe&&n.v.speed<1.2&&t.brake>.5&&t.throttle<.1?(this.re+=e,this.re>.4&&(this.emRe=!0,i.requestShift(-1-i.gear))):this.emRe||(this.re=0),!this.emRe))return;const[s,a]=[t.throttle,t.brake];t.throttle=Math.min(.45,a*.45),t.brake=s,(s>.1&&n.v.forwardSpeed>-1||!i.auto)&&(this.emRe=!1,this.re=0,i.auto&&i.requestShift(1-i.gear),t.throttle=s,t.brake=0)}engenheiro(t){const{corrida:e,hud:n}=this,i=e.jogador;if(e.fase!=="corrida"||e.tempo<6)return;const s=e.conselho(i);this.pedido=s===this.pedido.modo?{modo:s,ha:this.pedido.ha+t}:{modo:s,ha:0};const a=(l,h,u="")=>{this.avisos.has(l)||n.mudoHa<1.2||(this.avisos.add(l),n.radio(h,u))},o=i.v.drivetrain.engine.mode;if(this.pedido.ha>.7&&s!==o){const l=i.volta;s===fr&&e.intervalo(i,1)<1.1?a(`atk${l}${Math.floor(i.s/1400)}`,`${el[2]} agora: dá para passar`,"alerta"):s===fr&&e.intervalo(i,-1)<.8?a(`def${l}${Math.floor(i.s/1400)}`,"Ataque: ele vem para cima","alerta"):s===Da&&a(`pou${l}`,i.bateria<.12?"Defesa: recarregue a bateria":"Defesa: falta combustível")}i.drsLiberado&&!i.drsAberto&&e.podeDrs(i)&&a(`drs${i.volta}${Math.floor(i.s/2e3)}`,"DRS liberado: abra a asa","verde"),Math.max(...i.v.corners.map(l=>(l.tire.surfaceMean-l.tireP.compound.tempOpt)/l.tireP.compound.tempWindow))>1.15&&a(`quente${i.volta}`,"Pneu quente: alivie nas curvas","alerta"),i.seco>=0&&a("seco","Sem combustível!","alerta")}quadro(t){const e=t-this.antes;this.antes=t;const n=Math.min(.1,Math.max(0,e/1e3));this.relogio+=n;const{corrida:i,frota:s,palco:a}=this,o=i.jogador;if(xs.classList.toggle("toque",this.entrada.toque),this.acoes(),this.corrida!==i)return;if(this.estado==="corrida"||this.estado==="resultado"){const f=i.luzes,p=this.entrada.ler(n);this.marchaRe(p,n);const v=this.piloto||o.chegada>=0;for(this.piloto&&!o.ia&&(o.ia=new Ta(this.pista,dr[o.v.compound].muY,o.v,.8)),this.acumulado=Math.min(this.acumulado+n,.06);this.acumulado>=tc;)this.acumulado-=tc,s.guardar(),i.passo(v?null:p),s.ler();if(i.luzes!==f&&(this.cenario.luzes(i.luzes),i.luzes>0&&this.som.bipe(590,.18,.16)),this.hud.luzesLargada(i.luzes,i.fase==="luzes"),this.engenheiro(n),this.efeitos.atualizar(i.carros,a.camera.position.x,a.camera.position.z,n,m=>s.carros[m.indice].luz),o.v.wallHit&&o.v.lastImpact>1.5&&(this.camera.bater(ve(o.v.lastImpact/14)),this.som.batida(o.v.lastImpact),Mi(70)),this.preso=i.fase==="corrida"&&i.tempo>6&&!v&&o.v.speed<3?this.preso+n:0,Ie("resgate").hidden=this.preso<2.2,this.fimEm>0&&this.relogio>this.fimEm){this.fimEm=0,this.estado="resultado";const m=!this.piloto&&o.melhorVolta<Hu(this.pref.dificuldade);m&&ec(`${Sr}-recorde-${this.pref.dificuldade}`,o.melhorVolta),this.hud.resultado(i,o,m),Ie("resultado").hidden=!1}}const l=s.carros[0],h=this.estado!=="menu";s.atualizar(ve(this.acumulado/tc),this.estado==="pausa"?0:n,this.relogio,l,h&&this.camera.vista==="cockpit"),h?this.camera.seguir(l,this.estado==="pausa"?0:n,this.relogio,matchMedia("(prefers-reduced-motion: reduce)").matches):this.camera.passear(l,this.relogio);const u=this.pref.linha&&h&&o.chegada<0?this.guia:null;if(u&&o.dica>=0){const f=o.v.corners;u.grip=Math.min(1,(f[0].tire.treadFraction+f[2].tire.treadFraction)/2+.1),u.prever(o.dica)}this.efeitos.linha.atualizar(this.pista,o,u),h&&(this.hud.atualizar(i,o,n,this.pedido.modo,this.pedido.ha>.7&&i.fase==="corrida"),this.som.atualizar(o,i.carros,this.estado==="corrida",o.chegada>=0?.6:1)),a.borrao=h?ve((o.v.speed-52)/36):0;const d=a.camera.matrixWorld.elements;this.cenario.atualizar(a.camera,this.relogio,l.c.s,-d[8]*-l.c.v.fx+-d[10]*l.c.v.fz),this.espelhar(1),a.render(this.relogio),a.medir(e)}}const nc=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),MS=new _S;MS.carregar().catch(af);
