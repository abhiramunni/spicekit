const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/spicekit/',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){}}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// garam 100g cost: 13.5+17.5+14+9+25.6+12.6+3+11=106.2 -> ₹106; tsp 100/2.2=45.45 /2 = 22 dishes
ok($('blendName').textContent==='Garam Masala','default blend');
ok($('blendCost').textContent==='₹106','cost '+$('blendCost').textContent);
ok($('blendDishes').textContent==='22','dishes '+$('blendDishes').textContent);
ok(d.querySelectorAll('#blendRows tr').length===8,'garam rows');
ok($('blendRows').textContent.includes('30.0 g'),'coriander 30g');
ok(d.querySelectorAll('.bowl').length===8,'dabba bowls');
ok(d.querySelectorAll('#blendChips .chip').length===8,'chips');
ok($('heatWord').textContent==='Warm, not hot','heat word');
ok(d.querySelectorAll('#heatMeter i.on').length===2,'heat 2');
// batch 200
$('batch').value='200';fire($('batch'));
ok($('blendCost').textContent==='₹212','cost200 '+$('blendCost').textContent);
ok($('blendDishes').textContent==='45','dishes200 '+$('blendDishes').textContent);
ok($('blendRows').textContent.includes('60.0 g'),'coriander 60g at 200');
ok($('centreBatch').textContent==='200 g batch','centre batch');
// per dish 1 tsp -> 90 dishes at 200g
$('perDish').value='1';fire($('perDish'));
ok($('blendDishes').textContent==='90','dishes per1 '+$('blendDishes').textContent);
$('perDish').value='2';fire($('perDish'));$('batch').value='100';fire($('batch'));
// switch to panch phoran via chip: 5 rows, each 20g
d.querySelector('#blendChips [data-id="panch"]').click();
ok($('blendName').textContent==='Panch Phoran','panch name');
ok(d.querySelectorAll('#blendRows tr').length===5,'panch rows');
ok($('blendRows').textContent.includes('20.0 g'),'panch 20g');
// panch cost 100g: mustard20*.35=7 cumin14 fennel10 fenugreek8 nigella13 = 52
ok($('blendCost').textContent==='₹52','panch cost '+$('blendCost').textContent);
// switch via bowl to chaat
d.querySelector('.bowl[data-id="chaat"]').click();
ok($('blendName').textContent==='Chaat Masala','chaat via bowl');
ok(d.querySelectorAll('#blendRows tr').length===7,'chaat rows');
// save batch
$('saveBlend').click();
ok($('savedList').textContent.includes('Chaat Masala'),'saved batch listed');
d.querySelector('[data-del-saved="0"]').click();
ok(!$('savedList').textContent.includes('Chaat Masala'),'saved removed');
// custom builder default parts 4+3+1=8 -> coriander 50%
ok($('customSummary').textContent.includes('Total 8 parts'),'custom total '+$('customSummary').textContent);
ok($('customBars').textContent.includes('50%'),'coriander 50%');
ok($('customBars').textContent.includes('50.0 g'),'coriander 50g jar');
// add turmeric 2 parts -> total 10, turmeric 20%
$('spicePick').value='Turmeric';$('spiceParts').value='2';$('addSpice').click();
ok($('customSummary').textContent.includes('Total 10 parts'),'custom total 10');
ok($('customBars').textContent.includes('20%'),'turmeric 20%');
// add turmeric again merges to 4 parts, total 12
$('addSpice').click();
ok($('customSummary').textContent.includes('Total 12 parts'),'merged total 12');
ok(d.querySelectorAll('[data-del-part]').length===4,'4 part rows');
// save custom
$('customName').value='Test Masala';fire($('customName'));$('saveCustom').click();
ok($('customSaved').textContent.includes('Test Masala'),'custom saved');
d.querySelector('[data-del-custom="0"]').click();
ok(!$('customSaved').textContent.includes('Test Masala'),'custom removed');
// shelf seeds: 3 jars, garam 150d ago ground 6mo(~183d) -> ~33d left = soon; cumin whole 400d, 24mo(~730) -> fresh
ok($('statShelf').textContent==='3','shelf 3');
ok($('statSoon').textContent==='1','soon 1, got '+$('statSoon').textContent);
ok($('shelfList').textContent.includes('Garam masala (sample)'),'seed garam');
ok(d.querySelectorAll('#shelfList .pill.soon').length===1,'one soon pill');
// add jar old ground 300 days ago -> past best
const old=new Date(Date.now()-300*864e5).toISOString().slice(0,10);
$('jarName').value='Old chilli';$('jarType').value='ground';$('jarDate').value=old;$('addJar').click();
ok($('statShelf').textContent==='4','shelf 4');
ok($('shelfList').textContent.includes('Past its best'),'old flagged');
// add jar with empty name rejected
$('jarName').value='';$('addJar').click();
ok($('statShelf').textContent==='4','empty name rejected');
// remove samples
$('removeSamples').click();
ok($('statShelf').textContent==='1','samples removed, 1 left');
ok(!$('shelfList').textContent.includes('(sample)'),'no samples left');
// guides + checks
ok(d.querySelectorAll('#guideList details').length===6,'6 guides');
ok(d.querySelectorAll('#checkList .check').length===6,'6 checks');
const cb=d.querySelector('[data-check="0"]');cb.checked=true;cb.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('checkNote').textContent.includes('1 of 6'),'check counted '+$('checkNote').textContent);
// quiz: answer all correctly
const answers=['Turmeric itself','Five','Near the end of cooking','6 months','Black salt and amchur','It wakes up their aromatic oils'];
for(let i=0;i<6;i++){const btn=[...d.querySelectorAll('.quizopt')].find(b=>b.dataset.opt===answers[i]);ok(!!btn,'quiz opt '+(i+1));btn.click();ok(btn.classList.contains('right'),'quiz right '+(i+1));$('quizNext').click();}
ok($('quizQ').textContent.includes('6 of 6'),'quiz score '+$('quizQ').textContent);
ok($('quizBest').textContent.includes('Best: 6'),'quiz best saved');
// restart and answer one wrong
$('quizRestart').click();
const wrong=[...d.querySelectorAll('.quizopt')].find(b=>b.dataset.opt==='Saffron');wrong.click();
ok(wrong.classList.contains('wrong'),'wrong marked');
ok($('quizWhy').textContent.length>10,'explanation shown');
// intro skip
$('intro').click();ok($('intro').classList.contains('gone'),'intro skipped');
// coach appears after intro (450ms) - check via timeout in async tail
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/[\u{1F300}-\u{1FAFF}]/gu,'')),'no pictographic emoji scan ran');
ok(errors.length===0,'zero uncaught errors: '+errors.join(';'));
setTimeout(()=>{ok($('coach').style.display!=='none','coach shown');$('coachSkip').click();ok($('coach').style.display==='none','coach skipped');
console.log(pass+' passed, '+fail+' failed');process.exit(fail?1:0)},700);
