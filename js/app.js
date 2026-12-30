{
const $=s=>document.querySelector(s),view=$('#view');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KEY='mewgenics-guide-v1';
// done: story steps. main: the goal on the sign, if you picked one. got: collars collected. n: cats sent to each person.
// met: areas or house fights whose bosses you asked to see. knows: people met early. cat: stats for event odds. kit: the kitten page. jack: coins given to Jack.
const fresh=()=>({done:{},main:'',got:{},n:{},met:{},knows:{},spoil:false,team:['Fighter','Hunter','Mage','Tank'],cat:[5,5,5,5,5,5,5],jack:0,
  kit:{ma:[5,5,5,5,5,5,5],pa:[5,5,5,5,5,5,5],s:0,kin:0,cf:0,ct:2,po:0}});
const S=fresh();
const APP=document.documentElement.hasAttribute('data-app'); // true in the installable version
let tipOff=false;try{tipOff=!!localStorage.getItem(KEY+'-tip')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// What this visit is showing. Not saved.
const V={act:0,node:'',more:false,just:'',undo:'',tr:{},q:'',where:'',ev:'',sel:0,cell:['ma',0],el:0,odds:false,msg:'',pending:null,wipe:false,keep:{}};

// ---- lookups
const STEP={},AREA={};STEPS.forEach(s=>STEP[s.id]=s);AREAS.forEach(a=>AREA[a.id]=a);
const did=id=>!!S.done[id];
const ready=id=>(STEP[id].needs||[]).every(did);
const open=()=>STEPS.filter(s=>!did(s.id)&&ready(s.id));
const main=()=>{const o=open();return o.find(s=>s.id===S.main)||o[0]};
const seen=a=>S.spoil||ready(AREA[a].open);
const cleared=a=>did(AREA[a].open);
const list=x=>[].concat(x||[]);
const met=p=>S.spoil||!!S.knows[p.id]||list(p.at).every(did);
const hasCollar=c=>!c.at||S.spoil||did(c.at);
const spotOf=b=>b.a==='house'?b.at:b.a;                       // what a boss page is filed under
const reach=b=>S.spoil||(b.a==='house'?ready(b.at):seen(b.a)); // you could meet it now
const shown=b=>S.spoil||reach(b)&&(b.a==='house'?did(b.at):cleared(b.a))||reach(b)&&!!S.met[spotOf(b)];
const many=(n,a)=>n+' '+a+(n===1?'':'s');
const and=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l.at(-1);
const pct=x=>(x>0&&x<10?Math.round(x*10)/10:Math.round(x))+'%';

// ---- pieces
const btn=(t,act,c='',x='')=>`<button class="b ${c}" data-act="${act}" ${x}>${t}</button>`;
const paper=(b,i=0,c='')=>`<div class="ink"><div class="card t${i%2+1} ${c}">${b}</div></div>`;
const wood=b=>`<div class="ink"><div class="wood t2"><div class="card t1">${b}</div></div></div>`;
const head=(t,sub='',back='')=>`${back?`<a class="lnk" href="#${back[0]}" style="margin:-14px 0 -16px;justify-self:start">${back[1]}</a>`:''}<header class="hd"><h1 tabindex="-1">${t}</h1>${sub?`<p>${sub}</p>`:''}</header>`;
const seg=(l,r)=>`<div class="seg">${l.map(([h,t])=>`<a href="#${h}" ${h===r?'aria-current="page"':''}>${t}</a>`).join('')}</div>`;
const go=(h,a,b,x='')=>`<a class="pick go" href="#${h}" ${x}><span><b>${a}</b>${b}</span></a>`;
const CATS=[['cats','Send off'],['kittens','Kittens'],['collars','Collars']],RUN=[['run','Events'],['reactions','Reactions']];
const pairs=l=>`<div class="pairs">${l.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;

// ---- next
function news(){
  const s=STEP[V.just];if(!s)return'';
  const l=[];
  AREAS.filter(a=>!S.spoil&&a.open!==s.id&&list(STEP[a.open].needs).includes(s.id)&&ready(a.open)).forEach(a=>l.push(`<b>${a.n}</b> is open.`));
  COLLARS.filter(c=>c.at===s.id).forEach(c=>l.push(`<b>${c.n} collar.</b> Butch has it.`));
  const p=PEOPLE.filter(p=>list(p.at).includes(s.id)&&met(p)&&!S.knows[p.id]).map(p=>p.n);
  if(p.length)l.push(`<b>${and(p)}</b> ${p.length>1?'want':'wants'} cats from you. See Town.`);
  return l.length?`<section class="red" role="status"><h2>New for you</h2>${l.map(t=>`<p>${t}</p>`).join('')}</section>`:'';
}
const NODES=[[60,110],[148,48],[252,48],[148,172],[252,172],[312,110]],WAYS=[[0,1],[1,2],[2,5],[0,3],[3,4],[4,5]];
function road(){
  const now=main(),act=V.act||(now?now.act:3),L=AREAS.filter(a=>a.act===act),any=L.some(a=>seen(a.id));
  let sel=L.find(a=>a.id===V.node)||L.find(a=>now&&a.id===now.a)||L.filter(a=>seen(a.id)).at(-1)||L[0];
  const ok=a=>cleared(a.id);
  const w=WAYS.map(([i,j])=>{const[p,q]=[NODES[i],NODES[j]];return`<path d="M${p}L${q}" stroke="#0d0c0c" stroke-width="11"/>${ok(L[i])&&seen(L[j].id)?`<path d="M${p}L${q}" stroke="#fff" stroke-width="4"/>`:`<path d="M${p}L${q}" stroke="#a49e95" stroke-width="4" stroke-dasharray="1 11"/>`}`}).join('');
  const n=L.map(a=>{const v=seen(a.id),[x,y]=NODES[a.at];return`<button data-act="node" data-v="${a.id}" aria-pressed="${a===sel}" class="${ok(a)?'done':v?'now':''}" style="left:${x/3.54}%;top:${y/2.22}%"><i>${ok(a)?'✓':v?'!':'?'}</i><span>${v?a.n.replace(/^The (?!End)/,''):'Not yet'}</span></button>`}).join('');
  const bosses=BOSSES.filter(b=>b.a===sel.id),v=seen(sel.id);
  return`<section class="g"><h2>The road so far</h2><div class="seg" role="group" aria-label="Act">${[1,2,3].map(i=>`<button data-act="act" data-v="${i}" aria-pressed="${i===act}">Act ${i}</button>`).join('')}</div>`
  +`<div class="road"><svg viewBox="0 0 354 222" fill="none" stroke-linecap="round" aria-hidden="true">${w}</svg>${n}</div>`
  +(v?`<div class="dark" aria-live="polite"><h3>${sel.n}</h3><p>${sel.about}</p><p>${sel.tip}</p><div class="two">${bosses.length?`<a class="b w" href="#bosses" data-act="goboss" data-v="${sel.id}">Bosses here</a>`:''}${EVENTS.some(e=>e.a===sel.id)?`<a class="b w" href="#run" data-act="goev" data-v="${sel.id}">Events here</a>`:''}</div></div>`
  :`<p aria-live="polite">${any?'You will find out when you get there.':'This map fills in as you play.'}</p>`)+`</section>`;
}
function installTip(){
  if(!APP||tipOff||navigator.standalone||window.matchMedia?.('(display-mode: standalone)').matches)return'';
  return`<section class="dark"><h2>Add this to your Home Screen first</h2><p>iPhone: tap Share, then Add to Home Screen. Android: open the menu, then Install app. On iPhone, what you tick here won't carry over to the icon.</p><button class="lnk" data-act="tip" style="justify-self:start">Hide this</button></section>`;
}
function next(){
  const s=main();
  if(!s)return head('You did it')+wood(sketch('inf')+'<h2>The whole story, done</h2><p>Every goal in this guide is ticked. Harder modes and the endless road are still out there.</p>')+road();
  const rest=open().filter(x=>x!==s),jobs=COLLARS.filter(c=>c.at&&did(c.at)&&(!S.got[c.n]||V.keep[c.n]));
  const first=PEOPLE.filter(p=>met(p)&&!S.spoil&&!(S.n[p.id]>0));
  const todo=[...jobs.map((c,i)=>`<div class="ink"><button class="card tick t${i%2+1}" role="checkbox" aria-checked="${!!S.got[c.n]}" data-act="got" data-v="${c.n}"><i></i><span><b>Get the ${c.n} collar</b>Talk to Butch. ${c.d}</span></button></div>`),
    ...first.map(p=>go('town','Send '+p.n+' a cat',goal(p).want+'. The first one gets you '+(p.goals[0]?p.goals[0][1]:'closer to '+p.after[1])+'.'))];
  return`<div class="row2"><h1 tabindex="-1">What now?</h1><a class="lnk" href="#setup">Setup</a></div>${installTip()}${news()}`
  +`<section><div class="ink"><div class="wood t2"><div class="card t1"><span class="small">Act ${s.act}${s.house?', at your house':''}</span><h2 style="font-size:31px">${s.t}</h2><p>${s.s}</p>${V.more?`<p>${s.h}</p>`:''}${sketch(s.a||'house')}</div></div></div>`
  +`<div class="point">${CAT}<div class="g8" style="padding-bottom:4px"><button class="lnk" data-act="more" aria-expanded="${V.more}">${V.more?'Show me less':'Tell me more'}</button><div class="ink"><button class="arrow" data-act="did" data-v="${s.id}">I did it</button></div></div></div></section>`
  +(s.house?`<section class="g8">${go('boss-'+BOSSES.find(b=>b.at===s.id&&b.a==='house').id,'Help with this fight','Shows who it is and how to win.',`data-act="meet" data-v="${s.id}"`)}</section>`:'')
  +(rest.length?`<section class="g8"><h2>Also open to you</h2>${rest.map(x=>`<button class="pick go" data-act="main" data-v="${x.id}"><span><b>${x.t}</b>Act ${x.act}${x.house?', at your house':''}</span></button>`).join('')}</section>`:'')
  +(todo.length?`<section class="g"><h2>Before you head out</h2>${todo.slice(0,4).join('')}${todo.length>4?`<p>And ${todo.length-4} more after these.</p>`:''}${jobs.filter(c=>!S.got[c.n]).length>2?btn('I have every collar so far','gotall'):''}</section>`:'')
  +(s.id==='home'?`<section class="g"><h2>Good to know on day one</h2>${pairs(TIPS)}</section>`:`<section class="g8">${go('tips','Quick tips','The basics on one page.')}</section>`)
  +road();
}
const tips=()=>head('Quick tips','Nothing here gives anything away.',['next','Back to Next'])+pairs(TIPS);

// ---- cats: who takes this one
const every=(p,n)=>{const l=p.goals.length?p.goals.at(-1)[0]:0,k=p.after[0];return[l+Math.floor((n-l)/k)*k,l+(Math.floor((n-l)/k)+1)*k,p.after[1]]};
function goal(p){
  const n=S.n[p.id]||0,i=p.goals.findIndex(g=>g[0]>n);
  const[lo,hi,what]=i<0?every(p,n):[i?p.goals[i-1][0]:0,p.goals[i][0],p.goals[i][1]];
  let want=p.want;
  if(p.id==='butch'){const a=BUTCH_AREA[i<0?7:i];want=a.length?'Cats that cleared '+(a.filter(seen).map(x=>AREA[x].n.replace(/^The (?!End)/,'the ')).join(' or ')||'a place you have not reached'):'Any cat that finished a run'}
  return{n,left:hi-n,pc:Math.max(3,100*(n-lo)/(hi-lo)),what,want};
}
function cats(){
  const on=TRAITS.filter(t=>V.tr[t[0]]).map(t=>t[0]);
  const w=PEOPLE.filter(p=>on.includes(p.trait)),k=w.filter(met).map(p=>[p,goal(p)]).sort((a,b)=>a[1].left-b[1].left),later=w.length-k.length;
  const t=!on.length?'Tap something first':!k.length?(later?'Nobody you know':'Nobody, for now'):k.length===1?k[0][0].n+' does':many(k.length,'person').replace('persons','people')+' do, closest first';
  return seg(CATS,'cats')+head('Who wants this cat?','Tap what is true and see who takes it.')
  +`<section class="two traits" aria-label="About this cat">${TRAITS.map(([k,n])=>`<button class="pick" data-act="tr" data-v="${k}" aria-pressed="${!!V.tr[k]}">${ticon(k)}<span>${n}</span></button>`).join('')}</section>`
  +`<section class="g" aria-live="polite"><h2>${t}</h2>${k.map(([p,g],i)=>paper(`<div class="row2"><h3>${p.n}</h3><b style="color:var(--roseink)">${g.left} to go</b></div><div class="bar"><i style="width:${g.pc}%"></i></div><p>Next: ${g.what}.${p.id==='butch'?' '+g.want+'.':''}</p>`,i)).join('')}`
  +(later?`<p>${later===1?'Someone':many(later,'person').replace('persons','people')} you have not met yet will want a cat like this. Keep a few.</p>`:'')+`</section>`
  +`<section class="dark"><h2>Before you wave goodbye</h2><p>Great base stat, spell or mutation? Let it have kittens first.</p><p>Always keep four strong retired cats at home. They are the ones who fight when something comes to your house.</p></section>`;
}

// ---- cats: kittens
const KIN=[['Strangers',0],['Cousins',6.25],['Siblings',25]];
const cells=k=>S.kit[k].map((v,i)=>`<button data-act="cell" data-k="${k}" data-v="${i}" aria-pressed="${V.cell[0]===k&&V.cell[1]===i}" aria-label="${k==='ma'?'Mom':'Dad'} ${STATS[i]} ${v}" class="${v<S.kit[k==='ma'?'pa':'ma'][i]?'lo':''}">${v}</button>`).join('');
function kitOut(){
  const k=S.kit,s=k.s,I=KIN[k.kin][1],d=k.ma.filter((v,i)=>v!==k.pa[i]).length,p=(100+s)/(200+s);
  const rows=[['Better number, per stat',100*p],['Learns a parent spell',Math.min(100,20+2.5*s)],['Learns a second spell',Math.min(100,2+.5*s)],['Gets a parent passive',Math.min(100,5+s)],['Born with a new defect',I>5?Math.min(100,1.5*I):0,'bad']];
  return`<div class="big"><b>${d?pct(100*p**d):'100%'}</b><p>${d?`chance it takes the better number in ${d===1?'the one stat where':`all ${d} stats where`} they differ.`:'Both parents match, so nothing can go down.'}${I?' A little less in truth, because related parents weaken Stimulation.':''}</p></div>`
  +rows.map(([t,v,b])=>`<div class="g8" style="gap:4px"><div class="row2"><span>${t}</span><b>${pct(v)}</b></div><div class="bar d ${b||''}"><i style="width:${v}%"></i></div></div>`).join('');
}
function kittens(){
  const k=S.kit,[r,i]=V.cell,left=k.cf-Math.max(0,k.ct-4)-k.po;
  const mini=(id,t)=>`<div class="mini"><span>${t}</span><div><button class="sq" data-act="kit" data-k="${id}" data-v="-1" aria-label="Less: ${t}">-</button><b>${k[id]}</b><button class="sq" data-act="kit" data-k="${id}" data-v="1" aria-label="More: ${t}">+</button></div></div>`;
  return seg(CATS,'kittens')+head('Plan a kitten','Tap a number, then change it. Use base stats, not boosted ones.')
  +paper(`<div class="stats l"><span></span>${STATS.map(s=>`<span>${s}</span>`).join('')}<b>Mom</b>${cells('ma')}<b>Dad</b>${cells('pa')}</div>
<div class="step"><button class="sq" data-act="cellv" data-v="-1" aria-label="Lower">-</button><b>${r==='ma'?'Mom':'Dad'}, ${STATS[i]} ${k[r][i]}</b><button class="sq" data-act="cellv" data-v="1" aria-label="Raise">+</button></div>
<label for="stim" class="row2"><b>Room Stimulation</b><b id="stimv">${k.s}</b></label><input id="stim" type="range" min="0" max="100" value="${k.s}">
<div class="three" role="group" aria-label="How they are related">${KIN.map((x,j)=>`<button class="b w" data-act="kin" data-v="${j}" aria-pressed="${j===k.kin}">${x[0]}</button>`).join('')}</div>`,1)
  +`<section class="g" id="kitout" aria-live="polite">${kitOut()}</section>`
  +paper(`<h2>Will they even try?</h2><div class="three">${mini('cf','Comfort')}${mini('ct','Cats in room')}${mini('po','Poops')}</div><p><b>Comfort left: ${left}.</b> ${left<=-10?'Nobody will breed in here.':left<0?'Expect fights. Clean up or move a cat out.':left<5?'Fine. More comfort would help.':'Good. More kittens than fights.'}</p>`)
  +`<section class="dark"><h2>Worth knowing</h2><p>Each parent has a 15% chance to pass on one of its disorders. Nothing you place in the room changes that.</p><p>A fresh stray is never related to your cats. Bring one in when the family tree gets tight.</p></section>`;
}

// ---- cats: collars
function collars(){
  const L=COLLARS.filter(hasCollar),rest=COLLARS.length-L.length,T=S.team.filter(n=>L.some(c=>c.n===n)).slice(0,4),by=n=>COLLARS.find(c=>c.n===n),has=k=>T.some(n=>by(n).k.includes(k));
  return seg(CATS,'collars')+head('Pick four collars','One of each. Tap to add or take off.')
  +`<div class="ink"><div class="wood t2 g"><div class="team">${[0,1,2,3].map(i=>{const c=T[i]&&by(T[i]);return`<div>${FACE(c?c.c:'#5c473b',c?'#dedbd4':'#7d6a5d')}${c?c.n:'Empty'}</div>`}).join('')}</div><div class="card need t1" aria-live="polite" style="padding:13px 14px">${[['c','Hits up close'],['r','Hits from far'],['h','Can heal'],['t','Takes the hits']].map(([k,t])=>`<span class="${has(k)?'':'no'}">${has(k)?'✓':'✗'} ${t}</span>`).join('')}</div></div></div>`
  +(hasCollar(by('Cleric'))?'':'<p>No healer yet. You get one soon, so go home before the team is worn out.</p>')
  +`<section class="g8">${L.map(c=>{const on=T.includes(c.n);return`<button class="pick collar" data-act="team" data-v="${c.n}" aria-pressed="${on}" style="--c:${c.c}"><i></i><span><b class="nm">${c.n}</b>${c.d}${c.s?`<span>${c.s}</span>`:''}<span>${c.w}</span></span><em>${on?'On':T.length>3?'Full':'Add'}</em></button>`}).join('')}</section>`
  +(rest?`<p>${many(rest,'more collar')} to find. Each one shows up here when you unlock it.</p>`:'');
}

// ---- run: events
const SN={str:'Strength',dex:'Dexterity',con:'Constitution',int:'Intelligence',spd:'Speed',cha:'Charisma',lck:'Luck',none:'No check',coins:'Your coins'};
const SK=['str','dex','con','int','spd','cha','lck'];
const EV=EVENTS.map((e,i)=>Object.assign(e,{i}));
const evOpen=e=>(e.a==='any'||seen(e.a))&&(S.spoil||list(e.at).every(did));
const chance=st=>Math.min(95,Math.max(5,10*S.cat[SK.indexOf(st)]));
function evCard(e){
  const best=V.odds?Math.max(...e.o.filter(o=>SK.includes(o[1])).map(o=>chance(o[1])),0):0,j=S.jack;
  return wood(`<h2 style="font-size:27px">${e.n}</h2><p class="do">${e.tip}</p>`+e.o.map(([t,st,a,b,c,d])=>{
    const chk=SK.includes(st),p=chk&&V.odds?chance(st):0,rows=[];
    if(a===undefined)rows.push(['Results','Not in this guide yet']);
    else if(!chk&&b===undefined)rows.push(['You get',a||'Nothing']);
    else{const N='Nothing happens';if(a===b)rows.push(['Works',a||N]);else rows.push(['Works',a||N],...(b?[['Great',b]]:[]));if(c!==undefined&&(c||d))rows.push(...(c===d?[['Fails',c]]:[['Fails',c||N],...(d?[['Awful',d]]:[])]));else if(c==='')rows.push(['Fails',N])}
    return`<div class="opt"><h4>${t}<span>${SN[st]}${p?`, about ${p}%${p===best?' ★':''}`:''}</span></h4><dl>${rows.map(([x,y])=>`<dt>${x}</dt><dd>${y}</dd>`).join('')}</dl></div>`}).join('')
  +(e.jack?`<div class="opt"><h4>Coins you have given him<span>${j}</span></h4><div class="step"><button class="sq" data-act="jack" data-v="-5" aria-label="5 fewer">-</button><div class="bar"><i style="width:${Math.min(100,j)}%"></i></div><button class="sq" data-act="jack" data-v="5" aria-label="5 more">+</button></div><p>${j<25?25-j+' more until he gives you anything.':j<50?'One rare item each time.':j<100?'Two items each time.':'His best reward from now on.'}</p></div>`:''));
}
const words=t=>t.toLowerCase().replace(/[’']/g,'').split(/[^a-z0-9ü]+/).filter(Boolean);
function evList(){
  const q=words(V.q),ok=EV.filter(evOpen);
  const L=q.length?ok.filter(e=>{const h=words(e.n+' '+e.k+' '+(e.a==='any'?'':AREA[e.a].n));return q.every(w=>h.some(x=>x.startsWith(w)))}):ok.filter(e=>e.a===V.where&&(!e.who||met(PEOPLE.find(p=>p.id===e.who))));
  if(!L.length)return`<p>No match. Try one word from the title. If it still is not here, the event is not in this guide yet. Pick the choice that uses your best stat.</p>`;
  return L.map(e=>`<button class="pick go" data-act="ev" data-v="${e.i}" aria-expanded="${V.ev===e.i}"><span><b>${e.n}</b>${q.length?(e.a==='any'?'Anywhere':AREA[e.a].n):''}</span></button>${V.ev===e.i?evCard(e):''}`).join('');
}
function run(){
  const A=AREAS.filter(a=>seen(a.id)&&EVENTS.some(e=>e.a===a.id)),m=main();
  if(V.where!=='any'&&!A.some(a=>a.id===V.where))V.where=m&&A.some(a=>a.id===m.a)?m.a:'any';
  return seg(RUN,'run')+head('What should I pick?','Find the event by its title, or by where you are.')
  +`<label for="q" style="position:absolute;left:-9999px">Search events</label><input class="field" id="q" type="search" value="${esc(V.q)}" placeholder="Try: safe, rats, window" autocomplete="off" autocapitalize="off" spellcheck="false">`
  +`<div class="g8"><button class="pick" data-act="odds" aria-expanded="${V.odds}"><span><b>${V.odds?'Hide the odds':'Show odds for my cat'}</b>${V.odds?'Tap a stat, then change it.':'Put in its stats and see your chances.'}</span></button>${V.odds?paper(`<div class="stats n">${S.cat.map((v,i)=>`<button data-act="sel" data-v="${i}" aria-pressed="${V.sel===i}">${v}<small>${STATS[i]}</small></button>`).join('')}</div><div class="step"><button class="sq" data-act="catv" data-v="-1" aria-label="Lower">-</button><b>${SN[SK[V.sel]]} ${S.cat[V.sel]}</b><button class="sq" data-act="catv" data-v="1" aria-label="Raise">+</button></div><p>Each point is worth about 10%. Luck helps on top of that, and harder modes take some away.</p>`):''}</div>`
  +`<div class="chips" role="group" aria-label="Where">${[['any','Anywhere'],...A.map(a=>[a.id,a.n])].map(([k,t])=>`<button data-act="where" data-v="${k}" aria-pressed="${!V.q&&V.where===k}">${t}</button>`).join('')}</div>`
  +`<section class="g8" id="evs">${evList()}</section>`
  +(S.spoil?'':'<p>Events from new areas show up here when you get there.</p>');
}
// ---- run: reactions
function reactions(){
  const e=REACT[V.el];
  return seg(RUN,'reactions')+head('What happens if I use...','The game never explains this part.')
  +`<div class="els" role="group" aria-label="Element">${REACT.map((x,i)=>`<button data-act="el" data-v="${i}" aria-pressed="${i===V.el}" style="--c:${x.c}">${x.n}</button>`).join('')}</div>`
  +`<section aria-live="polite" class="g">${paper(e.r.map(([a,b,t,d])=>`<div class="re">${tile(a)}<svg viewBox="0 0 22 20" width="20" height="18" aria-hidden="true"><path d="M2 10H18M11 3L18 10 11 17" fill="none" stroke="#0d0c0c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>${tile(b)}<span><b>${t}</b>${d}</span></div>`).join(''))}<div class="red"><h2>${e.h}</h2><p>${e.t}</p></div></section>`
  +`<section class="dark"><h2>Free cover</h2><p>About half of all hits miss a cat in tall grass. Soak short grass, then stand in it.</p></section>`;
}

// ---- bosses
function bosses(){
  const G=[...AREAS.filter(a=>seen(a.id)&&BOSSES.some(b=>b.a===a.id)).map(a=>({id:a.id,act:a.act,t:a.n,l:BOSSES.filter(b=>b.a===a.id)})),
    ...BOSSES.filter(b=>b.a==='house'&&reach(b)).map(b=>({id:b.at,act:STEP[b.at].act,t:'At your house',house:1,l:[b]}))];
  const order=G.sort((a,b)=>STEPS.findIndex(s=>s.id===(a.house?a.id:AREA[a.id].open))-STEPS.findIndex(s=>s.id===(b.house?b.id:AREA[b.id].open))).reverse();
  return head('Bosses','Names stay hidden until you ask, or until you have beaten the area.')
  +order.map(g=>{const ok=g.l.every(shown);return`<section class="g8"><h2>${g.t}</h2>${ok?g.l.map(b=>go('boss-'+b.id,b.n,b.a==='house'?'Act '+g.act:b.k==='mid'?'Partway through':'At the end')).join(''):btn(g.house?'It is here. Who is it?':'I met a boss here. Show me','meet','w',`data-v="${g.id}"`)}</section>`}).join('')
  +`<section class="dark"><h2>Works on almost anyone</h2><p>Bleed, poison and burn keep working while you stay out of reach. Watch the marked tiles, and never bunch up.</p></section>`;
}
function boss(id){
  const b=BOSSES.find(x=>x.id===id);if(!b||!reach(b))return bosses();
  return`<a class="lnk" href="#bosses" style="margin:-14px 0 -16px;justify-self:start">All bosses</a>`+wood(`<h1 tabindex="-1" style="font-size:33px">${b.n}</h1><span class="small">${b.a==='house'?'At your house':AREA[b.a].n}${b.hp?`, about ${b.hp} health${/king|chubs|can|bunga|h3|mecha|kaiju|^g[23]$/.test(b.id)?' in all':''}`:''}</span><p class="do" style="font-size:20px">${b.do}</p>${b.board?board(b):''}`)+pairs(b.rows)
  +(b.a==='house'?'<p>Only retired cats can fight at the house. Bring four.</p>':'');
}

// ---- town
function town(){
  const L=PEOPLE.filter(met),rest=PEOPLE.length-L.length,j=PEOPLE.find(p=>p.early);
  return head('Who you are helping',L.length?'Tap + each time you send a cat down the pipe.':'Nobody yet. Clear the first area and they start showing up.')
  +(L.length?`<section class="g">${L.map((p,i)=>{const g=goal(p);return paper(`<div style="display:grid;grid-template-columns:minmax(0,1fr) 44px 44px;gap:8px;align-items:center"><div><h3>${p.n}</h3><span>${g.want}</span></div><button class="sq" data-act="send" data-k="${p.id}" data-v="-1" aria-label="One fewer for ${p.n}">-</button><button class="sq" data-act="send" data-k="${p.id}" data-v="1" aria-label="One more for ${p.n}">+</button></div><div class="bar"><i style="width:${g.pc}%"></i></div><p><b>${g.left} more</b> for ${g.what}. ${g.n?many(g.n,'cat')+' so far.':''}</p>`,i)}).join('')}</section>`:'')
  +(L.length?`<section class="dark"><h2>Who first?</h2><p>Tink. One kitten a day adds up fast, and seeing true stats makes every later kitten better. Then Frank, for the space.</p></section>`:'')
  +(!met(j)&&did('home')?btn('I met someone who sells furniture','know','',`data-v="${j.id}"`):'')
  +(rest&&L.length?`<p>${rest===1?'One more person moves':rest+' more people move'} in as you play.</p>`:'')
  +(did('alley')?'<p>If a run goes wrong, an old man turns up and keeps your fallen cats. The more he has, the more of your lost items he finds. Nothing to count there.</p>':'');
}

// ---- setup
const backup=()=>JSON.stringify({app:'mewgenics-guide',v:1,progress:S});
function setup(){
  return head('Set up your Switch 2','Do these once and the game feels a lot better.',['next','Back to Next'])+SW2
  +`<section class="g">${[['In your hands','Move with the buttons, tap the screen to pick targets. Hitting things by accident? You can switch touch off.'],['On the TV','Use a Joy-Con 2 as a mouse. If you hate chasing a cursor, change the input style to Controller.'],['Hard to see?','Turn down the old film effects in the settings. Busy maps get easier to read.'],['Playing on Steam too?','Link your Steam account in the game. You can bring a save over and send it back. It does not happen by itself, so upload before you switch.']].map(([a,b],i)=>paper(`<h3>${a}</h3><p>${b}</p>`,i)).join('')}</section>`
  +`<section class="g8"><h2>This guide</h2><button class="pick" style="grid-template-columns:minmax(0,1fr) 44px" role="switch" aria-checked="${S.spoil}" data-act="spoil"><span><b>Show spoilers</b>Every area, boss, collar and event, all acts.</span><b>${S.spoil?'On':'Off'}</b></button><p>Already playing? Go to Next and tap "I did it" until you catch up. It takes a few seconds.</p></section>`
  +`<section class="g8"><h2>Back up</h2><p>Your ticks live in this browser. Clearing its data erases them, so copy them somewhere now and then.</p>${btn('Copy my progress','copy')}<label for="paste">Paste copied progress here to bring it back</label><textarea class="field" id="paste" rows="3" autocomplete="off" spellcheck="false"></textarea>${btn('Read it','read')}${V.msg?`<p class="red" id="msg" role="status">${esc(V.msg)}</p>`:''}${V.pending?`<div class="two">${btn("Replace what's here",'restore','w')}${btn('Cancel','cancel')}</div>`:''}</section>`
  +`<section class="g8"><h2>Start over</h2>${btn(V.wipe?'Tap again to clear everything':'Clear my progress','wipe')}</section>`
  +`<footer><details><summary>Where this comes from</summary><ul>${SOURCES.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul></details><p>Checked December 30, 2026, against version 1.1 guides. Boards show the idea of a fight, not the exact map. Event odds are estimates.</p><p>Unofficial fan guide. Mewgenics belongs to Edmund McMillen and Tyler Glaiel. The drawings here are original.</p></footer>`;
}

// A saved file or pasted text is checked field by field, so a damaged one can't break the guide.
function clean(p){
  const o=fresh(),num=(v,a,b,d)=>Number.isInteger(v)&&v>=a&&v<=b?v:d,seven=(a,d)=>Array.isArray(a)&&a.length===7?a.map(v=>num(v,-20,99,5)):d;
  if(!p||typeof p!=='object')return o;
  for(const s of STEPS)if(p.done?.[s.id]&&(s.needs||[]).every(x=>o.done[x]))o.done[s.id]=1;
  for(let i=0;i<3;i++)for(const s of STEPS)if(p.done?.[s.id]&&(s.needs||[]).every(x=>o.done[x]))o.done[s.id]=1;
  for(const c of COLLARS)if(p.got?.[c.n])o.got[c.n]=1;
  for(const q of PEOPLE){const n=num(p.n?.[q.id],0,9999,0);if(n)o.n[q.id]=n;if(p.knows?.[q.id])o.knows[q.id]=1}
  for(const k of[...AREAS,...STEPS].map(x=>x.id))if(p.met?.[k])o.met[k]=1;
  if(STEP[p.main])o.main=p.main;o.spoil=p.spoil===true;
  if(Array.isArray(p.team))o.team=[...new Set(p.team)].filter(n=>COLLARS.some(c=>c.n===n)).slice(0,4);
  o.cat=seven(p.cat,o.cat);o.jack=num(p.jack,0,9999,0);
  const k=p.kit||{};o.kit={ma:seven(k.ma,o.kit.ma),pa:seven(k.pa,o.kit.pa),s:num(k.s,0,100,0),kin:num(k.kin,0,2,0),cf:num(k.cf,-20,99,0),ct:num(k.ct,1,30,2),po:num(k.po,0,50,0)};
  return o;
}
try{Object.assign(S,clean(JSON.parse(localStorage.getItem(KEY)||'{}')))}catch(e){}

// ---- pages
const R={next,tips,cats,kittens,collars,run,reactions,bosses,town,setup};
const HOME={next:'next',tips:'next',setup:'next',cats:'cats',kittens:'cats',collars:'cats',run:'run',reactions:'run',bosses:'bosses',town:'town'};
const route=()=>{const h=location.hash.slice(1);return Object.hasOwn(R,h)||h.startsWith('boss-')?h:'next'};
let last='',timer=0;
function draw(){
  const r=route(),moved=r!==last,el=document.activeElement,key=!moved&&el&&view.contains(el)?(el.id?'#'+el.id:JSON.stringify(el.dataset)):'';
  if(moved){V.msg='';V.pending=null;V.wipe=false;V.keep={};if(last==='next')V.just=''}
  view.innerHTML=r.startsWith('boss-')?boss(r.slice(5)):R[r]();
  const h=HOME[r]||'bosses';
  $('nav div').innerHTML=[['next','Next'],['cats','Cats'],['run','Run'],['bosses','Bosses'],['town','Town']].map(([k,t])=>`<a href="#${k}" ${k===h?'aria-current="page"':''}>${ico(k)}${t}</a>`).join('');
  if(moved){if(last){scrollTo(0,0);$('h1')?.focus({preventScroll:true})}last=r}
  else if(key)(key[0]==='#'?$(key):[...view.querySelectorAll('[data-act]')].find(b=>JSON.stringify(b.dataset)===key))?.focus({preventScroll:true});
}
function toast(t,act){$('#toast').innerHTML=t?`<div class="toast"><span>${t}</span><button data-act="${act}">Undo</button></div>`:'';clearTimeout(timer);if(t)timer=setTimeout(()=>toast(''),9000)}
const bump=(o,k,d,a,b)=>{o[k]=Math.min(b,Math.max(a,(o[k]||0)+d))};
const DO={
  more(){V.more=!V.more},
  did(d){const s=STEP[d.v];if(!s||did(d.v))return;S.done[d.v]=1;S.main='';V.just=d.v;V.undo=d.v;V.more=false;V.act=0;V.node='';toast(esc(s.t)+': done','undid');scrollTo(0,0)},
  undid(){if(V.undo)delete S.done[V.undo];S.main=V.undo;V.undo=V.just='';toast('')},
  main(d){S.main=d.v;V.more=false;V.just='';V.act=0;V.node='';scrollTo(0,0)},
  got(d){S.got[d.v]?delete S.got[d.v]:S.got[d.v]=1;V.keep[d.v]=1},
  tip(){tipOff=true;try{localStorage.setItem(KEY+'-tip','1')}catch(e){}},
  gotall(){COLLARS.filter(c=>c.at&&did(c.at)).forEach(c=>S.got[c.n]=1);V.keep={}},
  act(d){V.act=+d.v;V.node=''},node(d){V.node=d.v;V.act=AREA[d.v].act},
  goboss(){},goev(d){V.where=d.v;V.q='';V.ev=''},
  meet(d){S.met[d.v]=1},
  tr(d){V.tr[d.v]=!V.tr[d.v]},
  cell(d){V.cell=[d.k,+d.v]},cellv(d){const[r,i]=V.cell;bump(S.kit[r],i,+d.v,0,20)},
  kin(d){S.kit.kin=+d.v},kit(d){bump(S.kit,d.k,+d.v,...{cf:[-20,99],ct:[1,30],po:[0,50]}[d.k])},
  team(d){const L=COLLARS.filter(hasCollar).map(c=>c.n),T=S.team.filter(n=>L.includes(n));S.team=T.includes(d.v)?T.filter(n=>n!==d.v):T.length<4?[...T,d.v]:T},
  odds(){V.odds=!V.odds},sel(d){V.sel=+d.v},catv(d){bump(S.cat,V.sel,+d.v,-10,40)},
  where(d){V.where=d.v;V.q='';V.ev=''},ev(d){V.ev=V.ev===+d.v?'':+d.v},jack(d){bump(S,'jack',+d.v,0,9999)},
  el(d){V.el=+d.v},send(d){bump(S.n,d.k,+d.v,0,9999)},know(d){S.knows[d.v]=1},
  spoil(){S.spoil=!S.spoil},
  copy(){const t=backup(),no=()=>{V.msg='Copying was blocked. The text is in the box below, so copy it by hand.';draw();$('#paste').value=t;$('#paste').select()};
    try{navigator.clipboard.writeText(t).then(()=>{V.msg='Copied. Paste it into a note to keep it.';draw()},no)}catch(e){no()}},
  read(){V.pending=null;try{const o=JSON.parse($('#paste').value);if(o.app!=='mewgenics-guide'||!o.progress)throw 0;V.pending=clean(o.progress);V.msg='Found a backup with '+many(Object.keys(V.pending.done).length,'goal')+' done.'}catch(e){V.msg="That isn't a backup from this guide."}},
  restore(){if(V.pending)Object.assign(S,V.pending);V.pending=null;V.msg='Done. Welcome back.'},cancel(){V.pending=null;V.msg=''},
  wipe(){if(V.wipe){Object.assign(S,fresh());V.wipe=false;V.msg='';toast('')}else V.wipe=true}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;DO[b.dataset.act](b.dataset);save();if(b.tagName!=='A')draw()});
document.addEventListener('input',e=>{
  if(e.target.id==='stim'){S.kit.s=+e.target.value;$('#stimv').textContent=S.kit.s;$('#kitout').innerHTML=kitOut();save()}
  if(e.target.id==='q'){V.q=e.target.value;V.ev='';$('#evs').innerHTML=evList();document.querySelectorAll('.chips button').forEach(b=>b.setAttribute('aria-pressed',!V.q&&b.dataset.v===V.where))}
});
addEventListener('hashchange',draw);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({q:V.q,where:V.where,ev:V.ev,odds:V.odds,el:V.el,act:V.act,node:V.node}));
const start=d=>{for(const k of['q','where','ev','odds','el','act','node'])if(d&&d[k]!==undefined)V[k]=d[k];draw()};
hot?.ready?hot.ready(start):start(hot?.data);
}
