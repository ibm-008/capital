/* Ligue des cabinets : même marché pour tous chaque semaine, classement en ligne (Firebase, offre gratuite). */
const FB={apiKey:'AIzaSyDMVKeFkn76kdsBBMkiyGFGIw_v9iqKdGU',projectId:'capital-ligue'};   // identifiants publics du projet Firebase
TABS.splice(3,0,['ligue','Ligue']);
ICONS.ligue='M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 20h8';
const render0=render;render=function(){if(S.tab!=='ligue')return render0();CUR=null;clearInterval(timer);$('nav').innerHTML=TABS.map(t=>`<button class="${S.tab===t[0]?'on':''}" onclick="go('${t[0]}')">${ico(t[0])}${t[1]}</button>`).join('');hdr();ligue();scrollTo(0,0)};
/* ----- moteur : déterministe, un tick = un jour. Seules les actions du joueur sont enregistrées ----- */
const DAYS=180,MAXA=400;
// service : nom, honoraires de base, jours de travail, niveau requis, couleur
const SV={compta:['Comptabilité',900,6,1,'#2f7d6d'],paie:['Paie',600,4,1,'#3567b7'],fiscal:['Fiscalité',1500,8,1,'#8a5cc2'],conseil:['Conseil',2600,11,2,'#b9801f'],audit:['Audit',4200,15,3,'#b0413e']};
// canal : nom, coût par jour, probabilité d'un prospect par jour, services visés, sensibilité au prix
const CH_AD={quartier:['Commerçants du quartier',45,.45,['compta','paie','compta'],0],reseaux:['Réseaux sociaux',60,.50,['compta','paie','fiscal'],.08],linkedin:['LinkedIn',90,.40,['conseil','audit','fiscal'],-.08],radio:['Radio locale',180,.90,['compta','paie','compta','fiscal'],.18]};
const HIRE={junior:['Junior',1,2000,2300],confirme:['Confirmé',2,4000,3300],senior:['Senior',3,7000,4600]};   // nom, niveau, recrutement, salaire / 30 jours
const NAMES=['Léa','Karim','Inès','Paul','Awa','Hugo','Mina','Sacha','Nora','Yanis','Zoé','Malik'];
const EVS={
 25:['Contrôle qualité','L’Ordre annonce un contrôle des dossiers.',[['Préparer les dossiers (1 500 €)',g=>{g.cash-=1500;g.costs.autres+=1500;g.rep+=6}],['Ne rien changer',g=>{g.rep+=g.staff.some(s=>s.tired>60)?-8:2}]]],
 55:['Un gros client','Un groupe propose un dossier urgent à 9 000 €. Il faut un niveau 2.',[['Accepter',g=>{g.queue.unshift({id:-1,s:'conseil',price:9000,work:22,wait:25,max:25,src:'bouche',big:true})}],['Refuser poliment',g=>{}]]],
 85:['Saison fiscale','Pendant 30 jours, la demande en fiscalité explose.',[['Heures supplémentaires (2 000 €)',g=>{g.cash-=2000;g.costs.autres+=2000;g.boost=g.day+30}],['Faire avec',g=>{}]]],
 115:['Débauchage','Un concurrent approche tes collaborateurs.',[['Verser une prime (2 500 €)',g=>{g.cash-=2500;g.costs.autres+=2500;g.staff.forEach(s=>s.tired=Math.max(0,s.tired-35))}],['Ne rien faire',g=>{if(g.staff.length<2)return;const s=g.staff.slice().sort((a,b)=>b.lvl-a.lvl)[0];if(s.job)g.queue.unshift(s.job);g.staff=g.staff.filter(x=>x!==s);g.log.unshift(['ko',s.name+' est parti chez un concurrent'])}]]],
 145:['Facturation électronique','Tes clients demandent de l’aide pour s’y préparer.',[['Organiser un atelier (1 200 €)',g=>{g.cash-=1200;g.costs.autres+=1200;g.rep+=8}],['Pas le temps',g=>{g.rep-=4}]]]};
