/* MON CABINET : regles du livret BizTime ; le marche (demande, concurrents) est un modele simplifie */
const MARKET=[800,950,1150,1300];
const RIVALS=[{n:'Cabinet Ours & Co',p:8000,sd:2000,com:10000,web:2,e:11000},{n:'Loup Conseil',p:9200,sd:3000,com:30000,web:3,e:12000},{n:'Faucon Expertise',p:7500,sd:1500,com:20000,web:3,e:10500}];
const newFirm=()=>({year:1,cash:50000,loan:0,os:[],cons:0,blocked:false,cum:0,hist:[]});
const eur=n=>Math.round(n).toLocaleString('fr-FR')+' €';
const attract=(price,sd,com,web)=>Math.exp(-price/2500+sd/3000+0.35*Math.log(1+com/10000)+0.12*web);
function simulate(F,d){
 const y=F.year,newOs=d.os,osYears=F.os.concat(Array(newOs).fill(y)),n=osYears.length;
 const fired=Math.max(0,F.cons-d.cons),hired=d.cons-F.cons;
 const demand=(mine,key,size)=>{const a=attract(mine,d.sd,d.com,d.web);const t=a+RIVALS.reduce((s,r)=>s+attract(r[key],r.sd,r.com,r.web),0);return Math.round(size*a/t)};
 let ess=demand(d.price,'p',MARKET[y-1]),eli=y>=3&&d.elite?demand(d.elitePrice,'e',MARKET[y-1]*0.7):0;
 const cap=d.cons*50,want=ess+eli;if(want>cap){ess=Math.floor(ess*cap/want);eli=Math.floor(eli*cap/want)}
 const ca=ess*d.price+eli*d.elitePrice,cl=ess+eli;
 const admin=(n>6?2:1)*35000,salaries=65000+admin+n*30000+d.cons*25000+ca*0.02+d.web*40000;
 const lines=[['Chiffre d\'affaires',ca],['Licences Digicompta',-1800*cl],['Startdev Conseil',-d.sd*cl],['StartAdvisors (Elite)',-2000*eli],['Mise en service',-500*cl],
 ['Salaires',-salaries],['Formation (1 %)',-salaries*0.01],['Loyer',-36000],['Maintenance et CET',-2750*n],['Amortissements',-osYears.filter(a=>y-a<3).length*32000/3],
 ['Communication',-d.com],['Licenciements',-12000*fired],['Intérêts emprunt (6 %)',-(F.loan+d.loan)*0.06],['Agios (8 %)',-Math.max(0,-F.cash)*0.08]];
 const profit=lines.reduce((s,l)=>s+l[1],0);
 const amort=-lines.find(l=>l[0]==='Amortissements')[1];
 const cash=F.cash+d.loan+profit+amort-newOs*32000;
 return{year:y,ess,eli,ca,profit,cash,lines,lost:Math.max(0,want-cap),osYears,fired,hired}}
