(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Ai=9.80665,qn=Math.PI/180,At=(r,t,e)=>r<t?t:r>e?e:r,ee=r=>r<0?0:r>1?1:r,nn=(r,t,e)=>r+(t-r)*e;function Ps(r,t,e){const n=Math.abs(t-r)<1e-12?0:ee((e-r)/(t-r));return n*n*(3-2*n)}const lf=(r,t)=>r/Math.max(Math.abs(r),t),Ci=(r,t,e)=>Math.abs(t-r)<=e?t:r+Math.sign(t-r)*e,ml=r=>r*Math.PI/30,dc=r=>r*30/Math.PI;function dn(r,t,e){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,2246822519)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n&16777215)/16777216}function pc(r,t,e){const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=s*s*(3-2*s),c=a*a*(3-2*a),l=dn(n,i,e),h=dn(n+1,i,e),f=dn(n,i+1,e),u=dn(n+1,i+1,e),d=l+(h-l)*o;return(d+(f+(u-f)*o-d)*c)*2-1}let po=class{xs;ys;constructor(...t){if(t.length<2||t.length%2!==0)throw new Error("Curve: pares (x, y)");const e=t.length/2;this.xs=new Float64Array(e),this.ys=new Float64Array(e);for(let n=0;n<e;n++)if(this.xs[n]=t[2*n],this.ys[n]=t[2*n+1],n>0&&this.xs[n]<=this.xs[n-1])throw new Error("Curve: x precisa crescer")}eval(t){const{xs:e,ys:n}=this,i=e.length;if(t<=e[0])return n[0];if(t>=e[i-1])return n[i-1];let s=0,a=i-1;for(;a-s>1;){const c=s+a>>1;e[c]<=t?s=c:a=c}const o=(t-e[s])/(e[a]-e[s]);return n[s]+(n[a]-n[s])*o}};const so=0,Ca=1,za=2,gl=[{name:"Asfalto",gripDry:1,gripWetSlick:.42,rollingResistance:.011,deformationDrag:0,roughAmp:.0016,roughWave:3.2,roughFine:4e-4,heatContact:1,drainTime:220,waterHold:1},{name:"Zebra",gripDry:.88,gripWetSlick:.38,rollingResistance:.013,deformationDrag:0,roughAmp:.001,roughWave:1.2,roughFine:3e-4,heatContact:.9,drainTime:25,waterHold:.5},{name:"Grama",gripDry:.55,gripWetSlick:.3,rollingResistance:.025,deformationDrag:.012,roughAmp:.006,roughWave:2,roughFine:.0018,heatContact:.4,drainTime:400,waterHold:1.6},{name:"Brita",gripDry:.52,gripWetSlick:.42,rollingResistance:.045,deformationDrag:.08,roughAmp:.01,roughWave:.9,roughFine:.004,heatContact:.5,drainTime:15,waterHold:.2}];class Ld{height=0;nx=0;ny=1;nz=0;kind=so;water=0;rubber=0;temperature=28;distance=0;lateral=0}class Dd{pen=0;nx=0;nz=0}function ur(r,t,e){const n=gl[r];let i=pc(t/n.roughWave,e/(n.roughWave*.7),101)*n.roughAmp+pc(t/.7,e/.5,202)*n.roughFine;if(r===Ca){const s=t/.6-Math.floor(t/.6);i+=.012+.009*(s<.5?s*2:2-s*2)}return i}function Id(r,t,e,n){const s=(ur(r,t+.05,e)-ur(r,t-.05,e))/.1,a=(ur(r,t,e+.05)-ur(r,t,e-.05))/(2*.05),o=Math.sqrt(a*a+1+s*s);n.nx=-a/o,n.ny=1/o,n.nz=-s/o}class Nd{ambient=26;sun=0;wind=2;rainMmPerHour=0;pressure=101325;humidity=.5;get airDensity(){return this.pressure/(287.05*(this.ambient+273.15))*(1-.0038*this.humidity*Math.max(0,this.ambient-10)/20)}}class Ud{constructor(t,e,n=4,i=12,s=7){this.halfWidth=e,this.cellLen=n,this.cellsL=i,this.length=Math.max(1,t),this.cellsS=Math.max(1,Math.ceil(this.length/n));const a=this.cellsS*i;this.water=new Float64Array(a),this.rubber=new Float64Array(a),this.poca=new Float64Array(a);for(let o=0;o<this.cellsS;o++)for(let c=0;c<i;c++){const l=pc(o*.35,c*.9,s);this.poca[o*i+c]=l>.55?(l-.55)/.45*.004:0}}length;cellsS;water;rubber;poca;trackTemp=28;molhada=!1;acumulado=0;cell(t,e){t=(t%this.length+this.length)%this.length;const n=Math.min(this.cellsS-1,Math.floor(t/this.cellLen)),i=Math.floor((e+this.halfWidth)/(2*this.halfWidth)*this.cellsL);return n*this.cellsL+(i<0?0:i>=this.cellsL?this.cellsL-1:i)}waterAt(t){return this.water[t]}rubberAt(t){return this.rubber[t]}seedRubber(t,e){for(let n=0;n<this.cellsS;n++){const i=t((n+.5)*this.cellLen);for(let s=0;s<this.cellsL;s++){const a=(-this.halfWidth+(s+.5)*2*this.halfWidth/this.cellsL-i)/1.6;this.rubber[n*this.cellsL+s]=e*Math.exp(-a*a)}}}setUniformWater(t){for(let e=0;e<this.water.length;e++)this.water[e]=t+(t>0?this.poca[e]:0);this.molhada=t>0}tireContact(t,e,n,i,s,a){const o=this.cell(t,e);if(this.molhada){const c=2*this.halfWidth/this.cellsL,l=Math.min(1,Math.abs(n)*a*i/(this.cellLen*c));this.water[o]=this.water[o]*(1-.6*l*Math.min(1,i/c*2))}s>0&&(this.rubber[o]=Math.min(1,this.rubber[o]+s*a*2e-9))}step(t,e){const n=t.rainMmPerHour>.1?1:0,i=t.ambient+t.sun*22*(1-.8*n)-n*2;if(this.trackTemp+=(i-this.trackTemp)*Math.min(1,e/600),!this.molhada&&t.rainMmPerHour<=0||(this.acumulado+=e,this.acumulado<.1))return;const s=this.acumulado;this.acumulado=0;const a=t.rainMmPerHour/36e5*s,o=Math.max(0,(this.trackTemp-5)/30)*(.4+.6*t.wind/5)*16e-7*s,c=s/gl[so].drainTime;let l=0;for(let h=0;h<this.water.length;h++){let f=this.water[h]+a;const u=this.poca[h];f>u&&(f-=(f-u)*c),f-=o*(f<u?.6:1),f=f<0?0:f>.012?.012:f,this.water[h]=f,f>l&&(l=f)}this.molhada=l>0}}class Fd{constructor(t){this.d=t;const e=this.n=t.pontos.length/2,[n,i,s,a,o,c]=[0,0,0,0,0,0].map(()=>new Float64Array(e));let l=0,h=0;for(let u=0;u<e;u++)l+=t.pontos[2*u],h+=t.pontos[2*u+1],n[u]=l/100,i[u]=h/100;let f=0;for(let u=0;u<e;u++){const d=u+1===e?0:u+1,p=n[d]-n[u],v=i[d]-i[u],m=Math.hypot(p,v);s[u]=f,c[u]=m,a[u]=p/m,o[u]=v/m,f+=m}this.px=n,this.pz=i,this.s=s,this.tx=a,this.tz=o,this.seg=c,this.length=f,this.passo=f/e,this.ideal=Float64Array.from(t.ideal,u=>u/100),this.kCentro=this.curvatura(new Float64Array(e)),this.kIdeal=this.curvatura(this.ideal),this.zonasDrs=this.acharZonas()}n;length;px;pz;s;tx;tz;seg;ideal;kIdeal;kCentro;passo;zonasDrs;condicoes=null;q={i:0,t:0,s:0,lat:0,tx:0,tz:1};idx(t){const e=this.n;return(t%e+e)%e}curvatura(t){const e=this.n,n=new Float64Array(e),i=new Float64Array(e);for(let o=0;o<e;o++){const[c,l]=this.direita(o);n[o]=this.px[o]+c*t[o],i[o]=this.pz[o]+l*t[o]}const s=new Float64Array(e);for(let o=0;o<e;o++){const c=this.idx(o-5),l=this.idx(o+5),h=n[o]-n[c],f=i[o]-i[c],u=n[l]-n[o],d=i[l]-i[o],p=Math.hypot(h,f)*Math.hypot(u,d)*Math.hypot(n[l]-n[c],i[l]-i[c]);s[o]=p>1e-9?2*(f*u-h*d)/p:0}const a=new Float64Array(e);for(let o=0;o<e;o++){let c=0;for(let l=-3;l<=3;l++)c+=s[this.idx(o+l)];a[o]=c/7}return a}direita(t){const e=this.idx(t-2),n=this.idx(t+2),i=this.px[n]-this.px[e],s=this.pz[n]-this.pz[e],a=Math.hypot(i,s)||1;return[s/a,-i/a]}acharZonas(){const t=this.n,e=new Uint8Array(t);for(let s=0;s<t;s++){let a=0;for(let o=-6;o<=6;o++)a=Math.max(a,Math.abs(this.kIdeal[this.idx(s+o)]));e[s]=a<1/350?1:0}let n=0;for(;n<t&&e[n];)n++;if(n>=t)return[];const i=[];for(let s=0;s<t;){if(!e[this.idx(n+s)]){s++;continue}const a=s;for(;s<t&&e[this.idx(n+s)];)s++;const o=this.s[this.idx(n+a)],c=this.volta(this.s[this.idx(n+s-1)]-o);i.push({ini:o,comp:c})}return i.sort((s,a)=>a.comp-s.comp).slice(0,2).filter(s=>s.comp>=300).map(s=>({ini:this.volta(s.ini+80),fim:this.volta(s.ini+s.comp-40)}))}volta(t){const e=this.length;return(t%e+e)%e}naZonaDrs(t){for(const e of this.zonasDrs)if(e.ini<=e.fim?t>=e.ini&&t<=e.fim:t>=e.ini||t<=e.fim)return!0;return!1}indiceEm(t){const e=this.volta(t);let n=0,i=this.n-1;for(;n<i;){const s=n+i+1>>1;this.s[s]<=e?n=s:i=s-1}return n}dist2(t,e,n){const i=e-this.px[t],s=n-this.pz[t];let a=i*this.tx[t]+s*this.tz[t];a=a<0?0:a>this.seg[t]?this.seg[t]:a;const o=i-this.tx[t]*a,c=s-this.tz[t]*a;return o*o+c*c}projetar(t,e,n){const i=this.n;let s=n,a;if(s<0){a=1/0,s=0;for(let p=0;p<i;p+=6){const v=this.dist2(p,t,e);v<a&&(a=v,s=p)}}a=this.dist2(s,t,e);for(let p=0;p<200;p++){const v=s+1===i?0:s+1,m=this.dist2(v,t,e);if(m<a){s=v,a=m;continue}const g=s===0?i-1:s-1,_=this.dist2(g,t,e);if(_<a){s=g,a=_;continue}break}const o=this.q,c=t-this.px[s],l=e-this.pz[s],h=this.tx[s],f=this.tz[s],u=this.seg[s];let d=c*h+l*f;return d=d<0?0:d>u?u:d,o.i=s,o.t=d/u,o.s=this.s[s]+d,o.s>=this.length&&(o.s-=this.length),o.tx=h,o.tz=f,o.lat=c*f-l*h,o}sample(t,e,n,i){const s=this.projetar(t,e,n),a=Math.abs(s.lat),{meia:o,zebra:c}=this.d;i.distance=s.s,i.lateral=s.lat;const l=i.kind=a<=o?so:a<=o+c?Ca:za;i.height=ur(l,s.s,s.lat),Id(l,s.s,s.lat,i),l===Ca?i.height+=.025*Math.sin(Math.PI*At((a-o)/c,0,1)):l===za&&(i.height-=.03);const h=this.condicoes;if(h){const f=h.cell(s.s,s.lat);i.water=h.waterAt(f),i.rubber=l<=Ca?h.rubberAt(f):0,i.temperature=h.trackTemp}else i.water=i.rubber=0,i.temperature=28;return s.i}muro(t,e,n,i){const s=this.projetar(t,e,n);if(i.pen=Math.abs(s.lat)-this.d.muro,i.pen>0){const a=s.lat>0?-1:1;i.nx=s.tz*a,i.nz=-s.tx*a}return s.i}pose(t,e=0){const n=this.indiceEm(t),i=this.volta(t)-this.s[n],[s,a]=this.direita(n);return{x:this.px[n]+this.tx[n]*i+s*e,z:this.pz[n]+this.tz[n]*i+a*e,yaw:Math.atan2(-a,s)}}}const vl=()=>({steer:0,throttle:0,brake:0,handbrake:0,shiftUp:!1,shiftDown:!1});class Ba{constructor(t=1.2,e=.6,n=1){this.minCutoff=t,this.beta=e,this.dCutoff=n}x=0;dx=0;init=!1;static alpha(t,e){return 1/(1+1/(2*Math.PI*t)/e)}filter(t,e){return e<=0?this.x:this.init?(this.dx+=Ba.alpha(this.dCutoff,e)*((t-this.x)/e-this.dx),this.x+=Ba.alpha(this.minCutoff+this.beta*Math.abs(this.dx),e)*(t-this.x),this.x):(this.x=t,this.dx=0,this.init=!0,t)}reset(){this.init=!1}}const hf={abs:!0,tc:!0,esc:!0,brakeAssist:!1,steerAssist:!0,absLevel:5,absGanho:160,absAntecipa:2.5,absCurva:.5,tcLevel:5,tcVelMin:12,escFolga:.06,escCorte:.14,escDeriva:.14,escEntra:.04,escSai:.2,escForca:25e5},Od={abs:!0,tc:!0,esc:!1,brakeAssist:!1,steerAssist:!1,absLevel:7,absGanho:160,absAntecipa:2.5,absCurva:.5,tcLevel:8,tcVelMin:12,escFolga:.06,escCorte:.06,escDeriva:.14,escEntra:0,escSai:0,escForca:4e6},zd=1,Bd=2,kd=4;class Gd{cfg=hf;absScale=new Float64Array([1,1,1,1]);escPressure=new Float64Array(4);torqueCut=0;active=0;absEscala=new Float64Array([1,1,1,1]);absAtivo=[!1,!1,!1,!1];corteTc=0;pedalAnt=0;baAtivo=!1;guinadaRef=0;freioEsc=0;corteEsc=0;brakePedal(t,e){const n=(t-this.pedalAnt)/Math.max(e,1e-6);return this.pedalAnt=t,this.cfg.brakeAssist?(n>6&&t>.35&&(this.baAtivo=!0),t<.2&&(this.baAtivo=!1),this.baAtivo?1:t):t}steer(t,e,n,i,s){if(!this.cfg.steerAssist)return t;const a=t/(1+e/32*(e/32)*.8);if(e<=6)return a;const o=Ps(6,14,e),c=a*n,l=At(c,s-i,s+i);return At((c+(l-c)*o)/n,-1,1)}step(t,e,n){const{cfg:i,absScale:s,escPressure:a}=this;this.active=0,this.torqueCut=0;const o=Math.abs(t.forwardSpeed);for(let f=0;f<4;f++)s[f]=1,a[f]=0;if(i.abs){const f=-(.08+.006*(10-i.absLevel));for(let u=0;u<4;u++){const d=t.slipRatio(u);if(o<2.5||e<.02){this.absAtivo[u]=!1,this.absEscala[u]=1;continue}const p=f*(1-(1-i.absCurva)*ee(Math.abs(t.slipAngle(u))/.1)),v=d-p;!this.absAtivo[u]&&v<0&&(this.absAtivo[u]=!0),this.absAtivo[u]&&(this.absEscala[u]=At(this.absEscala[u]+(v<0?i.absGanho:6)*v*n,.03,1),this.absEscala[u]>=1&&d>p*.3&&(this.absAtivo[u]=!1)),s[u]=v<0?At(this.absEscala[u]+i.absAntecipa*v,.03,1):this.absEscala[u],this.absAtivo[u]&&(this.active|=zd)}}if(i.tc){const f=o<i.tcVelMin?Math.max(o,.5)/i.tcVelMin:1,u=Math.max(0,t.slipRatio(2),t.slipRatio(3))*f,d=.06+.014*(10-i.tcLevel)+(o<1?.12:0),p=u-d;this.corteTc=p>0?Math.min(.95,this.corteTc+p*180*n):Math.max(0,this.corteTc-n*3.5),this.torqueCut=this.corteTc,this.corteTc>.01&&(this.active|=Bd)}let c=0,l=0;if(i.esc&&o>=5){const f=o*t.steerRoad/(t.wheelbase+.0018*o*o);this.guinadaRef+=(f-this.guinadaRef)*Math.min(1,n/.15);const u=this.guinadaRef,d=t.sideSlip,p=Math.abs(t.yawRate-u)-.15*Math.abs(u),v=(Math.abs(d)-i.escDeriva)*3;(Math.abs(t.yawRate)>Math.abs(u)||Math.abs(d)>i.escDeriva)&&(c=ee(Math.max(p-i.escFolga,v)*5),l=ee(Math.max(p-i.escCorte,v)*5))}else this.guinadaRef=0;const h=(f,u)=>{const d=u>f?i.escEntra:i.escSai;return d>0?f+(u-f)*Math.min(1,n/d):u};this.freioEsc=h(this.freioEsc,c),this.corteEsc=h(this.corteEsc,l),this.freioEsc>.004&&(a[t.yawRate>0?0:1]=this.freioEsc*i.escForca,this.active|=kd),this.corteEsc>.004&&(this.torqueCut=Math.max(this.torqueCut,this.corteEsc))}}const Hd=1.2,nh=3.4*qn,ih=1.9*qn;class Vd{constructor(t){this.v=t,t.aoBater=(e,n,i,s,a)=>this.bater({x:e,z:n,nx:i,nz:s,v:a,muro:!0})}asaE=0;asaD=0;asaT=0;assoalho=0;torto=[0,0,0,0];golpes=[];real=!0;bater(t){if(t.v<Hd)return;this.golpes.length<24&&this.golpes.push(t);const e=Math.max(0,-t.nz),n=this.asaE+this.asaD+this.asaT;if(t.z>1.75){const i=Math.max(0,(t.v-2.4)/6.5)*(.55+.45*e),s=Math.abs(t.x)<.3,a=t.v>9?.75:.2;this.asaE=ee(this.asaE+i*(s||t.x<0?1:a)),this.asaD=ee(this.asaD+i*(s||t.x>0?1:a)),this.asaE>.82&&(this.asaE=1),this.asaD>.82&&(this.asaD=1)}t.z<-2&&(this.asaT=ee(this.asaT+Math.max(0,(t.v-4.5)/9)),this.asaT>.82&&(this.asaT=1)),this.assoalho=ee(this.assoalho+(Math.abs(t.z)<1.75?Math.max(0,(t.v-3.5)/15):Math.max(0,(t.v-7)/32))),this.v.corners.forEach((i,s)=>{const a=t.x-i.mx,o=t.z-i.mz,c=Math.hypot(a,o),l=ee((t.v-4)/15)*ee(1.45-c);if(l<=0)return;const h=s<2?nh:ih,f=Math.abs(t.nx)>.4?Math.sign(t.nx)*(o>=-.05?1:-1):Math.sign(i.mx);this.torto[s]=At(this.torto[s]+f*l*h,-h,h)}),(this.asaE+this.asaD+this.asaT!==n||t.v>3.5)&&this.aplicar()}aplicar(){const t=this.real?1:0,e=(this.asaE+this.asaD)/2,{v:n}=this;n.danoF=1-t*(.42*e+.16*this.assoalho),n.danoR=1-t*(.32*this.asaT+.18*this.assoalho);const i=s=>s<1?s*.07:-.02;n.danoCd=1+t*(i(this.asaE)+i(this.asaD)+(this.asaT<1?this.asaT*.06:-.16)+.05*this.assoalho),n.corners.forEach((s,a)=>{s.desvio=t*this.torto[a],s.tombo=t*Math.abs(this.torto[a])*.8})}get total(){return Math.max(this.asaE,this.asaD,this.asaT,this.assoalho*.8,this.suspensao)}get suspensao(){return Math.max(...this.torto.map((t,e)=>Math.abs(t)/(e<2?nh:ih)))}get conserto(){const t=Math.max(this.asaE,this.asaD);return Math.min(8,1.5+(t>.1?2:0)+(this.asaT>.1?2:0)+(this.suspensao>.08?2.5:0)+this.assoalho*1.5)}consertar(){this.asaE=this.asaD=this.asaT=this.assoalho=0,this.torto.fill(0),this.golpes=[],this.aplicar()}}const $r={name:"Médio",muX:1.62,muY:1.55,loadSensitivity:.11,stiffX:34,stiffY:29,camberStiff:.08,slideDrop:.28,slideVRef:8,tempOpt:92,tempWindow:32,tempLoss:.16,tempFloor:.7,treadDepth:.003,grooveDepth:0,wearRate:1,wetFactor:1,hysteresis:1},uf={Macio:{...$r,name:"Macio",muX:1.72,muY:1.64,stiffX:33,stiffY:28,tempOpt:88,tempWindow:26,wearRate:1.9,slideDrop:.3},Médio:$r,Duro:{...$r,name:"Duro",muX:1.53,muY:1.47,stiffX:36,stiffY:31,tempOpt:100,tempWindow:36,wearRate:.55,slideDrop:.26},Chuva:{...$r,name:"Chuva",muX:1.38,muY:1.32,stiffX:24,stiffY:20,tempOpt:55,tempWindow:26,treadDepth:.008,grooveDepth:.0035,wearRate:2.6,wetFactor:.38,slideDrop:.18,hysteresis:1.3}},ff={escala:1},Gi={wi:0,wm:0,wo:0};class Wd{kappaT=0;tanAlphaT=0;fx=0;fy=0;fz=0;mz=0;slipRatio=0;slipAngle=0;mu=0;slideSpeed=0;slidePower=0;contactFz=0;aquaplane=0;saturated=!1;tInner=30;tMid=30;tOuter=30;tCarcass=30;tGas=30;pressureCold=14e4;pressure=14e4;tread=0;treadFraction=1;get surfaceMean(){return(this.tInner+this.tMid+this.tOuter)/3}reset(t,e){this.kappaT=this.tanAlphaT=0,this.tInner=this.tMid=this.tOuter=this.tCarcass=this.tGas=e,this.tread=t.compound.treadDepth,this.treadFraction=1,this.pressure=this.pressureCold}weights(t,e){const n=At(-t/(4*qn),-1,1),i=At(this.pressure/e.pressureOptHot-1,-.5,.5),s=Math.max(.1,1+.6*n-.4*i),a=Math.max(.1,1-.6*n-.4*i),o=Math.max(.1,1+.8*i),c=s+o+a;Gi.wi=s/c,Gi.wm=o/c,Gi.wo=a/c}compute(t,e,n,i,s,a,o,c,l,h){const f=t.compound,u=Math.max(0,e),d=Math.abs(n),p=s*t.radius-n;if(this.kappaT=At((this.kappaT+h*p/t.relaxX)/(1+h*d/t.relaxX),-1.5,1.5),this.tanAlphaT=At((this.tanAlphaT+h*i/t.relaxY)/(1+h*d/t.relaxY),-3,3),this.slipRatio=d>.5?p/d:this.kappaT,this.slipAngle=d>.5?Math.atan2(i,d):Math.atan(this.tanAlphaT),u<=1){this.fx=this.fy=this.mz=this.fz=this.contactFz=this.mu=this.slideSpeed=this.slidePower=this.aquaplane=0,this.saturated=!1;return}const v=Math.max(.6,1-f.loadSensitivity*(u/t.loadNominal-1));this.weights(o,t);const g=(.75*(Gi.wi*this.tInner+Gi.wm*this.tMid+Gi.wo*this.tOuter)+.25*this.tCarcass-f.tempOpt)/f.tempWindow,_=Math.max(f.tempFloor,1-f.tempLoss*g*g),y=this.pressure/t.pressureOptHot-1,M=Math.max(.75,1-.45*y*y-(y<0?.05*-y:0)),b=o-t.camberOpt,S=Math.max(.8,1-t.camberLoss*b*b),x=df(this.treadFraction);let w=u;if(this.aquaplane=0,l>0){let qt=f.grooveDepth*Math.max(0,(this.tread-(f.treadDepth-f.grooveDepth))/Math.max(1e-9,f.grooveDepth));qt=Math.max(0,Math.min(f.grooveDepth,qt));const it=Math.max(0,l-qt*.8),Q=6.36*Math.sqrt(Math.max(50,this.pressure/1e3))/3.6*(1+2.5*qt/Math.max(l,1e-4)*.3);this.aquaplane=Ps(6e-4,.003,it)*Ps(.8*Q,1.15*Q,d),w=u*(1-.92*this.aquaplane)}this.contactFz=w;const R=c*v*_*M*S*x,A=Math.sqrt(p*p+i*i),P=A/f.slideVRef,D=1-f.slideDrop*(1-Math.exp(-P*P)),B=f.muX*R*D,L=f.muY*R*D;this.mu=Math.sqrt(B*L);const k=Math.pow(Math.max(.05,u/t.loadNominal),-.15),V=f.stiffX*w*k*(1+.15*y),F=f.stiffY*w*k*(1+.3*y),tt=f.camberStiff*f.stiffY*w,G=V*this.kappaT,$=F*this.tanAlphaT-tt*a,Y=B*w,ot=L*w,gt=G/Math.max(Y,1e-6),X=$/Math.max(ot,1e-6),rt=Math.sqrt(gt*gt+X*X),Tt=rt<3?rt-rt*rt/3+rt*rt*rt/27:1;this.saturated=rt>=3;let Lt=rt>1e-9?Tt*gt/rt*Y:0,yt=rt>1e-9?-(Tt*X/rt)*ot:0;const Ot=1-Ps(.5,3,d);if(Ot>0){const qt=u/Ai,it=F/Math.max(t.relaxY,.05),Q=V/Math.max(t.relaxX,.03);yt=At(yt-i*.5*Math.sqrt(it*qt)*Ot,-ot,ot),Lt=At(Lt+p*.5*Math.sqrt(Q*qt)*Ot,-Y,Y)}this.fx=Lt,this.fy=yt;const ge=At(.035+.5*u/((Math.max(0,this.pressure)+4e4)*t.width),.03,.12),Bt=Math.min(1,rt/3),Zt=ge/3*(1-Bt)*(1-Bt)*(1-Bt)/Math.max(1-Bt*.5,.2);this.mz=-Zt*yt,this.fz=u,this.slideSpeed=A,this.slidePower=Math.abs(Lt*p)+Math.abs(yt*i)}thermal(t,e,n,i,s,a,o,c,l,h){const f=t.compound;this.weights(e,t);const{wi:u,wm:d,wo:p}=Gi,v=this.fz>1?1:0,m=t.mass*.22*1800/3,g=t.mass*.5*1500,_=.09*1005*(t.radius/.3)*(t.radius/.3),y=this.slidePower*.7,M=c*.6*f.hysteresis,b=2*Math.PI*t.radius*t.width/3,S=12+5.5*Math.pow(Math.max(0,s),.8),x=a>2e-4,w=S*b*(x?1+40*Math.min(1,a/.002):1)*.6,R=900*o*v*(t.width*.14)*(x?3:1),A=25*.33,P=this.tCarcass,D=h/m;this.tInner+=(y*u-w*(this.tInner-i)-R*u*(this.tInner-n)-A*(this.tInner-P))*D,this.tMid+=(y*d-w*(this.tMid-i)-R*d*(this.tMid-n)-A*(this.tMid-P))*D,this.tOuter+=(y*p-w*(this.tOuter-i)-R*p*(this.tOuter-n)-A*(this.tOuter-P))*D;const B=6*D,L=this.tMid;this.tMid+=B*(this.tInner-L+(this.tOuter-L)),this.tInner+=B*(L-this.tInner),this.tOuter+=B*(L-this.tOuter);const k=M+25*(this.surfaceMean-P)-18*(P-this.tGas)-4*(P-i)+l*.15;this.tCarcass+=k/g*h;const V=18*(this.tCarcass-this.tGas)-2.5*(this.tGas-i)*(1+s/30)+l*.05;this.tGas+=V/_*h,this.pressure=(this.pressureCold+101325)*(this.tGas+273.15)/293.15-101325}wear(t,e){const n=t.compound,i=this.surfaceMean,s=1+Math.max(0,(i-n.tempOpt-n.tempWindow*.5)/n.tempWindow)*2.5,a=i<n.tempOpt-n.tempWindow?1.4:1;this.tread=Math.max(0,this.tread-this.slidePower*3e-10*ff.escala*n.wearRate*s*a*e),this.treadFraction=n.treadDepth>0?this.tread/n.treadDepth:0}}function df(r){const t=r<.3?.12*((.3-r)/.3)**2:0;return Math.max(.72,1-.1*Math.pow(Math.max(0,1-r),1.4)-t)}const mo=100,go=420,qd={curva:.9,freada:.92};class Pa{constructor(t,e,n,i=1,s=qd){this.pista=t,this.mu=e,this.ajuste=s,this.ritmo=i;const a=n.aeroP,o=n.cfg.massDry+n.fuel;this.aeroK=.5*1.19*(a.clA+a.wingFront*a.frontClPerStep+a.wingRear*a.rearClPerStep)/o,this.arrastoK=.5*1.19*(a.cdA+a.wingFront*a.frontCdPerStep+a.wingRear*a.rearCdPerStep)/o}latAlvo=0;mistura=0;tetoVel=1/0;grip=1;aero=1;ritmo;fora=!1;olhar=.38;alvoV=0;perfil=new Float64Array(go);iPerfil=0;passos=0;dica=-1;aeroK;arrastoK;lateral(t){const e=this.pista.ideal[t];if(this.mistura===0)return e;const n=this.pista.d.meia-1.15;return At(e+(this.latAlvo-e)*this.mistura,-n,n)}curvatura(t){const e=Math.abs(this.pista.kIdeal[t]);if(this.mistura===0)return e;const n=this.pista.kCentro[t],i=Math.abs(n/Math.max(.3,1-n*this.latAlvo));return Math.max(e*(1-this.mistura),e+(i-e)*this.mistura)}planejar(t){const{pista:e,perfil:n}=this,i=e.n,s=this.mu*this.grip*this.ritmo,a=this.aeroK*this.aero,o=s*this.ajuste.curva,c=s*this.ajuste.freada;this.iPerfil=t;let l=mo;for(let h=go-1;h>=0;h--){const f=t+h>=i?t+h-i:t+h,u=this.curvatura(f),d=u-o*a,p=u>1e-5&&d>1e-6?Math.min(mo,Math.sqrt(o*Ai/d)):mo,v=l*l,m=Ai+a*v,g=Math.min(1,v*u/(o*m)),_=c*m*Math.sqrt(Math.max(.04,1-g*g))+this.arrastoK*v;l=Math.min(p,Math.sqrt(v+2*_*e.seg[f])),n[h]=l}}vPerfil(t){const e=this.pista.n,n=t-this.iPerfil;return this.perfil[Math.min(go-1,n<0?n+e:n)]}prever(t){this.planejar(t)}limiteEm(t){return this.vPerfil(t)}comando(t,e){const{pista:n}=this,i=n.projetar(t.x,t.z,this.dica),s=this.dica=i.i,a=Math.max(0,t.forwardSpeed);this.fora=Math.abs(i.lat)>n.d.meia+n.d.zebra-.8,this.passos++%8===0&&this.planejar(s);const o=At(5+this.olhar*a,7,90),c=n.idx(s+Math.max(2,Math.round(o/n.passo))),l=this.lateral(c),h=n.px[c]+n.tz[c]*l-t.x,f=n.pz[c]-n.tx[c]*l-t.z,u=h*t.rx+f*t.rz,d=Math.max(.1,h*t.fx+f*t.fz),p=2*u/(u*u+d*d);let v=Math.atan(t.cfg.wheelbase*p)+p*a*a*.0012+(p*a-t.yawRate)*.05;if(a>8){const R=t.rumoDianteiro;v=At(v,R-.115,R+.115)}e.steer=At(v/t.cfg.maxRoadWheel,-1,1);const m=n.idx(s+Math.round(a*.1/n.passo));let g=Math.min(this.vPerfil(m),this.vPerfil(s)+1.5,this.tetoVel);this.fora&&(g=Math.min(g,25)),this.alvoV=g;const _=g-a,y=Math.min(1,Math.abs(t.accLat)/(this.mu*this.grip*.95*(Ai+this.aeroK*this.aero*a*a))),M=Math.sqrt(Math.max(0,1-y*y)),b=a<60?Math.min(1,.22+1.15*M+a/60*.35):1,S=Math.abs(t.sideSlip),x=a>12?1-At((S-.055)/.07,0,.9):1;e.throttle=_>-.4?At(.25+_*.5,0,this.fora?.4:b)*x:0;const w=a>12?Math.max(.12,M):1;e.brake=_<-.4?At((-_-.4)*.35,0,w):0,e.handbrake=0,e.shiftUp=e.shiftDown=!1}}function Xd(r){let t=1;for(let e=0;e<4;e+=2){let n=0;for(let i=e;i<e+2;i++){const s=r.corners[i],a=s.tireP.compound,o=(s.tire.surfaceMean-a.tempOpt)/a.tempWindow;n+=Math.max(a.tempFloor,1-a.tempLoss*o*o)*df(s.tire.treadFraction)}t=Math.min(t,n/2)}return At(t,.6,1)}const ka=0,Ga=1,vr=2,Yd=[{torque:.92,curva:1.35,deploy:.3,harvest:1,turbo:1,fuel:.88,heat:.85},{torque:.97,curva:1.8,deploy:.65,harvest:.8,turbo:1,fuel:1,heat:1},{torque:1,curva:2.6,deploy:1,harvest:.5,turbo:.2,fuel:1.09,heat:1.18}];class Kd{constructor(t){this.p=t,this.omega=ml(t.idleRpm),this.ersEnergy=t.ersCapacity}omega;throttleEff=0;torque=0;coolant=70;fuelRate=0;power=0;running=!0;limiterCut=!1;ersEnergy;ersTorque=0;ersDeploy=!0;mode=Ga;coolingFactor=1;semCombustivel=!1;get rpm(){return dc(this.omega)}get mapa(){return Yd[this.mode]}calcTorque(t,e,n){const i=this.p,s=this.rpm;if(!this.running)return this.throttleEff=0,this.torque=-i.friction.eval(s)*lf(this.omega,5);s>i.limiterRpm?this.limiterCut=!0:s<i.limiterRpm-i.limiterHyst&&(this.limiterCut=!1);let a=Math.max(t,ee((i.idleRpm-s)/400)*.18);(this.limiterCut||this.semCombustivel)&&(a=0),a*=1-ee(e),this.throttleEff=a;const o=this.coolant>i.overheat?Math.max(.6,1-(this.coolant-i.overheat)*.03):1,c=this.mapa,l=1-Math.pow(1-a,c.curva);if(this.torque=i.fullLoad.eval(s)*o*c.torque*l-i.friction.eval(s)*(1-.35*l),this.ersTorque=0,i.ersKw>0){const h=Math.max(this.omega,150);if(this.ersDeploy&&a>.9&&!this.limiterCut&&this.ersEnergy>0&&c.deploy>0){const f=i.ersKw*c.deploy;this.ersTorque=f/h,this.ersEnergy=Math.max(0,this.ersEnergy-f*n)}else t<.05&&s>i.idleRpm+800&&this.ersEnergy<i.ersCapacity&&(this.ersTorque=-i.ersHarvestKw*c.harvest/h,this.ersEnergy=Math.min(i.ersCapacity,this.ersEnergy+i.ersHarvestKw*c.harvest*.85*n));a>.9&&!this.limiterCut&&(this.ersEnergy=Math.min(i.ersCapacity,this.ersEnergy+i.ersTurboKw*c.turbo*n)),this.torque+=this.ersTorque}return s<i.stallRpm&&t<.05&&(this.running=!1),this.torque}thermal(t,e,n){const i=this.p,s=this.mapa;this.power=Math.max(0,(this.torque-this.ersTorque)*this.omega);const a=this.throttleEff>.01&&this.running?Math.max(this.power,4e3*this.throttleEff)/.33:0;this.fuelRate=a*.33*i.bsfc*s.fuel;const o=a*i.coolantHeatFrac*s.heat+(this.running?2500:0),c=Ps(i.thermostat-4,i.thermostat+6,this.coolant),l=(i.radiatorBase+i.radiatorPerMs*Math.max(0,t)*this.coolingFactor)*(.05+.95*c);this.coolant+=(o-l*(this.coolant-e))/i.coolantCap*n}}class $d{constructor(t,e,n,i){this.engine=t,this.gb=e,this.diff=n,this.wheelInertia=i}gear=1;gearTarget=1;shiftTimer=0;clutchTorque=0;clutchEngage=1;declutchRequest=!1;auto=!1;wL=0;wR=0;rodaOmega=0;desdeTroca=1;ratio(t){return t>0?this.gb.ratios[t-1]*this.gb.finalDrive:t<0?-this.gb.reverse*this.gb.finalDrive:0}get shifting(){return this.shiftTimer>0}reset(){this.gear=this.gearTarget=1,this.shiftTimer=0}requestShift(t){if(this.shifting)return;const e=At(this.gear+t,-1,this.gb.ratios.length);e!==this.gear&&(this.gearTarget=e,this.shiftTimer=this.gb.shiftTime)}step(t,e,n,i,s){const{engine:a,gb:o}=this,c=this.wheelInertia;this.rodaOmega=.5*(this.wL+this.wR),this.desdeTroca+=s,this.shiftTimer>0&&(this.shiftTimer-=s,this.shiftTimer<=0&&(this.gear=this.gearTarget,this.desdeTroca=0));const l=this.ratio(this.gear),h=this.gear!==0&&this.shiftTimer<=0;let f=1;if(h){const b=a.p,S=dc(Math.abs(this.rodaOmega*l)),x=b.limiterRpm-b.idleRpm,w=b.idleRpm+Math.max(2600,x*.45)*t,R=ee((S-b.idleRpm*.8)/Math.max(300,w-b.idleRpm*.8)),A=Math.max(b.idleRpm*1.05,w*.85),P=ee((a.rpm-A)/Math.max(1800,x*.2));f=Math.max(R,P*(.35+.65*t)),t<.05&&S<b.idleRpm*1.05&&(f=Math.min(f,R)),this.declutchRequest&&t<.05&&(f=0)}this.clutchEngage=h?f:0;const u=a.calcTorque(t,e,s),d=a.p.inertia,p=a.omega+u*s/d;let v=0;if(h&&this.clutchEngage>.001){const b=.5/c*l*l,S=(p-this.rodaOmega*l)/(s*(1/d+b)),x=o.clutchCapacity*this.clutchEngage;v=At(S,-x,x)}this.clutchTorque=v,a.omega=At(p-v*s/d,0,ml(a.p.maxRpm));const m=this.rodaOmega;let g=v*l;g-=((1-o.efficiency)*Math.abs(g)+o.spinLoss*Math.abs(m))*lf(m,.5),this.wL+=.5*g*s/c,this.wR+=.5*g*s/c;const _=(this.wL-this.wR)/(s*(2/c)),y=this.diff.preload+(g>=0?this.diff.rampPower:this.diff.rampCoast)*Math.abs(g),M=At(_,-y,y);this.wL-=M*s/c,this.wR+=M*s/c,a.thermal(n,i,s)}autoShift(t,e){if(!this.auto||this.shifting||this.gear<=0||this.desdeTroca<.45)return;const{gb:n,engine:i}=this,s=Math.max(dc(Math.abs(this.rodaOmega)*this.ratio(this.gear)),this.clutchEngage>.9?i.rpm:0);if(s>nn(n.autoUpRpm*.68,n.autoUpRpm,t)&&this.gear<n.ratios.length&&t>.1){this.requestShift(1);return}s<nn(n.autoDownRpm*.7,n.autoDownRpm,Math.max(t,e))&&this.gear>1&&s*this.ratio(this.gear-1)/this.ratio(this.gear)<i.p.limiterRpm-300&&this.requestShift(-1)}}class Zd{pressure=0;disc=60;pad=50;torque(t,e){const n=t.padMu.eval(.6*this.pad+.4*this.disc);return this.pressure*(e?t.caliperAreaF:t.caliperAreaR)*2*n*(e?t.radiusF:t.radiusR)}thermal(t,e,n,i,s,a,o){const c=(e?t.discMassF:t.discMassR)*460,l=(10+3.2*Math.max(0,i)*t.coolingDuct*a)*t.discArea,h=this.disc+273.15,f=s+273.15,u=.62*567e-10*t.discArea*2*(h*h*h*h-f*f*f*f),d=3*(this.disc-this.pad),p=n*.88-l*(this.disc-s)-u-d,v=n*.12+d-1.2*(this.pad-s);this.disc+=p/c*o,this.pad+=v/(.35*1100)*o}}function sh(r,t,e){const n=Math.max(r,0);let i=1+e.heightGain*(t-n)/t;return n<e.minHeight&&(i*=.6+.4*n/e.minHeight),At(i,.4,1.5)}const Jd={massDry:798,cgHeight:.27,wheelbase:3.6,weightFront:.45,trackF:1.6,trackR:1.55,inertiaPitch:1100,inertiaYaw:1150,inertiaRoll:240,suspF:{spring:35e4,bump:8300,rebound:15e3,bumpFast:3500,reboundFast:7e3,knee:.08,travel:.05,bumpStopGap:.008,bumpStopRate:25e5,antiRoll:16e4,camberGain:-.3*qn/.01,rollCenter:.03,staticFraction:.3,unsprungMass:22,wheelInertia:.95},suspR:{spring:3e5,bump:7800,rebound:14e3,bumpFast:3300,reboundFast:6600,knee:.08,travel:.05,bumpStopGap:.008,bumpStopRate:25e5,antiRoll:9e4,camberGain:-.25*qn/.01,rollCenter:.06,staticFraction:.3,unsprungMass:24,wheelInertia:.95},tireF:{radius:.36,width:.305,loadNominal:3500,radialStiff:3e5,radialDamp:450,relaxX:.12,relaxY:.36,pressureOptHot:165e3,mass:10,camberOpt:-.9*qn,camberLoss:12},tireR:{radius:.36,width:.405,loadNominal:4500,radialStiff:32e4,radialDamp:450,relaxX:.12,relaxY:.42,pressureOptHot:16e4,mass:12,camberOpt:-.9*qn,camberLoss:12},maxRoadWheel:20*qn,steeringWheelLock:360,ackermann:.1,rackSpeed:2.4,engine:{fullLoad:new po(4e3,250,6e3,345,8e3,450,9e3,495,1e4,530,10500,540,11e3,540,11500,525,12e3,502,12500,472,13e3,440),friction:new po(0,15,4e3,30,8e3,55,12e3,85,15e3,105),inertia:.06,idleRpm:4e3,limiterRpm:12600,limiterHyst:200,stallRpm:2500,maxRpm:15e3,bsfc:230/36e8,coolantHeatFrac:.22,coolantCap:26e3,radiatorBase:400,radiatorPerMs:170,thermostat:105,overheat:128,ersKw:12e4,ersHarvestKw:12e4,ersTurboKw:48e3,ersCapacity:4e6},gearbox:{ratios:[3.79,2.78,2.29,1.97,1.74,1.56,1.39,1.2],reverse:3.5,finalDrive:4,efficiency:.96,spinLoss:.05,shiftTime:.03,clutchCapacity:1100,autoUpRpm:12200,autoDownRpm:8e3},diffR:{preload:60,rampPower:.5,rampCoast:.35},brakes:{pedalForce:1300,pedalRatio:3.2,masterArea:314e-6,caliperAreaF:.0038,caliperAreaR:.0022,radiusF:.14,radiusR:.13,bias:.57,padMu:new po(20,.18,150,.3,300,.46,450,.56,700,.6,950,.58,1100,.5,1300,.38),discMassF:1.4,discMassR:1.1,discArea:.09,coolingDuct:2.2,handbrakeTorque:1400,hydraulicLag:.025},aero:{cdA:1.06,clA:3.55,balance:.4,wingRear:5,wingFront:5,rearClPerStep:.18,rearCdPerStep:.036,frontClPerStep:.07,frontCdPerStep:.008,refHeightF:.03,refHeightR:.07,heightGain:.4,minHeight:.01,dragHeight:.35},fuelCapacity:148,fuelDensity:.745,halfWidth:1,front:2.6,rear:2.8,floorBelowCg:.24,restitutionWall:.25,frictionWall:.45},Hi={pressureF:115e3,pressureR:11e4,camberF:-3.5,camberR:-2,toeF:0,toeR:.1,brakeDuct:1};class Qd{constructor(t,e,n){this.index=t,this.susp=e,this.tireP=n}tire=new Wd;brake=new Zd;mx=0;my=0;mz=0;preload=0;camber=0;toe=0;desvio=0;tombo=0;comp=0;wheelVelUp=0;omega=0;spin=0;steer=0;fz=0;kind=0;water=0;height=0;hint=-1;cpx=0;cpy=0;cpz=0;camberInward=0;rx=0;ry=0;rz=0;vmx=0;vmy=0;vmz=0;compRate=0;force=0;get front(){return this.index<2}get left(){return this.index%2===0}}const We=new Ld,vo=new Dd,jd={airDensity:1.2,ambient:24};class tp{cfg=Jd;corners;drivetrain;assists=new Gd;compound="Médio";aeroP;brakeBias;x=0;y=0;z=0;vx=0;vy=0;vz=0;wx=0;wy=0;wz=0;qw=1;qx=0;qy=0;qz=0;rx=1;ry=0;rz=0;ux=0;uy=1;uz=0;fx=0;fy=0;fz=1;wakeDrag=1;wakeDownF=1;wakeDownR=1;danoF=1;danoR=1;danoCd=1;aoBater=null;sprungMass=1;fuel=0;ix=1;iy=1;iz=1;accLong=0;accLat=0;accUp=0;downF=0;downR=0;cdA=0;steerRoad=0;throttleApplied=0;brakeApplied=0;bottoming=!1;wallHit=!1;lastImpact=0;time=0;pvx=0;pvy=0;pvz=0;t=new Float64Array(3);constructor(t="Médio",e=60){const n=this.cfg;this.compound=t,this.aeroP={...n.aero},this.brakeBias=n.brakes.bias;const i=uf[t];this.corners=[0,1,2,3].map(h=>new Qd(h,h<2?n.suspF:n.suspR,{...h<2?n.tireF:n.tireR,compound:i})),this.drivetrain=new $d(new Kd(n.engine),n.gearbox,n.diffR,n.suspR.wheelInertia),this.fuel=At(e,0,n.fuelCapacity)*n.fuelDensity;const s=2*n.suspF.unsprungMass+2*n.suspR.unsprungMass;this.sprungMass=n.massDry+this.fuel-s;const a=n.wheelbase*(1-n.weightFront),o=n.wheelbase*n.weightFront,c=n.massDry+n.fuelCapacity*.5*n.fuelDensity-s;for(const h of this.corners){const f=(h.front?n.trackF:n.trackR)/2,u=c*Ai*(h.front?n.weightFront:1-n.weightFront)/2,d=(u+h.susp.unsprungMass*Ai)/h.tireP.radialStiff,p=h.susp.travel*h.susp.staticFraction;h.mx=h.left?-f:f,h.my=h.tireP.radius-d-n.cgHeight+(h.susp.travel-p),h.mz=h.front?a:-o,h.preload=u/h.susp.spring-p,h.camber=(h.front?Hi.camberF:Hi.camberR)*qn,h.toe=(h.front?Hi.toeF:Hi.toeR)*qn,h.tire.pressureCold=h.front?Hi.pressureF:Hi.pressureR}const l=this.sprungMass/Math.max(1,n.massDry-s);this.ix=n.inertiaPitch*l,this.iy=n.inertiaYaw*l,this.iz=n.inertiaRoll*l}get forwardSpeed(){return this.vx*this.fx+this.vy*this.fy+this.vz*this.fz}get speed(){return Math.sqrt(this.vx*this.vx+this.vy*this.vy+this.vz*this.vz)}get yawRate(){return this.wx*this.ux+this.wy*this.uy+this.wz*this.uz}get sideSlip(){const t=this.forwardSpeed;return Math.abs(t)<3?0:Math.atan2(this.vx*this.rx+this.vy*this.ry+this.vz*this.rz,Math.abs(t))}get wheelbase(){return this.cfg.wheelbase}get rumoDianteiro(){const t=Math.max(3,Math.abs(this.forwardSpeed)),e=this.vx*this.rx+this.vy*this.ry+this.vz*this.rz;return Math.atan2(e+this.yawRate*this.cfg.wheelbase*(1-this.cfg.weightFront),t)}slipRatio(t){return this.corners[t].tire.slipRatio}slipAngle(t){return this.corners[t].tire.slipAngle}get litros(){return this.fuel/this.cfg.fuelDensity}get yaw(){return Math.atan2(this.fx,this.fz)}base(){const{qw:t,qx:e,qy:n,qz:i}=this;this.rx=1-2*(n*n+i*i),this.ry=2*(e*n+t*i),this.rz=2*(e*i-t*n),this.ux=2*(e*n-t*i),this.uy=1-2*(e*e+i*i),this.uz=2*(n*i+t*e),this.fx=2*(e*i+t*n),this.fy=2*(n*i-t*e),this.fz=1-2*(e*e+n*n)}place(t,e,n,i,s,a=!0){this.qw=Math.cos(n/2),this.qx=this.qz=0,this.qy=Math.sin(n/2),this.base(),this.x=t,this.y=this.cfg.cgHeight+.05,this.z=e,this.vx=this.vy=this.vz=this.wx=this.wy=this.wz=this.pvx=this.pvy=this.pvz=0;for(const c of this.corners)c.comp=c.susp.travel*c.susp.staticFraction,c.wheelVelUp=0,c.omega=0,a?c.tire.reset(c.tireP,i):c.tire.kappaT=c.tire.tanAlphaT=0,c.brake.disc=c.brake.pad=s,c.brake.pressure=0,c.hint=-1;this.steerRoad=0;const o=this.drivetrain.engine;o.omega=ml(o.p.idleRpm),o.running=!0,a&&(o.coolant=80),this.drivetrain.reset()}lancar(t){this.vx=this.fx*t,this.vy=this.fy*t,this.vz=this.fz*t;for(const e of this.corners)e.omega=t/e.tireP.radius}invInertia(t,e,n){const i=(t*this.rx+e*this.ry+n*this.rz)/this.ix,s=(t*this.ux+e*this.uy+n*this.uz)/this.iy,a=(t*this.fx+e*this.fy+n*this.fz)/this.iz;this.t[0]=this.rx*i+this.ux*s+this.fx*a,this.t[1]=this.ry*i+this.uy*s+this.fy*a,this.t[2]=this.rz*i+this.uz*s+this.fz*a}applyImpulse(t,e,n,i,s,a){const o=1/this.sprungMass;this.vx+=i*o,this.vy+=s*o,this.vz+=a*o,this.invInertia(e*a-n*s,n*i-t*a,t*s-e*i),this.wx+=this.t[0],this.wy+=this.t[1],this.wz+=this.t[2]}effMass(t,e,n,i,s,a){this.invInertia(e*a-n*s,n*i-t*a,t*s-e*i);const[o,c,l]=[this.t[0],this.t[1],this.t[2]];return 1/(1/this.sprungMass+(c*n-l*e)*i+(l*t-o*n)*s+(o*e-c*t)*a)}step(t,e,n,i,s){this.time+=s;const a=this.cfg,o=this.corners,{rx:c,ry:l,rz:h,ux:f,uy:u,uz:d,fx:p,fy:v,fz:m}=this;let g=0,_=-Ai*this.sprungMass,y=0,M=0,b=0,S=0;const x=i??jd,w=x.airDensity,R=x.ambient,A=this.assists,P=this.forwardSpeed,D=this.speed,B=A.brakePedal(ee(t.brake),s),L=o[0].tireP.compound,k=1.95*L.muY/L.stiffY,V=A.steer(At(t.steer,-1,1),Math.abs(P),a.maxRoadWheel,k,this.rumoDianteiro);this.steerRoad=Ci(this.steerRoad,V*a.maxRoadWheel,a.rackSpeed*s),this.throttleApplied=ee(t.throttle),this.brakeApplied=B,A.step(this,B,s);for(let Q=0;Q<4;Q++){const U=o[Q];U.rx=c*U.mx+f*U.my+p*U.mz,U.ry=l*U.mx+u*U.my+v*U.mz,U.rz=h*U.mx+d*U.my+m*U.mz,U.vmx=this.vx+this.wy*U.rz-this.wz*U.ry,U.vmy=this.vy+this.wz*U.rx-this.wx*U.rz,U.vmz=this.vz+this.wx*U.ry-this.wy*U.rx;const pt=U.compRate=U.wheelVelUp-(U.vmx*f+U.vmy*u+U.vmz*d),st=U.susp,Ct=pt>0?pt<st.knee?st.bump*pt:st.bump*st.knee+st.bumpFast*(pt-st.knee):pt>-st.knee?st.rebound*pt:-st.rebound*st.knee+st.reboundFast*(pt+st.knee);let St=0;const Ht=st.travel-st.bumpStopGap;if(U.comp>Ht){const Xt=U.comp-Ht;St=st.bumpStopRate*Xt*(1+Xt/st.bumpStopGap*3)}U.comp<0&&(St=st.bumpStopRate*U.comp*2),U.force=st.spring*(U.comp+U.preload)+Ct+St}for(let Q=0;Q<4;Q+=2){const U=o[Q].susp.antiRoll*(o[Q].comp-o[Q+1].comp);o[Q].force+=U,o[Q+1].force-=U}for(let Q=0;Q<4;Q++){const U=o[Q],pt=U.tireP.radius,st=U.left?1:-1;let Ct=0;if(Q<2&&(Ct=this.steerRoad,Math.abs(Ct)>1e-5)){const H=a.wheelbase/Math.tan(Math.abs(Ct)),W=Ct>0!==U.left,xt=Math.atan(a.wheelbase/(H+(W?-a.trackF/2:a.trackF/2)));Ct=Math.sign(Ct)*nn(Math.abs(Ct),xt,a.ackermann)}Ct+=st*U.toe+U.desvio,U.steer=Ct;const St=Math.cos(Ct),Ht=Math.sin(Ct),Xt=p*St+c*Ht,te=v*St+l*Ht,z=m*St+h*Ht,Me=st*(U.camber+U.susp.camberGain*(U.comp-U.susp.travel*U.susp.staticFraction)-U.tombo),$t=Math.cos(Me),he=Math.sin(Me),vt=(c*St-p*Ht)*$t+f*he,Te=(l*St-v*Ht)*$t+u*he,Gt=(h*St-m*Ht)*$t+d*he,Vt=U.susp.travel-U.comp,C=U.rx-f*Vt,T=U.ry-u*Vt,q=U.rz-d*Vt;U.hint=e.sample(this.x+C,this.z+q,U.hint,We);const at=gl[We.kind];U.kind=We.kind,U.water=We.water,U.height=We.height;const{nx:et,ny:lt,nz:ut}=We,nt=(this.y+T-We.height)*lt,Z=U.tire,_t=Z.pressure/Math.max(1,U.tireP.pressureOptHot),N=pt-nt;let j=0;if(N>0){const H=-((U.vmx+f*U.compRate)*et+(U.vmy+u*U.compRate)*lt+(U.vmz+d*U.compRate)*ut);j=Math.max(0,U.tireP.radialStiff*(.45+.55*At(_t,.4,1.6))*N+U.tireP.radialDamp*H)}U.fz=j;const J=Math.max(Math.min(nt,pt),0),mt=C-et*J,ft=T-lt*J,dt=q-ut*J;U.cpx=this.x+mt,U.cpy=this.y+ft,U.cpz=this.z+dt;const Ut=et*Xt+lt*te+ut*z;let Yt=Xt-et*Ut,ct=te-lt*Ut,Nt=z-ut*Ut;const Jt=Math.sqrt(Yt*Yt+ct*ct+Nt*Nt)||1;Yt/=Jt,ct/=Jt,Nt/=Jt;const bt=lt*Nt-ut*ct,fe=ut*Yt-et*Nt,Ie=et*ct-lt*Yt,ln=this.vx+this.wy*dt-this.wz*ft,Ui=this.vy+this.wz*mt-this.wx*dt,mi=this.vz+this.wx*ft-this.wy*mt,Zs=ln*Yt+Ui*ct+mi*Nt,Xr=ln*bt+Ui*fe+mi*Ie,as=-(vt*et+Te*lt+Gt*ut),kn=U.camberInward=-(U.left?as:-as),os=We.water>0?Ps(5e-5,.0015,We.water):0;let Js=at.gripDry*(1-(1-at.gripWetSlick)*os*U.tireP.compound.wetFactor);Js*=1+We.rubber*(.045-.11*os),Z.compute(U.tireP,j,Zs,Xr,U.omega,as,kn,Js,We.water*at.waterHold,s);let Fi=Yt*Z.fx+bt*Z.fy,Zn=ct*Z.fx+fe*Z.fy,Oi=Nt*Z.fx+Ie*Z.fy;if(at.deformationDrag>0&&j>0){const H=ln*et+Ui*lt+mi*ut,W=ln-et*H,xt=Ui-lt*H,Rt=mi-ut*H,Mt=Math.sqrt(W*W+xt*xt+Rt*Rt);if(Mt>.05){const wt=-j*at.deformationDrag*(1-Math.exp(-Mt/2))/Mt;Fi+=W*wt,Zn+=xt*wt,Oi+=Rt*wt}}g+=Fi,_+=Zn,y+=Oi;const cs=U.susp.rollCenter,gi=mt+et*cs,Yr=ft+lt*cs,Qs=dt+ut*cs;M+=Yr*Oi-Qs*Zn+et*Z.mz,b+=Qs*Fi-gi*Oi+lt*Z.mz,S+=gi*Zn-Yr*Fi+ut*Z.mz;const zi=j*(et*f+lt*u+ut*d),Jn=U.force;U.wheelVelUp+=((zi-Jn)/U.susp.unsprungMass-Ai*u)*s;const js=et*j-f*zi,tr=lt*j-u*zi,ls=ut*j-d*zi;g+=js+f*Jn,_+=tr+u*Jn,y+=ls+d*Jn,M+=ft*ls-dt*tr+(U.ry*d-U.rz*u)*Jn,b+=dt*js-mt*ls+(U.rz*f-U.rx*d)*Jn,S+=mt*tr-ft*js+(U.rx*u-U.ry*f)*Jn;const E=pt-Math.max(0,N)/3,O=at.rollingResistance*(1+.25*(1/Math.max(.4,_t)-1)),K=U.susp.wheelInertia;U.omega=Ci(U.omega-Z.fx*E*s/K,0,O*j*E*s/K),Z.thermal(U.tireP,kn,We.temperature,R,D,We.water,at.heatContact,O*j*Math.abs(Zs),Math.max(0,U.brake.disc-250)*2,s),Z.wear(U.tireP,s),n&&j>0&&n.tireContact(We.distance,We.lateral,Zs,U.tireP.width,Z.slidePower,s)}const F=this.drivetrain,tt=A.absScale,G=tt[0]<.999||tt[1]<.999||tt[2]<.999||tt[3]<.999;F.declutchRequest=G||B>.6&&this.throttleApplied<.05,t.shiftUp&&F.requestShift(1),t.shiftDown&&F.requestShift(-1),F.autoShift(this.throttleApplied,B),F.wL=o[2].omega,F.wR=o[3].omega,F.step(this.throttleApplied,A.torqueCut,D,R,s),o[2].omega=F.wL,o[3].omega=F.wR;const $=a.brakes,Y=B*$.pedalForce*$.pedalRatio/$.masterArea;for(let Q=0;Q<4;Q++){const U=o[Q],pt=Q<2,st=Y*(pt?this.brakeBias:1-this.brakeBias)*tt[Q]+A.escPressure[Q],Ct=st<U.brake.pressure&&tt[Q]<.999?$.hydraulicLag*.2:$.hydraulicLag;U.brake.pressure+=(st-U.brake.pressure)*Math.min(1,s/Ct);let St=U.brake.torque($,pt);pt||(St+=$.handbrakeTorque*ee(t.handbrake));const Ht=U.susp.wheelInertia,Xt=U.omega;U.omega=Ci(Xt,0,St*s/Ht);const te=Math.abs(Xt-U.omega)*Ht/s*Math.abs(U.omega+Xt)*.5;U.brake.thermal($,pt,te,D,R,Hi.brakeDuct,s),U.spin+=U.omega*s}{const Q=this.aeroP,U=.5*w*P*P,pt=(Q.clA*Q.balance+Q.wingFront*Q.frontClPerStep)*sh(this.rideHeight(!0),Q.refHeightF,Q),st=(Q.clA*(1-Q.balance)+Q.wingRear*Q.rearClPerStep)*sh(this.rideHeight(!1),Q.refHeightR,Q);this.cdA=(Q.cdA+Q.wingRear*Q.rearCdPerStep+Q.wingFront*Q.frontCdPerStep)*this.wakeDrag*this.danoCd;const Ct=this.downF=U*pt*this.wakeDownF*this.danoF,St=this.downR=U*st*this.wakeDownR*this.danoR,Ht=a.wheelbase*(1-a.weightFront),Xt=a.wheelbase*a.weightFront;g-=f*(Ct+St),_-=u*(Ct+St),y-=d*(Ct+St);const te=Ht*Ct-Xt*St;if(M+=c*te,b+=l*te,S+=h*te,D>.01){const z=-.5*w*D*this.cdA,Me=this.vx*z,$t=this.vy*z,he=this.vz*z,vt=Q.dragHeight-a.cgHeight;g+=Me,_+=$t,y+=he,M+=(u*he-d*$t)*vt,b+=(d*Me-f*he)*vt,S+=(f*$t-u*Me)*vt}}const ot=s/this.sprungMass;this.vx+=g*ot,this.vy+=_*ot,this.vz+=y*ot;let gt=this.wx*c+this.wy*l+this.wz*h,X=this.wx*f+this.wy*u+this.wz*d,rt=this.wx*p+this.wy*v+this.wz*m;const Tt=gt*this.ix,Lt=X*this.iy,yt=rt*this.iz,Ot=X*yt-rt*Lt,ge=rt*Tt-gt*yt,Bt=gt*Lt-X*Tt;gt+=(M*c+b*l+S*h-Ot)/this.ix*s,X+=(M*f+b*u+S*d-ge)/this.iy*s,rt+=(M*p+b*v+S*m-Bt)/this.iz*s,this.wx=c*gt+f*X+p*rt,this.wy=l*gt+u*X+v*rt,this.wz=h*gt+d*X+m*rt,this.x+=this.vx*s,this.y+=this.vy*s,this.z+=this.vz*s,this.integrarRotacao(s);for(let Q=0;Q<4;Q++){const U=o[Q],pt=this.rx*U.mx+this.ux*U.my+this.fx*U.mz,st=this.ry*U.mx+this.uy*U.my+this.fy*U.mz,Ct=this.rz*U.mx+this.uz*U.my+this.fz*U.mz,St=(this.vx+this.wy*Ct-this.wz*st)*this.ux+(this.vy+this.wz*pt-this.wx*Ct)*this.uy+(this.vz+this.wx*st-this.wy*pt)*this.uz;U.comp+=(U.wheelVelUp-St)*s,U.comp>U.susp.travel+.01&&(U.comp=U.susp.travel+.01,U.wheelVelUp=Math.min(U.wheelVelUp,St)),U.comp<-.02&&(U.comp=-.02,U.wheelVelUp=Math.max(U.wheelVelUp,St))}this.contatos(e),this.fuel=Math.max(0,this.fuel-F.engine.fuelRate*s),F.engine.semCombustivel=this.fuel<=0;const Zt=(this.vx-this.pvx)/s,qt=(this.vy-this.pvy)/s,it=(this.vz-this.pvz)/s;this.pvx=this.vx,this.pvy=this.vy,this.pvz=this.vz,this.accLat=Zt*this.rx+qt*this.ry+it*this.rz,this.accUp=Zt*this.ux+qt*this.uy+it*this.uz,this.accLong=Zt*this.fx+qt*this.fy+it*this.fz}integrarRotacao(t){const e=Math.sqrt(this.wx*this.wx+this.wy*this.wy+this.wz*this.wz),n=e*t;if(n>=1e-12){const i=Math.sin(n*.5)/e,s=Math.cos(n*.5),a=this.wx*i,o=this.wy*i,c=this.wz*i,{qw:l,qx:h,qy:f,qz:u}=this,d=s*l-a*h-o*f-c*u,p=s*h+a*l+o*u-c*f,v=s*f-a*u+o*l+c*h,m=s*u+a*f-o*h+c*l,g=Math.sqrt(d*d+p*p+v*v+m*m)||1;this.qw=d/g,this.qx=p/g,this.qy=v/g,this.qz=m/g}this.base()}rideHeight(t){const e=this.cfg,n=this.corners[t?0:2],i=this.corners[t?1:3],s=t?e.wheelbase*(1-e.weightFront):-e.wheelbase*e.weightFront;return this.y-this.uy*e.floorBelowCg+this.fy*s-.5*(n.height+i.height)}contatos(t){const e=this.cfg;this.bottoming=!1,this.wallHit=!1;let n=this.corners[0].hint;for(let i=0;i<6;i++){const s=e.halfWidth*ep[i],a=xo[i]>0?e.front*xo[i]:e.rear*xo[i],o=-e.floorBelowCg,c=this.rx*s+this.ux*o+this.fx*a,l=this.ry*s+this.uy*o+this.fy*a,h=this.rz*s+this.uz*o+this.fz*a;if(this.y+l>ip)continue;n=t.sample(this.x+c,this.z+h,n,We);const f=We.height-(this.y+l);if(f<=0)continue;this.bottoming=!0;const{nx:u,ny:d,nz:p}=We;this.x+=u*f*.5,this.y+=d*f*.5,this.z+=p*f*.5,this.impulsoContato(c-u*f*.5,l-d*f*.5,h-p*f*.5,u,d,p,0,.35)}if(this.rodasFora!==0)for(let i=0;i<6;i++){const s=e.halfWidth*np[i],a=rh[i]>0?e.front:rh[i]<0?-e.rear:0,o=this.rx*s+this.fx*a,c=this.ry*s+this.fy*a,l=this.rz*s+this.fz*a;if(n=t.muro(this.x+o,this.z+l,n,vo),vo.pen<=0)continue;this.wallHit=!0;const{pen:h,nx:f,nz:u}=vo;this.x+=f*h,this.z+=u*h;const d=this.impulsoContato(o-f*h,c,l-u*h,f,0,u,e.restitutionWall,e.frictionWall);d<0&&(this.lastImpact=Math.max(this.lastImpact,-d)),d<-1.2&&this.aoBater?.(s,a,f*this.rx+u*this.rz,f*this.fx+u*this.fz,-d)}}impulsoContato(t,e,n,i,s,a,o,c){const l=this.vx+this.wy*n-this.wz*e,h=this.vy+this.wz*t-this.wx*n,f=this.vz+this.wx*e-this.wy*t,u=l*i+h*s+f*a;if(u>=0)return u;const d=this.effMass(t,e,n,i,s,a),p=-(1+o)*u*d,v=l-i*u,m=h-s*u,g=f-a*u,_=Math.sqrt(v*v+m*m+g*g),y=_>1e-4?-Math.min(c*p,_*d)/_:0;return this.applyImpulse(t,e,n,i*p+v*y,s*p+m*y,a*p+g*y),u}get rodasFora(){let t=0;for(const e of this.corners)e.kind>=za&&t++;return t}isFinite(){return Number.isFinite(this.x+this.y+this.z+this.vx+this.vy+this.vz+this.wx+this.wy+this.wz+this.corners[0].tire.fy+this.corners[3].omega)}assentar(t,e,n){const i=vl();i.brake=1;for(let s=0;s<480;s++)this.step(i,t,e,n,.0025)}}const ep=[-.6,.6,-.7,.7,-.6,.6],xo=[.7,.7,0,0,-.7,-.7],np=[-1,1,-1,1,-1,1],rh=[1,1,-1,-1,0,0],ip=.06,As=3,Ha=5,ah={Fácil:1.93,Normal:2.01,Difícil:2.13,Lenda:2.25},sp=.28,rp=.8,ap=2.5,op=80/3.6,oi=.01,pf=4,cp=oi/pf,xi=5.4,lp={Fácil:.7,Normal:.78,Difícil:.87,Lenda:.96},hp=[0,.006,.012,.018],mf=[{nome:"Você",sigla:"VOC",cor:2059263},{nome:"Vermelho",sigla:"VER",cor:14163480},{nome:"Laranja",sigla:"LAR",cor:16742922},{nome:"Verde",sigla:"VDE",cor:825947},{nome:"Prata",sigla:"PRA",cor:12174028}];class up{constructor(t,e,n,i,s){this.indice=t,this.equipe=e,this.v=n,this.ia=i,this.ritmoBase=s,this.asaBase=n.aeroP.wingRear,this.dano=new Vd(n)}cmd=vl();dica=-1;s=0;lat=0;dist=0;cruzou=0;voltas=[];inicioVolta=0;setor=0;inicioSetor=0;setores=[0,0,0];chegada=-1;detectado=-1;drsLiberado=!1;drsAberto=!1;asaBase;lado=0;defendeu=!1;parado=0;seco=-1;dano;conserto=0;solto=0;avariado=0;freando=0;vacuo=0;reacao=0;get volta(){return Math.max(1,Math.min(As,this.cruzou))}get melhorVolta(){return this.voltas.length?Math.min(...this.voltas):1/0}get bateria(){const t=this.v.drivetrain.engine;return t.ersEnergy/t.p.ersCapacity}}const oh=1.75;class fp{constructor(t,e,n={},i=1,s="Médio",a=Ha-1){this.pista=t,this.dificuldade=e,this.eventos=n,this.semente=i,this.gridJogador=a,ff.escala=ap,this.molhada=s==="Chuva",this.mu=uf[s].muY*(this.molhada?rp:1),this.clima.ambient=26,this.cond=new Ud(t.length,t.d.meia+t.d.zebra),this.cond.seedRubber(l=>t.ideal[t.indiceEm(l)],.6),this.cond.trackTemp=34,this.molhada&&(Object.assign(this.clima,{rainMmPerHour:10,ambient:19,wind:4}),this.cond.trackTemp=21,this.cond.setUniformWater(9e-4)),t.condicoes=this.cond;const o=As*ah[e]+sp;let c=0;for(let l=0;l<Ha;l++){const h=new tp(s,o);h.drivetrain.auto=!0,h.assists.cfg=l===0?hf:Od;const f=l===0?1:lp[e]-hp[l-1],u=l===0?null:new Pa(t,this.mu,h,f),d=new up(l,mf[l],h,u,f);c===a&&c++;const p=l===0?a:c++;d.reacao=.2+.16*dn(l,i,5);const v=t.pose(t.length-12-11*p,p%2===0?-2.4:2.4);h.place(v.x,v.z,v.yaw,88,300),h.assentar(t,this.cond,this.clima),this.carros.push(d)}for(const l of this.carros)this.medir(l);this.ordenar()}carros=[];molhada;mu;clima=new Nd;cond;ordem=[];fase="grid";tempo=0;luzes=0;espera=0;apaga=0;contatos=0;ultrapassagens=0;melhorSetor=[1/0,1/0,1/0];get jogador(){return this.carros[0]}posicao(t){return this.ordem.indexOf(t)+1}intervalo(t,e){const n=this.ordem[this.ordem.indexOf(t)-e];if(!n)return 1/0;const[i,s]=e===1?[t,n]:[n,t];return(s.dist-i.dist)/Math.max(20,i.v.forwardSpeed)}largar(){this.fase="luzes",this.luzes=0,this.espera=0,this.apaga=5+.6+1.6*dn(7,this.semente,9)}passo(t){this.fase==="luzes"&&(this.espera+=oi,this.luzes=Math.min(5,Math.floor(this.espera)),this.espera>=this.apaga&&(this.fase="corrida",this.luzes=0,this.tempo=0,this.eventos.largada?.()));const e=this.fase==="corrida"||this.fase==="fim";e&&(this.tempo+=oi),this.esteiras();for(const n of this.carros){const{v:i,ia:s}=n,a=n.indice===0&&t?null:s;a?(this.trafego(n,a),a.comando(i,n.cmd),n.chegada>=0&&(n.cmd.throttle=Math.min(n.cmd.throttle,.35)),this.drsAutomatico(n)):t&&Object.assign(n.cmd,t);const o=this.oficina(n);(!e||o||a&&this.tempo<n.reacao)&&(n.cmd.throttle=0,n.cmd.brake=1,n.cmd.shiftUp=n.cmd.shiftDown=!1),n.drsAberto&&(i.brakeApplied>.05||!this.pista.naZonaDrs(n.s))&&this.abrirDrs(n,!1);for(let c=0;c<pf;c++)i.step(n.cmd,this.pista,this.cond,this.clima,cp),n.cmd.shiftUp=n.cmd.shiftDown=!1}this.cond.step(this.clima,oi);for(let n=0;n<this.carros.length;n++)for(let i=n+1;i<this.carros.length;i++)this.contato(this.carros[n],this.carros[i]);if(e){for(const n of this.carros)this.medir(n),n.freando+=(n.v.accLong-n.freando)*(oi/.15),n.seco<0&&n.v.fuel<=0&&(n.seco=this.tempo),(n.indice!==0||!t)&&this.resgatar(n);this.ordenar()}}esteiras(){for(const t of this.carros){let e=1,n=1,i=1;for(const s of this.carros){if(s===t)continue;const a=t.v.x-s.v.x,o=t.v.z-s.v.z,c=-(a*s.v.fx+o*s.v.fz);if(c<=0||c>95)continue;const l=Math.max(0,c-xi),h=Math.abs(a*s.v.rx+o*s.v.rz),f=ee(1-(h-(.9+.012*l))/1.4)*ee(s.v.forwardSpeed/30),u=1-.36*Math.exp(-l/24)*f;u>=e||(e=u,n=1-.3*Math.exp(-l/17)*f,i=1-.2*Math.exp(-l/17)*f)}t.v.wakeDrag=e,t.v.wakeDownF=n,t.v.wakeDownR=i,t.v.drivetrain.engine.coolingFactor=1-(1-e)*1.2,t.vacuo=1-e}}medir(t){const e=this.pista.length,n=this.pista.projetar(t.v.x,t.v.z,t.dica),i=t.dica<0;t.dica=n.i,t.lat=n.lat;const s=n.s;if(i){t.s=s,t.dist=s>e/2?s-e:s;return}let a=s-t.s;a<-e/2?a+=e:a>e/2&&(a-=e);for(const c of this.pista.zonasDrs)dp(t.s,s,this.pista.volta(c.ini-60))&&this.detectar(t);const o=this.tempo;if(a>0&&t.s>e*.8&&s<e*.2)t.cruzou++,t.cruzou>1&&t.chegada<0&&(t.setores[2]=o-t.inicioSetor,t.voltas.push(o-t.inicioVolta),this.eventos.setor?.(t,2,t.setores[2]),this.eventos.volta?.(t,o-t.inicioVolta)),t.inicioVolta=t.inicioSetor=o,t.setor=0,t.cruzou===As+1&&(t.chegada=o,this.ordenar(),this.eventos.chegada?.(t,this.posicao(t)),t.indice===0&&(this.fase="fim"));else if(a<0&&s>e*.8&&t.s<e*.2)t.cruzou--;else if(t.cruzou>0){const c=s<e/3?0:s<2*e/3?1:2;c===t.setor+1&&(t.setores[t.setor]=o-t.inicioSetor,this.eventos.setor?.(t,t.setor,o-t.inicioSetor),t.inicioSetor=o,t.setor=c)}t.s=s,t.dist+=a}setorRoxo(t,e){return e>=this.melhorSetor[t]?!1:(this.melhorSetor[t]=e,!0)}ordenar(){const t=this.posicao(this.jogador);this.ordem.length===0&&this.ordem.push(...this.carros),this.ordem.sort((n,i)=>n.chegada>=0&&i.chegada>=0?n.chegada-i.chegada:n.chegada>=0?-1:i.chegada>=0?1:i.dist-n.dist);const e=this.posicao(this.jogador);t>0&&e<t&&(this.ultrapassagens+=t-e)}detectar(t){t.detectado=this.tempo,t.drsLiberado=this.tempo>5&&this.carros.some(e=>e!==t&&e.detectado>=0&&this.tempo-e.detectado<1&&e.detectado<this.tempo)}podeDrs(t){return t.drsLiberado&&t.v.forwardSpeed>op&&this.pista.naZonaDrs(t.s)}abrirDrs(t,e){e&&!this.podeDrs(t)||(t.drsAberto=e,t.v.aeroP.wingRear=e?t.asaBase*.15-3.2:t.asaBase)}drsAutomatico(t){const e=this.podeDrs(t)&&t.cmd.brake<.05&&Math.abs(t.v.accLat)<9;e!==t.drsAberto&&this.abrirDrs(t,e)}proximaCurva(t){const e=this.pista;for(let n=0;n<420;n+=6){const i=e.kIdeal[e.idx(t+n)];if(Math.abs(i)>1/130)return{lado:Math.sign(i),dist:n*e.passo}}return{lado:0,dist:500}}trafego(t,e){const n=this.pista,{v:i}=t,s=n.d.meia-1.15,a=n.length,o=this.proximaCurva(t.dica);let c=null,l=60,h=null,f=40,u=1/0,d=-s,p=s;const v=Math.max(0,i.forwardSpeed);for(const A of this.carros){if(A===t)continue;let P=A.s-t.s;if(P>a/2?P-=a:P<-a/2&&(P+=a),A.conserto>0||Math.abs(A.lat)>n.d.meia+n.d.zebra+1)continue;const D=A.lat-t.lat,B=P-xi;P>0&&B<l&&(l=B,c=A),P<0&&-P-xi<f&&(f=-P-xi,h=A),Math.abs(P)<xi+1.5&&Math.abs(D)>1.2&&(D>0?p=Math.min(p,A.lat-2.45):d=Math.max(d,A.lat+2.45));const L=D>0?A.v.vx*i.rx+A.v.vz*i.rz<-.8:A.v.vx*i.rx+A.v.vz*i.rz>.8;if(P>0&&B<70&&Math.abs(D)<(L?3.2:2.15)){const V=o.dist<25+v*1.1?2.2:7-4.8*ee((-A.freando-2)/8),F=1.5+.04*v;u=Math.min(u,Math.max(0,A.v.forwardSpeed)+Math.sqrt(2*V*Math.max(0,B-F))-(B<F?1.5:0))}}if(o.lado!==0&&o.dist<25+v*.9)for(const A of this.carros){if(A===t)continue;let P=A.s-t.s;P>a/2?P-=a:P<-a/2&&(P+=a);const D=A.lat-t.lat;P>-2.6&&P<xi&&Math.sign(D)===o.lado&&Math.abs(D)>1.5&&Math.abs(D)<6&&(u=Math.min(u,Math.max(12,A.v.forwardSpeed-1.2)))}const m=n.ideal[t.dica];let g=e.latAlvo,_=0;const y=o.dist>60;if(c&&l<32){const A=v-c.v.forwardSpeed,P=l<1,D=25+v*.9,B=o.dist>D,L=P||B&&(t.lado!==0?A>-1.5:A>1.2&&l<A*2.6+4||l<8&&A>-.5);if(L||(t.lado=0),L){if(t.lado===0){const k=c.lat+s,V=s-c.lat,F=Math.min(k,5)+(o.lado<0?2.2:0),G=Math.min(V,5)+(o.lado>0?2.2:0)>F?1:-1;(G>0?V:k)>2.5&&(t.lado=G)}t.lado!==0&&(g=At(c.lat+t.lado*2.7,-s,s),_=1,Math.abs(g-c.lat)<2.2&&(t.lado=0))}}if((!c||l>38)&&(t.lado=0),y===!1&&o.dist<20&&(t.defendeu=!1),_===0&&h&&f<14&&o.dist>90&&o.dist<420&&h.v.forwardSpeed>v+1&&dn(t.indice,t.cruzou,this.semente)<.6){const A=o.lado*(s-2.2);(Math.abs(h.lat-A)>2.6||f>6)&&(g=A,_=.55,t.defendeu=!0)}const M=m+(g-m)*_;if(p<s||d>-s){d>p&&(d=p=(d+p)/2);const A=At(M,d,p);(A!==M||_>0)&&(g=A,_=1)}e.mistura===0&&_>0&&(e.latAlvo=At(t.lat,-s,s)),_>0&&(e.latAlvo=Ci(e.latAlvo,g,.045)),e.mistura=Ci(e.mistura,_,_>e.mistura?.03:.014),e.tetoVel=u,e.grip=Xd(i)*(1-.14*t.dano.suspensao*(t.dano.real?1:0)),e.aero=.5*(i.wakeDownF+i.wakeDownR)*Math.min(i.danoF,i.danoR);const b=this.intervalo(t,-1),S=this.intervalo(t,1),x=Number.isFinite(b)?At((b-1.2)*.02,0,.05):0,w=Number.isFinite(S)?At((S-1.5)*.01,0,.03):0,R=t.lado!==0&&t.lado===o.lado?.035:0;e.ritmo=Math.min(.985,t.ritmoBase*(1+w+R-x+.024*(dn(t.indice*31+t.cruzou,Math.floor(t.s/250),this.semente)-.5))),i.drivetrain.engine.mode=this.empenho(t,l,f,c,h,y)}voltasFaltando(t){return Math.max(0,As-Math.max(0,t.dist)/this.pista.length)}sobraCombustivel(t){return t.v.litros-this.voltasFaltando(t)*ah[this.dificuldade]}conselho(t){const e=this.ordem.indexOf(t),n=this.ordem[e-1]??null,i=this.ordem[e+1]??null,s=n&&n.chegada<0?n.dist-t.dist-xi:1/0,a=i?t.dist-i.dist-xi:1/0;return this.empenho(t,s,a,n,i,this.proximaCurva(t.dica).dist>60)}empenho(t,e,n,i,s,a){const o=this.voltasFaltando(t),c=this.sobraCombustivel(t),l=Math.max(20,t.v.forwardSpeed),h=i!==null&&e/l<.9||s!==null&&n/l<.5,f=t.bateria,u=o<.5;return c<.02?ka:h&&a&&c>.05&&(f>.1||c>.12)||u&&f>.05&&c>.05?vr:f<.12&&!h?ka:Ga}contato(t,e){if(t.conserto>0||e.conserto>0)return;const n=t.v,i=e.v,s=n.x-i.x,a=n.z-i.z;if(s*s+a*a>36)return;const o=1.85,c=n.fx*i.fx+n.fz*i.fz,l=s*n.fx+a*n.fz,h=s*i.fx+a*i.fz,f=1-c*c;let u=f>1e-6?At((c*h-l)/f,-o,o):0,d=At(c*u+h,-o,o);u=At(c*d-l,-o,o),d=At(c*u+h,-o,o);const p=s+n.fx*u-i.fx*d,v=a+n.fz*u-i.fz*d,m=Math.hypot(p,v);if(m>=oh)return;const g=m>1e-6?p/m:n.rx,_=m>1e-6?v/m:n.rz,y=oh-m;n.x+=g*y*.5,n.z+=_*y*.5,i.x-=g*y*.5,i.z-=_*y*.5;const M=n.fx*u-g*.87,b=n.fz*u-_*.87,S=i.fx*d+g*.87,x=i.fz*d+_*.87,w=n.vx+n.wy*b-(i.vx+i.wy*x),R=n.vz-n.wy*M-(i.vz-i.wy*S),A=w*g+R*_;if(A>=0)return;const P=1/n.sprungMass+1/i.sprungMass,D=1/1150,B=b*g-M*_,L=x*g-S*_,k=-1.15*A/(P+(B*B+L*L)*D),V=w-g*A,F=R-_*A,tt=Math.hypot(V,F),G=tt>1e-4?-Math.min(.3*k,tt/P)/tt:0,$=.35;n.applyImpulse(M*$,0,b*$,g*k+V*G,0,_*k+F*G),i.applyImpulse(S*$,0,x*$,-(g*k+V*G),0,-(_*k+F*G));const Y=-A*.75;t.dano.bater({x:M*n.rx+b*n.rz,z:M*n.fx+b*n.fz,nx:g*n.rx+_*n.rz,nz:g*n.fx+_*n.fz,v:Y,muro:!1}),e.dano.bater({x:S*i.rx+x*i.rz,z:S*i.fx+x*i.fz,nx:-(g*i.rx+_*i.rz),nz:-(g*i.fx+_*i.fz),v:Y,muro:!1}),-A>.4&&(this.contatos++,this.eventos.contato?.(t,e,-A))}resgatar(t){if(t.conserto>0)return;const{v:e}=t,n=e.fx*this.pista.tx[t.dica]+e.fz*this.pista.tz[t.dica]<0,i=e.speed<6||Math.abs(t.lat)>this.pista.d.meia+this.pista.d.zebra&&e.speed<18||Math.abs(e.sideSlip)>1.2||n;if(t.parado=i&&this.tempo>5?t.parado+oi:0,t.avariado=t.dano.real&&t.dano.total>.6?t.avariado+oi:0,t.avariado>5&&e.speed<32&&t.chegada<0&&As*this.pista.length-t.dist>2500)return this.parar(t);e.isFinite()&&t.parado<2.5||(t.dano.real&&t.dano.total>.3?this.parar(t):this.recolocar(t,22))}parar(t){t.conserto=t.dano.conserto,t.avariado=t.solto=0,this.recolocar(t,0);const e=t.dica,n=this.pista.pose(this.pista.s[e],(this.pista.ideal[e]>0?-1:1)*(this.pista.d.meia-1.1));t.v.place(n.x,n.z,n.yaw,88,t.v.corners[0].brake.disc||300,!1),t.v.drivetrain.gear=1}oficina(t){if(t.conserto<=0)return!1;t.parado=0;const e=this.pista.length,n=t.conserto-oi,i=this.carros.some(s=>{const a=(t.s-s.s+e)%e;return s!==t&&s.conserto<=0&&(a<55||a>e-8)});if(n>0)t.conserto=n;else if(i&&t.solto<3)t.conserto=.001,t.solto+=oi;else return t.conserto=t.solto=0,t.dano.consertar(),this.eventos.consertado?.(t),!1;return!0}recolocar(t,e=0){t.parado=0;let n=t.s;for(let a=0;a<6&&this.carros.some(c=>c!==t&&Math.abs((c.s-n+this.pista.length*1.5)%this.pista.length-this.pista.length/2)<12);a++)n-=14;const i=this.pista.indiceEm(n),s=this.pista.pose(n,this.pista.ideal[i]);if(t.v.place(s.x,s.z,s.yaw,88,t.v.corners[0].brake.disc||300,!Number.isFinite(t.v.corners[0].tire.tMid)),e>0){let a=0;for(let o=0;o<40;o++)a=Math.max(a,Math.abs(this.pista.kIdeal[this.pista.idx(i+o)]));t.v.lancar(Math.min(e,Math.sqrt(7/Math.max(a,.001)))),t.v.drivetrain.gear=2}t.dica=i,t.ia&&(t.ia.mistura=0,t.ia.tetoVel=1/0)}}const dp=(r,t,e)=>r<=t?r<e&&t>=e&&t-r<100:r-t>100&&(r<e||t>=e);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xl="187",pp=0,ch=1,mp=2,La=1,gp=2,fr=3,Pi=0,Qe=1,be=2,Ls=0,xr=1,Qi=2,lh=3,hh=4,_l=5,Es=100,vp=101,xp=102,_p=103,Mp=104,mc=200,Ml=201,gf=202,yp=203,vf=204,yl=205,Sp=206,bp=207,wp=208,Tp=209,Ep=210,Ap=211,Rp=212,Cp=213,Pp=214,gc=0,vc=1,xc=2,Tr=3,_c=4,Mc=5,yc=6,Sc=7,xf=0,Lp=1,Dp=2,hi=0,_f=1,Mf=2,yf=3,Sl=4,Sf=5,bf=6,wf=7,uh="attached",Ip="detached",Tf=300,Fs=301,Er=302,_o=303,Mo=304,Nn=1e3,Ln=1001,Va=1002,Be=1003,Ef=1004,dr=1005,De=1006,Da=1007,bn=1008,fn=1009,Af=1010,Rf=1011,Ar=1012,bl=1013,Un=1014,wn=1015,vn=1016,wl=1017,Tl=1018,Os=1020,Cf=35902,El=35899,Pf=1021,Al=1022,pn=1023,Li=1026,Ri=1027,Rl=1028,Cl=1029,es=1030,Pl=1031,Ll=1033,Ia=33776,Na=33777,Ua=33778,Fa=33779,bc=35840,wc=35841,Tc=35842,Ec=35843,Ac=36196,Rc=37492,Cc=37496,Pc=37488,Lc=37489,Wa=37490,Dc=37491,Ic=37808,Nc=37809,Uc=37810,Fc=37811,Oc=37812,zc=37813,Bc=37814,kc=37815,Gc=37816,Hc=37817,Vc=37818,Wc=37819,qc=37820,Xc=37821,Yc=36492,Kc=36494,$c=36495,Zc=36283,Jc=36284,qa=36285,Qc=36286,Rr=2300,Cr=2301,yo=2302,fh=2303,dh=2400,ph=2401,mh=2402,Np=2500,Up=0,Lf=1,jc=2,Fp=3200,tl=0,Df=1,on="",_e="srgb",xn="srgb-linear",Xa="linear",ve="srgb",So=7680,Op=7681,zp=5386,Bp=514,kp=519,Gp=512,Hp=513,Vp=514,Dl=515,Wp=516,qp=517,If=518,Nf=519,Uf=35044,Ds=35048,gh="300 es",Dn=2e3,Pr=2001;function Xp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Yp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Lr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Kp(){const r=Lr("canvas");return r.style.display="block",r}const vh={};function Ya(...r){const t="THREE."+r.shift();console.log(t,...r)}function Ff(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function kt(...r){r=Ff(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Kt(...r){r=Ff(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Is(...r){const t=r.join(" ");t in vh||(vh[t]=!0,kt(...r))}function $p(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Zp={[gc]:gc,[xc]:yc,[_c]:_c,[Tr]:Mc,[vc]:vc,[yc]:xc,[Sc]:Sc,[Mc]:Tr};class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xh=1234567;const _r=Math.PI/180,zs=180/Math.PI;function On(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[r&255]+Ze[r>>8&255]+Ze[r>>16&255]+Ze[r>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ie(r,t,e){return Math.max(t,Math.min(e,r))}function Il(r,t){return(r%t+t)%t}function Jp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Qp(r,t,e){return r!==t?(e-r)/(t-r):0}function Mr(r,t,e){return(1-e)*r+e*t}function jp(r,t,e,n){return Mr(r,t,1-Math.exp(-e*n))}function tm(r,t=1){return t-Math.abs(Il(r,t*2)-t)}function em(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function nm(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function im(r,t){return r+Math.floor(Math.random()*(t-r+1))}function sm(r,t){return r+Math.random()*(t-r)}function rm(r){return r*(.5-Math.random())}function am(r){r!==void 0&&(xh=r);let t=xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function om(r){return r*_r}function cm(r){return r*zs}function lm(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function hm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Of(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function um(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),h=a((t+n)/2),f=s((t-n)/2),u=a((t-n)/2),d=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(o*h,c*f,c*u,o*l);break;case"YZY":r.set(c*u,o*h,c*f,o*l);break;case"ZXZ":r.set(c*f,c*u,o*h,o*l);break;case"XZX":r.set(o*h,c*p,c*d,o*l);break;case"YXY":r.set(c*d,o*h,c*p,o*l);break;case"ZYZ":r.set(c*p,c*d,o*h,o*l);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ro(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nl(r,t){if(t.constructor===Float32Array)return r;const e=ro(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Ul(r,t){if(t.constructor===Float32Array)return r;const e=ro(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}const fm={DEG2RAD:_r,RAD2DEG:zs,generateUUID:On,clamp:ie,euclideanModulo:Il,mapLinear:Jp,inverseLerp:Qp,lerp:Mr,damp:jp,pingpong:tm,smoothstep:em,smootherstep:nm,randInt:im,randFloat:sm,randFloatSpread:rm,seededRandom:am,degToRad:om,radToDeg:cm,isPowerOfTwo:lm,ceilPowerOfTwo:hm,floorPowerOfTwo:Of,setQuaternionFromProperEuler:um,normalize:Ul,denormalize:Nl};class ht{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],u=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(f!==v||c!==u||l!==d||h!==p){let m=c*u+l*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+v*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+v*o;const _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=s[a],u=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-o*d,t[e+2]=l*p+h*d+o*u-c*f,t[e+3]=h*p-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),f=o(s/2),u=c(n/2),d=c(i/2),p=c(s/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(s-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_h.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),f=2*(s*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-s*f,this.z=i+c*f+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bo.copy(this).projectOnVector(t),this.sub(bo)}reflect(t){return this.sub(bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bo=new I,_h=new ze;class jt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=i[0],m=i[3],g=i[6],_=i[1],y=i[4],M=i[7],b=i[2],S=i[5],x=i[8];return s[0]=a*v+o*_+c*b,s[3]=a*m+o*y+c*S,s[6]=a*g+o*M+c*x,s[1]=l*v+h*_+f*b,s[4]=l*m+h*y+f*S,s[7]=l*g+h*M+f*x,s[2]=u*v+d*_+p*b,s[5]=u*m+d*y+p*S,s[8]=u*g+d*M+p*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*s,d=l*s-a*c,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=f*v,t[1]=(i*l-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(t,e)),this}rotate(t){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wo=new jt,Mh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dm(){const r={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ve&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===on?Xa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[xn]:{primaries:t,whitePoint:n,transfer:Xa,toXYZ:Mh,fromXYZ:yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Mh,fromXYZ:yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),r}const oe=dm();function ui(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let hs;class pm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=Lr("canvas")),hs.width=t.width,hs.height=t.height;const i=hs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ui(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mm=0;class Fl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=On(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(To(i[a].image)):s.push(To(i[a]))}else s=To(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function To(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?pm.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}let gm=0;const Eo=new I;class ke extends rs{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=Ln,i=Ln,s=De,a=bn,o=pn,c=fn,l=ke.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=On(),this.name="",this.source=new Fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nn:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nn:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Tf;ke.DEFAULT_ANISOTROPY=1;class pe{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(d+1)/2,b=(g+1)/2,S=(h+u)/4,x=(f+v)/4,w=(p+m)/4;return y>M&&y>b?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=x/n):M>b?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=S/i,s=w/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=x/s,i=w/s),this.set(n,i,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vm extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ke({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fl(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends vm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zf extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xm extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class zt{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,o,c,l,h,f,u,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,f,u,d,p,v,m)}set(t,e,n,i,s,a,o,c,l,h,f,u,d,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/us.setFromMatrixColumn(t,0).length(),s=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=a*h,d=a*f,p=o*h,v=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,p=l*h,v=l*f;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,p=l*h,v=l*f;e[0]=u-v*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,d=a*f,p=o*h,v=o*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,d=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*c,d=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_m,t,Mm)}lookAt(t,e,n){const i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),_i.crossVectors(n,hn),_i.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),_i.crossVectors(n,hn)),_i.normalize(),Zr.crossVectors(hn,_i),i[0]=_i.x,i[4]=Zr.x,i[8]=hn.x,i[1]=_i.y,i[5]=Zr.y,i[9]=hn.y,i[2]=_i.z,i[6]=Zr.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],M=n[11],b=n[15],S=i[0],x=i[4],w=i[8],R=i[12],A=i[1],P=i[5],D=i[9],B=i[13],L=i[2],k=i[6],V=i[10],F=i[14],tt=i[3],G=i[7],$=i[11],Y=i[15];return s[0]=a*S+o*A+c*L+l*tt,s[4]=a*x+o*P+c*k+l*G,s[8]=a*w+o*D+c*V+l*$,s[12]=a*R+o*B+c*F+l*Y,s[1]=h*S+f*A+u*L+d*tt,s[5]=h*x+f*P+u*k+d*G,s[9]=h*w+f*D+u*V+d*$,s[13]=h*R+f*B+u*F+d*Y,s[2]=p*S+v*A+m*L+g*tt,s[6]=p*x+v*P+m*k+g*G,s[10]=p*w+v*D+m*V+g*$,s[14]=p*R+v*B+m*F+g*Y,s[3]=_*S+y*A+M*L+b*tt,s[7]=_*x+y*P+M*k+b*G,s[11]=_*w+y*D+M*V+b*$,s[15]=_*R+y*B+M*F+b*Y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=c*d-l*u,y=o*d-l*f,M=o*u-c*f,b=a*d-l*h,S=a*u-c*h,x=a*f-o*h;return e*(v*_-m*y+g*M)-n*(p*_-m*b+g*S)+i*(p*y-v*b+g*x)-s*(p*M-v*S+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(s*h-o*c)+i*(s*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,y=e*c-i*a,M=e*l-s*a,b=n*c-i*o,S=n*l-s*o,x=i*l-s*c,w=h*v-f*p,R=h*m-u*p,A=h*g-d*p,P=f*m-u*v,D=f*g-d*v,B=u*g-d*m,L=_*B-y*D+M*P+b*A-S*R+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return t[0]=(o*B-c*D+l*P)*k,t[1]=(i*D-n*B-s*P)*k,t[2]=(v*x-m*S+g*b)*k,t[3]=(u*S-f*x-d*b)*k,t[4]=(c*A-a*B-l*R)*k,t[5]=(e*B-i*A+s*R)*k,t[6]=(m*M-p*x-g*y)*k,t[7]=(h*x-u*M+d*y)*k,t[8]=(a*D-o*A+l*w)*k,t[9]=(n*A-e*D-s*w)*k,t[10]=(p*S-v*M+g*_)*k,t[11]=(f*M-h*S-d*_)*k,t[12]=(o*R-a*P-c*w)*k,t[13]=(e*P-n*R+i*w)*k,t[14]=(v*y-p*b-m*_)*k,t[15]=(h*b-f*y+u*_)*k,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,f=o+o,u=s*l,d=s*h,p=s*f,v=a*h,m=a*f,g=o*f,_=c*l,y=c*h,M=c*f,b=n.x,S=n.y,x=n.z;return i[0]=(1-(v+g))*b,i[1]=(d+M)*b,i[2]=(p-y)*b,i[3]=0,i[4]=(d-M)*S,i[5]=(1-(u+g))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(p+y)*x,i[9]=(m-_)*x,i[10]=(1-(u+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=us.set(i[0],i[1],i[2]).length();const o=us.set(i[4],i[5],i[6]).length(),c=us.set(i[8],i[9],i[10]).length();s<0&&(a=-a),En.copy(this);const l=1/a,h=1/o,f=1/c;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,e.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,s,a,o=Dn,c=!1){const l=this.elements,h=2*s/(e-t),f=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,v;if(c)p=s/(a-s),v=a*s/(a-s);else if(o===Dn)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Pr)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Dn,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,v;if(c)p=1/(a-s),v=a/(a-s);else if(o===Dn)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===Pr)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const us=new I,En=new zt,_m=new I(0,0,0),Mm=new I(1,1,1),_i=new I,Zr=new I,hn=new I,Sh=new zt,bh=new ze;class Fn{constructor(t=0,e=0,n=0,i=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class Bf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ym=0;const wh=new I,fs=new ze,jn=new zt,Jr=new I,er=new I,Sm=new I,bm=new ze,Th=new I(1,0,0),Eh=new I(0,1,0),Ah=new I(0,0,1),Rh={type:"added"},wm={type:"removed"},ds={type:"childadded",child:null},Ao={type:"childremoved",child:null};class Ae extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new I,e=new Fn,n=new ze,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new jt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(er,Jr,this.up):jn.lookAt(Jr,er,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(jn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),ds.child=t,this.dispatchEvent(ds),ds.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wm),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,Sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ae.DEFAULT_UP=new I(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class mn extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tm={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Co(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Il(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Co(a,s,t+1/3),this.g=Co(a,s,t),this.b=Co(a,s,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=_e){function n(s){s!==void 0&&parseFloat(s)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){const n=kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return oe.workingToColorSpace(Je.copy(this),t),Math.round(ie(Je.r*255,0,255))*65536+Math.round(ie(Je.g*255,0,255))*256+Math.round(ie(Je.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Je.copy(this),e);const n=Je.r,i=Je.g,s=Je.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=_e){oe.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,i=Je.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Qr);const n=Mr(Mi.h,Qr.h,e),i=Mr(Mi.s,Qr.s,e),s=Mr(Mi.l,Qr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Pt;Pt.NAMES=kf;class Ol{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new Ol(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ka extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const An=new I,ti=new I,Po=new I,ei=new I,ps=new I,ms=new I,Ch=new I,Lo=new I,Do=new I,Io=new I,No=new pe,Uo=new pe,Fo=new pe;class Pn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){An.subVectors(i,e),ti.subVectors(n,e),Po.subVectors(t,e);const a=An.dot(An),o=An.dot(ti),c=An.dot(Po),l=ti.dot(ti),h=ti.dot(Po),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;const u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return No.setScalar(0),Uo.setScalar(0),Fo.setScalar(0),No.fromBufferAttribute(t,e),Uo.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(No,s.x),a.addScaledVector(Uo,s.y),a.addScaledVector(Fo,s.z),a}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),ti.subVectors(t,e),An.cross(ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),An.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;ps.subVectors(i,n),ms.subVectors(s,n),Lo.subVectors(t,n);const c=ps.dot(Lo),l=ms.dot(Lo);if(c<=0&&l<=0)return e.copy(n);Do.subVectors(t,i);const h=ps.dot(Do),f=ms.dot(Do);if(h>=0&&f<=h)return e.copy(i);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ps,a);Io.subVectors(t,s);const d=ps.dot(Io),p=ms.dot(Io);if(p>=0&&d<=p)return e.copy(s);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(ms,o);const m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Ch.subVectors(s,i),o=(f-h)/(f-h+(d-p)),e.copy(i).addScaledVector(Ch,o);const g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Kn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),ta.subVectors(this.max,nr),gs.subVectors(t.a,nr),vs.subVectors(t.b,nr),xs.subVectors(t.c,nr),yi.subVectors(vs,gs),Si.subVectors(xs,vs),Vi.subVectors(gs,xs);let e=[0,-yi.z,yi.y,0,-Si.z,Si.y,0,-Vi.z,Vi.y,yi.z,0,-yi.x,Si.z,0,-Si.x,Vi.z,0,-Vi.x,-yi.y,yi.x,0,-Si.y,Si.x,0,-Vi.y,Vi.x,0];return!Oo(e,gs,vs,xs,ta)||(e=[1,0,0,0,1,0,0,0,1],!Oo(e,gs,vs,xs,ta))?!1:(ea.crossVectors(yi,Si),e=[ea.x,ea.y,ea.z],Oo(e,gs,vs,xs,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new I,new I,new I,new I,new I,new I,new I,new I],Rn=new I,jr=new Kn,gs=new I,vs=new I,xs=new I,yi=new I,Si=new I,Vi=new I,nr=new I,ta=new I,ea=new I,Wi=new I;function Oo(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Wi.fromArray(r,s);const o=i.x*Math.abs(Wi.x)+i.y*Math.abs(Wi.y)+i.z*Math.abs(Wi.z),c=t.dot(Wi),l=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Oe=new I,na=new ht;let Em=0;class Ue extends rs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uf,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?ro(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ul(t,this.array)}}class Gf extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hf extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wt extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Am=new Kn,ir=new I,zo=new I;class zn{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Am.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ir,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(zo)),this.expandByPoint(ir.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Rm=0;const yn=new zt,Bo=new Ae,_s=new I,un=new Kn,sr=new Kn,qe=new I;class me extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xp(t)?Hf:Gf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(un.min,sr.min),un.expandByPoint(qe),qe.addVectors(un.max,sr.max),un.expandByPoint(qe)):(un.expandByPoint(sr.min),un.expandByPoint(sr.max))}un.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)qe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qe.fromBufferAttribute(o,l),c&&(_s.fromBufferAttribute(t,l),qe.add(_s)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new I,c[R]=new I;const h=new I,f=new I,u=new I,d=new ht,p=new ht,v=new ht,m=new I,g=new I;function _(R,A,P){l[R]=l[A]=l[P]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,P),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),v.fromBufferAttribute(s,P),f.sub(h),u.sub(h),p.sub(d),v.sub(d);const D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(D),o[R].add(m),o[A].add(m),o[P].add(m),c[R].add(g),c[A].add(g),c[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){const P=y[R],D=P.start,B=P.count;for(let L=D,k=D+B;L<k;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new I,b=new I,S=new I,x=new I;function w(R){S.fromBufferAttribute(i,R),x.copy(S);const A=o[R];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),b.crossVectors(x,A);const D=b.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,A=n.count;R<A;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new I,s=new I,a=new I,o=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new Ue(u,h,f)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],f=s[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uf,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ph(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ph(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ph(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=On()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const tn=new I;class zl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ro(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ul(t,this.data.array)}}const ko=new I,Pm=new I,Lm=new jt;class Ti{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ko.subVectors(n,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(ko),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Lm.getNormalMatrix(t),i=this.coplanarPoint(ko).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Dm=0;class Xn extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=On(),this.name="",this.type="Material",this.blending=xr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vf,this.blendDst=yl,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ii=new I,Go=new I,ia=new I,sa=new I;class ao{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Go.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Go);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=sa.dot(this.direction),c=-sa.dot(ia),l=sa.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=s*h,f>=0)if(u>=-p)if(u<=p){const v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Go).addScaledVector(ia,u),d}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(c),b=Math.abs(l),S=Math.abs(h);let x,w,R,A,P,D,B,L,k,V,F,tt;if(M>=b&&M>=S?(R=c,D=f,k=p,tt=g,c>=0?(x=l,w=h,A=u,P=d,B=v,L=m,V=_,F=y):(x=h,w=l,A=d,P=u,B=m,L=v,V=y,F=_)):b>=S?(R=l,D=u,k=v,tt=_,l>=0?(x=h,w=c,A=d,P=f,B=m,L=p,V=y,F=g):(x=c,w=h,A=f,P=d,B=p,L=m,V=g,F=y)):(R=h,D=d,k=m,tt=y,h>=0?(x=c,w=l,A=f,P=u,B=p,L=v,V=g,F=_):(x=l,w=c,A=u,P=f,B=v,L=p,V=_,F=g)),R===0)return null;const G=x/R,$=w/R,Y=1/R,ot=A-G*D,gt=P-$*D,X=B-G*k,rt=L-$*k,Tt=V-G*tt,Lt=F-$*tt,yt=Tt*rt-Lt*X,Ot=ot*Lt-gt*Tt,ge=X*gt-rt*ot;if(i){if(yt<0||Ot<0||ge<0)return null}else if((yt<0||Ot<0||ge<0)&&(yt>0||Ot>0||ge>0))return null;const Bt=yt+Ot+ge;if(Bt===0)return null;const Zt=Y*(yt*D+Ot*k+ge*tt);return(Bt>0?Zt<0:Zt>0)?null:this.at(Zt/Bt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Lh=new zt,qi=new ao,ra=new zn,Dh=new I,aa=new I,oa=new I,ca=new I,Ho=new I,la=new I,Ih=new I,ha=new I;class se extends Ae{constructor(t=new me,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){la.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],f=s[c];h!==0&&(Ho.fromBufferAttribute(f,t),a?la.addScaledVector(Ho,h):la.addScaledVector(Ho.sub(e),h))}e.add(la)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),qi.copy(t.ray).recast(t.near),!(ra.containsPoint(qi.origin)===!1&&(qi.intersectSphere(ra,Dh)===null||qi.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Lh.copy(s).invert(),qi.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=y;M<b;M+=3){const S=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);i=ua(this,g,t,n,l,h,f,S,x,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const _=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);i=ua(this,a,t,n,l,h,f,_,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=y;M<b;M+=3){const S=M,x=M+1,w=M+2;i=ua(this,g,t,n,l,h,f,S,x,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const _=m,y=m+1,M=m+2;i=ua(this,a,t,n,l,h,f,_,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Im(r,t,e,n,i,s,a,o){let c;if(t.side===Qe?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===Pi,o),c===null)return null;ha.copy(o),ha.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(ha);return l<e.near||l>e.far?null:{distance:l,point:ha.clone(),object:r}}function ua(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,aa),r.getVertexPosition(c,oa),r.getVertexPosition(l,ca);const h=Im(r,t,e,n,aa,oa,ca,Ih);if(h){const f=new I;Pn.getBarycoord(Ih,aa,oa,ca,f),i&&(h.uv=Pn.getInterpolatedAttribute(i,o,c,l,f,new ht)),s&&(h.uv1=Pn.getInterpolatedAttribute(s,o,c,l,f,new ht)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,c,l,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new I,materialIndex:0};Pn.getNormal(aa,oa,ca,u.normal),h.face=u,h.barycoord=f}return h}const rr=new pe,Nh=new pe,Uh=new pe,Nm=new pe,Fh=new zt,fa=new I,Vo=new zn,Oh=new zt,Wo=new ao;class Um extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uh,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fa),this.boundingBox.expandByPoint(fa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fa),this.boundingSphere.expandByPoint(fa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(i),t.ray.intersectsSphere(Vo)!==!1&&(Oh.copy(i).invert(),Wo.copy(t.ray).applyMatrix4(Oh),!(this.boundingBox!==null&&Wo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Nh.fromBufferAttribute(i.attributes.skinIndex,t),Uh.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(rr.copy(e),e.set(0,0,0,0)):(rr.set(e.x,e.y,e.z,1),e.set(0,0,0)),rr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const a=Uh.getComponent(s);if(a!==0){const o=Nh.getComponent(s);Fh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Nm.copy(rr).applyMatrix4(Fh),a)}}return e.isVector4&&(e.w=rr.w),e.applyMatrix4(this.bindMatrixInverse)}}class Vf extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}}class oo extends ke{constructor(t=null,e=1,n=1,i,s,a,o,c,l=Be,h=Be,f,u){super(null,a,o,c,l,h,i,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zh=new zt,Fm=new zt;class Bl{constructor(t=[],e=[]){this.uuid=On(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:Fm;zh.multiplyMatrices(o,e[s]),zh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Bl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new oo(e,t,t,pn,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(kt("Skeleton: No bone found with UUID:",s),a=new Vf),this.bones.push(a),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Xe extends Ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ms=new zt,Bh=new zt,da=[],kh=new Kn,Om=new zt,ar=new se,or=new zn;class In extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Om)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),kh.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(kh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),or.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),t.ray.intersectsSphere(or)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ms),Bh.multiplyMatrices(n,Ms),ar.matrixWorld=Bh,ar.raycast(t,da);for(let a=0,o=da.length;a<o;a++){const c=da[a];c.instanceId=s,c.object=this,e.push(c)}da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(i*this.count),i,this.count,Rl,wn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xi=new zn,zm=new ht(.5,.5),pa=new I;class Dr{constructor(t=new Ti,e=new Ti,n=new Ti,i=new Ti,s=new Ti,a=new Ti){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],d=s[7],p=s[8],v=s[9],m=s[10],g=s[11],_=s[12],y=s[13],M=s[14],b=s[15];if(i[0].setComponents(l-a,d-h,g-p,b-_).normalize(),i[1].setComponents(l+a,d+h,g+p,b+_).normalize(),i[2].setComponents(l+o,d+f,g+v,b+y).normalize(),i[3].setComponents(l-o,d-f,g-v,b-y).normalize(),n)i[4].setComponents(c,u,m,M).normalize(),i[5].setComponents(l-c,d-u,g-m,b-M).normalize();else if(i[4].setComponents(l-c,d-u,g-m,b-M).normalize(),e===Dn)i[5].setComponents(l+c,d+u,g+m,b+M).normalize();else if(e===Pr)i[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=zm.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(pa.x=i.normal.x>0?t.max.x:t.min.x,pa.y=i.normal.y>0?t.max.y:t.min.y,pa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gh=new zt;class kl{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const s=e[i];Gh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Dr),n[i].setFromProjectionMatrix(Gh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Dr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new kl().copy(this)}}class Wf extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const $a=new I,Za=new I,Hh=new zt,cr=new ao,ma=new zn,qo=new I,Vh=new I;class Gl extends Ae{constructor(t=new me,e=new Wf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)$a.fromBufferAttribute(e,i-1),Za.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=$a.distanceTo(Za);t.setAttribute("lineDistance",new Wt(n,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(i),ma.radius+=s,t.ray.intersectsSphere(ma)===!1)return;Hh.copy(i).invert(),cr.copy(t.ray).applyMatrix4(Hh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=l){const g=h.getX(v),_=h.getX(v+1),y=ga(this,t,cr,c,g,_,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(d),g=ga(this,t,cr,c,v,m,p-1);g&&e.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=l){const g=ga(this,t,cr,c,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=ga(this,t,cr,c,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ga(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if($a.fromBufferAttribute(o,i),Za.fromBufferAttribute(o,s),e.distanceSqToSegment($a,Za,qo,Vh)>n)return;qo.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(qo);if(!(l<t.near||l>t.far))return{distance:l,point:Vh.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Wh=new I,qh=new I;class Bm extends Gl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Wh.fromBufferAttribute(e,i),qh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wh.distanceTo(qh);t.setAttribute("lineDistance",new Wt(n,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class km extends Gl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class qf extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xh=new zt,el=new ao,va=new zn,xa=new I;class Xf extends Ae{constructor(t=new me,e=new qf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=s,t.ray.intersectsSphere(va)===!1)return;Xh.copy(i).invert(),el.copy(t.ray).applyMatrix4(Xh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=u,v=d;p<v;p++){const m=l.getX(p);xa.fromBufferAttribute(f,m),Yh(xa,m,c,i,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)xa.fromBufferAttribute(f,p),Yh(xa,p,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Yh(r,t,e,n,i,s,a){const o=el.distanceSqToPoint(r);if(o<e){const c=new I;el.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Yf extends ke{constructor(t=[],e=Fs,n,i,s,a,o,c,l,h){super(t,e,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _n extends ke{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ns extends ke{constructor(t,e,n=Un,i,s,a,o=Be,c=Be,l,h=Li,f=1){if(h!==Li&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Kf extends ns{constructor(t,e=Un,n=Fs,i,s,a=Be,o=Be,c,l=Li){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class $f extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class di extends me{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function p(v,m,g,_,y,M,b,S,x,w,R){const A=M/x,P=b/w,D=M/2,B=b/2,L=S/2,k=x+1,V=w+1;let F=0,tt=0;const G=new I;for(let $=0;$<V;$++){const Y=$*P-B;for(let ot=0;ot<k;ot++){const gt=ot*A-D;G[v]=gt*_,G[m]=Y*y,G[g]=L,l.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),f.push(ot/x),f.push(1-$/w),F+=1}}for(let $=0;$<w;$++)for(let Y=0;Y<x;Y++){const ot=u+Y+k*$,gt=u+Y+k*($+1),X=u+(Y+1)+k*($+1),rt=u+(Y+1)+k*$;c.push(ot,gt,rt),c.push(gt,X,rt),tt+=6}o.addGroup(d,tt,R),d+=tt,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Hl extends me{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],l=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+s,v=i+1,m=new I,g=new I;for(let _=0;_<=p;_++){let y=0,M=0,b=0,S=0;if(_<=n){const R=_/n,A=R*Math.PI/2;M=-h-t*Math.cos(A),b=t*Math.sin(A),S=-t*Math.cos(A),y=R*f}else if(_<=n+s){const R=(_-n)/s;M=-h+R*e,b=t,S=0,y=f+R*u}else{const R=(_-n-s)/n,A=R*Math.PI/2;M=h+t*Math.sin(A),b=t*Math.cos(A),S=t*Math.sin(A),y=f+u+R*f}const x=Math.max(0,Math.min(1,y/d));let w=0;_===0?w=.5/i:_===p&&(w=-.5/i);for(let R=0;R<=i;R++){const A=R/i,P=A*Math.PI*2,D=Math.sin(P),B=Math.cos(P);g.x=-b*B,g.y=M,g.z=b*D,o.push(g.x,g.y,g.z),m.set(-b*B,S,b*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(A+w,x)}if(_>0){const R=(_-1)*v;for(let A=0;A<i;A++){const P=R+A,D=R+A+1,B=_*v+A,L=_*v+A+1;a.push(P,D,B),a.push(D,L,B)}}}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Bs extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],c=[],l=new I,h=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class is extends me{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],f=[],u=[],d=[];let p=0;const v=[],m=n/2;let g=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2));function _(){const M=new I,b=new I;let S=0;const x=(e-t)/n;for(let w=0;w<=s;w++){const R=[],A=w/s,P=A*(e-t)+t;for(let D=0;D<=i;D++){const B=D/i,L=B*c+o,k=Math.sin(L),V=Math.cos(L);b.x=P*k,b.y=-A*n+m,b.z=P*V,f.push(b.x,b.y,b.z),M.set(k,x,V).normalize(),u.push(M.x,M.y,M.z),d.push(B,1-A),R.push(p++)}v.push(R)}for(let w=0;w<i;w++)for(let R=0;R<s;R++){const A=v[R][w],P=v[R+1][w],D=v[R+1][w+1],B=v[R][w+1];(t>0||R!==0)&&(h.push(A,P,B),S+=3),(e>0||R!==s-1)&&(h.push(P,D,B),S+=3)}l.addGroup(g,S,0),g+=S}function y(M){const b=p,S=new ht,x=new I;let w=0;const R=M===!0?t:e,A=M===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),p++;const P=p;for(let D=0;D<=i;D++){const L=D/i*c+o,k=Math.cos(L),V=Math.sin(L);x.x=R*V,x.y=m*A,x.z=R*k,f.push(x.x,x.y,x.z),u.push(0,A,0),S.x=k*.5+.5,S.y=V*.5*A+.5,d.push(S.x,S.y),p++}for(let D=0;D<i;D++){const B=b+D,L=P+D;M===!0?h.push(L,L+1,B):h.push(L+1,L,B),w+=3}l.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);const h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),c=e||(a.isVector2?new ht:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],s=[],a=[],o=new I,c=new zt;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new I)}s[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ie(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ie(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Vl extends $n{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gm extends Vl{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Wl(){let r=0,t=0,e=0,n=0;function i(s,a,o,c){r=s,t=o,e=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,f){let u=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const Kh=new I,$h=new I,Xo=new Wl,Yo=new Wl,Ko=new Wl;class Hm extends $n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%s]:($h.subVectors(i[0],i[1]).add(i[0]),l=$h);const f=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Kh.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Kh),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Xo.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,v,m),Yo.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,v,m),Ko.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Yo.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Ko.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Xo.calc(c),Yo.calc(c),Ko.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zh(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,c=r*o;return(2*e-2*n+s+a)*c+(-3*e+3*n-2*s-a)*o+s*r+e}function Vm(r,t){const e=1-r;return e*e*t}function Wm(r,t){return 2*(1-r)*r*t}function qm(r,t){return r*r*t}function yr(r,t,e,n){return Vm(r,t)+Wm(r,e)+qm(r,n)}function Xm(r,t){const e=1-r;return e*e*e*t}function Ym(r,t){const e=1-r;return 3*e*e*r*t}function Km(r,t){return 3*(1-r)*r*r*t}function $m(r,t){return r*r*r*t}function Sr(r,t,e,n,i){return Xm(r,t)+Ym(r,e)+Km(r,n)+$m(r,i)}class Zf extends $n{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Sr(t,i.x,s.x,a.x,o.x),Sr(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zm extends $n{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Sr(t,i.x,s.x,a.x,o.x),Sr(t,i.y,s.y,a.y,o.y),Sr(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jf extends $n{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jm extends $n{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qf extends $n{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(yr(t,i.x,s.x,a.x),yr(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qm extends $n{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(yr(t,i.x,s.x,a.x),yr(t,i.y,s.y,a.y),yr(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jf extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(Zh(o,c.x,l.x,h.x,f.x),Zh(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var nl=Object.freeze({__proto__:null,ArcCurve:Gm,CatmullRomCurve3:Hm,CubicBezierCurve:Zf,CubicBezierCurve3:Zm,EllipseCurve:Vl,LineCurve:Jf,LineCurve3:Jm,QuadraticBezierCurve:Qf,QuadraticBezierCurve3:Qm,SplineCurve:jf});class jm extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new nl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Jh extends jm{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Jf(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Qf(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const o=new Zf(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new jf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,a,o,c),this}absellipse(t,e,n,i,s,a,o,c){const l=new Vl(t,e,n,i,s,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class co extends Jh{constructor(t){super(t),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Jh().fromJSON(i))}return this}}function t0(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=td(r,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=r0(r,t,s,e)),r.length>80*e){o=r[0],c=r[1];let h=o,f=c;for(let u=e;u<i;u+=e){const d=r[u],p=r[u+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Ir(s,a,e,o,c,l,0),a}function td(r,t,e,n,i){let s;if(i===g0(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=Qh(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Qh(a/n|0,r[a],r[a+1],s);return s&&ks(s,s.next)&&(Ur(s),s=s.next),s}function ss(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(ks(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(r,t,e,n,i,s,a){if(!r)return;!a&&s&&h0(r,n,i,s);let o=r;for(;r.prev!==r.next;){const c=r.prev,l=r.next;if(s?n0(r,n,i,s):e0(r)){t.push(c.i,r.i,l.i),Ur(r),r=l.next,o=l.next;continue}if(r=l,r===o){a?a===1?(r=i0(ss(r),t),Ir(r,t,e,n,i,s,2)):a===2&&s0(r,t,e,n,i,s):Ir(ss(r),t,e,n,i,s,1);break}}}function e0(r){const t=r.prev,e=r,n=r.next;if(Ce(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(i,s,a),f=Math.min(o,c,l),u=Math.max(i,s,a),d=Math.max(o,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&pr(i,o,s,c,a,l,p.x,p.y)&&Ce(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n0(r,t,e,n){const i=r.prev,s=r,a=r.next;if(Ce(i,s,a)>=0)return!1;const o=i.x,c=s.x,l=a.x,h=i.y,f=s.y,u=a.y,d=Math.min(o,c,l),p=Math.min(h,f,u),v=Math.max(o,c,l),m=Math.max(h,f,u),g=il(d,p,t,e,n),_=il(v,m,t,e,n);let y=r.prevZ,M=r.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&pr(o,h,c,f,l,u,y.x,y.y)&&Ce(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&pr(o,h,c,f,l,u,M.x,M.y)&&Ce(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&pr(o,h,c,f,l,u,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&pr(o,h,c,f,l,u,M.x,M.y)&&Ce(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function i0(r,t){let e=r;do{const n=e.prev,i=e.next.next;!ks(n,i)&&nd(n,e,e.next,i)&&Nr(n,i)&&Nr(i,n)&&(t.push(n.i,e.i,i.i),Ur(e),Ur(e.next),e=r=i),e=e.next}while(e!==r);return ss(e)}function s0(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&d0(a,o)){let c=id(a,o);a=ss(a,a.next),c=ss(c,c.next),Ir(a,t,e,n,i,s,0),Ir(c,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function r0(r,t,e,n){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*n,c=s<a-1?t[s+1]*n:r.length,l=td(r,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(f0(l))}i.sort(a0);for(let s=0;s<i.length;s++)e=o0(i[s],e);return e}function a0(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function o0(r,t){const e=c0(r,t);if(!e)return t;const n=id(e,r);return ss(n,n.next),ss(e,e.next)}function c0(r,t){let e=t;const n=r.x,i=r.y;let s=-1/0,a;if(ks(r,e))return e;do{if(ks(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ed(i<l?n:s,i,c,l,i<l?s:n,i,e.x,e.y)){const f=Math.abs(i-e.y)/(n-e.x);Nr(e,r)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&l0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function l0(r,t){return Ce(r.prev,r,t.prev)<0&&Ce(t.next,r,r.next)<0}function h0(r,t,e,n){let i=r;do i.z===0&&(i.z=il(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,u0(i)}function u0(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function il(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function f0(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function ed(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function pr(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&ed(r,t,e,n,i,s,a,o)}function d0(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!p0(r,t)&&(Nr(r,t)&&Nr(t,r)&&m0(r,t)&&(Ce(r.prev,r,t.prev)||Ce(r,t.prev,t))||ks(r,t)&&Ce(r.prev,r,r.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function ks(r,t){return r.x===t.x&&r.y===t.y}function nd(r,t,e,n){const i=Ma(Ce(r,t,e)),s=Ma(Ce(r,t,n)),a=Ma(Ce(e,n,r)),o=Ma(Ce(e,n,t));return!!(i!==s&&a!==o||i===0&&_a(r,e,t)||s===0&&_a(r,n,t)||a===0&&_a(e,r,n)||o===0&&_a(e,t,n))}function _a(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ma(r){return r>0?1:r<0?-1:0}function p0(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&nd(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Nr(r,t){return Ce(r.prev,r,r.next)<0?Ce(r,t,r.next)>=0&&Ce(r,r.prev,t)>=0:Ce(r,t,r.prev)<0||Ce(r,r.next,t)<0}function m0(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function id(r,t){const e=sl(r.i,r.x,r.y),n=sl(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Qh(r,t,e,n){const i=sl(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ur(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function sl(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g0(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class v0{static triangulate(t,e,n=2){return t0(t,e,n)}}class ci{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return ci.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];jh(t),tu(n,t);let a=t.length;e.forEach(jh);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,tu(n,e[c]);const o=v0.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function jh(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function tu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class ql extends me{constructor(t=new co([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new Wt(i,3)),this.setAttribute("uv",new Wt(s,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:x0;let y,M=!1,b,S,x,w;if(g){y=g.getSpacedPoints(h),M=!0,u=!1;const it=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,it),S=new I,x=new I,w=new I}u||(m=0,d=0,p=0,v=0);const R=o.extractPoints(l);let A=R.shape;const P=R.holes;if(!ci.isClockWise(A)){A=A.reverse();for(let it=0,Q=P.length;it<Q;it++){const U=P[it];ci.isClockWise(U)&&(P[it]=U.reverse())}}function B(it){const U=10000000000000001e-36;let pt=it[0];for(let st=1;st<=it.length;st++){const Ct=st%it.length,St=it[Ct],Ht=St.x-pt.x,Xt=St.y-pt.y,te=Ht*Ht+Xt*Xt,z=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(pt.x),Math.abs(pt.y)),Me=U*z*z;if(te<=Me){it.splice(Ct,1),st--;continue}pt=St}}B(A),P.forEach(B);const L=P.length,k=A;for(let it=0;it<L;it++){const Q=P[it];A=A.concat(Q)}function V(it,Q,U){return Q||Kt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Q,U)}const F=A.length;function tt(it,Q,U){let pt,st,Ct;const St=it.x-Q.x,Ht=it.y-Q.y,Xt=U.x-it.x,te=U.y-it.y,z=St*St+Ht*Ht,Me=St*te-Ht*Xt;if(Math.abs(Me)>Number.EPSILON){const $t=Math.sqrt(z),he=Math.sqrt(Xt*Xt+te*te),vt=Q.x-Ht/$t,Te=Q.y+St/$t,Gt=U.x-te/he,Vt=U.y+Xt/he,C=((Gt-vt)*te-(Vt-Te)*Xt)/(St*te-Ht*Xt);pt=vt+St*C-it.x,st=Te+Ht*C-it.y;const T=pt*pt+st*st;if(T<=2)return new ht(pt,st);Ct=Math.sqrt(T/2)}else{let $t=!1;St>Number.EPSILON?Xt>Number.EPSILON&&($t=!0):St<-Number.EPSILON?Xt<-Number.EPSILON&&($t=!0):Math.sign(Ht)===Math.sign(te)&&($t=!0),$t?(pt=-Ht,st=St,Ct=Math.sqrt(z)):(pt=St,st=Ht,Ct=Math.sqrt(z/2))}return new ht(pt/Ct,st/Ct)}const G=[];for(let it=0,Q=k.length,U=Q-1,pt=it+1;it<Q;it++,U++,pt++)U===Q&&(U=0),pt===Q&&(pt=0),G[it]=tt(k[it],k[U],k[pt]);const $=[];let Y,ot=G.concat();for(let it=0,Q=L;it<Q;it++){const U=P[it];Y=[];for(let pt=0,st=U.length,Ct=st-1,St=pt+1;pt<st;pt++,Ct++,St++)Ct===st&&(Ct=0),St===st&&(St=0),Y[pt]=tt(U[pt],U[Ct],U[St]);$.push(Y),ot=ot.concat(Y)}let gt;if(m===0)gt=ci.triangulateShape(k,P);else{const it=[],Q=[];for(let U=0;U<m;U++){const pt=U/m,st=d*Math.cos(pt*Math.PI/2),Ct=p*Math.sin(pt*Math.PI/2)+v;for(let St=0,Ht=k.length;St<Ht;St++){const Xt=V(k[St],G[St],Ct);Ot(Xt.x,Xt.y,-st),pt===0&&it.push(Xt)}for(let St=0,Ht=L;St<Ht;St++){const Xt=P[St];Y=$[St];const te=[];for(let z=0,Me=Xt.length;z<Me;z++){const $t=V(Xt[z],Y[z],Ct);Ot($t.x,$t.y,-st),pt===0&&te.push($t)}pt===0&&Q.push(te)}}gt=ci.triangulateShape(it,Q)}const X=gt.length,rt=p+v;for(let it=0;it<F;it++){const Q=u?V(A[it],ot[it],rt):A[it];M?(x.copy(b.normals[0]).multiplyScalar(Q.x),S.copy(b.binormals[0]).multiplyScalar(Q.y),w.copy(y[0]).add(x).add(S),Ot(w.x,w.y,w.z)):Ot(Q.x,Q.y,0)}for(let it=1;it<=h;it++)for(let Q=0;Q<F;Q++){const U=u?V(A[Q],ot[Q],rt):A[Q];M?(x.copy(b.normals[it]).multiplyScalar(U.x),S.copy(b.binormals[it]).multiplyScalar(U.y),w.copy(y[it]).add(x).add(S),Ot(w.x,w.y,w.z)):Ot(U.x,U.y,f/h*it)}for(let it=m-1;it>=0;it--){const Q=it/m,U=d*Math.cos(Q*Math.PI/2),pt=p*Math.sin(Q*Math.PI/2)+v;for(let st=0,Ct=k.length;st<Ct;st++){const St=V(k[st],G[st],pt);Ot(St.x,St.y,f+U)}for(let st=0,Ct=P.length;st<Ct;st++){const St=P[st];Y=$[st];for(let Ht=0,Xt=St.length;Ht<Xt;Ht++){const te=V(St[Ht],Y[Ht],pt);M?Ot(te.x,te.y+y[h-1].y,y[h-1].x+U):Ot(te.x,te.y,f+U)}}}Tt(),Lt();function Tt(){const it=i.length/3;if(u){let Q=0,U=F*Q;for(let pt=0;pt<X;pt++){const st=gt[pt];ge(st[2]+U,st[1]+U,st[0]+U)}Q=h+m*2,U=F*Q;for(let pt=0;pt<X;pt++){const st=gt[pt];ge(st[0]+U,st[1]+U,st[2]+U)}}else{for(let Q=0;Q<X;Q++){const U=gt[Q];ge(U[2],U[1],U[0])}for(let Q=0;Q<X;Q++){const U=gt[Q];ge(U[0]+F*h,U[1]+F*h,U[2]+F*h)}}n.addGroup(it,i.length/3-it,0)}function Lt(){const it=i.length/3;let Q=0;yt(k,Q),Q+=k.length;for(let U=0,pt=P.length;U<pt;U++){const st=P[U];yt(st,Q),Q+=st.length}n.addGroup(it,i.length/3-it,1)}function yt(it,Q){let U=it.length;for(;--U>=0;){const pt=U;let st=U-1;st<0&&(st=it.length-1);for(let Ct=0,St=h+m*2;Ct<St;Ct++){const Ht=F*Ct,Xt=F*(Ct+1),te=Q+pt+Ht,z=Q+st+Ht,Me=Q+st+Xt,$t=Q+pt+Xt;Bt(te,z,Me,$t)}}}function Ot(it,Q,U){c.push(it),c.push(Q),c.push(U)}function ge(it,Q,U){Zt(it),Zt(Q),Zt(U);const pt=i.length/3,st=_.generateTopUV(n,i,pt-3,pt-2,pt-1);qt(st[0]),qt(st[1]),qt(st[2])}function Bt(it,Q,U,pt){Zt(it),Zt(Q),Zt(pt),Zt(Q),Zt(U),Zt(pt);const st=i.length/3,Ct=_.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);qt(Ct[0]),qt(Ct[1]),qt(Ct[3]),qt(Ct[1]),qt(Ct[2]),qt(Ct[3])}function Zt(it){i.push(c[it*3+0]),i.push(c[it*3+1]),i.push(c[it*3+2])}function qt(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _0(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new nl[i.type]().fromJSON(i)),new ql(n,t.options)}}const x0={generateTopUV:function(r,t,e,n,i){const s=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ht(s,a),new ht(o,c),new ht(l,h)]},generateSideWallUV:function(r,t,e,n,i,s){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ht(a,1-c),new ht(l,1-f),new ht(u,1-p),new ht(v,1-g)]:[new ht(o,1-c),new ht(h,1-f),new ht(d,1-p),new ht(m,1-g)]}};function _0(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Xl extends me{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ie(i,0,Math.PI*2);const s=[],a=[],o=[],c=[],l=[],h=1/e,f=new I,u=new ht,d=new I,p=new I,v=new I;let m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){const y=n+_*h*i,M=Math.sin(y),b=Math.cos(y);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*b,a.push(f.x,f.y,f.z),u.x=_/e,u.y=S/(t.length-1),o.push(u.x,u.y);const x=c[3*S+0]*M,w=c[3*S+1],R=c[3*S+0]*b;l.push(x,w,R)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const M=y+_*t.length,b=M,S=M+t.length,x=M+t.length+1,w=M+1;s.push(b,S,w),s.push(x,w,S)}this.setIndex(s),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xl(t.points,t.segments,t.phiStart,t.phiLength)}}class an extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,f=t/o,u=e/c,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const _=g*u-a;for(let y=0;y<l;y++){const M=y*f-s;p.push(M,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){const y=_+l*g,M=_+l*(g+1),b=_+1+l*(g+1),S=_+1+l*g;d.push(y,M,S),d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ja extends me{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let f=t;const u=(e-t)/i,d=new I,p=new ht;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const g=s+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let g=0;g<n;g++){const _=g+m,y=_,M=_+n+1,b=_+n+2,S=_+1;o.push(y,M,S),o.push(M,b,S)}}this.setIndex(o),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yl extends me{constructor(t=new co([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Wt(i,3)),this.setAttribute("normal",new Wt(s,3)),this.setAttribute("uv",new Wt(a,2));function l(h){const f=i.length/3,u=h.extractPoints(e);let d=u.shape;const p=u.holes;ci.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const _=p[m];ci.isClockWise(_)===!0&&(p[m]=_.reverse())}const v=ci.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){const _=d[m];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){const _=v[m],y=_[0]+f,M=_[1]+f,b=_[2]+f;n.push(y,M,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return M0(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const a=e[t.shapes[i]];n.push(a)}return new Yl(n,t.curveSegments)}}function M0(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class Ii extends me{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new I,u=new I,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const _=[],y=g/n,M=a+y*o,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b);let x=0;g===0&&a===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const R=w/e,A=i+R*s;f.x=-S*Math.cos(A),f.y=b,f.z=S*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(R+x,1-y),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const y=h[g][_+1],M=h[g][_],b=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&d.push(y,M,S),(g!==n-1||c<Math.PI)&&d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kl extends me{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],f=[],u=new I,d=new I,p=new I;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let g=0;g<=i;g++){const _=g/i*s;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/i),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const g=(i+1)*v+m-1,_=(i+1)*(v-1)+m-1,y=(i+1)*(v-1)+m,M=(i+1)*v+m;c.push(g,_,M),c.push(_,y,M)}this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Gs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];if(eu(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(eu(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function en(r){const t={};for(let e=0;e<r.length;e++){const n=Gs(r[e]);for(const i in n)t[i]=n[i]}return t}function eu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function y0(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function sd(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const S0={clone:Gs,merge:en};var b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new zt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class T0 extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Yn extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mn extends Yn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class E0 extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class A0 extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ei(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function mr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function R0(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function nu(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let c=0;c!==t;++c)i[a++]=r[o+c]}return i}function C0(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class Vs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class P0 extends Vs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ph:s=t,o=2*e-n;break;case mh:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ph:a=t,c=2*n-e;break;case mh:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,y=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let b=0;b!==o;++b)s[b]=g*a[h+b]+_*a[l+b]+y*a[c+b]+M*a[f+b];return s}}class L0 extends Vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*f+a[c+u]*h;return s}}class D0 extends Vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class I0 extends Vs{interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){const p=(n-e)/(i-e),v=1-p;for(let m=0;m!==o;++m)s[m]=a[l+m]*v+a[c+m]*p;return s}const u=o*2,d=t-1;for(let p=0;p!==o;++p){const v=a[l+p],m=a[c+p],g=d*u+p*2,_=f[g],y=f[g+1],M=t*u+p*2,b=h[M],S=h[M+1],x=U0(n,e,_,b,i);s[p]=rd(x,v,y,S,m)}return s}}function rd(r,t,e,n,i){const s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function N0(r,t,e,n,i){const s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function U0(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){const o=rd(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;const c=N0(s,t,e,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}class Bn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ei(e,this.TimeBufferType),this.values=Ei(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ei(t.times,Array),values:Ei(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),mr(t.settings)&&(n.settings={inTangents:Ei(t.settings.inTangents,Array),outTangents:Ei(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new D0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new L0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new P0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new I0(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case Cr:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;mr(this.settings)&&(iu(this.settings.inTangents,t),iu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;mr(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Yp(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yo,s=t.length-1;let a=1;for(let o=1;o<s;++o){let c=!1;const l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{const f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){const v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,mr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function iu(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function su(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Cr;class Ws extends Bn{constructor(t,e,n){super(t,e,n)}}Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Rr;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class ad extends Bn{constructor(t,e,n,i){super(t,e,n,i)}}ad.prototype.ValueTypeName="color";class Fr extends Bn{constructor(t,e,n,i){super(t,e,n,i)}}Fr.prototype.ValueTypeName="number";class F0 extends Vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e);let l=t*o;for(let h=l+o;l!==h;l+=4)ze.slerpFlat(s,0,a,l-o,a,l,c);return s}}class Or extends Bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new F0(this.times,this.values,this.getValueSize(),t)}}Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;class qs extends Bn{constructor(t,e,n){super(t,e,n)}}qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Rr;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Qa extends Bn{constructor(t,e,n,i){super(t,e,n,i)}}Qa.prototype.ValueTypeName="vector";class O0{constructor(t="",e=-1,n=[],i=Np){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=On(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(B0(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(Bn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const h=R0(c);c=nu(c,1,h),l=nu(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Fr(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],h=l.name.match(s);if(h&&h.length>1){const f=h[1];let u=i[f];u||(i[f]=u=[]),u.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function z0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fr;case"vector":case"vector2":case"vector3":case"vector4":return Qa;case"color":return ad;case"quaternion":return Or;case"bool":case"boolean":return Ws;case"string":return qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function B0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=z0(r.type);if(r.times===void 0){const n=[],i=[];C0(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),mr(r.settings)&&(e.settings={inTangents:Ei(r.settings.inTangents,Float32Array),outTangents:Ei(r.settings.outTangents,Float32Array)}),e}const li={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(ru(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!ru(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function ru(r){try{const t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class k0{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){const d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const G0=new k0;class Xs{constructor(t){this.manager=t!==void 0?t:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";const si={};class H0 extends Error{constructor(t,e){super(t),this.response=e}}class od extends Xs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=li.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(si[t]!==void 0){si[t].push({onLoad:e,onProgress:n,onError:i});return}si[t]=[],si[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=si[t],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0;let v=0;const m=new ReadableStream({start(g){_();function _(){f.read().then(({done:y,value:M})=>{if(y)g.close();else{v+=M.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let S=0,x=h.length;S<x;S++){const w=h[S];w.onProgress&&w.onProgress(b)}g.enqueue(M),_()}},y=>{g.error(y)})}}});return new Response(m)}else throw new H0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{li.add(`file:${t}`,l);const h=si[t];delete si[t];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=si[t];if(h===void 0)throw this.manager.itemError(t),l;delete si[t];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ys=new WeakMap;class V0 extends Xs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=li.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let f=ys.get(a);f===void 0&&(f=[],ys.set(a,f)),f.push({onLoad:e,onError:i})}return a}const o=Lr("img");function c(){h(),e&&e(this);const f=ys.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}ys.delete(this),s.manager.itemEnd(t)}function l(f){h(),i&&i(f),li.remove(`image:${t}`);const u=ys.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onError&&p.onError(f)}ys.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),li.add(`image:${t}`,o),s.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class $l extends Xs{constructor(t){super(t)}load(t,e,n,i){const s=new ke,a=new V0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Zl extends Ae{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const $o=new zt,au=new I,ou=new I;class Jl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){$o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($o,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;t.coordinateSystem===Pr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ya=new I,Sa=new ze,Gn=new I;let cd=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ya,Sa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Sa,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ya,Sa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Sa,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const bi=new I,cu=new ht,lu=new ht;class sn extends cd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,cu,lu),e.subVectors(lu,cu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class W0 extends Jl{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=zs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class q0 extends Zl{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new W0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class X0 extends Jl{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}}class Y0 extends Zl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new X0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Hr extends cd{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class K0 extends Jl{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $0 extends Zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new K0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class br{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Vr extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Zo=new WeakMap;class Z0 extends Xs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=li.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(l=>{Zo.has(a)===!0?(i&&i(Zo.get(a)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(l),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return li.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Zo.set(c,l),li.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});li.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ss=-90,bs=1;class ja extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sn(Ss,bs,t,e);i.layers=this.layers,this.add(i);const s=new sn(Ss,bs,t,e);s.layers=this.layers,this.add(s);const a=new sn(Ss,bs,t,e);a.layers=this.layers,this.add(a);const o=new sn(Ss,bs,t,e);o.layers=this.layers,this.add(o);const c=new sn(Ss,bs,t,e);c.layers=this.layers,this.add(c);const l=new sn(Ss,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class J0 extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Ql="\\[\\]\\.:\\/",Q0=new RegExp("["+Ql+"]","g"),jl="[^"+Ql+"]",j0="[^"+Ql.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",jl),eg=/(WCOD+)?/.source.replace("WCOD",j0),ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),sg=new RegExp("^"+tg+eg+ng+ig+"$"),rg=["material","materials","bones","map"];class ag{constructor(t,e,n){const i=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class xe{constructor(t,e,n){this.path=e,this.parsedPath=n||xe.parseTrackName(e),this.node=xe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new xe.Composite(t,e,n):new xe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(t){const e=sg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);rg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=xe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[i];if(a===void 0){const l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}xe.Composite=ag;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function hu(r,t,e,n){const i=og(n);switch(e){case Pf:return r*t;case Rl:return r*t/i.components*i.byteLength;case Cl:return r*t/i.components*i.byteLength;case es:return r*t*2/i.components*i.byteLength;case Pl:return r*t*2/i.components*i.byteLength;case Al:return r*t*3/i.components*i.byteLength;case pn:return r*t*4/i.components*i.byteLength;case Ll:return r*t*4/i.components*i.byteLength;case Ia:case Na:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wc:case Ec:return Math.max(r,16)*Math.max(t,8)/4;case bc:case Tc:return Math.max(r,8)*Math.max(t,8)/2;case Ac:case Rc:case Pc:case Lc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Cc:case Wa:case Dc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case qc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Yc:case Kc:case $c:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Zc:case Jc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case qa:case Qc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function og(r){switch(r){case fn:case Af:return{byteLength:1,components:1};case Ar:case Rf:case vn:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case Un:case bl:case wn:return{byteLength:4,components:1};case Cf:case El:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ld(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function cg(r){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,f=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(r.bindBuffer(l,o),f.length===0)r.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const v=f[d];r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,ov=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xv=`#if defined( USE_POINTS_UV )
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
#endif`,_v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wv=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform float backgroundBlurriness;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,mx=`#if DEPTH_PACKING == 3200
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
}`,gx=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Px=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,kx=`uniform float rotation;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:lg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:fg,alphatest_fragment:dg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:vg,batching_vertex:xg,begin_vertex:_g,beginnormal_vertex:Mg,bsdfs:yg,iridescence_fragment:Sg,bumpmap_pars_fragment:bg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Ag,color_fragment:Rg,color_pars_fragment:Cg,color_pars_vertex:Pg,color_vertex:Lg,common:Dg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Ng,displacementmap_vertex:Ug,emissivemap_fragment:Fg,emissivemap_pars_fragment:Og,colorspace_fragment:zg,colorspace_pars_fragment:Bg,envmap_fragment:kg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Hg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:tv,envmap_vertex:Wg,fog_vertex:qg,fog_pars_vertex:Xg,fog_fragment:Yg,fog_pars_fragment:Kg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Zg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:Qg,lights_pars_begin:jg,lights_toon_fragment:ev,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:av,lights_fragment_begin:ov,lights_fragment_maps:cv,lights_fragment_end:lv,lightprobes_pars_fragment:hv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:vv,map_particle_pars_fragment:xv,metalnessmap_fragment:_v,metalnessmap_pars_fragment:Mv,morphinstance_vertex:yv,morphcolor_vertex:Sv,morphnormal_vertex:bv,morphtarget_pars_vertex:wv,morphtarget_vertex:Tv,normal_fragment_begin:Ev,normal_fragment_maps:Av,normal_pars_fragment:Rv,normal_pars_vertex:Cv,normal_vertex:Pv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:Uv,opaque_fragment:Fv,packing:Ov,premultiplied_alpha_fragment:zv,project_vertex:Bv,dithering_fragment:kv,dithering_pars_fragment:Gv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:qv,shadowmap_vertex:Xv,shadowmask_pars_fragment:Yv,skinbase_vertex:Kv,skinning_pars_vertex:$v,skinning_vertex:Zv,skinnormal_vertex:Jv,specularmap_fragment:Qv,specularmap_pars_fragment:jv,tonemapping_fragment:tx,tonemapping_pars_fragment:ex,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:sx,uv_pars_vertex:rx,uv_vertex:ax,worldpos_vertex:ox,background_vert:cx,background_frag:lx,backgroundCube_vert:hx,backgroundCube_frag:ux,cube_vert:fx,cube_frag:dx,depth_vert:px,depth_frag:mx,distance_vert:gx,distance_frag:vx,equirect_vert:xx,equirect_frag:_x,linedashed_vert:Mx,linedashed_frag:yx,meshbasic_vert:Sx,meshbasic_frag:bx,meshlambert_vert:wx,meshlambert_frag:Tx,meshmatcap_vert:Ex,meshmatcap_frag:Ax,meshnormal_vert:Rx,meshnormal_frag:Cx,meshphong_vert:Px,meshphong_frag:Lx,meshphysical_vert:Dx,meshphysical_frag:Ix,meshtoon_vert:Nx,meshtoon_frag:Ux,points_vert:Fx,points_frag:Ox,shadow_vert:zx,shadow_frag:Bx,sprite_vert:kx,sprite_frag:Gx},Et={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Wn={basic:{uniforms:en([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:en([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:en([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:en([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:en([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:en([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:en([Et.points,Et.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:en([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:en([Et.common,Et.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:en([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:en([Et.sprite,Et.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:en([Et.common,Et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:en([Et.lights,Et.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Wn.physical={uniforms:en([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const ba={r:0,b:0,g:0},Hx=new zt,hd=new jt;hd.set(-1,0,0,0,1,0,0,0,1);function Vx(r,t,e,n,i,s){const a=new Pt(0);let o=i===!0?0:1,c,l,h=null,f=0,u=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(_){let y=!1;const M=d(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),y=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(_,y){const M=d(y);M&&M.isCubeTexture?(l===void 0&&(l=new se(new di(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Gs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hd),l.material.toneMapped=oe.getTransfer(M.colorSpace)!==ve,(h!==M||f!==M.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new se(new an(2,2),new Pe({name:"BackgroundMaterial",uniforms:Gs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(ba,sd(r)),e.buffers.color.setClear(ba.r,ba.g,ba.b,y,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:v,dispose:g}}function Wx(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(P,D,B,L,k){let V=!1;const F=f(P,L,B,D);s!==F&&(s=F,l(s.object)),V=d(P,L,B,k),V&&p(P,L,B,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(P,D,B,L),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return r.createVertexArray()}function l(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function f(P,D,B,L){const k=L.wireframe===!0;let V=n[D.id];V===void 0&&(V={},n[D.id]=V);const F=P.isInstancedMesh===!0?P.id:0;let tt=V[F];tt===void 0&&(tt={},V[F]=tt);let G=tt[B.id];G===void 0&&(G={},tt[B.id]=G);let $=G[k];return $===void 0&&($=u(c()),G[k]=$),$}function u(P){const D=[],B=[],L=[];for(let k=0;k<e;k++)D[k]=0,B[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,D,B,L){const k=s.attributes,V=D.attributes;let F=0;const tt=B.getAttributes();for(const G in tt)if(tt[G].location>=0){const Y=k[G];let ot=V[G];if(ot===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor)),Y===void 0||Y.attribute!==ot||ot&&Y.data!==ot.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function p(P,D,B,L){const k={},V=D.attributes;let F=0;const tt=B.getAttributes();for(const G in tt)if(tt[G].location>=0){let Y=V[G];Y===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));const ot={};ot.attribute=Y,Y&&Y.data&&(ot.data=Y.data),k[G]=ot,F++}s.attributes=k,s.attributesNum=F,s.index=L}function v(){const P=s.newAttributes;for(let D=0,B=P.length;D<B;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){const B=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;B[P]=1,L[P]===0&&(r.enableVertexAttribArray(P),L[P]=1),k[P]!==D&&(r.vertexAttribDivisor(P,D),k[P]=D)}function _(){const P=s.newAttributes,D=s.enabledAttributes;for(let B=0,L=D.length;B<L;B++)D[B]!==P[B]&&(r.disableVertexAttribArray(B),D[B]=0)}function y(P,D,B,L,k,V,F){F===!0?r.vertexAttribIPointer(P,D,B,k,V):r.vertexAttribPointer(P,D,B,L,k,V)}function M(P,D,B,L){v();const k=L.attributes,V=B.getAttributes(),F=D.defaultAttributeValues;for(const tt in V){const G=V[tt];if(G.location>=0){let $=k[tt];if($===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){const Y=$.normalized,ot=$.itemSize,gt=t.get($);if(gt===void 0)continue;const X=gt.buffer,rt=gt.type,Tt=gt.bytesPerElement,Lt=rt===r.INT||rt===r.UNSIGNED_INT||$.gpuType===bl;if($.isInterleavedBufferAttribute){const yt=$.data,Ot=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,ge=$.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Bt=0;Bt<G.locationSize;Bt++)g(G.location+Bt,yt.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)m(G.location+Bt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let Bt=0;Bt<G.locationSize;Bt++)y(G.location+Bt,ot/G.locationSize,rt,Y,Ot*Tt,(ge+ot/G.locationSize*Bt)*Tt,Lt)}else{if($.isInstancedBufferAttribute){for(let yt=0;yt<G.locationSize;yt++)g(G.location+yt,$.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let yt=0;yt<G.locationSize;yt++)m(G.location+yt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let yt=0;yt<G.locationSize;yt++)y(G.location+yt,ot/G.locationSize,rt,Y,ot*Tt,ot/G.locationSize*yt*Tt,Lt)}}else if(F!==void 0){const Y=F[tt];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(G.location,Y);break;case 3:r.vertexAttrib3fv(G.location,Y);break;case 4:r.vertexAttrib4fv(G.location,Y);break;default:r.vertexAttrib1fv(G.location,Y)}}}}_()}function b(){R();for(const P in n){const D=n[P];for(const B in D){const L=D[B];for(const k in L){const V=L[k];for(const F in V)h(V[F].object),delete V[F];delete L[k]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;const D=n[P.id];for(const B in D){const L=D[B];for(const k in L){const V=L[k];for(const F in V)h(V[F].object),delete V[F];delete L[k]}}delete n[P.id]}function x(P){for(const D in n){const B=n[D];for(const L in B){const k=B[L];if(k[P.id]===void 0)continue;const V=k[P.id];for(const F in V)h(V[F].object),delete V[F];delete k[P.id]}}}function w(P){for(const D in n){const B=n[D],L=P.isInstancedMesh===!0?P.id:0,k=B[L];if(k!==void 0){for(const V in k){const F=k[V];for(const tt in F)h(F[tt].object),delete F[tt];delete k[V]}delete B[L],Object.keys(B).length===0&&delete n[D]}}}function R(){A(),a=!0,s!==i&&(s=i,l(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function qx(r,t,e){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Xx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==pn&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const w=x===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fn&&x!==wn&&!w&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:S}}function Yx(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Ti,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=r.get(f);if(!i||p===null||p.length===0||s&&!m)s?h(null):l();else{const _=s?0:n,y=_*4;let M=g.clippingState||null;c.value=M,M=h(p,u,y,d);for(let b=0;b!==y;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=d;y!==v;++y,M+=4)a.copy(f[y]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class lo extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Yf(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new di(5,5,5),s=new Pe({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Ls});s.uniforms.tEquirect.value=e;const a=new se(i,s),o=e.minFilter;return e.minFilter===bn&&(e.minFilter=De),new ja(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const uu=256,Kx=3,$x=20,ud=256,fd=16,Zx=3,Jx=new I,Qx=new Pt;class zr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ja(1,10,null),this._boxMesh=new se(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=Jx}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Qx));const m=new ja(n,i,h);return m.position.copy(o),m.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(uu,Of(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===Er?this._setSize(t.image.length===0?uu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=fu(t,!1,!1),n=Math.log2(t)-Kx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Fs||t.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=du()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jx(),this._integrationMaterial=t_());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/fd);for(let a=0;a<=n;a++){const o=zr.lodToRoughness(a,n);if(a>n-Zx)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(ud*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e_());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function fu(r,t,e){return new lo(r,{minFilter:bn,generateMipmaps:t,type:vn,colorSpace:xn,depthBuffer:e})}function Wr(r,t,e){return new Pe({name:r,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Qe,blending:Ls,depthTest:!1,depthWrite:!1})}function jx(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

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
	`)}function t_(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function e_(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$x}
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
	`)}function du(){return Wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pu(){return Wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function n_(r){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){const d=u.mapping;if(d===_o||d===Mo)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new lo(p.height);return v.fromEquirectangularTexture(r,u),t.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,p=d===_o||d===Mo,v=d===Fs||d===Er;if(p||v){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new zr(r)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return p&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new zr(r)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===_o?u.mapping=Fs:d===Mo&&(u.mapping=Er),u}function c(u){let d=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function l(u){const d=u.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function i_(r){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Is("WebGLRenderer: "+n+" extension not supported."),i}}}function s_(r,t,e,n){const i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const v=s.get(p);v&&(t.remove(v),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],r.ARRAY_BUFFER)}function f(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?Hf:Gf,M=new y(Math.ceil(_/3)*6,1),b=M.array;if(v!==null){const x=v.array;g=v.version;for(let w=0,R=0;w<_;w+=3){const A=x[w+0],P=x[w+1],D=x[w+2];b[R++]=A,b[R++]=P,b[R++]=P,b[R++]=D,b[R++]=D,b[R++]=A}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){const R=x+0,A=x+1,P=x+2;b[w++]=R,b[w++]=A,b[w++]=A,b[w++]=P,b[w++]=P,b[w++]=R}}M.version=g;const S=s.get(p);S&&t.remove(S),s.set(p,M)}function u(p){const v=s.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(const p in i){const v=i[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function r_(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,u){r.drawElements(n,u,s,f*a),e.update(u,n,1)}function l(f,u,d){d!==0&&(r.drawElementsInstanced(n,u,s,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function a_(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function o_(r,t,e){const n=new WeakMap,i=new pe;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let A=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var d=A;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let b=o.attributes.position.count*M,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const x=new Float32Array(b*S*4*f),w=new zf(x,b,S,f);w.type=wn,w.needsUpdate=!0;const R=M*4;for(let P=0;P<f;P++){const D=g[P],B=_[P],L=y[P],k=b*S*4*P;for(let V=0;V<D.count;V++){const F=V*R;p===!0&&(i.fromBufferAttribute(D,V),x[k+F+0]=i.x,x[k+F+1]=i.y,x[k+F+2]=i.z,x[k+F+3]=0),v===!0&&(i.fromBufferAttribute(B,V),x[k+F+4]=i.x,x[k+F+5]=i.y,x[k+F+6]=i.z,x[k+F+7]=0),m===!0&&(i.fromBufferAttribute(L,V),x[k+F+8]=i.x,x[k+F+9]=i.y,x[k+F+10]=i.z,x[k+F+11]=L.itemSize===4?i.w:1)}}u={count:f,texture:w,size:new ht(b,S)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",v),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function c_(r,t,e,n,i){let s=new WeakMap;function a(l){const h=i.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const l_={[_f]:"LINEAR_TONE_MAPPING",[Mf]:"REINHARD_TONE_MAPPING",[yf]:"CINEON_TONE_MAPPING",[Sl]:"ACES_FILMIC_TONE_MAPPING",[bf]:"AGX_TONE_MAPPING",[wf]:"NEUTRAL_TONE_MAPPING",[Sf]:"CUSTOM_TONE_MAPPING"};function h_(r,t,e,n,i,s){const a=new rn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new me;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));const f=new T0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,f),d=new Hr(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,_=null,y=[],M=!1;this.setSize=function(b,S){a.setSize(b,S),o!==null&&o.setSize(b,S),c!==null&&c.setSize(b,S);for(let x=0;x<y.length;x++){const w=y[x];w.setSize&&w.setSize(b,S)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;const S=a.width,x=a.height;y.length>0&&o===null&&(o=new rn(S,x,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new rn(S,x,{type:vn,depthBuffer:!1,stencilBuffer:!1}));const w=i===!0&&y.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new ns(S,x),s===!0&&(l.format=Ri,l.type=Os)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<y.length;R++){const A=y[R];A.setSize&&A.setSize(S,x),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(b,S){if(m||b.toneMapping===hi&&y.length===0)return!1;if(_=S,S!==null){const x=S.width,w=S.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(b,S){b.toneMapping=g,m=!0;let x=a,w=o;for(let R=0;R<y.length;R++){const A=y[R];A.enabled!==!1&&(A.render(b,w,x,S),A.needsSwap!==!1&&(x=w,w=w===o?c:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,f.defines={},oe.getTransfer(p)===ve&&(f.defines.SRGB_TRANSFER="");const R=l_[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(_),b.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const dd=new ke,pd=new ns(1,1),md=new Kf(1),gd=new zf,vd=new xm,xd=new Yf,mu=[],gu=[],vu=new Float32Array(16),xu=new Float32Array(9),_u=new Float32Array(4);function Ys(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=mu[i];if(s===void 0&&(s=new Float32Array(i),mu[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ge(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ho(r,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function u_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function f_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function d_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function p_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function m_(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;_u.set(n),r.uniformMatrix2fv(this.addr,!1,_u),He(e,n)}}function g_(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;xu.set(n),r.uniformMatrix3fv(this.addr,!1,xu),He(e,n)}}function v_(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;vu.set(n),r.uniformMatrix4fv(this.addr,!1,vu),He(e,n)}}function x_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function __(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function M_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function y_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function S_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function b_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function w_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function T_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function uo(r){return r.version===0&&(r.compareFunction=Nf,r.needsUpdate=!0),r}function E_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=uo(pd):s=dd,e.setTexture2D(t||s,i)}function A_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vd,i)}function R_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=uo(md):s=xd,e.setTextureCube(t||s,i)}function C_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gd,i)}function P_(r){switch(r){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return v_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return M_;case 35669:case 35673:return y_;case 5125:return S_;case 36294:return b_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function L_(r,t){r.uniform1fv(this.addr,t)}function D_(r,t){const e=Ys(t,this.size,2);r.uniform2fv(this.addr,e)}function I_(r,t){const e=Ys(t,this.size,3);r.uniform3fv(this.addr,e)}function N_(r,t){const e=Ys(t,this.size,4);r.uniform4fv(this.addr,e)}function U_(r,t){const e=Ys(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function F_(r,t){const e=Ys(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function O_(r,t){const e=Ys(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function z_(r,t){r.uniform1iv(this.addr,t)}function B_(r,t){r.uniform2iv(this.addr,t)}function k_(r,t){r.uniform3iv(this.addr,t)}function G_(r,t){r.uniform4iv(this.addr,t)}function H_(r,t){r.uniform1uiv(this.addr,t)}function V_(r,t){r.uniform2uiv(this.addr,t)}function W_(r,t){r.uniform3uiv(this.addr,t)}function q_(r,t){r.uniform4uiv(this.addr,t)}function X_(r,t,e){const n=this.cache,i=t.length,s=ho(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),He(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=uo(pd):a=dd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function Y_(r,t,e){const n=this.cache,i=t.length,s=ho(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||vd,s[a])}function K_(r,t,e){const n=this.cache,i=t.length,s=ho(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),He(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=uo(md):a=xd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,s[o])}function $_(r,t,e){const n=this.cache,i=t.length,s=ho(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||gd,s[a])}function Z_(r){switch(r){case 5126:return L_;case 35664:return D_;case 35665:return I_;case 35666:return N_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return G_;case 5125:return H_;case 36294:return V_;case 36295:return W_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return $_}}class J_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P_(e.type)}}class Q_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z_(e.type)}}class j_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Jo=/(\w+)(\])?(\[|\.)?/g;function Mu(r,t){r.seq.push(t),r.map[t.id]=t}function tM(r,t,e){const n=r.name,i=n.length;for(Jo.lastIndex=0;;){const s=Jo.exec(n),a=Jo.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Mu(e,l===void 0?new J_(o,r,t):new Q_(o,r,t));break}else{let f=e.map[o];f===void 0&&(f=new j_(o),Mu(e,f)),e=f}}}class Oa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);tM(o,c,this)}const i=[],s=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function yu(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const eM=37297;let nM=0;function iM(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Su=new jt;function sM(r){oe._getMatrix(Su,oe.workingColorSpace,r);const t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(r)){case Xa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function bu(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+iM(r.getShaderSource(t),o)}else return s}function rM(r,t){const e=sM(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const aM={[_f]:"Linear",[Mf]:"Reinhard",[yf]:"Cineon",[Sl]:"ACESFilmic",[bf]:"AgX",[wf]:"Neutral",[Sf]:"Custom"};function oM(r,t){const e=aM[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wa=new I;function cM(){oe.getLuminanceCoefficients(wa);const r=wa.x.toFixed(4),t=wa.y.toFixed(4),e=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function hM(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uM(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function gr(r){return r!==""}function wu(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fM=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(r){return r.replace(fM,dM)}function dM(r,t){const e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rl(e)}const pM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(r){return r.replace(pM,mM)}function mM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Au(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}const gM={[La]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function vM(r){return gM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xM={[Er]:"ENVMAP_MODE_REFRACTION"};function _M(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":xM[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const MM={[xf]:"ENVMAP_BLENDING_MULTIPLY",[Lp]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function yM(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":MM[r.combine]||"ENVMAP_BLENDING_NONE"}function SM(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=vM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_M(e),f=yM(e),u=lM(e),d=hM(s),p=i.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gr).join(`
`),m.length>0&&(m+=`
`)):(v=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),m=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?ne.tonemapping_pars_fragment:"",e.toneMapping!==hi?oM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,rM("linearToOutputTexel",e.outputColorSpace),cM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),a=rl(a),a=wu(a,e),a=Tu(a,e),o=rl(o),o=wu(o,e),o=Tu(o,e),a=Eu(a),o=Eu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+v+a,y=g+m+o,M=yu(i,i.VERTEX_SHADER,_),b=yu(i,i.FRAGMENT_SHADER,y);i.attachShader(p,M),i.attachShader(p,b),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(r.debug.checkShaderErrors){const P=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(M)||"",B=i.getShaderInfoLog(b)||"",L=P.trim(),k=D.trim(),V=B.trim();let F=!0,tt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,b);else{const G=bu(i,M,"vertex"),$=bu(i,b,"fragment");Kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+G+`
`+$)}else L!==""?kt("WebGLProgram: Program Info Log:",L):(k===""||V==="")&&(tt=!1);tt&&(A.diagnostics={runnable:F,programLog:L,vertexShader:{log:k,prefix:v},fragmentShader:{log:V,prefix:m}})}i.deleteShader(M),i.deleteShader(b),x=new Oa(i,p),w=uM(i,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,eM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}let bM=0;class wM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new TM(t),e.set(t,n)),n}}class TM{constructor(t){this.id=bM++,this.code=t,this.usedTimes=0}}function EM(r){return r===es||r===Wa||r===qa}function AM(r,t,e,n,i,s){const a=new Bf,o=new wM,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,R,A,P,D){const B=A.fog,L=P.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||k,V),tt=u[x.type];let G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&kt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Y=$!==void 0?$.length:0;let ot=0;L.morphAttributes.position!==void 0&&(ot=1),L.morphAttributes.normal!==void 0&&(ot=2),L.morphAttributes.color!==void 0&&(ot=3);let gt,X,rt,Tt;if(tt){const bt=Wn[tt];gt=bt.vertexShader,X=bt.fragmentShader}else{gt=x.vertexShader,X=x.fragmentShader;const bt=o.getVertexShaderStage(x),fe=o.getFragmentShaderStage(x);o.update(x,bt,fe),rt=bt.id,Tt=fe.id}const Lt=r.getRenderTarget(),yt=r.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,ge=P.isBatchedMesh===!0,Bt=!!x.map,Zt=!!x.matcap,qt=!!F,it=qt&&F.isPMREMTexture===!0,Q=!!x.aoMap,U=!!x.lightMap,pt=!!x.bumpMap&&x.wireframe===!1,st=!!x.normalMap,Ct=!!x.displacementMap,St=!!x.emissiveMap,Ht=!!x.metalnessMap,Xt=!!x.roughnessMap,te=x.anisotropy>0,z=x.clearcoat>0,Me=x.diffuseRoughness>0,$t=x.dispersion>0,he=x.retroreflectivity>0,vt=x.iridescence>0,Te=x.sheen>0,Gt=x.transmission>0,Vt=te&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,at=Me&&!!x.diffuseRoughnessMap,et=vt&&!!x.iridescenceMap,lt=vt&&!!x.iridescenceThicknessMap,ut=Te&&!!x.sheenColorMap,nt=Te&&!!x.sheenRoughnessMap,Z=!!x.specularMap,_t=!!x.specularColorMap,N=!!x.specularIntensityMap,j=Gt&&!!x.transmissionMap,J=Gt&&!!x.thicknessMap,mt=!!x.gradientMap,ft=!!x.alphaMap,dt=x.alphaTest>0,Ut=!!x.alphaHash,Yt=!!x.extensions;let ct=hi;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ct=r.toneMapping);const Nt=it?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Jt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:gt,fragmentShader:X,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:ge,batchingColor:ge&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,outputColorSpace:Lt===null?r.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:Zt,envMap:qt,envMapMode:qt&&F.mapping,envMapPMREM:it,envMapMaxLod:it?Nt.length-1:null,envMapSize:it?Nt[0].width:null,aoMap:Q,lightMap:U,bumpMap:pt,normalMap:st,displacementMap:Ct,emissiveMap:St,normalMapObjectSpace:st&&x.normalMapType===Df,normalMapTangentSpace:st&&x.normalMapType===tl,packedNormalMap:st&&x.normalMapType===tl&&EM(x.normalMap.format),metalnessMap:Ht,roughnessMap:Xt,anisotropy:te,anisotropyMap:Vt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:Me,diffuseRoughnessMap:at,dispersion:$t,retroreflection:he,iridescence:vt,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:Te,sheenColorMap:ut,sheenRoughnessMap:nt,specularMap:Z,specularColorMap:_t,specularIntensityMap:N,transmission:Gt,transmissionMap:j,thicknessMap:J,gradientMap:mt,opaque:x.transparent===!1&&x.blending===xr&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:dt,alphaHash:Ut,combine:x.combine,mapUv:Bt&&d(x.map.channel),aoMapUv:Q&&d(x.aoMap.channel),lightMapUv:U&&d(x.lightMap.channel),bumpMapUv:pt&&d(x.bumpMap.channel),normalMapUv:st&&d(x.normalMap.channel),displacementMapUv:Ct&&d(x.displacementMap.channel),emissiveMapUv:St&&d(x.emissiveMap.channel),metalnessMapUv:Ht&&d(x.metalnessMap.channel),roughnessMapUv:Xt&&d(x.roughnessMap.channel),anisotropyMapUv:Vt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(x.sheenRoughnessMap.channel),specularMapUv:Z&&d(x.specularMap.channel),specularColorMapUv:_t&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:j&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(st||te),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Bt||ft),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&st===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ot,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:ct,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&oe.getTransfer(x.map.colorSpace)===ve,decodeVideoTextureEmissive:St&&x.emissiveMap.isVideoTexture===!0&&oe.getTransfer(x.emissiveMap.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===be,flipSided:x.side===Qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function v(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x),w.push(r.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const w=u[x.type];let R;if(w){const A=Wn[w];R=S0.clone(A.uniforms)}else R=x.uniforms;return R}function y(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new SM(r,w,x,i),l.push(R),h.set(w,R)),R}function M(x){if(--x.usedTimes===0){const w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:S}}function RM(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function CM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Ru(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Cu(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,m,g){let _=r[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},r[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function c(u,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);const y=o(u,d,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):e.push(y)}function l(u,d,p,v,m,g){const _=o(u,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||CM),n.length>1&&n.sort(d||Ru),i.length>1&&i.sort(d||Ru)}function f(){for(let u=t,d=r.length;u<d;u++){const p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:f,sort:h}}function PM(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Cu,r.set(n,[a])):i>=s.length?(a=new Cu,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function LM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Pt};break;case"SpotLight":e={position:new I,direction:new I,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function DM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let IM=0;function NM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function UM(r){const t=new LM,e=DM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,s=new zt,a=new zt;function o(l){let h=0,f=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,_=0,y=0,M=0,b=0,S=0,x=0,w=0,R=0,A=0;l.sort(NM);for(let D=0,B=l.length;D<B;D++){const L=l[D],k=L.color,V=L.intensity,F=L.distance;let tt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===es?tt=L.shadow.map.texture:tt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*V,f+=k.g*V,u+=k.b*V;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],V);A++}else if(L.isSunLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,Y=e.get(L);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=tt;const ot=$.getViewportCount();for(let gt=0;gt<ot;gt++)n.sunShadowMatrix[v+gt]=$.getMatrix(gt),n.sunShadowCascade[v+gt]=$._cascadeData[gt];v+=ot,p++}n.sun[d]=G,d++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,Y=e.get(L);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=G,m++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(k).multiplyScalar(V),G.distance=F,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[_]=G;const $=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,$.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=$.matrix,L.castShadow){const Y=e.get(L);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=tt,x++}_++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(k).multiplyScalar(V),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=G,y++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const $=L.shadow,Y=e.get(L);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,Y.shadowCameraNear=$.camera.near,Y.shadowCameraFar=$.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=G,g++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(V),G.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[M]=G,M++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==M||P.numSunShadows!==p||P.numDirectionalShadows!==b||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=M,P.numSunShadows=p,P.numDirectionalShadows=b,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=A,n.version=IM++)}function c(l,h){let f=0,u=0,d=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){const M=l[_];if(M.isSunLight){const b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),f++}else if(M.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),u++}else if(M.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Pu(r){const t=new UM(r),e=[],n=[],i=[];function s(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function FM(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Pu(r),t.set(i,[o])):s>=a.length?(o=new Pu(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const OM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zM=`uniform sampler2D shadow_pass;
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
}`,BM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],kM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Lu=new zt,lr=new I,Qo=new I;function GM(r,t,e){let n=new Dr;const i=new ht,s=new ht,a=new pe,o=new E0,c=new A0,l={},h=e.maxTextureSize,f={[Pi]:Qe,[Qe]:Pi,[be]:be},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:OM,fragmentShader:zM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new me;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let g=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===gp&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=La);const R=r.getRenderTarget(),A=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Ls),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=g!==this.type;B&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=S.length;L<k;L++){const V=S[L],F=V.shadow;if(F===void 0){kt("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const tt=F.getFrameExtents();i.multiply(tt),s.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,F.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,F.mapSize.y=s.y));const G=r.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||B===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===fr){if(V.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new rn(i.x,i.y,{format:es,type:vn,minFilter:De,magFilter:De,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new ns(i.x,i.y,wn),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=Li,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Be,F.map.depthTexture.magFilter=Be}else V.isPointLight?(F.map=new lo(i.x),F.map.depthTexture=new Kf(i.x,Un)):(F.map=new rn(i.x,i.y),F.map.depthTexture=new ns(i.x,i.y,Un)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=Li,this.type===La?(F.map.depthTexture.compareFunction=G?If:Dl,F.map.depthTexture.minFilter=De,F.map.depthTexture.magFilter=De):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Be,F.map.depthTexture.magFilter=Be);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);const $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,w);const Y=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let ot=0;ot<$;ot++){const gt=F.getCamera(ot);if(V.isPointLight){const X=F.camera,rt=F.matrix,Tt=V.distance||X.far;Tt!==X.far&&(X.far=Tt,X.updateProjectionMatrix()),lr.setFromMatrixPosition(V.matrixWorld),X.position.copy(lr),Qo.copy(X.position),Qo.add(BM[ot]),X.up.copy(kM[ot]),X.lookAt(Qo),X.updateMatrixWorld(),rt.makeTranslation(-lr.x,-lr.y,-lr.z),Lu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Lu,X.coordinateSystem,X.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)r.setRenderTarget(F.map,ot),r.clear();else{ot===0&&(r.setRenderTarget(F.map),r.clear());const X=F.getViewport(ot);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),D.viewport(a)}n=F.getFrustum(ot),M(x,w,gt,V,Y,this.type)}F.isPointLightShadow!==!0&&this.type===fr&&_(F,w),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(R,A,P)};function _(S,x){const w=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new rn(i.x,i.y,{format:es,type:vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(x,null,w,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(x,null,w,d,v,null)}function y(S,x,w,R){let A=null;const P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?c:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const D=A.uuid,B=x.uuid;let L=l[D];L===void 0&&(L={},l[D]=L);let k=L[B];k===void 0&&(k=A.clone(),L[B]=k,x.addEventListener("dispose",b)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,R===fr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=r.properties.get(A);D.light=w}return A}function M(S,x,w,R,A,P){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===fr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const L=t.update(S),k=S.material;if(Array.isArray(k)){const V=L.groups;for(let F=0,tt=V.length;F<tt;F++){const G=V[F],$=k[G.materialIndex];if($&&$.visible){const Y=y(S,$,R,P);S.onBeforeShadow(r,S,x,w,L,Y,G),r.renderBufferDirect(w,null,L,Y,S,G),S.onAfterShadow(r,S,x,w,L,Y,G)}}}else if(k.visible){const V=y(S,k,R,P);S.onBeforeShadow(r,S,x,w,L,V,null),r.renderBufferDirect(w,null,L,V,S,null),S.onAfterShadow(r,S,x,w,L,V,null)}}const B=S.children;for(let L=0,k=B.length;L<k;L++)M(B[L],x,w,R,A,P)}function b(S){S.target.removeEventListener("dispose",b);for(const w in l){const R=l[w],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function HM(r,t){function e(){let N=!1;const j=new pe;let J=null;const mt=new pe(0,0,0,0);return{setMask:function(ft){J!==ft&&!N&&(r.colorMask(ft,ft,ft,ft),J=ft)},setLocked:function(ft){N=ft},setClear:function(ft,dt,Ut,Yt,ct){ct===!0&&(ft*=Yt,dt*=Yt,Ut*=Yt),j.set(ft,dt,Ut,Yt),mt.equals(j)===!1&&(r.clearColor(ft,dt,Ut,Yt),mt.copy(j))},reset:function(){N=!1,J=null,mt.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,J=null,mt=null,ft=null;return{setReversed:function(dt){if(j!==dt){const Ut=t.get("EXT_clip_control");dt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),j=dt;const Yt=ft;ft=null,this.setClear(Yt)}},getReversed:function(){return j},setTest:function(dt){dt?yt(r.DEPTH_TEST):Ot(r.DEPTH_TEST)},setMask:function(dt){J!==dt&&!N&&(r.depthMask(dt),J=dt)},setFunc:function(dt){if(j&&(dt=Zp[dt]),mt!==dt){switch(dt){case gc:r.depthFunc(r.NEVER);break;case vc:r.depthFunc(r.ALWAYS);break;case xc:r.depthFunc(r.LESS);break;case Tr:r.depthFunc(r.LEQUAL);break;case _c:r.depthFunc(r.EQUAL);break;case Mc:r.depthFunc(r.GEQUAL);break;case yc:r.depthFunc(r.GREATER);break;case Sc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}mt=dt}},setLocked:function(dt){N=dt},setClear:function(dt){ft!==dt&&(ft=dt,j&&(dt=1-dt),r.clearDepth(dt))},reset:function(){N=!1,J=null,mt=null,ft=null,j=!1}}}function i(){let N=!1,j=null,J=null,mt=null,ft=null,dt=null,Ut=null,Yt=null,ct=null;return{setTest:function(Nt){N||(Nt?yt(r.STENCIL_TEST):Ot(r.STENCIL_TEST))},setMask:function(Nt){j!==Nt&&!N&&(r.stencilMask(Nt),j=Nt)},setFunc:function(Nt,Jt,bt){(J!==Nt||mt!==Jt||ft!==bt)&&(r.stencilFunc(Nt,Jt,bt),J=Nt,mt=Jt,ft=bt)},setOp:function(Nt,Jt,bt){(dt!==Nt||Ut!==Jt||Yt!==bt)&&(r.stencilOp(Nt,Jt,bt),dt=Nt,Ut=Jt,Yt=bt)},setLocked:function(Nt){N=Nt},setClear:function(Nt){ct!==Nt&&(r.clearStencil(Nt),ct=Nt)},reset:function(){N=!1,j=null,J=null,mt=null,ft=null,dt=null,Ut=null,Yt=null,ct=null}}}const s=new e,a=new n,o=new i;let c={};const l=new WeakMap;let h={},f={},u={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,M=null,b=null,S=null,x=null,w=new Pt(0,0,0),R=0,A=!1,P=null,D=null,B=null,L=null,k=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,tt=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=tt>=2);let $=null,Y={};const ot=r.getParameter(r.SCISSOR_BOX),gt=r.getParameter(r.VIEWPORT),X=new pe().fromArray(ot),rt=new pe().fromArray(gt);function Tt(N,j,J,mt){const ft=new Uint8Array(4),dt=r.createTexture();r.bindTexture(N,dt),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ut=0;Ut<J;Ut++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,mt,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(j+Ut,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return dt}const Lt={};Lt[r.TEXTURE_2D]=Tt(r.TEXTURE_2D,r.TEXTURE_2D,1),Lt[r.TEXTURE_CUBE_MAP]=Tt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[r.TEXTURE_2D_ARRAY]=Tt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Lt[r.TEXTURE_3D]=Tt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(r.DEPTH_TEST),a.setFunc(Tr),pt(!1),st(ch),yt(r.CULL_FACE),Q(Ls);function yt(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Ot(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function ge(N,j){return u[N]!==j?(r.bindFramebuffer(N,j),u[N]=j,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=j),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=j),!0):!1}function Bt(N,j){let J=p,mt=!1;if(N){J=d.get(j),J===void 0&&(J=[],d.set(j,J));const ft=N.textures;if(J.length!==ft.length||J[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,Ut=ft.length;dt<Ut;dt++)J[dt]=r.COLOR_ATTACHMENT0+dt;J.length=ft.length,mt=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,mt=!0);mt&&r.drawBuffers(J)}function Zt(N){return v!==N?(r.useProgram(N),v=N,!0):!1}const qt={[Es]:r.FUNC_ADD,[vp]:r.FUNC_SUBTRACT,[xp]:r.FUNC_REVERSE_SUBTRACT};qt[_p]=r.MIN,qt[Mp]=r.MAX;const it={[mc]:r.ZERO,[Ml]:r.ONE,[gf]:r.SRC_COLOR,[vf]:r.SRC_ALPHA,[Ep]:r.SRC_ALPHA_SATURATE,[wp]:r.DST_COLOR,[Sp]:r.DST_ALPHA,[yp]:r.ONE_MINUS_SRC_COLOR,[yl]:r.ONE_MINUS_SRC_ALPHA,[Tp]:r.ONE_MINUS_DST_COLOR,[bp]:r.ONE_MINUS_DST_ALPHA,[Ap]:r.CONSTANT_COLOR,[Rp]:r.ONE_MINUS_CONSTANT_COLOR,[Cp]:r.CONSTANT_ALPHA,[Pp]:r.ONE_MINUS_CONSTANT_ALPHA};function Q(N,j,J,mt,ft,dt,Ut,Yt,ct,Nt){if(N===Ls){m===!0&&(Ot(r.BLEND),m=!1);return}if(m===!1&&(yt(r.BLEND),m=!0),N!==_l){if(N!==g||Nt!==A){if((_!==Es||b!==Es)&&(r.blendEquation(r.FUNC_ADD),_=Es,b=Es),Nt)switch(N){case xr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qi:r.blendFunc(r.ONE,r.ONE);break;case lh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case hh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Kt("WebGLState: Invalid blending: ",N);break}else switch(N){case xr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case lh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",N);break}y=null,M=null,S=null,x=null,w.set(0,0,0),R=0,g=N,A=Nt}return}ft=ft||j,dt=dt||J,Ut=Ut||mt,(j!==_||ft!==b)&&(r.blendEquationSeparate(qt[j],qt[ft]),_=j,b=ft),(J!==y||mt!==M||dt!==S||Ut!==x)&&(r.blendFuncSeparate(it[J],it[mt],it[dt],it[Ut]),y=J,M=mt,S=dt,x=Ut),(Yt.equals(w)===!1||ct!==R)&&(r.blendColor(Yt.r,Yt.g,Yt.b,ct),w.copy(Yt),R=ct),g=N,A=!1}function U(N,j){N.side===be?Ot(r.CULL_FACE):yt(r.CULL_FACE);let J=N.side===Qe;j&&(J=!J),pt(J),N.blending===xr&&N.transparent===!1?Q(Ls):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const mt=N.stencilWrite;o.setTest(mt),mt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),St(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):Ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function pt(N){P!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),P=N)}function st(N){N!==pp?(yt(r.CULL_FACE),N!==D&&(N===ch?r.cullFace(r.BACK):N===mp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ot(r.CULL_FACE),D=N}function Ct(N){N!==B&&(F&&r.lineWidth(N),B=N)}function St(N,j,J){N?(yt(r.POLYGON_OFFSET_FILL),(L!==j||k!==J)&&(L=j,k=J,a.getReversed()&&(j=-j,J=-J),r.polygonOffset(j,J))):Ot(r.POLYGON_OFFSET_FILL)}function Ht(N){N?yt(r.SCISSOR_TEST):Ot(r.SCISSOR_TEST)}function Xt(N){N===void 0&&(N=r.TEXTURE0+V-1),$!==N&&(r.activeTexture(N),$=N)}function te(N,j,J){J===void 0&&($===null?J=r.TEXTURE0+V-1:J=$);let mt=Y[J];mt===void 0&&(mt={type:void 0,texture:void 0},Y[J]=mt),(mt.type!==N||mt.texture!==j)&&($!==J&&(r.activeTexture(J),$=J),r.bindTexture(N,j||Lt[N]),mt.type=N,mt.texture=j)}function z(){const N=Y[$];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Me(){try{r.compressedTexImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function $t(){try{r.compressedTexImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function he(){try{r.texSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function vt(){try{r.texSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Te(){try{r.compressedTexSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Gt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Vt(){try{r.texStorage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function C(){try{r.texStorage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function T(){try{r.texImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function q(){try{r.texImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function at(N){return f[N]!==void 0?f[N]:r.getParameter(N)}function et(N,j){f[N]!==j&&(r.pixelStorei(N,j),f[N]=j)}function lt(N){X.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),X.copy(N))}function ut(N){rt.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),rt.copy(N))}function nt(N,j){let J=l.get(j);J===void 0&&(J=new WeakMap,l.set(j,J));let mt=J.get(N);mt===void 0&&(mt=r.getUniformBlockIndex(j,N.name),r.uniformBlockBinding(j,mt,mt),J.set(N,mt))}function Z(N,j,J){const ft=l.get(j).get(N);c[ft]!==J&&(r.bindBufferBase(r.UNIFORM_BUFFER,ft,J),c[ft]=J)}function _t(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,Y={},u={},c={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,M=null,b=null,S=null,x=null,w=new Pt(0,0,0),R=0,A=!1,P=null,D=null,B=null,L=null,k=null,X.set(0,0,r.canvas.width,r.canvas.height),rt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:yt,disable:Ot,bindFramebuffer:ge,drawBuffers:Bt,useProgram:Zt,setBlending:Q,setMaterial:U,setFlipSided:pt,setCullFace:st,setLineWidth:Ct,setPolygonOffset:St,setScissorTest:Ht,activeTexture:Xt,bindTexture:te,unbindTexture:z,compressedTexImage2D:Me,compressedTexImage3D:$t,texImage2D:T,texImage3D:q,pixelStorei:et,getParameter:at,updateUBOMapping:nt,uniformBlockBinding:Z,texStorage2D:Vt,texStorage3D:C,texSubImage2D:he,texSubImage3D:vt,compressedTexSubImage2D:Te,compressedTexSubImage3D:Gt,scissor:lt,viewport:ut,reset:_t}}function VM(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,f=new Set;let u;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):Lr("canvas")}function _(C,T,q){let at=1;const et=Vt(C);if((et.width>q||et.height>q)&&(at=q/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const lt=Math.floor(at*et.width),ut=Math.floor(at*et.height);u===void 0&&(u=g(lt,ut));const nt=T?g(lt,ut):u;return nt.width=lt,nt.height=ut,nt.getContext("2d").drawImage(C,0,0,lt,ut),kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+ut+")."),nt}else return"data"in C&&kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function y(C){return C.generateMipmaps}function M(C){r.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(C,T,q,at,et,lt=!1){if(C!==null){if(r[C]!==void 0)return r[C];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut;at&&(ut=t.get("EXT_texture_norm16"),ut||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===r.RED&&(q===r.FLOAT&&(nt=r.R32F),q===r.HALF_FLOAT&&(nt=r.R16F),q===r.UNSIGNED_BYTE&&(nt=r.R8),q===r.UNSIGNED_SHORT&&ut&&(nt=ut.R16_EXT),q===r.SHORT&&ut&&(nt=ut.R16_SNORM_EXT)),T===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.R8UI),q===r.UNSIGNED_SHORT&&(nt=r.R16UI),q===r.UNSIGNED_INT&&(nt=r.R32UI),q===r.BYTE&&(nt=r.R8I),q===r.SHORT&&(nt=r.R16I),q===r.INT&&(nt=r.R32I)),T===r.RG&&(q===r.FLOAT&&(nt=r.RG32F),q===r.HALF_FLOAT&&(nt=r.RG16F),q===r.UNSIGNED_BYTE&&(nt=r.RG8),q===r.UNSIGNED_SHORT&&ut&&(nt=ut.RG16_EXT),q===r.SHORT&&ut&&(nt=ut.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RG8UI),q===r.UNSIGNED_SHORT&&(nt=r.RG16UI),q===r.UNSIGNED_INT&&(nt=r.RG32UI),q===r.BYTE&&(nt=r.RG8I),q===r.SHORT&&(nt=r.RG16I),q===r.INT&&(nt=r.RG32I)),T===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),q===r.UNSIGNED_INT&&(nt=r.RGB32UI),q===r.BYTE&&(nt=r.RGB8I),q===r.SHORT&&(nt=r.RGB16I),q===r.INT&&(nt=r.RGB32I)),T===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),q===r.UNSIGNED_INT&&(nt=r.RGBA32UI),q===r.BYTE&&(nt=r.RGBA8I),q===r.SHORT&&(nt=r.RGBA16I),q===r.INT&&(nt=r.RGBA32I)),T===r.RGB&&(q===r.UNSIGNED_SHORT&&ut&&(nt=ut.RGB16_EXT),q===r.SHORT&&ut&&(nt=ut.RGB16_SNORM_EXT),q===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(nt=r.R11F_G11F_B10F)),T===r.RGBA){const Z=lt?Xa:oe.getTransfer(et);q===r.FLOAT&&(nt=r.RGBA32F),q===r.HALF_FLOAT&&(nt=r.RGBA16F),q===r.UNSIGNED_BYTE&&(nt=Z===ve?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT&&ut&&(nt=ut.RGBA16_EXT),q===r.SHORT&&ut&&(nt=ut.RGBA16_SNORM_EXT),q===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(C,T){let q;return C?T===null||T===Un||T===Os?q=r.DEPTH24_STENCIL8:T===wn?q=r.DEPTH32F_STENCIL8:T===Ar&&(q=r.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Un||T===Os?q=r.DEPTH_COMPONENT24:T===wn?q=r.DEPTH_COMPONENT32F:T===Ar&&(q=r.DEPTH_COMPONENT16),q}function w(C,T){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Be&&C.minFilter!==De?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){const T=new WeakRef(C);n.get(C).__ref=T,p.add(T),v.register(C,T,T)}function A(C){const T=n.get(C).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function P(C){B(C.target)}function D(C){L(C.target)}function B(C){C.removeEventListener("dispose",P),A(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",D),A(C),tt(C)}function k(){for(const C of p){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):B(T))}p.clear(),f.clear()}function V(C){const T=n.get(C);if(T.__webglInit===void 0)return;const q=C.source,at=d.get(q);if(at){const et=at[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&F(C),Object.keys(at).length===0&&d.delete(q)}n.remove(C)}function F(C){const T=n.get(C);r.deleteTexture(T.__webglTexture);const q=C.source,at=d.get(q);delete at[T.__cacheKey],a.memory.textures--}function tt(C){const T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const q=C.depthTexture;if(q&&q.renderTarget===C&&B(q),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let lt=0;lt<T.__webglFramebuffer[et].length;lt++)r.deleteFramebuffer(T.__webglFramebuffer[et][lt]);else r.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)r.deleteFramebuffer(T.__webglFramebuffer[et]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const at=C.textures;for(let et=0,lt=at.length;et<lt;et++){const ut=n.get(at[et]);ut.__webglTexture&&(r.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(at[et])}n.remove(C)}let G=0;function $(){G=0}function Y(){return G}function ot(C){G=C}function gt(){const C=G;return C>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,C}function X(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function rt(C,T){const q=n.get(C);if(C.isVideoTexture&&Te(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){const at=C.image;if(at===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{U(q,C,T);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+T)}function Tt(C,T){const q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){U(q,C,T);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+T)}function Lt(C,T){const q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){U(q,C,T);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+T)}function yt(C,T){const q=n.get(C);if(C.version>0&&q.__version!==C.version){pt(q,C,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+T)}const Ot={[Nn]:r.REPEAT,[Ln]:r.CLAMP_TO_EDGE,[Va]:r.MIRRORED_REPEAT},ge={[Be]:r.NEAREST,[Ef]:r.NEAREST_MIPMAP_NEAREST,[dr]:r.NEAREST_MIPMAP_LINEAR,[De]:r.LINEAR,[Da]:r.LINEAR_MIPMAP_NEAREST,[bn]:r.LINEAR_MIPMAP_LINEAR},Bt={[Gp]:r.NEVER,[Nf]:r.ALWAYS,[Hp]:r.LESS,[Dl]:r.LEQUAL,[Vp]:r.EQUAL,[If]:r.GEQUAL,[Wp]:r.GREATER,[qp]:r.NOTEQUAL};function Zt(C,T){if(T.type===wn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===De||T.magFilter===Da||T.magFilter===dr||T.magFilter===bn||T.minFilter===De||T.minFilter===Da||T.minFilter===dr||T.minFilter===bn)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Ot[T.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Ot[T.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Ot[T.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,ge[T.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,ge[T.minFilter]),T.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Be||T.minFilter!==dr&&T.minFilter!==bn||T.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qt(C,T){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),R(T));const at=T.source;let et=d.get(at);et===void 0&&(et={},d.set(at,et));const lt=X(T);if(lt!==C.__cacheKey){et[lt]===void 0&&(et[lt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,q=!0),et[lt].usedTimes++;const ut=et[C.__cacheKey];ut!==void 0&&(et[C.__cacheKey].usedTimes--,ut.usedTimes===0&&F(T)),C.__cacheKey=lt,C.__webglTexture=et[lt].texture}return q}function it(C,T,q){return Math.floor(Math.floor(C/q)/T)}function Q(C,T,q,at){const lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,q,at,T.data);else{lt.sort((N,j)=>N.start-j.start);let ut=0;for(let N=1;N<lt.length;N++){const j=lt[ut],J=lt[N],mt=j.start+j.count,ft=it(J.start,T.width,4),dt=it(j.start,T.width,4);J.start<=mt+1&&ft===dt&&it(J.start+J.count-1,T.width,4)===ft?j.count=Math.max(j.count,J.start+J.count-j.start):(++ut,lt[ut]=J)}lt.length=ut+1;const nt=e.getParameter(r.UNPACK_ROW_LENGTH),Z=e.getParameter(r.UNPACK_SKIP_PIXELS),_t=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let N=0,j=lt.length;N<j;N++){const J=lt[N],mt=Math.floor(J.start/4),ft=Math.ceil(J.count/4),dt=mt%T.width,Ut=Math.floor(mt/T.width),Yt=ft,ct=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(r.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(r.TEXTURE_2D,0,dt,Ut,Yt,ct,q,at,T.data)}C.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,nt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t)}}function U(C,T,q){let at=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=r.TEXTURE_3D);const et=qt(C,T),lt=T.source;e.bindTexture(at,C.__webglTexture,r.TEXTURE0+q);const ut=n.get(lt);if(lt.version!==ut.__version||et===!0){if(e.activeTexture(r.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ct=oe.getPrimaries(oe.workingColorSpace),Nt=T.colorSpace===on?null:oe.getPrimaries(T.colorSpace),Jt=T.colorSpace===on||ct===Nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=_(T.image,!1,i.maxTextureSize);Z=Gt(T,Z);const _t=s.convert(T.format,T.colorSpace),N=s.convert(T.type);let j=S(T.internalFormat,_t,N,T.normalized,T.colorSpace,T.isVideoTexture);Zt(at,T);let J;const mt=T.mipmaps,ft=T.isVideoTexture!==!0,dt=ut.__version===void 0||et===!0,Ut=lt.dataReady,Yt=w(T,Z);if(T.isDepthTexture)j=x(T.format===Ri,T.type),dt&&(ft?e.texStorage2D(r.TEXTURE_2D,1,j,Z.width,Z.height):e.texImage2D(r.TEXTURE_2D,0,j,Z.width,Z.height,0,_t,N,null));else if(T.isDataTexture)if(mt.length>0){ft&&dt&&e.texStorage2D(r.TEXTURE_2D,Yt,j,mt[0].width,mt[0].height);for(let ct=0,Nt=mt.length;ct<Nt;ct++)J=mt[ct],ft?Ut&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,J.width,J.height,_t,N,J.data):e.texImage2D(r.TEXTURE_2D,ct,j,J.width,J.height,0,_t,N,J.data);T.generateMipmaps=!1}else ft?(dt&&e.texStorage2D(r.TEXTURE_2D,Yt,j,Z.width,Z.height),Ut&&Q(T,Z,_t,N)):e.texImage2D(r.TEXTURE_2D,0,j,Z.width,Z.height,0,_t,N,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Yt,j,mt[0].width,mt[0].height,Z.depth);for(let ct=0,Nt=mt.length;ct<Nt;ct++)if(J=mt[ct],T.format!==pn)if(_t!==null)if(ft){if(Ut)if(T.layerUpdates.size>0){const Jt=hu(J.width,J.height,T.format,T.type);for(const bt of T.layerUpdates){const fe=J.data.subarray(bt*Jt/J.data.BYTES_PER_ELEMENT,(bt+1)*Jt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,bt,J.width,J.height,1,_t,fe)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,Z.depth,_t,J.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,j,J.width,J.height,Z.depth,0,J.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Ut&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,Z.depth,_t,N,J.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ct,j,J.width,J.height,Z.depth,0,_t,N,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&dt&&e.texStorage2D(r.TEXTURE_2D,Yt,j,mt[0].width,mt[0].height);for(let ct=0,Nt=mt.length;ct<Nt;ct++)J=mt[ct],T.format!==pn?_t!==null?ft?Ut&&e.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,J.width,J.height,_t,J.data):e.compressedTexImage2D(r.TEXTURE_2D,ct,j,J.width,J.height,0,J.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Ut&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,J.width,J.height,_t,N,J.data):e.texImage2D(r.TEXTURE_2D,ct,j,J.width,J.height,0,_t,N,J.data)}else if(T.isDataArrayTexture)if(ft){if(dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Yt,j,Z.width,Z.height,Z.depth),Ut)if(T.layerUpdates.size>0){const ct=hu(Z.width,Z.height,T.format,T.type);for(const Nt of T.layerUpdates){const Jt=Z.data.subarray(Nt*ct/Z.data.BYTES_PER_ELEMENT,(Nt+1)*ct/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Nt,Z.width,Z.height,1,_t,N,Jt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,_t,N,Z.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,j,Z.width,Z.height,Z.depth,0,_t,N,Z.data);else if(T.isData3DTexture)ft?(dt&&e.texStorage3D(r.TEXTURE_3D,Yt,j,Z.width,Z.height,Z.depth),Ut&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,_t,N,Z.data)):e.texImage3D(r.TEXTURE_3D,0,j,Z.width,Z.height,Z.depth,0,_t,N,Z.data);else if(T.isFramebufferTexture){if(dt)if(ft)e.texStorage2D(r.TEXTURE_2D,Yt,j,Z.width,Z.height);else{let ct=Z.width,Nt=Z.height;for(let Jt=0;Jt<Yt;Jt++)e.texImage2D(r.TEXTURE_2D,Jt,j,ct,Nt,0,_t,N,null),ct>>=1,Nt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){const ct=r.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Z.parentNode!==ct){ct.appendChild(Z),f.add(T),ct.onpaint=Nt=>{const Jt=Nt.changedElements;for(const bt of f)Jt.includes(bt.image)&&(bt.needsUpdate=!0)},ct.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Z);else{const Jt=r.RGBA,bt=r.RGBA,fe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Jt,bt,fe,Z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ft&&dt){const ct=Vt(mt[0]);e.texStorage2D(r.TEXTURE_2D,Yt,j,ct.width,ct.height)}for(let ct=0,Nt=mt.length;ct<Nt;ct++)J=mt[ct],ft?Ut&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,_t,N,J):e.texImage2D(r.TEXTURE_2D,ct,j,_t,N,J);T.generateMipmaps=!1}else if(ft){if(dt){const ct=Vt(Z);e.texStorage2D(r.TEXTURE_2D,Yt,j,ct.width,ct.height)}Ut&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,N,Z)}else e.texImage2D(r.TEXTURE_2D,0,j,_t,N,Z);y(T)&&T.mipmapsAutoUpdate===!0&&M(at),ut.__version=lt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function pt(C,T,q){if(T.image.length!==6)return;const at=qt(C,T),et=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+q);const lt=n.get(et);if(et.version!==lt.__version||at===!0){e.activeTexture(r.TEXTURE0+q);const ut=oe.getPrimaries(oe.workingColorSpace),nt=T.colorSpace===on?null:oe.getPrimaries(T.colorSpace),Z=T.colorSpace===on||ut===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const _t=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,j=[];for(let bt=0;bt<6;bt++)!_t&&!N?j[bt]=_(T.image[bt],!0,i.maxCubemapSize):j[bt]=N?T.image[bt].image:T.image[bt],j[bt]=Gt(T,j[bt]);const J=j[0],mt=s.convert(T.format,T.colorSpace),ft=s.convert(T.type);let dt=S(T.internalFormat,mt,ft,T.normalized,T.colorSpace);const Ut=T.isVideoTexture!==!0,Yt=lt.__version===void 0||at===!0,ct=et.dataReady;let Nt=w(T,J);Zt(r.TEXTURE_CUBE_MAP,T);let Jt;if(T.isDepthTexture){if(dt=x(T.format===Ri,T.type),Yt)if(Ut)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,dt,J.width,J.height);else for(let bt=0;bt<6;bt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,J.width,J.height,0,mt,ft,null)}else if(_t){Ut&&Yt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Nt,dt,J.width,J.height);for(let bt=0;bt<6;bt++){Jt=j[bt].mipmaps;for(let fe=0;fe<Jt.length;fe++){const Ie=Jt[fe];T.format!==pn?mt!==null?Ut?ct&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,0,0,Ie.width,Ie.height,mt,Ie.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,dt,Ie.width,Ie.height,0,Ie.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,0,0,Ie.width,Ie.height,mt,ft,Ie.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,dt,Ie.width,Ie.height,0,mt,ft,Ie.data)}}}else{if(Jt=T.mipmaps,Ut&&Yt){Jt.length>0&&Nt++;const bt=Vt(j[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Nt,dt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(N){Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,j[bt].width,j[bt].height,mt,ft,j[bt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,j[bt].width,j[bt].height,0,mt,ft,j[bt].data);for(let fe=0;fe<Jt.length;fe++){const ln=Jt[fe].image[bt].image;Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,0,0,ln.width,ln.height,mt,ft,ln.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,dt,ln.width,ln.height,0,mt,ft,ln.data)}}else{Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,mt,ft,j[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,mt,ft,j[bt]);for(let fe=0;fe<Jt.length;fe++){const Ie=Jt[fe];Ut?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,0,0,mt,ft,Ie.image[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,dt,mt,ft,Ie.image[bt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),lt.__version=et.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function st(C,T,q,at,et,lt){const ut=s.convert(q.format,q.colorSpace),nt=s.convert(q.type),Z=S(q.internalFormat,ut,nt,q.normalized,q.colorSpace),_t=n.get(T),N=n.get(q);if(N.__renderTarget=T,!_t.__hasExternalTextures){const j=Math.max(1,T.width>>lt),J=Math.max(1,T.height>>lt);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,Z,j,J,T.depth,0,ut,nt,null):e.texImage2D(et,lt,Z,j,J,0,ut,nt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),vt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,et,N.__webglTexture,0,he(T)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,at,et,N.__webglTexture,lt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ct(C,T,q){if(r.bindRenderbuffer(r.RENDERBUFFER,C),T.depthBuffer){const at=T.depthTexture,et=at&&at.isDepthTexture?at.type:null,lt=x(T.stencilBuffer,et),ut=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;vt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,he(T),lt,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,he(T),lt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,lt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,C)}else{const at=T.textures;for(let et=0;et<at.length;et++){const lt=at[et],ut=s.convert(lt.format,lt.colorSpace),nt=s.convert(lt.type),Z=S(lt.internalFormat,ut,nt,lt.normalized,lt.colorSpace);vt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,he(T),Z,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,he(T),Z,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Z,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function St(C,T,q){const at=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(T.depthTexture);et.__renderTarget=T;const lt=at?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||lt.width!==T.width||lt.height!==T.height)&&(lt.width=T.width,lt.height=T.height,T.depthTexture.needsUpdate=!0),at?yt(T.depthTexture,0):rt(T.depthTexture,0);const ut=et.__webglTexture,nt=he(T),Z=at?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,_t=T.depthTexture.format===Ri?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Li)vt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_t,Z,ut,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,_t,Z,ut,0);else if(T.depthTexture.format===Ri)vt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_t,Z,ut,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,_t,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(C){const T=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const at=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){const et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=at}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)St(T.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?St(T.__webglFramebuffer[0],C,0):St(T.__webglFramebuffer,C,0);else if(q){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=r.createRenderbuffer(),Ct(T.__webglDepthbuffer[at],C,!1);else{const et=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[at];r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Ct(T.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,lt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(C,T,q){const at=n.get(C);T!==void 0&&st(at.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&Ht(C)}function te(C){const T=C.texture,q=n.get(C),at=n.get(T);C.addEventListener("dispose",D),R(C);const et=C.textures,lt=C.isWebGLCubeRenderTarget===!0,ut=et.length>1;if(ut||(at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture()),at.__version=T.version,a.memory.textures++),lt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let Z=0;Z<T.mipmaps.length;Z++)q.__webglFramebuffer[nt][Z]=r.createFramebuffer()}else q.__webglFramebuffer[nt]=r.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)q.__webglFramebuffer[nt]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(ut)for(let nt=0,Z=et.length;nt<Z;nt++){const _t=n.get(et[nt]);_t.__webglTexture===void 0&&(_t.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&vt(C)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<et.length;nt++){const Z=et[nt];q.__webglColorRenderbuffer[nt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);const _t=s.convert(Z.format,Z.colorSpace),N=s.convert(Z.type),j=S(Z.internalFormat,_t,N,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),J=he(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,j,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+nt,r.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),Ct(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(lt){e.bindTexture(r.TEXTURE_CUBE_MAP,at.__webglTexture),Zt(r.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)st(q.__webglFramebuffer[nt][Z],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Z);else st(q.__webglFramebuffer[nt],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);y(T)?M(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let nt=0,Z=et.length;nt<Z;nt++){const _t=et[nt],N=n.get(_t);let j=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(j,N.__webglTexture),Zt(j,_t),st(q.__webglFramebuffer,C,_t,r.COLOR_ATTACHMENT0+nt,j,0),y(_t)&&M(j)}e.unbindTexture()}else{let nt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(nt,at.__webglTexture),Zt(nt,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)st(q.__webglFramebuffer[Z],C,T,r.COLOR_ATTACHMENT0,nt,Z);else st(q.__webglFramebuffer,C,T,r.COLOR_ATTACHMENT0,nt,0);y(T)?M(nt):T.mipmaps.length>0&&r.texParameteri(nt,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ht(C)}function z(C){const T=C.textures;for(let q=0,at=T.length;q<at;q++){const et=T[q];if(y(et)&&et.mipmapsAutoUpdate===!0){const lt=b(C),ut=n.get(et).__webglTexture;e.bindTexture(lt,ut),M(lt),e.unbindTexture()}}}const Me=[];function $t(C){if(C.samples>0){if(vt(C)===!1){const T=C.textures,q=C.width,at=C.height;let et=r.COLOR_BUFFER_BIT;const lt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=n.get(C),nt=T.length>1;if(nt)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),nt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ut.__webglColorRenderbuffer[_t]);const N=n.get(T[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,N,0)}r.blitFramebuffer(0,0,q,at,0,0,q,at,et,r.NEAREST),c===!0&&(Me.length=0,Me.push(r.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Me.push(lt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),nt)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,ut.__webglColorRenderbuffer[_t]);const N=n.get(T[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,N,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const T=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function he(C){return Math.min(i.maxSamples,C.samples)}function vt(C){const T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Te(C){const T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Gt(C,T){const q=C.colorSpace,at=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==xn&&q!==on&&(oe.getTransfer(q)===ve?(at!==pn||et!==fn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",q)),T}function Vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=gt,this.resetTextureUnits=$,this.getTextureUnits=Y,this.setTextureUnits=ot,this.setTexture2D=rt,this.setTexture2DArray=Tt,this.setTexture3D=Lt,this.setTextureCube=yt,this.rebindTextures=Xt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=st,this.useMultisampledRTT=vt,this.dispose=k}function WM(r,t){function e(n,i=on){let s;const a=oe.getTransfer(i);if(n===fn)return r.UNSIGNED_BYTE;if(n===wl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Cf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===El)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Af)return r.BYTE;if(n===Rf)return r.SHORT;if(n===Ar)return r.UNSIGNED_SHORT;if(n===bl)return r.INT;if(n===Un)return r.UNSIGNED_INT;if(n===wn)return r.FLOAT;if(n===vn)return r.HALF_FLOAT;if(n===Pf)return r.ALPHA;if(n===Al)return r.RGB;if(n===pn)return r.RGBA;if(n===Li)return r.DEPTH_COMPONENT;if(n===Ri)return r.DEPTH_STENCIL;if(n===Rl)return r.RED;if(n===Cl)return r.RED_INTEGER;if(n===es)return r.RG;if(n===Pl)return r.RG_INTEGER;if(n===Ll)return r.RGBA_INTEGER;if(n===Ia||n===Na||n===Ua||n===Fa)if(a===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===wc||n===Tc||n===Ec)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Wa||n===Dc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ac||n===Rc)return a===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Cc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pc)return s.COMPRESSED_R11_EAC;if(n===Lc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return s.COMPRESSED_RG11_EAC;if(n===Dc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ic||n===Nc||n===Uc||n===Fc||n===Oc||n===zc||n===Bc||n===kc||n===Gc||n===Hc||n===Vc||n===Wc||n===qc||n===Xc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ic)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===Kc||n===$c)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Yc)return a===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===Jc||n===qa||n===Qc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const qM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XM=`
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

}`;class YM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new $f(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pe({vertexShader:qM,fragmentShader:XM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KM extends rs{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",m=new YM,g={},_=e.getContextAttributes();let y=null,M=null;const b=[],S=[],x=new ht;let w=null,R=null;const A=new sn;A.viewport=new pe;const P=new sn;P.viewport=new pe;const D=[A,P],B=new J0;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let rt=b[X];return rt===void 0&&(rt=new Ro,b[X]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(X){let rt=b[X];return rt===void 0&&(rt=new Ro,b[X]=rt),rt.getGripSpace()},this.getHand=function(X){let rt=b[X];return rt===void 0&&(rt=new Ro,b[X]=rt),rt.getHandSpace()};function V(X){const rt=S.indexOf(X.inputSource);if(rt===-1)return;const Tt=b[rt];Tt!==void 0&&(Tt.update(X.inputSource,X.frame,l||a),Tt.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",tt);for(let X=0;X<b.length;X++){const rt=S[X];rt!==null&&(S[X]=null,b[X].disconnect(rt))}L=null,k=null,m.reset();for(const X in g)delete g[X];if(t.setRenderTarget(y),d=null,u=null,f=null,i=null,M=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),R!==null){const X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",F),i.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Lt=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?Ri:Li,Lt=_.stencil?Os:Un);const Ot={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Ot),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new rn(u.textureWidth,u.textureHeight,{format:pn,type:fn,depthTexture:new ns(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new rn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),gt.setContext(i),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(X){for(let rt=0;rt<X.removed.length;rt++){const Tt=X.removed[rt],Lt=S.indexOf(Tt);Lt>=0&&(S[Lt]=null,b[Lt].disconnect(Tt))}for(let rt=0;rt<X.added.length;rt++){const Tt=X.added[rt];let Lt=S.indexOf(Tt);if(Lt===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=S.length){S.push(Tt),Lt=Ot;break}else if(S[Ot]===null){S[Ot]=Tt,Lt=Ot;break}if(Lt===-1)break}const yt=b[Lt];yt&&yt.connect(Tt)}}function G(X,rt){rt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(rt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let rt=X.near,Tt=X.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),B.near=P.near=A.near=rt,B.far=P.far=A.far=Tt,(L!==B.near||k!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,k=B.far),B.layers.mask=X.layers.mask|6,A.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;const Lt=X.parent,yt=B.cameras;G(B,Lt);for(let Ot=0;Ot<yt.length;Ot++)G(yt[Ot],Lt);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),$(X,B,Lt)};function $(X,rt,Tt){Tt===null?X.matrix.copy(rt.matrixWorld):(X.matrix.copy(Tt.matrixWorld),X.matrix.invert(),X.matrix.multiply(rt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(rt.projectionMatrix),X.projectionMatrixInverse.copy(rt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(X){return g[X]};let Y=null;function ot(X,rt){if(h=rt.getViewerPose(l||a),p=rt,h!==null){const Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Lt=!1;Tt.length!==B.cameras.length&&(B.cameras.length=0,Lt=!0);for(let Bt=0;Bt<Tt.length;Bt++){const Zt=Tt[Bt];let qt=null;if(d!==null)qt=d.getViewport(Zt);else{const Q=f.getViewSubImage(u,Zt);qt=Q.viewport,Bt===0&&(t.setRenderTargetTextures(M,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(M))}let it=D[Bt];it===void 0&&(it=new sn,it.layers.enable(Bt),it.viewport=new pe,D[Bt]=it),it.matrix.fromArray(Zt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Zt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(qt.x,qt.y,qt.width,qt.height),Bt===0&&(B.matrix.copy(it.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Lt===!0&&B.cameras.push(it)}const yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const Bt=f.getDepthInformation(Tt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,i.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Bt=0;Bt<Tt.length;Bt++){const Zt=Tt[Bt].camera;if(Zt){let qt=g[Zt];qt||(qt=new $f,g[Zt]=qt);const it=f.getCameraImage(Zt);qt.sourceTexture=it}}}}for(let Tt=0;Tt<b.length;Tt++){const Lt=S[Tt],yt=b[Tt];Lt!==null&&yt!==void 0&&yt.update(Lt,rt,l||a)}Y&&Y(X,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}const gt=new ld;gt.setAnimationLoop(ot),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}}const $M=new zt,_d=new jt;_d.set(-1,0,0,0,1,0,0,0,1);function ZM(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,sd(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4($M.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_d),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function JM(r,t,e,n){let i={},s={};function a(_,y){const M=y.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,y){let M=i[_.id];M===void 0&&(p(_),M=c(_),i[_.id]=M,_.addEventListener("dispose",m));const b=y.program;n.updateUBOMapping(_,b);const S=t.render.frame;s[_.id]!==S&&(l(_),s[_.id]=S)}function c(_){const y=r.createBuffer(),M=_.__size,b=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,M,b),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function l(_){const y=i[_.id],M=_.uniforms,b=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){const w=M[S];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)h(w[R],S,R,b);else h(w,S,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,y,M,b){if(u(_,y,M,b)===!0){const S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){const A=x[R],P=v(A,!0);f(A,_.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,_.__data)}}function f(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,b){const S=_.value,x=y+"_"+M;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);const w=b[x];let R=!1;for(let A=0;A<S.length;A++)d(S[A],w,A)===!0&&(R=!0);return R}return d(S,b,x)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{const b=y[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function p(_){const y=_.uniforms;let M=0;const b=16;for(let x=0,w=y.length;x<w;x++){const R=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,P=R.length;A<P;A++){const D=R[A],B=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(y[x])||Array.isArray(D.value);let k=M;for(let F=0,tt=B.length;F<tt;F++){const G=B[F],$=v(G,L),Y=M%b,ot=Y%$.boundary,gt=Y+ot;M+=ot,gt!==0&&b-gt<$.storage&&(M+=b-gt),F===0&&(k=M),M+=$.storage}const V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((M-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}const S=M%b;return S>0&&(M+=b-S),_.__size=M,_.__cache={},this}function v(_,y){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const y=_.target;y.removeEventListener("dispose",m),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function g(){for(const _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:a,update:o,dispose:g}}const QM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hn=null;function jM(){return Hn===null&&(Hn=new oo(QM,16,16,es,vn),Hn.name="DFG_LUT",Hn.minFilter=De,Hn.magFilter=De,Hn.wrapS=Ln,Hn.wrapT=Ln,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}class ty{constructor(t={}){const{canvas:e=Kp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=d,m=new Set([Ll,Pl,Cl]),g=new Set([fn,Un,Ar,Os,wl,Tl]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,S=null;const x=[],w=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1,D=null,B=null,L=null,k=null;this._outputColorSpace=_e;let V=0,F=0,tt=null,G=-1,$=null;const Y=new pe,ot=new pe;let gt=null;const X=new Pt(0);let rt=0,Tt=e.width,Lt=e.height,yt=1,Ot=null,ge=null;const Bt=new pe(0,0,Tt,Lt),Zt=new pe(0,0,Tt,Lt);let qt=!1;const it=new Dr,Q=new kl;let U=!1,pt=!1;const st=new zt,Ct=new I,St=new pe,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function te(){return tt===null?yt:1}let z=n;function Me(E,O){return e.getContext(E,O)}let $t,he,vt,Te,Gt,Vt,C,T,q,at,et,lt,ut,nt,Z,_t,N,j,J,mt,ft,dt,Ut;try{const E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),z===null){const O="webgl2";if(z=Me(O,E),z===null)throw Me(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(E){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Kt("WebGLRenderer: "+E.message),E}function Yt(){$t=new i_(z),$t.init(),ft=new WM(z,$t),he=new Xx(z,$t,t,ft),vt=new HM(z,$t),he.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),B=z.createFramebuffer(),L=z.createFramebuffer(),k=z.createFramebuffer(),Te=new a_(z),Gt=new RM,Vt=new VM(z,$t,vt,Gt,he,ft,Te),C=new n_(A),T=new cg(z),dt=new Wx(z,T),q=new s_(z,T,Te,dt),at=new c_(z,q,T,dt,Te),j=new o_(z,he,Vt),Z=new Yx(Gt),et=new AM(A,C,$t,he,dt,Z),lt=new ZM(A,Gt),ut=new PM,nt=new FM($t),N=new Vx(A,C,vt,at,p,c),_t=new GM(A,at,he),Ut=new JM(z,Te,he,vt),J=new qx(z,$t,Te),mt=new r_(z,$t,Te),Te.programs=et.programs,A.capabilities=he,A.extensions=$t,A.properties=Gt,A.renderLists=ut,A.shadowMap=_t,A.state=vt,A.info=Te}v!==fn&&(R=new h_(v,e.width,e.height,o,i,s));const ct=new KM(A,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=$t.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=$t.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(E){E!==void 0&&(yt=E,this.setSize(Tt,Lt,!1))},this.getSize=function(E){return E.set(Tt,Lt)},this.setSize=function(E,O,K=!0){if(ct.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=E,Lt=O,e.width=Math.floor(E*yt),e.height=Math.floor(O*yt),K===!0&&(e.style.width=E+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Tt*yt,Lt*yt).floor()},this.setDrawingBufferSize=function(E,O,K){Tt=E,Lt=O,yt=K,e.width=Math.floor(E*K),e.height=Math.floor(O*K),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===fn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Y)},this.getViewport=function(E){return E.copy(Bt)},this.setViewport=function(E,O,K,H){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,O,K,H),vt.viewport(Y.copy(Bt).multiplyScalar(te()).round())},this.getScissor=function(E){return E.copy(Zt)},this.setScissor=function(E,O,K,H){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,O,K,H),vt.scissor(ot.copy(Zt).multiplyScalar(te()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(E){vt.setScissorTest(qt=E)},this.setOpaqueSort=function(E){Ot=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,K=!0){let H=0;if(E){let W=!1;if(tt!==null){const xt=tt.texture.format;W=m.has(xt)}if(W){const xt=tt.texture.type,Rt=g.has(xt),Mt=N.getClearColor(),wt=N.getClearAlpha(),Ft=Mt.r,Qt=Mt.g,ce=Mt.b;Rt?(_[0]=Ft,_[1]=Qt,_[2]=ce,_[3]=wt,z.clearBufferuiv(z.COLOR,0,_)):(y[0]=Ft,y[1]=Qt,y[2]=ce,y[3]=wt,z.clearBufferiv(z.COLOR,0,y))}else H|=z.COLOR_BUFFER_BIT}O&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),N.dispose(),ut.dispose(),nt.dispose(),Vt.dispose(),Gt.dispose(),C.dispose(),at.dispose(),q.dispose(),dt.dispose(),Ut.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Xr),ct.removeEventListener("sessionend",as),kn.stop()};function Nt(E){E.preventDefault(),Ya("WebGLRenderer: Context Lost."),P=!0}function Jt(){Ya("WebGLRenderer: Context Restored."),P=!1;const E=Te.autoReset,O=_t.enabled,K=_t.autoUpdate,H=_t.needsUpdate,W=_t.type;Yt(),Te.autoReset=E,_t.enabled=O,_t.autoUpdate=K,_t.needsUpdate=H,_t.type=W}function bt(E){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function fe(E){const O=E.target;O.removeEventListener("dispose",fe),Ie(O)}function Ie(E){ln(E),Gt.remove(E)}function ln(E){const O=Gt.get(E).programs;O!==void 0&&(O.forEach(function(K){et.releaseProgram(K)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,K,H,W,xt){O===null&&(O=Ht);const Rt=W.isMesh&&W.matrixWorld.determinantAffine()<0,Mt=Jn(E,O,K,H,W);vt.setMaterial(H,Rt);let wt=K.index,Ft=1;if(H.wireframe===!0){if(wt=q.getWireframeAttribute(K),wt===void 0)return;Ft=2}const Qt=K.drawRange,ce=K.attributes.position;let Dt=Qt.start*Ft,le=(Qt.start+Qt.count)*Ft;xt!==null&&(Dt=Math.max(Dt,xt.start*Ft),le=Math.min(le,(xt.start+xt.count)*Ft)),wt!==null?(Dt=Math.max(Dt,0),le=Math.min(le,wt.count)):ce!=null&&(Dt=Math.max(Dt,0),le=Math.min(le,ce.count));const Fe=le-Dt;if(Fe<0||Fe===1/0)return;dt.setup(W,H,Mt,K,wt);let Se,ye=J;if(wt!==null&&(Se=T.get(wt),ye=mt,ye.setIndex(Se)),W.isMesh)H.wireframe===!0?(vt.setLineWidth(H.wireframeLinewidth*te()),ye.setMode(z.LINES)):ye.setMode(z.TRIANGLES);else if(W.isLine){let Ke=H.linewidth;Ke===void 0&&(Ke=1),vt.setLineWidth(Ke*te()),W.isLineSegments?ye.setMode(z.LINES):W.isLineLoop?ye.setMode(z.LINE_LOOP):ye.setMode(z.LINE_STRIP)}else W.isPoints?ye.setMode(z.POINTS):W.isSprite&&ye.setMode(z.TRIANGLES);if(W.isBatchedMesh)if($t.get("WEBGL_multi_draw"))ye.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ke=W._multiDrawStarts,It=W._multiDrawCounts,je=W._multiDrawCount,de=wt?T.get(wt).bytesPerElement:1,Bi=Gt.get(H).currentProgram.getUniforms();for(let $e=0;$e<je;$e++)Bi.setValue(z,"_gl_DrawID",$e),ye.render(Ke[$e]/de,It[$e])}else if(W.isInstancedMesh)ye.renderInstances(Dt,Fe,W.count);else if(K.isInstancedBufferGeometry){const Ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,It=Math.min(K.instanceCount,Ke);ye.renderInstances(Dt,Fe,It)}else ye.render(Dt,Fe)};function Ui(E,O,K,H){D!==null&&E.isNodeMaterial&&D.setObject(H,E),U===!0&&Z.setState(E,K,!1),E.transparent===!0&&E.side===be&&E.forceSinglePass===!1?(E.side=Qe,E.needsUpdate=!0,gi(E,O,H),E.side=Pi,E.needsUpdate=!0,gi(E,O,H),E.side=be):gi(E,O,H)}this.compile=function(E,O,K=null){K===null&&(K=E),D!==null&&D.renderStart(E,O,K),S=nt.get(K),S.init(O),w.push(S),K.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),E!==K&&E.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),pt=this.localClippingEnabled,U=Z.init(this.clippingPlanes,pt),U===!0&&Z.setGlobalState(this.clippingPlanes,O),D!==null&&_t.render(S.state.shadowsArray,K,O);const H=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const xt=W.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){const Mt=xt[Rt];Ui(Mt,K,O,W),H.add(Mt)}else Ui(xt,K,O,W),H.add(xt)}),S=w.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(E,O,K=null){const H=this.compile(E,O,K);return new Promise(W=>{function xt(){if(H.forEach(function(Rt){const wt=Gt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Rt)}),H.size===0){W(E);return}setTimeout(xt,10)}$t.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let mi=null;function Zs(E){mi&&mi(E)}function Xr(){kn.stop()}function as(){kn.start()}const kn=new ld;kn.setAnimationLoop(Zs),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(E){mi=E,ct.setAnimationLoop(E),E===null?kn.stop():kn.start()},ct.addEventListener("sessionstart",Xr),ct.addEventListener("sessionend",as),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(E,O);const K=ct.enabled===!0&&ct.isPresenting===!0,H=R!==null&&(tt===null||K)&&R.begin(A,tt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,tt),S=nt.get(E,w.length),S.init(O),S.state.textureUnits=Vt.getTextureUnits(),w.push(S),st.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Q.setFromArrayCamera(O):it.setFromProjectionMatrix(st,Dn,O.reversedDepth),pt=this.localClippingEnabled,U=Z.init(this.clippingPlanes,pt),b=ut.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Rt=A.xr.getDepthSensingMesh();Rt!==null&&os(Rt,O,-1/0,A.sortObjects)}os(E,O,0,A.sortObjects),b.finish(),D!==null&&D.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(Ot,ge),Xt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Xt&&N.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),U===!0&&Z.beginShadows();const W=S.state.shadowsArray;if(_t.render(W,E,O),U===!0&&Z.endShadows(),(H&&R.hasRenderPass())===!1){const Rt=b.opaque,Mt=b.transmissive;if(S.setupLights(),O.isArrayCamera){const wt=O.cameras;if(Mt.length>0)for(let Ft=0,Qt=wt.length;Ft<Qt;Ft++){const ce=wt[Ft];Fi(Rt,Mt,E,ce)}Xt&&N.render(E);for(let Ft=0,Qt=wt.length;Ft<Qt;Ft++){const ce=wt[Ft];Js(b,E,ce,ce.viewport)}}else Mt.length>0&&Fi(Rt,Mt,E,O),Xt&&N.render(E),Js(b,E,O)}tt!==null&&F===0&&(Vt.updateMultisampleRenderTarget(tt),Vt.updateRenderTargetMipmap(tt)),H&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),dt.resetDefaultState(),G=-1,$=null,w.pop(),w.length>0?(S=w[w.length-1],Vt.setTextureUnits(S.state.textureUnits),U===!0&&Z.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,D!==null&&D.renderEnd()};function os(E,O,K,H){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const Rt=O.isArrayCamera?Q:it;if(!E.frustumCulled||E.intersectsFrustum(Rt)){H&&St.setFromMatrixPosition(E.matrixWorld).applyMatrix4(st);const Mt=at.update(E),wt=E.material;wt.visible&&b.push(E,Mt,wt,K,St.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){const Rt=O.isArrayCamera?Q:it;if(!E.frustumCulled||E.intersectsFrustum(Rt)){const Mt=at.update(E),wt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),St.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),St.copy(Mt.boundingSphere.center)),St.applyMatrix4(E.matrixWorld).applyMatrix4(st)),Array.isArray(wt)){const Ft=Mt.groups;for(let Qt=0,ce=Ft.length;Qt<ce;Qt++){const Dt=Ft[Qt],le=wt[Dt.materialIndex];le&&le.visible&&b.push(E,Mt,le,K,St.z,Dt,O)}}else wt.visible&&b.push(E,Mt,wt,K,St.z,null,O)}}}const xt=E.children;for(let Rt=0,Mt=xt.length;Rt<Mt;Rt++)os(xt[Rt],O,K,H)}function Js(E,O,K,H){const{opaque:W,transmissive:xt,transparent:Rt}=E;S.setupLightsView(K),U===!0&&Z.setGlobalState(A.clippingPlanes,K),H&&vt.viewport(Y.copy(H)),W.length>0&&Zn(W,O,K),xt.length>0&&Zn(xt,O,K),Rt.length>0&&Zn(Rt,O,K),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Fi(E,O,K,H){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){const Dt=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new rn(1,1,{generateMipmaps:!0,type:Dt?vn:fn,minFilter:bn,samples:Math.max(4,he.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}const xt=S.state.transmissionRenderTarget[H.id],Rt=H.viewport||Y;xt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);const Mt=A.getRenderTarget(),wt=A.getActiveCubeFace(),Ft=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(X),rt=A.getClearAlpha(),rt<1&&A.setClearColor(16777215,.5),A.clear(),Xt&&N.render(K);const Qt=A.toneMapping;A.toneMapping=hi;const ce=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),U===!0&&Z.setGlobalState(A.clippingPlanes,H),Zn(E,K,H),Vt.updateMultisampleRenderTarget(xt),Vt.updateRenderTargetMipmap(xt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let le=0,Fe=O.length;le<Fe;le++){const Se=O[le],{object:ye,geometry:Ke,material:It,group:je}=Se;if(It.side===be&&ye.layers.test(H.layers)){const de=It.side;It.side=Qe,It.needsUpdate=!0,Oi(ye,K,H,Ke,It,je),It.side=de,It.needsUpdate=!0,Dt=!0}}Dt===!0&&(Vt.updateMultisampleRenderTarget(xt),Vt.updateRenderTargetMipmap(xt))}A.setRenderTarget(Mt,wt,Ft),A.setClearColor(X,rt),ce!==void 0&&(H.viewport=ce),A.toneMapping=Qt}function Zn(E,O,K){const H=O.isScene===!0?O.overrideMaterial:null;for(let W=0,xt=E.length;W<xt;W++){const Rt=E[W],{object:Mt,geometry:wt,group:Ft}=Rt;let Qt=Rt.material;Qt.allowOverride===!0&&H!==null&&(Qt=H),Mt.layers.test(K.layers)&&Oi(Mt,O,K,wt,Qt,Ft)}}function Oi(E,O,K,H,W,xt){D!==null&&W.isNodeMaterial&&D.setObject(E,W),E.onBeforeRender(A,O,K,H,W,xt),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(A,O,K,H,E,xt),W.transparent===!0&&W.side===be&&W.forceSinglePass===!1?(W.side=Qe,W.needsUpdate=!0,A.renderBufferDirect(K,O,H,W,E,xt),W.side=Pi,W.needsUpdate=!0,A.renderBufferDirect(K,O,H,W,E,xt),W.side=be):A.renderBufferDirect(K,O,H,W,E,xt),E.onAfterRender(A,O,K,H,W,xt)}function cs(E){let O=0;for(const K of E)K.texture!==null&&O++;return O}function gi(E,O,K){O.isScene!==!0&&(O=Ht);const H=Gt.get(E),W=S.state.lights,xt=S.state.shadowsArray,Rt=W.state.version,Mt=et.getParameters(E,W.state,xt,O,K,S.state.lightProbeGridArray),wt=et.getProgramCacheKey(Mt);let Ft=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=C.get(E.envMap||H.environment,Qt),H.envMapRotation=H.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",fe),Ft=new Map,H.programs=Ft,H.programVariants=new Map);let ce=Ft.get(wt);if(ce!==void 0){if(H.currentProgram===ce&&H.lightsStateVersion===Rt)return zi(E,Mt),ce}else Mt.uniforms=et.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,K,Mt),E.onBeforeCompile(Mt,A),ce=et.acquireProgram(Mt,wt),Ft.set(wt,ce),H.uniforms=Mt.uniforms;const Dt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=Z.uniform),zi(E,Mt),H.needsLights=tr(E),H.lightsStateVersion=Rt,H.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.sunLights.value=W.state.sun,Dt.sunLightShadows.value=W.state.sunShadow,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.sunShadowMatrix.value=W.state.sunShadowMatrix,Dt.sunShadowCascade.value=W.state.sunShadowCascade,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=cs(S.state.lightProbeGridArray),H.currentProgram=ce,H.uniformsList=null,ce}function Yr(E,O,K,H,W){const xt=Gt.get(E),Rt=xt.currentProgram.id+","+H+","+W;let Mt=xt.programVariants.get(Rt);return Mt===void 0?(Mt=gi(E,O,K),xt.programVariants.set(Rt,Mt)):(xt.currentProgram=Mt,xt.uniformsList=null,xt.outputColorSpace=H,xt.toneMapping=W),Mt}function Qs(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Oa.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function zi(E,O){const K=Gt.get(E);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Jn(E,O,K,H,W){O.isScene!==!0&&(O=Ht),Vt.resetTextureUnits();const xt=O.fog,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,Mt=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:oe.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ft=C.get(H.envMap||Rt,wt),Qt=H.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ce=!!K.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Dt=!!K.morphAttributes.position,le=!!K.morphAttributes.normal,Fe=!!K.morphAttributes.color;let Se=hi;H.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Se=A.toneMapping);const ye=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ke=ye!==void 0?ye.length:0,It=Gt.get(H),je=S.state.lights;if(U===!0&&(pt===!0||E!==$)){const Re=E===$&&H.id===G;Z.setState(H,E,Re)}let de=!1,Bi=!1;H.version===It.__version?It.needsLights&&It.lightsStateVersion!==je.state.version||W.isBatchedMesh&&It.batching===!1||!W.isBatchedMesh&&It.batching===!0||W.isBatchedMesh&&It.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&It.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&It.instancing===!1||!W.isInstancedMesh&&It.instancing===!0||W.isSkinnedMesh&&It.skinning===!1||!W.isSkinnedMesh&&It.skinning===!0||W.isInstancedMesh&&It.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&It.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&It.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&It.instancingMorph===!1&&W.morphTexture!==null||It.envMap!==Ft||H.fog===!0&&It.fog!==xt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Z.numPlanes||It.numIntersection!==Z.numIntersection)||It.vertexAlphas!==Qt||It.vertexTangents!==ce||It.morphTargets!==Dt||It.morphNormals!==le||It.morphColors!==Fe||It.morphTargetsCount!==Ke||It.numLightProbeGrids!==cs(S.state.lightProbeGridArray)?de=!0:(It.outputColorSpace!==Mt||It.toneMapping!==Se)&&(Bi=!0):(de=!0,It.__version=H.version);let $e=It.currentProgram;(de===!0||Bi===!0)&&($e=Bi===!0?Yr(H,O,W,Mt,Se):gi(H,O,W),D&&H.isNodeMaterial&&D.onUpdateProgram(H,$e,It));let Kr=!1,vi=!1,ki=!1;const ue=$e.getUniforms(),Ye=It.uniforms;if(vt.useProgram($e.program)&&(Kr=!0,vi=!0,ki=!0),H.id!==G&&(G=H.id,vi=!0),Kr||$!==E){vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ue.setValue(z,"projectionMatrix",E.projectionMatrix),ue.setValue(z,"viewMatrix",E.matrixWorldInverse);const Ve=ue.map.cameraPosition;Ve!==void 0&&Ve.setValue(z,Ct.setFromMatrixPosition(E.matrixWorld)),he.logarithmicDepthBuffer&&ue.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,vi=!0,ki=!0)}if(It.needsLights&&(je.state.sunShadowMap.length>0&&ue.setValue(z,"sunShadowMap",je.state.sunShadowMap,Vt),je.state.directionalShadowMap.length>0&&ue.setValue(z,"directionalShadowMap",je.state.directionalShadowMap,Vt),je.state.spotShadowMap.length>0&&ue.setValue(z,"spotShadowMap",je.state.spotShadowMap,Vt),je.state.pointShadowMap.length>0&&ue.setValue(z,"pointShadowMap",je.state.pointShadowMap,Vt)),W.isSkinnedMesh){ue.setOptional(z,W,"bindMatrix"),ue.setOptional(z,W,"bindMatrixInverse");const Re=W.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(z,"boneTexture",Re.boneTexture,Vt))}W.isBatchedMesh&&(ue.setOptional(z,W,"batchingTexture"),ue.setValue(z,"batchingTexture",W._matricesTexture,Vt),ue.setOptional(z,W,"batchingIdTexture"),ue.setValue(z,"batchingIdTexture",W._indirectTexture,Vt),ue.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&ue.setValue(z,"batchingColorTexture",W._colorsTexture,Vt));const Tn=K.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&j.update(W,K,$e),(vi||It.receiveShadow!==W.receiveShadow)&&(It.receiveShadow=W.receiveShadow,ue.setValue(z,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Ye.envMapIntensity.value=O.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=jM()),vi){if(ue.setValue(z,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&js(Ye,ki),xt&&H.fog===!0&&lt.refreshFogUniforms(Ye,xt),lt.refreshMaterialUniforms(Ye,H,yt,Lt,S.state.transmissionRenderTarget[E.id]),It.needsLights&&It.numLightProbeGrids>0){const Re=M;let Ve=0;for(const Qn of S.state.lightProbeGridArray)Qn.texture!==null&&(Re.textures[Ve]=Qn.texture,Re.min[Ve]=Qn.boundingBox.min,Re.max[Ve]=Qn.boundingBox.max,Re.resolution[Ve]=Qn.resolution,Ve++);for(const Qn in Re)Re[Qn].length=Ve;Ye.probesSH.value=Re.textures,Ye.probesMin.value=Re.min,Ye.probesMax.value=Re.max,Ye.probesResolution.value=Re.resolution}Oa.upload(z,Qs(It),Ye,Vt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Oa.upload(z,Qs(It),Ye,Vt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(z,"center",W.center),ue.setValue(z,"modelViewMatrix",W.modelViewMatrix),ue.setValue(z,"normalMatrix",W.normalMatrix),ue.setValue(z,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const Re=H.uniformsGroups;for(let Ve=0,Qn=Re.length;Ve<Qn;Ve++){const eh=Re[Ve];Ut.update(eh,$e),Ut.bind(eh,$e)}}return $e}function js(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function tr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(E,O,K){const H=Gt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Gt.get(E.texture).__webglTexture=O,Gt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:K,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const K=Gt.get(E);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,K=0){tt=E,V=O,F=K;let H=null,W=!1,xt=!1;if(E){const Mt=Gt.get(E);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(z.FRAMEBUFFER,Mt.__webglFramebuffer),Y.copy(E.viewport),ot.copy(E.scissor),gt=E.scissorTest,vt.viewport(Y),vt.scissor(ot),vt.setScissorTest(gt),G=-1;return}else if(Mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)Vt.rebindTextures(E,Gt.get(E.texture).__webglTexture,Gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Qt=E.depthTexture;if(Mt.__boundDepthTexture!==Qt){if(Qt!==null&&Gt.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}const wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);const Ft=Gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?H=Ft[O][K]:H=Ft[O],W=!0):E.samples>0&&Vt.useMultisampledRTT(E)===!1?H=Gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?H=Ft[K]:H=Ft,Y.copy(E.viewport),ot.copy(E.scissor),gt=E.scissorTest}else Y.copy(Bt).multiplyScalar(yt).floor(),ot.copy(Zt).multiplyScalar(yt).floor(),gt=qt;if(K!==0&&(H=B),vt.bindFramebuffer(z.FRAMEBUFFER,H)&&vt.drawBuffers(E,H),vt.viewport(Y),vt.scissor(ot),vt.setScissorTest(gt),W){const Mt=Gt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,K)}else if(xt){const Mt=O;for(let wt=0;wt<E.textures.length;wt++){const Ft=Gt.get(E.textures[wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,K,Mt)}}else if(E!==null&&K!==0){const Mt=Gt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,K)}G=-1};function ls(E){const O=Gt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=he.textureFormatReadable(E.format),O.__typeReadable=he.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,K,H,W,xt,Rt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){vt.bindFramebuffer(z.FRAMEBUFFER,wt);try{const Ft=E.textures[Mt],Qt=Ft.format,ce=Ft.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);const Dt=ls(Ft);if(Dt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-H&&K>=0&&K<=E.height-W&&z.readPixels(O,K,H,W,ft.convert(Qt),ft.convert(ce),xt)}finally{const Ft=tt!==null?Gt.get(tt).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,O,K,H,W,xt,Rt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(O>=0&&O<=E.width-H&&K>=0&&K<=E.height-W){vt.bindFramebuffer(z.FRAMEBUFFER,wt);const Ft=E.textures[Mt],Qt=Ft.format,ce=Ft.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);const Dt=ls(Ft);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),z.readPixels(O,K,H,W,ft.convert(Qt),ft.convert(ce),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Fe=tt!==null?Gt.get(tt).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Fe);const Se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await $p(z,Se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(le),z.deleteSync(Se),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,K=0){const H=Math.pow(2,-K),W=Math.floor(E.image.width*H),xt=Math.floor(E.image.height*H),Rt=O!==null?O.x:0,Mt=O!==null?O.y:0;Vt.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Rt,Mt,W,xt),vt.unbindTexture()},this.copyTextureToTexture=function(E,O,K=null,H=null,W=0,xt=0){let Rt,Mt,wt,Ft,Qt,ce,Dt,le,Fe;const Se=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(K!==null)Rt=K.max.x-K.min.x,Mt=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,Qt=K.min.y,ce=K.isBox3?K.min.z:0;else{const ue=Math.pow(2,-W);Rt=Math.floor(Se.width*ue),Mt=Math.floor(Se.height*ue),E.isDataArrayTexture?wt=Se.depth:E.isData3DTexture?wt=Math.floor(Se.depth*ue):wt=1,Ft=0,Qt=0,ce=0}H!==null?(Dt=H.x,le=H.y,Fe=H.z):(Dt=0,le=0,Fe=0);const ye=ft.convert(O.format),Ke=ft.convert(O.type);let It;O.isData3DTexture?(Vt.setTexture3D(O,0),It=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),It=z.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),It=z.TEXTURE_2D),vt.activeTexture(z.TEXTURE0),vt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),vt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),vt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);const je=vt.getParameter(z.UNPACK_ROW_LENGTH),de=vt.getParameter(z.UNPACK_IMAGE_HEIGHT),Bi=vt.getParameter(z.UNPACK_SKIP_PIXELS),$e=vt.getParameter(z.UNPACK_SKIP_ROWS),Kr=vt.getParameter(z.UNPACK_SKIP_IMAGES);vt.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),vt.pixelStorei(z.UNPACK_SKIP_ROWS,Qt),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,ce);const vi=E.isDataArrayTexture||E.isData3DTexture,ki=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const ue=Gt.get(E),Ye=Gt.get(O),Tn=Gt.get(ue.__renderTarget),Re=Gt.get(Ye.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Tn.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ve=0;Ve<wt;Ve++)vi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(E).__webglTexture,W,ce+Ve),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(O).__webglTexture,xt,Fe+Ve)),z.blitFramebuffer(Ft,Qt,Ft+Rt,Qt+Mt,Dt,le,Dt+Rt,le+Mt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Gt.has(E)){const ue=Gt.get(E),Ye=Gt.get(O);vt.bindFramebuffer(z.READ_FRAMEBUFFER,L),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let Tn=0;Tn<wt;Tn++)vi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ue.__webglTexture,W,ce+Tn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ue.__webglTexture,W),ki?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ye.__webglTexture,xt,Fe+Tn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ye.__webglTexture,xt),W!==0?z.blitFramebuffer(Ft,Qt,Ft+Rt,Qt+Mt,Dt,le,Dt+Rt,le+Mt,z.COLOR_BUFFER_BIT,z.NEAREST):ki?z.copyTexSubImage3D(It,xt,Dt,le,Fe+Tn,Ft,Qt,Rt,Mt):z.copyTexSubImage2D(It,xt,Dt,le,Ft,Qt,Rt,Mt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ki?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(It,xt,Dt,le,Fe,Rt,Mt,wt,ye,Ke,Se.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(It,xt,Dt,le,Fe,Rt,Mt,wt,ye,Se.data):z.texSubImage3D(It,xt,Dt,le,Fe,Rt,Mt,wt,ye,Ke,Se):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,Dt,le,Rt,Mt,ye,Ke,Se.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,Dt,le,Se.width,Se.height,ye,Se.data):z.texSubImage2D(z.TEXTURE_2D,xt,Dt,le,Rt,Mt,ye,Ke,Se);vt.pixelStorei(z.UNPACK_ROW_LENGTH,je),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,de),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Bi),vt.pixelStorei(z.UNPACK_SKIP_ROWS,$e),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,Kr),xt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(It),vt.unbindTexture()},this.initRenderTarget=function(E){Gt.get(E).__webglFramebuffer===void 0&&Vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){V=0,F=0,tt=null,vt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Rs=new Pt(1,.95,.86),Ji=new Pt(.04,.05,.075),Ta=3.1,ey=1.9,Br=new Pt(.02,.026,.045),th={value:.0034},ny="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";function jo(r,t){return new Pe({vertexShader:ny,fragmentShader:r,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function iy(){const t=new Uint8Array(1048576);for(let a=0;a<512*512;a++)t[a*4]=t[a*4+1]=128;let e=4021;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=[];for(let a=0;a<900&&i.length<130;a++){const o=4+n()**2.6*21,[c,l]=[n()*512,n()*512],h=g=>Math.abs(g-512*Math.round(g/512));if(i.some(([g,_,y])=>Math.hypot(h(g-c),h(_-l))<o+y+3))continue;i.push([c,l,o]);const f=Math.floor(n()*255),[u,d,p,v]=[n()*6.3,n()*6.3,n()*.16,n()*.1],m=Math.ceil(o*1.3);for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){const y=Math.atan2(g,_),M=Math.hypot(_,g)/(o*(1+p*Math.sin(y*2+u)+v*Math.sin(y*3+d)));if(M>1)continue;const b=((Math.floor(l)+g)%512+512)%512*512+((Math.floor(c)+_)%512+512)%512,S=Math.min(1,(1-M)*o*.6);t[b*4]=128+_/o*118,t[b*4+1]=128+g/o*118,t[b*4+2]=255*S,t[b*4+3]=f}}const s=new oo(t,512,512,pn);return s.wrapS=s.wrapT=Nn,s.minFilter=s.magFilter=De,s.needsUpdate=!0,s}class sy{constructor(t,e){this.canvas=t,this.qualidade=e;const n=e==="leve";this.renderer=new ty({canvas:t,antialias:n,stencil:!0,powerPreference:"high-performance",alpha:!1});const i=this.renderer;i.outputColorSpace=_e,i.toneMapping=Sl,i.toneMappingExposure=1.25,i.info.autoReset=!1,this.scene.fog=new Ol(Br,th.value),this.scene.background=Br,this.cenaPasse.add(this.tri),this.tri.frustumCulled=!1,this.redimensionar()}renderer;scene=new Ka;camera=new sn(62,1,.12,1600);borrao=0;gotas=0;escala=1;hdr=null;mips=[];tri=new se(new an(2,2));cenaPasse=new Ka;camPasse=new Hr(-1,1,1,-1,0,1);mBrilho=jo(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    vec3 a(vec2 o) { vec3 c = min(texture2D(t, vUv + o * px).rgb, vec3(24.0)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(0.85, 2.2, l); }
    void main() { gl_FragColor = vec4((a(vec2(-1., -1.)) + a(vec2(1., -1.)) + a(vec2(-1., 1.)) + a(vec2(1., 1.))) * 0.25, 1.0); }`,{t:{value:null},px:{value:new ht}});mBorra=jo(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main() {
      vec3 c = texture2D(t, vUv).rgb * 0.227;
      c += (texture2D(t, vUv + px * 1.385).rgb + texture2D(t, vUv - px * 1.385).rgb) * 0.316;
      c += (texture2D(t, vUv + px * 3.231).rgb + texture2D(t, vUv - px * 3.231).rgb) * 0.0703;
      gl_FragColor = vec4(c, 1.0); }`,{t:{value:null},px:{value:new ht}});mFinal=jo(`uniform sampler2D t, b0, b1, b2, uLente; uniform float uBorrao, uTempo, uAspecto, uLisa, uGota, uRelogio; uniform vec2 uPx; varying vec2 vUv;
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
    // gotas na lente: cada uma é uma lentezinha que mostra a cena de cabeça para baixo; nascem, ficam e secam
    vec3 lente(vec2 p, float ritmo, float corte) {
      vec4 g = texture2D(uLente, p);
      float f = fract(uRelogio * ritmo + g.a), k = smoothstep(0.0, 0.02, f) * (1.0 - smoothstep(0.55, 0.95, f)) * step(corte, fract(g.a * 7.31)) * g.b;
      return vec3((g.rg - 0.5) * 2.0 * k, k);
    }
    void main() {
      vec2 uv = vUv; float brilha = 0.0;
      if (uGota > 0.01) {
        vec2 q = vUv * vec2(uAspecto, 1.0);
        vec3 g = lente(q * 1.9 + 0.13, 0.09, 1.0 - uGota * 0.55) + lente(q * 3.7 + 0.41, 0.17, 1.0 - uGota) * 0.8;
        uv = clamp(vUv - g.xy * vec2(1.0 / uAspecto, 1.0) * 0.06, 0.001, 0.999);
        brilha = g.z * (0.5 + 0.5 * g.y);
      }
      vec2 d = vUv - vec2(0.5, 0.52);
      vec3 c;
      float r = dot(d * vec2(uAspecto, 1.0), d * vec2(uAspecto, 1.0));
      float k = uBorrao * smoothstep(0.05, 0.75, r) * 0.055;
      if (k > 0.0008) {
        c = vec3(0.0);
        for (int i = 0; i < 6; i++) c += texture2D(t, uv - d * k * (float(i) / 5.0)).rgb;
        c /= 6.0;
      } else c = uLisa > 0.5 ? lisa(uv) : texture2D(t, uv).rgb;
      c = c * (1.0 - 0.22 * brilha) + texture2D(b0, uv).rgb * 0.30 + texture2D(b1, uv).rgb * 0.26 + texture2D(b2, uv).rgb * (0.24 + 0.9 * brilha);
      c = aces(c);
      // assinatura: azul-petróleo nas sombras, âmbar de refletor nas luzes
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += vec3(-0.006, 0.004, 0.012) * (1.0 - smoothstep(0.0, 0.35, l));
      c *= mix(vec3(1.0), vec3(1.035, 1.0, 0.94), smoothstep(0.35, 0.95, l));
      c = mix(vec3(l), c, 1.10);
      c *= 1.0 - 0.34 * smoothstep(0.18, 0.95, r);
      c += (fract(sin(dot(vUv * 911.0 + uTempo, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.0045;
      c = max(c, 0.0);
      gl_FragColor = vec4(mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)), 1.0); }`,{t:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},uBorrao:{value:0},uGota:{value:0},uRelogio:{value:0},uLente:{value:iy()},uTempo:{value:0},uAspecto:{value:1},uLisa:{value:1},uPx:{value:new ht}});amostras=0;w=0;h=0;soma=0;quadros=0;folgados=0;subidas=0;trava=0;anterior=null;msQuadro=16.7;apertado=!1;get dpr(){const t=this.qualidade==="alta"?2:this.qualidade==="media"?1.5:1.15;return Math.min(window.devicePixelRatio||1,t)*this.escala}redimensionar(){const t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;if(this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.w=Math.max(2,Math.floor(t*this.dpr)),this.h=Math.max(2,Math.floor(e*this.dpr)),this.qualidade==="leve")return;const n=this.renderer.extensions.has("EXT_color_buffer_float"),i={type:n?El:vn,format:n?Al:pn,depthBuffer:!1,minFilter:De,magFilter:De};this.hdr?.dispose(),this.hdr=new rn(this.w,this.h,{...i,depthBuffer:!0,stencilBuffer:!0,samples:this.amostras});for(const[s,a]of this.mips)s.dispose(),a.dispose();this.mips.length=0;for(const s of[4,8,16]){const[a,o]=[Math.max(2,Math.floor(this.w/s)),Math.max(2,Math.floor(this.h/s))];this.mips.push([new rn(a,o,i),new rn(a,o,i)])}}desenhar(t,e){this.tri.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.cenaPasse,this.camPasse)}render(t){const e=this.renderer;if(e.info.reset(),!this.hdr){e.setRenderTarget(null),e.render(this.scene,this.camera);return}e.setRenderTarget(this.hdr),e.render(this.scene,this.camera);const n=e.autoClear;e.autoClear=!1;let i=this.hdr;for(let a=0;a<3;a++){const[o,c]=this.mips[a],l=a===0?this.mBrilho:this.mBorra;l.uniforms.t.value=i.texture,l.uniforms.px.value.set(1/i.width,a===0?1/i.height:0),this.desenhar(l,o),this.mBorra.uniforms.t.value=o.texture,this.mBorra.uniforms.px.value.set(1/o.width,0),this.desenhar(this.mBorra,c),this.mBorra.uniforms.t.value=c.texture,this.mBorra.uniforms.px.value.set(0,1/o.height),this.desenhar(this.mBorra,o),i=o}const s=this.mFinal.uniforms;s.t.value=this.hdr.texture,s.b0.value=this.mips[0][0].texture,s.b1.value=this.mips[1][0].texture,s.b2.value=this.mips[2][0].texture,s.uBorrao.value=this.borrao,s.uTempo.value=t%7,s.uGota.value=this.gotas,s.uRelogio.value=t%1e3,s.uAspecto.value=this.w/this.h,s.uLisa.value=this.amostras?0:1,s.uPx.value.set(1/this.w,1/this.h),this.desenhar(this.mFinal,null),e.autoClear=n}calibrar(t){if(!this.hdr)return;const e=this.renderer.getContext(),n=new Uint8Array(4),i=o=>{let c=0;for(let l=0;l<o;l++){const h=performance.now();t(),this.render(0),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,n),l>0&&(c+=(performance.now()-h)/(o-1))}return c};let s=i(5);const a=11.5;s>a?(this.escala=Math.max(.6,Math.min(1,Math.sqrt(a/s))),this.redimensionar()):this.qualidade==="alta"&&s<5&&(this.amostras=4,this.redimensionar(),s=i(4),s>9&&(this.amostras=0,this.redimensionar()))}medir(t){if(t>120||document.hidden||(this.soma+=t,++this.quadros<45))return;const e=this.soma/this.quadros;if(this.msQuadro=e,this.soma=this.quadros=0,this.trava>0&&this.trava--,this.anterior){const{escala:n,media:i}=this.anterior;if(this.anterior=null,e>i*.93&&this.escala<n){this.escala=n,this.trava=40,this.redimensionar();return}}e>20.5&&this.amostras?(this.amostras=0,this.redimensionar()):e>20.5&&this.escala>.56&&this.trava===0?(this.apertado=this.escala<.7,this.anterior={escala:this.escala,media:e},this.escala=Math.max(.55,this.escala*(e>30?.75:.87)),this.folgados=0,this.redimensionar()):e<17.4&&this.escala<1&&this.subidas<2?++this.folgados>=8&&(this.folgados=0,this.subidas++,this.escala=Math.min(1,this.escala*1.12),this.redimensionar()):this.folgados=0}}const Ks=`
uniform vec3 uNeblina; uniform float uDensidade;
vec3 comNevoa(vec3 c, float dist) { float f = uDensidade * dist; return mix(uNeblina, c, exp(-f * f)); }`,Di=()=>({uNeblina:{value:Br},uDensidade:th}),gn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>`,we={uMolha:{value:0},uTempo:{value:0},uRaio:{value:0},uGotas:{value:null}},qr=3,fo=4,Hs=5,Cn={uEsp:{value:null},uTela:{value:new ht(1,1)},uMEsp:{value:new zt},uTemEsp:{value:0}},ry={neblina:new Pt(.02,.026,.045),densidade:.0034,ceu:Ji.clone()},ay={neblina:new Pt(.034,.04,.056),densidade:.0054,ceu:new Pt(.046,.056,.078)};function oy(r,t){const e=t?ay:ry;we.uMolha.value=t?1:0,Br.copy(e.neblina),th.value=e.densidade,Ji.copy(e.ceu);const n=r.fog;n.color.copy(Br),n.density=e.densidade}class cy{espera=9;t=9;forca=1;passo(t){if(we.uMolha.value<.5)return we.uRaio.value=0,!1;this.espera-=t,this.t+=t;const e=this.espera<=0;e&&(this.espera=14+Math.random()*26,this.t=0,this.forca=.35+Math.random()*.65);const n=(i,s)=>this.t<i?0:Math.exp(-(this.t-i)/s);return we.uRaio.value=this.t>1.2?0:this.forca*Math.min(1,n(0,.05)+n(.11,.04)*.6+n(.24,.16)),e}}function ly(){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,512);let n=771;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;e.globalCompositeOperation="lighten";for(let a=0;a<640;a++){const[o,c]=[i()*512,i()*512],l=2.4+i()**3*15,h=Math.min(255,70+l*11);for(const[f,u]of[[0,0],[512,0],[-512,0],[0,512],[0,-512]]){if(o+f<-20||o+f>532||c+u<-20||c+u>532)continue;const d=e.createRadialGradient(o+f,c+u,0,o+f,c+u,l);for(let p=0;p<=6;p++){const v=p/6,m=Math.round(h*Math.sqrt(1-v*v));d.addColorStop(v,`rgb(${m},${m},${m})`)}e.fillStyle=d,e.beginPath(),e.arc(o+f,c+u,l,0,7),e.fill()}}const s=new _n(t);return s.wrapS=s.wrapT=Nn,s.colorSpace=on,s.anisotropy=4,s}const fi=19,hy=62,Du=22.5,uy=13;class fy{constructor(t){this.pista=t;const e=Math.round(t.length/hy/2)*2;for(let n=0;n<e;n++){const i=(n+.5)/e*t.length,s=n%2?1:-1,a=t.pose(i,s*Du),o=t.pose(i,s*(Du-uy)),c=Math.hypot(o.x-a.x,o.z-a.z)||1;this.torres.push({x:-a.x,z:a.z,s:i,lado:s,fx:-o.x,fz:o.z,dx:-(o.x-a.x)/c,dz:(o.z-a.z)/c})}}torres=[];em(t,e,n,i=0){const{torres:s}=this,a=s.length,o=Math.floor(n/this.pista.length*a);let c=0;for(let l=-3;l<=3;l++){const h=s[((o+l)%a+a)%a],f=(t-h.fx)**2+(e-h.fz)**2,u=fi-i;c+=(1+f/(u*u*.8))**-1.5}return c}forca(t,e,n){return(1+((e-t.fx)**2+(n-t.fz)**2)/(fi*fi*.8))**-1.5}saida=[0,1,2].map(()=>({x:0,z:0,a:0}));vizinhas(t,e,n,i){const s=this.torres.length,a=Math.round(n/this.pista.length*s-.5),o=this.em(t,e,n)+.03,c=i===1?0:1;for(let l=-c;l<=c;l++){const h=((a+l)%s+s)%s,f=this.torres[h],u=this.saida[i===1?0:((a+l)%3+3)%3],d=this.forca(f,t,e)/o;u.x=f.x+f.dx*.6,u.z=f.z+f.dz*.6,u.a=Math.max(0,d-.05)*1.02}return i===1?this.saida.slice(0,1):this.saida}dominante(t,e,n){const i=this.torres.length,s=Math.round(n/this.pista.length*i-.5);let[a,o,c]=[0,0,this.torres[0]];for(let l=-2;l<=2;l++){const h=this.torres[((s+l)%i+i)%i],f=this.forca(h,t,e);f>a?[o,a,c]=[a,f,h]:f>o&&(o=f)}return[c,Math.min(1,(a-o)/a*3)]}}function ji(r){let t=r>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Ni(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function $s(r,t,e=!0,n=!0){const i=new _n(r);return n&&(i.wrapS=i.wrapT=Nn),i.anisotropy=t,e&&(i.colorSpace=_e),i}function al(r){const[e,n]=Ni(256,256),i=n.createImageData(256,256),s=ji(11),a=u=>{const d=Array.from({length:u*u},s);return(p,v)=>{const m=p/256*u,g=v/256*u,_=Math.floor(m),y=Math.floor(g),M=w=>w*w*(3-2*w),b=M(m-_),S=M(g-y),x=(w,R)=>d[w%u+R%u*u];return(x(_,y)*(1-b)+x(_+1,y)*b)*(1-S)+(x(_,y+1)*(1-b)+x(_+1,y+1)*b)*S}},[o,c,l,h,f]=[a(128),a(64),a(8),a(16),a(4)];for(let u=0;u<256;u++)for(let d=0;d<256;d++){const p=(u*256+d)*4;i.data[p]=(.5*s()+.3*o(d,u)+.2*c(d,u))*255,i.data[p+1]=(.45*f(d,u)+.35*l(d,u)+.2*h(d,u))*255,i.data[p+2]=(.35*s()+.65*o(d*3%256,u))*255,i.data[p+3]=255}return n.putImageData(i,0,0),$s(e,r,!1)}const Iu=[["#0d2f66","#ffffff","KART BRINQUEDO"],["#b3141a","#fff4e0","NOITE DE INTERLAGOS"],["#101418","#ffb545","VÁCUO · DRS · ATAQUE"],["#e9ecef","#12161c","GRANDE PRÊMIO"],["#0a5a3c","#ffffff","VOLTA RÁPIDA"],["#f0a01c","#15181d","FREIE MAIS TARDE"]];function dy(r){const[t,e]=Ni(2048,64),n=ji(5),i=2048/Iu.length;Iu.forEach(([s,a,o],c)=>{e.fillStyle=s,e.fillRect(c*i,0,i,64),e.fillStyle=a,e.font='italic 800 34px "Barlow Condensed", "Arial Narrow", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(o,(c+.5)*i,32,i*.88),e.fillStyle="rgba(0,0,0,.45)",e.fillRect(c*i,0,3,64)});for(let s=0;s<260;s++)e.fillStyle=`rgba(0,0,0,${n()*.12})`,e.fillRect(n()*2048,30+n()*34,10+n()*60,1+n()*2);return $s(t,r)}function py(r){const[t,e]=Ni(256,256);e.strokeStyle="rgba(190,200,215,.55)",e.lineWidth=1.6;for(let n=-256;n<512;n+=16)e.beginPath(),e.moveTo(n,0),e.lineTo(n+256,256),e.moveTo(n+256,0),e.lineTo(n,256),e.stroke();e.fillStyle="rgba(150,158,170,.95)";for(const n of[4,84,166,250])e.fillRect(0,n,256,3.5);return e.fillRect(0,0,9,256),$s(t,r)}function my(){const[e,n]=Ni(4096,256),i=ji(77);n.fillStyle="#000",n.fillRect(0,0,4096,256),n.fillStyle="rgb(0,255,0)";const s=o=>34+16*Math.sin(o/4096*6.283*3+1)+9*Math.sin(o/4096*6.283*11)+4*Math.sin(o/4096*6.283*29+2);n.beginPath(),n.moveTo(0,256);for(let o=0;o<=4096;o+=4)n.lineTo(o,256-s(o));n.lineTo(4096,256),n.fill();for(let o=0;o<520;o++){const c=i()*4096,l=.35+.65*Math.max(0,Math.sin(c/4096*6.283*2+.6)),h=8+i()*22,f=s(c)+(10+i()*i()*130)*l;n.fillStyle="rgb(0,255,0)",n.fillRect(c,256-f,h,f);for(let u=256-f+4;u<248;u+=5)for(let d=c+2;d<c+h-2;d+=4)i()<.3&&(n.fillStyle=`rgb(${70+i()*185},255,0)`,n.fillRect(d,u,2,2))}const a=$s(e,1,!1);return a.wrapT=Ln,a}function Md(r=1.6){const[e,n]=Ni(128,128),i=n.createImageData(128,128);for(let a=0;a<128;a++)for(let o=0;o<128;o++){const c=Math.min(1,Math.hypot(o-63.5,a-63.5)/63),l=(a*128+o)*4;i.data[l]=i.data[l+1]=i.data[l+2]=255,i.data[l+3]=255*(1-c)**r}n.putImageData(i,0,0);const s=new _n(e);return s.colorSpace=on,s}function gy(r){const[t,e]=Ni(512,128),n=ji(52);e.fillStyle="#1b1b1d",e.fillRect(0,0,512,128);for(let i=0;i<900;i++){const s=n()<.5?0:90;e.fillStyle=`rgba(${s},${s},${s},${.05+n()*.1})`,e.fillRect(n()*512,26+n()*76,30+n()*180,.6+n()*1.6)}for(let i=0;i<5e3;i++){const s=20+n()*60;e.fillStyle=`rgba(${s},${s},${s*.98},.35)`,e.fillRect(n()*512,20+n()*88,1.2,1.2)}for(const i of[0,108])e.fillStyle="#121214",e.fillRect(0,i,512,20);return e.fillStyle="rgba(120,120,124,.35)",e.fillRect(0,19,512,1),e.fillRect(0,108,512,1),$s(t,r)}function yd(){const[t,e]=Ni(64,64),n=e.createImageData(64,64);for(let s=0;s<64;s++)for(let a=0;a<64;a++){const o=Math.max(0,Math.abs(a-31.5)/31.5-.42)/.58,c=Math.max(0,Math.abs(s-31.5)/31.5-.68)/.32,l=Math.min(1,Math.hypot(o,c));n.data[(s*64+a)*4+3]=255*(1-l*l*(3-2*l))}e.putImageData(n,0,0);const i=new _n(t);return i.colorSpace=on,i}function vy(){const[r,t]=Ni(384,128);return["150","100","50"].forEach((e,n)=>{t.fillStyle="#f5f2ea",t.fillRect(n*128,0,128,128),t.fillStyle="#c4161c",t.fillRect(n*128,0,128,12),t.fillRect(n*128,116,128,12),t.fillStyle="#101216",t.font='800 74px "Barlow Condensed", "Arial Narrow", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(e,n*128+64,67)}),$s(r,4,!0,!1)}const cn=6,kr={uT:{value:Array.from({length:cn},()=>new pe(0,fi,0,0))},uF:{value:Array.from({length:cn},()=>new ht)}};function xy(r,t,e){const n=r.torres.length,i=t/r.pista.length*n,s=Math.floor(i),a=i-s;for(let o=0;o<cn;o++){const c=e>=0?s-1+o:s+1-o,l=r.torres[(c%n+n)%n],h=e>=0?o===0?1-a:o===cn-1?a:1:o===0?a:o===cn-1?1-a:1;kr.uT.value[o].set(l.x+l.dx*.6,fi,l.z+l.dz*.6,h),kr.uF.value[o].set(l.fx,l.fz)}}function _y(r){const t=r.n,e=new Float32Array(t);for(let n=0;n<t;n++){const i=Math.abs(r.kIdeal[n]);if(i<1/110)continue;const s=Math.min(1,i*60);for(let a=-100;a<26;a++){const o=r.idx(n+a),c=a<0?1-(-a/100)**2:1-a/26;e[o]=Math.max(e[o],s*c)}}return e}function My(r,t,e,n,i,s,a){const o=new Pe({defines:a?{RICO:"",TETO:"6.0"}:{TETO:"1.1"},uniforms:{...Di(),...kr,...Cn,uMolha:we.uMolha,uTempo:we.uTempo,uRaio:we.uRaio,uRuido:{value:al(s)},uAsf:{value:t.asfalto},uConc:{value:t.concreto},uGra:{value:t.grama},uGraN:{value:t.gramaN},uMeia:{value:r.d.meia},uZebra:{value:r.d.zebra},uL:{value:r.length},uCeu:{value:e},uTorre:{value:n},uForca:{value:i}},vertexShader:`
      attribute vec4 dado; attribute vec2 luz; attribute vec2 tang; // dado: s, lateral, linha ideal, zebra. luz: claridade, freada
      varying vec4 vD; varying vec2 vL; varying vec2 vTg; varying vec3 vP; varying float vDist; uniform mat4 uMEsp; varying vec4 vE;
      void main() { vD = dado; vE = uMEsp * vec4(position, 1.0); vL = luz; vTg = tang; vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
      uniform sampler2D uRuido, uAsf, uConc, uGra, uGraN; uniform float uMeia, uZebra, uL, uForca; uniform vec3 uCeu, uTorre;
      uniform vec4 uT[${cn}]; uniform vec2 uF[${cn}];
      varying vec4 vD; varying vec2 vL; varying vec2 vTg; varying vec3 vP; varying float vDist;
      uniform sampler2D uEsp; uniform vec2 uTela; varying vec4 vE; uniform float uTemEsp, uMolha, uTempo, uRaio;
      ${Ks}
      // anéis dos pingos caindo na água: dois tamanhos de célula, cada uma com o seu relógio
      vec2 aneis(vec2 p) { vec2 g = vec2(0.0);
        for (int k = 0; k < 2; k++) { vec2 q = p * (k == 0 ? 2.9 : 4.7) + float(k) * 3.7, c = floor(q), f = fract(q) - 0.5;
          float h = fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453), t = fract(uTempo * (1.2 + h * 0.8) + h * 9.0);
          f -= vec2(fract(h * 57.3), fract(h * 91.7)) * 0.3 - 0.15; float r = length(f), w = (r - t * 0.42) * 36.0;
          g += f / max(r, 0.02) * sin(w) * exp(-w * w * 0.08) * (1.0 - t) * smoothstep(0.5, 0.3, r); }
        return g; }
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
        vec3 alb; vec2 nm; float rug; float poca = 0.0, trilho = 0.0;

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
          trilho = trilha;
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

        // ── água ──
        vec3 v = normalize(cameraPosition - vP);
        if (uMolha > 0.01) {
          float asf = 1.0 - mg;
          float baixo = largo.r * 0.50 + texture2D(uRuido, vP.xz * 0.023 + 0.4).g * 0.34 + medio.r * 0.22;
          poca = smoothstep(0.535, 0.645, baixo + 0.05 * smoothstep(3.0, 7.0, al) - 0.045 * trilho) * asf * uMolha;
          alb *= mix(1.0, mix(0.66, 0.46, asf), uMolha);
          alb *= 1.0 - 0.35 * poca;
          rug = mix(rug, mix(0.60, 0.235 + 0.05 * medio.g, asf), uMolha);
          rug = mix(rug, 0.055, poca);
          nm *= mix(1.0, 0.62, uMolha * asf) * (1.0 - 0.96 * poca);
          float perto = 1.0 - smoothstep(7.0, 24.0, vDist);
          #ifdef RICO
            nm += (texture2D(uRuido, vP.xz * 0.43 + uTempo * vec2(0.05, 0.031)).rg - 0.5) * 0.035 * poca;
            if (perto > 0.0) nm += aneis(vP.xz) * perto * uMolha * (0.26 * poca + 0.10 * asf);
          #endif
        }

        // ── luz ──
        float amac = 1.0 / (1.0 + vDist * 0.028); // longe o relevo vira aspereza
        vec3 n = normalize(vec3(nm.x * amac * 1.15, 1.0, nm.y * amac * 1.15));
        rug = clamp(rug + 0.05 * (1.0 - amac), mix(0.2, 0.05, uMolha), 1.0);
        float base = vL.x;
        float a = rug * rug, a2 = a * a, kv = (rug + 1.0) * (rug + 1.0) * 0.125;
        float ndv = max(dot(n, v), 0.03);
        float dif = 0.0, tot = 0.0, esp = 0.0;
        #ifdef RICO
        for (int i = 0; i < ${cn}; i++) {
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
        if (uMolha < 0.5) esp = base * pow(1.0 - clamp(v.y, 0.0, 1.0), 7.0) * (1.0 - rug) * 0.18;
        else for (int i = 1; i < 5; i++) {
          vec3 L = uT[i].xyz - vP; vec3 l = L * inversesqrt(dot(L, L)), h = normalize(l + v);
          vec2 df = vP.xz - uF[i]; float ndl = max(dot(n, l), 0.0);
          float nh = max(dot(n, h), 0.0), q = nh * nh * (a2 - 1.0) + 1.0;
          esp += uT[i].w / (1.0 + dot(df, df) / 700.0) * a2 / (q * q) * (0.04 + 0.96 * pow(1.0 - max(dot(v, h), 0.0), 5.0)) * ndl / (4.0 * mix(ndl, 1.0, kv) * mix(ndv, 1.0, kv));
        }
        #endif
        vec3 c = alb * (uCeu + uTorre * base * uForca * dif + vec3(0.55, 0.68, 1.0) * uRaio * 0.8) + uTorre * uForca * min(esp, TETO) * (1.0 - 0.85 * mg);
        if (uMolha > 0.01) {
          // o que a água mostra: a pedra inclinada desvia o reflexo quase só na vertical, por isso as luzes viram colunas
          float fr = (0.02 + 0.98 * pow(1.0 - max(v.y, 0.0), 5.0)) * uMolha * mix(mix(0.62, 1.0, poca), 0.10, mg);
          vec3 r = uNeblina;
          if (uTemEsp > 0.5 && mg < 0.99) { // na grama o espelho mal aparece: fica a cor do céu e poupa quatro leituras
            vec2 uv = vE.xy / vE.w * 0.5 + 0.5;
            vec2 f = normalize(v.xz + 1e-4);
            vec2 t = vec2(dot(n.xz, vec2(-f.y, f.x)) * (v.y + 0.02) * uTela.y / uTela.x, dot(n.xz, f)) * 1.5;
            float abre = mix(0.16, 0.012, poca) + rug * 0.10, vies = mix(2.2, 0.3, poca) - 1.0;
            float j = fract(medio.b * 7.0 + nm.x * 3.0) - 0.5;
            r = vec3(0.0);
            for (int i = 0; i < 4; i++) { float o = (float(i) - 1.5 + j) * 0.5;
              vec2 q = uv + t + vec2(0.0, o * abre * (0.35 + 0.65 * smoothstep(3.0, 30.0, vDist)));
              q.y = q.y > 1.0 ? 2.0 - q.y : q.y;
              r += min(texture2D(uEsp, clamp(q, 0.002, 0.998), vies).rgb, vec3(5.0)); }
            r *= 0.25;
          }
          c = c * (1.0 - fr) + r * fr;
        }
        gl_FragColor = vec4(comNevoa(c, vDist), 1.0);
        ${gn}
      }`});return o.stencilWrite=!0,o.stencilRef=1,o.stencilZPass=Op,o}const ol=2.6,to=0,eo=1,no=2;function yy(r,t,e){return e>.835&&t<.205&&Math.abs(r)>.066?r>0?to:eo:e<-.735&&t>.3?no:-1}const Sy=`bool asaPerdida(vec3 k, vec3 s) {
  if (k.z > 0.835 && k.y < 0.205 && abs(k.x) > 0.066) return (k.x > 0.0 ? s.x : s.y) > 0.99;
  return k.z < -0.735 && k.y > 0.3 && s.z > 0.99; }`,by=(r,t,e)=>dn(r,t,e);function Nu(r,t,e,n){const i=Math.floor(r),s=Math.floor(t),a=Math.floor(e),o=d=>d*d*(3-2*d),[c,l,h]=[o(r-i),o(t-s),o(e-a)],f=(d,p,v)=>by(i+d+512,s+p+512+n*57,a+v+512),u=(d,p,v)=>d+(p-d)*v;return u(u(u(f(0,0,0),f(1,0,0),c),u(f(0,1,0),f(1,1,0),c),l),u(u(f(0,0,1),f(1,0,1),c),u(f(0,1,1),f(1,1,1),c),l),h)*2-1}const Sd=3,Uu=new WeakMap;function cl(r){const t=r.geometry;let e=Uu.get(t);if(e)return e;const n=t.attributes.position,i=new Float32Array(n.count*3);for(let c=0;c<n.count;c++)i[c*3]=n.getX(c)*r.scale.x+r.position.x,i[c*3+1]=n.getY(c)*r.scale.x+r.position.y,i[c*3+2]=n.getZ(c)*r.scale.x+r.position.z;const s=new Float32Array(n.count*4);for(let c=0;c<n.count;c++){const[l,h,f]=[i[c*3],i[c*3+1],i[c*3+2]];s[c*4]=Nu(l*11,h*11,f*11,0);for(let u=1;u<4;u++)s[c*4+u]=Nu(l*34,h*34,f*34,u)}const a=t.index.array,o=[[],[],[],[]];for(let c=0;c<a.length;c+=3){const l=[0,0,0];for(let f=0;f<3;f++)for(let u=0;u<3;u++)l[u]+=i[a[c+f]*3+u]/3;const h=yy(l[0],l[1],l[2]);o[h<0?Sd:h].push(a[c],a[c+1],a[c+2])}return e={k:i,rugas:s,partes:o.map(c=>n.count>65535?new Uint32Array(c):new Uint16Array(c))},Uu.set(t,e),e}function ll(r,t){const{partes:e}=cl(r),n=new e[0].constructor(t.reduce((a,o)=>a+e[o].length,0));let i=0;for(const a of t)n.set(e[a],i),i+=e[a].length;const s=new me;for(const[a,o]of Object.entries(r.geometry.attributes))s.setAttribute(a,o);return s.setIndex(new Ue(n,1)),s.boundingSphere=r.geometry.boundingSphere,s.boundingBox=r.geometry.boundingBox,s}const bd=r=>[Sd,...[r.x,r.y,r.z].flatMap((t,e)=>t>=1?[]:[e])];class wy{constructor(t,e,n,i){this.corpo=t,this.base=e,this.solto=n,this.tintaPeca=i,cl(e)}amassa=null;batidas=0;propria(){if(this.amassa)return this.amassa;const t=this.base.geometry.attributes.position.count;return this.amassa=new Ue(new Float32Array(t*3),3).setUsage(Ds),this.recortar(),this.amassa}recortar(){const t=ll(this.base,bd(this.solto.value));this.amassa&&t.setAttribute("aAmassa",this.amassa),this.soltarGeo(),this.corpo.geometry=t}soltarGeo(){this.corpo.geometry!==this.base.geometry&&this.corpo.geometry.dispose()}amassar(t){const e=this.propria(),n=e.array,{k:i,rugas:s}=cl(this.base),a=this.batidas++,[o,c,l]=[a&1?-1:1,a&2?-1:1,a&4?-1:1],h=Math.hypot(t.nx,t.nz)||1,f=-t.nx/h,u=t.nz/h,d=-t.x/ol*.9,p=t.z>0?t.z*(1.189/2.6):t.z*(.927/2.8),v=At((t.v-.8)*.0058,.004,.13),m=At(.13+t.v*.018,.16,.5),g=v*3.4+.02,_=n.length/3;let y=1/0;for(let M=0;M<_;M++){const b=i[M*3]+n[M*3]-d,S=i[M*3+2]+n[M*3+2]-p;if(Math.abs(b*u-S*f)>m*.6)continue;const x=b*f+S*u;x<y&&(y=x)}if(Number.isFinite(y)){for(let M=0;M<_;M++){const b=M*3,S=i[b]+n[b],x=i[b+1]+n[b+1],w=i[b+2]+n[b+2],R=(S-d)*f+(w-p)*u-y;if(R>g)continue;const A=Math.abs((S-d)*u-(w-p)*f)/m;if(A>=1)continue;const P=(1-A*A)**2,D=Math.abs(S)<.15&&w>-.3&&w<.5&&x>.12?.15:1,B=v*P*D*(.75+.45*c*s[M*4]),L=Math.max(0,B-R)*.8+B*.2*Math.exp(-Math.max(0,R-B)/(v*.9)),k=L*.42+B*.05;n[b]+=f*L+k*o*s[M*4+1],n[b+1]+=k*.9*c*s[M*4+2],n[b+2]+=u*L+k*l*s[M*4+3];const V=Math.hypot(n[b],n[b+1],n[b+2]),F=.17*Math.max(.3,D);if(V>F)for(let tt=0;tt<3;tt++)n[b+tt]*=F/V}e.needsUpdate=!0}}asas(t,e,n){const i=this.solto.value;if(i.x===t&&i.y===e&&i.z===n)return Ry;const s=[t,e,n],a=[i.x,i.y,i.z];i.set(t,e,n);const o=[to,eo,no].filter(c=>s[c]>=1&&a[c]<1);return o.length&&this.recortar(),o}peca(t){const e=ll(this.base,[t]);this.amassa&&e.setAttribute("aAmassa",this.amassa.clone());const n=new I(t===to?.6:0,t===eo?.6:0,t===no?.4:0),i=new se(e,this.tintaPeca({value:n}));return i.position.copy(this.corpo.position),i.scale.copy(this.corpo.scale),i.renderOrder=-5,i.layers.set(pi),i.frustumCulled=!1,i}consertar(){this.soltarGeo(),this.corpo.geometry=this.base.geometry,this.amassa=null,this.solto.value.set(0,0,0)}}function Ty(r,t){const e=bd(t);return e.length<4?ll(r,e):r.geometry}const Ey=[{c:new I(.235,.1,.99),m:new I(.165,.055,.15)},{c:new I(-.235,.1,.99),m:new I(.165,.055,.15)},{c:new I(0,.345,-.82),m:new I(.24,.045,.085)}].map(r=>({c:r.c.multiplyScalar(ol),m:r.m.multiplyScalar(ol)}));class wr{constructor(t,e,n,i){this.scene=t,this.pista=e,this.total=n,this.faisca=i,this.cp=new Float32Array(n*3),this.cv=new Float32Array(n*3),this.cr=new Float32Array(n*4),this.ct=new Float32Array(n*3),this.vivo=new Float32Array(n),this.cd=new Int32Array(n);const s=[[-.62,-.16],[.04,-.44],[.68,-.2],[.16,.1],[-.24,.42]],a=[],o=h=>h.forEach(f=>a.push(...f));for(let h=1;h<4;h++)o([[s[0][0],.5,s[0][1]],[s[h+1][0],.5,s[h+1][1]],[s[h][0],.5,s[h][1]]]),o([[s[0][0],-.5,s[0][1]],[s[h][0],-.5,s[h][1]],[s[h+1][0],-.5,s[h+1][1]]]);for(let h=0;h<5;h++){const[f,u]=[s[h],s[(h+1)%5]];o([[f[0],-.5,f[1]],[f[0],.5,f[1]],[u[0],.5,u[1]]]),o([[f[0],-.5,f[1]],[u[0],.5,u[1]],[u[0],-.5,u[1]]])}const c=new me;c.setAttribute("position",new Wt(a,3)),c.computeVertexNormals(),this.cacos=new In(c,Zi(new Yn({roughness:.42,metalness:.1,side:be}),{verniz:.4}),n),this.cacos.frustumCulled=!1,this.cacos.renderOrder=-4,this.cacos.layers.set(pi),this.cacos.name="cacos";for(let h=0;h<n;h++)this.cq.push(new ze),this.cacos.setMatrixAt(h,this.m.makeScale(0,0,0)),this.cacos.setColorAt(h,this.cor.setRGB(.02,.02,.022));const l=new an(1,1);l.rotateX(-Math.PI/2),this.manchas=new In(l,new Ee({map:yd(),color:0,transparent:!0,opacity:.6,fog:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),wr.MAX),this.manchas.frustumCulled=!1,this.manchas.renderOrder=3,this.manchas.layers.set(pi);for(let h=0;h<wr.MAX;h++)this.manchas.setMatrixAt(h,this.m.makeScale(0,0,0));t.add(this.cacos,this.manchas)}soltas=[];manchas;cacos;cp;cv;cr;cq=[];ct;vivo;cd;prox=0;n=0;m=new zt;q=new ze;a=new I;b=new I;cor=new Pt;static MAX=10;r(){return dn(this.n++%9973,31,7)-.5}soltar(t,e,n,i,s,a){const o=Ey[e],c=new mn;c.position.copy(o.c).applyMatrix4(n.matrixWorld),c.quaternion.copy(n.quaternion),t.position.sub(o.c),c.add(t),this.scene.add(c);const l=e===to?1:e===eo?-1:this.r()*2;this.a.set(l*(1.5+a*.12),0,e===no?-1.5:.8).applyQuaternion(n.quaternion);const h=ee(a/25);this.soltas.push({no:c,malha:t,v:new I(i*(.72+this.r()*.16)+this.a.x,2.2+3.4*h+this.r()*1.6,s*(.72+this.r()*.16)+this.a.z),w:new I(this.r()*16,this.r()*12,this.r()*18).multiplyScalar(.5+h),meia:o.m,dica:-1,dorme:0}),this.soltas.length>wr.MAX&&this.tirar(this.soltas.shift())}tirar(t){this.scene.remove(t.no),t.malha.geometry.dispose(),t.malha.material.dispose()}estilhacar(t,e,n,i,s,a,o,c,l,h){for(let f=0;f<l;f++){const u=this.prox;this.prox=(u+1)%this.total,this.cp.set([e+this.r()*.7,n+this.r()*.3,i+this.r()*.7],u*3);const d=.35+(this.r()+.5)*.6;this.cv.set([s*d+o*3+this.r()*9,1+(this.r()+.5)*5.5,a*d+c*3+this.r()*9],u*3),this.a.set(this.r(),this.r(),this.r()).normalize(),this.cr.set([this.a.x,this.a.y,this.a.z,8+(this.r()+.5)*26],u*4);const p=.03+(this.r()+.5)**3*.26;this.ct.set([p,.006+p*.03,p*(.25+(this.r()+.5)**2*.75)],u*3),this.vivo[u]=1,this.cd[u]=t,this.r()>.12?this.cor.copy(h).multiplyScalar(.7):this.cor.setRGB(.02,.02,.022).multiplyScalar(.7+(this.r()+.5)*1.2),this.cacos.setColorAt(u,this.cor)}this.cacos.instanceColor&&(this.cacos.instanceColor.needsUpdate=!0)}atualizar(t,e){if(t<=0)return;const{a:n,b:i,q:s,m:a}=this;this.soltas.forEach((d,p)=>{const v=d.no.position;for(const m of e)m.vx*m.vx+m.vz*m.vz<40||(m.x-v.x)**2+(m.z-v.z)**2>2.6||v.y>.9||(d.v.x-m.vx)**2+(d.v.z-m.vz)**2<60||(d.v.set(m.vx*.75+this.r()*5,2+(this.r()+.5)*3,m.vz*.75+this.r()*5),d.w.set(this.r()*18,this.r()*14,this.r()*18),d.dorme=0);if(d.dorme<.6){d.v.y-=9.81*t,d.v.multiplyScalar(Math.exp(-.35*t)),v.addScaledVector(d.v,t);const m=d.w.length();m>.001&&d.no.quaternion.premultiply(s.setFromAxisAngle(n.copy(d.w).multiplyScalar(1/m),m*t));const g=a.makeRotationFromQuaternion(d.no.quaternion).elements,_=Math.abs(g[1])*d.meia.x+Math.abs(g[5])*d.meia.y+Math.abs(g[9])*d.meia.z;if(v.y<_){const y=Math.hypot(d.v.x,d.v.z);v.y=_,d.v.y<-1.2&&(d.w.set(d.w.x*.5+this.r()*y*.25,d.w.y*.7,d.w.z*.5+this.r()*y*.25),y>6&&this.faisca(v.x,.06,v.z,d.v.x,d.v.z,5)),d.v.y=d.v.y<-1.2?-d.v.y*.28:0;const M=Math.max(0,1-6.2*t/Math.max(y,.001));d.v.x*=M,d.v.z*=M,i.set(g[4],g[5],g[6]),n.set(i.z*Math.sign(i.y||1),0,-i.x*Math.sign(i.y||1)).multiplyScalar(-9),d.w.x+=(n.x-d.w.x)*Math.min(1,t*7),d.w.z+=(n.z-d.w.z)*Math.min(1,t*7),d.w.y*=Math.exp(-2.5*t),y>9&&this.r()>.5-t*40&&this.faisca(v.x,.05,v.z,d.v.x,d.v.z,2),d.dorme=y<.15&&d.w.length()<.25?d.dorme+t:0}d.dica=this.muro(v,d.v,d.dica)}a.compose(i.set(v.x,.022,v.z),s.setFromAxisAngle(Ay,Math.atan2(d.no.matrixWorld.elements[8],d.no.matrixWorld.elements[10])),n.set(d.meia.x*2.6,1,d.meia.z*3).multiplyScalar(1/(1+Math.max(0,v.y-.2)))),this.manchas.setMatrixAt(p,a)}),this.manchas.instanceMatrix.needsUpdate=!0;const{cp:o,cv:c,cr:l,ct:h,vivo:f}=this;let u=!1;for(let d=0;d<this.total;d++){if(f[d]<=0)continue;u=!0;const p=d*3;c[p+1]-=9.81*t;const v=Math.exp(-.9*t);for(let _=0;_<3;_++)c[p+_]*=v,o[p+_]+=c[p+_]*t;const m=this.cq[d];m.premultiply(s.setFromAxisAngle(n.set(l[d*4],l[d*4+1],l[d*4+2]),l[d*4+3]*t)),n.set(o[p],o[p+1],o[p+2]),i.set(c[p],c[p+1],c[p+2]),this.cd[d]=this.muro(n,i,this.cd[d]),o[p]=n.x,o[p+2]=n.z,c[p]=i.x,c[p+2]=i.z;const g=.012+h[p]*.12;if(o[p+1]<g){o[p+1]=g,c[p+1]=Math.abs(c[p+1])*.32;const _=Math.exp(-5*t);c[p]*=_,c[p+2]*=_,l[d*4+3]*=.8,c[p]**2+c[p+2]**2<.05&&c[p+1]<.4&&(o[p+1]=.014,m.setFromEuler(new Fn(this.r()*.35,this.r()*6.28,this.r()*.35)),f[d]=0)}this.cacos.setMatrixAt(d,a.compose(i.set(o[p],o[p+1],o[p+2]),m,n.set(h[p],h[p+1],h[p+2])))}u&&(this.cacos.instanceMatrix.needsUpdate=!0)}muro(t,e,n){const i=this.pista.projetar(-t.x,t.z,n),s=Math.abs(i.lat)-(this.pista.d.muro-.25);if(s<=0||t.y>1.4)return i.i;const a=Math.sign(i.lat),o=-i.tz*-a,c=-i.tx*-a;t.x+=o*s,t.z+=c*s;const l=e.x*o+e.z*c;return l<0&&(e.x-=o*l*1.35,e.z-=c*l*1.35),i.i}descartar(){for(const t of this.soltas)this.tirar(t);this.soltas.length=0;for(const t of[this.cacos,this.manchas])this.scene.remove(t),t.geometry.dispose(),t.material.dispose(),t.dispose()}}const Ay=new I(0,1,0),Ry=[],pi=1,ts={...kr,uCorT:{value:Rs.clone().multiplyScalar(ey*Math.PI)},uCubo:{value:null},uTemCubo:{value:0},uSM:{value:null},uMS:{value:new zt},uPrinc:{value:new I}};function Zi(r,t={}){const{verniz:e=0,sombra:n=!1,extra:i}=t;return r.onBeforeCompile=s=>{Object.assign(s.uniforms,ts,i?.uniforms,{uVerniz:{value:e}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;
${i?.vertPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${i?.vert??""}`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 w = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            w = instanceMatrix * w;
          #endif
          vMundo = (modelMatrix * w).xyz; }`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vMundo; uniform vec4 uT[${cn}]; uniform vec2 uF[${cn}]; uniform vec3 uCorT, uPrinc; uniform float uVerniz, uTemCubo; uniform samplerCube uCubo;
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
        for (int i = 0; i < ${cn}; i++) {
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
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>`carro-${n?1:0}-${i?.chave??""}`,r}class Cy{rt=new lo(128,{type:vn,generateMipmaps:!0,minFilter:bn});cubo=new ja(.4,320,this.rt);k=0;passo(t,e,n,i,s,a=1){const{cubo:o}=this;o.coordinateSystem!==t.coordinateSystem&&(o.coordinateSystem=t.coordinateSystem,o.updateCoordinateSystem()),o.layers.enable(fo),o.layers.enable(Hs),o.position.set(n,i,s),o.updateMatrixWorld(!0),ts.uTemCubo.value=0;for(let c=0;c<a;c++){const l=this.k++%6;t.setRenderTarget(this.rt,l),t.render(e,o.children[l])}t.setRenderTarget(null),ts.uCubo.value=this.rt.texture,ts.uTemCubo.value=1}}class Py{cena=new Ka;cam=new Hr(-3.4,3.4,3.4,-3.4,1,14);rt;bias=new zt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);constructor(){const t=new ns(768,768,Un);t.compareFunction=Dl,t.minFilter=t.magFilter=De,this.rt=new rn(768,768,{depthTexture:t,generateMipmaps:!1}),ts.uSM.value=t}presa=new zt;inv=new zt;acompanhar(t){ts.uMS.value.copy(this.presa).multiply(this.inv.copy(t).invert())}render(t,e,n,i,s){const a=this.cam,o=n.clone().sub(e).normalize();a.position.copy(e).addScaledVector(o,7),a.up.set(0,1,0),a.lookAt(e),a.updateMatrixWorld(!0),t.setRenderTarget(this.rt),t.render(this.cena,a),t.setRenderTarget(null),this.presa.copy(this.bias).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse).multiply(s),this.acompanhar(s),ts.uPrinc.value.set(n.x,n.z,i)}}class Ly{constructor(t,e,n,i,s,a){this.scene=t,this.torres=s,this.solto=new Xe(new Float32Array(i*3),3);const o=new Xe(new Float32Array(i*12),3);for(let c=0;c<s;c++){const l=2<<c,h=new Pe({uniforms:{uNo:{value:a},uMolha:we.uMolha},vertexShader:`attribute vec4 lampada; attribute vec3 solto; uniform vec4 uNo; uniform float uMolha; varying float vA; varying vec3 vK, vS;
          void main() { vK = position * uNo.w + uNo.xyz; vS = solto; vec3 p = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz; p.y = max(p.y, 0.0);
            vec3 q = lampada.xyz + (p - lampada.xyz) * (lampada.y - 0.02) / (lampada.y - p.y);
            vA = lampada.w * (1.0 - 0.62 * uMolha); gl_Position = projectionMatrix * viewMatrix * vec4(q.x, 0.02, q.z, 1.0); }`,fragmentShader:`varying float vA; varying vec3 vK, vS; ${Sy} void main() { if (asaPerdida(vK, vS)) discard; gl_FragColor = vec4(mix(vec3(1.0), vec3(0.11, 0.12, 0.16), vA), 1.0); }`,side:be,transparent:!0,depthWrite:!1,depthTest:!1,blending:_l,blendSrc:mc,blendDst:gf,blendSrcAlpha:mc,blendDstAlpha:Ml,toneMapped:!1});h.stencilWrite=!0,h.stencilRef=1,h.stencilFuncMask=1|l,h.stencilWriteMask=l,h.stencilFunc=Bp,h.stencilZPass=zp;for(const[f,u,d,p]of[[e,i,this.corpos,this.lampC],[n,i*4,this.rodas,this.lampR]]){const v=new me;v.index=f.index,v.setAttribute("position",f.attributes.position);const m=new Xe(new Float32Array(u*4),4);v.setAttribute("lampada",m),v.setAttribute("solto",d===this.corpos?this.solto:o);const g=new In(v,h,u);g.frustumCulled=!1,g.renderOrder=3,g.layers.set(qr),t.add(g),d.push(g),p.push(m)}}}corpos=[];rodas=[];lampC=[];lampR=[];solto;corpo(t,e,n,i,s,a,o){this.corpos[t].setMatrixAt(e,n),this.lampC[t].setXYZW(e,i,s,a,o)}perder(t,e){this.solto.setXYZ(t,e.x,e.y,e.z),this.solto.needsUpdate=!0}roda(t,e,n,i,s,a,o){this.rodas[t].setMatrixAt(e,n),this.lampR[t].setXYZW(e,i,s,a,o)}enviar(){for(const t of[...this.corpos,...this.rodas])t.instanceMatrix.needsUpdate=!0;for(const t of[...this.lampC,...this.lampR])t.needsUpdate=!0}descartar(){for(const t of[...this.corpos,...this.rodas])this.scene.remove(t),t.dispose(),t.material.dispose()}}const tc=new I(0,.79,.165),ec=new I(0,.655,.485),Dy=.42,Iy=new I(0,.768,.225);function Ny(){const r=new Ii(1,36,26),t=r.attributes.position;for(let e=0;e<t.count;e++){let[n,i,s]=[t.getX(e),t.getY(e),t.getZ(e)];if(i<-.1){const a=Math.min(1,(-.1-i)/.7);s>0&&(s+=.2*a*(1-Math.abs(n))),i=Math.max(i,-.86),n*=1+.03*a}s<0&&i>0&&(s*=1.06),t.setXYZ(e,n*.123,i*.138,s*.142)}return r.computeVertexNormals(),r}function Uy(){const r=new Ii(1,28,8,Math.PI*.08,Math.PI*.84,Math.PI*.36,Math.PI*.185);return r.scale(.1265,.1415,.1465),r}function Fy(){const r=document.createElement("canvas");r.width=256,r.height=128;const t=r.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,256,128),t.fillStyle="#16181d",t.fillRect(0,96,256,32),t.fillStyle="#8d949e",t.fillRect(0,88,256,5),t.fillStyle="#1b1e25";for(const n of[0,128,256])t.beginPath(),t.moveTo(n-26,0),t.lineTo(n-10,60),t.lineTo(n+10,60),t.lineTo(n+26,0),t.fill();const e=new _n(r);return e.colorSpace=_e,e}function Oy(){const r=new co;r.moveTo(-.075,.068),r.lineTo(.075,.068),r.quadraticCurveTo(.142,.075,.142,.02),r.lineTo(.128,-.052),r.quadraticCurveTo(.115,-.082,.088,-.066),r.lineTo(.06,-.046),r.lineTo(-.06,-.046),r.lineTo(-.088,-.066),r.quadraticCurveTo(-.115,-.082,-.128,-.052),r.lineTo(-.142,.02),r.quadraticCurveTo(-.142,.075,-.075,.068);const t=new ql(r,{depth:.016,bevelEnabled:!0,bevelSize:.007,bevelThickness:.007,bevelSegments:3,curveSegments:8});t.translate(0,0,-.008);const e=t.attributes.position,n=t.attributes.uv;for(let i=0;i<e.count;i++)n.setXY(i,.5-e.getX(i)/.3,.5+e.getY(i)/.18);return t}function zy(){const r=document.createElement("canvas");r.width=512,r.height=304;const t=r.getContext("2d");t.fillStyle="#15171b",t.fillRect(0,0,512,304);for(let s=0;s<1400;s++)t.fillStyle=`rgba(255,255,255,${s%5*.008})`,t.fillRect(s*37%512,s*91%304,6,2);const e=(s,a,o,c)=>{t.fillStyle="#050607",t.beginPath(),t.arc(s,a,o+4,0,7),t.fill(),t.fillStyle=c,t.beginPath(),t.arc(s,a,o,0,7),t.fill(),t.fillStyle="rgba(255,255,255,.35)",t.beginPath(),t.arc(s-o*.3,a-o*.35,o*.3,0,7),t.fill()},n=["#d9262b","#2f7de0","#f0b51f","#27a35a","#e8e8e8","#e0672a"];for(const s of[-1,1])for(let a=0;a<3;a++)e(256+s*148,70+a*46,12,n[(a*2+(s>0?1:0))%6]),e(256+s*(30+a*38),206,11,n[(a+(s>0?3:1))%6]);const i=new _n(r);return i.colorSpace=_e,i}class By{constructor(t,e){this.scene=t;const n=e.length,i=(u,d,p,v=0)=>{const m=new In(u,Zi(d,{verniz:v}),p);return m.frustumCulled=!1,m.renderOrder=-4,m.layers.set(pi),t.add(m),m},s=(u,d,p=0,v=null)=>new Yn({color:u,roughness:d,metalness:p,map:v,envMapIntensity:.4});this.geoCabeca=Ny(),this.capacete=i(this.geoCabeca,s(16777215,.35,0,Fy()),n,1),this.viseira=i(Uy(),s(724242,.15,.4),n,2.2);const a=new Ii(1,24,16);a.scale(.215,.115,.125),this.tronco=i(a,s(16777215,.8),n),this.volante=i(Oy(),s(12105912,.82,0,zy()),n,.03);const o=new is(.036,.05,1,14,1);o.translate(0,.5,0),this.braco=i(o,s(16777215,.8),n*4);const c=new Hl(.031,.05,6,14);this.luva=i(c,s(1513758,.65),n*2);const l=new Pt;e.forEach((u,d)=>{this.estado.push({rola:0,arfa:0,olha:0,vira:0}),l.set(d===0?16758085:u.c.equipe.cor),this.capacete.setColorAt(d,l),l.set(u.c.equipe.cor).multiplyScalar(.2),this.tronco.setColorAt(d,l);for(let p=0;p<4;p++)this.braco.setColorAt(d*4+p,l)});const h=document.createElement("canvas");h.width=192,h.height=112,this.painel=h.getContext("2d"),this.telaTex=new _n(h),this.telaTex.colorSpace=_e;const f=new an(.098,.057);f.rotateY(Math.PI),this.tela=new se(f,new Ee({map:this.telaTex,color:new Pt(1.5,1.5,1.5),fog:!1})),this.tela.matrixAutoUpdate=!1,this.tela.frustumCulled=!1,this.tela.renderOrder=-4,this.tela.layers.set(pi),t.add(this.tela)}capacete;viseira;tronco;volante;braco;luva;tela;painel;telaTex;estado=[];textoTela="";m=new zt;l=new zt;q=new ze;e=new Fn;t=new I;s=new I(1,1,1);zero=new zt().makeScale(0,0,0);cabecaJogador=new zt;geoCabeca;osso(t,e,n,i,s){const a=this.t.copy(i).sub(n),o=a.length();this.q.setFromUnitVectors(ky,a.multiplyScalar(1/o)),this.l.compose(n,this.q,this.s.set(s,o,s)),this.braco.setMatrixAt(t,this.m.copy(e).multiply(this.l))}atualizar(t,e,n,i){t.forEach((h,f)=>{const u=this.estado[f],d=h.c.v,p=h.raiz.matrixWorld,v=1-Math.exp(-e*9),m=d.speed>5?Math.sin(n*61+f)*Math.sin(n*37.3+f*2)*Math.min(1,d.speed/80):0;u.rola=nn(u.rola,At(d.accLat*.0062,-.24,.24),v),u.arfa=nn(u.arfa,At(-d.accLong*.0058,-.09,.27),v),u.olha=nn(u.olha,At(-d.steerRoad*2.6,-.42,.42),v*.6),u.vira=nn(u.vira,At(d.steerRoad*7.5,-1.5,1.5)*At(d.speed/6,0,1),1-Math.exp(-e*16)),this.e.set(u.arfa+m*.012,u.olha,-u.rola+m*.008,"YXZ"),this.l.compose(this.t.set(tc.x+u.rola*.17,tc.y+m*.0025-Math.abs(u.arfa)*.03,tc.z+u.arfa*.16),this.q.setFromEuler(this.e),this.s.set(1,1,1)),this.m.copy(p).multiply(this.l),f===0&&this.cabecaJogador.copy(this.m);const g=!h.raiz.visible||i&&f===0;this.capacete.setMatrixAt(f,g?this.zero:this.m),this.viseira.setMatrixAt(f,g?this.zero:this.m),this.l.makeRotationZ(-u.rola*.35).setPosition(u.rola*.05,.605,.135),this.tronco.setMatrixAt(f,g?this.zero:this.m.copy(p).multiply(this.l)),this.e.set(Dy,0,0,"XYZ"),this.q.setFromEuler(this.e);const _=this.giro.setFromAxisAngle(Gy,u.vira),y=this.qv.copy(this.q).multiply(_);this.l.compose(ec,y,this.s.set(1,1,1)),this.m.copy(p).multiply(this.l),this.volante.setMatrixAt(f,this.m),f===0&&(this.tela.matrix.copy(this.m).multiply(this.l.makeTranslation(0,.024,-.0165)),this.tela.matrixWorldNeedsUpdate=!0);for(const M of[0,1]){const b=M?-1:1,S=this.mao.set(b*.129,-.008,-.022).applyQuaternion(y).add(ec),x=this.ombro.set(b*.175+u.rola*.05,.63,.157),w=this.cotovelo.set(b*.205+(S.x-b*.129)*.35,.598+(S.y-ec.y)*.3,.318);this.osso(f*4+M*2,p,x,w,1.12),this.osso(f*4+M*2+1,p,w,S,.86),this.l.compose(S,y,this.s.set(1,1,1)),this.luva.setMatrixAt(f*2+M,this.m.copy(p).multiply(this.l))}});const s=t[0].c.v,a=s.drivetrain.engine,o=s.drivetrain.gear,c=Math.round(At((a.rpm-8800)/(a.p.limiterRpm-9100),0,1)*10),l=`${o}|${Math.round(s.speed*1.2)*3}|${c}`;if(i&&l!==this.textoTela){this.textoTela=l;const h=this.painel;h.fillStyle="#04070c",h.fillRect(0,0,192,112);for(let f=0;f<10;f++)h.fillStyle=f<c?f<4?"#35e06a":f<8?"#ff3b30":"#6f7cff":"#1a202b",h.beginPath(),h.arc(15+f*18,11,6,0,7),h.fill();h.textAlign="center",h.textBaseline="middle",h.fillStyle="#ffffff",h.font='800 82px "Barlow Condensed", Arial, sans-serif',h.fillText(o>0?String(o):o<0?"R":"N",96,69),h.font='700 32px "Barlow Condensed", Arial, sans-serif',h.fillStyle="#ffb545",h.fillText(String(Math.round(s.speed*3.6)),36,92),h.fillStyle="#59d0ff",h.fillText(String(Math.round(s.corners[0].tire.tMid)),158,92),this.telaTex.needsUpdate=!0}this.tela.visible=t[0].raiz.visible;for(const h of this.todos())h.instanceMatrix.needsUpdate=!0}giro=new ze;qv=new ze;mao=new I;ombro=new I;cotovelo=new I;todos(){return[this.capacete,this.viseira,this.tronco,this.volante,this.braco,this.luva]}brilho(t){for(const e of this.todos())e.material.envMapIntensity=t}descartar(){for(const t of this.todos())this.scene.remove(t),t.dispose(),t.material.dispose();this.scene.remove(this.tela),this.telaTex.dispose()}}const ky=new I(0,1,0),Gy=new I(0,0,1),nc=["perseguicao","cockpit","santantonio","bico"];class Hy{constructor(t){this.cam=t}vista="perseguicao";yaw=0;dist=6;tremor=0;novo=!0;lado=0;gx=0;gz=0;aux=new I;olho=new I;alvo=new I;cortar(){this.novo=!0}bater(t){this.tremor=Math.min(1,this.tremor+t)}seguir(t,e,n,i){const{cam:s,olho:a,alvo:o}=this,c=t.c.v,l=t.raiz.position,h=c.speed,f=ee(h/88),u=Math.atan2(-c.fx,c.fz);let p=(h>6&&c.forwardSpeed>0?Math.atan2(-c.vx,c.vz):u)-u;p=Math.atan2(Math.sin(p),Math.cos(p));const v=u+At(p,-.5,.5)*.55;this.novo&&(this.yaw=v);const m=Math.atan2(Math.sin(v-this.yaw),Math.cos(v-this.yaw));this.yaw+=m*(1-Math.exp(-e*(6.5+5*f)));const g=Math.sin(this.yaw),_=Math.cos(this.yaw);this.tremor*=Math.exp(-e*6);const y=i?0:this.tremor*.1+f*f*.006+(c.corners.some(S=>S.kind===1)?.012*f:0),M=(Math.sin(n*47)+Math.sin(n*71.3))*y,b=(Math.sin(n*53.7)+Math.sin(n*83.1))*y;if(this.vista==="perseguicao"){const S=5.75+.75*f+At(c.accLong*.018,-.75,.3);this.dist=this.novo?S:nn(this.dist,S,1-Math.exp(-e*5));const x=At(c.accLat*.012,-.45,.45);this.lado=this.novo?0:nn(this.lado,x,1-Math.exp(-e*3)),a.set(l.x-g*this.dist+_*this.lado+M,1.98+.12*f+b,l.z-_*this.dist-g*this.lado),o.set(l.x+g*7,.62,l.z+_*7),s.up.set(0,1,0),s.position.copy(a),s.lookAt(o),s.fov=nn(57,72,f*f*.6+f*.4)}else if(this.vista==="cockpit"){const S=1-Math.exp(-e*7);this.gx=this.novo?0:nn(this.gx,At(c.accLat*.0011,-.045,.045),S),this.gz=this.novo?0:nn(this.gz,At(-c.accLong*.0011,-.02,.05),S);const x=At(-c.steerRoad*1.9,-.3,.3);a.copy(Iy).add(this.aux.set(this.gx+M*.35,b*.35-Math.abs(this.gz)*.2,this.gz)).applyMatrix4(t.raiz.matrixWorld),o.set(Math.sin(x)*10+this.gx*4,.3-this.gz*5,10*Math.cos(x)).applyMatrix4(t.raiz.matrixWorld),s.up.set(this.gx*.9,1,0).applyQuaternion(t.raiz.quaternion).normalize(),s.position.copy(a),s.lookAt(o),s.fov=nn(62,74,f)}else{const S=this.vista==="bico";a.set(M*.5,(S?.5:1.46)+b*.5,S?1.75:-.62).applyMatrix4(t.raiz.matrixWorld),o.set(0,S?.4:-.35,12).applyMatrix4(t.raiz.matrixWorld);const x=At(-c.steerRoad*1.3,-.16,.16);o.x+=Math.cos(u)*Math.tan(x)*12,o.z-=Math.sin(u)*Math.tan(x)*12,s.position.copy(a),s.up.set(0,1,0),s.lookAt(o),s.fov=nn(66,80,f)}s.aspect<1.3&&(s.fov=Math.min(96,s.fov*(1.3/s.aspect)**.6)),window.innerHeight<500?s.setViewOffset(s.aspect*1e3,1e3,0,this.vista==="cockpit"?60:95,s.aspect*1e3,1e3):s.clearViewOffset(),s.updateProjectionMatrix(),this.novo=!1}passear(t,e){const n=t.raiz.position,i=.55+Math.sin(e*.11)*.55,s=Math.atan2(-t.c.v.fx,t.c.v.fz),a=6.4,o=Math.sin(s+i),c=Math.cos(s+i);this.cam.up.set(0,1,0),this.cam.position.set(n.x+o*a,1.05+.25*Math.sin(e*.17),n.z+c*a),this.cam.lookAt(n.x+c*-1.5,.75,n.z+o*1.5),this.cam.fov=46,this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.novo=!0}}const Vy={alta:[3400,900],media:[1500,420],leve:[650,160]},ic=new I(1.6,-9.2,.9),Fu=`uniform vec4 uT[${cn}]; uniform vec2 uF[${cn}]; uniform float uRaio;
  float acesa(vec3 p) { float e = 0.035 + uRaio * 0.9; vec3 v = normalize(p - cameraPosition);
    for (int i = 0; i < ${cn}; i++) { float h = clamp(p.y / 19.0, 0.0, 1.0); vec2 c = mix(uF[i], uT[i].xz, h); vec2 d = p.xz - c; float r = mix(17.0, 3.0, h);
      float f = max(dot(v, normalize(uT[i].xyz - p)), 0.0); f *= f;
      e += uT[i].w * exp(-dot(d, d) / (r * r)) * (0.35 + 2.6 * f * f); }
    return e; }`;class Wy{malhas=[];anda=new I;antes=new I(NaN,0,0);u={uAnda:{value:new I},uRel:{value:new I},uAlt:{value:720}};constructor(t,e){const[n,i]=Vy[e],s=new an(1,1),a=new pe,o=(c,l,h,f)=>{const u=new Vr;u.index=s.index,u.setAttribute("position",s.attributes.position);const d=new Float32Array(c*4);for(let v=0;v<d.length;v++)d[v]=Math.random();u.setAttribute("sem",new Xe(d,4)),u.instanceCount=c;const p=new se(u,new Pe({uniforms:{...kr,...this.u,uTempo:we.uTempo,uRaio:we.uRaio},vertexShader:l,fragmentShader:h,blending:Qi,transparent:!0,depthWrite:!1,side:be}));p.frustumCulled=!1,p.layers.set(Hs),p.renderOrder=9,p.name=f,p.onBeforeRender=v=>void(this.u.uAlt.value=v.getCurrentViewport(a).w),t.add(p),this.malhas.push(p)};o(n,`attribute vec4 sem; uniform vec3 uAnda, uRel; uniform float uAlt; varying float vA; varying vec2 vQ; ${Fu}
      void main() { float longe = step(0.6, sem.w); vec3 B = mix(vec3(13.0, 8.0, 13.0), vec3(46.0, 20.0, 46.0), longe);
        vec3 p = mod(sem.xyz * B + uAnda - cameraPosition, B) - 0.5 * B; vec3 q = abs(p) / (0.5 * B); p += cameraPosition;
        float t = 0.013 * (0.75 + 0.5 * fract(sem.w * 91.7)); vec3 r = uRel * t; float L = length(r); r *= min(1.0, 1.7 / L);
        vec4 a = viewMatrix * vec4(p, 1.0), b = viewMatrix * vec4(p - r, 1.0); vec4 m = mix(a, b, position.y + 0.5);
        float d = max(-m.z, 0.05), px = 2.0 * d / (projectionMatrix[1][1] * uAlt), w0 = mix(0.0019, 0.0046, longe), w = max(w0, px * 0.8);
        vec2 e = b.xy / max(-b.z, 0.05) - a.xy / max(-a.z, 0.05); float le = length(e); vec2 l = le > 1e-5 ? vec2(-e.y, e.x) / le : vec2(1.0, 0.0);
        m.xy += l * position.x * w; vQ = vec2(position.x * 2.0, position.y + 0.5);
        float borda = (1.0 - smoothstep(0.7, 1.0, max(q.x, q.z))) * smoothstep(0.35, 1.3, -a.z) * smoothstep(0.05, 0.4, -b.z);
        vA = borda * acesa(p) * (w0 / w) * (0.5 / (0.5 + L)) * step(0.0, p.y) * mix(7.0, 13.0, longe);
        gl_Position = vA < 0.002 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * m; }`,`varying float vA; varying vec2 vQ; void main() { float f = (1.0 - vQ.x * vQ.x) * smoothstep(0.0, 0.25, vQ.y) * smoothstep(1.0, 0.6, vQ.y); gl_FragColor = vec4(vec3(0.80, 0.88, 1.0) * f * vA, 1.0); ${gn} }`,"chuva"),o(i,`attribute vec4 sem; uniform float uTempo; varying float vA, vI; varying vec2 vQ; ${Fu}
      float hs(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main() { float t = uTempo * (6.5 + 3.0 * sem.z) + sem.w * 17.0, c = floor(t); vI = t - c; vec2 B = vec2(26.0);
        vec2 h = vec2(hs(sem.xy + c * 0.013), hs(sem.yx * 1.7 + c * 0.017));
        vec2 p = mod(h * B - cameraPosition.xz, B) - 0.5 * B + cameraPosition.xz; vec3 o = vec3(p.x, 0.0, p.y);
        float T = (0.03 + 0.055 * sem.x) * (0.5 + vI); vec4 m = viewMatrix * vec4(o, 1.0); vQ = position.xy * 2.0;
        m.xy += vec2(position.x * T * 1.25, (position.y + 0.42) * T);
        vA = (1.0 - vI) * acesa(o + vec3(0.0, 0.3, 0.0)) * (1.0 - smoothstep(8.0, 13.0, distance(o, cameraPosition))) * 1.5;
        gl_Position = projectionMatrix * m; }`,`varying float vA, vI; varying vec2 vQ; void main() { vec2 q = vec2(vQ.x, (vQ.y + 0.75) * 1.1); float r = length(q);
        float coroa = smoothstep(0.24, 0.0, abs(r - 0.35 - 0.5 * vI)) * step(0.0, q.y) * (0.35 + 0.65 * abs(sin(atan(q.y, q.x) * 4.5)));
        float pino = smoothstep(0.16, 0.0, abs(q.x)) * smoothstep(1.3, 0.0, q.y) * (1.0 - vI);
        gl_FragColor = vec4(vec3(0.78, 0.86, 1.0) * (coroa + pino * 0.7) * vA, 1.0); ${gn} }`,"respingos")}atualizar(t,e){const n=we.uMolha.value>.01;for(const o of this.malhas)o.visible=n;if(!n)return;const{anda:i,antes:s,u:a}=this;if(e>0){const o=a.uRel.value;Number.isFinite(s.x)&&s.distanceTo(t.position)<12?o.copy(s).sub(t.position).divideScalar(e).add(ic):o.copy(ic),s.copy(t.position),i.addScaledVector(ic,e)}i.x%=598,i.y%=40,i.z%=598,a.uAnda.value.copy(i)}}class qy{constructor(t){this.alta=t,this.rt=new rn(4,4,{type:vn,generateMipmaps:!0,minFilter:bn,magFilter:De}),this.cam.matrixAutoUpdate=!1,this.cam.layers.enable(pi),t&&this.cam.layers.enable(fo),Cn.uEsp.value=this.rt.texture}rt;cam=new sn;alvo=new ht;passo(t,e,n){t.getDrawingBufferSize(this.alvo);const i=Math.min(this.alta?.5:.34,(this.alta?860:440)/this.alvo.x),[s,a]=[Math.max(8,Math.round(this.alvo.x*i)),Math.max(8,Math.round(this.alvo.y*i))];(this.rt.width!==s||this.rt.height!==a)&&this.rt.setSize(s,a),n.updateMatrixWorld();const o=this.cam.matrixWorld.copy(n.matrixWorld).elements;for(let l=0;l<4;l++)o[l*4+1]=-o[l*4+1];for(let l=0;l<3;l++)o[4+l]=-o[4+l];this.cam.matrix.copy(this.cam.matrixWorld),this.cam.matrixWorldInverse.copy(this.cam.matrixWorld).invert(),this.cam.matrixWorldAutoUpdate=!1;const c=this.cam.projectionMatrix.copy(n.projectionMatrix).elements;c[9]=-c[9],this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),Cn.uTemEsp.value=0,t.setRenderTarget(this.rt),t.render(e,this.cam),t.setRenderTarget(null),Cn.uTela.value.copy(this.alvo),Cn.uMEsp.value.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),Cn.uTemEsp.value=1}get pronto(){return Cn.uTemEsp.value>.5}parar(){Cn.uTemEsp.value=0}}function Xy(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,c=new me;c.morphTargetsRelative=o;let l=0;for(let h=0;h<r.length;++h){const f=r[h];let u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const f=[];for(let u=0;u<r.length;++u){const d=r[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=r[u].attributes.position.count}c.setIndex(f)}for(const h in s){const f=Ou(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);const p=Ou(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Ou(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new Ue(a,e,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const v=h.getComponent(u,p);o.setComponent(u+f,p,v)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function zu(r,t){if(t===Up)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===jc||t===Lf){let e=r.getIndex();if(e===null){const s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===jc)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function Yy(r){const t=new Map,e=new Map,n=r.clone();return wd(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,a=t.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return e.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function wd(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)wd(r.children[n],t.children[n],e)}class Ky extends Xs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new jy(e)}),this.register(function(e){return new t1(e)}),this.register(function(e){return new e1(e)}),this.register(function(e){return new h1(e)}),this.register(function(e){return new u1(e)}),this.register(function(e){return new f1(e)}),this.register(function(e){return new i1(e)}),this.register(function(e){return new s1(e)}),this.register(function(e){return new r1(e)}),this.register(function(e){return new a1(e)}),this.register(function(e){return new Qy(e)}),this.register(function(e){return new o1(e)}),this.register(function(e){return new n1(e)}),this.register(function(e){return new l1(e)}),this.register(function(e){return new c1(e)}),this.register(function(e){return new Zy(e)}),this.register(function(e){return new Bu(e,re.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Bu(e,re.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new d1(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=br.extractUrlBase(t);a=br.resolveURL(l,this.path)}else a=br.extractUrlBase(t);this.manager.itemStart(t);const o=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new od(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Td){try{a[re.KHR_BINARY_GLTF]=new p1(t)}catch(f){i&&i(f);return}s=JSON.parse(a[re.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new A1(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const f=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(f){case re.KHR_MATERIALS_UNLIT:a[f]=new Jy;break;case re.KHR_DRACO_MESH_COMPRESSION:a[f]=new m1(s,this.dracoLoader);break;case re.KHR_TEXTURE_TRANSFORM:a[f]=new g1;break;case re.KHR_MESH_QUANTIZATION:a[f]=new v1;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function $y(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Le(r,t,e){const n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const re={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Zy{constructor(t){this.parser=t,this.name=re.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const h=new Pt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],xn);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $0(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Y0(h),l.distance=f;break;case"spot":l=new q0(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Vn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}}class Jy{constructor(){this.name=re.KHR_MATERIALS_UNLIT}getMaterialType(){return Ee}extendParams(t,e,n){const i=[];t.color=new Pt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],xn),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,_e))}return Promise.all(i)}}class Qy{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class jy{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ht(s,s)}return Promise.all(i)}}class t1{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class e1{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class n1{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class i1{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SHEEN}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];if(e.sheenColor=new Pt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],xn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,_e)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class s1{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class r1{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_VOLUME}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Pt().setRGB(s[0],s[1],s[2],xn),Promise.all(i)}}class a1{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IOR}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class o1{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return e.specularColor=new Pt().setRGB(s[0],s[1],s[2],xn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,_e)),Promise.all(i)}}class c1{constructor(t){this.parser=t,this.name=re.EXT_MATERIALS_BUMP}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}}class l1{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Le(this.parser,t,this.name)!==null?Mn:null}extendMaterialParams(t,e){const n=Le(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class h1{constructor(t){this.parser=t,this.name=re.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class u1{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}}class f1{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}}class Bu{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,i.mode,i.filter),d})})}else return null}}class d1{constructor(t){this.name=re.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Sn.TRIANGLES&&l.mode!==Sn.TRIANGLE_STRIP&&l.mode!==Sn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{const h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(const p of f){const v=new zt,m=new I,g=new ze,_=new I(1,1,1),y=new In(p.geometry,p.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),y.setMatrixAt(b,v.compose(m,g,_));let M=null;for(const b in c)if(b==="_COLOR_0"){const S=c[b];y.instanceColor=new Xe(S.array,S.itemSize,S.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){const x=y.geometry;M=new me,M.name=x.name;for(const w in x.attributes)M.setAttribute(w,x.attributes[w]);for(const w in x.morphAttributes)M.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const w of x.groups)M.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),y.geometry=M}const S=c[b];M.setAttribute(b,new Xe(S.array,S.itemSize,S.normalized))}Ae.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Td="glTF",hr=12,ku={JSON:1313821514,BIN:5130562};class p1{constructor(t){this.name=re.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,hr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Td)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-hr,s=new DataView(t,hr);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const c=s.getUint32(a,!0);if(a+=4,c===ku.JSON){const l=new Uint8Array(t,hr+a,o);this.content=n.decode(l)}else if(c===ku.BIN){const l=hr+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class m1{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=re.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const f=hl[h]||h.toLowerCase();o[f]=a[h]}for(const h in t.attributes){const f=hl[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[t.attributes[h]],d=Us[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],m=c[p];m!==void 0&&(v.normalized=m)}f(d)},o,l,xn,u)})})}}class g1{constructor(){this.name=re.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class v1{constructor(){this.name=re.KHR_MESH_QUANTIZATION}}class Ed extends Vs{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-e,f=(n-e)/h,u=f*f,d=u*f,p=t*l,v=p-l,m=-2*d+3*u,g=d-u,_=1-m,y=g-u+f;for(let M=0;M!==o;M++){const b=a[v+M+o],S=a[v+M+c]*h,x=a[p+M+o],w=a[p+M]*h;s[M]=_*b+y*S+m*x+g*w}return s}}const x1=new ze;class _1 extends Ed{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return x1.fromArray(s).normalize().toArray(s),s}}const Sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gu={9728:Be,9729:De,9984:Ef,9985:Da,9986:dr,9987:bn},Hu={33071:Ln,33648:Va,10497:Nn},sc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},M1={CUBICSPLINE:void 0,LINEAR:Cr,STEP:Rr},rc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function y1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),r.DefaultMaterial}function Yi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Vn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function S1(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){const f=t[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){const f=t[l];if(n){const u=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):r.attributes.position;a.push(u)}if(i){const u=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):r.attributes.normal;o.push(u)}if(s){const u=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],f=l[1],u=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function b1(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w1(r){let t;const e=r.extensions&&r.extensions[re.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ac(e.attributes):t=r.indices+":"+ac(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+ac(r.targets[n]);return t}function ac(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function ul(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function T1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const E1=new zt;class A1{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new $y,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new $l(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Z0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new od(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Yi(s,o,i),Vn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[re.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(br.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=sc[i.type],o=Us[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Ue(l,a,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],c=sc[i.type],l=Us[i.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(d&&d!==f){const g=Math.floor(u/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let y=e.cache.get(_);y||(v=new l(o,g*d,i.count*d/h),y=new Cm(v,d/h),e.cache.add(_,y)),m=new zl(y,c,u%d/h,p)}else o===null?v=new l(i.count*c):v=new l(o,u,i.count*c),m=new Ue(v,c,p);if(i.sparse!==void 0){const g=sc.SCALAR,_=Us[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,b=new _(a[1],y,i.sparse.count*g),S=new l(a[2],M,i.sparse.count*c);o!==null&&(m=new Ue(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=b.length;x<w;x++){const R=b[x];if(m.setX(R,S[x*c]),c>=2&&m.setY(R,S[x*c+1]),c>=3&&m.setZ(R,S[x*c+2]),c>=4&&m.setW(R,S[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(s.samplers||{})[a.sampler]||{};return h.magFilter=Gu[u.magFilter]||De,h.minFilter=Gu[u.minFilter]||bn,h.wrapS=Hu[u.wrapS]||Nn,h.wrapT=Hu[u.wrapT]||Nn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Be&&h.minFilter!==De,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const a=i.images[t],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,p){e.parse(u,d,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let v=d;e.isImageBitmapLoader===!0&&(v=function(m){const g=new ke(m);g.needsUpdate=!0,d(g)}),e.load(br.resolveURL(u,s.path),v,void 0,p)})})}const f=h.then(function(u){return l===!0&&o.revokeObjectURL(c),Vn(u,a),u.userData.mimeType=a.mimeType||T1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=f,f}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[re.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[re.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(a);a=s.extensions[re.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new qf,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Wf,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Yn}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},c=s.extensions||{},l=[];if(c[re.KHR_MATERIALS_UNLIT]){const f=i[re.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,s,e))}else{const f=s.pbrMetallicRoughness||{};if(o.color=new Pt(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],xn),o.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",f.baseColorTexture,_e)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=be);const h=s.alphaMode||rc.OPAQUE;if(h===rc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===rc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ee&&(l.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ht(1,1),s.normalTexture.scale!==void 0)){const f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==Ee&&(l.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ee){const f=s.emissiveFactor;o.emissive=new Pt().setRGB(f[0],f[1],f[2],xn)}return s.emissiveTexture!==void 0&&a!==Ee&&l.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,_e)),Promise.all(l).then(function(){const f=new a(o);return s.name&&(f.name=s.name),Vn(f,s),e.associations.set(f,{materials:t}),s.extensions&&Yi(i,f,s),f})}createUniqueName(t){const e=xe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[re.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Vu(c,o,e)})}const a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o],h=w1(l),f=i[h];if(f)a.push(f.promise);else{let u;l.extensions&&l.extensions[re.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=Vu(new me,l,e),l.mode===Sn.TRIANGLE_STRIP?u=u.then(d=>zu(d,Lf)):l.mode===Sn.TRIANGLE_FAN&&(u=u.then(d=>zu(d,jc))),i[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?y1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],m=a[d];let g;const _=l[d];if(m.mode===Sn.TRIANGLES||m.mode===Sn.TRIANGLE_STRIP||m.mode===Sn.TRIANGLE_FAN||m.mode===void 0){const y=s.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new Um(v,_):new se(v,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Sn.LINES)g=new Bm(v,_);else if(m.mode===Sn.LINE_STRIP)g=new Gl(v,_);else if(m.mode===Sn.LINE_LOOP)g=new km(v,_);else if(m.mode===Sn.POINTS)g=new Xf(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&b1(g,s),g.name=e.createUniqueName(s.name||"mesh_"+t),Vn(g,s),m.extensions&&Yi(i,g,m),e.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)e.associations.set(f[d],{meshes:t,primitives:d});if(f.length===1)return s.extensions&&Yi(i,f[0],s),f[0];const u=new mn;s.extensions&&Yi(i,u,s),e.associations.set(u,{meshes:t});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new sn(fm.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Hr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Vn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const f=a[l];if(f){o.push(f);const u=new zt;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Bl(o,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],c=[],l=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){const d=i.channels[f],p=i.samplers[d.sampler],v=d.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){const u=f[0],d=f[1],p=f[2],v=f[3],m=f[4],g=[];for(let y=0,M=u.length;y<M;y++){const b=u[y],S=d[y],x=p[y],w=v[y],R=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const A=n._createAnimationTracks(b,S,x,w,R);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}const _=new O0(s,void 0,g);return Vn(_,i),_})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){const h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,E1)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){const d=h.userData.pivot,p=f[0];h.pivot=new I().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Vf:l.length>1?h=new mn:l.length===1?h=l[0]:h=new Ae,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(s.name&&(h.userData.name=s.name,h.name=a),Vn(h,s),s.extensions&&Yi(n,h,s),s.matrix!==void 0){const f=new zt;f.fromArray(s.matrix),h.applyMatrix4(f)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const f=i.associations.get(h);i.associations.set(h,{...f})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new mn;n.name&&(s.name=i.createUniqueName(n.name)),Vn(s,n),n.extensions&&Yi(e,s,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,f=c.length;h<f;h++){const u=c[h];u.parent!==null?s.add(Yy(u)):s.add(u)}const l=h=>{const f=new Map;for(const[u,d]of i.associations)(u instanceof Xn||u instanceof ke)&&f.set(u,d);return h.traverse(u=>{const d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}wi[s.path]===wi.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(o);let h;switch(wi[s.path]){case wi.weights:h=Fr;break;case wi.rotation:h=Or;break;case wi.translation:case wi.scale:h=Qa;break;default:switch(n.itemSize){case 1:h=Fr;break;case 2:case 3:default:h=Qa;break}break}const f=i.interpolation!==void 0?M1[i.interpolation]:Cr,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){const v=new h(c[d]+"."+wi[s.path],e.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=ul(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Or?_1:Ed;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function R1(r,t,e){const n=t.attributes,i=new Kn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){const h=ul(Us[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new I,c=new I;for(let l=0,h=s.length;l<h;l++){const f=s[l];if(f.POSITION!==void 0){const u=e.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){const v=ul(Us[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new zn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Vu(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(const a in n){const o=hl[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return oe.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${oe.workingColorSpace}" not supported.`),Vn(r,t),R1(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?S1(r,t.targets,e):r})}function C1(r,t){const e=t/2,n=r*.66,i=Math.min(e*.45,r*.16),s=[];s.push(new ht(n,-e*.92)),s.push(new ht(r-i,-e));for(let o=1;o<=6;o++){const c=-Math.PI/2+o/6*(Math.PI/2);s.push(new ht(r-i+Math.cos(c)*i,-e+i+Math.sin(c)*i))}s.push(new ht(r,e-i));for(let o=1;o<=6;o++){const c=o/6*(Math.PI/2);s.push(new ht(r-i+Math.cos(c)*i,e-i+Math.sin(c)*i))}s.push(new ht(n,e*.92));const a=new Xl(s,56);return a.rotateZ(-Math.PI/2),a}function P1(r,t){const e=t/2,n=r*.66,i=[],s=new is(n*1.01,n*1.01,t*.86,40,1,!0);s.rotateZ(Math.PI/2),i.push(s);const a=new Kl(n*.97,r*.035,8,40);a.rotateY(Math.PI/2),a.translate(e*.8,0,0),i.push(a);const o=new Bs(n*.98,40);o.rotateY(Math.PI/2),o.translate(e*.05,0,0),i.push(o);for(let c=0;c<5;c++){const l=new di(t*.12,n*.82,r*.11);l.translate(0,n*.48,0),l.rotateX(c/5*Math.PI*2),l.translate(e*.55,0,0),i.push(l)}return Xy(i.map(c=>c.toNonIndexed()),!1)}function L1(r,t){const e=t/2,n=new Ii(r*.2,20,10,0,Math.PI*2,0,Math.PI/2);return n.rotateZ(-Math.PI/2),n.scale(.55,1,1),n.translate(e*.7,0,0),n}let Ki=null;function D1(r){if(Ki)return Ki;const t=document.createElement("canvas");t.width=512,t.height=64;const e=t.getContext("2d");e.fillStyle="#26262a",e.fillRect(0,0,512,64),e.fillStyle="#18181b";const n=48;for(let i=0;i<n;i++){const s=i/n*512;e.beginPath(),e.moveTo(s,16),e.lineTo(s+5,32),e.lineTo(s,48),e.lineTo(s+3,48),e.lineTo(s+8,32),e.lineTo(s+3,16),e.fill()}return e.fillStyle="#3a3a40",e.fillRect(0,5,512,2),e.fillRect(0,57,512,2),Ki=new _n(t),Ki.colorSpace=_e,Ki.wrapS=Nn,Ki.anisotropy=r,Ki}const Wu=new Map;let qu=null,Xu=null;function I1(r,t){qu??=new Yn({map:D1(t),roughness:.86,metalness:0,envMapIntensity:.5}),Xu??=new Mn({color:"#d9dde3",metalness:.92,roughness:.24,clearcoat:.4,clearcoatRoughness:.2,side:be});let e=Wu.get(r);return e||(e=new Mn({color:r,metalness:.3,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),Wu.set(r,e)),{pneu:qu,aro:Xu,calota:e}}function N1(r,t,e,n,i){t.visible=!1;const{pneu:s,aro:a,calota:o}=I1(n,i),c=`${e.raio.toFixed(3)}|${e.largura.toFixed(3)}`;let l=Yu.get(c);l||(l={pneu:C1(e.raio,e.largura),aro:P1(e.raio,e.largura),calota:L1(e.raio,e.largura)},Yu.set(c,l));const h=r.position.x<0,f=new mn;f.name="roda_modelada",h&&(f.rotation.y=Math.PI);const u=new mn;f.add(u);for(const[d,p]of[[l.pneu,s],[l.aro,a],[l.calota,o]]){const v=new se(d,p);v.castShadow=!0,v.receiveShadow=!0,u.add(v)}return r.add(f),{giro:u,sinal:h?-1:1,raio:e.raio}}const Yu=new Map;async function U1(r,t,e){const n=new $l,i=async(c,l)=>{const h=await n.loadAsync(`./texturas/simulador/${c}.webp`);return h.flipY=!1,h.colorSpace=l?_e:on,h.anisotropy=t,h},[s,a,...o]=await Promise.all([i(r?"carro_normal_p":"carro_normal",!1),i("carro_mapa",!1),...e.map(c=>i(`carro_${c}${r&&c==="VOC"?"_p":""}`,!0))]);return we.uGotas.value??=ly(),{normal:s,mapa:a,tinta:Object.fromEntries(e.map((c,l)=>[c,o[l]]))}}function Ku(r,t){return new Yn({map:r.tinta[t]??r.tinta.VOC,normalMap:r.normal,normalMapType:Df,metalness:0,roughness:.4})}const F1={VOC:.62,VER:.78,LAR:.78,VDE:.95,PRA:.72};function O1(r,t,e,n,i){return{chave:"pintura",uniforms:{uMapa:{value:t.mapa},uTom:{value:F1[r]??.75},uAsa:e,uSolto:n,uNo:{value:new pe(i.position.x,i.position.y,i.position.z,i.scale.x)},uMolha:we.uMolha,uGotas:we.uGotas},vertPars:"attribute vec3 aAmassa; uniform float uAsa; uniform vec3 uSolto; uniform vec4 uNo; varying vec3 vK; varying float vAm;",vert:`{ vec3 k = transformed * uNo.w + uNo.xyz; vK = k;
      float f = step(k.z, -0.838) * step(0.348 - 0.24 * (k.z + 0.90), k.y) * step(abs(k.x), 0.198) * uAsa;
      if (f > 0.0) { vec2 d = k.yz - vec2(0.386, -0.900); float a = 0.66 * f, c = cos(a), s = sin(a);
        k.yz = vec2(0.386, -0.900) + vec2(d.x * c + d.y * s, -d.x * s + d.y * c); transformed = (k - uNo.xyz) / uNo.w; }
      vec3 d = aAmassa; k = vK;
      if (k.z > 0.835 && k.y < 0.205) { // asa dianteira pendurada: arria, recua e torce a partir do bico
        float w = max(0.0, abs(k.x) - 0.07) * (k.x > 0.0 ? uSolto.x : uSolto.y);
        d += vec3(0.0, -0.24 + (k.z - 1.0) * 0.8, -0.38) * w; d.y = max(d.y, 0.002 - max(k.y, 0.0)); }
      if (k.z < -0.735 && k.y > 0.30) d += vec3(0.6, -0.12, -0.55) * (k.y - 0.28) * uSolto.z;
      transformed += d / uNo.w; vAm = smoothstep(0.0015, 0.032, length(aAmassa)); }`,fragPars:`uniform sampler2D uMapa, uGotas; uniform float uTom, uMolha; varying vec3 vK; varying float vAm; float carbono = 0.0, oclui = 1.0;
      float hv(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float rui(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hv(i), hv(i + vec3(1, 0, 0)), f.x), mix(hv(i + vec3(0, 1, 0)), hv(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hv(i + vec3(0, 0, 1)), hv(i + vec3(1, 0, 1)), f.x), mix(hv(i + vec3(0, 1, 1)), hv(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      /** Empurra a normal pela diferença de altura (metros) entre este ponto e os vizinhos da tela: serve em qualquer dobra. */
      vec3 inclina(vec3 n, vec2 dh) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, n), r2 = cross(n, sx);
        float det = dot(sx, r1); return normalize(abs(det) * n - sign(det) * (dh.x * r1 + dh.y * r2)); }`,frag:`{
      vec2 mp = texture2D(uMapa, vMapUv).rg; oclui = mp.r; carbono = 1.0 - mp.g;
      diffuseColor.rgb *= mix(uTom, 1.15, carbono) * mix(1.0, oclui, 0.8);
      if (vAm > 0.01) { // amassado: a tinta trinca, lasca e mostra a fibra
        vec3 q = vK + 3.0; float g1 = rui(q * 95.0), g2 = rui(q * vec3(40.0, 330.0, 90.0)), g3 = rui(q * 22.0);
        float lasca = smoothstep(0.02, 0.10, g1 * 0.45 + g2 * 0.30 + g3 * 0.25 - 0.70 + vAm * 0.36);
        float raspa = smoothstep(0.60, 0.70, g2) * sqrt(vAm) * 0.75;
        diffuseColor.rgb *= 1.0 - 0.35 * vAm * g3;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.020 + 0.060 * g2), max(lasca, raspa));
        carbono = max(carbono, lasca); } }`,fragMat:"roughnessFactor = mix(0.26, 0.42 - 0.14 * uMolha, carbono); metalnessFactor = 0.0;",fragNormal:`normal = normalize(mix(nonPerturbedNormal, normal, mix(0.55, 1.0, carbono)));
      nonPerturbedNormal = normalize(mix(nonPerturbedNormal, normal, mix(0.12, 0.6, carbono)));
      if (uMolha > 0.01) { // gotas: lentes de água que pegam a luz de cada refletor
        vec2 q = vMapUv * 40.0, qx = dFdx(q), qy = dFdy(q); float fino = 1.0 - smoothstep(0.010, 0.045, max(length(qx), length(qy)));
        if (fino > 0.0) { float h = texture2D(uGotas, q).r; vec2 dh = vec2(texture2D(uGotas, q + qx).r - h, texture2D(uGotas, q + qy).r - h) * 0.0017 * fino * uMolha;
          normal = inclina(normal, dh * 0.5); nonPerturbedNormal = inclina(nonPerturbedNormal, dh); } }
      if (vAm > 0.02) { vec3 pl = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); float w = smoothstep(0.02, 0.45, vAm) * 0.85; normal = normalize(mix(normal, pl, w)); nonPerturbedNormal = normalize(mix(nonPerturbedNormal, pl, w)); }`}}const ri=2.6,z1={Macio:14689067,Médio:16040479,Duro:15921906,Chuva:2784737};function fl(r,t){const e=r.v;t.x=-e.x,t.y=e.y,t.z=e.z,t.q.set(e.qx,-e.qy,-e.qz,e.qw)}class B1{constructor(t){this.c=t,this.altura0=t.v.y,fl(t,this.antes),fl(t,this.agora)}raiz=new mn;antes={x:0,y:0,z:0,q:new ze};agora={x:0,y:0,z:0,q:new ze};giro=[0,0,0,0];mats=[];altura0;luz=1;asa={value:0};solto={value:new I};lataria;golpes=[];tinta=new Pt;forca=0}function k1(r){const t=new Ka,e=new se(new Ii(50,24,16),new Pe({side:Qe,vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; void main() { float e = normalize(d).y;
        vec3 c = e > 0.0 ? mix(vec3(0.10, 0.10, 0.12), vec3(0.018, 0.024, 0.045), smoothstep(0.0, 0.5, e)) : mix(vec3(0.10, 0.10, 0.105), vec3(0.055), smoothstep(0.0, -0.5, e));
        gl_FragColor = vec4(c, 1.0); }`}));t.add(e);const n=new Ee({color:new Pt(9,8.4,7.4),side:be}),i=new an(3.4,1.7);for(let o=0;o<12;o++)for(const c of[-1,1]){const l=new se(i,n),h=(o+(c>0?.5:0))*Math.PI/6;Math.cos(h)<.05||(l.position.set(c*13,Math.cos(h)*24,Math.sin(h)*24),l.lookAt(0,0,0),t.add(l))}const s=new zr(r),a=s.fromScene(t,.015,.1,100).texture;return s.dispose(),a}const $u=0,Zu=1,oc=2;class Ju{constructor(t,e,n,i,s,a,o,c,l){this.scene=t,this.luz=s;const h=y=>e.getObjectByName(y),f=h("corpo");this.brilhoLanterna=a==="leve"?.3:1;const u=h("corpo_leve");this.leve=u,this.destrocos=new wr(t,c,a==="leve"?90:220,l);const d=h("corpo_sombra"),p=["roda_dianteira_d","roda_dianteira_e","roda_traseira_d","roda_traseira_e"].map(y=>e.getObjectByName(y).position);for(const y of p)this.pivos.push(y.clone().multiplyScalar(ri));this.medidas.push({raio:.1385,largura:.1288},{raio:.1385,largura:.1692});const v=i.length;i.forEach((y,M)=>{const b=new B1(y),S=M===0&&a!=="leve"?f:u,x=Ku(n,y.equipe.sigla),w=a==="leve"?0:1,R=O1(y.equipe.sigla,n,b.asa,b.solto,S);Zi(x,{verniz:w,sombra:M===0&&a!=="leve",extra:R}),b.mats.push(x);const A=new se(S.geometry,x);A.position.copy(S.position).multiplyScalar(ri),A.scale.copy(S.scale).multiplyScalar(ri),A.renderOrder=-5,A.layers.set(pi),b.raiz.add(A),b.tinta.set(y.equipe.cor).multiplyScalar(.6),b.lataria=new wy(A,S,b.solto,P=>{const D=Ku(n,y.equipe.sigla);return D.envMapIntensity=.55,Zi(D,{verniz:w,extra:{...R,uniforms:{...R.uniforms,uSolto:P,uAsa:{value:0}}}})}),this.passantes.push({x:0,z:0,vx:0,vz:0}),b.raiz.name=`carro_${y.equipe.sigla}`,t.add(b.raiz),this.carros.push(b)});const m=gy(Math.min(8,o));for(const y of[0,1]){const M=this.medidas[y],b=new mn;b.position.x=1;const x=N1(b,new Ae,M,"#ffffff",Math.min(8,o)).giro.children.map((gt,X)=>{const rt=gt,Tt=X===$u?new Yn({map:m,roughness:.74,metalness:0}):rt.material.clone();X===Zu&&(Tt.color.set(3422271),Tt.metalness=.85,Tt.roughness=.34);const Lt=X===oc?rt.geometry.clone().scale(1,.55,.55):rt.geometry;return this.instancias(Lt,Zi(Tt),v*2)});this.rodas.push(x);const w=M.largura/2,R=M.raio,A=new Bs(R*.66,36);A.rotateY(Math.PI/2),A.translate(w*.5,0,0);const P=document.createElement("canvas");P.width=P.height=128;const D=P.getContext("2d"),B=D.createRadialGradient(64,64,2,64,64,64);for(const[gt,X]of[[0,"#6a6f78"],[.2,"#2b2f36"],[.32,"#4b5059"],[.75,"#393e46"],[.86,"#8a9099"],[.95,"#a8aeb8"],[1,"#22252b"]])B.addColorStop(gt,X);D.fillStyle=B,D.fillRect(0,0,128,128);const L=new _n(P);L.colorSpace=_e,this.borrado.push(this.instancias(A,Zi(new Yn({map:L,metalness:.75,roughness:.38})),v*2));const k=new is(R*.62,R*.55,w*1.1,28);k.rotateZ(Math.PI/2),k.translate(-w*.62,0,0),this.tambor.push(this.instancias(k,Zi(new Yn({color:1052948,roughness:.5,metalness:.2})),v*2));const V=new Ja(R*.795,R*.845,48);V.rotateY(Math.PI/2),V.translate(w+.0012,0,0),this.faixa.push(this.instancias(V,new Ee({color:new Pt(z1[i[0].v.compound]??16777215).multiplyScalar(.5)}),v*2));const F=new Ja(R*.26,R*.47,36);F.rotateY(Math.PI/2),F.translate(w*.62,0,0);const tt=document.createElement("canvas");tt.width=tt.height=128;const G=tt.getContext("2d"),$=G.createRadialGradient(64,64,34,64,64,64);for(const[gt,X]of[[0,0],[.18,90],[.5,255],[.8,130],[1,0]])$.addColorStop(gt,`rgb(${X},${X},${X})`);G.fillStyle=$,G.fillRect(0,0,128,128),G.fillStyle="rgba(0,0,0,.5)";for(let gt=0;gt<40;gt++){const X=gt/40*6.2832;G.beginPath(),G.arc(64+Math.cos(X)*(47+gt%2*7),64+Math.sin(X)*(47+gt%2*7),1.7,0,7),G.fill()}const Y=new Ee({map:new _n(tt),color:16777215,transparent:!0,blending:Qi,depthWrite:!1,side:be}),ot=this.instancias(F,Y,v*2);ot.renderOrder=5;for(let gt=0;gt<v*2;gt++)ot.setColorAt(gt,this.cor.setRGB(0,0,0));this.disco.push(ot)}for(const y of this.rodas)for(let M=0;M<v;M++)for(const b of[0,1])y[oc].setColorAt(M*2+b,this.cor.set(i[M].equipe.cor).multiplyScalar(.35));const g=new an(1,1);g.rotateX(-Math.PI/2),this.sombras=this.instancias(g,new Ee({map:yd(),color:0,transparent:!0,opacity:.72,fog:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),v),this.sombras.renderOrder=3,this.sombras.layers.set(qr),this.lanterna=this.instancias(new di(.075,.12,.03),new Ee({color:16777215}),v);const _=new is(this.medidas[0].raio,this.medidas[0].raio,.145,22);if(_.rotateZ(Math.PI/2),this.chao=new Ly(t,d.geometry,_,v,a==="leve"?1:3,new pe(d.position.x,d.position.y,d.position.z,d.scale.x)),this.baseSombra.compose(this.vet.copy(d.position).multiplyScalar(ri),new ze,this.tam.copy(d.scale).multiplyScalar(ri)),this.pilotos=new By(t,this.carros),a!=="leve"){this.propria=new Py;const y=new Ee({side:be,colorWrite:!1});this.vulto=new se(u.geometry,y),this.vulto.matrixAutoUpdate=!1,this.vultoRodas=new In(_,y,4),this.vultoRodas.frustumCulled=!1,this.vultoCabeca=new se(this.pilotos.geoCabeca,y),this.vultoCabeca.matrixAutoUpdate=!1,this.propria.cena.add(this.vulto,this.vultoRodas,this.vultoCabeca)}}carros=[];rodas=[];borrado=[];faixa=[];disco=[];tambor=[];sombras;chao;propria=null;vulto=null;vultoRodas=null;vultoCabeca=null;pilotos;baseSombra=new zt;lanterna;pivos=[];medidas=[];m=new zt;m2=new zt;zero=new zt().makeScale(0,0,0);cor=new Pt;q=new ze;e=new Fn(0,0,0,"YXZ");vet=new I;um=new I(1,1,1);pa=new I;pb=new I;tam=new I;destrocos;passantes=[];leve;brilhoLanterna;static async carregar(t,e){return(await new Ky().loadAsync(t,i=>e(i.total?i.loaded/i.total:.5))).scene}sombrear(t,e=!0){if(!this.propria)return;const n=this.carros[0];if(!e)return this.propria.acompanhar(n.raiz.matrixWorld);const[i,s]=this.luz.dominante(n.raiz.position.x,n.raiz.position.z,n.c.s);this.vulto.matrix.copy(n.raiz.matrixWorld).multiply(this.baseSombra),this.vultoCabeca.matrix.copy(this.pilotos.cabecaJogador),this.vultoRodas.instanceMatrix.needsUpdate=!0,this.propria.render(t,this.vet.copy(n.raiz.position).setY(.5),this.tam.set(i.x+i.dx*.6,fi,i.z+i.dz*.6),s,n.raiz.matrixWorld)}instancias(t,e,n){const i=new In(t,e,n);return i.frustumCulled=!1,i.renderOrder=-4,i.layers.set(pi),this.scene.add(i),i}guardar(){for(const t of this.carros)t.antes.x=t.agora.x,t.antes.y=t.agora.y,t.antes.z=t.agora.z,t.antes.q.copy(t.agora.q)}ler(){for(const t of this.carros)fl(t.c,t.agora)}golpear(t,e){const n=this.carros[t];n.golpes.length<8&&n.golpes.push(e),n.forca=Math.max(n.forca,e.v)}consertar(t){const e=this.carros[t];e.golpes.length=0,e.forca=0,e.lataria.consertar(),this.perder(t)}perder(t){const e=this.carros[t].solto.value;this.chao.perder(t,e),!(t!==0||!this.vulto)&&(this.vulto.geometry!==this.leve.geometry&&this.vulto.geometry.dispose(),this.vulto.geometry=Ty(this.leve,e))}quebrar(t,e){const{raiz:n}=t,i=t.c.v,s=t.golpes.shift();if(s){t.lataria.amassar(s);const c=ee(s.v/14),l=this.pa.set(-s.x*.85,.28,s.z*.95).applyMatrix4(n.matrixWorld),h=this.pb.set(-s.nx,0,s.nz).applyQuaternion(n.quaternion);s.v>2&&this.destrocos.estilhacar(t.c.dica,l.x,l.y,l.z,-i.vx,i.vz,h.x,h.z,Math.round(4+44*c),t.tinta)}if(t.golpes.length)return;const a=t.c.dano,o=t.lataria.asas(a.asaE,a.asaD,a.asaT);for(const c of o){this.destrocos.soltar(t.lataria.peca(c),c,n,-i.vx,i.vz,t.forca);const l=c===2?0:c===0?.62:-.62,h=this.pa.set(l,c===2?.92:.2,c===2?-2.15:2.55).applyMatrix4(n.matrixWorld);this.destrocos.estilhacar(t.c.dica,h.x,h.y,h.z,-i.vx,i.vz,0,0,26,t.tinta)}if(o.some(c=>c<2)){const c=a.asaE<1?.2:a.asaD<1?-.2:0;t.lataria.amassar({x:c,z:2.6,nx:-c*1.7,nz:-1,v:Math.max(7,t.forca*.75),muro:!1})}o.length&&this.perder(e),t.forca=0}atualizar(t,e,n,i,s){const{m:a,m2:o,q:c,e:l}=this,h=i.c,f=Math.atan2(2*(i.raiz.quaternion.w*i.raiz.quaternion.y),1-2*i.raiz.quaternion.y**2);this.scene.environmentRotation.set(-(h.s/62%1*Math.PI)/6,f,0,"YXZ"),this.pilotos.brilho(.15+.3*i.luz),this.carros.forEach((u,d)=>{const{antes:p,agora:v,raiz:m}=u,g=u.c.v,y=Math.abs(p.x-v.x)+Math.abs(p.z-v.z)>6?1:t;m.position.set(p.x+(v.x-p.x)*y,0,p.z+(v.z-p.z)*y),m.quaternion.slerpQuaternions(p.q,v.q,y),m.position.y=At((p.y+(v.y-p.y)*y-u.altura0)*.8,-.03,.4),m.updateMatrixWorld(!0),this.quebrar(u,d),Object.assign(this.passantes[d],{x:m.position.x,z:m.position.z,vx:-g.vx,vz:g.vz}),u.luz=this.luz.em(m.position.x,m.position.z,u.c.s,.6);for(const R of u.mats)R.envMapIntensity=.25+.6*u.luz;u.asa.value+=((u.c.drsAberto?1:0)-u.asa.value)*(1-Math.exp(-e*16));const M=this.luz.vizinhas(m.position.x,m.position.z,u.c.s,this.chao.torres),b=m.visible&&(u===i||m.position.distanceToSquared(i.raiz.position)<25600);for(let R=0;R<4;R++){const A=R>>1,P=R%2===0,D=d*2+R%2,B=g.corners[R];u.giro[R]=(u.giro[R]+B.omega*e)%(Math.PI*200);const L=this.pivos[R],k=u.c.dano.torto[R],V=L.x*(1-Math.abs(k)*.7),F=L.z-Math.abs(k)*1.7;this.vet.set(V,0,F).applyMatrix4(m.matrixWorld);const tt=this.medidas[A].raio*ri;this.vet.y=tt+Math.max(0,B.height)*.9;const G=this.rodas[A];if(!b)for(let ot=0;ot<this.chao.torres;ot++)this.chao.roda(ot,d*4+R,this.zero,0,30,0,0);if(!m.visible){for(const ot of[...G,this.borrado[A],this.faixa[A],this.disco[A],this.tambor[A]])ot.setMatrixAt(D,this.zero);continue}c.copy(m.quaternion),l.set(0,(A===0?-g.steerRoad:0)-k*2.4,(P?1:-1)*(.035+Math.abs(k)*2.2)),c.multiply(this.qt(l)),P||c.multiply(this.qt(l.set(0,Math.PI,0))),a.compose(this.vet,c,this.um),a.scale(this.vet.set(ri,ri,ri)),o.makeRotationX((P?1:-1)*u.giro[R]),this.disco[A].setMatrixAt(D,a),this.faixa[A].setMatrixAt(D,a),this.tambor[A].setMatrixAt(D,a);const $=Math.abs(B.omega)>34;this.borrado[A].setMatrixAt(D,$?a:this.zero),a.multiply(o),b&&M.forEach((ot,gt)=>this.chao.roda(gt,d*4+R,a,ot.x,fi,ot.z,ot.a)),d===0&&this.vultoRodas?.setMatrixAt(R,a),G[$u].setMatrixAt(D,a),G[oc].setMatrixAt(D,a),G[Zu].setMatrixAt(D,$?this.zero:a);const Y=ee((B.brake.disc-520)/380);this.disco[A].setColorAt(D,this.cor.setRGB(Y*Y*2.8,Y**3*.75,Y**5*.08))}l.setFromQuaternion(m.quaternion,"YXZ"),c.setFromAxisAngle(G1,l.y),a.compose(this.vet.set(m.position.x,.02,m.position.z),c,this.tam.set(2.3,1,6)),this.sombras.setMatrixAt(d,m.visible?a:this.zero),a.copy(m.matrixWorld).multiply(this.baseSombra),M.forEach((R,A)=>this.chao.corpo(A,d,b?a:this.zero,R.x,fi,R.z,R.a));const S=g.drivetrain.engine,x=g.brakeApplied>.05||g.throttleApplied<.05,w=we.uMolha.value>.5?Math.sin(n*25)>-.2?6:.15:x?Math.sin(n*38)>0?1.35:.12:S.mode===vr?1:.45;a.copy(m.matrixWorld).multiply(o.makeTranslation(0,.43,-2.412)),this.lanterna.setMatrixAt(d,a),this.lanterna.setColorAt(d,this.cor.setRGB(w*this.brilhoLanterna,w*.006,w*.004))}),this.chao.enviar(),this.destrocos.atualizar(e,this.passantes),this.pilotos.atualizar(this.carros,e,n,s);for(const u of[...this.rodas.flat(),...this.borrado,...this.faixa,...this.disco,...this.tambor,this.sombras,this.lanterna])u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}qAux=new ze;qt(t){return this.qAux.setFromEuler(t)}descartar(){for(const t of this.carros){this.scene.remove(t.raiz),t.lataria.consertar();for(const e of t.mats)e.dispose()}for(const t of[...this.rodas.flat(),...this.borrado,...this.faixa,...this.disco,...this.tambor,this.sombras,this.lanterna])this.scene.remove(t),t.dispose();this.chao.descartar(),this.pilotos.descartar(),this.destrocos.descartar()}}const G1=new I(0,1,0);async function H1(r,t){const e=new $l;let n=0;const i=async(u,d,p,v=r)=>{const m=await e.loadAsync(`./texturas/simulador/${u}.webp`);return m.colorSpace=d?_e:on,p&&(m.wrapS=m.wrapT=Nn),m.anisotropy=v,t(++n/7),m},[s,a,o,c,l,h,f]=await Promise.all([i("asfalto",!1,!0),i("concreto",!1,!0),i("grama",!0,!0),i("grama_normal",!1,!0,Math.min(4,r)),i("arvores",!0,!1,2),i("gente",!0,!1,1),i("boxes",!0,!1)]);return{asfalto:s,concreto:a,grama:o,gramaN:c,arvores:l,gente:h,boxes:f}}function Qu(r,t,e,n){return new Pe({side:be,defines:r?{FOLHA:""}:{},uniforms:{...Di(),uFolha:{value:r},uConc:{value:t.concreto},uRuido:{value:e},uBorracha:{value:n}},vertexShader:`attribute vec3 color; attribute vec2 metros; varying vec2 vUv, vM; varying vec3 vC; varying float vDist;
      void main() { vUv = uv; vM = metros; vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uFolha, uConc, uRuido; uniform float uBorracha; varying vec2 vUv, vM; varying vec3 vC; varying float vDist;
      ${Ks}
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
        gl_FragColor = vec4(comNevoa(a * vC * rel, vDist), 1.0); ${gn}
      }`})}const Gr={uTempo:{value:0},uFoco:{value:new I}};function V1(r,t){Gr.uTempo.value=r,Gr.uFoco.value.copy(t)}function Ad(r){const t=new Vr;return t.setAttribute("position",new Wt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),t.setAttribute("uv",new Wt([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=r,t}function Rd(r,t,e){const n=new Kn,i=new I;for(let a=0;a<r.length;a+=t)n.expandByPoint(i.set(r[a],r[a+1],r[a+2]));const s=n.getBoundingSphere(new zn);return s.radius+=e,s}let ju=null;function W1(r,t,e){ju??=new Pe({uniforms:{...Di(),...Gr,t:{value:e.gente}},vertexShader:`attribute vec4 pl, dd; uniform float uTempo; uniform vec3 uFoco; varying vec2 vUv; varying float vL, vDist;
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
        vL = pl.w; vec4 mv = viewMatrix * vec4(q, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; varying float vL, vDist; ${Ks}
      void main() { vec4 c = texture2D(t, vUv); if (c.a < mix(0.45, 0.14, clamp(vDist / 130.0, 0.0, 1.0))) discard;
        vec3 k = mix(vec3(dot(c.rgb, vec3(0.3, 0.6, 0.1))), c.rgb, 0.72);
        gl_FragColor = vec4(comNevoa(k * vec3(1.0, 0.95, 0.86) * vL, vDist), 1.0); ${gn} }`});const n=Ad(r.length/4);n.setAttribute("pl",new Xe(new Float32Array(r),4)),n.setAttribute("dd",new Xe(new Float32Array(t),4)),n.boundingSphere=Rd(r,4,3);const i=new se(n,ju);return i.name="torcida",i}let tf=null;function q1(r,t,e,n){tf??=new Pe({side:be,defines:n?{RICO:""}:{},uniforms:{...Di(),...Gr,t:{value:e.arvores},uCeu:{value:Ji},uTorre:{value:Rs}},vertexShader:`attribute vec4 arv, arv2; uniform float uTempo; varying vec2 vUv, vUv2; varying float vL, vDist, vY, vMix, vTom;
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
        vec4 mv = viewMatrix * vec4(p, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; uniform vec3 uCeu, uTorre; varying vec2 vUv, vUv2; varying float vL, vDist, vY, vMix, vTom; ${Ks}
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
        gl_FragColor = vec4(comNevoa(cor * luz, vDist), 1.0); ${gn} }`});const i=Ad(r.length/4);i.setAttribute("arv",new Xe(new Float32Array(r),4)),i.setAttribute("arv2",new Xe(new Float32Array(t),4)),i.boundingSphere=Rd(r,4,16);const s=new se(i,tf);return s.name="mata",s}function X1(){const r=document.createElement("canvas");r.width=512,r.height=96;const t=r.getContext("2d");for(let n=0;n<6;n++)for(let i=0;i<8;i++)t.fillStyle=(i+n)%2?"#101114":"#eeece6",t.fillRect(i*16,n*16,16,16);t.fillStyle="#0a7a3c",t.fillRect(128,0,128,96),t.fillStyle="#f0c419",t.beginPath(),t.moveTo(192,10),t.lineTo(246,48),t.lineTo(192,86),t.lineTo(138,48),t.fill(),t.fillStyle="#1b3a8c",t.beginPath(),t.arc(192,48,20,0,7),t.fill();for(const[n,i,s]of[[256,"#c3161c","#f2efe8"],[384,"#1c4fa8","#f2efe8"]])t.fillStyle=i,t.fillRect(n,0,128,96),t.fillStyle=s,t.fillRect(n,32,128,32);const e=new _n(r);return e.colorSpace=_e,e}function Y1(r){const t=new Vr,e=new an(1,1,10,3);t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv),t.setAttribute("pl",new Xe(new Float32Array(r),4)),t.instanceCount=r.length/4;const n=new se(t,new Pe({side:be,uniforms:{...Di(),...Gr,t:{value:X1()}},vertexShader:`attribute vec4 pl; uniform float uTempo; varying vec2 vUv; varying float vL, vDist;
        void main() {
          float f = fract(pl.x * 0.137 + pl.z * 0.071), x = uv.x, fase = x * 7.5 - uTempo * (6.5 + f * 2.0) + f * 40.0;
          float amp = 0.20 * x;
          vec3 q = vec3(x * 2.1, 5.2 + (uv.y - 0.5) * 1.4 - x * x * 0.28 + 0.07 * x * sin(fase * 0.7), amp * sin(fase));
          float a = 0.9 + sin(uTempo * 0.4 + f * 9.0) * 0.25, c = cos(a), s = sin(a);
          vec3 w = vec3(pl.x + q.x * c - q.z * s, pl.y + q.y, pl.z + q.x * s + q.z * c);
          vL = pl.w * (0.72 + 0.42 * cos(fase) * x); vUv = vec2((floor(f * 97.0) - floor(floor(f * 97.0) / 4.0) * 4.0 + x) / 4.0, uv.y);
          vec4 mv = viewMatrix * vec4(w, 1.0); vDist = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; varying float vL, vDist; ${Ks}
        void main() { gl_FragColor = vec4(comNevoa(texture2D(t, vUv).rgb * vL, vDist), 1.0); ${gn} }`}));return n.frustumCulled=!1,n.name="bandeiras",n}const $i=2,Ea=26;class ws{p=[];uv=[];c=[];m=[];i=[];get n(){return this.p.length/3}v(t,e,n,i,s,a,o=a,c=a,l=0,h=0){return this.p.push(t,e,n),this.uv.push(i,s),this.c.push(a,o,c),this.m.push(l,h),this.n-1}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}geo(){const t=new me;return t.setAttribute("position",new Wt(this.p,3)),t.setAttribute("uv",new Wt(this.uv,2)),t.setAttribute("color",new Wt(this.c,3)),t.setAttribute("metros",new Wt(this.m,2)),t.setIndex(this.i),t.computeBoundingSphere(),t}}class K1{constructor(t,e,n,i,s){this.scene=t,this.pista=e,this.aniso=n,this.rico=i,this.mat=s,this.luz=new fy(e),this.chao(),this.muros(),this.torres(),this.ceu=this.fazerCeu(),this.construcoes(),this.portico(),this.placasFreio(),this.mata()}luz;tempo={value:0};ceu;luzesLargada;corLuz=new Pt;luzEm(t,e,n,i,s=1){const a=this.luz.em(t,e,n,i)*Ta*s;return[Ji.r+Rs.r*a,Ji.g+Rs.g*a,Ji.b+Rs.b*a]}longe(t,e){const n=this.pista.projetar(-t,e,-1),i=n.i,s=-t-this.pista.px[i],a=e-this.pista.pz[i];return Math.max(Math.abs(n.lat),Math.hypot(s,a)-1.5)}chao(){const{pista:t,scene:e}=this,{meia:n,zebra:i,muro:s}=t.d,a=n+i,o=[-s-.4,-14.5,-a-.01,-a,-n,-4.6,-2.2,0,2.2,4.6,n,a,a+.01,14.5,s+.4],c=t.n,l=Math.floor(c/$i),h=new Float32Array(c);for(let m=0;m<c;m++){let g=0;for(let _=-14;_<=14;_+=2)g=Math.max(g,Math.abs(t.kIdeal[t.idx(m+_)]));h[m]=g>1/260?1:0}const f=My(t,this.mat,Ji,Rs,Ta,this.aniso,this.rico),u=_y(t),d=o.length,p=Math.ceil(l/Ea);for(let m=0;m<Ea;m++){const g=m*p,_=Math.min(l,g+p);if(g>=_)break;const y=[],M=[],b=[],S=[],x=[];for(let A=g;A<=_;A++){const P=A===l,D=P?0:A*$i,B=P?t.length:t.s[D],[L,k]=t.direita(D);for(let V=0;V<d;V++){const F=o[V],tt=-(t.px[D]+L*F),G=t.pz[D]+k*F,$=Math.abs(F),Y=$>a?-.03:$>n&&$<a?.012:0;y.push(tt,Y,G),M.push(B,F,t.ideal[D],h[D]),b.push(this.luz.em(tt,G,B),u[D]),S.push(k,L)}if(A<_)for(let V=0;V<d-1;V++){const F=(A-g)*d+V;x.push(F,F+1,F+d,F+1,F+d+1,F+d)}}const w=new me;w.setAttribute("position",new Wt(y,3)),w.setAttribute("dado",new Wt(M,4)),w.setAttribute("luz",new Wt(b,2)),w.setAttribute("tang",new Wt(S,2)),w.setIndex(x),w.computeBoundingSphere();const R=new se(w,f);R.name=`pista_${m}`,R.layers.set(Hs),R.renderOrder=1,e.add(R)}const v=new se(new an(6e3,6e3),new Ee({color:new Pt(.0035,.0055,.0035)}));v.rotation.x=-Math.PI/2,v.position.y=-.22,v.renderOrder=2,e.add(v)}muros(){const{pista:t,scene:e}=this,n=t.d.muro,i=t.n,s=Math.floor(i/$i),a=Math.ceil(s/Ea),o=Qu(dy(this.aniso),this.mat,al(this.aniso),.7),c=new Ee({map:py(this.aniso),vertexColors:!0,transparent:!0,depthWrite:!1,side:be,opacity:.8}),l=new Uint8Array(s*2);for(let h=0;h<s;h++)for(const f of[0,1]){const u=(f?1:-1)*n,[d,p]=t.direita(h*$i);l[h*2+f]=this.longe(-(t.px[h*$i]+d*u),t.pz[h*$i]+p*u)>n-.6?1:0}for(let h=0;h<Ea;h++){const f=h*a,u=Math.min(s,f+a);if(f>=u)break;const d=new ws,p=new ws;for(const v of[0,1]){const m=v?1:-1;let g=-1,_=-1;for(let y=f;y<=u;y++){const M=y%s,b=M*$i,S=y===s?t.length:t.s[b];if(!l[M*2+v]){g=_=-1;continue}const[x,w]=t.direita(b),R=X=>[-(t.px[b]+x*X*m),t.pz[b]+w*X*m],[A,P]=R(n),[D,B]=R(n+.45),[L,k,V]=this.luzEm(A,P,S,.3,.52),[F,tt,G]=this.luzEm(A,P,S,1,.62),$=S/48*m*-1,Y=d.v(A,-.05,P,$,0,L*.7,k*.7,V*.7,S,0);d.v(A,1.12,P,$,1,F,tt,G,S,1.15),d.v(D,1.12,B,$,.98,F*1.25,tt*1.25,G*1.25,S,1.6),g>=0&&(v?(d.quad(g,Y,Y+1,g+1),d.quad(g+1,Y+1,Y+2,g+2)):(d.quad(Y,g,g+1,Y+1),d.quad(Y+1,g+1,g+2,Y+2))),g=Y;const ot=.55,gt=p.v(D,1.1,B,S/4,0,F*ot,tt*ot,G*ot);p.v(D,4.1,B,S/4,1,F*ot,tt*ot,G*ot),_>=0&&p.quad(_,gt,gt+1,_+1),_=gt}}if(d.n){const v=new se(d.geo(),o);v.name=`muro_${h}`,e.add(v);const m=new se(p.geo(),c);m.name=`tela_${h}`,m.layers.set(Hs),m.renderOrder=6,e.add(m)}}}torres(){const t=this.luz.torres,e=t.length,n=fi,i=[],s=new is(.16,.34,n,7,1,!0);s.translate(0,n/2,0),i.push(s);const a=new di(4.6,2.3,.22);a.rotateX(.62),a.translate(0,n,.25),i.push(a);const o=cc(i),c=new In(o,new Ee({color:new Pt(.05,.055,.066)}),e),l=[];for(let b=0;b<4;b++)for(let S=0;S<2;S++){const x=new Bs(.43,10);x.translate((b-1.5)*1.1,(S-.5)*1.08,.13),l.push(x)}const h=cc(l);h.rotateX(.62),h.translate(0,n,.25);const f=new In(h,new Ee({color:new Pt(9,8.4,7.2),fog:!1}),e),u=new zt,d=new Float32Array(e*3);t.forEach((b,S)=>{u.makeRotationY(Math.atan2(b.dx,b.dz)).setPosition(b.x,0,b.z),c.setMatrixAt(S,u),f.setMatrixAt(S,u),d.set([b.x+b.dx*.6,n-.1,b.z+b.dz*.6],S*3)});for(const b of[c,f])b.frustumCulled=!1,this.scene.add(b);const p=new Vr,v=new an(1,1);p.index=v.index,p.setAttribute("position",v.attributes.position),p.setAttribute("uv",v.attributes.uv);const m=new Xe(d,3);p.setAttribute("torre",m),p.instanceCount=e;const g=new se(p,new Pe({uniforms:{...Di(),t:{value:Md(2.6)},uMolha:we.uMolha},vertexShader:`attribute vec3 torre; uniform float uMolha; varying vec2 vUv; varying float vF;
          void main() { vUv = uv; vec4 mv = viewMatrix * vec4(torre, 1.0); float d = length(mv.xyz);
            mv.xy += position.xy * (3.6 + d * 0.055) * (1.0 + 0.9 * uMolha); vF = exp(-d * 0.0022) * smoothstep(4.0, 26.0, d); mv.z += 1.0; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; varying float vF;
          void main() { gl_FragColor = vec4(vec3(1.0, 0.92, 0.78) * texture2D(t, vUv).a * vF * 0.55, 1.0); ${gn} }`,blending:Qi,depthWrite:!1,transparent:!0}));if(g.frustumCulled=!1,g.renderOrder=8,this.scene.add(g),!this.rico)return;const _=p.clone();_.instanceCount=e;const y=new Float32Array(e*2);t.forEach((b,S)=>y.set([b.fx,b.fz],S*2)),_.setAttribute("foco",new Xe(y,2));const M=new se(_,new Pe({uniforms:{uMolha:we.uMolha},vertexShader:`attribute vec3 torre; attribute vec2 foco; varying vec2 vQ; varying float vF;
          void main() { vec3 a = torre, b = vec3(foco.x, 0.0, foco.y); vec3 e = b - a, v = cameraPosition - (a + b) * 0.5; float d = length(v);
            vec3 lado = normalize(cross(e, v)); float t = 1.0 - uv.y;
            vF = smoothstep(16.0, 50.0, d) * (1.0 - smoothstep(170.0, 300.0, d));
            vec3 p = a + e * t + lado * position.x * 2.0 * mix(2.4, 15.0, t) * step(0.001, vF);
            vQ = vec2(position.x * 2.0, t); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`varying vec2 vQ; varying float vF; uniform float uMolha;
          void main() { float x = 1.0 - vQ.x * vQ.x; float f = x * x * (1.0 - vQ.y) * (1.0 - vQ.y) * smoothstep(0.0, 0.04, vQ.y);
            gl_FragColor = vec4(vec3(1.0, 0.93, 0.80) * f * vF * (0.055 + 0.085 * uMolha), 1.0); ${gn} }`,blending:Qi,depthWrite:!1,transparent:!0,side:be}));M.frustumCulled=!1,M.renderOrder=7,M.name="fachos",this.scene.add(M)}fazerCeu(){const t=new se(new Ii(1e3,32,20),new Pe({side:Qe,depthWrite:!1,uniforms:{...Di(),h:{value:my()},uMolha:we.uMolha,uRaio:we.uRaio,uTempo:we.uTempo},vertexShader:"varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w * 0.999999; }",fragmentShader:`uniform sampler2D h; uniform vec3 uNeblina; uniform float uMolha, uRaio, uTempo; varying vec3 vD;
          float hn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec3 o = vec3(0.0, 1.0, 9.0);
            #define H(q) fract(sin(dot(i + q, vec2(12.99, 78.23))) * 43758.55)
            return mix(mix(H(o.xx), H(o.yx), f.x), mix(H(o.xy), H(o.yy), f.x), f.y); }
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
            c += vec3(0.8, 0.88, 1.0) * step(0.9965, e) * smoothstep(0.28, 0.0, r) * smoothstep(0.12, 0.5, el) * (0.05 + 0.45 * fract(e * 971.0)) * (1.0 - uMolha);
            // lua
            float lua = dot(d, normalize(vec3(-0.45, 0.42, 0.79)));
            c += vec3(0.95, 0.96, 0.9) * smoothstep(0.999955, 0.999972, lua) * 0.8 * (1.0 - uMolha);
            // chuva: nuvem baixa iluminada por baixo pela cidade e pelo autódromo, e o clarão do relâmpago por dentro dela
            if (uMolha > 0.01 && el > 0.0) {
              // cada camada girada e o desenho todo torcido: sem isso a grade do ruído aparece em riscos retos perto do horizonte
              vec2 q = d.xz / (el + 0.22) * 1.2 + uTempo * 0.012; mat2 R = mat2(0.80, 0.60, -0.60, 0.80);
              q += (vec2(hn(R * q * 1.1 + 3.1), hn(R * q * 1.1 + 17.7)) - 0.5) * 1.1;
              float nv = hn(R * q) * 0.42 + hn(R * R * q * 2.1 + 4.0) * 0.28 + hn(R * R * R * q * 4.3 + 1.7) * 0.18 + hn(q * 8.7) * 0.12;
              vec3 nuv = mix(vec3(0.012, 0.014, 0.022), vec3(0.060, 0.056, 0.060), nv * nv) * (0.7 + 0.9 * exp(-el * 5.0));
              nuv += vec3(0.55, 0.66, 1.0) * uRaio * (0.10 + 1.3 * nv * nv * max(0.0, 0.35 + 0.65 * sin(az * 6.283 + 2.0)));
              c = mix(c, nuv, uMolha * smoothstep(0.0, 0.10, el)); }
            // serra e prédios
            vec2 uv = vec2(az * 2.0, clamp(el / 0.105, 0.0, 1.0));
            vec2 dx = dFdx(d.xz) , dy = dFdy(d.xz); float q = max(length(dx), length(dy));
            vec4 s = textureGrad(h, uv, vec2(q * 0.32, 0.0), vec2(0.0, q * 9.5));
            float cobre = el < 0.105 ? s.g : 0.0;
            vec3 pred = mix(vec3(0.010, 0.013, 0.024), uNeblina, 0.45) + vec3(1.0, 0.74, 0.42) * s.r * 0.85;
            c = mix(c, pred, smoothstep(0.35, 0.65, cobre));
            c = mix(uNeblina, c, smoothstep(-0.004, 0.022, el));
            gl_FragColor = vec4(c, 1.0);
            ${gn}
          }`}));return t.frustumCulled=!1,t.renderOrder=5,this.scene.add(t),t}fundo(t){t.traverse(e=>e.layers.set(fo)),this.scene.add(t)}ocupado=[];mata(){const{pista:t,rico:e}=this,n=ji(91),i=14,s=Array.from({length:i},()=>[]),a=Array.from({length:i},()=>[]),o=[{d0:22.6,d1:24.4,passo:2.7,h0:3.6,h1:5.6,moita:1,chance:.95},{d0:25,d1:28,passo:5.4,h0:8.5,h1:12.5,moita:0,chance:.92},{d0:30,d1:36,passo:5.4,h0:11,h1:16,moita:0,chance:.9},{d0:38,d1:50,passo:7,h0:14,h1:20,moita:0,chance:.85}];for(const c of o)for(const l of[-1,1])for(let h=0;h<t.length;h+=c.passo*(e?1:1.5)){const f=n()*c.passo,u=c.d0+n()*(c.d1-c.d0),d=c.h0+n()*(c.h1-c.h0),p=n()*6.283,v=n()<.5?-1:1;if(n()>c.chance)continue;const m=t.pose(h+f,l*u),g=-m.x;if(this.longe(g,m.z)<c.d0-.6||this.ocupado.some(M=>(M.x-g)**2+(M.z-m.z)**2<M.r*M.r))continue;const _=Math.min(i-1,Math.floor(h/t.length*i)),y=this.luz.em(g,m.z,h,3)*Ta*(c.moita?.42:.5);s[_].push(g,-.25,m.z,d),a[_].push(y,p,v,c.moita)}for(let c=0;c<i;c++)s[c].length&&this.fundo(q1(s[c],a[c],this.mat,e))}lance(t,e,n,i,s,a,o=0){const{pista:c}=this,l=Math.max(2,Math.ceil((n-e)/8)),h=t.n,f=s.length;for(let u=0;u<=l;u++){const d=e+(n-e)*u/l;let p=0;for(let v=0;v<f;v++){const m=s[v];v&&(p+=Math.hypot(m.d-s[v-1].d,m.y-s[v-1].y));const g=c.pose(d,i*m.d),[_,y,M]=this.luzEm(-g.x,g.z,c.volta(d),Math.min(m.y,6),a);t.v(-g.x,m.y,g.z,0,0,_+o,y+o*.93,M+o*.8,d,.8+p)}}for(let u=0;u<l;u++)for(let d=0;d<f-1;d++){const p=h+u*f+d;t.quad(p,p+f,p+f+1,p+1)}}viga(t,e,n,i,s,a,o){const c=(p,v,m)=>{const g=this.pista.pose(e+m,n*p);return new I(-g.x,v,g.z)},l=Math.abs(s.y-i.y)>Math.abs(s.d-i.d),[h,f]=l?[a,0]:[0,a],u=[[-h,-f,-a],[h,f,-a],[h,f,a],[-h,-f,a]],d=t.n;for(const p of[i,s])for(const[v,m,g]of u){const _=c(p.d+v,p.y+m,g);t.v(_.x,_.y,_.z,0,0,o*(g<0?1:.55),o*.95*(g<0?1:.55),o*.88*(g<0?1:.55),p.d,p.y)}for(let p=0;p<4;p++)t.quad(d+p,d+(p+1)%4,d+4+(p+1)%4,d+4+p)}construcoes(){const{pista:t}=this,e=t.length,n=new ws,i=new ws,s=ji(17),a=[],o=(S,x,w,R)=>{for(let A=S;A<=x;A+=10){const P=t.pose(A,w*R);if(this.longe(-P.x,P.z)<21.5)return!1;const D=t.pose(A,w*25);if(this.longe(-D.x,D.z)<21.5)return!1}return!0},c=(S,x,w)=>{if(!o(S,S+x,w,44))return;const R=S+x;this.lance(n,S,R,w,[{d:24.2,y:0},{d:24.2,y:2.9},{d:24.35,y:2.9},{d:24.35,y:1.9}],.34);const A=[],P=[];for(let D=0;D<3;D++){const B=24.4+D*5.6,L=1.9+D*3.3,k=6,V=[{d:B,y:L}];for(let Y=0;Y<k;Y++)V.push({d:B+(Y+1)*.85,y:L+Y*.48},{d:B+(Y+1)*.85,y:L+(Y+1)*.48});V.push({d:B+5.55,y:L+k*.48}),D<2&&V.push({d:B+5.55,y:L+3.3+.95},{d:B+5.6,y:L+3.3+.95},{d:B+5.6,y:L+3.3}),this.lance(n,S,R,w,V,.3-D*.04);const F=this.rico?.6:1.1,[tt,G]=[t.pose((S+R)/2-5,w*(B+2)),t.pose((S+R)/2+5,w*(B+2))],$=Math.max(.8,Math.hypot(tt.x-G.x,tt.z-G.z)/10);for(let Y=0;Y<k;Y++)for(let ot=S+.6;ot<R-.4;ot+=F/$){if((ot-S)%16.2>14.9||s()<.1)continue;const X=t.pose(ot+(s()-.5)*.22,w*(B+Y*.85+.5)),rt=this.luz.em(-X.x,X.z,t.volta(ot),4)*Ta*(.4-D*.05)*(.8+.4*s())+.1;A.push(-X.x,L+Y*.48,X.z,rt),P.push(Math.floor(s()*16),s(),.94+s()*.12,s()<.2?.45:.06)}}this.fundo(W1(A,P,this.mat)),this.lance(n,S,R,w,[{d:41.2,y:11},{d:41.4,y:16.4}],.22),this.lance(n,S,R,w,[{d:41.4,y:16.4},{d:27.2,y:17.7}],.1,.03),this.lance(n,S,R,w,[{d:27.2,y:17.6},{d:27.1,y:18.5},{d:41.6,y:17.2},{d:41.6,y:0}],.12),this.lance(i,S,R,w,[{d:33,y:17},{d:32.7,y:17.03}],0,5.5),this.lance(i,S,R,w,[{d:27.08,y:17.95},{d:27.08,y:18.1}],0,2.6);for(let D=S+1;D<=R-.5;D+=8.05){this.viga(n,D,w,{d:41.1,y:16},{d:27.4,y:17.35},.16,.22),this.viga(n,D,w,{d:41,y:11},{d:41,y:16.2},.16,.26),this.viga(n,D,w,{d:41,y:12.6},{d:35.6,y:16.5},.09,.22);const B=t.pose(D,w*27.6);a.push(-B.x,13.6,B.z,1.1)}for(let D=S+3;D<R;D+=6)for(const B of[27,36]){const L=t.pose(D,w*B);this.ocupado.push({x:-L.x,z:L.z,r:9.5})}},l=o(e-190,e+90,1,40)?1:-1;c(e-200,130,-l),c(e-60,130,-l),o(e-170,e+70,l,38)&&this.boxes(n,i,e-170,e+70,l,a);for(const S of this.freadas()){const x=-S.lado;for(const w of[S.s-70,S.s-10,S.s+40]){const R=n.n;if(c(w,104,x),n.n>R)break}}const h=new se(n.geo(),Qu(null,this.mat,al(this.aniso),0));h.name="construcoes";const f={value:720},u=new Ee({vertexColors:!0,side:be});u.onBeforeCompile=S=>{S.uniforms.uAlt=f,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
uniform float uAlt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { float reta = step(17.5, position.y), meio = mix(17.015, 18.025, reta), meia = mix(0.015, 0.075, reta);
          float ponto = distance(position, cameraPosition) * 2.0 / (projectionMatrix[1][1] * uAlt);
          float nova = max(meia, ponto * 0.75);
          transformed.y = meio + sign(position.y - meio) * nova;
          vColor.rgb *= max(meia, mix(0.15, 0.075, reta)) / max(nova, mix(0.15, 0.075, reta)); }`)};const d=new se(i.geo(),u),p=new pe;d.onBeforeRender=S=>void(f.value=S.getCurrentViewport(p).w),d.name="fitas",this.scene.add(h,d,Y1(a));const v=240,m=new Float32Array(v*3),g=new Float32Array(v),_=ji(8),y=this.ocupado.filter((S,x)=>x%1===0);for(let S=0;S<v&&y.length;S++){const x=y[Math.floor(_()*y.length)],w=_()*6.28;m.set([x.x+Math.cos(w)*_()*7,4+_()*7,x.z+Math.sin(w)*_()*9],S*3),g[S]=_()*60}const M=new me;M.setAttribute("position",new Ue(m,3)),M.setAttribute("fase",new Ue(g,1));const b=new Xf(M,new Pe({uniforms:{uT:this.tempo},vertexShader:`attribute float fase; uniform float uT; varying float vA;
          void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); float f = fract((uT + fase) / 11.0) * 11.0; vA = step(f, 0.09); gl_PointSize = vA * clamp(420.0 / -mv.z, 2.0, 16.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; void main() { float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(5.0, 5.4, 6.0) * smoothstep(0.5, 0.0, r) * vA, 1.0); ${gn} }`,blending:Qi,transparent:!0,depthWrite:!1}));b.frustumCulled=!1,b.renderOrder=9,this.scene.add(b)}boxes(t,e,n,i,s,a){const{pista:o}=this,c=Math.round((i-n)/8),l=new ws,h=(u,d,p,v,m,g,_,y)=>{const M=n+u*8,b=o.pose(M,s*d),S=o.pose(M+8,s*d),[x,w]=s>0?[m,m+.5]:[m+.5,m],R=l.v(-b.x,p,b.z,x,1-(g+_),y,y*.97,y*.92);l.v(-S.x,p,S.z,w,1-(g+_),y,y*.97,y*.92),l.v(-S.x,v,S.z,w,1-g,y,y*.97,y*.92),l.v(-b.x,v,b.z,x,1-g,y,y*.97,y*.92),l.quad(R,R+1,R+2,R+3)};for(let u=0;u<c;u++){const d=Math.floor(u/2)%4;h(u,24.6,0,4.3,d%2*.5,(d>>1)*(344/1024),343/1024,1.25),h(u,25.6,5.35,8.95,u*7%2*.5,688/1024,335/1024,1.9)}const f=new se(l.geo(),new Ee({map:this.mat.boxes,vertexColors:!0,side:be}));f.name="boxes",this.scene.add(f),this.lance(t,n,i,s,[{d:24.6,y:4.3},{d:22.8,y:4.42},{d:22.8,y:5.25},{d:25.6,y:5.35}],.5),this.lance(t,n,i,s,[{d:25.6,y:8.95},{d:22.4,y:9.55},{d:22.4,y:10.1},{d:38,y:10.5},{d:38,y:0}],.4),this.lance(e,n,i,s,[{d:22.78,y:4.62},{d:22.78,y:4.74}],0,3.2),this.lance(e,n,i,s,[{d:22.38,y:9.75},{d:22.38,y:9.87}],0,3.2);for(let u=n;u<=i+.1;u+=8){this.viga(t,u,s,{d:24.4,y:0},{d:24.4,y:4.4},.16,.5);const d=o.pose(u,s*23.4);Math.round((u-n)/8)%2===0&&a.push(-d.x,6.4,d.z,1.2)}for(let u=n;u<i+6;u+=13)for(const d of[27,35]){const p=o.pose(u,s*d);this.ocupado.push({x:-p.x,z:p.z,r:9.5})}}freadas(){const{pista:t}=this,e=[];let n=400;for(let i=0;i<t.n;i++){const s=t.kIdeal[i];Math.abs(s)<1/160?n+=t.passo:Math.abs(s)>1/75&&(n>170&&e.push({s:t.s[i],lado:Math.sign(s)}),n=0)}return e}portico(){const{pista:t}=this,e=t.pose(9,0),n=new mn;n.position.set(-e.x,0,e.z),n.rotation.y=-e.yaw;const i=new Ee({color:new Pt(.1,.11,.13)}),s=t.d.meia+t.d.zebra+1.4,a=[],o=(p,v,m,g,_,y)=>{const M=new di(p,v,m);M.translate(g,_,y),a.push(M)};o(.5,8,.5,-s,4,0),o(.5,8,.5,s,4,0),o(s*2+.5,.18,.18,0,8.6,.5),o(s*2+.5,.18,.18,0,8.6,-.5),o(s*2+.5,.22,1.2,0,7.6,0);for(let p=-s;p<s;p+=1.6)o(.1,1.1,.1,p,8.1,-.5);o(5.6,1.5,.35,0,6.9,-.35),n.add(new se(cc(a),i));const c=document.createElement("canvas");c.width=1024,c.height=80;const l=c.getContext("2d");l.fillStyle="#0b1220",l.fillRect(0,0,1024,80),l.fillStyle="#ffd9a0",l.font='italic 800 58px "Barlow Condensed", "Arial Narrow", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("GRANDE PRÊMIO DE INTERLAGOS",512,43);const h=new _n(c);h.colorSpace=_e,h.anisotropy=this.aniso;const f=new se(new an(s*2,1.35),new Ee({map:h,color:new Pt(1.7,1.7,1.7)}));f.position.set(0,8.25,-.66),f.rotation.y=Math.PI,n.add(f);const u=new Bs(.33,20);u.rotateY(Math.PI),this.luzesLargada=new In(u,new Ee({color:16777215}),10);const d=new zt;for(let p=0;p<10;p++)this.luzesLargada.setMatrixAt(p,d.makeTranslation(-(p%5-2)*1.02,p<5?7.22:6.52,-.55)),this.luzesLargada.setColorAt(p,this.corLuz.setRGB(.05,.01,.01));n.add(this.luzesLargada),this.scene.add(n)}luzes(t){for(let e=0;e<10;e++)this.luzesLargada.setColorAt(e,e%5<t?this.corLuz.setRGB(9,.35,.2):this.corLuz.setRGB(.05,.01,.01));this.luzesLargada.instanceColor.needsUpdate=!0}placasFreio(){const{pista:t}=this,e=new ws;for(const n of this.freadas())[150,100,50].forEach((i,s)=>{for(const a of[-1,1]){const o=n.s-i,c=t.d.meia+t.d.zebra+2.6,l=t.pose(o,a*c),[h,f]=[Math.cos(l.yaw),Math.sin(l.yaw)],[u,d,p]=this.luzEm(-l.x,l.z,t.volta(o),1,.6),v=(g,_,y,M)=>e.v(-(l.x+h*g),_,l.z-f*g,(s+y)/3,M,u+.35,d+.35,p+.35),m=v(-.75,.7,.02,0);v(.75,.7,.98,0),v(.75,2.2,.98,1),v(-.75,2.2,.02,1),e.quad(m,m+1,m+2,m+3)}});this.scene.add(new se(e.geo(),new Ee({map:vy(),vertexColors:!0})))}atualizar(t,e,n,i){this.ceu.position.copy(t.position),this.tempo.value=e,xy(this.luz,n,i),V1(e,t.position)}}function cc(r){const t=[],e=[],n=[];for(const s of r){const a=t.length/3,o=s.attributes.position,c=s.attributes.normal;for(let h=0;h<o.count;h++)t.push(o.getX(h),o.getY(h),o.getZ(h)),e.push(c.getX(h),c.getY(h),c.getZ(h));const l=s.index;if(l)for(let h=0;h<l.count;h++)n.push(l.getX(h)+a);else for(let h=0;h<o.count;h++)n.push(h+a)}const i=new me;return i.setAttribute("position",new Wt(t,3)),i.setAttribute("normal",new Wt(e,3)),i.setIndex(n),i}class ef{constructor(t,e,n=Md(1.2),i=.6){this.n=e,this.pos=new Float32Array(e*4),this.cor=new Float32Array(e*4),this.vel=new Float32Array(e*3),this.dado=new Float32Array(e*4),this.base=new Float32Array(e*5);const s=new an(1,1);this.geo.index=s.index,this.geo.setAttribute("position",s.attributes.position),this.geo.setAttribute("uv",s.attributes.uv),this.geo.setAttribute("p",new Xe(this.pos,4).setUsage(Ds)),this.geo.setAttribute("c",new Xe(this.cor,4).setUsage(Ds)),this.geo.setAttribute("v",new Xe(this.vel,3).setUsage(Ds)),this.geo.instanceCount=e;const a=new se(this.geo,new Pe({uniforms:{t:{value:n},uCam:this.camera,uPerto:{value:i}},vertexShader:`attribute vec4 p, c; attribute vec3 v; uniform vec3 uCam; uniform float uPerto; varying vec4 vC; varying vec2 vUv;
          void main() { vUv = uv; vC = c; vec4 mv = viewMatrix * vec4(p.xyz, 1.0);
            if (p.w <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
            if (c.a == 0.0 && c.r > 0.0) { // faísca: risco na direção do movimento
              vec3 r = (viewMatrix * vec4(v - uCam, 0.0)).xyz * 0.017; float k = length(r);
              vec3 d = k > 0.001 ? r / k : vec3(1.0, 0.0, 0.0); vec3 l = normalize(cross(d, mv.xyz));
              mv.xyz += d * position.x * (p.w + k) + l * position.y * p.w * 0.42;
            } else { float a = float(gl_InstanceID) * 2.399, s = sin(a), k = cos(a), q = smoothstep(uPerto * 0.4, uPerto + p.w, -mv.z); vC *= q;
              mv.xy += mat2(k, s, -s, k) * position.xy * p.w * step(0.004, q); }
            gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D t; varying vec4 vC; varying vec2 vUv;
          void main() { gl_FragColor = vC * texture2D(t, vUv).a; ${gn} }`,blending:_l,blendSrc:Ml,blendDst:yl,depthWrite:!1,transparent:!0}));a.frustumCulled=!1,a.renderOrder=7,a.name="particulas",a.layers.set(Hs),t.add(a)}pos;cor;vel;dado;base;geo=new Vr;prox=0;camera={value:new I};emitir(t,e,n,i,s,a,o,c,l,h,f,u,d,p,v=0){const m=this.prox;this.prox=(m+1)%this.n,this.pos.set([t,e,n,o],m*4),this.vel.set([i,s,a],m*3),this.dado.set([l,l,c,h],m*4),this.base.set([f,u,d,p,v],m*5)}atualizar(t){const{pos:e,cor:n,vel:i,dado:s,base:a}=this,o=Math.exp(-1.7*t);for(let c=0;c<this.n;c++){const l=s[c*4];if(l<=0)continue;const h=l-t;if(s[c*4]=h,h<=0){e[c*4+3]=0,n[c*4+3]=n[c*4]=n[c*4+1]=n[c*4+2]=0;continue}i[c*3+1]-=s[c*4+3]*t;for(let d=0;d<3;d++)e[c*4+d]+=i[c*3+d]*t,i[c*3+d]*=o;e[c*4+1]<.03&&(e[c*4+1]=.03,i[c*3+1]=Math.abs(i[c*3+1])*.4),e[c*4+3]+=s[c*4+2]*t;const f=h/s[c*4+1],u=a[c*5+3]*f*Math.min(1,(1-f)*8+.25);for(let d=0;d<3;d++)n[c*4+d]=a[c*5+d]*u;n[c*4+3]=a[c*5+4]?0:u}this.geo.attributes.p.needsUpdate=this.geo.attributes.v.needsUpdate=!0,this.geo.attributes.c.needsUpdate=!0}}class $1{constructor(t,e){this.n=e,this.pos=new Float32Array(e*12),this.alfa=new Float32Array(e*4);const n=new Uint32Array(e*6);for(let a=0;a<e;a++)n.set([a*4,a*4+1,a*4+2,a*4+2,a*4+1,a*4+3],a*6);this.geo.setAttribute("position",new Ue(this.pos,3).setUsage(Ds)),this.geo.setAttribute("alfa",new Ue(this.alfa,1).setUsage(Ds));const i=new Float32Array(e*4);for(let a=0;a<e*4;a++)i[a]=a%2?1:-1;this.geo.setAttribute("lado",new Ue(i,1)),this.geo.setIndex(new Ue(n,1));const s=new se(this.geo,new Pe({vertexShader:"attribute float alfa, lado; varying float a, u; varying vec2 p; void main() { a = alfa; u = lado; p = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying float a, u; varying vec2 p;
          float h(vec2 q) { return fract(sin(dot(floor(q), vec2(12.99, 78.23))) * 43758.55); }
          void main() { float r = 0.55 + 0.45 * h(vec2(u * 7.0, dot(p, vec2(0.31, 0.27)))); gl_FragColor = vec4(0.006, 0.006, 0.007, a * r * (1.0 - smoothstep(0.55, 1.0, abs(u)))); }`,transparent:!0,depthWrite:!1,side:be,polygonOffset:!0,polygonOffsetFactor:-1}));s.frustumCulled=!1,s.renderOrder=2,s.name="marcas",s.layers.set(qr),t.add(s)}pos;alfa;geo=new me;prox=0;ult=new Map;riscar(t,e,n,i,s){if(s<=.02){this.ult.delete(t);return}const a=this.ult.get(t);if(!a){this.ult.set(t,[e,n,0,0,0]);return}const o=e-a[0],c=n-a[1],l=Math.hypot(o,c);if(l<.5)return;if(l>8){this.ult.set(t,[e,n,0,0,0]);return}const h=-c/l*i,f=o/l*i,u=this.prox;this.prox=(u+1)%this.n;const[d,p]=a[2]||a[3]?[a[2],a[3]]:[h,f];this.pos.set([a[0]-d,.016,a[1]-p,a[0]+d,.016,a[1]+p,e-h,.016,n-f,e+h,.016,n+f],u*12);const v=a[4]+(Math.min(.6,s)-a[4])*.35;this.alfa.set([a[4],a[4],v,v],u*4),this.ult.set(t,[e,n,h,f,v]);const m=this.geo.attributes.position,g=this.geo.attributes.alfa;m.addUpdateRange(u*12,12),g.addUpdateRange(u*4,4),m.needsUpdate=g.needsUpdate=!0}}class Z1{malha;N=46;m=new zt;q=new ze;c=new Pt;v=new I;e=new I(1,1,1);constructor(t){const e=new co;e.moveTo(-.62,-.95),e.lineTo(0,.05),e.lineTo(.62,-.95),e.lineTo(.62,-.1),e.lineTo(0,.95),e.lineTo(-.62,-.1);const n=new Yl(e);n.rotateX(Math.PI/2),this.malha=new In(n,new Pe({uniforms:Di(),vertexShader:"varying vec3 vC; varying float vD; void main() { vC = instanceColor; vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vC; varying float vD; ${Ks} void main() { float a = smoothstep(4.0, 11.0, vD) * (1.0 - smoothstep(110.0, 190.0, vD)) * 0.62; gl_FragColor = vec4(comNevoa(vC, vD * 0.5), a); ${gn} }`,transparent:!0,depthWrite:!1,side:be,polygonOffset:!0,polygonOffsetFactor:-2}),this.N),this.malha.frustumCulled=!1,this.malha.renderOrder=3,this.malha.name="linha_freio",this.malha.layers.set(qr);for(let i=0;i<this.N;i++)this.malha.setColorAt(i,this.c);t.add(this.malha)}atualizar(t,e,n){if(this.malha.visible=n!==null,!n)return;const i=Math.max(0,e.v.forwardSpeed),s=3,a=Math.ceil(e.dica/s)*s;for(let o=0;o<this.N;o++){const c=t.idx(a+(o+1)*s),l=t.ideal[c],[h,f]=t.direita(c);this.q.setFromAxisAngle(J1,Math.atan2(-t.tx[c],t.tz[c])),this.m.compose(this.v.set(-(t.px[c]+h*l),.03,t.pz[c]+f*l),this.q,this.e),this.malha.setMatrixAt(o,this.m);const u=n.limiteEm(c)-i,d=Math.min(1,Math.max(0,(5.5-u)/5)),p=Math.min(1,Math.max(0,(u+1.5)/4));this.malha.setColorAt(o,this.c.setRGB(.1+1.5*d,.05+.85*p,.05))}this.malha.instanceMatrix.needsUpdate=!0,this.malha.instanceColor.needsUpdate=!0}}const J1=new I(0,1,0);function Q1(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createImageData(128,128),i=(o,c)=>dn((o%16+16)%16,(c%16+16)%16,21),s=(o,c)=>{const[l,h]=[Math.floor(o),Math.floor(c)],[f,u]=[o-l,c-h].map(d=>d*d*(3-2*d));return(i(l,h)*(1-f)+i(l+1,h)*f)*(1-u)+(i(l,h+1)*(1-f)+i(l+1,h+1)*f)*u};for(let o=0;o<128;o++)for(let c=0;c<128;c++){const l=s(c/22,o/22)*.5+s(c/9+5,o/9)*.32+s(c/4,o/4+7)*.18,h=Math.max(0,1-Math.hypot(c-63.5,o-63.5)/62),f=(o*128+c)*4;n.data[f]=n.data[f+1]=n.data[f+2]=255,n.data[f+3]=255*Math.min(1,h**1.35*Math.max(0,(l-.24)*2.3))}e.putImageData(n,0,0);const a=new _n(t);return a.colorSpace=on,a}class j1{part;marcas;agua;linha;n=0;raspa=new Float32Array(16);camAntes=new ht(NaN,0);rico;constructor(t,e){this.part=new ef(t,e?560:220),this.marcas=new $1(t,e?1800:900),this.agua=new ef(t,e?680:170,Q1(),1.6),this.rico=e,this.linha=new Z1(t)}atualizar(t,e,n,i,s){const{part:a,camAntes:o}=this,[c,l]=[(e-o.x)/i,(n-o.y)/i];Math.hypot(c,l)<130&&a.camera.value.set(c,0,l);const h=we.uMolha.value>.5;o.set(e,n);for(const f of t){const u=f.v;if((-u.x-e)**2+(u.z-n)**2>28900)continue;const d=u.speed,p=.12+.55*s(f),v=()=>dn(this.n++%9973,f.indice,3);h&&this.molhar(f,d,p,i,v);for(let g=0;g<4;g++){const _=u.corners[g],y=-_.cpx,M=_.cpz,S=_.tire.slideSpeed,x=!h&&_.kind===so&&_.fz>400?Math.min(1,Math.max(0,(S-2.2)/9)):0;this.marcas.riscar(f.indice*4+g,y,M,g<2?.15:.19,x*.8),x>.28&&v()<i*70*x&&a.emitir(y,.16,M,-u.vx*.18+(v()-.5)*2,.7+v()*.8,u.vz*.18+(v()-.5)*2,.5,2.6,.7+v()*.7,-.5,p,p,p*1.04,.16+.24*x),_.kind===za&&d>7&&v()<i*60*Math.min(1,d/35)&&a.emitir(y,.12,M,-u.vx*.35+(v()-.5)*4,1.2+v()*2.6,u.vz*.35+(v()-.5)*4,.14+v()*.2,1.1,.55+v()*.5,7,.1*p*2,.085*p*2,.045*p*2,.8)}const m=f.indice;if(h?this.raspa[m]=0:u.bottoming&&d>45?this.raspa[m]=Math.max(this.raspa[m],.1):d>66&&v()<i*.55*Math.min(1,(d-60)/20)&&(this.raspa[m]=.14+v()*.4),this.raspa[m]>0){this.raspa[m]-=i;for(let g=v()<i*170?4:v()<i*120?2:0;g>0;g--){const _=.72+v()*.2;a.emitir(-(u.x-u.fx*1.7)+(v()-.5)*.7,.05,u.z-u.fz*1.7,-u.vx*_+(v()-.5)*6,.6+v()*v()*5.5,u.vz*_+(v()-.5)*6,.03+v()*.035,-.02,.28+v()*.6,9,14,6.2,1.7,1,1)}}}a.atualizar(i),this.agua.atualizar(i)}molhar(t,e,n,i,s){if(e<6)return;const{v:a}=t,o=Math.min(1,e/62),c=t.indice===0,[l,h]=[-a.vx,a.vz],f=u=>{const d=u*i;return Math.floor(d)+(s()<d%1?1:0)};for(let u=0;u<4;u++){const d=a.corners[u];if(d.fz<200)continue;const p=u>=2,v=Math.min(2.2,.55+d.water*420),m=u%2?1:-1,[g,_]=[-(d.cpx-a.fx*.35),d.cpz-a.fz*.35];for(let y=f((this.rico?1:.4)*(p?38:12)*o*v);y>0;y--){const M=.3+s()*.32,b=m*(.4+s()*1.8)*(p?1:1.5),S=n*(.75+s()*.45);this.agua.emitir(g+(s()-.5)*.3,.22+s()*.3,_+(s()-.5)*.3,l*M-a.rx*b,(c?.5:1.1)+s()*(c?.9:2.6)*o,h*M+a.rz*b,.75+.6*o,(c?2.4:3.4)*(.5+.5*o)+s(),.55+s()*.75,.5,S*.93,S*.98,S*1.06,(c?.34:.44)*(.3+.7*o))}if(this.rico)for(let y=f((p?70:34)*o*v);y>0;y--){const M=.35+s()*.5,b=(.35+s())*n*1.5;this.part.emitir(g,.1+s()*.35,_,l*M-a.rx*(m*s()*2.6),.8+s()**2*5.5*o,h*M+a.rz*(m*s()*2.6),.012+s()*.022,0,.22+s()*.4,8,b*.9,b*.97,b*1.08,1,1)}}}r(){return dn(this.n++%9973,77,5)-.5}batida(t,e,n,i=0,s=0){const a=Math.min(this.part.n/6,5+n*4);for(let o=0;o<a;o++){const c=.3+(this.r()+.5)*.6;this.part.emitir(t+this.r(),.1+(this.r()+.5)*.4,e+this.r(),i*c+this.r()*16,1.5+(this.r()+.5)*5,s*c+this.r()*16,.045,-.03,.35+(this.r()+.5)*.7,9,13,6.5,2,1,1)}for(let o=Math.min(14,(n-4)*.9);o>0;o--){const c=.05+(this.r()+.5)*.09;this.part.emitir(t+this.r()*1.4,.35+this.r()*.4,e+this.r()*1.4,i*.3+this.r()*6,.8+(this.r()+.5)*2,s*.3+this.r()*6,.5,2.8,.7+(this.r()+.5)*.9,-.2,c,c,c*1.04,.42)}}raspar(t,e,n,i,s,a){for(let o=0;o<a;o++){const c=.55+(this.r()+.5)*.35;this.part.emitir(t+this.r()*.3,e,n+this.r()*.3,i*c+this.r()*5,.5+(this.r()+.5)**2*5,s*c+this.r()*5,.026+(this.r()+.5)*.03,-.02,.22+(this.r()+.5)*.5,9,14,6.4,1.8,1,1)}}}const tS={lento:38,rapido:30,volta:1.35,acelera:6,alivia:11,freia:8,solta:12},lc=.02,eS=1.25;function nS(r){const t=Math.min(1,Math.abs(r));return t<lc?0:Math.sign(r)*((t-lc)/(1-lc))**eS}class iS{constructor(t=tS){this.aj=t}dir=0;acel=0;freio=0;d=0;vd=0;a=0;f=0;zerar(){this.dir=this.acel=this.freio=this.d=this.vd=this.a=this.f=0}passo(t,e,n){const{aj:i}=this,s=At(this.dir,-1,1);let a=nn(i.lento,i.rapido,ee(e/80));(s===0||s*this.d<0||Math.abs(s)<Math.abs(this.d)*.6)&&(a*=i.volta);const o=Math.exp(-a*t),c=this.d-s,l=(this.vd+a*c)*t;this.d=s+(c+l)*o,this.vd=(this.vd-a*l)*o,this.a=Ci(this.a,ee(this.acel),t*(this.acel>this.a?i.acelera:i.alivia)),this.f=Ci(this.f,ee(this.freio),t*(this.freio>this.f?i.freia:i.solta)),n.steer=Math.abs(this.d)<1e-4?0:At(this.d,-1,1),n.throttle=this.a,n.brake=this.f,n.handbrake=0}}const nf=58,sS=30;function rS(r,t){const e=At(r,-1,1),n=At(t,-1,1),i=2+e*e-n*n,s=2-e*e+n*n,a=2*Math.SQRT2,o=(c,l)=>.5*Math.sqrt(Math.max(0,c+a*l))-.5*Math.sqrt(Math.max(0,c-a*l));return[At(o(i,e),-1,1),At(o(s,n),-1,1)]}const sf={KeyE:"sobe",KeyQ:"desce",KeyR:"voltar",KeyF:"drs",KeyV:"camera",KeyC:"camera",Tab:"modo+",Digit1:"modo0",Digit2:"modo1",Digit3:"modo2",Escape:"pausa",KeyP:"pausa",Enter:"confirma",KeyM:"som",KeyX:"auto"},rf=["confirma","drs","modo+","camera","desce","sobe",null,null,"voltar","pausa",null,null,"modo2","modo0","modo1","auto"];class aS{constructor(t,e){this.raiz=t,this.pref=e,window.addEventListener("keydown",n=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&sf[n.code]&&this.acoes.push(sf[n.code]),this.teclas.add(n.code),this.toque=!1}),window.addEventListener("keyup",n=>this.teclas.delete(n.code)),window.addEventListener("blur",()=>this.soltarTudo()),window.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&(this.toque=!0)}),this.ligarManche(t.querySelector("#manche")),this.ligarAlavanca(t.querySelector("#alavanca")),this.ligarPedal(t.querySelector("#pedal-acel"),n=>this.pedalA=n),this.ligarPedal(t.querySelector("#pedal-freio"),n=>this.pedalF=n),t.querySelectorAll("[data-acao]").forEach(n=>n.addEventListener("pointerdown",i=>{i.preventDefault(),this.acoes.push(n.dataset.acao)})),t.addEventListener("touchmove",n=>n.preventDefault(),{passive:!1}),t.addEventListener("contextmenu",n=>n.preventDefault())}mao=new iS;toque=!1;teclas=new Set;acoes=[];gpAntes=[];filtroInc=new Ba(1.5,.08);manche={x:0,y:0,id:-1};pedalA=0;pedalF=0;rampaDir=0;inclinacao=0;zero=null;temInclinacao=!1;soltarTudo(){this.teclas.clear(),this.manche={x:0,y:0,id:-1},this.pedalA=this.pedalF=0}aplicar(t){this.pref=t,this.raiz.classList.toggle("com-pedais",t.pedais||t.direcao==="inclinar"),this.raiz.classList.toggle("sem-manche",t.direcao==="inclinar"),this.raiz.style.setProperty("--tam",String(t.tamanho))}ligarManche(t){const e=t.querySelector(".pino");let[n,i,s]=[0,0,1],[a,o,c,l]=[0,0,0,0];const h=u=>{let d=(u.clientX-n)/s,p=-(u.clientY-i)/s;const v=Math.max(0,1-Math.hypot(d-c,p-l)/.7);d-=a*v,p-=o*v;const m=Math.hypot(d,p);m>1&&(d/=m,p/=m),this.manche.x=d,this.manche.y=p,e.style.transform=`translate(${d*s}px, ${-p*s}px)`};t.addEventListener("pointerdown",u=>{u.preventDefault(),this.manche.id=u.pointerId,t.setPointerCapture(u.pointerId),t.classList.add("ativo");const d=t.getBoundingClientRect();n=d.left+d.width/2,i=d.top+d.height/2,s=d.width*.36,c=(u.clientX-n)/s,l=-(u.clientY-i)/s,[a,o]=Math.hypot(c,l)<.45?[c,l]:[0,0],h(u)}),t.addEventListener("pointermove",u=>{u.pointerId===this.manche.id&&h(u)});const f=u=>{u.pointerId===this.manche.id&&(this.manche={x:0,y:0,id:-1},t.classList.remove("ativo"),e.style.transform="")};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("lostpointercapture",f)}ligarAlavanca(t){const e=t.querySelector(".pino");let n=0,i=-1,s=!1,a=0;t.addEventListener("pointerdown",c=>{c.preventDefault(),i=c.pointerId,n=c.clientY,s=!1,a=0,t.setPointerCapture(i),t.classList.add("ativo")}),t.addEventListener("pointermove",c=>{if(c.pointerId!==i)return;const l=n-c.clientY;a=Math.max(a,Math.abs(l)),e.style.transform=`translateY(${-At(l,-nf,nf)*.7}px)`,!s&&Math.abs(l)>sS&&(s=!0,this.acoes.push(l>0?"sobe":"desce")),s&&Math.abs(l)<9&&(s=!1)});const o=c=>{c.pointerId===i&&(a<9&&this.acoes.push("auto"),i=-1,t.classList.remove("ativo"),e.style.transform="")};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",()=>{i=-1,e.style.transform=""})}ligarPedal(t,e){const n=s=>{s.preventDefault(),t.setPointerCapture(s.pointerId),t.classList.add("ativo"),e(1)},i=()=>{t.classList.remove("ativo"),e(0)};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}async ligarInclinacao(){const t=window.DeviceOrientationEvent;if(!t)return!1;if(t.requestPermission)try{if(await t.requestPermission()!=="granted")return!1}catch{return!1}return this.temInclinacao||window.addEventListener("devicemotion",e=>{const n=e.accelerationIncludingGravity;if(!n||n.x===null||n.y===null)return;this.temInclinacao=!0;const i=(screen.orientation?.angle??window.orientation??90)*Math.PI/180,s=/iPhone|iPad|Mac/.test(navigator.userAgent)?-1:1,a=(n.x*Math.cos(i)+n.y*Math.sin(i))*s,o=(-n.x*Math.sin(i)+n.y*Math.cos(i))*s;this.inclinacao=Math.atan2(-a,Math.hypot(o,n.z??0))*180/Math.PI,this.zero??=this.inclinacao}),!0}centrar(){this.zero=null}consumir(){const t=this.gamepad();return t&&t.buttons.forEach((e,n)=>{e.pressed&&!this.gpAntes[n]&&rf[n]&&this.acoes.push(rf[n]),this.gpAntes[n]=e.pressed}),this.acoes.splice(0)}gamepad(){for(const t of navigator.getGamepads?.()??[])if(t?.connected&&t.mapping==="standard")return t;return null}ler(t){const{teclas:e,mao:n}=this;let i=0,s=0,a=0;if(this.manche.id>=0){const[h,f]=rS(this.manche.x,this.manche.y);a=h,i=ee((f-.16)/.55),s=ee((-f-.16)/.7)}if(this.pref.direcao==="inclinar"&&this.zero!==null){let h=this.inclinacao-this.zero;h=((h+180)%360+360)%360-180,a=this.filtroInc.filter(h,Math.max(.001,t))/30}i=Math.max(i,this.pedalA,e.has("ArrowUp")||e.has("KeyW")?1:0),s=Math.max(s,this.pedalF,e.has("ArrowDown")||e.has("KeyS")?1:0);const o=(e.has("ArrowRight")||e.has("KeyD")?1:0)-(e.has("ArrowLeft")||e.has("KeyA")?1:0),c=o!==0&&Math.sign(o)===Math.sign(this.rampaDir||o);this.rampaDir=Ci(this.rampaDir,o,t*(c?4.6:10)),this.rampaDir!==0&&(a=this.rampaDir);const l=this.gamepad();if(l){const h=l.axes[0]??0;Math.abs(h)>.06&&(a=Math.sign(h)*(Math.abs(h)-.06)/.94),i=Math.max(i,l.buttons[7]?.value??0),s=Math.max(s,l.buttons[6]?.value??0)}return n.dir=nS(At(a,-1,1)),n.acel=i,n.freio=s,n}}function ai(r){navigator.userActivation?.hasBeenActive!==!1&&navigator.vibrate?.(r)}const dl=["Defesa","Moderado","Ataque"],ae=r=>document.getElementById(r),hc=r=>`#${r.toString(16).padStart(6,"0")}`;function Cs(r,t=3){if(!Number.isFinite(r))return"–";const e=Math.floor(r/60);return`${e}:${(r-e*60).toFixed(t).padStart(3+t,"0")}`}const Aa=240;class oS{constructor(t){this.pista=t;for(let e=0;e<15;e++){const n=document.createElement("i");n.style.setProperty("--c",e<6?"#39d98a":e<11?"#ff4a3d":"#6fb2ff"),ae("leds").append(n),this.leds.push(n)}for(let e=0;e<Ha;e++){const n=document.createElement("li");n.innerHTML="<em></em><i></i><b></b><span></span>";const[i,,s,a]=[...n.children];ae("torre").append(n),this.linhas.push({li:n,n:i,sigla:s,gap:a})}this.desenharFundo()}texto=new Map;leds=[];linhas=[];luzes=[...ae("luzes").children];pneus=[...ae("pneus").children];mapa=ae("mapa").getContext("2d");fundoMapa=document.createElement("canvas");mx=0;mz=0;me=1;lento=0;atual=new Float32Array(Aa);melhor=null;ultimoK=-1;fila=[];falando=0;silencio=0;por(t,e){this.texto.get(t)!==e&&(this.texto.set(t,e),t.textContent=e)}desenharFundo(){const{px:t,pz:e,n}=this.pista;let[i,s,a,o]=[1/0,-1/0,1/0,-1/0];for(let u=0;u<n;u++)i=Math.min(i,t[u]),s=Math.max(s,t[u]),a=Math.min(a,e[u]),o=Math.max(o,e[u]);this.me=228/Math.max(s-i,o-a),this.mx=(i+s)/2,this.mz=(a+o)/2,this.fundoMapa.width=this.fundoMapa.height=260;const c=this.fundoMapa.getContext("2d"),l=(u,d,p,v)=>{c.strokeStyle=p,c.lineWidth=v,c.beginPath();for(let m=u;m<=d;m+=4)c.lineTo(...this.ponto(t[this.pista.idx(m)],e[this.pista.idx(m)]));c.stroke()};c.lineJoin=c.lineCap="round",l(0,n,"rgba(6,10,18,.75)",13),l(0,n,"#e9edf3",5.5);for(const u of this.pista.zonasDrs){const d=this.pista.indiceEm(u.ini),p=this.pista.indiceEm(u.fim);l(d,p<d?p+n:p,"#39d98a",5.5)}const[h,f]=this.ponto(t[0],e[0]);c.fillStyle="#ff4a3d",c.fillRect(h-3,f-9,6,18)}ponto(t,e){return[130+(t-this.mx)*this.me,130-(e-this.mz)*this.me]}iniciar(){this.melhor=null,this.ultimoK=-1,this.fila=[],this.falando=this.silencio=0,ae("radio").className="",this.por(ae("delta"),"")}radio(t,e="",n=2.6,i=!1){i&&(this.fila=[],this.falando=0),this.fila.length<2&&this.fila.push({txt:t,tipo:e,dur:n})}luzesLargada(t,e){ae("luzes").hidden=!e,this.luzes.forEach((n,i)=>n.classList.toggle("on",i<t))}voltaFechada(t){t&&(this.melhor=this.atual.slice()),this.atual=new Float32Array(Aa),this.ultimoK=-1}dano(t,e,n){const i=t.dano,s=t.conserto>0,a=ae("dano");if(a.hidden=!n||!s&&i.total<.06||t.chegada>=0,!a.hidden){const c=(l,h)=>{const f=h<.06?"":h<.5?"meio":"mal";this.pecas.get(l)!==f&&(this.pecas.set(l,f),a.querySelector(`.${l}`).dataset.d=f)};c("ae",i.asaE),c("ad",i.asaD),c("at",i.asaT),c("as",i.assoalho),i.torto.forEach((l,h)=>c(`r${h}`,Math.abs(l)*(h<2?17:30))),a.classList.toggle("pode",e),this.por(a.querySelector("b"),s?"Na oficina":e?"Consertar":"Avariado"),this.por(a.querySelector("span"),s||e?`${Math.ceil(s?t.conserto:i.conserto)} s`:"")}const o=ae("oficina");o.hidden=!s,s&&this.por(o.querySelector("b"),String(Math.max(1,Math.ceil(t.conserto))))}pecas=new Map;atualizar(t,e,n,i,s){const a=e.v,o=a.drivetrain.engine,c=a.drivetrain.gear;this.por(ae("vel"),String(Math.round(Math.abs(a.forwardSpeed)*3.6)));const l=c>0?String(c):c<0?"R":"N";this.por(ae("marcha"),l),this.por(ae("alavanca-marcha"),l),this.por(ae("cambio"),a.drivetrain.auto?"auto":"manual");const h=ee((o.rpm-8800)/(o.p.limiterRpm-300-8800)),f=Math.round(h*15);if(this.leds.forEach((y,M)=>y.classList.toggle("on",M<f)),ae("leds").classList.toggle("corte",o.rpm>o.p.limiterRpm-260),ae("bateria").style.transform=`scaleX(${e.bateria.toFixed(3)})`,e.cruzou>0&&e.chegada<0){const y=t.tempo-e.inicioVolta;this.por(ae("tempo-volta"),Cs(y,1));const M=Math.min(Aa-1,Math.floor(e.s/this.pista.length*Aa));if(M!==this.ultimoK){this.atual[M]=y,this.ultimoK=M;const b=this.melhor?.[M];if(b){const S=y-b;this.por(ae("delta"),`${S<0?"−":"+"}${Math.abs(S).toFixed(2)}`),ae("delta").className=S<0?"bom":"ruim"}}}else e.cruzou===0&&this.por(ae("tempo-volta"),"0:00.0");let u=!1,d=!1;for(const y of t.carros){if(y===e)continue;const M=y.v.x-a.x,b=y.v.z-a.z,S=M*a.fx+b*a.fz,x=M*a.rx+b*a.rz;Math.abs(S)<5.2&&Math.abs(x)<5&&(x>0?d=!0:u=!0)}if(ae("perto-e").classList.toggle("on",u),ae("perto-d").classList.toggle("on",d),this.falando-=n,this.silencio+=n,this.falando<=0){const y=this.fila.shift(),M=ae("radio");y?(M.textContent=y.txt,M.className=`vivo ${y.tipo}`,this.falando=y.dur,this.silencio=0):M.className&&(M.className=M.className.replace("vivo","").trim())}const p=ae("modo");p.dataset.modo!==String(o.mode)&&(p.dataset.modo=String(o.mode)),this.por(p.querySelector("b"),dl[o.mode]),s&&i!==o.mode?p.dataset.pede=String(i):p.dataset.pede&&delete p.dataset.pede;const v=e.drsAberto?"aberta":t.podeDrs(e)?"abra":e.drsLiberado?"liberada":"fechada";ae("drs").dataset.e!==v&&(ae("drs").dataset.e=v),this.por(ae("drs").querySelector("span"),v==="abra"?"abra!":v);const m=`${dl[o.mode]}${v==="fechada"?"":v==="abra"?" · DRS: aperte F":` · DRS ${v}`}`;if(ae("painel").dataset.estado!==m&&(ae("painel").dataset.estado=m,ae("painel").dataset.modo=String(o.mode)),this.lento-=n,this.lento>0)return;this.lento=.12,this.por(ae("pos"),String(t.posicao(e))),this.por(ae("pos-de"),`de ${Ha}`),this.por(ae("volta"),String(e.volta)),t.ordem.forEach((y,M)=>{const b=this.linhas[M];this.por(b.n,String(M+1)),this.por(b.sigla,y.equipe.sigla),b.li.style.setProperty("--cor",hc(y.equipe.cor)),b.li.classList.toggle("eu",y===e);const S=t.ordem[0],x=y.chegada>=0&&S.chegada>=0?y.chegada-S.chegada:(S.dist-y.dist)/Math.max(25,y.v.forwardSpeed);this.por(b.gap,M===0?S.chegada>=0?"fim":`volta ${S.volta}`:`+${x.toFixed(1)}`)});const g=t.sobraCombustivel(e),_=ae("tanque");_.style.transform=`scaleX(${At(g/.5,-1,1).toFixed(3)})`,_.parentElement.classList.toggle("falta",g<0),this.por(ae("tanque-texto"),a.fuel<=0?"tanque vazio":g<-.02?"poupe combustível":g>.15?"combustível sobrando":"combustível na conta"),a.corners.forEach((y,M)=>{const b=(y.tire.surfaceMean-y.tireP.compound.tempOpt)/y.tireP.compound.tempWindow,S=b<-.55?"#4aa3ff":b<.6?"#39d98a":b<1.1?"#ffb545":"#ff4a3d";this.pneus[M].style.setProperty("--c",S)}),this.desenharMapa(t,e)}desenharMapa(t,e){const n=this.mapa;n.clearRect(0,0,260,260),n.drawImage(this.fundoMapa,0,0);for(const i of[...t.carros].reverse()){const[s,a]=this.ponto(i.v.x,i.v.z);n.beginPath(),n.arc(s,a,i===e?11:8.5,0,6.29),n.fillStyle=hc(i.equipe.cor),n.fill(),n.lineWidth=i===e?4:2,n.strokeStyle=i===e?"#ffffff":"#0b1220",n.stroke()}}get mudoHa(){return this.silencio}resultado(t,e,n){const i=t.posicao(e),s=t.gridJogador+1-i;ae("resultado-titulo").textContent=i===1?"Vitória!":i<=3?`Pódio: ${i}º lugar`:`${i}º lugar`,ae("resultado-frase").textContent=`${s>0?`Você ganhou ${s} ${s>1?"posições":"posição"}. `:""}Melhor volta ${Cs(e.melhorVolta)}${n?", seu novo recorde":""}.`;const a=Math.min(...t.carros.map(c=>c.melhorVolta)),o=t.ordem[0];ae("resultado-tabela").replaceChildren(...t.ordem.map((c,l)=>{const h=document.createElement("tr");h.className=c===e?"eu":"",h.style.setProperty("--cor",hc(c.equipe.cor));const f=(p,v="")=>Object.assign(document.createElement("td"),{textContent:p,className:v}),u=f("");u.append(document.createElement("i"),c.equipe.nome);const d=c.chegada<0?"na pista":l===0?Cs(c.chegada):`+${(c.chegada-o.chegada).toFixed(3)}`;return h.append(f(`${l+1}`),u,f(d),f(Cs(c.melhorVolta),c.melhorVolta===a?"roxo":"")),h}))}}class cS{constructor(t){this.mudo=t}ctx=null;mestre;ruido;eu;rivais=[];turbo;vento;pneu;chao;marcha=0;chuva;esguicho;molhado=!1;destravar(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.mestre=e.createGain(),this.mestre.gain.value=this.mudo?0:.75;const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.mestre.connect(n).connect(e.destination),this.ruido=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const i=this.ruido.getChannelData(0);for(let p=0;p<i.length;p++)i[p]=Math.random()*2-1;this.eu=this.voz([.5,1,1.5,2],[.5,.42,.2,.16]),this.rivais=[this.voz([.5,1],[.6,.45]),this.voz([.5,1],[.6,.45])];const s=e.createOscillator(),a=e.createGain();a.gain.value=0,s.connect(a).connect(this.mestre),s.start(),this.turbo={o:s,g:a},this.vento=this.chiado("bandpass",700,.5),this.chuva=this.chiado("highpass",2600,.3),this.esguicho=this.chiado("bandpass",2100,.7);const o=this.chiado("bandpass",1100,3),c=e.createOscillator();c.type="sawtooth";const l=e.createGain();l.gain.value=0;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=1500,h.Q.value=2,c.connect(h).connect(l).connect(this.mestre),c.start(),this.pneu={...o,o:c,go:l};const f=e.createOscillator();f.type="square";const u=e.createGain();u.gain.value=0;const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=260,f.connect(d).connect(u).connect(this.mestre),f.start(),this.chao={g:u,o:f}}voz(t,e){const n=this.ctx,i=n.createBiquadFilter();i.type="lowpass",i.Q.value=1.2;const s=n.createWaveShaper(),a=new Float32Array(257);for(let f=0;f<257;f++)a[f]=Math.tanh((f-128)/128*2.6);s.curve=a;const o=n.createGain();o.gain.value=0;const c=n.createStereoPanner(),l=n.createGain();l.gain.value=.8;const h=t.map((f,u)=>{const d=n.createOscillator();d.type=u===0||u===1?"sawtooth":"square",d.detune.value=u*4-5;const p=n.createGain();return p.gain.value=e[u],d.connect(p).connect(l),d.start(),d});return l.connect(s).connect(i).connect(o).connect(c).connect(this.mestre),{osc:h,g:o,f:i,pan:c}}chiado(t,e,n){const i=this.ctx,s=i.createBufferSource();s.buffer=this.ruido,s.loop=!0;const a=i.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=n;const o=i.createGain();return o.gain.value=0,s.connect(a).connect(o).connect(this.mestre),s.start(),{g:o,f:a}}definirMudo(t){this.mudo=t,this.ctx&&this.mestre.gain.setTargetAtTime(t?0:.75,this.ctx.currentTime,.04)}motor(t,e,n,i,s){const a=this.ctx.currentTime,o=e.v.drivetrain.engine,c=At(o.rpm/60*3,60,900)*i,l=e.v.throttleApplied;t.osc.forEach((h,f)=>h.frequency.setTargetAtTime(c*s[f],a,.012)),t.f.frequency.setTargetAtTime(700+4200*l+o.rpm*.12,a,.03),t.g.gain.setTargetAtTime(n*(.45+.55*l)*(e.v.drivetrain.shifting?.35:1),a,.015)}atualizar(t,e,n,i=1){if(!this.ctx)return;const s=this.ctx.currentTime,a=n?i:0,o=t.v;this.motor(this.eu,t,.2*a,1,[.5,1,1.5,2]);const c=o.drivetrain.engine;this.turbo.o.frequency.setTargetAtTime(2600+c.rpm*.34,s,.1),this.turbo.g.gain.setTargetAtTime(a*.006*o.throttleApplied,s,.12);const l=o.speed;this.vento.g.gain.setTargetAtTime(a*.13*ee((l/85)**2)*(t.drsAberto?1.35:1)*(1-t.vacuo*.8),s,.1),this.vento.f.frequency.setTargetAtTime(420+l*12,s,.1),this.chuva.g.gain.setTargetAtTime(this.molhado?a*.035:0,s,.3),this.esguicho.g.gain.setTargetAtTime(this.molhado?a*.11*ee(l/60)**1.3:0,s,.08),this.esguicho.f.frequency.setTargetAtTime(1300+l*22,s,.1);let h=0,f=0,u=0;for(const m of o.corners)m.kind===0&&m.fz>300&&(h=Math.max(h,m.tire.slideSpeed)),m.kind===1&&f++,m.kind>=2&&u++;const d=ee((h-1.6)/6);this.pneu.g.gain.setTargetAtTime(a*(.09*d+.12*ee(u/3)*ee(l/20)),s,.04),this.pneu.f.frequency.setTargetAtTime(u?380:900+h*55,s,.05),this.pneu.o.frequency.setTargetAtTime(620+h*28,s,.05),this.pneu.go.gain.setTargetAtTime(a*.022*d,s,.05),this.chao.o.frequency.setTargetAtTime(At(l/1.3,6,70),s,.03),this.chao.g.gain.setTargetAtTime(a*(f?.16:o.bottoming?.12:0)*ee(l/15),s,.02);const p=o.drivetrain.gear;n&&p!==this.marcha&&this.marcha>0&&this.estalo(p<this.marcha?.1:.05,p<this.marcha?240:900),this.marcha=p;const v=e.filter(m=>m!==t).map(m=>({c:m,dx:m.v.x-o.x,dz:m.v.z-o.z,d:Math.hypot(m.v.x-o.x,m.v.z-o.z)})).sort((m,g)=>m.d-g.d);this.rivais.forEach((m,g)=>{const _=v[g];if(!_)return;const y=((_.c.v.vx-o.vx)*_.dx+(_.c.v.vz-o.vz)*_.dz)/Math.max(1,_.d);this.motor(m,_.c,a*.17*ee(1-_.d/150)**2,340/(340+At(y,-90,90)),[.5,1]),m.pan.pan.setTargetAtTime(At((_.dx*o.rx+_.dz*o.rz)/Math.max(4,_.d),-.85,.85),s,.05)})}pronto(){return this.ctx&&!this.mudo&&this.ctx.state==="running"?this.ctx:null}estalo(t,e){const n=this.pronto();if(!n)return;const i=n.createBufferSource();i.buffer=this.ruido;const s=n.createBiquadFilter();s.type="bandpass",s.frequency.value=e,s.Q.value=.8;const a=n.createGain();a.gain.setValueAtTime(t,n.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+.09),i.connect(s).connect(a).connect(this.mestre),i.start(0,Math.random()),i.stop(n.currentTime+.1)}bipe(t,e=.14,n=.12){const i=this.pronto();if(!i)return;const s=i.createOscillator();s.type="triangle",s.frequency.value=t;const a=i.createGain();a.gain.setValueAtTime(1e-4,i.currentTime),a.gain.exponentialRampToValueAtTime(n,i.currentTime+.008),a.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),s.connect(a).connect(this.mestre),s.start(),s.stop(i.currentTime+e+.02)}trovao(){const t=this.pronto();if(!t)return;const e=t.currentTime+.7+Math.random()*1.8,n=t.createBufferSource();n.buffer=this.ruido,n.loop=!0,n.playbackRate.value=.35;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(420,e),i.frequency.exponentialRampToValueAtTime(70,e+4);const s=t.createGain();s.gain.setValueAtTime(1e-4,e);for(const[a,o]of[[.06,.55],[.4,.2],[.8,.42],[1.5,.16],[2.1,.26],[4.6,1e-4]])s.gain.exponentialRampToValueAtTime(o,e+a);n.connect(i).connect(s).connect(this.mestre),n.start(e),n.stop(e+4.7)}batida(t){this.estalo(At(.12+t*.05,0,.6),520),this.estalo(At(.1+t*.05,0,.6),110)}}const Ra=.01,af=.25,Ne=r=>document.getElementById(r),Ts=document.body,io="simulador-interlagos",of=[["Fácil","1:42","2:09","Para aprender o traçado."],["Normal","1:34","2:02","Dá para ganhar errando pouco."],["Difícil","1:28","1:55","Precisa usar vácuo, asa e bateria."],["Lenda","1:23","1:49","Quase o limite do carro."]];function lS(){const r={dificuldade:"Normal",tempo:"chuva",direcao:"manche",pedais:!1,tamanho:1,linha:!0,dano:!0,qualidade:"auto",mudo:!1};try{Object.assign(r,JSON.parse(localStorage.getItem(io)??"{}"))}catch{}return r}function uc(r,t){try{localStorage.setItem(r,JSON.stringify(t))}catch{}}const Cd=r=>`${io}-recorde-${r.dificuldade}${r.tempo==="chuva"?"-chuva":""}`;function cf(r){try{return Number(JSON.parse(localStorage.getItem(Cd(r))??"0"))||1/0}catch{return 1/0}}const pl=matchMedia("(pointer: coarse)").matches;function hS(){const r=document.createElement("canvas").getContext("webgl2"),t=r?.getExtension("WEBGL_debug_renderer_info"),e=t?String(r.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return r?.getExtension("WEBGL_lose_context")?.loseContext(),/Intel(?!.*Arc)|Radeon\(TM\) Graphics|Vega \d+ Graphics|SwiftShader|Basic Render/i.test(e)}function uS(){return pl?(navigator.deviceMemory??6)<=3||(navigator.hardwareConcurrency||8)<=4?"leve":"media":hS()?"media":"alta"}function Pd(r){const t=Ne("falha");t.hidden=!1,t.textContent=`O jogo parou: ${r instanceof Error?r.message:String(r)}. Recarregue a página; se repetir, mude a imagem para Leve nos Ajustes.`}class fS{pref=lS();palco;cenario;reflexo=null;espelho=null;chuva;raio=new cy;efeitos;modelo;folhas;pista;camera;hud;entrada;som;corrida;frota;guia=null;estado="menu";acumulado=0;antes=0;relogio=0;fimEm=0;preso=0;re=0;emRe=!1;pedido={modo:Ga,ha:0};avisos=new Set;semente=1;bloqueio=null;piloto=!1;espelhar(t){const{renderer:e,scene:n,apertado:i,camera:s}=this.palco,a=this.frota.carros[0],o=t>1?-1:this.vez++%(i?6:2);if(this.frota.sombrear(e,o<=0),o===-1||o===(i?3:1)){const c=Cn.uTemEsp.value;Cn.uTemEsp.value=0,this.reflexo?.passo(e,n,a.raiz.position.x,.9,a.raiz.position.z,t),Cn.uTemEsp.value=c}we.uMolha.value<.01?this.espelho?.parar():(t>1||this.vez%2===1||!this.espelho?.pronto)&&this.espelho?.passo(e,n,s)}vez=0;cmd=vl();vsync=1e3/60;divida=0;async carregar(){const t=Ne("carga-barra"),e=p=>void(t.style.width=`${Math.round(p*100)}%`);e(.04);const n=Promise.race([Promise.all([document.fonts.load('italic 800 34px "Barlow Condensed"'),document.fonts.load('700 34px "Barlow Condensed"')]),new Promise(p=>setTimeout(p,1800))]).catch(()=>{}),[i,s]=await Promise.all([fetch("./pistas/interlagos.json").then(p=>{if(!p.ok)throw new Error(`pista não baixou (${p.status})`);return p.json()}),Ju.carregar("./modelos/simulador/carro.glb",p=>e(.05+.6*p)),n]);this.modelo=s,Ne("carga-texto").textContent="Acendendo os refletores",e(.7),await fc();const a=new URLSearchParams(location.search).get("imagem")??this.pref.qualidade,o=a==="leve"||a==="media"||a==="alta"?a:uS();this.palco=new sy(Ne("cena"),o);const{scene:c,renderer:l,camera:h}=this.palco,f=Math.min(l.capabilities.getMaxAnisotropy(),o==="alta"?16:o==="media"?8:4);this.pista=new Fd(i);const[u,d]=await Promise.all([H1(f,p=>e(.7+.12*p)),U1(o==="leve",Math.min(8,f),mf.map(p=>p.sigla))]);this.folhas=d,this.cenario=new K1(c,this.pista,f,o!=="leve",u),e(.85),await fc(),c.environment=k1(l),this.efeitos=new j1(c,o!=="leve"),this.chuva=new Wy(c,o),this.camera=new Hy(h),this.hud=new oS(this.pista),this.som=new cS(this.pref.mudo),this.entrada=new aS(Ts,{direcao:this.pref.direcao,pedais:this.pref.pedais,tamanho:this.pref.tamanho}),this.entrada.toque=pl,this.entrada.aplicar(this.entrada.pref),this.montar(),this.ligarMenu(),Ne("carga-texto").textContent="Aquecendo os pneus",e(.94),await fc(),this.camera.passear(this.frota.carros[0],0),this.frota.atualizar(1,0,0,this.frota.carros[0],!1);for(const p of[pi,qr,fo,Hs])h.layers.enable(p);o!=="leve"&&(this.reflexo=new Cy,this.espelho=new qy(o==="alta")),this.espelhar(6),await l.compileAsync(c,h),this.camera.seguir(this.frota.carros[0],.016,0,!0),this.cenario.atualizar(h,0,this.frota.carros[0].c.s,1),this.palco.calibrar(()=>this.espelhar(1)),e(1),Ts.className=Ts.className.replace("tela-carga","tela-menu"),window.addEventListener("resize",()=>this.palco.redimensionar()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.estado==="corrida"&&this.pausar(),document.hidden&&this.som.atualizar(this.corrida.jogador,this.corrida.carros,!1)}),this.antes=performance.now(),l.setAnimationLoop(p=>{try{this.quadro(p)}catch(v){throw l.setAnimationLoop(null),Pd(v),v}})}montar(){this.frota?.descartar(),this.semente=Math.floor(Math.random()*1e6);const t=this.pref.tempo==="chuva";oy(this.palco.scene,t),this.som.molhado=t,this.corrida=new fp(this.pista,this.pref.dificuldade,{volta:(n,i)=>this.fechouVolta(n,i),setor:(n,i,s)=>{const a=this.corrida.setorRoxo(i,s);n===this.corrida.jogador&&i<2&&this.hud.radio(`Setor ${i+1}: ${s.toFixed(1)} s${a?", o melhor da corrida":""}`,a?"roxo":"",1.8)},contato:(n,i,s)=>{const a=this.corrida.jogador;this.efeitos.batida(-(n.v.x+i.v.x)/2,(n.v.z+i.v.z)/2,s,-(n.v.vx+i.v.vx)/2,(n.v.vz+i.v.vz)/2),!(n!==a&&i!==a)&&(this.camera.bater(ee(s/9)),this.som.batida(s),ai(Math.min(120,20+s*12)))},consertado:n=>{this.frota.consertar(n.indice),n===this.corrida.jogador&&(this.quebras.clear(),this.hud.radio("Carro inteiro. Vai, vai!","verde",2,!0),this.som.bipe(1180,.3,.16),ai(60))},largada:()=>{this.som.bipe(1180,.5,.2),this.hud.radio("Vai, vai, vai!","verde",1.4,!0),ai(60)},chegada:(n,i)=>{n===this.corrida.jogador?this.chegou(i):i===1&&this.hud.radio(`${n.equipe.nome} vence a corrida`,"",2.4)}},this.semente,t?"Chuva":"Médio");const e=this.corrida.jogador;this.guia=new Pa(this.pista,this.corrida.mu,e.v,.86),this.frota=new Ju(this.palco.scene,this.modelo,this.folhas,this.corrida.carros,this.cenario.luz,this.palco.qualidade,this.palco.renderer.capabilities.getMaxAnisotropy(),this.pista,(n,i,s,a,o,c)=>this.efeitos.raspar(n,i,s,a,o,c)),this.usarDano(),this.quebras.clear(),this.cenario.luzes(0),this.acumulado=0,this.fimEm=this.preso=this.re=0,this.emRe=!1,this.entrada.mao.zerar(),this.pedido={modo:Ga,ha:0},this.avisos.clear(),this.hud.iniciar(),this.camera.cortar()}usarDano(){for(const t of this.corrida.carros)t.dano.real=this.pref.dano,t.dano.aplicar()}choques(){const{corrida:t,frota:e,efeitos:n}=this,i=t.jogador;for(const c of t.carros){const l=c.v;for(const h of c.dano.golpes)e.golpear(c.indice,h),h.muro&&(n.batida(-(l.x+l.rx*h.x+l.fx*h.z),l.z+l.rz*h.x+l.fz*h.z,h.v,-l.vx,l.vz),c===i&&(this.camera.bater(ee(h.v/13)),this.som.batida(h.v),ai(Math.min(180,25+h.v*9))));if(c.dano.golpes.length=0,l.speed>9&&Math.random()<.5){l.wallHit&&n.raspar(-(l.x+l.fx*1.9),.25,l.z+l.fz*1.9,-l.vx,l.vz,4);for(const[h,f]of[[c.dano.asaE,-.85],[c.dano.asaD,.85]])h>.35&&h<1&&n.raspar(-(l.x+l.rx*f+l.fx*2.6),.05,l.z+l.rz*f+l.fz*2.6,-l.vx,l.vz,2)}}if(!this.pref.dano||i.chegada>=0)return;const s=i.dano,a=(c,l,h)=>{!l||this.quebras.has(c)||(this.quebras.add(c),this.hud.radio(h,"alerta",3,!0))},o=Math.max(s.asaE,s.asaD);a("asa",o>=.3&&o<1&&!this.quebras.has("asa1"),"Asa dianteira danificada: vai virar menos"),a("roda",s.suspensao>.25,`Roda torta: o carro puxa para a ${s.torto.reduce((c,l)=>c+l,0)>0?"direita":"esquerda"}`),a("asaT",s.asaT>=1,"Perdemos a asa traseira: cuidado com a traseira"),a("asa1",o>=1,"Asa dianteira quebrada: o carro não vira. Conserte!")}quebras=new Set;fechouVolta(t,e){const n=this.corrida.jogador;if(t!==n)return;const i=e<=t.melhorVolta+1e-6;this.hud.voltaFechada(i);const s=this.corrida.carros.every(a=>a===n||a.melhorVolta>e);this.hud.radio(`Volta ${Cs(e)}${s?", a mais rápida da corrida":i&&t.voltas.length>1?", sua melhor":""}`,s?"roxo":"",2.6,!0),t.cruzou===As&&this.hud.radio("Última volta! Gaste a bateria","alerta",2.6)}chegou(t){const e=this.corrida.jogador;e.ia=new Pa(this.pista,this.corrida.mu,e.v,.6),e.v.drivetrain.auto=!0,this.emRe&&(e.v.drivetrain.gear=1),this.fimEm=this.relogio+3.2,this.hud.radio(t===1?"Vitória! Que corrida!":`Bandeirada em ${t}º`,t===1?"verde":"",3,!0),ai([60,60,160]);for(const[n,i]of[660,880,1100].entries())setTimeout(()=>this.som.bipe(i,.22,.14),n*150)}tela(t){Ts.classList.toggle("tela-menu",t==="menu"),Ts.classList.toggle("tela-corrida",t==="corrida")}async largar(){this.som.destravar(),this.pref.direcao==="inclinar"&&(this.entrada.centrar(),await this.entrada.ligarInclinacao()||(this.pref.direcao="manche",this.salvar(),this.hud.radio("O aparelho não liberou a inclinação. Usando o manche.","alerta",3.5))),pl&&this.telaCheia(),Ne("resultado").hidden=Ne("pausa").hidden=!0,this.montar(),this.tela("corrida"),this.estado="corrida",this.corrida.largar(),this.hud.radio(this.entrada.toque?"Manche para cima acelera, para baixo freia":"W acelera, S freia, A e D viram","",3.4);try{const t=navigator.wakeLock;this.bloqueio??=await t?.request("screen")??null}catch{}}async telaCheia(){try{document.fullscreenElement||await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation.lock?.("landscape")}catch{}}pausar(){this.estado==="corrida"&&(this.estado="pausa",Ne("pausa").hidden=!1,this.som.atualizar(this.corrida.jogador,this.corrida.carros,!1))}seguir(){this.estado==="pausa"&&(this.estado="corrida",Ne("pausa").hidden=!0,this.som.destravar(),this.antes=performance.now())}sair(){this.estado="menu",Ne("pausa").hidden=Ne("resultado").hidden=!0,this.montar(),this.tela("menu"),this.mostrarRecorde(),this.bloqueio?.release(),this.bloqueio=null}mostrarRecorde(){const t=cf(this.pref);Ne("recorde").textContent=Number.isFinite(t)?`Sua melhor volta no ${this.pref.dificuldade}, ${this.pref.tempo==="chuva"?"na chuva":"no seco"}: ${Cs(t)}`:""}salvar(){uc(io,this.pref),this.entrada.aplicar({direcao:this.pref.direcao,pedais:this.pref.pedais,tamanho:this.pref.tamanho}),this.som.definirMudo(this.pref.mudo),this.corrida&&this.usarDano(),document.querySelectorAll("[data-pref]").forEach(t=>{const e=String(this.pref[t.dataset.pref]);for(const n of t.children)n.setAttribute("aria-pressed",String(n.dataset.v===e))})}ligarMenu(){const t=Ne("dificuldade").querySelector(".pilulas"),e=()=>{for(const c of t.children)c.setAttribute("aria-pressed",String(c.textContent===this.pref.dificuldade));const[,s,a,o]=of.find(([c])=>c===this.pref.dificuldade);Ne("dificuldade-dica").textContent=`Rivais perto de ${this.pref.tempo==="chuva"?a:s}. ${o}`,this.mostrarRecorde()};for(const[s]of of){const a=Object.assign(document.createElement("button"),{type:"button",textContent:s});a.addEventListener("click",()=>{this.pref.dificuldade=s,uc(io,this.pref),e()}),t.append(a)}e(),document.querySelectorAll("[data-pref]").forEach(s=>{for(const a of s.dataset.op.split("|")){const[o,c]=a.split(":"),l=Object.assign(document.createElement("button"),{type:"button",textContent:c});l.dataset.v=o,l.addEventListener("click",()=>{const h=s.dataset.pref,f=this.pref.qualidade;this.pref[h]=o==="true"?!0:o==="false"?!1:h==="tamanho"?Number(o):o,this.salvar(),h==="tempo"&&this.estado==="menu"&&(this.montar(),e()),h==="qualidade"&&f!==this.pref.qualidade&&this.estado==="menu"&&location.reload()}),s.append(l)}}),this.salvar();const n=Ne("ajustes"),i=()=>{const s=document.querySelector('[data-pref="qualidade"]').closest(".linha");s.hidden=this.estado!=="menu",n.showModal()};Ne("abrir-ajustes").addEventListener("click",i),Ne("fechar-ajustes").addEventListener("click",()=>n.close()),Ne("correr").addEventListener("click",()=>void this.largar()),document.querySelectorAll("[data-menu]").forEach(s=>s.addEventListener("click",()=>{const a=s.dataset.menu;a==="seguir"?this.seguir():a==="recomecar"?this.largar():a==="sair"?this.sair():i()}))}acoes(){const t=this.corrida.jogador,e=t.v.drivetrain,n=Ne("ajustes").open;for(const i of this.entrada.consumir()){if(i==="pausa"){if(n)continue;this.estado==="corrida"?this.pausar():this.seguir();continue}if(i==="som"){this.pref.mudo=!this.pref.mudo,this.salvar();continue}if(i==="confirma"){!n&&this.estado==="menu"&&document.activeElement?.tagName!=="BUTTON"&&this.largar();continue}if(this.estado==="corrida"&&(i==="camera"&&(this.camera.vista=nc[(nc.indexOf(this.camera.vista)+1)%nc.length],this.camera.cortar()),!(t.chegada>=0)))if(i==="sobe"||i==="desce")e.auto=!1,e.requestShift(i==="sobe"?1:-1),ai(14);else if(i==="auto")e.auto=!0,e.gear<1&&(e.gear=1),ai(8);else if(i.startsWith("modo")){const s=i==="modo+"?(e.engine.mode+1)%3:Number(i.slice(4));s!==e.engine.mode&&(e.engine.mode=s,this.hud.radio(s===vr?"Ataque: motor cheio e bateria":s===ka?"Defesa: poupa e recarrega":"Moderado: ritmo de corrida","",1.4,!0),this.som.bipe(420+s*180,.08),ai(18))}else i==="drs"?t.drsAberto?this.corrida.abrirDrs(t,!1):this.corrida.podeDrs(t)?(this.corrida.abrirDrs(t,!0),this.som.bipe(1500,.07),ai(24)):this.hud.radio(t.drsLiberado?"A asa só abre na zona verde":"DRS: chegue a menos de 1 segundo do carro da frente","",2,!0):i==="voltar"&&this.corrida.fase==="corrida"&&this.resgatar()}}resgatar(){const t=this.corrida.jogador;if(!(t.conserto>0||t.chegada>=0)){if(this.pref.dano&&t.dano.total>af)this.corrida.parar(t),this.hud.radio("Segura aí, vamos arrumar o carro","",2,!0);else{if(t.v.speed>14)return;this.corrida.recolocar(t,0),t.dano.consertar(),this.frota.consertar(0)}t.v.drivetrain.gear=1,this.emRe=!1,this.frota.ler(),this.frota.guardar(),this.camera.cortar(),this.preso=0}}marchaRe(t,e){const n=this.corrida.jogador,i=n.v.drivetrain;if(this.corrida.fase!=="corrida"||(i.auto&&!this.emRe&&n.v.speed<1.2&&t.freio>.5&&t.acel<.1?(this.re+=e,this.re>.4&&(this.emRe=!0,i.requestShift(-1-i.gear))):this.emRe||(this.re=0),!this.emRe))return;const[s,a]=[t.acel,t.freio];t.acel=Math.min(.45,a*.45),t.freio=s,(s>.1&&n.v.forwardSpeed>-1||!i.auto)&&(this.emRe=!1,this.re=0,i.auto&&i.requestShift(1-i.gear),t.acel=s,t.freio=0)}engenheiro(t){const{corrida:e,hud:n}=this,i=e.jogador;if(e.fase!=="corrida"||e.tempo<6)return;const s=e.conselho(i);this.pedido=s===this.pedido.modo?{modo:s,ha:this.pedido.ha+t}:{modo:s,ha:0};const a=(l,h,f="")=>{this.avisos.has(l)||n.mudoHa<1.2||(this.avisos.add(l),n.radio(h,f))},o=i.v.drivetrain.engine.mode;if(this.pedido.ha>.7&&s!==o){const l=i.volta;s===vr&&e.intervalo(i,1)<1.1?a(`atk${l}${Math.floor(i.s/1400)}`,`${dl[2]} agora: dá para passar`,"alerta"):s===vr&&e.intervalo(i,-1)<.8?a(`def${l}${Math.floor(i.s/1400)}`,"Ataque: ele vem para cima","alerta"):s===ka&&a(`pou${l}`,i.bateria<.12?"Defesa: recarregue a bateria":"Defesa: falta combustível")}e.molhada&&a("molhada","Pista molhada: freie mais cedo e acelere com calma","alerta"),i.drsLiberado&&!i.drsAberto&&e.podeDrs(i)&&a(`drs${i.volta}${Math.floor(i.s/2e3)}`,"DRS liberado: abra a asa","verde"),Math.max(...i.v.corners.map(l=>(l.tire.surfaceMean-l.tireP.compound.tempOpt)/l.tireP.compound.tempWindow))>1.15&&a(`quente${i.volta}`,"Pneu quente: alivie nas curvas","alerta"),i.seco>=0&&a("seco","Sem combustível!","alerta")}compasso(t){t>this.vsync*.6&&t<this.vsync*1.5&&(this.vsync+=(t-this.vsync)*.02);const e=Math.max(1,Math.round(t/this.vsync))*this.vsync;if(Math.abs(t-e)>this.vsync*.35||t>60)return this.divida=0,t<this.vsync&&(this.vsync+=(t-this.vsync)*.1),t;this.divida+=t-e;const n=At(this.divida*.1,-.4,.4);return this.divida-=n,e+n}quadro(t){const e=t-this.antes;this.antes=t;const n=Math.min(.1,Math.max(0,this.compasso(e)/1e3));this.relogio+=n;const{corrida:i,frota:s,palco:a}=this,o=i.jogador;if(Ts.classList.toggle("toque",this.entrada.toque),this.acoes(),this.corrida!==i)return;if(this.estado==="corrida"||this.estado==="resultado"){const v=i.luzes,m=this.entrada.ler(n);this.marchaRe(m,n);const g=this.piloto||o.chegada>=0;for(this.piloto&&!o.ia&&(o.ia=new Pa(this.pista,this.corrida.mu,o.v,.8)),this.acumulado=Math.min(this.acumulado+n,.06);this.acumulado>=Ra;)this.acumulado-=Ra,s.guardar(),m.passo(Ra,o.v.speed,this.cmd),i.passo(g?null:this.cmd),s.ler();i.luzes!==v&&(this.cenario.luzes(i.luzes),i.luzes>0&&this.som.bipe(590,.18,.16)),this.hud.luzesLargada(i.luzes,i.fase==="luzes"),this.engenheiro(n),this.efeitos.atualizar(i.carros,a.camera.position.x,a.camera.position.z,n,y=>s.carros[y.indice].luz),this.choques(),this.preso=i.fase==="corrida"&&i.tempo>6&&!g&&o.conserto<=0&&o.v.speed<3?this.preso+n:0;const _=this.pref.dano&&o.dano.total>af&&o.chegada<0;if(Ne("resgate").hidden=_||this.preso<2.2,this.hud.dano(o,_&&i.fase==="corrida"&&!g,this.pref.dano),this.fimEm>0&&this.relogio>this.fimEm){this.fimEm=0,this.estado="resultado";const y=!this.piloto&&o.melhorVolta<cf(this.pref);y&&uc(Cd(this.pref),o.melhorVolta),this.hud.resultado(i,o,y),Ne("resultado").hidden=!1}}const l=s.carros[0],h=this.estado!=="menu";s.atualizar(ee(this.acumulado/Ra),this.estado==="pausa"?0:n,this.relogio,l,h&&this.camera.vista==="cockpit"),h?this.camera.seguir(l,this.estado==="pausa"?0:n,this.relogio,matchMedia("(prefers-reduced-motion: reduce)").matches):this.camera.passear(l,this.relogio);const f=this.pref.linha&&h&&o.chegada<0?this.guia:null;if(f&&o.dica>=0){const v=o.v.corners;f.grip=Math.min(1,(v[0].tire.treadFraction+v[2].tire.treadFraction)/2+.1),f.prever(o.dica)}this.efeitos.linha.atualizar(this.pista,o,f),h&&(this.hud.atualizar(i,o,n,this.pedido.modo,this.pedido.ha>.7&&i.fase==="corrida"),this.som.atualizar(o,i.carros,this.estado==="corrida",o.chegada>=0?.6:1)),a.borrao=h?ee((o.v.speed-52)/36):0;const u=a.camera.matrixWorld.elements;this.cenario.atualizar(a.camera,this.relogio,l.c.s,-u[8]*-l.c.v.fx+-u[10]*l.c.v.fz);const d=this.estado==="pausa"?0:n;we.uTempo.value=(we.uTempo.value+d)%600,this.raio.passo(d)&&h&&this.som.trovao(),this.chuva.atualizar(a.camera,d);const p=h&&this.camera.vista!=="perseguicao";a.gotas=we.uMolha.value*(p?this.camera.vista==="cockpit"?.3:.6:h?.1:.22),this.espelhar(1),a.render(this.relogio),a.medir(e)}}const fc=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),dS=new fS;dS.carregar().catch(Pd);
