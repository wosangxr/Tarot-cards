{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const wait=ms=>new Promise(r=>setTimeout(r,calm.matches?0:ms));
const blocks=t=>t.trim().split(/\n\s*\n/).map(b=>b.split('\n').map(x=>x.trim()));

/* ข้อความทุกคำในหน้าเว็บ แยกตามภาษา */
const T={
th:{
  title:'ห้องไพ่ใต้แสงเทียน',lead:'นั่งลงก่อน แล้วบอกว่าอยากรู้เรื่องอะไร',toLang:'EN',toLangFull:'Switch to English',back:'ย้อนกลับ',
  deckLink:'ตำราไพ่ 78 ใบ',tableLink:'กลับไปที่โต๊ะ',stepsLabel:'ขั้นตอนการดูดวง',steps:['เลือกเรื่อง','ตั้งคำถาม','สับไพ่','ตัดไพ่','เลือกไพ่','เปิดไพ่'],
  foot:['คำทำนายมีไว้เพื่อความเพลิดเพลินและทบทวนตัวเอง ไม่ใช่คำแนะนำทางการแพทย์ กฎหมาย หรือการเงิน','ภาพไพ่ Rider–Waite ปี 1909 วาดโดย Pamela Colman Smith จาก Wikimedia Commons'],
  suit:{m:['ไพ่ชุดใหญ่','Major Arcana 22 ใบ','เหตุการณ์สำคัญ จุดเปลี่ยนใหญ่ และบทเรียนของชีวิต'],w:['ไม้เท้า','Wands 14 ใบ','การงาน ความคิดสร้างสรรค์ แพชชัน'],c:['ถ้วย','Cups 14 ใบ','ความรัก ความรู้สึก อารมณ์'],s:['ดาบ','Swords 14 ใบ','ปัญหา อุปสรรค ความคิด การตัดสินใจ'],p:['เหรียญ','Pentacles 14 ใบ','การเงิน ทรัพย์สิน ความมั่นคง']},
  whole:['ทั้งสำรับ','78 ใบ','ดูทุกใบเรียงตามชุด'],
  topic:{all:['ภาพรวมชีวิต',['ตอนนี้ฉันควรใส่ใจเรื่องอะไรมากที่สุด','อะไรกำลังรอให้ฉันมองเห็น','วันนี้ฉันควรวางใจไว้ตรงไหน']],love:['ความรัก',['ความสัมพันธ์นี้กำลังไปทางไหน','ฉันควรเข้าใจอะไรเกี่ยวกับหัวใจตัวเอง','อะไรขวางความรักของฉันอยู่']],work:['การงาน',['ฉันควรเดินต่อหรือเปลี่ยนทิศทาง','จุดแข็งที่ฉันยังใช้ไม่เต็มที่คืออะไร','งานที่ทำอยู่กำลังสอนอะไรฉัน']],money:['การเงิน',['ฉันควรปรับนิสัยการเงินเรื่องไหน','อะไรทำให้เงินของฉันติดขัด','ฉันควรมองความมั่นคงอย่างไร']]},
  pos:{1:[['คำตอบของคุณ','']],3:[['อดีต','สิ่งที่พาคุณมาถึงตรงนี้'],['ปัจจุบัน','สิ่งที่อยู่ตรงหน้าคุณตอนนี้'],['อนาคต','แนวโน้มถ้ายังเดินทางนี้ต่อ']]},
  side:['หัวตั้ง','กลับหัว'],about:t=>'เรื่อง'+t,
  askTopic:'เรื่องที่อยากรู้',askN:'จำนวนไพ่',one:['ไพ่ 1 ใบ','คำตอบสั้น หรือดวงวันนี้'],three:['ไพ่ 3 ใบ','อดีต ปัจจุบัน อนาคต'],toAsk:'ไปตั้งคำถาม',
  need:['เลือกเรื่องและจำนวนไพ่ก่อน','เลือกเรื่องที่อยากรู้ก่อน','เลือกจำนวนไพ่ก่อน'],
  askT:'ตั้งคำถามไว้ในใจ',askL:t=>`หายใจเข้าลึก ๆ แล้วนึกถึงเรื่อง${t}ที่อยากรู้`,q:'คำถามของคุณ (ไม่พิมพ์ก็ได้)',eg:'เช่น ',
  qHint:'คำถามจะแสดงคู่กับไพ่เพื่อเตือนใจตอนอ่าน คำทำนายมาจากความหมายของไพ่ ไม่ได้วิเคราะห์ข้อความที่พิมพ์ และไม่ถูกส่งไปที่ไหน',
  rev:'ใช้ไพ่กลับหัวด้วย',revHint:'ไพ่ที่ออกมากลับหัวจะมีความหมายอีกด้านหนึ่ง',toShuf:'ไปสับไพ่',
  shufT:'สับไพ่',shufL:'กดเริ่ม แล้วนึกถึงคำถามไว้ หยุดเมื่อรู้สึกว่าพอ',shufGo:'เริ่มสับไพ่',shufStop:'หยุดสับ',rounds:n=>`สับไปแล้ว ${n} รอบ หยุดเมื่อรู้สึกว่าพอ`,
  cutT:'ตัดไพ่',cutL:'ไพ่ถูกแบ่งเป็นสามกอง เลือกกองที่ดึงสายตาคุณ กองนั้นจะขึ้นไปอยู่บนสุด',piles:['กองซ้าย','กองกลาง','กองขวา'],
  pickT:n=>`เลือกไพ่ ${n} ใบ`,fan:'ไพ่คว่ำ 78 ใบ ใช้ปุ่มลูกศรเพื่อเลื่อน',down:n=>`ไพ่คว่ำใบที่ ${n}`,pick1:'ลากสายตาไปตามไพ่ แล้วแตะใบที่รู้สึกว่าใช่',next:p=>`ใบต่อไปคือ${p[0]} ${p[1]}`,full:'ได้ไพ่ครบแล้ว ถ้าอยากเปลี่ยน แตะไพ่ที่เลือกไว้เพื่อคืนกลับ',undo:p=>'คืนไพ่'+p,auto:'สุ่มเลือกให้',toRead:'ไปเปิดไพ่',picked:p=>`เลือกไพ่${p}แล้ว`,
  readT:'เปิดไพ่',tap:'แตะไพ่เพื่อเปิด',open:p=>'เปิดไพ่'+p,more:c=>'ดูภาพและความหมายเต็มของ'+c,speaks:s=>`${s[0]}พูดถึง${s[2]}`,
  copy:'คัดลอกคำทำนาย',copied:'คัดลอกแล้ว',noCopy:'คัดลอกไม่ได้ ลองเลือกข้อความเอง',again:'ดูดวงอีกครั้ง',tip:'คำแนะนำ',colon:'',sum:'ภาพรวม',and:'และ',
  maj1:(c,p)=>`ไพ่ชุดใหญ่มีใบเดียวคือ${c} ในตำแหน่ง${p} ให้น้ำหนักกับใบนี้มากที่สุด`,majN:n=>`มีไพ่ชุดใหญ่ ${n} ใบ เรื่องนี้แตะจุดเปลี่ยนหรือบทเรียนสำคัญ มากกว่าเรื่องที่ผ่านมาแล้วผ่านไป`,maj0:'ไม่มีไพ่ชุดใหญ่เลย เรื่องนี้อยู่ในชีวิตประจำวัน และขยับได้ด้วยการกระทำเล็ก ๆ ของคุณ',
  deckT:'ตำราไพ่',deckL:'ไพ่ชุดใหญ่ 22 ใบพูดถึงจุดเปลี่ยนของชีวิต ส่วนไพ่ชุดเล็ก 56 ใบพูดถึงเรื่องในแต่ละวัน แบ่งเป็นสี่ชุด แตะไพ่เพื่ออ่านความหมาย',prev:'ใบก่อนหน้า',nextC:'ใบถัดไป',close:'ปิด'},
en:{
  title:'The Candlelit Tarot Room',lead:'Take a seat and tell the cards what you want to know',toLang:'ไทย',toLangFull:'เปลี่ยนเป็นภาษาไทย',back:'Go back',
  deckLink:'All 78 cards',tableLink:'Back to the table',stepsLabel:'Steps of the reading',steps:['Choose','Ask','Shuffle','Cut','Pick','Reveal'],
  foot:['Readings are for enjoyment and reflection. They are not medical, legal or financial advice.','Rider–Waite cards, 1909, drawn by Pamela Colman Smith, from Wikimedia Commons'],
  suit:{m:['Major Arcana','22 cards','key events, big turning points and life lessons'],w:['Wands','14 cards','work, creativity and passion'],c:['Cups','14 cards','love, feelings and emotions'],s:['Swords','14 cards','problems, obstacles, thoughts and decisions'],p:['Pentacles','14 cards','money, property and security']},
  whole:['Whole deck','78 cards','every card, suit by suit'],
  topic:{all:['Life overview',['What deserves my attention most right now?','What is waiting for me to notice it?','Where should I rest my mind today?']],love:['Love',['Where is this relationship heading?','What should I understand about my own heart?','What stands in the way of my love?']],work:['Work',['Should I carry on or change direction?','Which strength am I not using fully?','What is my current work teaching me?']],money:['Money',['Which money habit should I change?','What is holding up my finances?','How should I think about security?']]},
  pos:{1:[['Your answer','']],3:[['Past','What brought you here'],['Present','What is in front of you now'],['Future','Where this path is leading']]},
  side:['upright','reversed'],about:t=>t,
  askTopic:'What do you want to know about?',askN:'How many cards?',one:['1 card','A short answer or a card for today'],three:['3 cards','Past, present, future'],toAsk:'Ask a question',
  need:['Choose a topic and the number of cards first','Choose a topic first','Choose the number of cards first'],
  askT:'Hold a question in mind',askL:t=>`Take a deep breath and think of what you want to know. Topic: ${t.toLowerCase()}`,q:'Your question (optional)',eg:'For example: ',
  qHint:'Your question is shown beside the cards as a reminder. The reading comes from the meaning of the cards, not from what you type, and your text is not sent anywhere.',
  rev:'Use reversed cards',revHint:'A card that comes out upside down shows its other side',toShuf:'Go to the shuffle',
  shufT:'Shuffle the cards',shufL:'Press start and think of your question. Stop when it feels right.',shufGo:'Start shuffling',shufStop:'Stop',rounds:n=>`Shuffled ${n} ${n===1?'time':'times'}. Stop when it feels right.`,
  cutT:'Cut the deck',cutL:'The deck is in three piles. Choose the one that draws your eye, and it goes on top.',piles:['Left pile','Middle pile','Right pile'],
  pickT:n=>n===1?'Pick 1 card':`Pick ${n} cards`,fan:'78 face-down cards. Use the arrow keys to move.',down:n=>`Face-down card ${n}`,pick1:'Let your eyes travel along the cards and tap the one that feels right',next:p=>`Next is the ${p[0].toLowerCase()}: ${p[1][0].toLowerCase()+p[1].slice(1)}`,full:'You have all your cards. To change one, tap it to put it back.',undo:p=>`Put back the card for ${p}`,auto:'Pick one for me',toRead:'Reveal the cards',picked:p=>`Card picked for ${p}`,
  readT:'Reveal the cards',tap:'Tap the card to reveal it',open:p=>`Reveal ${p}`,more:c=>`See the picture and full meaning of ${c}`,speaks:s=>`${s[0]} speak of ${s[2]}`.replace('Arcana speak','Arcana cards speak'),
  copy:'Copy the reading',copied:'Copied',noCopy:'Could not copy. Select the text instead.',again:'New reading',tip:'Advice',colon:':',
  maj1:(c,p)=>`The only Major Arcana card is ${c}, in the ${p.toLowerCase()} position. Give this one the most weight.`,majN:n=>`There are ${n} Major Arcana cards. This touches a turning point or an important lesson, not something that will simply pass.`,maj0:'There are no Major Arcana cards. This belongs to everyday life, and your own small actions can move it.',
  deckT:'The cards',deckL:'The 22 Major Arcana speak of turning points in life. The 56 Minor Arcana speak of day-to-day matters, in four suits. Tap a card to read its meaning.',prev:'Previous',nextC:'Next',close:'Close'}};

const EN=blocks(window.DECK_TEXT_EN);
const read=(k,r,rest)=>({k,g:[rest[0],rest[1]],love:rest[2].split('|'),work:rest[3].split('|'),money:rest[4].split('|'),tip:rest[5]});
const DECK=blocks(window.DECK_TEXT).map((l,i)=>{
  const [id,en,th,ku,kr]=l[0].split('|'),[eid,eu,er]=EN[i][0].split('|');
  if(eid!==id)throw Error('card order differs: '+id);
  return {id,suit:id[0],img:`cards/${id}.jpg`,th:{name:th,...read([ku,kr],0,l.slice(1))},en:{name:en,...read([eu,er],0,EN[i].slice(1))}};
});
for(const s in STORY.tone){const w=STORY.tone[s].split(' ');DECK.filter(c=>c.suit===s).forEach((c,i)=>c.tone=w[i])}
const VIEW=['','home','ask','shuffle','cut','pick','read'],BACK={2:1,3:2,4:3,5:3,6:5};
const blank=()=>({step:1,topic:null,n:0,q:'',rev:true,order:[],picks:[],open:[]});
let S=blank(),L='th',busy=false,stopShuffle=null,filter='all';
try{if(localStorage.getItem('tarot-lang')==='en')L='en'}catch{}
let t=T[L];

/* จำเกมที่เล่นค้างไว้ในแท็บนี้ เผื่อรีเฟรชหน้า ปิดแท็บแล้วเบราว์เซอร์ล้างให้ */
const SAVE='tarot-game';
function save(){try{if(S.step>1||S.topic||S.n)sessionStorage.setItem(SAVE,JSON.stringify(S));else sessionStorage.removeItem(SAVE)}catch{}}
function saved(){try{return JSON.parse(sessionStorage.getItem(SAVE))}catch{return null}}
/* ข้อมูลที่ไม่ครบหรือเสีย ให้เริ่มใหม่ดีกว่าเปิดหน้าค้าง */
function valid(s){
  try{
    const has=k=>Object.hasOwn(T.th.topic,k),at=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
    return at(s.step-1,6)&&typeof s.q==='string'&&(s.topic===null||has(s.topic))&&[0,1,3].includes(s.n)&&(s.step<2||has(s.topic)&&s.n>0)
      &&(s.step<4&&!s.order.length||s.order.length===78&&new Set(s.order.map(x=>x[0])).size===78&&s.order.every(([i,v])=>at(i,78)&&at(v,2)))
      &&s.picks.length<=3&&s.picks.every(p=>p===null||at(p,78))&&s.open.every(i=>at(i,s.n))
      &&(s.step<6||s.picks.length===s.n&&!s.picks.includes(null));
  }catch{return false}
}
const inDeck=()=>location.hash==='#deck';

const rnd=n=>{const a=new Uint32Array(1),m=2**32-2**32%n;do crypto.getRandomValues(a);while(a[0]>=m);return a[0]%n};
function shuffle(){
  const o=S.order.length?S.order.map(x=>x[0]):DECK.map((_,i)=>i);
  for(let i=o.length-1;i>0;i--){const j=rnd(i+1);[o[i],o[j]]=[o[j],o[i]]}
  S.order=o.map(i=>[i,S.rev&&rnd(2)?1:0]);
}
const say=x=>$('#live').textContent=x;
function flare(){const f=$('.flare');f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}

function go(step){stopShuffle?.();S.step=step;busy=false;save();render();scrollTo(0,0);if(step>1)$('#stage h2')?.focus({preventScroll:true})}
function render(){
  const deck=inDeck();
  document.documentElement.lang=L;document.title=t.title;
  document.body.dataset.view=deck?'deck':VIEW[S.step];
  $('#brand').textContent=t.title;
  const lg=$('#lang');lg.textContent=t.toLang;lg.lang=L==='th'?'en':'th';lg.title=t.toLangFull;lg.setAttribute('aria-label',t.toLangFull);
  const bk=$('#back');bk.title=t.back;bk.setAttribute('aria-label',t.back);
  $('#navDeck').textContent=deck?t.tableLink:t.deckLink;$('#navDeck').href=deck?'#table':'#deck';
  $('footer').innerHTML=t.foot.join('<br>');
  $('#steps').setAttribute('aria-label',t.stepsLabel);
  $('#steps').innerHTML=t.steps.map((x,i)=>`<li class="${i+1<S.step?'done':''}" ${i+1===S.step?'aria-current="step"':''}><b>${i+1}</b><span>${x}</span></li>`).join('');
  (deck?viewDeck:[,viewHome,viewAsk,viewShuffle,viewCut,viewPick,viewRead][S.step])();
  drawBack();
}
/* เปิดไพ่ใบแรกแล้วจะย้อนไปเลือกใหม่ไม่ได้ */
function drawBack(){$('#back').hidden=!inDeck()&&(S.step===1||S.step===6&&S.open.length>0)}
function goBack(){if(inDeck())location.hash='table';else go(BACK[S.step])}
function setLang(){
  const old=t;L=L==='th'?'en':'th';t=T[L];try{localStorage.setItem('tarot-lang',L)}catch{}
  if(S.topic){const i=old.topic[S.topic][1].indexOf(S.q);if(i>=0)S.q=t.topic[S.topic][1][i]}
  stopShuffle?.();busy=false;const y=scrollY;render();scrollTo(0,y);
}

function viewHome(){
  $('#stage').innerHTML=`<h1>${t.title}</h1>
  <p class="lead">${t.lead}</p>
  <div class="setup"><fieldset><legend>${t.askTopic}</legend><div class="pick">${Object.entries(t.topic).map(([k,v])=>`<button data-topic="${k}" aria-pressed="${S.topic===k}"><b>${v[0]}</b></button>`).join('')}</div></fieldset>
  <fieldset><legend>${t.askN}</legend><div class="pick two">${[[1,t.one],[3,t.three]].map(([n,x])=>`<button data-n="${n}" aria-pressed="${S.n===n}"><b>${x[0]}</b><small>${x[1]}</small></button>`).join('')}</div></fieldset></div>
  <p class="warn" id="warn" role="alert"></p><button class="go" id="start">${t.toAsk}</button>`;
}
function viewAsk(){
  const [name,ideas]=t.topic[S.topic];
  $('#stage').innerHTML=`<h2 tabindex="-1">${t.askT}</h2><p class="lead">${t.askL(name)}</p>
  <div class="sheet"><label for="q">${t.q}</label><textarea id="q" maxlength="200" placeholder="${t.eg}${ideas[0]}">${esc(S.q)}</textarea>
  <div class="ideas">${ideas.map(x=>`<button data-idea="${x}">${x}</button>`).join('')}</div>
  <p class="hint">${t.qHint}</p>
  <label class="sw"><input type="checkbox" id="rev" ${S.rev?'checked':''}><span>${t.rev}<br><span class="hint">${t.revHint}</span></span></label></div>
  <button class="go" data-go="3">${t.toShuf}</button>`;
}
function viewShuffle(){
  $('#stage').innerHTML=`<h2 tabindex="-1">${t.shufT}</h2><p class="lead" id="msg">${t.shufL}</p>
  <div class="deck">${Array.from({length:14},(_,i)=>`<div class="bk" style="translate:${i*.7}px ${-i*1.2}px"></div>`).join('')}</div>
  <button class="go" id="shuf">${t.shufGo}</button>`;
}
function toggleShuffle(){
  if(stopShuffle){stopShuffle();go(4);return}
  let on=true,rounds=0;const cs=$$('.deck .bk'),w=Math.min(innerWidth*.3,210);
  $('#shuf').textContent=t.shufStop;
  const spin=()=>{if(!on)return;shuffle();rounds++;$('#msg').textContent=t.rounds(rounds);
    if(!calm.matches)cs.forEach((c,i)=>{const d=i%2?1:-1,x=d*(w*.35+Math.random()*w*.65),y=(Math.random()-.5)*70,r=d*(6+Math.random()*24);
      c.animate([{transform:'none'},{transform:`translate(${x}px,${y}px) rotate(${r}deg)`,offset:.45},{transform:'none'}],{duration:640,delay:i*14,easing:'ease-in-out'})})};
  const id=setInterval(spin,860);
  stopShuffle=()=>{on=false;clearInterval(id);stopShuffle=null};
  spin();
}
function viewCut(){
  $('#stage').innerHTML=`<h2 tabindex="-1">${t.cutT}</h2><p class="lead">${t.cutL}</p>
  <div class="piles">${[0,1,2].map(k=>`<button class="pile" data-pile="${k}" aria-label="${t.piles[k]}">${Array.from({length:7},(_,i)=>`<span class="bk" style="translate:${i*.6}px ${-i*1.6}px"></span>`).join('')}</button>`).join('')}</div>`;
}
async function cut(k){
  if(busy)return;busy=true;const piles=$$('.pile');
  piles.forEach((p,i)=>p.classList.add(i===k?'up':'off'));
  await wait(650);if(!piles[0].isConnected)return;
  const a=[0,1,2].map(i=>S.order.slice(i*26,i*26+26));
  S.order=[...a[k],...a.filter((_,i)=>i!==k).flat()];S.picks=[];S.open=[];go(5);
}
function viewPick(){
  $('#stage').innerHTML=`<h2 tabindex="-1">${t.pickT(S.n)}</h2><p class="lead" id="msg"></p>
  <div class="slots">${t.pos[S.n].map((p,i)=>`<div class="slot" data-slot="${i}"></div>`).join('')}</div>
  <div class="fan" role="group" aria-label="${t.fan}"></div>
  <div class="row" id="acts"></div>`;
  layoutFan();drawPick();
}
function layoutFan(){
  const f=$('.fan');if(!f)return;const W=f.clientWidth,rows=W<700?3:2,per=78/rows,cw=W<700?58:88,ch=cw*1.73,arc=W<700?16:44,gap=W<700?ch*.8:ch*.86;
  f.style.height=gap*(rows-1)+ch+arc+26+'px';
  f.innerHTML=S.order.map((_,i)=>{const r=Math.floor(i/per),x=(i%per)/(per-1)-.5;
    return `<button class="bk${S.picks.includes(i)?' gone':''}" data-c="${i}" tabindex="${i?-1:0}" aria-label="${t.down(i+1)}" style="width:${cw}px;left:${(x+.5)*(W-cw)}px;top:${18+r*gap}px;--y:${(x*x*4*arc).toFixed(1)}px;--r:${(x*(W<700?10:18)).toFixed(1)}deg"></button>`}).join('');
}
const slot=()=>Array.from({length:S.n},(_,i)=>S.picks[i]??null).indexOf(null);
function drawPick(){
  const next=slot(),left=next>=0,P=t.pos[S.n];
  $('#msg').textContent=left?(S.n===1?t.pick1:t.next(P[next])):t.full;
  $$('.slot').forEach((s,i)=>s.innerHTML=(S.picks[i]!=null?`<button class="bk" data-undo="${i}" aria-label="${t.undo(P[i][0])}"></button>`:'<i></i>')+`<span>${P[i][0]}</span>`);
  $('#acts').innerHTML=left?`<button class="quiet" id="auto">${t.auto}</button>`:`<button class="go" data-go="6">${t.toRead}</button>`;
}
async function pick(i){
  const n=slot();if(n<0||S.picks.includes(i))return;
  const b=$(`[data-c="${i}"]`),a=b.getBoundingClientRect(),z=$(`[data-slot="${n}"]`).firstElementChild.getBoundingClientRect();
  b.classList.add('gone');S.picks[n]=i;
  if(!calm.matches){const f=document.createElement('div');f.className='bk fly';f.style.cssText=`left:${z.left}px;top:${z.top}px;width:${z.width}px`;document.body.append(f);
    const fl=f.animate([{transform:`translate(${a.left-z.left}px,${a.top-z.top}px) scale(${b.offsetWidth/z.width})`},{transform:'none'}],{duration:480,easing:'cubic-bezier(.3,.1,.2,1)'});await Promise.race([fl.finished,wait(560)]);f.remove()}
  if(!$('#acts'))return;drawPick();say(t.picked(t.pos[S.n][n][0]));
  /* ครบแล้ว เลื่อนลงไปที่ปุ่มเปิดไพ่ให้เอง */
  const open=slot()<0&&$('#acts .go');
  if(open){open.focus({preventScroll:true});$('#acts').scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'nearest'})}
}
const drawn=()=>S.picks.map(p=>({c:DECK[S.order[p][0]],r:S.order[p][1]}));
const areas=()=>S.topic==='all'?['love','work','money']:[S.topic];
const sub=(c,r)=>L==='th'?`${c.en.name} ${t.side[r]}`:t.side[r];
const lead=(x,i)=>S.n===3?`${STORY[L].suit[i][x.c.suit]} ${STORY[L].weight[i][x.c.tone[x.r]]}`:'';
function cardText({c,r},i){
  const x=c[L],lines=areas().map(k=>`<p><b>${t.topic[k][0]}${t.colon}</b> ${x[k][r]}</p>`).join(''),core=`<p>${x.g[r]}</p>`;
  return `<h3>${x.name}<small>${sub(c,r)}</small></h3><p class="keys">${x.k[r]}</p>${S.n===3?`<p>${lead({c,r},i)}</p>`:''}${S.topic==='all'?core+lines:lines+core}<p class="tip">${x.tip}</p>
  <p class="hint">${t.speaks(t.suit[c.suit])}</p>`;
}
function viewRead(){
  const d=drawn(),P=t.pos[S.n];
  $('#stage').innerHTML=`<h2 tabindex="-1">${t.readT}</h2><p class="ask">${S.q.trim()?esc(S.q.trim()):t.about(t.topic[S.topic][0])}</p>
  <div class="spread ${S.n===1?'one':''}">${d.map((x,i)=>`<article class="read"><p>${P[i][0]}</p><button class="flip" data-flip="${i}"><span><i class="bk"></i><em class="${x.r?'rev':''}"></em></span></button><div class="txt"></div></article>`).join('')}</div>
  <div id="sum" class="sum" style="width:100%"></div>`;
  d.forEach((x,i)=>{new Image().src=x.c.img;fillCard(i,x)});fillSum();
}
const face=c=>`<img src="${c.img}" alt="${c.en.name}">`;
function fillCard(i,x){
  const b=$(`[data-flip="${i}"]`),o=S.open.includes(i),el=b.nextElementSibling,p=t.pos[S.n][i];
  if(o)b.querySelector('em').innerHTML=face(x.c);
  b.classList.toggle('open',o);b.setAttribute('aria-label',o?t.more(x.c[L].name):t.open(p[0]));
  el.innerHTML=o?cardText(x,i):`<p class="wait" style="text-align:center">${t.tap}</p>`;
}
async function flip(i){
  const x=drawn()[i];if(S.open.includes(i)){showCard(DECK.indexOf(x.c));return}
  S.open.push(i);drawBack();const b=$(`[data-flip="${i}"]`);b.querySelector('em').innerHTML=face(x.c);b.classList.add('open');flare();
  await wait(620);if(!b.isConnected)return;fillCard(i,x);say(`${t.pos[S.n][i][0]}: ${x.c[L].name}, ${t.side[x.r]}`);fillSum();
}
function story(){
  const d=drawn(),X=STORY[L],P=t.pos[3],w=d.map(x=>x.c.tone[x.r]),nm=d.map(x=>x.c[L].name+(x.r?` (${t.side[1]})`:'')),lv={'-':0,o:1,'+':2};
  const step=lv[w[1]]-lv[w[0]],[head,end]=X.end[w[1]+w[2]];
  const maj=d.map((x,i)=>[x,i]).filter(([x])=>x.c.suit==='m');
  return {head,w,text:[X.from[step>0?'up':step<0?'down':w[1]](X.topic[S.topic],nm[0],nm[1]),end(nm[2]),
    X.thread(d.map(x=>X.theme[x.c.suit]).filter((x,i,a)=>x!==a[i-1]))+' '+(maj.length===1?t.maj1(maj[0][0].c[L].name,P[maj[0][1]][0]):maj.length?t.majN(maj.length):t.maj0)]};
}
const candle=(x,i)=>`<div><svg viewBox="0 0 60 120" aria-hidden="true"><path d="M19 66q11-5 22 0v46H19Z" fill="url(#wax)"/><path d="M10 110h40l-5 8H15Z" fill="url(#brass)"/><path d="M30 65v-7" stroke="#3a1a10" stroke-width="2"/><g transform="translate(30 60) scale(${{'+':1,o:.62,'-':.3}[x]})"><path d="M0-56C17-28 15-2 0 0-15-2-17-28 0-56Z" fill="#ff9a3c"/><path d="M0-34C9-18 8-2 0-1-8-2-9-18 0-34Z" fill="#fff1b8"/></g></svg><b>${t.pos[3][i][0]}</b><span>${STORY[L].tone[x]}</span></div>`;
function storyBox(){
  const s=story();
  return `<div class="sheet story"><div class="flow">${s.w.map(candle).join('')}<small>${STORY[L].flames}</small></div><div><p class="keys">${STORY[L].label}</p><h3>${s.head}</h3>${s.text.map(x=>`<p>${x}</p>`).join('')}</div></div>`;
}
function fillSum(){
  if(S.open.length<S.n)return;
  $('#sum').innerHTML=(S.n===3?storyBox():'')+
  `<div class="row" style="margin-top:20px"><button class="quiet" id="copy">${t.copy}</button><button class="go" id="again">${t.again}</button></div>`;
}
function plain(){
  return [S.q.trim()||t.about(t.topic[S.topic][0]),...drawn().map((x,i)=>{const c=x.c[L];
    return `\n${t.pos[S.n][i][0]}: ${c.name} (${sub(x.c,x.r)})${S.n===3?'\n'+lead(x,i):''}\n${c.g[x.r]}\n${areas().map(k=>t.topic[k][0]+': '+c[k][x.r]).join('\n')}\n${t.tip}: ${c.tip}`}),...(S.n===3?['\n'+STORY[L].label+': '+story().head,...story().text]:[])].join('\n');
}
async function copy(){try{await navigator.clipboard.writeText(plain());$('#copy').textContent=t.copied}catch{$('#copy').textContent=t.noCopy}}

