import {categories, projects} from './data.js';
import {films} from './films.js';
import {stories} from './stories.js';
import {portraitHero} from './hero.js';

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function folder(category) {
  return `<a href="#/category/${category.id}" class="folder folder-${category.type}" style="--folder:${category.color}" aria-label="浏览${category.title}">
    <span class="folder-tab">${category.count} ${['aigc-film','ai-story'].includes(category.id)?'支练习':'个项目'}</span>
    <span class="folder-face"><span class="folder-art"><img src="${category.cover}" alt="${category.title}代表作品" decoding="async" draggable="false">${category.second?`<img class="folder-second" src="${category.second}" alt="文创包装作品" decoding="async" draggable="false">`:''}</span><span class="folder-title">${category.title}</span></span>
  </a>`;
}

export function homePage() {
  return `${portraitHero()}<section class="home-layout view-enter portrait-catalog" id="home-catalog" aria-labelledby="catalog-title">
    <div class="home-intro"><p class="eyebrow">李琪 · 设计作品集</p><h2 id="catalog-title">作品档案</h2><p class="home-description">围绕形象、平面与动态影像的创作实践。</p></div>
    <div class="archive-cabinet"><div class="cabinet-heading"><span>作品目录</span><span>选择一个板块</span></div><div class="archive-grid">${categories.map(folder).join('')}</div><p class="cabinet-note">点击分类，再选择想看的项目。</p></div>
  </section>`;
}

export const collectionItems = category => category.id==='aigc-film'?films:category.id==='ai-story'?stories:projects.filter(project=>project.category===category.id);
export const collectionPageSize = 4;

export function collectionPage(category,requestedPage=1) {
  const isFilm=['aigc-film','ai-story'].includes(category.id);
  const items=collectionItems(category);
  const pageCount=Math.ceil(items.length/collectionPageSize);
  const page=Math.min(pageCount,Math.max(1,Number.isFinite(requestedPage)?Math.floor(requestedPage):1));
  const visible=items.slice((page-1)*collectionPageSize,page*collectionPageSize);
  const pageURL=number=>`#/category/${category.id}${number>1?'?page='+number:''}`;
  return `<section class="work-collection view-enter ${pageCount>1?'is-paginated':''}" aria-labelledby="page-title">
    <header class="work-collection-heading"><div><p class="eyebrow">作品目录</p><h1 id="page-title">${category.title}</h1></div><div><p>${category.description}</p><span>${items.length} ${isFilm?'支个人练习':'个项目'}</span></div></header>
    <div class="work-grid" data-count="${visible.length}">${visible.map(item=>`<a class="work-card ${isFilm?'is-film':''} ${item.contain?'is-character':''}" href="${isFilm?'#/film/':'#/project/'}${item.id}" style="--work-color:${category.color}" aria-label="查看${escape(isFilm?item.title:item.short)}${isFilm?'个人练习':''}"><div class="work-cover"><img src="${item.poster||item.cover}" alt="${escape(isFilm?item.title+'个人练习封面':item.short+'封面')}" decoding="async" draggable="false"></div><div class="work-card-label"><h2>${escape(isFilm?item.title:item.short)}</h2><span>${isFilm?escape(item.category==='ai-story'?item.duration+' · '+(item.id==='shijiazhuang-mv'?'MV 练习':'剧情练习'):'个人练习'):escape(item.stage)}</span></div></a>`).join('')}</div>
    ${pageCount>1?`<nav class="collection-pagination" aria-label="作品分页">${page>1?`<a href="${pageURL(page-1)}" aria-label="上一页作品">上一页</a>`:'<span aria-disabled="true">上一页</span>'}${Array.from({length:pageCount},(_,index)=>index+1).map(number=>number===page?`<span aria-current="page" aria-label="第 ${number} 页">${number}</span>`:`<a href="${pageURL(number)}" aria-label="第 ${number} 页作品">${number}</a>`).join('')}${page<pageCount?`<a href="${pageURL(page+1)}" aria-label="下一页作品">下一页</a>`:'<span aria-disabled="true">下一页</span>'}</nav>`:''}
  </section>`;
}
