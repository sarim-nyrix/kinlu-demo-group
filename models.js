// Every model here is real and runs in the browser on invented records.
const rng=s=>()=>(s=s*48271%2147483647)/2147483647;
const gauss=r=>{let u=0;for(let i=0;i<12;i++)u+=r();return u-6};
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length,sdv=a=>{const m=mean(a);return Math.sqrt(a.reduce((s,v)=>s+(v-m)**2,0)/a.length)||1};
const solve=(A,b)=>{const n=b.length;A=A.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];for(let j=0;j<n;j++)if(j!=i){const f=A[j][i]/A[i][i];for(let k=i;k<=n;k++)A[j][k]-=f*A[i][k]}}return A.map((r,i)=>r[n]/r[i])};

// ---------- 1. demand forecast: regression on three years of weekly sales ----------
const W0=Date.UTC(2024,0,1),WK=7*864e5,NOW=155,HZ=13;                         // week 155 starts Mon 21 Dec 2026
const RAM=[['2024-03-11','2024-04-09'],['2025-03-01','2025-03-29'],['2026-02-18','2026-03-19'],['2027-02-08','2027-03-09']].map(a=>a.map(Date.parse));
const share=(w,a,b)=>{let n=0;for(let d=0;d<7;d++){const t=W0+w*WK+d*864e5;if(t>=a&&t<=b)n++}return n/7};
const ramShare=w=>RAM.reduce((s,r)=>s+share(w,r[0],r[1]),0),preShare=w=>RAM.reduce((s,r)=>s+share(w,r[0]-21*864e5,r[0]-864e5),0),sumShare=w=>{const m=new Date(W0+w*WK).getUTCMonth();return m>=5&&m<=7?1:0};
const xrow=w=>[1,w/52,ramShare(w),preShare(w),sumShare(w)];
function fit5(ys,to){const A=Array.from({length:5},()=>Array(5).fill(0)),b=Array(5).fill(0);for(let w=0;w<to;w++){const x=xrow(w),y=Math.log(ys[w]);for(let i=0;i<5;i++){b[i]+=x[i]*y;for(let j=0;j<5;j++)A[i][j]+=x[i]*x[j]}}for(let i=0;i<5;i++)A[i][i]+=.02;const c=solve(A,b);let s=0;for(let w=0;w<to;w++)s+=(Math.log(ys[w])-xrow(w).reduce((q,v,i)=>q+v*c[i],0))**2;return{c,sd:Math.sqrt(s/(to-5)),f:w=>Math.exp(xrow(w).reduce((q,v,i)=>q+v*c[i],0))}}
PROD.forEach((p,i)=>{const r=rng(900+i*77);let ar=0;p.hist=Array.from({length:NOW},(_,w)=>{ar=ar*.45+gauss(r)*.055;const x=xrow(w);return Math.round(p.b/(1+p.g*3)*(1+p.g*x[1])*(1+p.r*x[2]+p.p*x[3]+p.su*x[4])*Math.exp(ar))});p.m=fit5(p.hist,NOW)});
// back-test on Ramadan 2026: learn only from earlier weeks, then compare with a simple eight-week average
const BT=(()=>{const a=109,b=116;let ek=0,es=0,t=0;const L=[];for(let w=a-6;w<b;w++)L.push({w,y:0,k:0,s:0});PROD.forEach(p=>{const m=fit5(p.hist,a),s=mean(p.hist.slice(a-8,a));for(let w=a;w<b;w++){ek+=Math.abs(m.f(w)-p.hist[w]);es+=Math.abs(s-p.hist[w]);t+=p.hist[w]}L.forEach(q=>{q.y+=p.hist[q.w];q.k+=m.f(q.w);q.s+=s})});return{k:ek/t*100,s:es/t*100,L,a}})();
// stock projection with a range from 300 simulated futures. o: {q, tr, promo}
function project(p,o={}){const d=[],inb=Array(HZ+1).fill(0);p.inb.forEach(([w,q])=>inb[w]+=q);if(o.q)inb[p.lead]+=o.q;if(o.tr)inb[1]+=o.tr;for(let h=0;h<=HZ;h++)d.push(p.m.f(NOW+h)*(1+(o.promo||0)/100));
 const run=(k,lost)=>{let s=p.st,L=0;const S=[];for(let h=0;h<=HZ;h++){s+=inb[h];const u=Math.min(s,d[h]*k(h));L+=d[h]*k(h)-u;s-=u;S.push(s)}return{S,L}};
 const mid=run(()=>1),r=rng(4242+p.i),out=Array(HZ+1).fill(0);let any=0;const lo=[];for(let n=0;n<300;n++){const lvl=gauss(r)*p.m.sd*.8,q=run(()=>Math.exp(lvl+gauss(r)*p.m.sd*.7));let hit=0;q.S.forEach((v,h)=>{if(v<=0){out[h]++;hit=1}});any+=hit;lo.push(q.L)}
 const exp=p.life<=HZ?Math.max(0,mid.S[p.life]):0,first=mid.S.findIndex(v=>v<=0);return{d,inb,S:mid.S,lost:mid.L,risk:any/300,out:out.map(v=>v/300),exp,first,aed:mid.L*p.mg}}

