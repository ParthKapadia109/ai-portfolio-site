"use strict";
const $=s=>document.querySelector(s), el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
const profile=structuredClone(window.PORTFOLIO);
const excludedWebRepos=new Set(["AERF","KeepHealthy","MEAN-Stack","React_blog_e-commerce","react-json-server-curd","Portfolio","react-website","demo"]);
profile.projects=profile.projects.filter(p=>p.category!=="Web development"&&!excludedWebRepos.has(p.repo)&&!excludedWebRepos.has((p.url||"").split("/").filter(Boolean).pop()));
let activeCategory="All",searchTerm="";
const searchInput=$("#project-search");
function renderFilters(){
 const filterBox=$("#project-filters"),categories=["All",...new Set(profile.projects.map(p=>p.category||"Other"))];
 if(!categories.includes(activeCategory))activeCategory="All";
 filterBox.replaceChildren();
 for(const category of categories){const b=el("button","filter-btn",category);b.type="button";b.setAttribute("aria-pressed",String(category===activeCategory));b.onclick=()=>{activeCategory=category;for(const btn of filterBox.children)btn.setAttribute("aria-pressed",String(btn.textContent===category));renderProjects();};filterBox.append(b);}
}
function renderProjects(){
 const projects=$("#projects-list");projects.replaceChildren();
 const filtered=profile.projects.filter(p=>(activeCategory==="All"||(p.category||"Other")===activeCategory)&&(!searchTerm||[p.name,p.description,p.tags,p.repo,p.category].join(" ").toLowerCase().includes(searchTerm)));
 $("#project-count").textContent=filtered.length+" of "+profile.projects.length+" projects";
 for(const v of filtered){
  const card=el("article","project-card");const u=safeUrl(v.url);
  const media=el(u?"a":"div","project-preview");
  if(u){media.href=u;media.target="_blank";media.rel="noopener noreferrer";media.setAttribute("aria-label","Open "+v.name+" on GitHub");}
  if(v.image&&/^previews\/[a-z0-9.-]+$/.test(v.image)){
   const img=el("img","preview-image");img.src=v.image;img.alt=v.name+" — "+(v.previewType||"Project preview");img.loading="lazy";img.decoding="async";media.append(img);
   media.append(el("span","preview-label",v.previewType||"Project preview"));
  }else{media.append(visual(v.visual||"analytics"));}
  card.append(media);
  const c=el("div","project-content");
  const category=el("div","project-category",v.category||"Project");if(v.status)category.append(el("span","project-status",v.status));c.append(category);
  if(v.sample)c.append(sample());
  c.append(el("h3","",v.name||"Project"),el("p","",v.description),tags(v.tags));
  if(u){const a=el("a","project-link","View GitHub repository");a.href=u;a.target="_blank";a.rel="noopener noreferrer";c.append(a);}
  card.append(c);projects.append(card);
 }
 if(!filtered.length)projects.append(el("p","project-empty","No projects match your search. Try another keyword or category."));
}
searchInput.addEventListener("input",()=>{searchTerm=searchInput.value.trim().toLowerCase();renderProjects();});
function safeUrl(s){try{let u=new URL(s);return (u.protocol==="https:"||u.protocol==="http:")?u.href:"";}catch{return "";}}
function tags(s){let box=el("div","tags");String(s||"").split(",").map(x=>x.trim()).filter(Boolean).forEach(t=>box.append(el("span","tag",t)));return box;}
function sample(){return el("span","sample","Illustrative example — replace with your details");}
function visual(type){const box=el("div","project-visual "+type);box.setAttribute("aria-hidden","true");const mini=el("div","mini-ui "+((type==="analytics"||type==="forecast")?"chart-ui":type==="vision"?"vision-ui":""));if(type==="analytics"||type==="forecast"){(type==="forecast"?[23,46,74,60,38,53,88,67,48,75]:[30,60,45,80,68,92]).forEach(h=>{let b=el("i");b.style.setProperty("--h",h+"%");mini.append(b);});}else if(type==="vision"){for(let i=0;i<9;i++)mini.append(el("i"));}else{const dots=el("div","dots");for(let i=0;i<3;i++)dots.append(el("i"));mini.append(dots);for(let i=0;i<3;i++){let b=el("div","chat-bubble "+(i===1?"right":""));b.append(el("i"));mini.append(b);}}box.append(mini);return box;}
function render(){const p=profile;$("#name").textContent=p.name.endsWith(".")?p.name:p.name+".";$("#role").textContent=p.role;$("#intro").textContent=p.intro;$("#footer-name").textContent=p.name;$(".brandname").textContent=p.name;let initials=p.name.trim().split(/\s+/).slice(0,2).map(s=>s[0]).join("").toUpperCase();$(".mark").replaceChildren(document.createTextNode(initials),el("span","", "."));document.title=p.name+" — "+p.role;$("#year").textContent=new Date().getFullYear();
 renderFilters();renderProjects();
 const skills=$("#skills-list");skills.replaceChildren();p.skills.forEach(v=>{const c=el("article","skill-card");if(v.sample)c.append(sample());c.append(el("h3","",v.title),tags(v.items));skills.append(c);});
 for(const type of ["experience","education"]){let box=$("#"+type+"-list");box.replaceChildren();p[type].forEach(v=>{const row=el("article","timeline-item");row.append(el("div","period",v.date));let c=el("div");if(v.sample)c.append(sample());c.append(el("h3","",v.title),el("p","org",v.organization),el("p","",v.description));row.append(c);box.append(row);});}
 const contacts=$("#contact-links");contacts.replaceChildren();contacts.className="contact-links";if(p.email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)){let a=el("a","primary","Email me");a.href="mailto:"+p.email;contacts.append(a);}for(let n of ["linkedin","github"]){let u=safeUrl(p[n]);if(u){let a=el("a","secondary",n==="linkedin"?"LinkedIn":"GitHub");a.href=u;a.target="_blank";a.rel="noopener noreferrer";contacts.append(a);}}$("#contact-message").textContent=contacts.children.length?"Get in touch to discuss projects and opportunities.":"Add your contact details to complete your portfolio.";
}
render();
const menu=$(".menu"),nav=$(".nav nav");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});nav.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");});
const canvas=$("#network"), ctx=canvas.getContext("2d");
function paint(){
 if(!ctx)return;
 const b=canvas.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
 canvas.width=Math.round(b.width*dpr);canvas.height=Math.round(b.height*dpr);ctx.scale(dpr,dpr);
 const w=b.width,h=b.height,cx=w/2,cy=h/2,r=Math.min(h*.43,w*.34);if(r<2)return;
 // Soft circular silhouette sits over the oversized title, with fine monochrome network detail.
 const halo=ctx.createRadialGradient(cx,cy,r*.15,cx,cy,r*1.35);
 halo.addColorStop(0,"rgba(3,3,3,.99)");halo.addColorStop(.63,"rgba(7,7,7,.99)");halo.addColorStop(.76,"rgba(14,14,14,.91)");halo.addColorStop(.89,"rgba(23,23,23,.25)");halo.addColorStop(1,"rgba(0,0,0,0)");
 ctx.fillStyle=halo;ctx.fillRect(cx-r*1.4,cy-r*1.4,r*2.8,r*2.8);
 const points=[],N=360,golden=Math.PI*(3-Math.sqrt(5)),angle=.55;
 for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,R=Math.sqrt(1-y*y),t=golden*i,x=Math.cos(t)*R,z=Math.sin(t)*R;const zz=z*Math.cos(angle)+y*Math.sin(angle),yy=y*Math.cos(angle)-z*Math.sin(angle);points.push({x,y:yy,z:zz,px:cx+x*r,py:cy+yy*r});}
 for(let i=0;i<N;i++){const a=points[i];for(let j=i+1;j<N;j++){const v=points[j],dist=Math.hypot(a.x-v.x,a.y-v.y,a.z-v.z);if(dist>.235)continue;const front=(a.z+v.z+2)/4;ctx.beginPath();ctx.moveTo(a.px,a.py);ctx.lineTo(v.px,v.py);ctx.strokeStyle="rgba(235,235,235,"+(.035+front*.37)+")";ctx.lineWidth=front*.73+.22;ctx.stroke();}}
 points.sort((a,b)=>a.z-b.z).forEach((a,i)=>{const d=(a.z+1)/2;ctx.beginPath();ctx.arc(a.px,a.py,.45+d*1.4,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,"+(.13+d*.74)+")";ctx.fill();if(i%17===0&&d>.7){ctx.beginPath();ctx.arc(a.px,a.py,3.8,0,Math.PI*2);ctx.strokeStyle="#ffffff55";ctx.lineWidth=.5;ctx.stroke();}});
 ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle="#ffffff45";ctx.lineWidth=.6;ctx.stroke();
}
paint();window.addEventListener("resize",paint);
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
let revealObserver;
function setupReveal(){
 if(revealObserver)revealObserver.disconnect();
 const targets=[...document.querySelectorAll(".heading,.project-card,.skill-card,.timeline-item,.contact")];
 for(const item of targets){item.classList.remove("will-reveal","revealed");item.style.removeProperty("--reveal-delay");}
 if(reduced.matches||!("IntersectionObserver" in window))return;
 revealObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add("revealed");revealObserver.unobserve(entry.target);}}},{threshold:0.08,rootMargin:"0px 0px -24px 0px"});
 for(const item of targets){item.classList.add("will-reveal");if(item.classList.contains("skill-card")){const index=[...item.parentElement.children].indexOf(item);item.style.setProperty("--reveal-delay",((index%4)*70)+"ms");}revealObserver.observe(item);}
}
setupReveal();reduced.addEventListener?.("change",setupReveal);
const progress=$("#scroll-progress"),sectionLinks=[...document.querySelectorAll("nav a[href^='#']")];
let ticking=false;
function updateScroll(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0)+"%";let active=null;for(const link of sectionLinks){let sec=document.querySelector(link.hash);if(sec&&sec.getBoundingClientRect().top<=window.innerHeight*.36)active=link;}for(const link of sectionLinks){let current=link===active;link.classList.toggle("active",current);if(current)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");}ticking=false;}
function requestUpdate(){if(!ticking){ticking=true;requestAnimationFrame(updateScroll);}}
window.addEventListener("scroll",requestUpdate,{passive:true});window.addEventListener("resize",requestUpdate);updateScroll();
