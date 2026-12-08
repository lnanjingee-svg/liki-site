import {categories,projects,getCategory,getProject} from './data.js';
import {films,getFilm,filmsPage} from './films.js';
import {homePage,collectionPage} from './catalog.js';
import {readingDocument,aboutPortraitPage} from './reading.js';
import {BurnIntro} from './burn.js';

const view=document.querySelector('#view');
const shell=document.querySelector('#shell');
const breadcrumbs=document.querySelector('#breadcrumbs');
const scrollMemory=new Map();
let current,intro=null,lastHash=null;
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const categoryURL=id=>`#/category/${id}`;
const projectURL=id=>`#/project/${id}`;
const detailURL=(id,chapter,index=0)=>`#/project/${id}/detail/${chapter}${index?'?page='+String(index+1):''}`;

function parseRoute(){
 const [path,query='']=(location.hash||'#/').slice(1).split('?');
 const parts=path.split('/').filter(Boolean);
 if(!parts.length)return{kind:'home',parent:'#/'};
 if(parts.length===1&&['about','contact'].includes(parts[0]))return{kind:parts[0],parent:'#/'};
 if(parts.length===1&&parts[0]==='tvc')return{kind:'category',category:getCategory('aigc-film'),parent:'#/'};
 if(parts[0]==='category'&&parts.length===2){
  const category=getCategory(parts[1]==='graphic'?'aigc':parts[1]);
  if(category)return{kind:'category',category,parent:'#/'};
 }
 if(parts[0]==='film'&&parts.length===2){
  const film=getFilm(parts[1]);
  if(film)return{kind:'film',film,category:getCategory('aigc-film'),parent:categoryURL('aigc-film')};
 }
 if(parts[0]==='project'){
  const project=getProject(parts[1]);
  if(project&&parts.length===2)return{kind:'project',project,category:getCategory(project.category),parent:categoryURL(project.category)};
  if(project&&parts.length===4&&parts[2]==='detail'){
   const chapter=project.chapters.find(item=>item.id===parts[3]);
   if(chapter){
    const requested=Number(new URLSearchParams(query).get('page')||1);
    const index=Math.min(chapter.pages.length-1,Math.max(0,Number.isFinite(requested)?Math.floor(requested)-1:0));
    return{kind:'detail',project,chapter,index,category:getCategory(project.category),parent:projectURL(project.id)};
   }
  }
 }
 return{kind:'missing',parent:'#/'};
}

function navigate(hash){
 if(hash===(location.hash||'#/'))return;
 history.pushState({archive:true,previous:location.hash||'#/'},'',hash);
 render();
}

function contactPage(){
 return `<section class="contact-layout view-enter" aria-labelledby="page-title"><p class="eyebrow">联系</p><h1 id="page-title">联系我</h1><p class="contact-intro">视觉设计、AIGC 创作与品牌应用。</p><div class="contact-actions"><a class="contact-email" href="mailto:1451388740@qq.com">1451388740@qq.com</a><div><a href="assets/liqi-resume.pdf" download>下载简历</a><a href="https://liqistudio.art" target="_blank" rel="noreferrer">艺术网站</a></div></div></section>`;
}

