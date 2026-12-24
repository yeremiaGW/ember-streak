// ---------- Once upon a time: the opening film ----------
// A storybook lies on the table; a tap opens it and the pages turn by themselves. COMET.story.SC paints the pages, one picture of 132 by 150 for every moment. It plays once, and again from Settings.
const STORYK='berry.story.v1',STORY=[['c0',''],
 ['c1','Once upon a time, the wind carried a tiny seed.'],
 ['c2','It flew over deep woods, a little bakery and a silver lake.'],
 ['c3','And of all the places in the world, it landed by your feet.'],
 ['c4','You moved.'],
 ['c5','And with every drop, she grew.'],
 ['c6','“Hello!” said the berry. “Is this bow for me?”'],
 ['c7','Every week she danced into a new gown.'],
 ['c8','Queen of roses, of the woods, of sweets, of pearls? Your workouts decide.'],
 ['c9','On quiet days she slept, and the story waited for you.'],
 ['c10','How does it end? Nobody has read that page yet.'],
 ['c11','Because the one who writes it is you.']],OPENAT=2.4;
const FCUE={c0:[[2.42,'l_ribbonwings'],[2.98,'arr_epic']],c1:[[.5,'l_fairy']],c2:[[2.1,'quest'],[3.7,'l_lagoonbg']],c3:[[2.15,'star']],c4:[[.15,'more',{i:1}],[.77,'more',{i:3}],[1.39,'more',{i:5}],[1.8,'xp',{i:1}],[2.3,'xp',{i:3}],[2.8,'xp',{i:5}],[3.3,'xp',{i:7}],[3.8,'xp',{i:9}],[4.3,'xp',{i:11}]],c5:[[.45,'bite'],[1.3,'full'],[2.65,'reborn']],
 c6:[[.1,'launch'],[.75,'talk',{i:1}],[.9,'talk',{i:2}],[2.12,'pull'],[2.5,'arr_epic']],c7:[[.3,'twirl',{line:'sun'}],[1.55,'twirl',{line:'run'}],[2.8,'twirl',{line:'swim'}]],c8:[[.4,'fin_sun'],[1.25,'fin_run'],[2.1,'fin_gym'],[2.95,'fin_swim']],c9:[[.4,'settle']],c10:[[.7,'l_magic']],c11:[[.45,'tab'],[1.8,'tab'],[2.75,'award'],[3.6,'tap'],[4.2,'goal']]};
let FP=null;const FHEX=new Map(),fhex=c=>{let v=FHEX.get(c);if(v===undefined){const q=c[0]==='#'?(c.length<5?[...c.slice(1)].map(x=>x+x):[c.slice(1,3),c.slice(3,5),c.slice(5,7)]).map(x=>parseInt(x,16)):c.match(/[\d.]+/g).map(Number);v=(255<<24|q[2]<<16|q[1]<<8|q[0])>>>0;FHEX.set(c,v)}return v};
function filmPaint(cv,id,t){const Q=COMET.story,s=Q.SC[id],g=Q.sheet(132,150);s.draw(g,Math.min(t,s.len),Math.min(1,t/s.len));const x=cv.getContext('2d'),d=x.createImageData(132,150),b=new Uint32Array(d.data.buffer);for(let n=0;n<g.c.length;n++)b[n]=fhex(g.c[n]||'#fff1f6');x.putImageData(d,0,0)}
function filmFit(){const w=$('stpg').clientWidth-16,h=$('stpg').clientHeight,d=devicePixelRatio||1,u=Math.max(1,Math.floor(Math.min(w*d/132,h*.68*d/150)));document.querySelectorAll('#story canvas').forEach(c=>{c.style.width=132*u/d+'px';c.style.height=150*u/d+'px'})}
const filmWords=(t,i)=>{let n=0;const W=t.split(' ').map(w=>'<span style="animation-delay:'+(.25+n++*.09).toFixed(2)+'s">'+w+'</span>');return i===1?W.join(' ').replace('>O','><b>O</b>'):W.join(' ')};
function filmPage(i){
  const old=$('stpg');if(i===1&&FP.i===0&&!reduce){const q=document.createElement('div');q.className='stl';old.after(q);setTimeout(()=>q.remove(),1100)}else if(FP.i>=0&&!reduce){const q=old.cloneNode(true);q.removeAttribute('id');q.classList.add('turn');q.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));q.querySelector('canvas').getContext('2d').drawImage($('stcv'),0,0);old.after(q);setTimeout(()=>q.remove(),760);SFX.play('page')}
  FP.i=i;FP.t0=performance.now();FP.wait=i===0;FP.cue=i===0?FCUE.c0.map(q=>[...q]):[...(FCUE[STORY[i][0]]||[])];const last=i===STORY.length-1;
  $('story').classList.toggle('cover',i===0);$('sttx').innerHTML=filmWords(STORY[i][1],i);$('stno').textContent=i&&!last?i:'';$('sthint').hidden=i!==0;$('stgo').hidden=true;
  $('stgo').textContent=levelOf(fed).L>1?'On to chapter '+levelOf(fed).L:'Let’s begin';filmPaint($('stcv'),STORY[i][0],reduce?COMET.story.SC[STORY[i][0]].shot:0);if(last&&reduce)$('stgo').hidden=false;musicSync();
  if(!last)setTimeout(()=>{const s=COMET.story.SC[STORY[i+1][0]];if(FP)s.draw(COMET.story.sheet(132,150),0,0)},900)} // the next page is painted once unseen, so the leaf turns without a hitch
function filmTick(now){
  if(!FP)return;requestAnimationFrame(filmTick);if(reduce||now-FP.last<80)return;FP.last=now;
  const s=COMET.story.SC[STORY[FP.i][0]];let t=(now-FP.t0)/1000;if(FP.wait)t%=OPENAT;
  filmPaint($('stcv'),STORY[FP.i][0],t);
  if(FP.wait)return;while(FP.cue.length&&FP.cue[0][0]<=t){const q=FP.cue.shift();SFX.play(q[1],q[2]||{})}if(FP.i===STORY.length-1){if(t>s.len-.6)$('stgo').hidden=false}else if(t>s.len+(FP.i?.5:0))filmPage(FP.i+1)}
function filmTap(){if(!FP)return;const t=(performance.now()-FP.t0)/1000;
  if(FP.wait){FP.wait=false;$('sthint').hidden=true;if(reduce)filmPage(1);else{FP.t0=performance.now()-OPENAT*1000;musicSync()}return}
  if(FP.i<STORY.length-1&&(t>.7||reduce))filmPage(FP.i+1)}
function filmOpen(){if(FP||S)return;FP={i:-1,t0:0,last:0,wait:true};sayHide();$('story').showModal();filmPage(0);filmFit();requestAnimationFrame(filmTick)}
function filmClose(){if(!FP)return;FP=null;try{localStorage.setItem(STORYK,'1')}catch(e){}$('story').classList.add('bye');setTimeout(()=>{$('story').classList.remove('bye');$('story').close();musicSync();newsDue()},reduce?0:420)}
$('story').addEventListener('click',e=>{if(e.target.closest('#stx,#stgo')){SFX.play('tab');filmClose()}else filmTap()});
$('story').addEventListener('cancel',e=>{e.preventDefault();filmClose()});addEventListener('resize',()=>{if(FP)filmFit()});
