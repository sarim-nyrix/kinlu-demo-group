// A fictional group. Every company, link, number, event, customer and conversation is invented for this simulator.
const SEC={
 auto:{n:'Automotive',c:'#8FB3FF',d:'#2F62D9'},cons:{n:'Consumer',c:'#FFC46B',d:'#C26A00'},eng:{n:'Engineering',c:'#9BE08A',d:'#3C8A22'},health:{n:'Healthcare',c:'#6FE0D0',d:'#0B8577'},
 care:{n:'Home and personal care',c:'#F7A6D4',d:'#C2418C'},retail:{n:'Retail and home products',c:'#C9B8FF',d:'#6B4FD8'},real:{n:'Real estate',c:'#F0E08A',d:'#8A7200'}};
// id: [name, short name, sector, what it does, place, lat, lon]
const CO={
 motors:['Group Motors','Group Motors','auto','Car importer: sales, service and parts','Dubai',25.2,55.3],
 fin:['Motors Finance','Motors Finance','auto','Shariah-compliant vehicle finance','Dubai',25.2,55.3],
 lease:['Motors Leasing','Motors Leasing','auto','Vehicle leasing','Dubai',25.2,55.3],
 gi:['Consumer Goods','Consumer Goods','cons','Consumer goods distribution across the UAE','Dubai',25.2,55.3],
 frozen:['Frozen Foods','Frozen Foods','cons','Halal frozen food factory','Sharjah',25.35,55.42],
 snacks:['Snack Foods','Snack Foods','cons','Biscuit and wafer factory','Sharjah',25.35,55.42],
 juicef:['Juice Factory','Juice Factory','cons','Juice and soft drink factory, exporter','Sharjah',25.35,55.42],
 best:['Jeddah Trading','Jeddah Trading','cons','Consumer goods distribution','Jeddah',21.5,39.2],
 mal:['Riyadh Trading','Riyadh Trading','cons','Consumer goods distribution','Riyadh',24.7,46.7],
 mande:['M&E Contracting','M&E Contracting','eng','Electrical and mechanical contracting','Sharjah',25.35,55.42],
 survq:['Survey Equipment','Survey Equipment','eng','Surveying and mapping equipment','UAE',24.9,55.1],
 chem:['Field Chemicals','Field Chemicals','eng','Oil, gas and water-treatment chemicals','UAE',24.9,55.1],
 elec:['Electrical Supply','Electrical Supply','eng','Electrical products and services','UAE',24.9,55.1],
 sitem:['Monitoring','Monitoring','eng','Geomatics and structural monitoring','UAE',24.9,55.1],
 cool:['Cooling Supply','Cooling Supply','eng','Refrigerants and cooling equipment','Dubai',25.2,55.3],
 earth:['Earthing Works','Earthing Works','eng','Earthing and lightning protection factory','Manchester',53.48,-2.24],
 survs:['Survey Sales','Survey Sales','eng','Surveying equipment sales and service','Abu Dhabi',24.45,54.4],
 pharm:['Pharmacies','Pharmacies','health','Pharmacy, distribution and medical equipment','Dubai',25.2,55.3],
 hear:['Hearing Care','Hearing Care','health','Hearing care','UAE',24.9,55.1],
 mobil:['Mobility Care','Mobility Care','health','Prosthetics and orthotics','Dubai',25.2,55.3],
 labs:['Lab Supply','Lab Supply','health','Laboratory and diagnostic products','UAE',24.9,55.1],
 homec:['Home Care','Home Care','care','Personal and home care manufacturer','UAE',24.9,55.1],
 homee:['Home Care Egypt','Home Care Egypt','care','Personal and home care manufacturer','Egypt',30.05,31.2],
 col:['Aerosol Filling','Aerosol Filling','care','Aerosol filling','Sharjah',25.35,55.42],
 med:['Print Works','Print Works','care','Printing and packaging factory','Sharjah',25.35,55.42],
 eltrd:['Electronics Trading','Electronics Trading','retail','Consumer electronics distribution','Dubai',25.2,55.3],
 smart:['Smart Home','Smart Home','retail','Connected home and health devices','Dubai',25.2,55.3],
 sg:['Home Appliances','Home Appliances','retail','Home appliances','Dubai',25.2,55.3],
 sgo:['Appliances Oman','Appliances Oman','retail','Home appliances','Muscat',23.6,58.4],
 stores:['Electronics Stores','Electronics Stores','retail','Electronics stores','Dubai',25.2,55.3],
 are:['Group Real Estate','Group Real Estate','real','Property development and leasing','Sharjah',25.35,55.42],
 design:['Design Office','Design Office','real','Architecture and engineering design','Sharjah',25.35,55.42],
 build:['Building Works','Building Works','real','Civil construction','UAE',24.9,55.1]};
