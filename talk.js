// ---------- conversations: what customers say, the signals KINLU hears, and the predictions they move ----------
// Every conversation is invented. Lines: [speaker, Arabic or '', English, signal heard or '']
const TALK=[
 {co:'fin',ch:'call',who:'Account holder',per:1,pred:'pay',go:'collections',dec:'repair',next:'Ask Group Motors for a repair date before any payment reminder.',l:[
  ['a','مرحباً، معك فريق خدمة العملاء. كيف أساعدك؟','Hello, this is customer service. How can I help you?',''],
  ['c','عندي قسط مستحق الأسبوع القادم وأريد تأجيله.','I have an instalment due next week and I want to move it.','Asks to move the payment date'],
  ['a','هل يمكن أن أعرف السبب؟','May I ask the reason?',''],
  ['c','سيارتي في الورشة منذ ثلاثة أسابيع. كيف أدفع وأنا لا أستخدمها؟','My car has been in the workshop for three weeks. How can I pay when I am not using it?','Car in the workshop for 21 days'],
  ['c','كل مرة يقولون لي القطعة لم تصل.','Every time they tell me the part has not arrived.','Waiting for a part'],
  ['a','أفهمك. سأطلب من فريق الصيانة موعداً واضحاً ثم نراجع موعد القسط.','I understand. I will ask the repair team for a clear date, then we can review the instalment date.','']]},
 {co:'motors',ch:'chat',who:'Car owner',per:1,pred:'srv',go:'service',dec:'parts',note:'Third visit, same warning light on again after repair',next:'Book a senior technician to check it before handover.',l:[
  ['c','هذه المرة الثالثة التي أعود فيها بسبب نفس إشارة التحذير.','This is the third time I have come back for the same warning light.','Third visit for one fault'],
  ['a','نعتذر عن ذلك. متى ظهرت الإشارة آخر مرة؟','We are sorry about that. When did the light last appear?',''],
  ['c','بعد يومين من استلام السيارة.','Two days after I collected the car.','Back within two days'],
  ['c','إذا تكرر الأمر سأذهب إلى ورشة أخرى.','If it happens again I will go to another workshop.','May leave for another workshop'],
  ['a','سيفحصها فني أول هذه المرة قبل التسليم.','A senior technician will check it this time before handover.','']]},
 {co:'pharm',ch:'call',who:'Pharmacy caller',per:1,pred:'ear',go:'early',pair:'3,4',dec:'flu',next:'Tell Lab Supply to bring its rapid test order forward.',l:[
  ['c','هل يتوفر لديكم فحص الإنفلونزا المنزلي؟','Do you have the home flu test?','Asks for a flu test'],
  ['a','نفد من هذا الفرع اليوم. سأبحث لك في الفروع القريبة.','This branch sold out today. I will look in the branches near you.','Sold out in one branch'],
  ['c','سألت في فرعين قبلكم ولم أجده.','I asked in two branches before you and could not find it.','Third branch without stock'],
  ['a','وجدته في فرع قريب، وسأحجزه باسمك.','I found it in a nearby branch and will hold it for you.','']]},
 {co:'best',ch:'call',who:'Jeddah trader',per:0,pred:'stk',go:'stock',dec:'juice',next:'Count Saudi demand in the juice order due by 4 January.',l:[
  ['c','نريد تأمين كمية العصير قبل رمضان، متى يمكنكم التسليم؟','We want to secure our juice before Ramadan. When can you deliver?','Wants Ramadan stock early'],
  ['a','كم الكمية التي تحتاجونها هذا العام؟','How much do you need this year?',''],
  ['c','أكثر من العام الماضي بثلاثين بالمئة.','Thirty percent more than last year.','30% more than last year'],
  ['c','إذا تأخرتم سنشتري من مورد آخر.','If you are late we will buy from another supplier.','May buy elsewhere'],
  ['a','سأؤكد لكم موعد التسليم اليوم.','I will confirm the delivery date today.','']]},
 {co:'elec',ch:'mail',who:"Contractor's buyer",per:0,pred:'shr',go:'shared',dec:'credit',next:'Raise it with the other three companies before agreeing.',l:[
  ['c','نرجو الموافقة على سداد الفاتورة على دفعتين بسبب تأخر الدفعات من المالك.','Please approve paying the invoice in two parts, because the owner is paying us late.','Asks to pay in two parts'],
  ['c','كما نرجو الاستمرار في التوريد خلال هذه الفترة.','We also ask you to keep supplying during this period.','Wants more goods while owing']]},
 {co:'motors',ch:'call',who:'Car owner',per:1,pred:'srv',go:'service',dec:'parts',note:'Customer waiting for brake sensor part, no arrival date for part',next:'Give an arrival date for the part, or offer a replacement car.',l:[
  ['c','','I dropped my car off two weeks ago. You are waiting for a brake sensor part.','Waiting two weeks for a part'],
  ['a','','Let me check. The part is on order from the warehouse.',''],
  ['c','','That is what I was told last week. Is there an arrival date for the part?','No arrival date given'],
  ['a','','I do not have one yet. I will call you today, even if there is no news.','']]},
 {co:'sg',ch:'call',who:'Home customer',per:1,pred:'',go:'companies',next:'Nothing to raise. The local team solved it.',l:[
  ['c','','The washing machine engineer was due this morning. Is he still coming?',''],
  ['a','','Yes, he is 20 minutes away. I am sorry for the wait.',''],
  ['c','','That is fine, thank you.','']]},
 {co:'hear',ch:'chat',who:'Parent',per:1,pred:'',go:'companies',next:'Nothing to raise. The appointment is booked.',l:[
  ['c','هل يمكن حجز فحص سمع لابني يوم الأحد؟','Can I book a hearing test for my son on Sunday?',''],
  ['a','نعم، الساعة العاشرة صباحاً متاحة.','Yes, 10 in the morning is free.',''],
  ['c','ممتاز، شكراً لكم.','Excellent, thank you.','']]}];
