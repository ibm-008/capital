/* Cours : classement par matière puis chapitre, lexique à part, Mode DS */
S.read=S.read||{};S.mastered=S.mastered||{};S.fav=S.fav||{};
let cTab='cours',cSub='',cQ='',cFav=false,cLv='',lQ='';
const LV=['L1','L2','L3','M1','M2'];
const idx=id=>LIST.findIndex(x=>x.c[0]===id);
const subName=k=>PROG.find(p=>p[0]===k)[1];
const rank=x=>{const t=(PROG.find(p=>p[0]===x.sub)[2][x.lv]||[]).findIndex(n=>x.c[2]===n||x.c[2].startsWith(n+' :'));return LV.indexOf(x.lv)*100+(t<0?99:t)};
const ofSub=k=>LIST.filter(x=>x.sub===k).sort((a,b)=>rank(a)-rank(b));
const status=id=>S.errs.includes(id)?['À revoir','ko']:(S.mastered[id]||S.done[id])?['Réussi','ok']:S.read[id]?['Lu','']:null;
const row=x=>{const id=x.c[0],s=status(id);return `<button class="card lrow" onclick="lesson(${idx(id)})"><span><b>${x.c[2]}</b><br><span class="mut">${subName(x.sub)} · ${x.lv}</span></span><span class="st ${s?s[1]:''}">${S.fav[id]?'★ ':''}${s?s[0]:''}</span></button>`};
course=function(){$('view').innerHTML=`<h1>Cours</h1><div class="seg">${[['cours','Cours'],['lex','Lexique'],['ds','Mode DS']].map(([k,n])=>`<button class="${cTab===k?'on':''}" onclick="cTab='${k}';cSub='';render()">${n}</button>`).join('')}</div><div id="cz"></div>`;({cours:viewCours,lex:viewLex,ds:viewDS})[cTab]()};
const go0=go;go=function(k){if(k==='course'){cSub='';cQ='';if(S.tab==='course')cTab='cours'}go0(k)};
function viewCours(){const last=S.lastLesson!=null&&idx(S.lastLesson)>=0?LIST[idx(S.lastLesson)]:null;
 $('cz').innerHTML=`<input id="srch" placeholder="Chercher un cours" value="${esc(cQ)}" oninput="cQ=this.value;coursList()">${!cSub&&!cQ&&last?`<button class="btn p" onclick="lesson(${idx(S.lastLesson)})">Continuer : ${last.c[2]}</button>`:''}<div class="pills">${cSub?`<button class="pill" onclick="cSub='';render()">‹ Matières</button>`:''}<button class="pill ${cFav?'on':''}" onclick="cFav=!cFav;render()">★ Favoris</button>${[['','Tous'],['L','Licence'],['M','Master']].map(([k,n])=>`<button class="pill ${cLv===k?'on':''}" onclick="cLv='${k}';render()">${n}</button>`).join('')}</div><div id="cl"></div>`;coursList()}
function coursList(){const q=cQ.trim().toLowerCase(),lv=x=>!cLv||x.lv[0]===cLv;let h='';
 if(q||cFav&&!cSub){const l=LIST.filter(x=>lv(x)&&(!cSub||x.sub===cSub)&&(!cFav||S.fav[x.c[0]])&&(x.c[2]+' '+x.c[6]).toLowerCase().includes(q));h=`<p class="mut">${l.length} cours</p>`+l.map(row).join('')}
 else if(cSub){const l=ofSub(cSub).filter(x=>lv(x)).filter(x=>!cFav||S.fav[x.c[0]]);h=`<h2>${subName(cSub)}</h2>`+LV.map(v=>{const a=l.filter(x=>x.lv===v);return a.length?`<p class="lvl">${v[0]==='L'?'Licence':'Master'} · ${v}</p>`+a.map(row).join(''):''}).join('')}
 else h=`<div class="grid">${PROG.map(p=>{const l=ofSub(p[0]).filter(lv),n=l.filter(x=>S.mastered[x.c[0]]||S.done[x.c[0]]).length;return `<button class="card tile" onclick="cSub='${p[0]}';render();scrollTo(0,0)"><b>${p[1]}</b><span class="mut">${n} / ${l.length} réussis</span><div class="bar"><i style="width:${l.length?n/l.length*100:0}%"></i></div></button>`}).join('')}</div>`;
 $('cl').innerHTML=h}
