/* Page 01 figures (who is behind the deal; the two inquiry quotes). Supplied by the page's author;
   restyled through site.css (.pg-*). Portraits are in assets/img/pegasus/. */
(()=>{
const icon=(path)=>`<svg class="pg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
const building=icon('<rect x="4" y="5" width="9" height="16" rx="1"/><path d="M13 10h7v11H2m6-4h1m8-3h1m-1 3h1"/>');
const agency=icon('<path d="M2 8L12 2l10 6H2Zm3 3v8m5-8v8m4-8v8m5-8v8M2 22h20M3 19h18"/>');
const person=icon('<circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>');
const node=(visual,name,role,extra='')=>`<div class="pg-node ${extra}">${visual}<strong>${name}</strong><small>${role}</small></div>`;
const portrait=(src,alt)=>`<img class="pg-portrait" src="${src}" alt="${alt}">`;
const chain=(middle,buyer)=>`<div class="pg-eyebrow">The transaction &middot; 2017</div><div class="pg-chain">${node(building,'NSO Group','Supplier')}<span class="pg-arrow">&rarr;</span>${node(building,middle,'Commercial intermediary','pg-middle')}<span class="pg-arrow">&rarr;</span>${node(agency,buyer,'State agency')}</div>`;
const branch=(label)=>`<div class="pg-branch"><svg viewBox="0 0 1000 43" preserveAspectRatio="none" aria-hidden="true"><path d="M500 0 V16 H193.33 V43" fill="none" stroke-width="1.6" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/></svg><span>${label}</span></div>`;
const footer=(url,note)=>`<div class="pg-footer"><a href="${url}" target="_blank" rel="noopener noreferrer">Source</a><div>${note}</div></div>`;
document.getElementById('pg-hungary').innerHTML=chain('Communication Technologies Ltd.','SSNS')+branch('33% stake &middot; late 2019')+`<div class="pg-owners">${node(portrait('../assets/img/pegasus/tasnadi.jpg','L&aacute;szl&oacute; Tasn&aacute;di'),'L&aacute;szl&oacute; Tasn&aacute;di','Former security official')}<div class="pg-relation">Former chief of staff &amp; state secretary under</div>${node(portrait('../assets/img/pegasus/pinter.jpg','S&aacute;ndor Pint&eacute;r'),'S&aacute;ndor Pint&eacute;r','Interior Minister in 2017')}</div>`+footer('https://www.direkt36.hu/en/feltarulnak-a-pegasus-kemszoftver-beszerzesenek-rejtelyei/','Ownership change occurred after procurement.');
document.getElementById('pg-poland').innerHTML=chain('Matic','CBA')+branch('Parent company')+`<div class="pg-owners">${node(building,'2CH','Parent company of Matic')}<div class="pg-relation"><strong>60% stake</strong><br>As of 2022</div>${node('<div class="pg-person">'+person+'</div>','Ewa Chabros-Chromi&#324;ska','Former Security Service (SB) officer')}</div>`+footer('https://wiadomosci.onet.pl/kraj/kto-stoi-za-firma-matic-ktora-kupila-dla-cba-pegasusa/7gdzvk6','Documented relationships do not independently establish corruption.');
const tabs=[...document.querySelectorAll('#pegasus-figure-2 [role="tab"]')];
function select(tab){tabs.forEach(b=>{const active=b===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!active;});}
tabs.forEach(b=>{b.addEventListener('click',()=>select(b));b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs[1-tabs.indexOf(b)];select(next);next.focus();}});});
})();