// ---------- 2. collections: logistic model trained on 900 past accounts, tested on 400 later ones ----------
const FE=[['od','Days late last time','pay',v=>v+' days'],['dr','Payments drifting later','pay',v=>v>.4?'yes':v>0?'slightly':'no'],['br','Broken promises to pay','pay',v=>v],['pt','Part payments','pay',v=>v],['tn','Years as a customer','pay',v=>v],
 ['ak','Asked to move the date on a call','talk',v=>v?'yes':'no'],['un','Did not answer three times','talk',v=>v?'yes':'no'],['ds','Disputes an amount','talk',v=>v?'yes':'no'],
 ['ws','Days the car has been in the workshop','shop',v=>v?v+' days':'not in workshop']];
const FSET=[['Payment records only',['pay']],['Add what callers say',['pay','talk']],['Add workshop status',['pay','talk','shop']]];
const ACC=(()=>{const r=rng(7717),o=[];for(let i=0;i<1420;i++){const f={od:Math.floor(-Math.log(1-r()*.99)*6),dr:+Math.max(-1,Math.min(1,gauss(r)*.5)).toFixed(1),br:r()<.72?0:r()<.7?1:2,pt:r()<.8?0:1,tn:1+Math.floor(r()*5),ws:r()<.17?3+Math.floor(r()*22):0};const hid=gauss(r)*.8;f.ak=+(r()<.08+.16*(f.ws>0)+.14*(hid>.5));f.un=+(r()<.07+.18*(hid>.7));f.ds=+(r()<.05+.07*(f.ws>8));
  const z=-3.55+.085*f.od+.9*f.dr+.85*f.br+.7*f.pt-.12*f.tn+1.25*f.ak+1.35*f.un+.75*f.ds+.115*f.ws+.55*hid;f.y=+(r()<1/(1+Math.exp(-z)));f.bal=Math.round((22+r()*r()*180)*10)/10;f.id=1000+i;o.push(f)}return o})();
const TR=ACC.slice(0,900),TE=ACC.slice(900,1300),OPEN=ACC.slice(1300);
function trainC(set){const K=FE.filter(a=>FSET[set][1].includes(a[2])).map(a=>a[0]),mu={},sd={};K.forEach(k=>{const v=TR.map(f=>f[k]);mu[k]=mean(v);sd[k]=sdv(v)});const X=TR.map(f=>K.map(k=>(f[k]-mu[k])/sd[k])),w=K.map(()=>0);let b=-1.5;
 for(let it=0;it<400;it++){const g=K.map(()=>0);let gb=0;X.forEach((x,i)=>{let z=b;for(let j=0;j<w.length;j++)z+=w[j]*x[j];const e=1/(1+Math.exp(-z))-TR[i].y;gb+=e;for(let j=0;j<w.length;j++)g[j]+=e*x[j]});b-=1.2*gb/900;for(let j=0;j<w.length;j++)w[j]-=1.2*(g[j]/900+.004*w[j])}
 const parts=f=>K.map((k,j)=>({k,v:w[j]*(f[k]-mu[k])/sd[k]})),risk=f=>1/(1+Math.exp(-(b+parts(f).reduce((s,p)=>s+p.v,0))));return{K,w:Object.fromEntries(K.map((k,j)=>[k,w[j]])),parts,risk,rank:TE.slice().sort((a,b)=>risk(b)-risk(a))}}
const CM=[0,1,2].map(trainC),RULE=TE.slice().sort((a,b)=>b.od-a.od||b.bal-a.bal),hits=(L,k)=>L.slice(0,k).filter(f=>f.y).length;

