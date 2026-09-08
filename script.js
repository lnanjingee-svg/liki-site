const body = document.body;
const toggle = document.querySelector(".lang-toggle");
const label = document.querySelector("[data-lang-label]");
const storedLanguage = localStorage.getItem("liki-language");

function setLanguage(language) {
  body.classList.toggle("lang-en", language === "en");
  body.classList.toggle("lang-zh", language !== "en");
  document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  if (label) label.textContent = language === "en" ? "中文" : "EN";
  localStorage.setItem("liki-language", language);
  document.querySelectorAll('[data-label-zh]').forEach(item => item.setAttribute('aria-label', language === 'en' ? item.dataset.labelEn : item.dataset.labelZh));

  document.querySelectorAll("[data-i18n-zh]").forEach((item) => {
    item.textContent = language === "en" ? item.dataset.i18nEn : item.dataset.i18nZh;
  });
}

setLanguage(storedLanguage === "en" ? "en" : "zh");
toggle?.addEventListener("click", () => {
  setLanguage(body.classList.contains("lang-en") ? "zh" : "en");
});

const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll("[data-swap-image]").forEach((card) => {
  const image = card.querySelector("img");
  const alternate = card.dataset.swapImage;
  if (!image || !alternate || !window.matchMedia("(hover: hover)").matches) return;
  const original = image.currentSrc || image.src;
  card.addEventListener("pointerenter", () => { image.src = alternate; });
  card.addEventListener("pointerleave", () => { image.src = original; });
});

const filters = document.querySelectorAll(".archive-filter");
const archiveCards = document.querySelectorAll(".archive-card");
const archiveCount = document.querySelector("[data-archive-count]");
filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const value = filter.dataset.filter;
    filters.forEach((item) => item.setAttribute("aria-pressed", String(item === filter)));
    let visible = 0;
    archiveCards.forEach((card) => {
      const show = value === "all" || card.dataset.category?.includes(value);
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });
    if (archiveCount) archiveCount.textContent = `${String(visible).padStart(2, "0")} / 04`;
  });
});