const PRD={pay:['Payment risk','#D6432F'],srv:['Service causes','#2F62D9'],ear:['Early signals','#0B8577'],stk:['Stock forecast','#D97706'],shr:['Shared customers','#B23A86']};
const CHN={call:['Phone call','<path d="M6 3h4l1.500 5-2.500 1.500a12 12 0 0 0 5.500 5.500L16 12.500l5 1.500v4a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3z"/>'],chat:['WhatsApp','<path d="M4 20l1.500-4.500A8.500 8.500 0 1 1 9 19z"/>'],mail:['Email','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>']};
const PACE=2100,TK={s:TALK.map((_,i)=>-i*1600),k:'',flow:[]};
S.tk=0;S.ten=0;S.gv=0;
const said=(i,ms)=>Math.min(TALK[i].l.length,1+Math.floor(Math.max(0,ms-TK.s[i])/PACE));
const heard=(c,n)=>c.l.slice(0,n).map(l=>l[3]).filter(Boolean);
// the finance call is scored by the same trained model as the Payments screen
const callRisk=n=>CM[2].risk({od:6,dr:.2,br:0,pt:0,tn:3,un:0,ds:0,ak:n>1?1:0,ws:n>3?21:0});
function effect(c,n){const P=v=>Math.round(v*100)+'%',H=heard(c,n).length;
 if(!c.pred)return`<div class="box"><h3>No prediction changes</h3><p>KINLU stays quiet. Most conversations are like this one.</p></div>`;
 if(!H)return'<div class="box"><p>Listening. Nothing to report yet.</p></div>';
 if(c.pred=='pay'){const a=callRisk(1),b=callRisk(n);return`<div class="chg"><span>${P(a)}</span><i>to</i><b>${P(b)}</b></div><p>Chance of missing the next instalment, scored by the payment model as the call goes on.</p>`}
 if(c.pred=='srv'){const g=KM.G[KM.cls(c.note)];return`<div class="chg"><b>${NOTE[g.t][0]}</b></div><p>KINLU matched this conversation to one of the five causes. It joins ${g.M.length} sample notes with the same problem.</p>`}
 if(c.pred=='ear'){const l=LL.ok.find(a=>a.i==3&&a.j==4);return`<div class="chg"><b>${plur(l.l,'week')} of warning</b></div><p>Pharmacy questions like this one rise before rapid test orders do.</p>`}
 if(c.pred=='stk'){const a=project(PROD[0]).lost,b=project(PROD[0],{promo:10}).lost;return`<div class="chg"><span>${nf(a)}</span><i>to</i><b>${nf(n>2?b:a)}</b></div><p>Cartons of juice short through Ramadan, if traders like this lift total demand by 10%.</p>`}
 return`<div class="chg"><b>4 companies affected</b></div><p>The same customer is also slowing with M&E Contracting, Cooling Supply and Earthing Works. This email supports the group alarm.</p>`}