// p: known link. a: assumed link, to be checked in a pilot.
const LINK=[['motors','fin','p'],['motors','lease','p'],['juicef','gi','p'],['frozen','gi','p'],['snacks','gi','p'],['pharm','mobil','p'],['homec','col','p'],['homec','homee','p'],['sg','sgo','p'],
 ['med','juicef','a'],['med','snacks','a'],['med','homec','a'],['gi','best','a'],['gi','mal','a'],['elec','mande','a'],['cool','mande','a'],['earth','elec','a'],['design','build','a'],['build','are','a'],['mande','build','a'],['pharm','labs','a'],['homec','pharm','a'],['sg','stores','a'],['eltrd','stores','a'],['smart','stores','a'],['lease','fin','a']];
const TY={s:{n:'Stock',c:'#D97706'},c:{n:'Payment',c:'#D6432F'},v:{n:'Service',c:'#2F62D9'},p:{n:'Production or project',c:'#6B4FD8'},o:{n:'Demand',c:'#0B8577'}};
const D0=Date.UTC(2026,8,24); // day 0 is 24 Sep 2026, day 91 is 24 Dec 2026
const ST={
 ram:{n:'Ramadan juice is running short',sh:'Juice',s:'one product line',c:'#D97706',cos:['med','juicef','gi','best','mal'],x:'Cartons are late, so juice is filled late, so the shelves go short in the busiest weeks.',go:'stock',dec:'juice'},
 con:{n:'One contractor is paying several companies late',sh:'Contractor',s:'one customer',c:'#D6432F',cos:['elec','cool','earth','mande'],x:'Each company sees a small delay. Together they show a customer in trouble.',go:'shared',dec:'credit'},
 car:{n:'Cars stuck in the workshop become late instalments',sh:'Workshop',s:'the same vehicles',c:'#2F62D9',cos:['motors','lease','fin'],x:'Customers without their car are slower to pay for it. They need a repair date, not a reminder.',go:'early',dec:'repair'},
 flu:{n:'Winter illness demand is building',sh:'Winter illness',s:'one wave of demand',c:'#0B8577',cos:['pharm','labs','homec'],x:'Pharmacy questions rise first. Test kits and hand hygiene follow within weeks.',go:'early',dec:'flu'}};