// ---------- 3. service notes: word weights (TF-IDF) and k-means, with no labels given ----------
const CASES=(()=>{const r=rng(3301),o=[],n=[27,24,18,21,14];n.forEach((c,t)=>{const seen=new Set();for(let i=0;i<c;i++){let x,g=0;do{x=NOTE[t][1].map(a=>a[Math.floor(r()*a.length)]).join(' ')}while(seen.has(x)&&g++<30);seen.add(x);const isAr=i%6==2;o.push({t,x:isAr?NOTE[t][3]:x+'.',ar:isAr?NOTE[t][2]:''})}});for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o.map((c,i)=>({...c,i,day:Math.floor(i/o.length*56)}))})();
const STOP=new Set('for the a an to in on it is was of and not no from by with at i me my has had have since after before could them they again back when customer car two be who about desk front'.split(' '));
const KM=(()=>{const tok=s=>s.toLowerCase().replace(/[^a-z ]/g,'').split(' ').filter(w=>w.length>2&&!STOP.has(w)),T=CASES.map(c=>tok(c.x)),df={};T.forEach(t=>new Set(t).forEach(w=>df[w]=(df[w]||0)+1));const V=Object.keys(df).filter(w=>df[w]>1),ix=Object.fromEntries(V.map((w,i)=>[w,i]));
 const X=T.map(t=>{const v=Array(V.length).fill(0);t.forEach(w=>{if(w in ix)v[ix[w]]+=Math.log(CASES.length/df[w])});const n=Math.hypot(...v)||1;return v.map(a=>a/n)}),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 let best=null;for(let rs=0;rs<14;rs++){const r=rng(11+rs*97);let C=[X[Math.floor(r()*X.length)]];while(C.length<5){const d=X.map(x=>1-Math.max(...C.map(c=>dot(x,c))));let u=r()*d.reduce((s,v)=>s+v,0),i=0;while((u-=d[i])>0&&i<d.length-1)i++;C.push(X[i])}
  let L=[];for(let it=0;it<25;it++){L=X.map(x=>{let m=-1,k=0;C.forEach((c,j)=>{const s=dot(x,c);if(s>m){m=s;k=j}});return k});C=C.map((c,k)=>{const M=X.filter((_,i)=>L[i]==k);if(!M.length)return c;const v=c.map((_,j)=>M.reduce((s,x)=>s+x[j],0)),n=Math.hypot(...v)||1;return v.map(a=>a/n)})}
  const sc=X.reduce((s,x,i)=>s+dot(x,C[L[i]]),0);if(!best||sc>best.sc)best={sc,L,C}}
 const G=[0,1,2,3,4].map(k=>{const M=CASES.filter((_,i)=>best.L[i]==k),cnt=[0,0,0,0,0];M.forEach(c=>cnt[c.t]++);const t=cnt.indexOf(Math.max(...cnt));return{k,c:best.C[k],M,t,ok:cnt[t],words:best.C[k].map((v,i)=>[v,V[i]]).sort((a,b)=>b[0]-a[0]).slice(0,5).map(a=>a[1])}}).sort((a,b)=>b.M.length-a.M.length);
 G.forEach((g,i)=>{g.k=i;g.M.forEach(c=>c.k=i)});const cls=q=>{const v=Array(V.length).fill(0);tok(q).forEach(w=>{if(w in ix)v[ix[w]]+=Math.log(CASES.length/df[w])});const s=G.map(g=>dot(v,g.c));return s.indexOf(Math.max(...s))};return{G,cls,ok:G.reduce((s,g)=>s+g.ok,0)}})();

