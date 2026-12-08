import {categories, projects} from './data.js';
import {films} from './films.js';

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function folder(category) {
  return `<a href="#/category/${category.id}" class="folder folder-${category.type}" style="--folder:${category.color}" aria-label="浏览${category.title}">
    <span class="folder-tab">${category.count} ${category.id==='aigc-film'?'支练习':'个项目'}</span>
    <span class="folder-face"><span class="folder-art"><img src="${category.cover}" alt="${category.title}代表作品" decoding="async" draggable="false">${category.second?`<img class="folder-second" src="${category.second}" alt="文创包装作品" decoding="async" draggable="false">`:''}</span><span class="folder-title">${category.title}</span></span>
  </a>`;
}

export function homePage() {
  return `<section class="home-layout view-enter" aria-labelledby="page-title">
    <div class="home-intro"><p class="eyebrow">李琪 · 设计作品集</p><h1 id="page-title">视觉设计<br><span>与影像创作</span></h1><p class="home-description">围绕形象、平面与动态影像的创作实践。</p><p class="home-index"><strong>${projects.length+films.length}</strong> 项作品<span>2026</span></p></div>
    <div class="archive-cabinet"><div class="cabinet-heading"><span>作品目录</span><span>选择一个板块</span></div><div class="archive-grid">${categories.map(folder).join('')}</div><p class="cabinet-note">点击分类，再选择想看的项目。</p></div>
  </section>`;
}

export function collectionPage(category) {
  const isFilm=category.id==='aigc-film';
  const items=isFilm?films:projects.filter(project=>project.category===category.id);
  return `<section class="work-collection view-enter" aria-labelledby="page-title">
    <header class="work-collection-heading"><div><p class="eyebrow">作品目录</p><h1 id="page-title">${category.title}</h1></div><div><p>${category.description}</p><span>${items.length} ${isFilm?'支个人练习':'个项目'}</span></div></header>
    <div class="work-grid" data-count="${items.length}">${items.map(item=>`<a class="work-card ${isFilm?'is-film':''} ${item.contain?'is-character':''}" href="${isFilm?'#/film/':'#/project/'}${item.id}" style="--work-color:${category.color}" aria-label="查看${escape(isFilm?item.title:item.short)}${isFilm?'个人练习':''}"><div class="work-cover"><img src="${item.poster||item.cover}" alt="${escape(isFilm?item.title+'个人练习封面':item.short+'封面')}" decoding="async" draggable="false"></div><div class="work-card-label"><h2>${escape(isFilm?item.title:item.short)}</h2><span>${isFilm?'个人练习':escape(item.stage)}</span></div></a>`).join('')}</div>
  </section>`;
}