// day, company, type, severity 1-3, source, text, story, Arabic original (only for customer conversations)
const EV=[
[2,'survq','p',1,'SAP','Two survey equipment demos moved to October.'],
[4,'sg','v',1,'Customer calls','A customer asked when the washing machine engineer will arrive.','','متى يصل فني الغسالة؟ انتظرت طوال الصباح.'],
[6,'are','c',1,'SAP','Rent collected on time in 96% of units.'],
[8,'hear','o',1,'WhatsApp','Three families asked about hearing tests before school.','','هل يمكن حجز فحص سمع لابني قبل بداية الدراسة؟'],
[10,'motors','v',1,'Workshop system','Six cars waited more than five days for a part.','car'],
[12,'med','p',1,'Supplier emails','Paperboard supplier moved a delivery by four days.','ram'],
[14,'sitem','p',1,'Project records','Field crews idle for one week. Planned maintenance.'],
[15,'elec','c',1,'SAP','The hotel-tower contractor paid 5 days later than usual.','con'],
[17,'frozen','s',1,'Warehouse system','Frozen stock is at its normal level.'],
[19,'pharm','o',1,'Pharmacy calls','Questions about cough medicine are up 14% on last week.','flu','ابنتي تسعل منذ يومين، ما الدواء المناسب لعمرها؟'],
[21,'motors','v',2,'Customer calls','"Two weeks and nobody can tell me when the part arrives."','car','مر أسبوعان ولا أحد يخبرني متى تصل القطعة.'],
[23,'stores','o',1,'Till sales','Weekend television sales are as planned.'],
[25,'cool','c',1,'SAP','The hotel-tower contractor asked for 10 more days.','con'],
[26,'med','p',2,'Factory system','Juice carton print run finished 6 days late.','ram'],
[28,'chem','p',1,'SAP','Water-treatment order delivered in full.'],
[30,'lease','v',1,'Fleet records','Lease cars off the road are up from 11 to 17.','car'],
[31,'pharm','o',2,'Pharmacy calls','Flu test questions doubled in ten days.','flu','هل يتوفر لديكم فحص الإنفلونزا المنزلي؟ سألت في فرعين.'],
[33,'earth','c',1,'SAP','An invoice to the hotel-tower contractor is 7 days overdue.','con'],
[34,'juicef','p',2,'Factory system','One-litre juice filling ran at 81% of plan. Cartons were missing.','ram'],
[36,'smart','v',1,'WhatsApp','A customer could not pair a new doorbell.','','جرس الباب الجديد لا يتصل بالهاتف.'],
[38,'fin','c',1,'Customer calls','A customer asked to move an instalment. The car is still being repaired.','car','سيارتي ما زالت في الورشة، هل يمكن تأجيل القسط؟'],
[40,'labs','o',1,'SAP','Rapid test orders are 22% above normal.','flu'],
[41,'mande','c',2,'SAP','The hotel-tower contractor paid half of an invoice.','con'],
[43,'build','p',1,'Project records','Concrete works finished on schedule.'],
[45,'gi','s',2,'Warehouse system','One-litre juice arrived 14,000 cartons short.','ram'],
[46,'survs','o',1,'SAP','A repeat order came in from a survey client.'],
[48,'motors','v',2,'Workshop system','Parts waits explain 4 in 10 long workshop stays.','car'],
[50,'homec','o',1,'SAP','Hand-hygiene orders are 18% above normal.','flu'],
[52,'homee','p',1,'Factory system','Production is on plan.'],
[53,'elec','c',2,'Supplier emails','The contractor\'s buyer asked to pay in two parts.','con','نرجو الموافقة على سداد الفاتورة على دفعتين بسبب تأخر الدفعات من المالك.'],
[55,'sgo','s',1,'Warehouse system','Air conditioner stock is normal for winter.'],
[57,'best','s',2,'Trader calls','Jeddah traders are asking for Ramadan juice early.','ram','نريد تأمين كمية العصير قبل رمضان، متى يمكنكم التسليم؟'],
[59,'fin','c',2,'SAP','11 late payers this month also have a car in the workshop.','car'],
[61,'pharm','o',2,'Pharmacy tills','Cold and flu sales are 31% above last December.','flu'],
[62,'mobil','v',1,'WhatsApp','A patient asked to move a fitting appointment.','','أرغب في تغيير موعد تجربة الدعامة إلى يوم الأحد.'],
[64,'sitem','p',1,'Project records','Structural monitoring contract renewed.'],
[66,'cool','c',2,'SAP','The contractor\'s balance passed its agreed limit.','con'],
[68,'snacks','p',1,'Factory system','Wafer cartons arrived 3 days late.','ram'],
[70,'mal','s',2,'Trader calls','Riyadh asked for 30% more juice than last Ramadan.','ram','الطلب على العصير هذا العام أعلى من العام الماضي بثلاثين بالمئة.'],
[72,'lease','v',2,'Fleet records','Replacement cars cost 38% more than in October.','car'],
[74,'stores','o',1,'Till sales','Gift sales started a week early.'],
[75,'labs','o',2,'SAP','Rapid tests will run short in about three weeks.','flu'],
[77,'mande','c',2,'Project records','The contractor asked for work to slow down on site.','con','نرجو تخفيف وتيرة العمل في الموقع حتى إشعار آخر.'],
[79,'motors','v',2,'WhatsApp','"I came back a third time for the same warning light."','car','هذه المرة الثالثة التي أعود فيها بسبب نفس إشارة التحذير.'],
[81,'gi','s',3,'KINLU forecast','Juice is likely to run out during Ramadan unless ordered now.','ram'],
[83,'design','p',1,'Project records','Design approvals are on time.'],
[84,'fin','c',2,'Customer calls','More callers mention the workshop when they ask about payment.','car','أدفع القسط والسيارة ليست عندي، متى تنتهي الصيانة؟'],
[86,'homec','o',2,'SAP','Hand-hygiene line is booked until mid-January.','flu'],
[88,'elec','c',3,'SAP','The contractor missed a promised payment date.','con'],
[90,'juicef','p',3,'Factory system','The next juice run is planned two weeks later than Ramadan needs.','ram']
].map((e,i)=>({id:'e'+i,d:e[0],co:e[1],ty:e[2],sv:e[3],src:e[4],x:e[5],st:e[6]||'',ar:e[7]||''}));

