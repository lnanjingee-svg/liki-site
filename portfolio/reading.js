/** Full, naturally scrolling case studies. Chapter links are optional shortcuts. */
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const picture=(src,alt,priority=false)=>`<img src="${escape(src)}" alt="${escape(alt)}" loading="${priority?'eager':'lazy'}" decoding="async">`;
const projectAnchor=p=>`project-${p.id}`;
const chapterAnchor=(p,c)=>`chapter-${p.id}-${c.id}`;

function caseArticle(project,index){
 const seen=new Set();
 return `<article class="case-article" id="${projectAnchor(project)}" style="--case-color:${project.color}">
  <header class="case-introduction"><p class="eyebrow">${project.stage}</p><h1 id="page-title">${project.short}</h1><p class="case-intro-text">${project.intro}</p><dl class="case-meta"><div><dt>我的工作</dt><dd>${project.role}</dd></div><div><dt>项目阶段</dt><dd>${project.stage}</dd></div></dl>${project.demoURL?`<a class="project-demo" href="${escape(project.demoURL)}" target="_blank" rel="noreferrer">打开交互作品</a>`:''}</header>
  <div class="case-hero ${project.contain?'is-contained':''} ${project.second?'has-companion':''}">${picture(project.cover,project.short+'主视觉',index===0)}${project.second?picture(project.second,project.short+'另一方案'):''}</div><p class="case-disclosure">${project.note}</p>
  ${project.chapters.map(chapter=>`<section class="case-chapter" id="${chapterAnchor(project,chapter)}"><div class="case-chapter-heading"><div><h2>${chapter.title}</h2><p>${chapter.subtitle}</p></div></div><div class="case-chapter-pages">${chapter.pages.map((page,pageIndex)=>{
   const signature=(page.images||[]).map(item=>item.src).sort().join('|');
   const repeated=signature&&seen.has(signature);if(signature)seen.add(signature);
   return `<section class="case-page ${repeated?'is-text-only':''}" id="detail-${project.id}-${chapter.id}-${pageIndex}"><div class="case-page-copy"><h3>${page.title}</h3><p>${page.description}</p></div>${page.video?`<video class="reading-video" controls playsinline preload="none" poster="${escape(page.poster)}" aria-label="${escape(page.videoLabel||project.short+'演示录屏')}"><source src="${escape(page.video)}" type="video/mp4"><a href="${escape(page.video)}">下载演示视频</a></video>`:repeated?'':`<div class="case-images ${(page.images||[]).length>1?'has-pair':''}">${(page.images||[]).map(item=>`<figure><div class="document-image ${/\/(?:drama|plane-|new-year|interaction\/)/.test(item.src)?'is-wide':''}">${picture(item.src,item.caption)}</div><figcaption>${item.caption}</figcaption></figure>`).join('')}</div>`}</section>`;
  }).join('')}</div></section>`).join('')}
 </article>`;
}

export function readingDocument({category,projects}){
 return `<section class="reading-layout view-enter" aria-labelledby="page-title"><aside class="reading-rail"><p class="eyebrow">${category.title}</p><nav aria-label="作品内容导航">${projects.map(p=>`<div>${p.chapters.map(c=>`<button class="reading-chapter-link" type="button" data-jump="${chapterAnchor(p,c)}">${c.title}</button>`).join('')}</div>`).join('')}</nav><a class="reading-back" href="#/category/${category.id}">返回项目列表</a></aside><div class="reading-content">${projects.map(caseArticle).join('')}<div class="reading-end"><a class="pill-button" href="#/category/${category.id}">返回${category.title}</a><a class="reading-contact" href="#/contact">联系我</a></div></div></section>`;
}

export function aboutPortraitPage(){
 return `<section class="about-layout about-work-profile view-enter" aria-labelledby="page-title">
  <div class="about-copy">
   <p class="eyebrow">关于我</p><h1 id="page-title">李琪 <small lang="en">Liki</small></h1>
   <p class="about-now">我在西安美术学院读实验艺术硕士，目前在做品牌视觉、AIGC 影像和交互作品。</p>
   <section class="about-contact" aria-labelledby="about-contact-title">
    <h2 id="about-contact-title">联系</h2>
    <a class="about-email" href="mailto:1451388740@qq.com">1451388740@qq.com</a>
    <div class="about-contact-links"><a href="https://liqistudio.art" target="_blank" rel="noreferrer">艺术网站</a></div>
   </section>
  </div>
 </section>`;
}
