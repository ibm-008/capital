/* Boutique, Capital+ et mises à jour. Les cours, le jeu et les actualités restent gratuits. */
const PAY_URL='';            // colle ici le lien de paiement quand tu en auras un
const PRICE='1,99 €';
const VERSION='2.5';
const NEWS_OF_VERSION=['Ligue : gestion en temps réel','Bouton Actualiser'];
const CODES=['41b3f1f2e74edf1e2fb6104c6318fc70f847360fbfdf4aa45f31ad9861adfb90', 'a2e925ddfbebd2056f6d2134c7b9282cc6fcbd2bfd20743b9279b6233a94412f', 'c122290ab6b76bee66753bb34bde2dff9298acb1e427b481f6859f2468908987', '9857818a9428ca95f7d585202d053a6fefebdce8fbd5fcfb5c37420fadf96746', 'a720c06be80c23409c357953a93b705e1f257e12c50063e194f5f3c42f7ee32b', '253c0d0bc3271341ac30743e022e1481897e5bbbd7810231cc2d7500c4c0dd76', '7f9c902ac4c4912e3e0d23d01de39506500f1b4504cdefd50df891224fb51862', '4365a58de732dfdd32f430bbb60baca2bffe9f8f879501590c813a5e8aa87f97', 'db25aeceb8ae31c46ffed586978fa73e111fab7a7e1621f0021fc3355084a28f', '4b5cdf7bc3c100f82ddf8ab1832c7cbe8c5dd164481655273e02a20994705f0c', '04323fff9bb68820da86885c9986a8d4a7d6993b7210a1b679c948369905a584', '067053f62db129adc29c978b16fe9f8943586593cc111a58ea9c5bd0ff5dabbb', 'a16aa0e0080811ca4b270eaae14ab57861697cf49d045a7f4e807e1d8f6653b5', 'da255dc54ea9a0a84900d8a56c6a1c00558fbdb459e7040df33580d49e3fbaf1', 'f18ea256d866afbedd9c5591df69764f01e17d9f34a5bed4c4f439f13e4a8220', '262de0cb1f10566ee2158be77f8f6c3810d2972f4eb7a3b1ba5293d67593511e', '1816a0726ebc530a0738c361fc945276bdd1dd310422f0111c10e31339feebe0', '69af1ffbb8e75d5d4f62b42dfc0c7106f2214fd5fe6fbce645adbc7788c66d02', '4a7dbb8ed5146c0f9a6b8f197c99b08a2baaaf28407ce0be3ca5408d8b9a5bfd', '662094b12af554053fa82569437ed4dddf2ad22da61217edb33b6c3c36ba5b5e', 'f951f6d842af45c047d013ad0f0c4b606105728815a85f153cf94433d0edee75', '2e581f6f6d3613ae7d374738c97f82895b481a6390fd98bf19ad14a83c97e694', '63c8a05eea621f604375070905db9fff086ed837eb3854206916e200414ddae4', 'ef2bc28602a958df27fda4bf07841a18cf5b104002e92cd4c94ab74172a2f68c', '1e482b536e9777ad0d47568f7445f92f42859c55cfe1f683b41186282b637a3b', '730a55e576d3f0fc9d838007a0759856efcd02d8a2760b2af1f502aa5c10a8b2', '4802bb5682524be85b832117ee1b9262a388c80130bcb94512c07949ab805a50', 'ba1b19f7a920b9bbffacf7feb726c3c75d3d9e24472e13ae5226b314ef6d8ef4', '583ade5b417903cd96e21f93e1f9dd6d570c7faa1ea08508575f7c6b1e1114c8', 'e844e2dbbca2c74a5cf71ecfb969b7f42e999f510d4212cf860edf61c61e98f6'];
S.owned=S.owned||{};
const prem=()=>!!S.prem;
/* thèmes exclusifs */
THEMES.nuit=['Nuit royale',P('0b0a1a 17152e f1efff a9a4cf 302c55 b9a4ff'),P('f4f2ff ffffff 17143a 5f5a86 ddd8f5 5b3fc4'),'#d4af37'];
THEMES.rubis=['Rubis',P('160709 261014 fff0f1 c9a0a6 4a2129 ff6b7d'),P('fdf2f3 ffffff 33090f 81545b f2d4d8 a3162b'),'#c9a227'];
const XT={nuit:600,rubis:600};
const has=k=>!XT[k]||prem()||S.owned['theme-'+k];
if(S.xtheme&&has(S.xtheme))S.theme=S.xtheme;
const look0=setLook;setLook=function(k,v){if(k==='theme'){if(!has(v))return openShop();S.xtheme=XT[v]?v:''}look0(k,v)};
const hdr0=hdr;hdr=function(){if(prem())S.hearts=5;hdr0();if(prem())document.querySelector('#top .brand').textContent='Capital+'};
const me0=me;me=function(){me0();const x=$('mx');if(x)x.insertAdjacentHTML('beforeend',`<h2>Boutique</h2><button class="card" onclick="openShop()"><h3>${prem()?'Capital+ activé':'Boutique et Capital+'}</h3><span class="mut">${S.coins} pièces · thèmes exclusifs, cœurs, gel de flamme</span></button><p class="mut">Version ${VERSION} : ${NEWS_OF_VERSION.join(' · ')}</p>`)};
function openShop(msg=''){const item=(t,d,btn)=>`<div class="card"><h3>${t}</h3><p class="mut">${d}</p>${btn}</div>`;
 const buyBtn=(id,p,done)=>done?'<b>Obtenu</b>':`<button class="pill" data-buy="${id}" ${S.coins<p?'disabled style="opacity:.45"':''}>${p} pièces</button>`;
 sheet('shop',`<h1>Boutique</h1><p class="mut">${S.coins} pièces gagnées en jouant.</p>${msg?`<div class="card"><b>${msg}</b></div>`:''}`
 +item('Recharger les cœurs','Revenir à 5 cœurs tout de suite.',buyBtn('hearts',50,prem()||S.hearts>=5))
 +item('Gel de flamme','Protège ta série un jour sans jouer. Tu en as '+S.freeze+'.',buyBtn('freeze',200,false))
 +Object.entries(XT).map(([k,p])=>item('Thème '+THEMES[k][0],'Un habillage exclusif, clair et sombre.',buyBtn('theme-'+k,p,has(k)))).join('')
 +`<div class="card" style="border:2px solid var(--gold)"><h3>Capital+</h3><p>Cœurs illimités, tous les thèmes exclusifs et le titre Capital+. Un seul paiement, sans abonnement : ${PRICE}.</p>`
 +(prem()?'<b>Activé. Merci !</b>':(PAY_URL?`<p><a href="${PAY_URL}" target="_blank" rel="noopener">Acheter Capital+</a></p>`:'<p class="mut">La vente n’est pas encore ouverte.</p>')+'<input id="code" placeholder="J’ai un code : CAP-XXXX-XXXX-XXXX" autocapitalize="characters"><button class="btn p" id="redeem">Activer</button>')+'</div>');
 document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>shopBuy(b.dataset.buy));
 const r=document.getElementById('redeem');if(r)r.onclick=redeem}
function shopBuy(id){const p=id==='hearts'?50:id==='freeze'?200:XT[id.slice(6)];if(!p||S.coins<p)return;S.coins-=p;
 if(id==='hearts')S.hearts=5;else if(id==='freeze')S.freeze++;else S.owned[id]=1;save();shown='';openShop('C’est à toi.')}
async function redeem(){const c=document.getElementById('code').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
 try{const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(c));const h=[...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(!CODES.includes(h)){shown='';return openShop('Code non reconnu.')}S.prem=true;save();redraw();shown='';openShop('Capital+ est activé.')}catch(e){shown='';openShop('Activation impossible sur cet appareil.')}}
style();hdr();if(S.tab==='me')me();