// ---- Consumer Goods products. [name, maker, cartons a week, yearly growth, Ramadan lift, pre-Ramadan lift, summer lift, stock, inbound [[week, cartons]], order lead weeks, weeks of life left, AED margin per carton, transfer available]
const PROD=[
['Juice, 1 litre','Juice Factory, Sharjah',11800,.05,.62,.48,.10,64000,[[3,40000],[9,30000]],5,40,14,9000,'Cartons are late from Print Works, so the late-January run moved to the week of 22 February.'],
['Frozen chicken pieces','Frozen Foods, Sharjah',7400,.04,.40,.34,-.06,33000,[[2,18000],[4,22000],[7,30000],[10,20000],[12,24000]],4,38,18,4000,'Production is on plan and covers the Ramadan peak.'],
['Wafers and biscuits','Snack Foods, Sharjah',9200,.03,.16,.20,0,38000,[[1,18000],[3,20000],[5,20000],[7,20000],[9,20000],[11,20000]],4,34,9,6000,'Steady demand and weekly deliveries.'],
['Baby milk powder','Imported',2600,.02,0,.02,0,14800,[[6,15000],[11,12000]],9,30,46,1200,'The sea shipment lands in the week of 1 February and the gap before it is thin.'],
['Chocolate gift boxes','Imported',2300,.03,-.30,.35,-.35,52000,[],8,10,38,0,'Year-end stock was bought high, and the boxes expire in ten weeks.'],
['Laundry detergent','Imported',6400,.02,.06,.14,.04,41000,[[2,24000],[6,26000],[9,24000]],7,90,11,5000,'Two shipments are on the water and on time.'],
['Shampoo','Imported',3800,.02,.03,.08,.06,30000,[[3,14000],[8,16000]],7,90,13,3000,'Cover is comfortable through March.']
].map((a,i)=>({i,n:a[0],mk:a[1],b:a[2],g:a[3],r:a[4],p:a[5],su:a[6],st:a[7],inb:a[8],lead:a[9],life:a[10],mg:a[11],tr:a[12],why:a[13]}));

// ---- Shared business customers, described by what happened to them. Exposure in AED m, days later than usual, usual spread in days
const CUST=[
['Hotel-tower contractor','credit',[['mande',6.8,12,9],['elec',4.2,9,6],['cool',1.1,8,6],['earth',.6,7,5]]],
['Supermarket chain, 40 stores','',[['gi',9.4,2,5],['frozen',3.1,-1,5],['juicef',2.2,1,6],['homec',1.5,3,6]]],
['Hospital group','',[['pharm',7.6,4,9],['labs',2.4,-2,8],['mobil',.5,1,7],['elec',.9,0,6]]],
['Mall operator','',[['stores',1.2,-3,5],['mande',3.0,2,9],['are',.8,0,4]]],
['Electronics reseller','',[['eltrd',2.7,5,6],['sg',1.9,1,6],['smart',.4,2,5]]],
['Facilities company','',[['cool',.9,2,6],['elec',1.3,-2,6],['chem',.6,1,7]]],
['Survey contractor','',[['survq',.8,3,8],['survs',.5,-1,7],['sitem',.7,2,9]]],
['Hotel chain','',[['gi',1.6,1,5],['homec',.7,4,6],['juicef',.5,0,6],['hear',.1,0,5]]]
].map((c,i)=>({i,n:c[0],dec:c[1],l:c[2].map(a=>({co:a[0],m:a[1],late:a[2],sp:a[3]}))}));

// ---- Group Motors sample case notes, built from phrases so that no two read the same. The hidden tag t is only used to check the grouping.
const NOTE=[
 ['Waiting for a part',[['Customer waiting for','Car on hold for','Job stopped, needs','Repair paused for'],['brake sensor part','door module part','cooling pump part','suspension part'],['part not in stock','part on order from warehouse','no arrival date for part','part back ordered']],'السيارة متوقفة والقطعة غير متوفرة في المخزن.','The car is on hold and the part is not in stock.'],
 ['Same warning light returns',[['Third visit for','Came back with','Again showing','Repeat visit,'],['same warning light','dashboard warning light','engine warning light'],['light returned after two days','light reset last visit','light on again after repair','cleared before, light back']],'عادت إشارة التحذير نفسها بعد يومين من الإصلاح.','The same warning light came back two days after the repair.'],
 ['Booking not found',[['Customer arrived with','Front desk could not find','App shows','Call centre made'],['app booking','online booking','booking confirmation'],['booking missing in workshop system','booking not in system','no slot for booking','booking on wrong day']],'حجزت عبر التطبيق ولم يجدوا الموعد عند الاستقبال.','I booked in the app and the front desk could not find the appointment.'],
 ['Nobody called with an update',[['Customer called twice asking for','No call back about','Customer upset, wants','Left message for'],['update on repair','status update','update call'],['nobody called back','promised call never made','no message since drop off','adviser did not call']],'لم يتصل بي أحد منذ أن سلمت السيارة.','Nobody has called me since I dropped the car off.'],
 ['Replacement car not ready',[['Customer promised','No','Customer waited for','Front desk had no'],['replacement car','replacement vehicle, courtesy car'],['replacement car not ready at drop off','replacement car already given out','replacement car smaller than agreed','replacement car came late']],'وعدوني بسيارة بديلة ولم تكن جاهزة.','I was promised a replacement car and it was not ready.']];