function viewDeck(){
  $('#stage').innerHTML=`<h2 tabindex="-1">${t.deckT}</h2><p class="lead">${t.deckL}</p>
  <div class="about">${Object.entries({all:t.whole,...t.suit}).map(([k,v])=>`<button data-f="${k}" aria-pressed="${filter===k}"><b>${v[0]}</b><small>${v[1]}<br>${v[2]}</small></button>`).join('')}</div>
  <div class="grid">${DECK.map((c,i)=>filter==='all'||c.suit===filter?`<button data-info="${i}"><img src="${c.img}" alt="" loading="lazy" width="500" height="865">${c[L].name}</button>`:'').join('')}</div>`;
}
function showCard(i){
  const c=DECK[i],x=c[L],part=r=>`<h4>${t.side[r][0].toUpperCase()+t.side[r].slice(1)}: ${x.k[r]}</h4><p>${x.g[r]}</p><p>${['love','work','money'].map(k=>`<b>${t.topic[k][0]}${t.colon}</b> ${x[k][r]}`).join('<br>')}</p>`;
  const d=$('#info');d.innerHTML=`<div class="bar"><div class="row"><button class="quiet" data-info="${(i+77)%78}">${t.prev}</button><button class="quiet" data-info="${(i+1)%78}">${t.nextC}</button></div><button class="quiet" id="close">${t.close}</button></div>
  <div class="dlg"><img src="${c.img}" alt="${c.en.name}"><div><h3 id="infoT">${x.name}<small>${L==='th'?c.en.name+' ':''}${t.suit[c.suit][0]}</small></h3>${part(0)}${part(1)}<p class="tip">${x.tip}</p></div></div>`;
  if(!d.open)d.showModal();d.scrollTop=0;
}