function hash(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
// tirage sans état : le marché du jour ne dépend pas des décisions du joueur
const roll=(seed,...k)=>{let h=hash(seed+'|'+k.join('|'));h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^(h>>>16))>>>0)/4294967296};
const worker=(g,type)=>{const h=HIRE[type],n=g.hired++;return{uid:n,name:NAMES[n%NAMES.length],lvl:h[1],pay:h[3],tired:0,off:0,job:null,left:0,total:0}};
function newGame(seed){const g={seed,day:0,cash:9000,rep:50,price:{compta:1,paie:1,fiscal:1,conseil:1,audit:1},ads:{},staff:[],hired:0,queue:[],seats:4,soft:false,loyal:0,ev:null,boost:0,log:[],hist:[9000],over:false,
  src:{bouche:[0,0,0]},serv:{},lost:{prix:0,attente:0,place:0,niveau:0},fx:[],costs:{salaires:0,pub:0,loyer:0,autres:0}};
 for(const k in CH_AD)g.src[k]=[0,0,0];for(const k in SV)g.serv[k]=[0,0];   // src : clients, recettes, dépenses ; serv : dossiers, recettes
 g.staff.push(worker(g,'junior'));return g}
const PR=[.7,.85,1,1.15,1.3,1.5];
function act(g,a){const[t,x]=a;
 if(g.over)return false;
 if(t==='p'){const[s,v]=x.split(':');if(!Object.hasOwn(SV,s)||!PR.includes(+v))return false;g.price[s]=+v}
 else if(t==='a'){if(!Object.hasOwn(CH_AD,x))return false;g.ads[x]=!g.ads[x]}
 else if(t==='h'){const h=Object.hasOwn(HIRE,x)&&HIRE[x];if(!h||g.staff.length>=6||g.cash<h[2])return false;g.cash-=h[2];g.costs.autres+=h[2];const w=worker(g,x);g.staff.push(w);g.log.unshift(['ok',w.name+' rejoint l’équipe'])}
 else if(t==='f'){const w=g.staff.find(s=>s.uid===+x);if(!w||g.staff.length<2)return false;if(w.job)g.queue.unshift(w.job);g.staff=g.staff.filter(s=>s!==w);g.cash-=1000;g.costs.autres+=1000}
 else if(t==='t'){const w=g.staff.find(s=>s.uid===+x);if(!w||w.lvl>=3||w.off||w.job||g.cash<2500)return false;g.cash-=2500;g.costs.autres+=2500;w.off=8;w.train=true}
 else if(t==='r'){const w=g.staff.find(s=>s.uid===+x);if(!w||w.off||w.job||g.cash<300)return false;g.cash-=300;g.costs.autres+=300;w.off=3;w.train=false}
 else if(t==='u'){if(x==='seats'){if(g.seats>=8||g.cash<2000)return false;g.seats+=2;g.cash-=2000;g.costs.autres+=2000}else if(x==='soft'){if(g.soft||g.cash<6000)return false;g.soft=true;g.cash-=6000;g.costs.autres+=6000}else return false}
 else if(t==='e'){if(!g.ev)return false;const o=EVS[g.ev][2][+x];if(!o)return false;g.ev=null;o[1](g);g.rep=Math.max(0,Math.min(100,g.rep))}
 else return false;
 return true}
function arrive(g,src,n){const d=g.day,r=k=>roll(g.seed,d,src,n,k);
 const ch=Object.hasOwn(CH_AD,src)?CH_AD[src]:null,list=ch?ch[3]:['compta','paie','compta','fiscal','conseil','audit'];
 let s=list[Math.floor(r('s')*list.length)];
 if(d>=85&&d<115&&r('saison')<.5)s='fiscal';
 const price=Math.round(SV[s][1]*g.price[s]),budget=.75+r('b')*.65+(g.rep-50)/220-(ch?ch[4]:0);
 const lose=(why,txt)=>{g.lost[why]++;g.log.unshift(['ko',SV[s][0]+' : '+txt])};
 if(g.price[s]>budget)return lose('prix','reparti, trop cher');
 if(!g.staff.some(w=>w.lvl>=SV[s][3]))return lose('niveau','reparti, personne n’a le niveau');
 if(g.queue.length>=g.seats)return lose('place','reparti, salle d’attente pleine');
 const max=12+Math.floor(r('w')*10);g.queue.push({id:d*100+n,s,price,work:SV[s][2],wait:max,max,src});g.src[src][0]++}
