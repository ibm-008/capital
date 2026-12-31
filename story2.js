/* Histoire : des affaires variées qui mêlent plusieurs cours et les font revenir.
   TYPE|titre|personnage|sa demande|réaction de Taurus ; « clé>situation » = une étape ; « = » conclusion ; « ? » décision finale */
(()=>{
const ACTS=[
['Les nouveaux voisins','La nouvelle a couru : ton cabinet est rouvert. Tout le quartier pousse la porte.','shop',`
Conseil|Le carnet de Lina|lina|J’ai embauché et je ne m’y retrouve plus dans mes papiers.|On reprend par le début, et on range tout.
Partie double>Elle te tend une pile de factures réglées par banque.
TVA et opérations courantes>La déclaration de TVA arrive dans deux jours.
Fonctions de l’entreprise>Elle veut savoir ce que son travail ajoute vraiment.
=Lina repart avec un carnet propre, et une brioche reste sur ton bureau.
Enquête|La caisse vide|lina|Je fais des bénéfices, alors où est passé l’argent ?|Suis l’argent, pas seulement le résultat.
resultat>Commence par vérifier qu’elle gagne vraiment de l’argent.
bfr>Puis regarde ce qui dort dans les stocks et chez les clients.
Tableau de flux>Enfin, retrace le chemin de la trésorerie.
=Le coupable : des clients professionnels qui paient à soixante jours.
?Que conseilles-tu à Lina ?|Relancer fermement les clients|Deux paient dans la semaine. Un troisième boude.|2|Accepter les retards pour garder les clients|La caisse reste tendue tout le mois.|-2
Urgence|La banque ferme à midi|roche|J’ai un comité dans une heure. Il me faut des chiffres sûrs.|Vite, mais juste.
bilan>Elle veut d’abord les capitaux propres.
Bilan et résultat>Puis le résultat caché dans le bilan.
Analyse financière>Et l’équilibre financier, pour finir.
=Mme Roche referme son dossier sans un mot. Chez elle, c’est un compliment.
Négociation|La guerre du croissant|sami|Je casse les prix dès lundi. À moins que vous ayez une meilleure idée.|Ne réponds pas sous le coup de la colère. Calcule.
Offre, demande et équilibre>Où se situe le prix de marché du quartier ?
elasticite>Que se passe-t-il si Lina bouge son prix ?
jeu>Et si Sami et Lina se répondent coup pour coup ?
=Sami accepte un café. C’est un début.
?Quelle ligne proposes-tu ?|Se différencier par la qualité|Les deux boutiques trouvent leur clientèle.|3|Répondre par une baisse de prix|Les marges fondent des deux côtés.|-3
Conseil|L’argent de côté|paul|J’ai une somme qui dort. Étonnez-moi.|Un investisseur curieux. Montre-lui que le temps a un prix.
Intérêts et actualisation>Il demande ce que deviendra son capital.
act>Puis ce que vaut aujourd’hui une promesse de paiement.
reel>Et ce qu’il reste après l’inflation.
=Paul note ton nom dans son carnet.
Enquête|La facture oubliée|lina|Un ancien client me doit de l’argent. Il dit que c’est trop vieux.|Regarde les dates avant de discuter.
Introduction au droit>Vérifie si l’action est encore possible.
Partie double>Enregistre correctement la créance.
Travaux d’inventaire>Et pense à la clôture qui approche.
=La lettre part en recommandé. Le client rappelle aussitôt.
Conseil|La fête du quartier|sami|La mairie nous demande si le quartier va bien. Vous savez répondre, vous ?|Du comptoir au pays : change d’échelle.
Comptabilité nationale>Explique la richesse produite.
inflation>Puis la hausse des prix.
Analyse et suites>Et projette la croissance sur plusieurs années.
=Ton exposé est applaudi. Sami prend des notes en cachette.`],
['La deuxième vie du Fournil','Lina agrandit, Sami s’organise. Les dossiers deviennent de vraies affaires.','bank',`
Conseil|Le grand four|lina|Je veux un four deux fois plus grand. Je signe ?|Un achat se juge sur des années.
Amortissements et dépréciations>Quel poids dans les comptes chaque année ?
van>Rapporte-t-il plus qu’il ne coûte ?
emprunt>Et la mensualité, elle tient ?
=Le four arrive un mardi, il passe tout juste par la porte.
?Comment le financer ?|Un emprunt raisonnable et un apport|La banque suit et la caisse respire.|3|Tout payer comptant|Plus un sou de réserve au premier imprévu.|-2
Crise|Le prud’hommes|lina|Mon ancien vendeur m’attaque. Je n’en dors plus.|Calme. Le droit d’abord, les comptes ensuite.
Droit social>Vérifie les heures réellement dues.
Provisions>Que faut-il inscrire à la clôture ?
Ressources humaines>Et pourquoi tant de départs ?
=Un accord est trouvé avant l’audience.
Enquête|La réserve fantôme|lina|La farine disparaît, ou je compte mal ?|Un stock se mesure avant de s’accuser.
Gestion des stocks : alerte et ABC>À quel moment faut-il recommander ?
Gestion des stocks : modèle de Wilson>Et en quelle quantité ?
Contrôle interne>Puis contrôle les réceptions.
=Personne ne volait : le bon de livraison n’était jamais vérifié.
Négociation|La grosse commande|sami|Une mairie veut mille repas. On se la partage ?|Avant de dire oui, connais ton coût.
Coûts complets>Calcule ce que coûte vraiment la commande.
seuil>Vérifie à partir de quand l’activité paie.
Seuil de rentabilité>Puis teste le scénario avec les nouvelles charges fixes.
=Les deux rivaux signent ensemble.
?Acceptes-tu la sous-traitance par Sami ?|Oui, avec un contrat écrit|Les délais sont tenus.|3|Oui, sur une poignée de main|Un malentendu coûte une nuit blanche.|-2
Conseil|Associés de famille|lina|Mon frère veut mettre de l’argent. Il voudra aussi commander.|La famille et les statuts : mieux vaut écrire.
Droit des sociétés>Qui peut décider seul ?
Comptabilité des sociétés>Comment répartir le bénéfice ?
La TVA>Et la TVA du premier mois de la société ?
=Les statuts sont signés. Le frère s’occupe des livraisons.
Audit|Le dossier de prêt|roche|Avant d’aller plus loin, je veux un budget crédible.|Un budget, c’est une histoire qu’on peut vérifier.
Budgets>Combien produire l’an prochain ?
Écarts sur coûts>Explique le dérapage de cette année.
Produits bancaires>Et la charge mensuelle du nouveau crédit ?
Création monétaire>Elle t’explique d’où viendra cet argent.
=Le prêt est accordé.
Urgence|L’incendie de la réserve|lina|Ça a brûlé cette nuit !|Personne n’est blessé. Maintenant, on chiffre.
Principes de l’assurance>Que valait le contrat ?
Travaux d’inventaire>Rattache les charges au bon exercice.
resultat>Et mesure le coup porté au résultat.
=La boutique rouvre en dix jours, avec l’aide des voisins.
Conseil|La nouvelle gamme|sami|Je lance des glaces en plein hiver. Fou ou génial ?|Ni l’un ni l’autre tant qu’on n’a pas compté.
Marketing>Comment réagira la demande ?
Microéconomie du consommateur>Quelle part du budget des clients ?
Séries temporelles>Et le rythme des ventes dans le temps ?
=La glace au pain d’épices devient une curiosité locale.`],
['La ville s’en mêle','Taux, prix et concurrence bousculent le quartier. La mairie et les investisseurs t’écoutent.','town',`
Conseil|Le choc des taux|roche|La banque centrale a bougé. Mes clients paniquent.|Relie la macro au portefeuille de chacun.
Économie monétaire>Commence par la cause des prix.
Obligations>Que devient l’épargne placée en obligations ?
Gestion actif-passif>Et la marge de la banque ?
reel>Combien rapporte vraiment un placement ?
=Trois clients renoncent à vendre dans la précipitation.
Enquête|Le monopole du parking|sami|Un seul gérant tient tous les parkings. Les clients fuient.|Regarde comment un vendeur seul fixe son prix.
Concurrence imparfaite>Retrouve le prix qu’il pratique.
Offre, demande et équilibre>Compare avec un marché concurrentiel.
Théorie des jeux avancée>Les commerçants peuvent-ils s’unir ?
=La mairie ouvre un second parking.
Conseil|Le plan de relance|paul|La ville annonce de grands travaux. J’investis ?|Mesure l’effet, puis le revers.
Choix d’investissement>Le projet rapporte-t-il plus qu’il ne coûte ?
Modèle IS-LM>Quel effet sur le revenu local ?
Comptabilité nationale>Et sur la richesse mesurée ?
Macroéconomie dynamique>Que fera le taux directeur ?
=Paul investit, avec une clause de prudence.
Négociation|La part de marché|sami|Une chaîne s’installe. On résiste comment ?|Un diagnostic avant une bataille.
Diagnostic stratégique>Qui domine, et de combien ?
elasticite>Jusqu’où peut-on monter les prix ?
Optimisation>Quelle quantité produire ?
=La chaîne vise finalement le centre commercial.
?Que défendre en priorité ?|Le service et la proximité|Les habitués restent.|3|Copier la chaîne en moins cher|La clientèle ne voit plus la différence.|-3
Audit|La facture suspecte|roche|Une alerte sur un virement de votre cabinet. Expliquez.|Pas d’affolement : une alerte n’est pas une preuve.
Probabilités>Évalue ce que vaut l’alerte.
Probabilités et formule de Bayes>Puis recalcule après un second test.
Audit : risques et seuil de signification>Ajuste l’étendue des contrôles.
=Fausse alerte : un fournisseur avait changé de banque.
Conseil|L’enquête clients|lina|J’ai interrogé quarante personnes. Toute la ville pense pareil ?|Un échantillon parle, mais avec une marge.
Statistiques>Quelle est la précision ?
Économétrie>La publicité explique-t-elle les ventes ?
Tableau de bord>Que suivre chaque semaine ?
=Lina affiche trois indicateurs près de la caisse.
Urgence|Le virement à l’étranger|sami|Mon fournisseur américain exige son paiement aujourd’hui.|Change, taxes et trésorerie : dans cet ordre.
Stratégie internationale>Convertis le montant.
bfr>Vérifie que la trésorerie suit.
Impôt sur les sociétés>Et provisionne l’impôt à venir.
=Le conteneur quitte le port à temps.`],
['Le grand bureau','Les montants changent de taille. Tes clients aussi.','office',`
Conseil|Entrer au capital|paul|Je veux des parts d’une société cotée. Quel prix ?|Trois méthodes valent mieux qu’une.
Évaluation des actions : le PER>Compare avec le secteur.
Évaluation des actions : Gordon-Shapiro>Puis raisonne en dividendes.
MEDAF>Quel rendement exiger ?
=Tu rends une fourchette, pas un chiffre magique.
Audit|Les comptes du groupe|paul|Mon groupe passe aux normes internationales. Aidez-moi.|Substance avant forme.
Normes IFRS>Teste la valeur d’une machine.
Impôts différés>Traite le décalage fiscal.
Consolidation et écart d’acquisition>Calcule le surplus payé sur la filiale.
=Le commissaire aux comptes valide sans réserve.
Négociation|Le rachat de la minoterie|lina|On pourrait acheter notre fournisseur de farine. Sérieusement ?|Valeur, coût du capital, puis risque.
cmpc>Fixe le coût du capital.
Évaluation par les flux (DCF)>Évalue les flux au-delà de cinq ans.
Fusions-acquisitions>La prime vaut-elle les synergies ?
=La minoterie rejoint l’aventure.
?Comment intégrer son équipe ?|Garder les salariés et les écouter|Le savoir-faire reste.|4|Tout réorganiser en une semaine|Le meunier en chef démissionne.|-4
Conseil|La dette ou les actions|paul|Je veux grandir sans perdre le contrôle.|Le levier aide jusqu’au jour où il blesse.
Structure du capital>Quel coût pour ce montage ?
Gouvernance>Quelle majorité pour le faire voter ?
medaf>Qu’attendent les nouveaux actionnaires ?
=Le montage passe en assemblée.
Crise|Le client qui ne paie plus|roche|Un de vos clients vacille. Mon exposition m’inquiète.|Chiffre le risque avant de juger l’homme.
Risque de crédit>Quelle perte attendue ?
Réglementation de Bâle>La banque a-t-elle assez de fonds propres ?
Provisions>Et dans les comptes du fournisseur ?
=Un échéancier évite la faillite.
Enquête|La valeur détruite|paul|Mes bénéfices montent et mon action baisse. Pourquoi ?|Un bénéfice peut cacher une destruction de valeur.
Création de valeur : EVA>Le capital est-il rémunéré ?
Création de valeur : ROCE et CMPC>Quelle activité détruit de la valeur ?
Décision en incertitude>Faut-il la garder ?
=L’activité déficitaire est cédée à ses salariés.
Conseil|La salle des marchés|paul|Protégez mon portefeuille. La nuit porte conseil, pas le marché.|Mesure le pire avant de chercher le mieux.
Valeur en risque (VaR)>Jusqu’où peut-on perdre ?
Modèle binomial d’option>Que vaut une protection simple ?
option>Puis une option classique.
obligation>Et la part en obligations ?
=Le portefeuille traverse la semaine sans dégât.
Urgence|L’État frappe à la porte|sami|Contrôle fiscal lundi. J’ai tout mélangé.|On reprend calmement, impôt par impôt.
Impôt sur les sociétés>Recalcule l’impôt.
TVA et opérations courantes>Vérifie la TVA.
Impôts différés>Explique l’écart avec la comptabilité.
=Le contrôle se termine sans redressement.`],
['La table des grands','Groupes, fusions et marchés : le cabinet joue au sommet.','office',`
Négociation|La grande fusion|paul|Deux groupes, une seule table. Vous arbitrez.|Parité, synergies, pouvoir : rien au hasard.
Fusions>Calcule les titres à créer.
Fusions-acquisitions>Mesure la valeur pour l’acheteur.
Gouvernance>Vérifie le vote en assemblée.
=La fusion est signée après une nuit entière.
Conseil|Le rachat à crédit|paul|Un fonds veut racheter le Fournil et ses filiales.|Regarde si l’entreprise peut porter la dette.
LBO>Quel multiple pour l’investisseur ?
Structure du capital>Quel coût du capital après l’opération ?
Tableau de flux>Les flux suffisent-ils ?
=Lina pose une condition : le pain reste fait sur place.
?Que recommandes-tu à Lina ?|Vendre une partie et garder la majorité|Elle grandit sans perdre son métier.|4|Tout vendre au plus offrant|Le quartier ne reconnaît plus sa boulangerie.|-3
Audit|Le groupe sous la loupe|roche|Un prêt de dix millions exige un audit complet.|Les risques d’abord, les tests ensuite.
Audit : risques et seuil de signification>Fixe le risque de non-détection.
Contrôle interne>Mesure le taux d’anomalie.
Consolidation et écart d’acquisition>Revérifie l’écart d’acquisition.
=Le rapport fait référence dans la profession.
Conseil|La filiale lointaine|sami|Ma filiale à l’étranger paie presque zéro impôt. Parfait, non ?|Pas si sûr.
Fiscalité internationale>Calcule le complément d’impôt.
Intégration fiscale>Puis le groupe en France.
Stratégie internationale>Et l’effet du change.
=Sami choisit la version qui laisse dormir tranquille.
Crise|La tempête sur les marchés|roche|Tout chute. L’assureur du quartier appelle à l’aide.|Solidité, couverture, sang-froid.
Solvabilité II>L’assureur est-il solvable ?
Gestion actif-passif>La banque encaisse-t-elle le choc ?
Black-Scholes>Que vaut la couverture ?
Calcul stochastique>Et la dérive réelle du placement ?
=Le cabinet devient la référence qu’on appelle en premier.
Conseil|La chaire de l’université|paul|La faculté veut t’entendre. Ils ont des questions coriaces.|Ton tour de transmettre.
Croissance : le modèle de Solow>Sur la croissance de long terme.
Macroéconomie dynamique>Sur la politique monétaire.
Théorie des jeux avancée>Sur la coopération.
=Une étudiante demande à faire son stage chez toi. La boucle est bouclée.`]];
const find=k=>{const c=CH.find(x=>x[0]===k)||PRO.find(x=>x[2]===k||x[0]===k);if(!c)console.warn('cours introuvable',k);return c&&{id:c[0],name:c[2],html:c[6],gen:c[7]}};
const seen=CH.map(c=>c[0]);let n=0,since=0;
const add=(arc,m)=>{const all=()=>m.s.length?m.s:recall(m.pool);CH.push(['m-'+(++n),arc,m.title,m.who,m.open,m.bull,m.s.map(s=>s.html).join(''),()=>{const l=all();return l[R(0,l.length-1)].gen()},m])};
const recall=pool=>{const err=pool.filter(k=>S.errs.includes(k)),rest=pool.filter(k=>!err.includes(k)).sort(()=>Math.random()-.5);return err.concat(rest).slice(0,4).map(k=>({...find(k),line:'Un ancien dossier revient sur ton bureau.'}))};
const WHOS=['lina','roche','sami','paul'];
for(const [name,desc,bg,text] of ACTS){const k=ARCS.length;ARCS.push([name,desc,bg]);let m=null,inAct=0;
 const flush=()=>{if(!m)return;add(k,m);m.s.forEach(s=>seen.push(s.id));inAct++;m=null;
  if(++since===3){since=0;add(k,{type:'Rappel',title:'Le retour des anciens dossiers',who:WHOS[n%4],open:'Vous vous souvenez de moi ? J’ai encore une question.',bull:'Un bon conseiller n’oublie pas. Voyons ce qu’il te reste.',s:[],pool:[...new Set(seen)],end:'Tout est encore là, ou presque.'})}};
 for(const line of text.trim().split('\n')){
  if(line[0]==='=')m.end=line.slice(1);else if(line[0]==='?')m.choice=line.slice(1).split('|');
  else if(line.includes('|')){flush();const [type,title,who,open,bull]=line.split('|');m={type,title,who,open,bull,s:[]}}
  else{const [key,ctx]=line.split('>'),c=find(key);if(c)m.s.push({...c,line:ctx})}}
 flush();
 add(k,{type:'Grand dossier',title:'Le grand défi : '+name,who:'paul',open:'Avant la suite, prouvez-moi que vous tenez la route.',bull:'Six questions tirées de tout ce que tu as vu. Respire.',s:[],pool:[...new Set(seen)],size:6,end:'Acte terminé. Taurus incline la tête.'})}
/* ----- déroulé d'une affaire ----- */
let M=null;
const play0=play;play=function(i){const c=CH[i],m=c[8];if(!m)return play0(i);CUR=null;
 const steps=m.s.length?m.s:recall(m.pool).concat(m.size?recall(m.pool).slice(0,2):[]);M={i,m,steps,k:0,miss:0};
 dialogue(ARCS[c[1]][2],[[m.who,m.open,'angry'],['bull',m.bull],['me',m.type==='Urgence'?'On s’y met tout de suite.':'Montrez-moi ça.']],step)};
function step(){const {i,m,steps,k}=M,s=steps[k],c=CH[i];CUR={i,c:[s.id,c[1],m.title,m.who,'','',s.html,s.gen],q:s.gen(),hint:0,over:false,mis:M,t0:Date.now()};
 $('view').innerHTML=`<button class="pill" onclick="render()">Carte</button><p class="mut">${m.type} · étape ${k+1} sur ${steps.length}</p><h1>${m.title}</h1><div class="bar"><i style="width:${k/steps.length*100}%"></i></div><div class="stage" id="react">${react('ok')}</div><div class="card"><p class="mut">${s.line}</p><p><b>${CUR.q.t}</b></p>${m.type==='Urgence'?'<p class="mut">Bonus de rapidité : réponds en moins de 90 secondes.</p>':''}<input id="ans" placeholder="Ta réponse ${CUR.q.u?'en '+CUR.q.u:''}" onkeydown="if(event.key==='Enter')check()"><button class="btn p" onclick="check()">Valider mon conseil</button><div class="grid" style="margin-top:8px"><button class="btn" onclick="hint()">Indice</button><button class="btn" onclick="$('lesson').hidden=!$('lesson').hidden">Voir le cours</button></div><div id="hints"></div><div id="lesson" hidden><p><b>${s.name}</b></p>${s.html}</div></div><div id="res"></div>`;scrollTo(0,0)}
const win0=win;win=function(pts,title,body){if(!CUR||!CUR.mis)return win0(pts,title,body);
 const {m,steps,k}=M,s=steps[k],fast=m.type==='Urgence'&&pts>10&&Date.now()-CUR.t0<9e4;CUR.over=true;S.mastered[s.id]=1;S.read[s.id]=1;
 if(pts>10&&!CUR.wrong)S.errs=S.errs.filter(x=>x!==s.id);
 reward((pts>10?15:5)+(fast?10:0));$('react').innerHTML=react('happy');
 $('res').innerHTML=`<div class="card good"><h3>${pts>10?(fast?'Juste et rapide !':'Juste !'):title}</h3>${body}<p class="mut">Notion : ${s.name}</p></div><button class="btn p" id="nxt">${k+1<steps.length?'Étape suivante':'Conclure l’affaire'}</button>`;
 $('nxt').onclick=()=>{if(++M.k<M.steps.length)return step();finish()}};
function finish(){const {i,m}=M,c=CH[i];CUR=null;
 const end=extra=>{if(i==='passage')reward(10);else if(!S.done[c[0]]){S.done[c[0]]=true;S.rep=Math.min(100,S.rep+3);reward(20)}else save();$('view').innerHTML=`<div class="stage">${scene(ARCS[c[1]][2])}<div class="who l">${person(WHO[m.who],'happy')}</div><div class="who r">${bull('happy')}</div></div><div class="card good"><h2>Affaire classée</h2>${extra}<p>${m.end||''}</p></div><button class="btn p" onclick="render()">Retour au chemin</button>`;scrollTo(0,0)};
 if(!m.choice)return end('');
 const [q,a,ra,pa,b,rb,pb]=m.choice;
 $('view').innerHTML=`<h1>À toi de décider</h1><div class="stage">${scene(ARCS[c[1]][2])}<div class="who r">${bull('ok')}</div></div><div class="card"><p><b>${q}</b></p><button class="btn" id="oa">${a}</button><button class="btn" id="ob">${b}</button></div>`;
 const pick=(txt,p)=>{S.rep=Math.max(0,Math.min(100,S.rep+Number(p)));end(`<p><b>${txt}</b><br><span class="mut">Réputation ${Number(p)>0?'+':''}${p}</span></p>`)};
 $('oa').onclick=()=>pick(ra,pa);$('ob').onclick=()=>pick(rb,pb);scrollTo(0,0)}
/* dossiers de passage, sans fin, une fois un premier acte terminé */
window.walkIn=()=>{const pool=[...new Set(CH.slice(0,17).map(c=>c[0]).concat(PRO.map(p=>p[0])))];const who=WHOS[R(0,3)];
 M={i:0,k:0,m:{type:'Client de passage',title:'Un dossier surprise',who,end:'Un client satisfait en amène un autre.'},steps:recall(pool).slice(0,3)};
 const c=['passage',0,'Un dossier surprise',who];CH.passage=c;
 M.i='passage';dialogue('office',[[who,'Je passais par là. Vous auriez cinq minutes ?'],['bull','Jamais de porte fermée. Vas-y.','happy']],step)};
const series0=series;series=function(k){if(k!==undefined&&k<4)return series0(k);const ids=k===undefined?null:[...new Set(CH.filter(c=>c[1]===k&&c[8]).flatMap(c=>c[8].s.map(s=>s.id)))];const l=ALL.filter(c=>!ids||ids.includes(c[0]));run(mix(l).slice(0,10))};
const story0=story;story=function(){story0();if(S.intro)document.querySelector('#view .hero').insertAdjacentHTML('afterend','<button class="card" onclick="walkIn()"><b>Client de passage</b><br><span class="mut">Un dossier surprise, autant de fois que tu veux.</span></button>')};
})();
if(S.tab==='story')render();