function viewLex(){$('cz').innerHTML=`<input id="srch" placeholder="Chercher un mot" value="${esc(lQ)}" oninput="lQ=this.value;lexList()"><div id="ll"></div>`;lexList()}
function lexList(){const q=lQ.trim().toLowerCase(),l=LEX.filter(x=>(x[0]+' '+x[1]).toLowerCase().includes(q)).sort((a,b)=>a[0].localeCompare(b[0],'fr'));
 $('ll').innerHTML=`<p class="mut">${l.length} mot(s), de A à Z</p>`+l.map(x=>`<div class="card"><b>${x[0]}</b><br>${x[1]}</div>`).join('')}
lesson=function(i){const x=LIST[i],c=x.c,id=c[0],q=c[7]();CUR=null;day().read++;S.read[id]=1;S.lastLesson=id;save();
 const all=ofSub(x.sub),nx=all[all.findIndex(y=>y.c[0]===id)+1];
 $('view').innerHTML=`<div class="pills"><button class="pill" onclick="cTab='cours';cSub='${x.sub}';S.tab='course';render()">‹ ${subName(x.sub)}</button><button class="pill ${S.fav[id]?'on':''}" id="fav">★ Favori</button></div><h1>${c[2]}</h1><p class="mut">${x.lv}</p><div class="seg">${['Comprendre','Exemple','Exercice'].map((n,k)=>`<button class="${k?'':'on'}" data-t="${k}">${n}</button>`).join('')}</div>
 <div class="card lt">${c[6]}</div><div class="card lt" hidden><h3>Dans la vraie vie</h3><p>${x.cas||''}</p></div><div class="lt" hidden><div class="card"><p><b>${q.t}</b></p>${[['1. Que demande-t-on ?',q.h[0]],['2. Quelle méthode ?',q.h[1]],['3. Le premier calcul',q.h[2]],['4. La solution',q.m]].map(a=>`<details><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join('')}</div><button class="btn p" id="ex3">À toi : 3 exercices</button></div>
 ${nx?`<button class="btn" onclick="lesson(${idx(nx.c[0])})">Cours suivant : ${nx.c[2]}</button>`:''}`;
 document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-t]').forEach(o=>o.classList.toggle('on',o===b));document.querySelectorAll('.lt').forEach((d,k)=>d.hidden=k!==+b.dataset.t)});
 $('fav').onclick=()=>{if(S.fav[id])delete S.fav[id];else S.fav[id]=1;save();$('fav').classList.toggle('on',!!S.fav[id])};
 $('ex3').onclick=()=>run([c,c,c]);scrollTo(0,0)};
/* ----- Mode DS ----- */
let dsDraft={sub:'',ids:{}};
const daysLeft=d=>Math.round((new Date(d+'T00:00')-new Date(key()+'T00:00'))/864e5);
function viewDS(){const d=S.ds;if(!d||daysLeft(d.date)<0){
  const s=dsDraft.sub;$('cz').innerHTML=`<div class="card"><h3>Prépare ton contrôle</h3><p class="mut">Choisis la matière, les chapitres et la date : l’appli te donne le travail de chaque jour.</p><b>1. Matière</b><div class="pills">${PROG.map(p=>`<button class="pill ${s===p[0]?'on':''}" onclick="dsDraft={sub:'${p[0]}',ids:{}};render()">${p[1]}</button>`).join('')}</div>${s?`<b>2. Chapitres</b><div class="pills">${ofSub(s).map(x=>`<button class="pill ${dsDraft.ids[x.c[0]]?'on':''}" data-ch="${x.c[0]}">${x.c[2]}</button>`).join('')}</div><b>3. Date du contrôle</b><input type="date" id="dsd" min="${key()}"><button class="btn p" id="dsgo">Commencer</button><p class="mut" id="dsm"></p>`:''}</div>`;
  document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{const k=b.dataset.ch;dsDraft.ids[k]=!dsDraft.ids[k];b.classList.toggle('on',dsDraft.ids[k])});
  if($('dsgo'))$('dsgo').onclick=()=>{const ids=ofSub(dsDraft.sub).map(x=>x.c[0]).filter(k=>dsDraft.ids[k]),date=$('dsd').value;if(!ids.length||!date||daysLeft(date)<0)return $('dsm').textContent='Choisis au moins un chapitre et une date à venir.';S.ds={sub:dsDraft.sub,ids,date,day:'',seen:{},marks:[]};save();render()};return}
 const n=daysLeft(d.date);if(d.day!==key()){d.day=key();const left=d.ids.filter(k=>!d.seen[k]),per=Math.max(1,Math.ceil(left.length/Math.max(1,n)));d.today=left.length?left.slice(0,per):[d.ids[new Date().getDate()%d.ids.length]];d.done=false;save()}
 const bad=d.ids.filter(k=>S.errs.includes(k));
 $('cz').innerHTML=`<div class="card"><h3>${subName(d.sub)} : ${n===0?'c’est aujourd’hui':'dans '+n+' jour(s)'}</h3><span class="mut">${d.ids.filter(k=>d.seen[k]).length} / ${d.ids.length} chapitres vus</span><div class="bar"><i style="width:${d.ids.filter(k=>d.seen[k]).length/d.ids.length*100}%"></i></div></div>
 <h2>Aujourd’hui${d.done?' : terminé':''}</h2>${d.today.map(k=>row(LIST[idx(k)])).join('')}<button class="btn p" onclick="dsStart()">Faire les exercices du jour</button>${bad.length?`<p class="mut">${bad.length} notion(s) ratée(s) reviennent dans tes exercices.</p>`:''}
 <h2>Mini-contrôle sur 20</h2><p class="mut">${n<=1?'C’est le moment de le passer.':'À passer la veille, ou quand tu veux pour te tester.'}${d.marks.length?' Dernière note : '+d.marks.at(-1)+' / 20.':''}</p><button class="btn" onclick="dsExam()">Passer le mini-contrôle</button><button class="btn" id="dsx">Terminer ou changer de contrôle</button>`;
 $('dsx').onclick=()=>{S.ds=null;dsDraft={sub:'',ids:{}};save();render()}}
const dsMix=(ids,n)=>{let l=[];while(l.length<n)l=l.concat([...ids].sort(()=>Math.random()-.5));return l.slice(0,n).map(k=>LIST[idx(k)].c)};
function dsStart(){const d=S.ds,bad=d.ids.filter(k=>S.errs.includes(k));run(dsMix([...new Set([...d.today,...bad])],Math.max(3,d.today.length+bad.length)));SER.ds='day';SER.back=1}
function dsExam(){run(dsMix(S.ds.ids,10));SER.ds='exam';SER.back=1}
const snext0=snext;snext=function(){const se=SER,end=se.i+1>=se.list.length;snext0();if(!end)return;
 const id=se.list[0][0];if(!se.ds&&se.list.every(c=>c[0]===id)&&se.ok===se.list.length)S.mastered[id]=1;
 if(se.ds==='day'&&S.ds){S.ds.today.forEach(k=>S.ds.seen[k]=1);S.ds.done=true}
 if(se.ds==='exam'&&S.ds){const m=Math.round(se.ok/se.list.length*20);S.ds.marks.push(m);document.querySelector('#view .card h1').textContent=m+' / 20';const w=S.ds.ids.filter(k=>S.errs.includes(k));if(w.length)$('view').insertAdjacentHTML('beforeend','<h2>Points faibles</h2>'+w.map(k=>row(LIST[idx(k)])).join(''))}
 save()};
if(S.tab==='course')render();