function tick(g){if(g.over||g.ev)return;g.day++;const d=g.day;g.fx=[];
 if(d<=2||roll(g.seed,d,'bouche')<.02+g.rep/900+Math.min(g.loyal,25)/150)arrive(g,'bouche',0);
 if(d>=85&&d<115&&roll(g.seed,d,'vague')<.3)arrive(g,'bouche',1);
 let n=2;for(const k in CH_AD){if(g.ads[k]){const c=CH_AD[k];g.cash-=c[1];g.costs.pub+=c[1];g.src[k][2]+=c[1];if(roll(g.seed,d,k)<c[2])arrive(g,k,n)}n++}
 // affectation : chaque collaborateur libre prend le premier dossier qu'il sait traiter, les moins gradés d'abord
 for(const w of g.staff.slice().sort((a,b)=>a.lvl-b.lvl)){if(w.job||w.off)continue;const i=g.queue.findIndex(q=>SV[q.s][3]<=w.lvl);if(i>=0){w.job=g.queue.splice(i,1)[0];w.left=w.total=w.job.work}}
 for(const w of g.staff){
  if(w.off){w.off--;w.tired=Math.max(0,w.tired-(w.train?3:18));if(!w.off&&w.train){w.lvl++;w.pay+=800;w.train=false;g.log.unshift(['ok',w.name+' passe au niveau '+w.lvl])}continue}
  if(!w.job){w.tired=Math.max(0,w.tired-6);continue}
  const speed=(1+.25*(w.lvl-SV[w.job.s][3]))*(g.soft?1.3:1)*(g.boost>d?1.25:1)*(w.tired>70?.6:1);
  w.left-=speed;w.tired=Math.min(100,w.tired+1.4);
  if(w.left<=0){const j=w.job;w.job=null;const bad=roll(g.seed,j.id,'q')<.03+(w.tired>70?.25:0)+(w.lvl===1&&j.s!=='paie'?.05:0);
   const pay=bad?Math.round(j.price*.5):j.price;g.cash+=pay;g.serv[j.s][0]++;g.serv[j.s][1]+=pay;g.src[j.src][1]+=pay;g.fx.push({uid:w.uid,v:pay,bad});
   if(bad){g.rep=Math.max(0,g.rep-6);g.log.unshift(['ko',SV[j.s][0]+' bâclé par '+w.name+(w.tired>70?' (épuisé)':'')])}
   else{g.rep=Math.min(100,g.rep+(g.price[j.s]<=1?2:1));g.log.unshift(['ok',SV[j.s][0]+' rendu : +'+pay+' €']);if(roll(g.seed,j.id,'f')<.45)g.loyal++}}
  if(w.tired>=100){w.off=7;w.train=false;if(w.job){g.queue.unshift(w.job);w.job=null}g.rep=Math.max(0,g.rep-3);g.log.unshift(['ko',w.name+' est à bout : 7 jours d’arrêt'])}}
 g.queue=g.queue.filter(q=>{if(--q.wait>0)return true;g.lost.attente++;g.rep=Math.max(0,g.rep-(q.big?10:1));g.log.unshift(['ko',SV[q.s][0]+' : reparti, trop d’attente']);return false});
 const sal=g.staff.reduce((s,w)=>s+w.pay,0)/30,loyer=30+g.seats*5;g.cash-=sal+loyer;g.costs.salaires+=sal;g.costs.loyer+=loyer;
 if(d%30===0&&g.loyal){const v=g.loyal*150;g.cash+=v;g.src.bouche[1]+=v;g.log.unshift(['ok','Abonnements des clients fidèles : +'+v+' €'])}
 if(EVS[d])g.ev=d;
 g.log.length=Math.min(g.log.length,30);g.hist.push(Math.round(g.cash));
 if(d>=DAYS||g.cash<-10000){g.over=true;g.ev=null}}
const score=g=>Math.round(g.cash+g.rep*150+g.loyal*800-(g.cash<-10000?20000:0));
// rejoue une partie à partir des actions [jour, type, valeur]
function replay(seed,list){const g=newGame(seed);let i=0;list=Array.isArray(list)?list.slice(0,MAXA):[];
 for(let n=0;n<600&&!g.over;n++){while(i<list.length&&Array.isArray(list[i])&&list[i][0]<=g.day){act(g,[list[i][1],String(list[i][2])]);i++}
  g.ev=null;tick(g)}return g}
