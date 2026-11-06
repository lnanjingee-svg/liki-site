import {categories, projects, getCategory, getProject} from './data.js';
import {BurnIntro} from './burn.js';
import {readingDocument,aboutPortraitPage} from './reading.js';

const view=document.querySelector('#view');
const shell=document.querySelector('#shell');
const breadcrumbs=document.querySelector('#breadcrumbs');
const scrollMemory=new Map();
let current, intro=null;
let lastHash=null;
const e=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const projectURL=id=>`#/project/${id}`;
const categoryURL=id=>`#/category/${id}`;
const detailURL=(id,chapter,index=0)=>`#/project/${id}/detail/${chapter}${index?'?page='+String(index+1):''}`;
const img=(src,alt,cls='')=>`<img src="${e(src)}" alt="${e(alt)}" class="${cls}" draggable="false" decoding="async">`;

function parseRoute(){
 const raw=(location.hash||'#/').slice(1);
 const [path,query='']=raw.split('?');
 const parts=path.split('/').filter(Boolean);
 if(!parts.length)return {kind:'home',level:1,parent:'#/'};
 if(parts.length===1&&['about','contact'].includes(parts[0]))return {kind:parts[0],level:1,parent:'#/'};
 if(parts[0]==='category'&&parts.length===2){const category=getCategory(parts[1]);if(category)return{kind:'category',category,level:2,parent:'#/'};}
 if(parts[0]==='project'){
  const project=getProject(parts[1]);
  if(project&&parts.length===2)return{kind:'project',project,category:getCategory(project.category),level:3,parent:categoryURL(project.category)};
  if(project&&parts.length===4&&parts[2]==='detail'){
   const chapter=project.chapters.find(c=>c.id===parts[3]);
   if(chapter){const requested=Number(new URLSearchParams(query).get('page')||1);const index=Math.min(chapter.pages.length-1,Math.max(0,Number.isFinite(requested)?Math.floor(requested)-1:0));return{kind:'detail',project,chapter,index,category:getCategory(project.category),level:4,parent:projectURL(project.id)};}
  }
 }
 return {kind:'missing',level:1,parent:'#/'};
}

function navigate(hash){
 if(hash===(location.hash||'#/'))return;
 history.pushState({archive:true,previous:location.hash||'#/'},'',hash);
 render();
}

function folder(category){return `<a href="${categoryURL(category.id)}" class="folder folder-${category.type}" style="--folder:${category.color}" aria-label="打开${category.title}"><span class="folder-tab">FILE ${category.number}</span><span class="folder-face"><span class="folder-register">${category.en}<span>${category.count} PROJECT${category.count==='01'?'':'S'}</span></span><span class="folder-art">${img(category.cover,category.title+'代表作品')}${category.second?img(category.second,'文创包袋效果示意','folder-second'):''}</span><span class="folder-title">${category.title}<span aria-hidden="true">↗</span></span></span></a>`;}

function home(){return `<section class="home-layout view-enter" aria-labelledby="page-title"><div class="home-intro"><p class="eyebrow"><span class="dot"></span> LI QI / A CREATIVE ARCHIVE</p><h1 id="page-title">让想象，<br>有形有色<span>。</span></h1><p class="home-description">你好，我是李琪。<br>从图像、角色到参与式体验，<br>把好奇心，做成可以感受的作品。</p><div class="home-bottom"><div class="selected-heading"><span>SELECTED / 精选直达</span><span>↓</span></div><div class="featured-projects">${projects.slice(0,2).map(p=>`<a class="featured" href="${projectURL(p.id)}" aria-label="直达${p.short}"><span class="featured-image" style="background:${p.color}">${img(p.cover,p.short)}</span><span><small>PROJECT ${p.number}</small><strong>${p.short}</strong></span><b aria-hidden="true">↗</b></a>`).join('')}</div></div></div><div class="archive-cabinet"><div class="cabinet-heading"><span>打开一份创作档案</span><span>04 COLLECTIONS</span></div><div class="archive-grid">${categories.map(folder).join('')}</div><p class="cabinet-note"><span>ART BACKGROUND. DESIGN IN PRACTICE.</span><span>点击档案，直接浏览 ↓</span></p></div></section>`;}




function contactPage(){return `<section class="contact-layout view-enter" aria-labelledby="page-title"><p class="eyebrow">LET’S MAKE SOMETHING</p><h1 id="page-title">下一个想法，<br>一起发生<span>✳</span></h1><div class="contact-actions"><a class="contact-email" href="mailto:1451388740@qq.com">1451388740@qq.com <span>↗</span></a><div><a href="assets/liqi-resume.pdf" download>下载简历 ↓</a><a href="https://liqistudio.art" target="_blank" rel="noreferrer">艺术网站 ↗</a></div></div><span class="contact-note">视觉设计 · AIGC 创作 · IP 与品牌应用 · 创意体验</span></section>`;}

