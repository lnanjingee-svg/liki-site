/** Published films use real footage and explicitly separate human and AI contributions. */
export const films = [{
  id: 'watch-ultra',
  title: 'Apple Watch Ultra',
  format: 'TVC 广告片',
  medium: 'AI 辅助 3D 产品影像',
  description: '从结构拆解、表壳细节到完整产品，以三维影像呈现手表的结构与材质。',
  myRole: '提出创作意见、反馈修改，并为成片添加 BGM。',
  aiRole: 'Codex 执行 Blender 建模与渲染。',
  workflow: 'Codex / Blender / 背景音乐添加',
  duration: '22 秒',
  resolution: '1080 × 1920',
  frameRate: '30 fps',
  aspect: '9:16',
  width: 1080,
  height: 1920,
  practice: true,
  video: 'assets/tvc/watch-ultra-tvc.mp4',
  poster: 'assets/tvc/watch-ultra-frame-6.webp',
  note: '个人练习，非品牌官方广告。品牌与产品名称仅用于说明创作对象。',
  stills: [
    {src: 'assets/tvc/watch-ultra-frame-2.webp', title: '结构展开', time: '00:04', description: '表壳、屏幕与内部结构的分层呈现。'},
    {src: 'assets/tvc/watch-ultra-frame-4.webp', title: '表壳细节', time: '00:12', description: '近距离呈现金属表壳与产品背面。'},
    {src: 'assets/tvc/watch-ultra-frame-6.webp', title: '完整形态', time: '00:20', description: '表盘、表壳与表带组合后的产品形象。'}
  ]
}, {
  id: 'xiaomi-su7', title: '小米 SU7', format: '汽车广告片练习', medium: '产品影像练习',
  description: '以行驶中的车身、灯组与夜景镜头，进行汽车产品影像练习。',
  duration: '60 秒', resolution: '1280 × 720', frameRate: '30 fps', aspect: '16:9', width: 1280, height: 720, practice: true,
  video: 'assets/tvc/xiaomi-su7.mp4', poster: 'assets/tvc/xiaomi-su7-frame-2.webp',
  note: '个人练习，非品牌官方广告。品牌与产品名称仅用于说明创作对象。',
  stills: [
    {src:'assets/tvc/xiaomi-su7-frame-1.webp',title:'灯组细节',time:'00:12',description:'灯光与车身表面的近景。'},
    {src:'assets/tvc/xiaomi-su7-frame-2.webp',title:'行驶镜头',time:'00:33',description:'夕照环境中的汽车侧面。'},
    {src:'assets/tvc/xiaomi-su7-frame-3.webp',title:'夜景呈现',time:'00:49',description:'夜色中的车身、车轮与灯光。'}
  ]
}, {
  id: 'nike-running', title: 'Nike 跑鞋', format: '运动产品广告片练习', medium: '产品影像练习',
  description: '围绕鞋面材质、鞋底细节与跑步场景，展开运动产品影像练习。',
  duration: '30 秒', resolution: '1280 × 720', frameRate: '30 fps', aspect: '16:9', width: 1280, height: 720, practice: true,
  video: 'assets/tvc/nike-running.mp4', poster: 'assets/tvc/nike-running-frame-2.webp',
  note: '个人练习，非品牌官方广告。品牌与产品名称仅用于说明创作对象。',
  stills: [
    {src:'assets/tvc/nike-running-frame-1.webp',title:'鞋面材质',time:'00:06',description:'鞋面织物与标识的近景。'},
    {src:'assets/tvc/nike-running-frame-2.webp',title:'触地瞬间',time:'00:16',description:'鞋底与地面的接触画面。'},
    {src:'assets/tvc/nike-running-frame-3.webp',title:'跑步场景',time:'00:24',description:'树荫与光线中的运动场景。'}
  ]
}, {
  id: 'iphone-duo', title: 'iPhone Duo', format: '概念产品广告片练习', medium: '概念影像练习',
  description: '以双屏与折叠形态为对象的概念产品影像练习。片中的 iPhone Duo 为创作概念。',
  duration: '30 秒', resolution: '1210 × 672', frameRate: '30 fps', aspect: '1210:672', width: 1210, height: 672, practice: true,
  video: 'assets/tvc/iphone-duo.mp4', poster: 'assets/tvc/iphone-duo-frame-2.webp',
  note: '个人概念练习，非品牌官方广告或产品发布。',
  stills: [
    {src:'assets/tvc/iphone-duo-frame-1.webp',title:'结构细节',time:'00:06',description:'连接结构与机身细节。'},
    {src:'assets/tvc/iphone-duo-frame-2.webp',title:'双屏形态',time:'00:16',description:'展开状态下的屏幕组合。'},
    {src:'assets/tvc/iphone-duo-frame-3.webp',title:'形态对照',time:'00:24',description:'闭合与展开状态的并置。'}
  ]
}];

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function filmArticle(film) {
  return `<article class="film-feature ${film.height>film.width?'is-portrait':'is-landscape'}" id="film-${escape(film.id)}" style="--film-ratio:${film.width}/${film.height}">
    <div class="film-feature-grid">
      <div class="film-screen-column">
        <div class="film-player-shell">
          <video class="film-player" controls playsinline preload="none" width="${film.width}" height="${film.height}" poster="${escape(film.poster)}" aria-label="${escape(film.title)} 广告片个人练习，含音轨">
            <source src="${escape(film.video)}" type="video/mp4">
            <a href="${escape(film.video)}">下载影片观看副本</a>
          </video>
          <p class="film-media-error" role="status" hidden>影片暂时未能加载，请尝试下方的下载入口。</p>
        </div>
        <div class="film-playback-note"><span>含背景音乐</span><a href="${escape(film.video)}" download>下载观看副本</a></div>
      </div>
      <div class="film-copy">
        <p class="film-practice">个人练习 · 非品牌官方广告</p>
        <h2>作品说明</h2>
        <p class="film-format">${escape(film.medium)}</p>
        <p class="film-description">${escape(film.description)}</p>
        ${film.myRole?`<dl class="film-credits">
          <div><dt>我的工作</dt><dd>${escape(film.myRole)}</dd></div>
          <div><dt>AI 辅助制作</dt><dd>${escape(film.aiRole)}</dd></div>
        </dl>`:''}
        <ul class="film-specs" aria-label="网页播放版本信息"><li>${escape(film.duration)}</li><li>${escape(film.resolution)}</li><li>${escape(film.frameRate)}</li></ul>
        <p class="film-disclosure">${escape(film.note)}</p>
      </div>
    </div>
    <section class="film-stills" aria-labelledby="film-stills-${escape(film.id)}">
      <div class="film-section-heading"><h3 id="film-stills-${escape(film.id)}">影片画面</h3><p>从成片中提取的真实画面</p></div>
      <div class="film-stills-grid">${film.stills.map(still => `<figure><div class="film-still-image"><img src="${escape(still.src)}" alt="${escape(film.title + ' · ' + still.title)}" width="${film.height>film.width?720:960}" height="${Math.round((film.height>film.width?720:960)*film.height/film.width)}" loading="lazy" decoding="async"></div><figcaption><div><strong>${escape(still.title)}</strong><span>${escape(still.time)}</span></div><p>${escape(still.description)}</p></figcaption></figure>`).join('')}</div>
    </section>
  </article>`;
}

export function filmsPage(film) {
  return `<section class="films-layout view-enter" aria-labelledby="page-title">
    <header class="film-masthead"><div><p class="film-eyebrow">AIGC 广告片 / 个人练习</p><h1 id="page-title">${escape(film.title)}</h1></div><p class="film-header-note">${escape(film.format)}<br><span>非品牌官方广告</span></p></header>
    ${filmArticle(film)}
    <footer class="film-end"><div><p class="film-eyebrow">作品浏览</p><h2>其他广告片练习</h2></div><div><a class="film-button" href="#/category/aigc-film">返回广告片列表</a><a href="#/contact">联系我</a></div></footer>
  </section>`;
}

export const getFilm = id => films.find(film => film.id === id);