const week=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return 'r-'+d.toLocaleDateString('en-CA')};
// cabinets fictifs : des stratégies simples jouées par le même moteur
function botGame(seed,st){const g=newGame(seed);
 while(!g.over){if(g.ev){act(g,['e',String(st.ev)]);g.ev=null}
  if(g.day===0){st.ads.forEach(a=>act(g,['a',a]));if(st.price!==1)for(const s in SV)act(g,['p',s+':'+st.price])}
  if(g.day%10===2){if(g.queue.length>1&&g.staff.length<st.max&&g.cash>HIRE[st.hire][2]+1500)act(g,['h',st.hire]);for(const w of g.staff)if(w.tired>75)act(g,['r',String(w.uid)])}
  tick(g)}return g}
const BOTS=[['Cabinet Martin',{ads:['quartier'],hire:'junior',max:3,price:1,ev:0}],['Aubert & Fils',{ads:[],hire:'junior',max:2,price:1.15,ev:1}],['Studio Comptable',{ads:['reseaux'],hire:'junior',max:4,price:.85,ev:0}],['Nova Conseil',{ads:['linkedin'],hire:'confirme',max:3,price:1.15,ev:0}],['Delmas Audit',{ads:['linkedin','quartier'],hire:'senior',max:3,price:1,ev:0}],['Cap Gestion',{ads:['radio'],hire:'junior',max:5,price:1,ev:1}],['Lune & Chiffres',{ads:['quartier','reseaux'],hire:'confirme',max:4,price:1,ev:0}]];
let botCache={};
const bots=seed=>botCache[seed]||(botCache[seed]=BOTS.map(([n,st])=>({pseudo:n,bot:true,sc:score(botGame(seed,st))})));
/* ----- en ligne ----- */
const online=()=>!!(FB.apiKey&&FB.projectId)&&location.hostname.endsWith('github.io');
const base=()=>`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/saisons/${week()}/cabinets`;
async function token(){let a=null;try{a=JSON.parse(localStorage.getItem('cap-fb'))}catch(e){}
 if(a){const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+FB.apiKey,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.refresh)});if(r.ok){const j=await r.json();return{id:j.id_token,uid:j.user_id}}if(r.status>=500)throw Error('réseau')}
 const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+FB.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'});if(!r.ok)throw Error('connexion refusée');const j=await r.json();
 localStorage.setItem('cap-fb',JSON.stringify({refresh:j.refreshToken}));return{id:j.idToken,uid:j.localId}}
async function send(entry){const t=await token();const r=await fetch(base()+'?documentId='+t.uid,{method:'POST',headers:{Authorization:'Bearer '+t.id,'Content-Type':'application/json'},body:JSON.stringify({fields:{pseudo:{stringValue:entry.pseudo},d:{stringValue:JSON.stringify(entry.d)}}})});if(!r.ok&&r.status!==409)throw Error('envoi refusé ('+r.status+')')}
async function board(){const t=await token();let out=[],page='';do{const r=await fetch(base()+'?pageSize=300'+page,{headers:{Authorization:'Bearer '+t.id}});if(!r.ok)throw Error('lecture refusée ('+r.status+')');const j=await r.json();
  for(const x of j.documents||[])try{out.push({pseudo:x.fields.pseudo.stringValue.slice(0,18),d:JSON.parse(x.fields.d.stringValue),me:x.name.endsWith('/'+t.uid)})}catch(e){}
  page=j.nextPageToken?'&pageToken='+encodeURIComponent(j.nextPageToken):''}while(page&&out.length<1500);return out}
