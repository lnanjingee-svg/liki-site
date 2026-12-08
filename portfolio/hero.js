const badges=[
 ['Adobe Illustrator',19,31,1.05,-12],['Adobe Photoshop',76,21,.86,10],
 ['Adobe Premiere Pro',88,48,.96,12],['剪映',77,74,.92,8],
 ['ChatGPT',15,57,1.12,-9],['Gemini',62,9,.82,8],
 ['LibTV',33,13,.77,-8],['Blender',27,80,1.05,-12],
 ['Cinema 4D',62,86,.83,13]
];
export function portraitHero(){
 return `<section class="portrait-hero view-enter" aria-labelledby="page-title">
  <div class="portrait-copy"><h1 id="page-title" class="portrait-signature"><img src="assets/hero/li-qi-mosaic.svg" alt="" width="425" height="213"><span>李琪</span></h1>
  <p class="portrait-byline"><span lang="en">Liki</span><span aria-hidden="true">·</span><span>作品集</span></p>
  <div class="portrait-links"><button class="portrait-works" type="button" data-jump="home-catalog">浏览作品</button></div></div>
  <div class="portrait-stage" aria-label="李琪的动漫形象和创作工具">
   <p class="portrait-thought"><img src="assets/hero/thought-lettering.svg" alt="视觉设计 · 品牌 IP · AIGC" width="250" height="29"></p>
   <div class="portrait-halo" aria-hidden="true"></div>
   <img class="portrait-person" src="assets/hero/front.webp" alt="李琪的 3D 动漫形象" fetchpriority="high" width="590" height="850" draggable="false">
   <ul class="portrait-badges" aria-label="我使用的创作工具">${badges.map(([name,x,y,scale,tilt],i)=>`<li style="--x:${x}%;--y:${y}%;--scale:${scale};--tilt:${tilt}deg;--delay:-${i*.63}s;--depth:${(scale-.62)*25}px" tabindex="0"><img alt="${name}" src="assets/hero/${String(i+1).padStart(2,'0')}.webp" width="180" height="180" draggable="false"><span aria-hidden="true">${name}</span></li>`).join('')}</ul>
  </div></section>`;
}