// ---------- 4. early signals: search every pair and every delay, then re-test on later weeks ----------
const SER=[['med','Packaging lead time'],['juicef','Juice filling behind plan'],['gi','Juice missing from orders'],['pharm','Pharmacy flu questions'],['labs','Rapid test orders'],['homec','Hand-hygiene orders'],['motors','Cars waiting for parts'],['lease','Lease cars off the road'],['fin','Late instalments'],['elec','Contractor paying late'],['mande','Site work slowing'],['are','Unit handovers late'],['sg','Appliance repair calls'],['sitem','Field crews idle']];
const PLANT=[[0,1,2,.86],[1,2,2,.84],[3,4,2,.87],[4,5,2,.80],[6,7,2,.86],[7,8,3,.80],[9,10,4,.82],[10,11,4,.80]]; // leader, follower, weeks, strength
const NT=117,LMAX=8,CUTW=78;
const X4=(()=>{const r=rng(60617),S=SER.map(()=>[]),par=SER.map((_,i)=>PLANT.find(p=>p[1]==i)),nz=SER.map(()=>Array.from({length:NT},()=>gauss(r)));for(let i=0;i<SER.length;i++)for(let t=0;t<NT;t++){const p=par[i];S[i][t]=p?(t>=p[2]?p[3]*S[p[0]][t-p[2]]:0)+Math.sqrt(1-p[3]**2)*nz[i][t]:(t?.55*S[i][t-1]:0)+.835*nz[i][t]}return S})();
const corr=(a,b,l,f,t)=>{let n=0,sa=0,sb=0,aa=0,bb=0,ab=0;for(let i=Math.max(f,l);i<t;i++){const x=a[i-l],y=b[i];n++;sa+=x;sb+=y;aa+=x*x;bb+=y*y;ab+=x*y}return(ab/n-sa*sb/n/n)/Math.sqrt((aa/n-(sa/n)**2)*(bb/n-(sb/n)**2))};
const LL=(()=>{let n=0;const A=[];for(let i=0;i<SER.length;i++)for(let j=0;j<SER.length;j++){if(i==j)continue;let b={r:0,l:0};for(let l=1;l<=LMAX;l++){n++;const r=corr(X4[i],X4[j],l,0,CUTW);if(r>b.r)b={r,l}}A.push({i,j,...b,r2:b.l?corr(X4[i],X4[j],b.l,CUTW,NT):0})}const P=A.filter(a=>a.r>.4);P.forEach(p=>p.ok=p.r2>.4);
 // a link explained by two shorter surviving links is marked as passing through the middle one
 P.forEach(p=>{p.via=null;P.forEach(a=>{if(a.ok&&a.i==p.i&&a.j!=p.j)P.forEach(b=>{if(b.ok&&b.i==a.j&&b.j==p.j&&Math.abs(a.l+b.l-p.l)<=1&&a.r>p.r&&b.r>p.r)p.via=a.j})})});return{n,A,P,ok:P.filter(p=>p.ok&&p.via==null)}})();

// ---------- 5. shared customers: combine small delays into one test (Stouffer) ----------
const phi=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?p:1-p};
CUST.forEach(c=>{c.l.forEach(l=>l.z=l.late/l.sp);c.z=c.l.reduce((s,l)=>s+l.z,0)/Math.sqrt(c.l.length);c.p=phi(c.z);c.m=c.l.reduce((s,l)=>s+l.m,0);c.mz=Math.max(...c.l.map(l=>l.z))});
const ALONE=1.96,TOGETHER=2.5;

// ---------- 6. each company against its own normal: 26 weeks of history, 13 weeks shown ----------
const MET=[['s','Stock cover','weeks'],['c','Days to get paid','days'],['v','Repeat or late service','%'],['k','Customer contacts','a week']];
const HASM={auto:'cvk',cons:'sck',eng:'cv',health:'scvk',care:'sc',retail:'scvk',real:'cv'},BASE={auto:{c:24,v:9,k:900},cons:{s:7,c:52,k:260},eng:{c:104,v:12},health:{s:9,c:78,v:6,k:1400},care:{s:6,c:61},retail:{s:8,c:33,v:11,k:700},real:{c:118,v:14}};
const KPI={};Object.keys(CO).forEach((id,q)=>{const se=CO[id][2],r=rng(1200+q*313);KPI[id]={};for(const m of HASM[se]){const b=BASE[se][m]*(.8+r()*.4),sd=b*.06,bad=m=='s'?-1:1;let ar=0;const v=Array.from({length:39},()=>{ar=ar*.3+Math.max(-1.6,Math.min(1.6,gauss(r)))*.9;return b+ar*sd});
 EV.filter(e=>e.co==id&&(e.st||e.sv>1)).forEach(e=>{const t={s:'s',c:'c',v:'v',p:HASM[se].includes('s')?'s':'v',o:HASM[se].includes('k')?'k':'s'}[e.ty];if(t==m){const w=26+Math.floor(e.d/7);for(let i=w;i<39;i++)v[i]+=bad*sd*e.sv*1.0*Math.exp(-(i-w)/7)}});
 const h=v.slice(0,26),mu=mean(h),s=sdv(h);KPI[id][m]={v,mu,s,z:v.map(x=>(x-mu)/s*bad)}}});
const worst=(id,w,m)=>{const K=m?[m].filter(k=>KPI[id][k]):Object.keys(KPI[id]);return K.length?Math.max(...K.map(k=>KPI[id][k].z[26+w])):null};

// ---------- 7. attention: the best set of decisions for the hours available (exact knapsack) ----------
const pick=(D,H)=>{const n=D.length;let b={v:-1,s:[]};for(let m=0;m<1<<n;m++){let h=0,v=0;for(let i=0;i<n;i++)if(m>>i&1){h+=D[i].h;v+=D[i].aed*D[i].cf}if(h<=H&&v>b.v)b={v,h,s:D.filter((_,i)=>m>>i&1).map(d=>d.k)}}return b};