/* ----- écrans ----- */
let G=null,clock=null;
const money=v=>Math.round(v).toLocaleString('fr-FR')+' €';
const saveRun=()=>{if(G&&G.ranked){S.lrun={week:G.seed,day:G.g.day,a:G.a};save()}};
function ligue(){const w=week(),mine=S.league&&S.league.week===w?S.league:null,run=S.lrun&&S.lrun.week===w?S.lrun:null;
 $('view').innerHTML=`<h1>Ligue des cabinets</h1><p class="mut">Dirige ton cabinet en direct pendant six mois (environ 4 minutes). Le même marché pour tous, le classement repart chaque lundi.</p>
 <div class="card"><h3>Saison de la semaine</h3>${mine?`<p>Ton score : <b>${money(score(replay(w,mine.a)))}</b></p>${mine.sent||!online()?'':'<button class="btn p" id="resend">Envoyer mon score</button>'}`:`<p class="mut">Une seule partie classée par semaine.</p><input id="pseudo" maxlength="18" placeholder="Pseudo (pas ton vrai nom)" value="${esc(S.pseudo||'')}"><button class="btn p" id="go1">${run?'Reprendre ma partie classée':'Jouer la partie classée'}</button>`}<button class="btn" id="train1">S’entraîner (illimité)</button></div>
 <h2>Classement</h2><div id="rank"><p class="mut">Chargement…</p></div><p class="mut">Score = trésorerie + 150 € par point de réputation + 800 € par client fidèle.</p>`;
 if($('go1'))$('go1').onclick=()=>{const p=$('pseudo').value.trim();if(!p)return $('pseudo').focus();S.pseudo=p;save();openGame(w,true)};
 $('train1').onclick=()=>openGame('essai-'+Math.floor(Math.random()*1e9),false);
 if($('resend'))$('resend').onclick=async()=>{try{await send({pseudo:S.pseudo,d:S.league.a});S.league.sent=true;save();render()}catch(e){$('resend').textContent='Échec : '+e.message}};
 showRank()}
async function showRank(){const w=week();let list=[],note='';
 if(online()){try{list=(await board()).map(e=>({...e,sc:score(replay(w,e.d))}))}catch(e){note='Classement en ligne indisponible : '+e.message+'.'}}
 else{note='Le classement entre joueurs fonctionne sur le site et l’application. Ici, tu affrontes des cabinets fictifs.';
  list=bots(w).concat(S.league&&S.league.week===w?[{pseudo:S.pseudo,sc:score(replay(w,S.league.a)),me:true}]:[])}
 if(!$('rank'))return;const r=list.slice().sort((a,b)=>b.sc-a.sc);
 $('rank').innerHTML=(note?`<p class="mut">${esc(note)}</p>`:'')+(r.length?r.map((e,i)=>[e,i]).filter(([e,i])=>i<20||e.me).map(([e,i])=>`<div class="card" style="display:flex;justify-content:space-between${e.me?';border:2px solid var(--gold)':''}"><span><b>${i+1}. ${esc(e.pseudo)}</b>${e.bot?' <span class="mut">(ordinateur)</span>':''}</span><b>${money(e.sc)}</b></div>`).join(''):note?'':'<p class="mut">Personne n’a encore joué cette semaine. Sois le premier.</p>')}
// met à jour la page sans recréer les éléments, pour ne perdre aucun toucher pendant que le temps tourne
function morph(el,html){const t=el.cloneNode(false);t.innerHTML=html;patch(el,t)}
function patch(a,b){const x=[...a.childNodes],y=[...b.childNodes];
 y.forEach((n,i)=>{const o=x[i];
  if(!o)a.appendChild(n);
  else if(o.nodeName!==n.nodeName)a.replaceChild(n,o);
  else if(n.nodeType===3){if(o.nodeValue!==n.nodeValue)o.nodeValue=n.nodeValue}
  else{for(const at of [...o.attributes])if(!n.hasAttribute(at.name))o.removeAttribute(at.name);for(const at of n.attributes)if(o.getAttribute(at.name)!==at.value)o.setAttribute(at.name,at.value);patch(o,n)}});
 x.slice(y.length).forEach(n=>n.remove())}
function openGame(seed,ranked){const run=ranked&&S.lrun&&S.lrun.week===seed?S.lrun:null;
 G={seed,ranked,a:run?run.a.slice():[],speed:0,tab:'equipe',g:newGame(seed),pops:[],intro:true};
 if(run){let i=0;while(G.g.day<run.day&&!G.g.over){while(i<G.a.length&&G.a[i][0]<=G.g.day){act(G.g,[G.a[i][1],String(G.a[i][2])]);i++}G.g.ev=null;tick(G.g)}
  while(i<G.a.length){act(G.g,[G.a[i][1],String(G.a[i][2])]);i++}if(EVS[G.g.day]&&!G.a.some(x=>x[0]===G.g.day&&x[1]==='e'))G.g.ev=G.g.day;G.intro=false}
 let el=$('game');if(!el){el=document.createElement('div');el.id='game';document.body.appendChild(el);el.addEventListener('click',onGame)}
 el.innerHTML='';el.hidden=false;document.body.style.overflow='hidden';clearInterval(clock);clock=setInterval(beat,250);G.n=0;drawGame()}
