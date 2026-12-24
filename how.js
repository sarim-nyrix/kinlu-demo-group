// ---------- how each screen is calculated: kind of method, what it does here, what changes with real data ----------
const HOW={
 live:['Rule','An alert appears when three or more companies share one customer, product or vehicle within 45 days. No model is trained on this screen. The signals are invented.','The rule stays. The signals come from your own systems and conversations.'],
 talk:['Scripted sample','The conversations, their Arabic translations and the warning signs are written in advance. Nothing is listening. The finance call is the exception: its risk is scored live by the trained payment model.','Speech recognition and a language model would listen, tested first on your own Arabic and English calls.'],
 companies:['Statistics','Each company is compared with the average and usual swing of its own previous 26 weeks. No model is trained here.','The same test on your records, once there is enough clean history.'],
 decisions:['Optimisation','KINLU checks every combination of open decisions and picks the set worth most in the hours you have. Values, hours and confidence are sample figures, and the measured result is an invented example.','Values come from the models and your finance team. Results are measured after each decision.'],
 stock:['Machine learning','A regression learns growth, Ramadan and summer from 155 weeks of sales. 300 simulated futures then give the chance of running out.','The same method learns from your sales history. Expect a larger error than on this sample.'],
 collections:['Machine learning','A logistic regression learns from 900 past accounts and is tested on 400 later ones it never saw. Each score shows its reasons.','It retrains on your accounts, with approval, and is checked for fairness before anyone uses it.'],
 service:['Machine learning','Notes are turned into word weights and grouped by k-means, without being told the causes. The Arabic notes were translated in advance.','Real notes are messier. A language model would read the Arabic, and your team would check the groups.'],
 early:['Statistics','Every pair of signals is compared at eight delays, then checked on later weeks. The sample data has links built in for this search to find.','Some searches will find nothing. Only links that hold on later weeks are kept.'],
 shared:['Statistics','Small delays from several companies are combined into one test (Stouffer). No model is trained here.','Matching customer names across systems comes first, with approval from each company.'],
 whatif:['Simulation','A shock is passed along assumed links between companies. 400 runs give the range.','Your own lead times and links replace the assumptions.'],
 sap:['Guide','A fixed list of questions and the systems each one needs. Nothing is predicted here.','The diagnostic replaces it with what your SAP already has switched on.'],
 pilot:['Machine learning','The chart trains one model on each new batch and leaves a copy untouched, so you can see the gap. The decision record and starting targets are samples.','Retraining is tested and approved before a new version is used.'],
 chairman:['Sample figures','Totals and comparisons on invented figures. No model is trained here.','The figures come from SAP and your group accounts.'],
 ceo:['Simulation','The end of the quarter is played 1,000 times for each sector, using its usual swing.','The swing is measured from your own past quarters.'],
 cfo:['Simulation','Cash is added up week by week, then played 400 times to get the chance of falling below the floor.','SAP supplies the base forecast. KINLU adds what is not booked yet.'],
 coo:['Sample figures','Time in each step is compared with its plan. What runs out next comes from the trained stock forecast.','Step times come from your workshop, factory and project records.'],
 governance:['Mixed','Some risks take their position from the models and the rest from sample judgement. The controls and counts are invented.','Every figure links to a stored suggestion, reason and decision.'],
 cio:['Sample figures','System readiness is invented. The model results are the ones measured on the other screens.','The diagnostic replaces this with what it finds in each company.']};
const howBox=k=>`<details class="how"><summary>How this is calculated <em class="${HOW[k][0]=='Machine learning'?'ml':''}">${HOW[k][0]}</em></summary><div><p><b>In this simulator:</b> ${HOW[k][1]}</p><p><b>With your data:</b> ${HOW[k][2]}</p></div></details>`;
Object.keys(HOW).forEach(k=>{const v=$('#v-'+k);if(!v)return;(v.querySelector('.sub')||v.querySelector('.lf .s')).insertAdjacentHTML('afterend',howBox(k))});
$('#xs').insertAdjacentHTML('afterend','<div id="xh2"></div>');
const howEx=()=>{const h=$('#xh2');if(h.dataset.k!=S.ex){h.dataset.k=S.ex;h.innerHTML=howBox(S.ex)}};
new MutationObserver(howEx).observe($('#xt'),{childList:true,characterData:true,subtree:true});howEx();
$('#askf').insertAdjacentHTML('beforebegin','<p class="hown">Answers here are prepared and filled with this simulator’s figures. A pilot would use a language model that must name its source.</p>');