const gallery = document.querySelector("[data-gallery]");
if (gallery) {
  const strip = gallery.querySelector(".gallery-strip");
  const figures = [...strip.querySelectorAll("figure")];
  const progress = gallery.querySelector(".gallery-progress span");
  const current = gallery.querySelector("[data-gallery-current]");
  const total = gallery.querySelector("[data-gallery-total]");
  const prev = gallery.querySelector("[data-gallery-prev]");
  const next = gallery.querySelector("[data-gallery-next]");
  let activeIndex = 0;

  if (total) total.textContent = String(figures.length).padStart(2, "0");
  strip.tabIndex = 0;
  const thumbs = document.createElement('div');
  thumbs.className = 'gallery-thumbs';
  gallery.append(thumbs);
  figures.forEach((figure,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.labelZh = `查看图像 ${index+1}`;
    button.dataset.labelEn = `View image ${index+1}`;
    const thumbnail = figure.querySelector('img').cloneNode();
    thumbnail.alt = ''; button.append(thumbnail);
    button.addEventListener('click', () => strip.scrollTo({left:figure.offsetLeft-strip.offsetLeft,behavior:'smooth'}));
    thumbs.append(button);
    figure.tabIndex = 0;
    figure.setAttribute('role','button');
    figure.dataset.labelZh = `放大图像 ${index+1}`;
    figure.dataset.labelEn = `Enlarge image ${index+1}`;
    figure.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showLightbox(index);}});
  });

  figures.forEach((figure) => {
    const image = figure.querySelector("img");
    const setImageRatio = () => {
      if (!image.naturalWidth || !image.naturalHeight) return;
      const ratio = image.naturalWidth / image.naturalHeight;
      figure.style.setProperty("--image-ratio", String(ratio));
      figure.classList.toggle("is-ultra-wide", ratio >= 2.3);
    };
    if (image.complete) setImageRatio();
    else image.addEventListener("load", setImageRatio, { once: true });
  });

  function updateGallery() {
    const stripLeft = strip.getBoundingClientRect().left;
    activeIndex = figures.reduce((closest, figure, index) => {
      const candidate = Math.abs(figure.getBoundingClientRect().left - stripLeft);
      const closestDistance = Math.abs(figures[closest].getBoundingClientRect().left - stripLeft);
      return candidate < closestDistance ? index : closest;
    }, 0);
    if (current) current.textContent = String(activeIndex + 1).padStart(2, "0");
    [...thumbs.children].forEach((button,i)=>button.setAttribute('aria-current',String(i===activeIndex)));
    if (progress) progress.style.width = `${((activeIndex + 1) / figures.length) * 100}%`;
  }

  function moveGallery(direction) {
    const target = figures[Math.max(0, Math.min(figures.length - 1, activeIndex + direction))];
    target?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  }

  strip.addEventListener("scroll", updateGallery, { passive: true });
  strip.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX) && ((event.deltaY > 0 && strip.scrollLeft < strip.scrollWidth-strip.clientWidth-2) || (event.deltaY < 0 && strip.scrollLeft > 2))) {
      strip.scrollLeft += event.deltaY;
      event.preventDefault();
    }
  }, { passive: false });
  strip.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); moveGallery(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); moveGallery(-1); }
  });
  prev?.addEventListener("click", () => moveGallery(-1));
  next?.addEventListener("click", () => moveGallery(1));
  updateGallery();

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.hidden = true;
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.innerHTML = `<button class="lightbox-close" type="button" data-label-zh="关闭图像" data-label-en="Close image">×</button><button class="lightbox-zoom" type="button" data-label-zh="放大或还原" data-label-en="Zoom or fit" aria-pressed="false">+</button><button class="lightbox-nav lightbox-prev" type="button" data-label-zh="上一张" data-label-en="Previous image">←</button><div class="lightbox-stage"><img alt=""></div><button class="lightbox-nav lightbox-next" type="button" data-label-zh="下一张" data-label-en="Next image">→</button><p class="lightbox-caption"></p>`;
  document.body.append(lightbox);
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  const stage = lightbox.querySelector('.lightbox-stage');
  const zoom = lightbox.querySelector('.lightbox-zoom');
  let opener;
  let drag = null;
  function toggleZoom(){ const on=stage.classList.toggle('is-zoomed'); zoom.setAttribute('aria-pressed',String(on)); zoom.textContent=on?'−':'+'; }
  zoom.addEventListener('click',toggleZoom);
  lightboxImage.addEventListener('dblclick',toggleZoom);
  lightboxImage.draggable=false;
  stage.addEventListener('pointerdown',e=>{if(!stage.classList.contains('is-zoomed'))return;drag={x:e.clientX,y:e.clientY,left:stage.scrollLeft,top:stage.scrollTop};stage.setPointerCapture(e.pointerId);});
  stage.addEventListener('pointermove',e=>{if(drag){stage.scrollLeft=drag.left+drag.x-e.clientX;stage.scrollTop=drag.top+drag.y-e.clientY;}});
  stage.addEventListener('pointerup',()=>{drag=null;});
  stage.addEventListener('pointercancel',()=>{drag=null;});

  function showLightbox(index) {
    if(lightbox.hidden) opener=document.activeElement;
    stage.classList.remove('is-zoomed'); zoom.setAttribute('aria-pressed','false');zoom.textContent='+';
    body.classList.add('lightbox-open');
    activeIndex = (index + figures.length) % figures.length;
    const source = figures[activeIndex].querySelector("img");
    lightboxImage.src = source.currentSrc || source.src;
    lightboxImage.alt = source.alt;
    lightboxCaption.textContent = figures[activeIndex].querySelector("figcaption")?.textContent || "";
    lightbox.hidden = false;
    lightbox.querySelector(".lightbox-close").focus();
  }
  function closeLightbox() { lightbox.hidden = true; body.classList.remove('lightbox-open'); (opener?.matches('figure')?opener:figures[activeIndex]).focus(); }
  figures.forEach((figure, index) => figure.addEventListener("click", () => showLightbox(index)));
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showLightbox(activeIndex - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showLightbox(activeIndex + 1));
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if(event.key==='Tab'){const buttons=[...lightbox.querySelectorAll('button')];const i=buttons.indexOf(document.activeElement);event.preventDefault();buttons[(i+(event.shiftKey?-1:1)+buttons.length)%buttons.length].focus();}
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") showLightbox(activeIndex + 1);
    if (event.key === "ArrowLeft") showLightbox(activeIndex - 1);
  });
}

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const cursor = document.createElement("div");
  cursor.className = "site-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = "<span>LIKI</span>";
  document.body.append(cursor);
  body.classList.add('has-cursor');

  document.querySelectorAll(".story-card, .archive-card, .field-list a, .detail-nav a, .action-link, .outline-link").forEach((element) => {
    element.dataset.cursor = "OPEN";
  });
  document.querySelectorAll(".gallery-strip").forEach((element) => { element.dataset.cursor = "DRAG"; });
  document.querySelectorAll(".gallery-strip figure").forEach((element) => { element.dataset.cursor = "VIEW"; });
  document.querySelectorAll(".gallery-button").forEach((element) => { element.dataset.cursor = "MOVE"; });

  document.addEventListener("pointermove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
    cursor.classList.add("is-visible");
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-cursor]");
    cursor.querySelector("span").textContent = target?.dataset.cursor || "LIKI";
    cursor.classList.toggle("is-intense", Boolean(target));
  });
  document.addEventListener("pointerover", (event) => {
    const target = event.target.closest("[data-cursor]");
    cursor.querySelector("span").textContent = target?.dataset.cursor || "LIKI";
    cursor.classList.toggle("is-intense", Boolean(target));
  });
  document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
}

if (document.querySelector('.action-field')) import('./scene.js').catch(() => {});
const extraStyle = document.createElement('link');
extraStyle.rel = 'stylesheet';
extraStyle.href = new URL('field.css', document.currentScript.src).href;
document.head.append(extraStyle);
const translations = {'Year':'年份','Category':'媒介','Duration':'时长','Format':'形式','Born':'出生','Based':'常驻','Practice':'实践','Education':'教育','Contact':'联系','Performance video installation':'行为影像装置','Performance video':'行为影像','Three-channel video / installation':'三频影像 / 装置'};
document.querySelectorAll('dt, .project-meta dd').forEach(item=>{const en=item.textContent.trim();if(translations[en]){item.dataset.i18nEn=en;item.dataset.i18nZh=translations[en];}});
document.querySelectorAll('[aria-label="Previous image"], [aria-label="Next image"]').forEach(item=>{item.dataset.labelEn=item.getAttribute('aria-label');item.dataset.labelZh=item.dataset.labelEn==='Previous image'?'上一张':'下一张';});
setLanguage(body.classList.contains('lang-en')?'en':'zh');