function closeGame(){clearInterval(clock);G=null;if($('game'))$('game').hidden=true;document.body.style.overflow='';render()}
// 4 battements = 1 jour en vitesse normale, 2 en vitesse rapide
function beat(){if(!G||!G.speed||G.g.over||G.g.ev||document.hidden)return;if(++G.n<(G.speed===2?2:4))return;G.n=0;
 tick(G.g);G.pops=G.g.fx;if(G.g.day%5===0||G.g.ev)saveRun();if(G.g.over)finish();drawGame()}
function doAct(t,x){const g=G.g,day=g.day;if(G.a.length>=MAXA&&t!=='e')return;if(act(g,[t,x])){G.a.push([day,t,x]);saveRun()}drawGame()}
function onGame(e){const b=e.target.closest('[data-do]');if(!b||!G)return;const[t,...r]=b.dataset.do.split('|'),x=r.join('|');
 if(t==='speed'){G.speed=+x;G.intro=false;drawGame()}
 else if(t==='tab'){G.tab=x;drawGame()}
 else if(t==='quit'){saveRun();closeGame()}
 else doAct(t,x)}
function coach(g){const L=g.lost,open=Object.keys(CH_AD).filter(k=>g.ads[k]);
 if(g.cash<0)return'Trésorerie négative ! Coupe la pub qui ne rapporte pas, ou monte un peu tes prix.';
 const tired=g.staff.find(w=>w.tired>70&&!w.off);if(tired)return tired.name+' est épuisé. Offre-lui une pause dès son dossier rendu, ou recrute.';
 if(g.queue.length>=g.seats-1&&g.seats<=8)return'Ta salle d’attente déborde. Recrute, ou augmente tes prix pour trier.';
 const bad=open.find(k=>g.src[k][2]>2500&&g.src[k][1]<g.src[k][2]);if(bad)return CH_AD[bad][0]+' te coûte plus que ça ne rapporte. Coupe ce canal ou élargis ton équipe.';
 if(L.niveau>2)return'Des clients repartent faute de compétence : forme ou recrute un niveau supérieur.';
 if(L.prix>6&&L.prix>L.attente)return'Beaucoup trouvent tes prix trop élevés. Baisse un tarif ou soigne ta réputation.';
 if(g.day>12&&!open.length&&!g.queue.length&&g.staff.every(w=>!w.job))return'Personne à servir. Lance une publicité.';
 if(g.day>=70&&g.day<85)return'La saison fiscale arrive au jour 85. Prépare ton équipe.';
 return'Ça tourne. Surveille l’onglet Bilan pour voir ce qui rapporte.'}