function drawTalk(ms){const i=S.tk,c=TALK[i],n=said(i,ms),key=[i,n,S.ten,S.gv,TALK.map((_,q)=>said(q,ms)).join('')].join();if(TK.k==key)return;const fresh=TK.k.split(',')[1]!=n;TK.k=key;
 const f=document.activeElement&&document.activeElement.closest?document.activeElement.closest('[data-tk]'):null,fi=f&&f.dataset.tk;
 $('#tl').innerHTML=TALK.map((q,j)=>{const m=said(j,ms),H=heard(q,m).length,on=m<q.l.length;return`<button data-tk="${j}" class="${j==i?'on':''}" aria-pressed="${j==i}"><svg viewBox="0 0 24 24" aria-hidden="true">${CHN[q.ch][1]}</svg><span><b>${nm(q.co)}</b><small>${CHN[q.ch][0]}, ${on?'live now':'finished'}</small></span><em class="${H?'h':''}">${H?plur(H,'signal'):on?'Listening':'Routine'}</em></button>`}).join('');if(fi!=null)$(`[data-tk="${fi}"]`).focus();
 const hide=S.gv&&c.per,hasAr=c.l.some(l=>l[1]);
 $('#tm2').innerHTML=`<div class="th"><div><h2>${nm(c.co)}</h2><p class="s">${CHN[c.ch][0]} with ${/^A/.test(c.who)?'an':'a'} ${c.who[0].toLowerCase()+c.who.slice(1)}</p></div><div class="row">${hasAr&&!hide?`<button data-ten aria-pressed="${!!S.ten}">${S.ten?'Hide English':'Translate to English'}</button>`:''}<button data-rp>Replay</button></div></div>
 ${c.ch=='call'&&n<c.l.length?`<div class="wv" aria-hidden="true">${Array.from({length:46},(_,q)=>`<i style="animation-delay:-${(q*.37%1.1).toFixed(2)}s;height:${30+(q*53)%70}%"></i>`).join('')}</div>`:''}
 ${hide?`<div class="hid"><h3>The words stay at ${nm(c.co)}</h3><p>This is a personal customer. The group office sees the signal and the trend, never the recording, the name or the full message.</p></div>`:`<div class="tr2">${c.l.slice(0,n).map((l,q)=>`<div class="ln ${l[0]=='a'?'ag':''} ${q==n-1&&fresh?'nw':''} ${l[3]?'hit':''}"><small>${l[0]=='a'?'Our team':c.who}</small>${l[1]?`<p lang="ar">${esc(l[1])}</p>${S.ten?`<p class="en2">${esc(l[2])}</p>`:''}`:`<p>${esc(l[2])}</p>`}${l[3]?`<span class="sg">${l[3]}</span>`:''}</div>`).join('')}${n<c.l.length?'<div class="dots" aria-label="Still talking"><i></i><i></i><i></i></div>':''}</div>`}`;
 const box=$('#tm2 .tr2');if(box)box.scrollTop=box.scrollHeight;
 const H=heard(c,n);$('#tr').innerHTML=`<h2>What KINLU hears</h2>${H.map(h=>`<div class="hr"><i class="dot" style="background:${PRD[c.pred][1]}"></i>${h}</div>`).join('')||`<p class="s" style="margin-bottom:12px">${n<c.l.length?'Listening for signals.':'No warning signs in this conversation.'}</p>`}<h2 style="margin-top:16px">${c.pred?'Moves: '+PRD[c.pred][0].toLowerCase():'What changes'}</h2>${effect(c,n)}${n==c.l.length?`<h3 style="margin-top:14px">Suggested next step</h3><p>${c.next}</p>${c.pred?`<div class="row" style="margin-top:12px"><button class="pri" data-dec="${c.dec}">Open decision</button><button ${c.pair?`data-pair="${c.pair}"`:`data-go="${c.go}"`}>See the prediction</button></div>`:''}`:''}`;
 const tot=TALK.reduce((s,q,j)=>s+heard(q,said(j,ms)).length,0),mv=TALK.filter((q,j)=>q.pred&&heard(q,said(j,ms)).length).length;$('#kh').textContent=`${TALK.length} conversations, ${plur(tot,'signal')}, ${plur(mv,'prediction update')}`;
 $$('[data-gv]').forEach(b=>{b.classList.toggle('on',b.dataset.gv==S.gv);b.setAttribute('aria-pressed',b.dataset.gv==S.gv)})}