document.addEventListener('click',e=>{
  if(e.target.id==='info'){e.target.close();return}
  const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if(b.id==='lang')setLang();
  else if(b.id==='back')goBack();
  else if(D.topic||D.n){if(D.topic)S.topic=D.topic;else S.n=+D.n;
    $$('[data-topic]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.topic===S.topic));$$('[data-n]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.n===S.n));$('#warn').textContent=''}
  else if(b.id==='start'){if(S.topic&&S.n)go(2);else $('#warn').textContent=t.need[!S.topic&&!S.n?0:!S.topic?1:2]}
  else if(D.idea){S.q=$('#q').value=D.idea}
  else if(D.go)go(+D.go);
  else if(b.id==='shuf')toggleShuffle();
  else if(D.pile)cut(+D.pile);
  else if(D.c)pick(+D.c);
  else if(D.undo){const i=S.picks[D.undo];S.picks[D.undo]=null;$(`[data-c="${i}"]`).classList.remove('gone');drawPick()}
  else if(b.id==='auto'){const f=S.order.map((_,i)=>i).filter(i=>!S.picks.includes(i));pick(f[rnd(f.length)])}
  else if(D.flip)flip(+D.flip);
  else if(b.id==='copy')copy();
  else if(b.id==='again'){S=blank();go(1)}
  else if(D.f){filter=D.f;viewDeck();$(`[data-f="${filter}"]`).focus()}
  else if(D.info)showCard(+D.info);
  else if(b.id==='close')$('#info').close();
  save();
});
document.addEventListener('input',e=>{if(e.target.id==='q')S.q=e.target.value;if(e.target.id==='rev')S.rev=e.target.checked;save()});
addEventListener('pagehide',save);
document.addEventListener('keydown',e=>{
  const i=e.target.dataset?.c,d={ArrowRight:1,ArrowLeft:-1,ArrowDown:26,ArrowUp:-26}[e.key];if(i==null||!d)return;e.preventDefault();
  let j=+i+d;while(S.picks.includes(j))j+=Math.sign(d);const x=$(`[data-c="${j}"]`);if(x){e.target.tabIndex=-1;x.tabIndex=0;x.focus()}
});
addEventListener('hashchange',()=>{stopShuffle?.();busy=false;$('#info').close();render();scrollTo(0,0)});
let lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lastW){lastW=innerWidth;layoutFan()}});
$('#rays').innerHTML=Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,c=Math.cos(a),s=Math.sin(a);return `<path d="M${720+430*c} ${850+206*s}L${720+570*c} ${850+282*s}"/>`}).join('');

const hot=window.claude?.hot;hot?.snapshot(()=>({...S,lang:L}));
const boot=d=>{const {lang,...s}=d?.step?d:saved()||{},g={...blank(),...s};if(valid(g))S=g;if(T[lang]){L=lang;t=T[L]}render()};
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
}