const face=(c,mood)=>`<svg viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="14" r="8" fill="#e3b58e"/><path d="M6 40c0-11 6-16 14-16s14 5 14 16z" fill="${c}"/><circle cx="17" cy="13" r="1.3" fill="#222"/><circle cx="23" cy="13" r="1.3" fill="#222"/><path d="${mood>0?'M16.5 17q3.5 3 7 0':mood<0?'M16.5 19q3.5-3 7 0':'M17 18h6'}" stroke="#222" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>`;
function panel(g){
 if(G.tab==='equipe')return g.staff.map(w=>`<div class="gl"><div><b>${w.name}</b> <span class="mut">niveau ${w.lvl} · ${money(w.pay)}/mois</span></div><div class="gbtns"><button class="pill" data-do="r|${w.uid}" ${w.job||w.off||g.cash<300?'disabled':''}>Pause 300 €</button><button class="pill" data-do="t|${w.uid}" ${w.job||w.off||w.lvl>=3||g.cash<2500?'disabled':''}>Former 2 500 €</button><button class="pill" data-do="f|${w.uid}" ${g.staff.length<2?'disabled':''}>Licencier</button></div></div>`).join('')+
   `<h3>Recruter</h3><div class="gbtns">${Object.entries(HIRE).map(([k,h])=>`<button class="pill" data-do="h|${k}" ${g.staff.length>=6||g.cash<h[2]?'disabled':''}>${h[0]} · ${money(h[2])}</button>`).join('')}</div><p class="mut">Un junior fait compta, paie, fiscalité. Le conseil demande le niveau 2, l’audit le niveau 3.</p>
   <h3>Aménager</h3><div class="gbtns"><button class="pill" data-do="u|seats" ${g.seats>=8||g.cash<2000?'disabled':''}>+2 places · 2 000 €</button><button class="pill" data-do="u|soft" ${g.soft||g.cash<6000?'disabled':''}>${g.soft?'Logiciel installé':'Logiciel +30 % de vitesse · 6 000 €'}</button></div>`;
 if(G.tab==='tarifs')return Object.entries(SV).map(([k,s])=>{const i=PR.indexOf(g.price[k]);return`<div class="gl gp"><div><b style="color:${s[4]}">${s[0]}</b><br><span class="mut">niveau ${s[3]} · ${s[2]} jours</span></div><button class="pill" data-do="p|${k}:${PR[Math.max(0,i-1)]}">−</button><b>${money(s[1]*g.price[k])}</b><button class="pill" data-do="p|${k}:${PR[Math.min(5,i+1)]}">+</button></div>`}).join('')+'<p class="mut">Plus c’est cher, plus de clients repartent. Une bonne réputation fait accepter des prix plus élevés.</p>';
 if(G.tab==='pub')return Object.entries(CH_AD).map(([k,c])=>{const[n,rev,cost]=g.src[k],v=!cost?['À tester','']:rev>cost?['Rentable','ok']:['À perte','ko'];
   return`<div class="gl"><div class="gh"><b>${c[0]}</b><button class="pill ${g.ads[k]?'on':''}" data-do="a|${k}">${g.ads[k]?'Active':'Lancer'} · ${c[1]} €/j</button></div><div class="mut">${n} client(s) · ${money(rev)} encaissés pour ${money(cost)} <b class="${v[1]}">${v[0]}</b>${n&&cost?' · '+money(cost/n)+' par client':''}</div></div>`}).join('')+'<p class="mut">Les recettes arrivent quand le dossier est rendu : laisse quelques jours avant de juger.</p>';
 return bilan(g)}
function bars(rows){const max=Math.max(1,...rows.map(r=>r[1]));return rows.map(([n,v,txt,c])=>`<div class="gbar"><span>${n}</span><i><u style="width:${Math.round(100*v/max)}%;background:${c||'var(--acc)'}"></u></i><b>${txt}</b></div>`).join('')}
function bilan(g){const h=g.hist,min=Math.min(0,...h),max=Math.max(1,...h),pt=h.map((v,i)=>(i*300/DAYS).toFixed(1)+','+(70-64*(v-min)/(max-min)).toFixed(1)).join(' ');
 return`<h3>Trésorerie</h3><svg viewBox="0 0 300 74" width="100%"><line x1="0" x2="300" y1="${70-64*(0-min)/(max-min)}" y2="${70-64*(0-min)/(max-min)}" stroke="var(--line)"/><polyline points="${pt}" fill="none" stroke="var(--gold)" stroke-width="2.5"/></svg>
 <h3>Ce qui rapporte</h3>${bars(Object.entries(SV).map(([k,s])=>[s[0],g.serv[k][1],money(g.serv[k][1]),s[4]]))}
 <h3>D’où viennent les clients</h3>${bars([['Bouche-à-oreille',g.src.bouche[0],g.src.bouche[0]]].concat(Object.entries(CH_AD).map(([k,c])=>[c[0],g.src[k][0],g.src[k][0]])))}
 <h3>Pourquoi des clients repartent</h3>${bars([['Trop cher',g.lost.prix],['Trop d’attente',g.lost.attente],['Salle pleine',g.lost.place],['Pas le niveau',g.lost.niveau]].map(([n,v])=>[n,v,v,'var(--ko)']))}
 <h3>Dépenses</h3>${bars([['Salaires',g.costs.salaires],['Publicité',g.costs.pub],['Loyer',g.costs.loyer],['Autres',g.costs.autres]].map(([n,v])=>[n,v,money(v),'var(--mute)']))}`}
