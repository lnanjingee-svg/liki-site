/** Full, naturally scrolling case studies. Chapter links are optional shortcuts. */
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const picture=(src,alt,priority=false)=>`<img src="${escape(src)}" alt="${escape(alt)}" loading="${priority?'eager':'lazy'}" decoding="async">`;
const projectAnchor=p=>`project-${p.id}`;
const chapterAnchor=(p,c)=>`chapter-${p.id}-${c.id}`;

function caseArticle(project,index){
 const seen=new Set();
 return `<article class="case-article" id="${projectAnchor(project)}" style="--case-color:${project.color}">
  <header class="case-introduction"><p class="eyebrow">PROJECT ${project.number} / ${project.en}</p><h2>${project.title}</h2><p class="case-intro-text">${project.intro}</p><dl class="case-meta"><div><dt>项目</dt><dd>${project.short}</dd></div><div><dt>我的职责</dt><dd>${project.role}</dd></div><div><dt>阶段</dt><dd>${project.stage}</dd></div></dl></header>
  <div class="case-hero ${project.contain?'is-contained':''} ${project.second?'has-companion':''}">${picture(project.cover,project.short+'主视觉',index===0)}${project.second?picture(project.second,project.short+'另一方案'):''}</div><p class="case-disclosure">${project.note}</p>
  ${project.chapters.map((chapter,chapterIndex)=>`<section class="case-chapter" id="${chapterAnchor(project,chapter)}"><div class="case-chapter-heading"><span>0${chapterIndex+1}</span><div><h3>${chapter.title}</h3><p>${chapter.subtitle}</p></div></div><div class="case-chapter-pages">${chapter.pages.map((page,pageIndex)=>{
   const signature=(page.images||[]).map(item=>item.src).sort().join('|');
   const repeated=signature&&seen.has(signature);if(signature)seen.add(signature);
   return `<section class="case-page ${repeated?'is-text-only':''}" id="detail-${project.id}-${chapter.id}-${pageIndex}"><div class="case-page-copy"><h4>${page.title}</h4><p>${page.description}</p></div>${page.video?`<video class="reading-video" controls playsinline preload="none" poster="${escape(page.poster)}" aria-label="纸飞机交互项目演示录屏"><source src="${escape(page.video)}" type="video/mp4"><a href="${escape(page.video)}">下载演示视频</a></video>`:repeated?'':`<div class="case-images ${(page.images||[]).length>1?'has-pair':''}">${(page.images||[]).map(item=>`<figure><div class="document-image ${/\/(?:drama|plane-|new-year)/.test(item.src)?'is-wide':''}">${picture(item.src,item.caption)}</div><figcaption>${item.caption}</figcaption></figure>`).join('')}</div>`}</section>`;
  }).join('')}</div></section>`).join('')}
 </article>`;
}

export function readingDocument({category,projects,single=false}){
 const title=single?projects[0].short:category.title;
 return `<section class="reading-layout view-enter" aria-labelledby="page-title"><aside class="reading-rail"><p class="eyebrow">CREATIVE ARCHIVE</p><span class="reading-number">${single?projects[0].number:category.number}<small>${single?'PROJECT':'COLLECTION'}</small></span><nav aria-label="作品内容导航">${projects.map(p=>`<div><button type="button" data-jump="${projectAnchor(p)}">${p.short}<span>↘</span></button>${p.chapters.map(c=>`<button class="reading-chapter-link" type="button" data-jump="${chapterAnchor(p,c)}">${c.title}</button>`).join('')}</div>`).join('')}</nav><p class="reading-rail-note">向下浏览，<br>看完整的作品与细节。</p></aside><div class="reading-content"><header class="document-heading"><p class="eyebrow">${single?'SELECTED PROJECT':category.en}</p><h1 id="page-title">${title}</h1><p>${single?'从一个想法，到具体的视觉与应用。':category.description}</p><span>${String(projects.length).padStart(2,'0')} PROJECT${projects.length>1?'S':''} <i>↓ 向下浏览完整作品</i></span></header>${projects.map(caseArticle).join('')}<div class="reading-end"><span>THANKS FOR WATCHING.</span><h2>下一个想法，继续探索。</h2><a class="pill-button" href="#/">回到作品档案 <span>↗</span></a><a class="reading-contact" href="#/contact">与我联系 ↗</a></div></div></section>`;
}

export function aboutPortraitPage(){return `<section class="about-layout view-enter" aria-labelledby="page-title"><div class="about-art has-avatar has-anime"><img src="assets/avatar-anime-fullbody-v1.webp" alt="参考李琪本人照片绘制的动漫全身站姿，黑色短发、浅灰衬衫、深色长裤和白色休闲鞋" width="1024" height="1536"><small>ALWAYS CURIOUS.<br>ALWAYS MAKING.</small></div><div class="about-copy"><p class="eyebrow">A LITTLE ABOUT ME</p><h1 id="page-title">用艺术的好奇心，<br>做具体的设计。</h1><p>我是李琪，拥有西安美术学院实验艺术背景。我关注图像中的情绪、材质与色彩，也关心作品如何被观看、使用和参与。</p><p>我的实践覆盖视觉创作、IP 与文创应用、AIGC 资产制作和交互体验，通过概念构思与细节迭代，让想法成为可见的作品。</p><dl class="about-facts"><div><dt>视觉与形象</dt><dd>概念 / 角色 / 色彩 / 平面编排</dd></div><div><dt>工具与方法</dt><dd>GPT 指令迭代 / Photoshop 辅助修改</dd></div><div><dt>体验与媒介</dt><dd>交互叙事 / AI 辅助网页实现 / 内容发布</dd></div></dl><a class="pill-button" href="assets/liqi-resume.pdf" download>下载我的简历 <span>↓</span></a></div></section>`;}