function render(){
 if(lastHash===location.hash)return;
 if(lastHash!==null)scrollMemory.set(lastHash,view.scrollTop);
 lastHash=location.hash;
 view.querySelectorAll('video').forEach(video=>video.pause());
 current=parseRoute();
 const crumbs=[['作品','#/']];
 if(current.category)crumbs.push([current.category.title,categoryURL(current.category.id)]);
 if(current.project)crumbs.push([current.project.short,projectURL(current.project.id)]);
 if(current.film)crumbs.push([current.film.title,`#/film/${current.film.id}`]);
 if(current.chapter)crumbs.push([current.chapter.title,detailURL(current.project.id,current.chapter.id,current.index)]);
 if(current.kind==='about')crumbs.push(['关于我','#/about']);
 if(current.kind==='contact')crumbs.push(['联系','#/contact']);
 breadcrumbs.innerHTML=crumbs.map(([label,href],i)=>`${i?'<span class="crumb-divider" aria-hidden="true">/</span>':''}${i===crumbs.length-1?`<span class="crumb-current" aria-current="page" title="${escape(label)}">${escape(label)}</span>`:`<a href="${href}" title="${escape(label)}">${escape(label)}</a>`}`).join('');
 const reading=['project','detail','film','about','contact'].includes(current.kind);
 shell.classList.toggle('is-reading',reading);
 document.querySelector('#level-indicator').textContent=reading?'向下浏览':current.kind==='category'?'选择项目':'';
 document.querySelector('#back').disabled=current.kind==='home';
 document.querySelector('#replay').hidden=current.kind!=='home';
 document.querySelectorAll('[data-nav]').forEach(link=>{
  const active=current.kind===link.dataset.nav||(link.dataset.nav==='home'&&['category','project','detail','film'].includes(current.kind));
  if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
 });
 view.dataset.screen=current.kind;
 if(current.kind==='home')view.innerHTML=homePage();
 else if(current.kind==='category')view.innerHTML=collectionPage(current.category);
 else if(current.kind==='project'||current.kind==='detail')view.innerHTML=readingDocument({category:current.category,projects:[current.project],single:true});
 else if(current.kind==='film')view.innerHTML=filmsPage(current.film);
 else if(current.kind==='about')view.innerHTML=aboutPortraitPage();
 else if(current.kind==='contact')view.innerHTML=contactPage();
 else view.innerHTML='<section class="missing-layout"><h1 id="page-title">没有找到这个项目</h1><a class="pill-button" href="#/">返回作品目录</a></section>';
 const title=view.querySelector('h1')?.textContent||'设计作品集';
 document.title=`${title} — 李琪`;
 document.querySelector('#screen-status').textContent=current.kind==='home'?`${projects.length+films.length} 项作品 / 4 个板块`:current.film?'个人练习 · 非品牌官方广告':current.project?.short||current.category?.title||title;
 view.scrollTop=0;
 if(reading){
  const routeHash=location.hash,saved=scrollMemory.get(routeHash);
  const target=current.kind==='detail'?`detail-${current.project.id}-${current.chapter.id}-${current.index}`:null;
  requestAnimationFrame(()=>{
   if(location.hash!==routeHash)return;
   if(saved!==undefined)view.scrollTop=saved;
   else if(target){const element=document.getElementById(target);if(element)view.scrollTop=element.getBoundingClientRect().top-view.getBoundingClientRect().top+view.scrollTop-20;}
  });
 }
 if(!shell.inert)view.focus({preventScroll:true});
}

document.addEventListener('click',event=>{
 const jump=event.target.closest('[data-jump]');
 if(jump){const target=document.getElementById(jump.dataset.jump);if(target)view.scrollTo({top:target.getBoundingClientRect().top-view.getBoundingClientRect().top+view.scrollTop-18,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}
 const anchor=event.target.closest('a[href^="#/"]');
 if(anchor&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&event.button===0){event.preventDefault();navigate(anchor.getAttribute('href'));}
});
document.querySelector('#back').addEventListener('click',()=>{if(current.kind==='home')return;if(history.state?.previous)history.back();else navigate(current.parent);});
document.addEventListener('error',event=>{const video=event.target.closest?.('video.film-player');if(video){const message=video.closest('.film-player-shell')?.querySelector('.film-media-error');if(message)message.hidden=false;}},true);
window.addEventListener('popstate',render);
window.addEventListener('hashchange',render);
function welcome(){intro?.dispose();shell.inert=true;shell.setAttribute('aria-hidden','true');intro=new BurnIntro({onComplete:()=>{shell.inert=false;shell.removeAttribute('aria-hidden');view.focus({preventScroll:true});}});}
document.querySelector('#replay').addEventListener('click',welcome);
window.addEventListener('pageshow',event=>{if(event.persisted&&!document.querySelector('#intro').hidden&&!intro?.active)welcome();});
history.replaceState({archive:true,previous:null},'',location.hash||'#/');
render();
welcome();
