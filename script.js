// NOVARIX FILMS starter front-end. Replace demo entries with films you own or are licensed to publish.
const films = [
  {title:"The Last Expedition",category:"movie",genre:"Action / Adventure",year:"2026",description:"An original adventure story.",poster:"",url:""},
  {title:"The House That Remembers",category:"movie",genre:"Horror / Thriller",year:"2026",description:"A mysterious house holds a dark secret.",poster:"",url:""},
  {title:"A Moment in Time",category:"short",genre:"Drama",year:"2026",description:"A short story about one important choice.",poster:"",url:""},
  {title:"Beyond the Horizon",category:"series",genre:"Adventure",year:"2026",description:"A continuing original series.",poster:"",url:""}
];
const grid=document.getElementById("filmGrid");
const search=document.getElementById("searchInput");
const filter=document.getElementById("categoryFilter");
const empty=document.getElementById("emptyState");
function renderFilms(){
  if(!grid)return;
  const term=(search?.value||"").toLowerCase().trim();
  const cat=filter?.value||"all";
  const shown=films.filter(f=>(cat==="all"||f.category===cat)&&(`${f.title} ${f.genre} ${f.description}`).toLowerCase().includes(term));
  grid.innerHTML=shown.map((f)=>`<article class="film-card">
    <div class="film-poster">${f.poster?`<img src="${escapeHtml(f.poster)}" alt="${escapeHtml(f.title)} poster">`:"NOVARIX FILMS"}</div>
    <div class="film-info"><span class="tag">${escapeHtml(f.category)} · ${escapeHtml(f.year)}</span>
    <h3>${escapeHtml(f.title)}</h3><p>${escapeHtml(f.genre)} — ${escapeHtml(f.description)}</p>
    ${f.url?`<a class="film-link" href="${escapeHtml(f.url)}" target="_blank" rel="noopener">Watch now →</a>`:`<span class="muted">Coming soon</span>`}</div>
  </article>`).join("");
  if(empty)empty.hidden=shown.length>0;
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
if(search)search.addEventListener("input",renderFilms);
if(filter)filter.addEventListener("change",renderFilms);
document.querySelectorAll("[data-filter-link]").forEach(link=>link.addEventListener("click",()=>{if(filter){filter.value=link.dataset.filterLink;renderFilms();}}));
const toggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
if(toggle&&nav)toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
renderFilms();
