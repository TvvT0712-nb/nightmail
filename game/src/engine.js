// Deterministic run engine: seed RNG, branching map 3 acts x 15 floors,
// draw/discard/reshuffle, honest intents, coupling between neighbours.
import { CARDS, RELICS, FOES, ACTS } from './data.js';
export function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
export function buildMap(seed){
  const r=rng(seed), acts=[];
  for(let a=0;a<3;a++){const floors=[];
    for(let f=0;f<15;f++){const n=f===14?1:2+Math.floor(r()*3),row=[];
      for(let i=0;i<n;i++){const roll=r();
        row.push(f===14?'boss':f===7?'rest':roll<.48?'fight':roll<.62?'elite':roll<.76?'event':roll<.88?'shop':'rest');}
      floors.push(row);}
    acts.push({name:ACTS[a],floors});}
  return acts;
}
export function starterDeck(){return [0,0,0,0,2,2,2,2,6,16].map(i=>({...CARDS[i]}));}
export function newRun(seed=20261213){
  const r=rng(seed);
  return {seed,map:buildMap(seed),act:0,floor:0,hp:72,maxHp:72,gold:99,deck:starterDeck(),
    relics:[RELICS[6],RELICS[0],RELICS[18]],potions:['Steam Tonic','Wax Shield','Ember Flask'],
    screen:'combat',log:['The Nightmail departs.']};
}
export function newCombat(run,elite=false,boss=false){
  const r=rng(run.seed+run.act*100+run.floor*7);
  const pool=boss?FOES.slice(15):elite?FOES.slice(12,15):FOES.slice(0,12);
  const picks=boss?[pool[run.act]]:[pool[Math.floor(r()*pool.length)],pool[Math.floor(r()*pool.length)]];
  const foes=picks.map(([name,hp,pattern],i)=>({name,hp,maxHp:hp,pattern,block:0,weak:0,vuln:0,mark:0,
    intent:{kind:i?'attack':'attack',amt:7+Math.floor(r()*7)+run.act*2}}));
  const draw=[...run.deck].sort(()=>r()-.5);
  return {foes,draw,hand:draw.splice(0,5),discard:[],exhaust:[],energy:3,block:6,str:0,turn:1,played:0};
}
export function coupled(hand,i){return i>0&&hand[i]&&hand[i-1]&&hand[i].color===hand[i-1].color;}
export function playCard(run,combat,i,target=0){
  const card=combat.hand[i]; if(!card||card.cost>combat.energy)return {ok:false,why:'steam'};
  const link=coupled(combat.hand,i), mult=link?1.5:1;
  combat.energy-=card.cost; combat.hand.splice(i,1); combat.discard.push(card); combat.played++;
  const foe=combat.foes[target]||combat.foes[0]; let msg=card.name;
  if(card.kind==='atk'&&foe){const dmg=Math.round(card.amt*mult)+combat.str+(foe.vuln?2:0)+foe.mark;
    const through=Math.max(0,dmg-foe.block); foe.block=Math.max(0,foe.block-dmg); foe.hp-=through; msg+=` hits for ${through}`;}
  if(card.kind==='blk'){combat.block+=Math.round(card.amt*mult);msg+=` +${Math.round(card.amt*mult)} Block`;}
  if(card.kind==='draw'){for(let k=0;k<card.amt&&combat.draw.length;k++)combat.hand.push(combat.draw.pop());}
  if(card.kind==='energy')combat.energy+=card.amt;
  if(card.kind==='heal')run.hp=Math.min(run.maxHp,run.hp+card.amt);
  if(card.kind==='weak'&&foe)foe.weak+=card.amt;
  if(card.kind==='vuln'&&foe)foe.vuln+=card.amt;
  if(card.kind==='mark'&&foe)foe.mark+=card.amt;
  if(card.kind==='str')combat.str+=card.amt;
  if(card.kind==='pow'){combat.powers=combat.powers||[];combat.powers.push(card.name);
    if(card.name.includes('Coupling'))combat.str+=1;
    if(card.name.includes('Observation')){for(let k=0;k<1&&combat.draw.length;k++)combat.hand.push(combat.draw.pop());}
    if(card.name.includes('Perpetual'))combat.energy+=1;
    if(card.name.includes('Stationmaster'))combat.block+=8;
    msg+=' power online';}
  if(card.kind==='scry'){combat.scryed=(combat.scryed||0)+card.amt;
    combat.draw.sort((a,b)=>(b.amt||0)-(a.amt||0));
    if(combat.draw.length)combat.hand.push(combat.draw.pop());
    msg+=` scry ${card.amt}, drew best`;}
  if(card.kind==='link'){combat.linkNext=true;
    if(combat.hand.length)combat.hand[0]={...combat.hand[0],color:card.color};
    msg+=' next carriage couples';}
  if(card.text.includes('ALL')){for(const f of combat.foes.slice(1)){if(f.hp>0)f.hp-=Math.round(card.amt*mult);}msg+=' splashes all foes';}
  if(card.text.includes('twice')&&foe&&foe.hp>0){foe.hp-=Math.round(card.amt*mult);msg+=' second hit';}
  if(card.text.includes('three times')&&foe&&foe.hp>0){foe.hp-=Math.round(card.amt*mult)*2;msg+=' two more hits';}
  if(link)msg+=' · COUPLED +50%';
  run.log.push(msg); return {ok:true,msg,link};
}
export function endTurn(run,combat){
  let taken=0;
  for(const foe of combat.foes){if(foe.hp<=0)continue;
    const amt=Math.max(0,foe.intent.amt-(foe.weak?2:0));
    const through=Math.max(0,amt-combat.block); combat.block=Math.max(0,combat.block-amt);
    run.hp-=through; taken+=through; foe.intent.amt=6+((combat.turn*3+foe.name.length)%8);
    if(foe.weak)foe.weak--; if(foe.vuln)foe.vuln--;}
  combat.discard.push(...combat.hand); combat.hand=[];
  if(combat.draw.length<5){combat.draw.push(...combat.discard.splice(0));}
  combat.hand=combat.draw.splice(0,5); combat.energy=3; combat.block=0; combat.turn++;
  return taken;
}
export function rewardChoices(run){const r=rng(run.seed+run.floor*31+run.act*101);
  return [0,1,2].map(()=>CARDS[Math.floor(r()*CARDS.length)]);}