// conversations to signals to predictions
function tflow(ms){const[x,w,h]=fit($('#tf')),nar=w<620,A=[nar?100:w*.17,w*.5,w-(nar?92:w*.19)],T=34,sg=[];TALK.forEach((c,i)=>{const n=said(i,ms);c.l.forEach((l,q)=>{if(l[3])sg.push({i,t:l[3],on:q<n,p:c.pred})})});const yc=i=>T+(h-T-16)*(i+.5)/TALK.length,ys=j=>T+(h-T-16)*(j+.5)/sg.length,K=Object.keys(PRD),yp=k=>T+(h-T-16)*(K.indexOf(k)+.5)/K.length;x.textBaseline='middle';
 x.font=F(13.5,600);x.fillStyle='#5A607C';x.textAlign='right';x.fillText('Conversation',A[0],12);x.textAlign='center';x.fillText('Signal heard',A[1],12);x.textAlign='left';x.fillText(nar?'Prediction':'Prediction it moves',A[2],12);
 const cv=(a,b,c,d,col,lw,al)=>{const m=(a+c)/2;x.globalAlpha=al;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(a,b);x.bezierCurveTo(m,b,m,d,c,d);x.stroke();x.globalAlpha=1},dot=(a,b,c,d,t,col)=>{x.fillStyle=col;x.beginPath();x.arc(a+(c-a)*(1.5*t-1.5*t*t+t**3),b+(d-b)*(3*t*t-2*t**3),3.5,0,7);x.fill()};
 const sw=nar?0:Math.min(132,w*.13);sg.forEach((s,j)=>{const sel=s.i==S.tk,col=PRD[s.p][1],a=s.on?(sel?.95:.32):.08,lw=sel?3:2;cv(A[0]+10,yc(s.i),A[1]-sw-(nar?6:0),ys(j),col,lw,a);cv(A[1]+sw+(nar?6:0),ys(j),A[2]-10,yp(s.p),col,lw,a);if(s.on&&!still){const t=((ms/2600+j*.31)%2);t<1?dot(A[0]+10,yc(s.i),A[1]-sw,ys(j),t,col):dot(A[1]+sw,ys(j),A[2]-10,yp(s.p),t-1,col)}
  if(nar){x.fillStyle=col;x.globalAlpha=s.on?1:.2;x.beginPath();x.arc(A[1],ys(j),sel?6:4,0,7);x.fill();x.globalAlpha=1}else{x.textAlign='center';x.font=F(13,sel?600:500);x.globalAlpha=s.on?1:.28;x.fillStyle=sel?col:'#141B3A';x.fillText(s.t,A[1],ys(j));x.globalAlpha=1}});
 TALK.forEach((c,i)=>{const sel=i==S.tk;x.fillStyle=c.pred?PRD[c.pred][1]:'#9A93BE';x.beginPath();x.arc(A[0]+6,yc(i),sel?7:5,0,7);x.fill();x.textAlign='right';x.font=F(nar?12.5:14,sel?700:500);x.fillStyle='#141B3A';x.fillText(nm(c.co),A[0]-8,yc(i))});
 K.forEach(k=>{const n=sg.filter(s=>s.p==k&&s.on).length;x.fillStyle=PRD[k][1];x.beginPath();x.arc(A[2]-4,yp(k),7+n,0,7);x.fill();x.textAlign='left';x.font=F(nar?12.5:14,600);x.fillStyle='#141B3A';const W=PRD[k][0].split(' ');if(nar){x.fillText(W[0],A[2]+14,yp(k)-8);x.fillText(W[1],A[2]+14,yp(k)+8)}else x.fillText(PRD[k][0],A[2]+18,yp(k))});x.textAlign='left'}
$('#tf').onclick=e=>{const b=$('#tf').getBoundingClientRect(),i=Math.floor((e.clientY-b.top-34)/(b.height-50)*TALK.length);if(e.clientX-b.left<b.width*.4&&TALK[i])pickTalk(i)};
const pickTalk=(i,re)=>{S.tk=i;if(re)TK.s[i]=performance.now();TK.k='';if(still)DRAW.talk()};
ANIM.talk=ms=>{drawTalk(ms);tflow(ms)};
DRAW.talk=()=>{const t=performance.now();if(!TK.go){TK.go=1;TK.s=TALK.map((_,i)=>t-i*1700)}TK.k='';drawTalk(still?t+9e5:t);tflow(still?t+9e5:t)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||S.v!='talk')return;const d=b.dataset;if(d.tk!=null)pickTalk(+d.tk);else if('ten'in d){S.ten^=1;TK.k='';if(still)DRAW.talk()}else if('rp'in d)pickTalk(S.tk,1);else if(d.gv!=null){S.gv=+d.gv;TK.k='';if(still)DRAW.talk()}});
