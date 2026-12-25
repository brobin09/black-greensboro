const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=p=>fetch('data/'+p).then(r=>{if(!r.ok)throw new Error(p);return r.json()});
const meta=get('meta.json');
const q=new URLSearchParams(location.search);
const pages=[['index.html','Black Greensboro'],['map.html','Map'],['today.html','Today'],['streets.html','Streets'],['institutions.html','Institutions'],['then-now.html','Then & now'],['greenbook.html','Green Book'],['newspaper.html','The Future Outlook'],['census.html','Census'],['about.html','Sources & limits']];
const source=(m,y,line)=>m.ids[y]?`<a href="https://archive.org/details/${m.ids[y]}" target="_blank" rel="noopener" title="OCR text line ${line||''}">${y} ↗</a>`:y;
function table(head,rows){return `<div class="scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`}

// Pages with their own masthead (the home page) skip the shared one.
if(!document.querySelector('nav')){
document.body.insertAdjacentHTML('afterbegin','<nav>'+pages.map(([h,t])=>`<a href="${h}"${location.pathname.endsWith(h)?' aria-current="page"':''}>${t}</a>`).join('')+'</nav>');
document.querySelector('nav').insertAdjacentHTML('afterend','<p class="warn" style="margin:0;border-radius:0;text-align:center">Draft. Built with AI and not checked by a historian.</p>');
}