function drawGame(){const g=G.g,el=$('game');if(g.over)return;
 const month=Math.min(6,Math.floor(g.day/30)+1),ev=g.ev&&EVS[g.ev];
 morph(el,`<div class="gtop"><button class="pill" data-do="quit">Quitter</button><span class="mut">${G.ranked?'Classée':'Entraînement'} · mois ${month} · jour ${g.day}/${DAYS}</span><div class="gbtns">${[['0','II'],['1','▶'],['2','▶▶']].map(([v,t])=>`<button class="pill ${G.speed===+v?'on':''}" data-do="speed|${v}">${t}</button>`).join('')}</div></div>
 <div class="bar"><i style="width:${100*g.day/DAYS}%"></i></div>
 <div class="gstats"><div><span class="mut">Trésorerie</span><b class="${g.cash<0?'ko':''}">${money(g.cash)}</b></div><div><span class="mut">Réputation</span><b>${g.rep}/100</b></div><div><span class="mut">Fidèles</span><b>${g.loyal}</b></div></div>
 <div class="groom"><div class="gwait"><span class="mut">Salle d’attente ${g.queue.length}/${g.seats}</span><div class="gseats">${Array.from({length:g.seats},(_,i)=>{const q=g.queue[i];if(!q)return'<div class="seat"></div>';const p=q.wait/q.max;return`<div class="seat full ${p<.3?'hurry':''}">${face(SV[q.s][4],p>.6?1:p>.3?0:-1)}<small style="color:${SV[q.s][4]}">${SV[q.s][0]}</small><i style="width:${p*100}%;background:${p<.3?'var(--ko)':'var(--ok)'}"></i></div>`}).join('')}</div></div>
  <div class="gdesks">${g.staff.map(w=>{const pop=G.pops.find(p=>p.uid===w.uid);return`<div class="desk ${w.off?'away':''}">${pop?`<em class="pop${g.day%2} ${pop.bad?'ko':'ok'}">+${money(pop.v)}</em>`:''}<div class="who2">${face(w.tired>70?'#b0413e':'#44546a',w.tired>70?-1:w.job?0:1)}</div><b>${w.name}</b><small>${w.off?(w.train?'En formation':'Au repos')+' · '+w.off+' j':w.job?SV[w.job.s][0]:'Disponible'}</small><div class="bar"><i style="width:${w.job?100*(1-Math.max(0,w.left)/w.total):0}%;background:${w.job?SV[w.job.s][4]:'var(--acc)'}"></i></div><div class="bar fat" title="Fatigue"><i style="width:${w.tired}%;background:${w.tired>70?'var(--ko)':'var(--gold)'}"></i></div></div>`}).join('')}</div></div>
 <div class="gcoach"><b>Taurus</b> ${G.intro?'Appuie sur ▶ pour ouvrir le cabinet. Tu peux d’abord régler tes tarifs et ta publicité, et mettre en pause quand tu veux.':coach(g)}</div>
 <div class="glog">${[0,1,2].map(i=>g.log[i]?`<div class="${g.log[i][0]}">${esc(g.log[i][1])}</div>`:'<div></div>').join('')}</div>
 <div class="pills gtabs">${[['equipe','Équipe'],['tarifs','Tarifs'],['pub','Publicité'],['bilan','Bilan']].map(([k,t])=>`<button class="pill ${G.tab===k?'on':''}" data-do="tab|${k}">${t}</button>`).join('')}</div>
 <div class="card">${panel(g)}</div>
 ${ev?`<div class="gev"><div class="card"><h2>${ev[0]}</h2><p>${ev[1]}</p>${ev[2].map((o,i)=>`<button class="btn ${i?'':'p'}" data-do="e|${i}">${o[0]}</button>`).join('')}</div></div>`:'<div></div>'}`)}
async function finish(){const{g,ranked,seed,a}=G;clearInterval(clock);const sc=score(g),el=$('game');let msg='Entraînement terminé.';
 const show=()=>{el.innerHTML=`<div class="card good"><p class="mut">${g.day<DAYS?'Faillite au jour '+g.day:'Six mois de gestion'}</p><h1>${money(sc)}</h1><p>Trésorerie ${money(g.cash)} · réputation ${g.rep} · ${g.loyal} client(s) fidèle(s)</p><p>${msg}</p></div><div class="card">${bilan(g)}</div><button class="btn p" data-do="quit">Voir le classement</button>`;el.scrollTop=0};
 const run=G;G.done=true;setTimeout(()=>{if(G===run)show()},0);
 if(!ranked)return;
 S.league={week:seed,a,sent:false};S.lrun=null;msg='Score enregistré sur cet appareil.';reward(50);save();
 if(online())try{await send({pseudo:S.pseudo,d:a});S.league.sent=true;msg='Score envoyé au classement.';save()}catch(e){msg='Envoi impossible : '+e.message+'. Tu pourras réessayer.'}
 if(G===run)show()}
