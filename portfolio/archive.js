import {BurnIntro} from './burn.js';
import {categories,projects,getCategory,getProject} from './data.js';
import {getFilm,filmsPage} from './films.js';
import {getStory} from './stories.js';
import {homePage,collectionPage,collectionItems,collectionPageSize} from './catalog.js';
import {readingDocument,aboutPortraitPage} from './reading.js';

const view=document.querySelector('#view');
const shell=document.querySelector('#shell');
const breadcrumbs=document.querySelector('#breadcrumbs');
const scrollMemory=new Map();
let current,lastHash=null;
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const categoryURL=id=>`#/category/${id}`;
const projectURL=id=>`#/project/${id}`;
const detailURL=(id,chapter,index=0)=>`#/project/${id}/detail/${chapter}${index?'?page='+String(index+1):''}`;

function parseRoute(){
 const [path,query='']=(location.hash||'#/').slice(1).split('?');
 const parts=path.split('/').filter(Boolean);
 if(!parts.length)return{kind:'home',parent:'#/'};
 if(parts.length===1&&['about','contact'].includes(parts[0]))return{kind:'about',parent:'#/'};
 if(parts.length===1&&parts[0]==='tvc')return{kind:'category',category:getCategory('aigc-film'),parent:'#/'};
 if(parts[0]==='category'&&parts.length===2){
  const category=getCategory(parts[1]==='graphic'?'aigc':parts[1]);
  if(category){
   const requested=Number(new URLSearchParams(query).get('page')||1);
   const page=Math.min(Math.ceil(collectionItems(category).length/collectionPageSize),Math.max(1,Number.isFinite(requested)?Math.floor(requested):1));
   return{kind:'category',category,page,parent:'#/'};
  }
 }
 if(parts[0]==='film'&&parts.length===2){
  const film=getFilm(parts[1])||getStory(parts[1]);
  if(film){
   const category=getCategory(film.category||'aigc-film');
   const page=Math.floor(collectionItems(category).findIndex(item=>item.id===film.id)/collectionPageSize)+1;
   return{kind:'film',film,category,parent:categoryURL(category.id)+(page>1?'?page='+page:'')};
  }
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

function render(){
 if(lastHash===location.hash)return;
 if(lastHash!==null)scrollMemory.set(lastHash,view.scrollTop);
 lastHash=location.hash;
 view.querySelectorAll('video').forEach(video=>video.pause());
 current=parseRoute();
 const crumbs=[['作品','#/']];
 if(current.category)crumbs.push([current.category.title,current.kind==='film'?current.parent:categoryURL(current.category.id)]);
 if(current.project)crumbs.push([current.project.short,projectURL(current.project.id)]);
 if(current.film)crumbs.push([current.film.title,`#/film/${current.film.id}`]);
 if(current.chapter)crumbs.push([current.chapter.title,detailURL(current.project.id,current.chapter.id,current.index)]);
 if(current.kind==='about')crumbs.push(['关于与联系','#/about']);
 breadcrumbs.innerHTML=crumbs.map(([label,href],i)=>`${i?'<span class="crumb-divider" aria-hidden="true">/</span>':''}${i===crumbs.length-1?`<span class="crumb-current" aria-current="page" title="${escape(label)}">${escape(label)}</span>`:`<a href="${href}" title="${escape(label)}">${escape(label)}</a>`}`).join('');
 const reading=['project','detail','film','about','contact'].includes(current.kind);
 shell.classList.toggle('is-reading',reading);
 document.querySelector('#level-indicator').textContent=reading?'向下浏览':current.kind==='category'?'选择项目':'';
 document.querySelector('#back').disabled=current.kind==='home';
 document.querySelectorAll('[data-nav]').forEach(link=>{
  const active=current.kind===link.dataset.nav||(link.dataset.nav==='home'&&['category','project','detail','film'].includes(current.kind));
  if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
 });
 view.dataset.screen=current.kind;
 if(current.kind==='home')view.innerHTML=homePage();
 else if(current.kind==='category')view.innerHTML=collectionPage(current.category,current.page);
 else if(current.kind==='project'||current.kind==='detail')view.innerHTML=readingDocument({category:current.category,projects:[current.project],single:true});
 else if(current.kind==='film')view.innerHTML=filmsPage(current.film,current.parent);
 else if(current.kind==='about')view.innerHTML=aboutPortraitPage();
 else view.innerHTML='<section class="missing-layout"><h1 id="page-title">没有找到这个项目</h1><a class="pill-button" href="#/">返回作品目录</a></section>';
 const title=view.querySelector('h1')?.textContent||'设计作品集';
 document.title=current.kind==='home'?'Liki｜作品集':current.kind==='about'?'关于与联系｜Liki':`${title} — 李琪`;
 view.scrollTop=0;
 if(reading||current.kind==='home'){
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
function revealArchive(){shell.inert=false;shell.removeAttribute('aria-hidden');}
history.replaceState({archive:true,previous:null},'',location.hash||'#/');
render();
const introKey='liki-welcome-seen-v2';
let introSeen=false;
try{introSeen=sessionStorage.getItem(introKey)==='yes';}catch{}
if(current.kind==='home'&&!introSeen){
 const introRoot=document.querySelector('#intro');
 function completeWelcome(){
  try{sessionStorage.setItem(introKey,'yes');}catch{}
  introRoot.hidden=true;
  revealArchive();view.focus({preventScroll:true});
 }
 try{
  const intro=new BurnIntro({onComplete:completeWelcome});
  window.addEventListener('pageshow',event=>{if(event.persisted&&!introRoot.hidden&&!intro.active)completeWelcome();});
 }catch{completeWelcome();}
}else revealArchive();