// average days in each step for each cause: booking, diagnosis, parts, repair, handover; repeat share
const STEP=['Booking','Diagnosis','Parts','Repair','Handover'];
const FLOW=[[.6,1.1,7.8,1.4,.5],[.7,2.9,1.2,1.8,.4],[2.4,.8,.6,1.1,.5],[.6,1.2,1.9,1.5,1.8],[.8,.9,.9,1.2,1.3]],REPEAT=[.22,.61,.14,.31,.12];

// ---- what-if shocks. nodes: [company, week the effect lands, AED m at size 1, comes from]
const SHOCK=[
 {k:'pack',n:'Packaging arrives late',u:v=>v+(v==1?' week late':' weeks late'),min:1,max:6,v:3,x:'Print Works cannot print juice, wafer and soap cartons on time.',nodes:[['med',0,.10,''],['juicef',1,.42,'med'],['snacks',1,.20,'med'],['homec',2,.24,'med'],['gi',4,.95,'juicef'],['pharm',5,.10,'homec'],['best',6,.40,'gi'],['mal',6,.46,'gi']],
  plan:[['Hold two weeks of printed cartons',.35,{med:.3,juicef:.6,snacks:.55,homec:.5}],['Approve a second carton supplier',.6,{juicef:.35,snacks:.3,homec:.3}],['Move juice from other channels to Ramadan stores',.15,{gi:.35,best:.25,mal:.25}]]},
 {k:'pay',n:'The hotel-tower contractor stops paying',u:v=>v*20+'% of what it owes',min:1,max:5,v:3,x:'One customer owes four companies. Later the stop reaches the building work.',nodes:[['elec',0,.72,''],['mande',0,1.15,''],['cool',1,.20,'mande'],['earth',2,.12,'elec'],['build',4,.62,'mande'],['design',6,.15,'build'],['are',8,.55,'build']],
  plan:[['One shared credit limit across the group',.05,{elec:.4,mande:.35,cool:.5,earth:.5}],['Ask for payment before new deliveries',.1,{elec:.25,cool:.3,earth:.3}],['Line up a second contractor for the site',.4,{build:.55,are:.4}]]},
 {k:'ship',n:'Sea shipments slow down',u:v=>v+(v==1?' week slower':' weeks slower'),min:1,max:6,v:3,x:'Parts, appliances and imported goods land late at the same time.',nodes:[['motors',1,.38,''],['sg',1,.52,''],['eltrd',2,.35,''],['gi',2,.60,''],['pharm',3,.30,''],['lease',3,.18,'motors'],['stores',4,.44,'sg'],['sgo',4,.25,'sg'],['fin',6,.22,'lease']],
  plan:[['Fly in the 50 slowest car parts',.45,{motors:.55}],['Order eight weeks earlier on the ten longest routes',.3,{gi:.4,sg:.35,eltrd:.35,pharm:.3}],['Share container space across companies',.1,{sg:.2,eltrd:.2,gi:.15,motors:.1}]]},
 {k:'heat',n:'Ramadan demand beats the plan',u:v=>v*10+'% above plan',min:1,max:5,v:3,x:'A good problem. Sales are lost if stock cannot follow.',nodes:[['gi',5,.85,''],['best',5,.42,''],['mal',5,.46,''],['frozen',6,.38,'gi'],['juicef',6,.55,'gi'],['med',7,.18,'juicef'],['snacks',7,.16,'gi']],
  plan:[['Order juice this week',.2,{gi:.5,juicef:.4,best:.3,mal:.3}],['Add a weekend filling shift',.25,{juicef:.4,frozen:.25,gi:.15}],['Share one Ramadan plan across UAE and Saudi',.05,{best:.3,mal:.3,gi:.1}]]}];