function render(){
 if(lastHash===location.hash)return;
 if(lastHash!==null)scrollMemory.set(lastHash,view.scrollTop);
 lastHash=location.hash;
 view.querySelectorAll('video').forEach(video=>video.pause());
 current=parseRoute();
 let crumbs=[['档案室','#/']];
 if(current.category)crumbs.push([current.category.title,categoryURL(current.category.id)]);
 if(current.project)crumbs.push([current.project.short,projectURL(current.project.id)]);
 if(current.chapter)crumbs.push([current.chapter.title,detailURL(current.project.id,current.chapter.id,current.index)]);
 if(current.kind==='about')crumbs.push(['关于我','#/about']);
 if(current.kind==='contact')crumbs.push(['联系','#/contact']);
 breadcrumbs.innerHTML=crumbs.map(([label,href],i)=>`${i?'<span class="crumb-divider" aria-hidden="true">/</span>':''}${i===crumbs.length-1?`<span class="crumb-current" aria-current="page" title="${label}">${label}</span>`:`<a href="${href}" title="${label}">${label}</a>`}`).join('');
 const reading=['category','project','detail'].includes(current.kind);
 shell.classList.toggle('is-reading',reading);
 document.querySelector('#level-indicator').textContent=reading?'向下浏览完整作品':'CREATIVE ARCHIVE';
 document.querySelector('#back').disabled=current.kind==='home';
 document.querySelector('#replay').hidden=current.kind!=='home';
 document.querySelectorAll('[data-nav]').forEach(link=>{if((current.kind===link.dataset.nav)||(link.dataset.nav==='home'&&['category','project','detail'].includes(current.kind)))link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
 view.dataset.screen=current.kind;
 if(current.kind==='home')view.innerHTML=home();
 else if(current.kind==='category')view.innerHTML=readingDocument({category:current.category,projects:projects.filter(p=>p.category===current.category.id)});
 else if(current.kind==='project'||current.kind==='detail')view.innerHTML=readingDocument({category:current.category,projects:[current.project],single:true});
 else if(current.kind==='about')view.innerHTML=aboutPortraitPage();
 else if(current.kind==='contact')view.innerHTML=contactPage();
 else view.innerHTML='<section class="missing-layout"><p class="eyebrow">ARCHIVE NOT FOUND</p><h1 id="page-title">这份档案暂未找到。</h1><a class="pill-button" href="#/">回到档案室 ↗</a></section>';
 const title=view.querySelector('h1')?.textContent||'创作档案室';
 document.title=`${title} — 李琪 LI QI`;
 document.querySelector('#screen-status').textContent=current.kind==='detail'?`${current.chapter.title} · ${current.index+1} / ${current.chapter.pages.length}`:current.kind==='home'?'06 PROJECTS / 04 COLLECTIONS':current.project?.short||current.category?.title||title;
 view.scrollTop=0;
 if(reading){const routeHash=location.hash;const saved=scrollMemory.get(routeHash);const target=current.kind==='detail'?`detail-${current.project.id}-${current.chapter.id}-${current.index}`:null;requestAnimationFrame(()=>{if(location.hash!==routeHash)return;if(saved!==undefined)view.scrollTop=saved;else if(target){const el=document.getElementById(target);if(el)view.scrollTop=el.getBoundingClientRect().top-view.getBoundingClientRect().top+view.scrollTop-20;}});}
 if(!shell.inert)view.focus({preventScroll:true});
}


document.addEventListener('click',event=>{
 const jump=event.target.closest('[data-jump]');if(jump){const target=document.getElementById(jump.dataset.jump);if(target)view.scrollTo({top:target.getBoundingClientRect().top-view.getBoundingClientRect().top+view.scrollTop-18,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}
 const anchor=event.target.closest('a[href^="#/"]');if(anchor&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&event.button===0){event.preventDefault();navigate(anchor.getAttribute('href'));return;}
});
document.querySelector('#back').addEventListener('click',()=>{if(current.kind==='home')return;if(history.state?.previous)history.back();else navigate(current.parent);});
window.addEventListener('popstate',render);window.addEventListener('hashchange',render);
function welcome(){intro?.dispose();shell.inert=true;shell.setAttribute('aria-hidden','true');intro=new BurnIntro({onComplete:()=>{shell.inert=false;shell.removeAttribute('aria-hidden');view.focus({preventScroll:true});}});}
document.querySelector('#replay').addEventListener('click',welcome);
window.addEventListener('pageshow',event=>{if(event.persisted&&!document.querySelector('#intro').hidden&&!intro?.active)welcome();});
history.replaceState({archive:true,previous:null},'',location.hash||'#/');
render();welcome();
