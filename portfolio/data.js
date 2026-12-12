const old = name => `assets/${name}`;
const art = name => `assets/archive/${name}.webp`;
const image = (src, caption) => ({src, caption});
const page = (title, description, ...images) => ({title, description, images});
const chapter = (id, title, subtitle, pages) => ({id, title, subtitle, pages});
export const categories = [
 {id:'ip-brand',number:'01',title:'IP 与品牌应用',en:'CHARACTERS & BRAND',color:'#d2c1ed',count:'02',cover:art('ip-v3-main'),second:art('gift-bag1'),type:'characters',description:'从一个角色出发，让形象走进不同的日常载体。'},
 {id:'aigc',number:'02',title:'AIGC 视觉',en:'VISUAL DESIGN',color:'#deedab',count:'03',cover:old('wallpaper.webp'),type:'wallpaper',description:'系列壁纸、短剧视觉资产与平面传播设计。'},
 {id:'aigc-film',number:'03',title:'AIGC 广告片',en:'PRODUCT FILMS',color:'#f5c5a5',count:'04',cover:old('tvc/xiaomi-su7-frame-2.webp'),type:'film',description:'四支产品广告影像，均为个人练习，非品牌官方广告。'},
 {id:'ai-story',number:'04',title:'AI 剧情片',en:'NARRATIVE FILMS',color:'#b8c9ed',count:'09',cover:old('stories/red-coat-band-cover.webp'),type:'story',description:'八支生成式剧情短片与一支手绘风格 MV，均为个人创作练习。'},
 {id:'interaction',number:'05',title:'交互体验',en:'INTERACTIVE WORK',color:'#bdd6e0',count:'02',cover:old('interaction/christmas-cover.webp'),type:'interaction',description:'纸飞机毕业晚会与冬夜来信圣诞互动作品。'}
];
export const projects = [
 {id:'hospital-ip',category:'ip-brand',number:'01',title:'医院 IP 形象设计',short:'医院 IP 形象设计',en:'CHARACTER DESIGN',cover:art('ip-v3-main'),second:art('ip-v1-main'),stage:'形象提案 / 方案探索',color:'#d2c1ed',contain:true,
 intro:'以长臂猿为形象起点，将亲切的角色语言延展到医疗形象与地方文化主题。',role:'IP 形象、造型与配色、动作延展及效果展示',note:'匿名客户项目 · 多个方案展示，材质图为效果示意。',chapters:[
 chapter('identity','形象方案','从医疗形象到文化换装',[
 page('方案一 · 海岛医伴','海浪式冠毛、长臂与白大褂，连接动物特征与医疗职业形象。',image(art('ip-v1-main'),'医疗形象方案一 · 彩稿'),image(art('ip-v1-line'),'同方案线稿')),
 page('方案二 · 温和的守护者','爱心脸区、暖棕毛发与蓝白服饰形成亲和的角色气质。',image(art('ip-v2-main'),'医疗形象方案二 · 彩稿'),image(art('ip-v2-line'),'同方案线稿')),
 page('方案三 · 海岛来客','以海岛服装与配饰探索角色在地方文化中的表达。',image(art('ip-v3-main'),'海南岛服主题 · 方案三')),
 page('方案四 · 黎锦同伴','以黎锦几何纹样为启发的再设计，形成男女角色的视觉呼应。',image(art('ip-v4-pair'),'文化换装探索 · 方案四')),
 page('方案五 · 渔港伙伴','用草帽、服饰和纹样组织渔港生活的角色印象。',image(art('ip-v5-boy'),'男角色方案'),image(art('ip-v5-girl'),'女角色方案')),
 page('方案六 · 海岛书生','东坡文化启发的古风设计，葫芦作为创作配饰。',image(art('ip-v6-main'),'古风文化换装 · 方案六'))]),
 chapter('form-color','造型与配色','轮廓、面部与服饰的组织',[
 page('长臂与圆润比例','用大头、短腿和长臂建立轮廓识别，通过面部色块组织表情。',image(art('ip-v1-line'),'方案一造型线稿'),image(art('ip-v1-main'),'蓝白与炭灰的配色关系')),
 page('暖色与医疗蓝','暖棕与蜜桃色承担亲和感，白色与蓝色明确职业服饰。颜色为方案屏幕参考。',image(art('ip-v2-line'),'方案二造型线稿'),image(art('ip-v2-main'),'暖棕与蓝白的配色关系')),
 page('纹样与服饰层次','在角色轮廓上，用服饰、饰边和几何纹样建立文化换装的层次。',image(art('ip-v4-line'),'服饰与角色线稿'),image(art('ip-v4-pair'),'同主题角色配色'))]),
 chapter('movement','动态延展','姿态如何表达角色性格',[
 page('挥手与点赞','以开放的手势表达欢迎与回应。此处展示静态动作设计稿。',image(art('ip-v1-wave'),'方案一 · 挥手姿态'),image(art('ip-v1-action'),'方案一 · 点赞姿态')),
 page('挥手与听诊','在原有形象基础上延展医疗情境中的动作。',image(art('ip-v2-wave'),'方案二 · 挥手姿态'),image(art('ip-v2-action'),'方案二 · 听诊姿态')),
 page('文化主题中的招呼','保持基础角色特征，用服饰与动作共同表达角色状态。',image(art('ip-v3-main'),'站立姿态'),image(art('ip-v3-wave'),'挥手姿态'))]),
 chapter('material','材质应用','毛绒与塑胶的效果探索',[
 page('医疗形象 · 材质对照','同一角色的毛绒与塑胶效果示意，不代表生产样品。',image(art('ip-v1-plush'),'方案一 · 毛绒效果示意'),image(art('ip-v1-pvc'),'方案一 · 塑胶效果示意')),
 page('守护者 · 材质对照','观察柔软表面与光滑表面对角色气质的影响。',image(art('ip-v2-plush'),'方案二 · 毛绒效果示意'),image(art('ip-v2-pvc'),'方案二 · 塑胶效果示意')),
 page('海岛来客 · 材质对照','文化服装在不同材质中的呈现探索。',image(art('ip-v3-plush'),'方案三 · 毛绒效果示意'),image(art('ip-v3-pvc'),'方案三 · 塑胶效果示意')),
 page('文化系列 · 应用切片','不同文化主题的挂件效果探索，材质和工艺需在打样中确认。',image(art('ip-v4-girl-plush'),'黎锦主题 · 毛绒示意'),image(art('ip-v5-girl-pvc'),'渔港主题 · 塑胶示意')),
 page('海岛书生 · 材质对照','以相同站姿比较柔软与光滑材质的视觉效果。',image(art('ip-v6-plush'),'方案六 · 毛绒效果示意'),image(art('ip-v6-pvc'),'方案六 · 塑胶效果示意'))])]},
 {id:'newyear-gifts',category:'ip-brand',number:'02',title:'新年 IP 文创与包装',short:'新年 IP 文创与包装',en:'GIFTS & PACKAGING',cover:art('gift-bag1'),second:art('gift-charm2'),stage:'文创与包装 / 提案展示',color:'#e5e9b6',contain:true,
 intro:'围绕新年主题，将羊形象延展到包袋、挂件与礼品包装，让角色成为可以携带的日常物件。',role:'IP 与羊包、吉祥物挂件、文创包装设计及效果图',note:'匿名企业项目 · 候选方案展示，效果图不代表已量产。',chapters:[
 chapter('identity','核心形象','角色特征与视觉元素',[
 page('方案一 · 有点慵懒的羊','以修长面部、垂耳和蓬松身体建立性格，围巾与电影胶片元素提供主题线索。',image(art('gift-bag1-flat'),'羊形包袋 · 平面方案一'),image(art('gift-bag1-line'),'方案一造型线稿')),
 page('方案二 · 圆润的同伴','以更圆润的轮廓探索另一种角色气质，两款作为不同候选方向展示。',image(art('gift-bag2-flat'),'羊形包袋 · 平面方案二'),image(art('gift-bag2-line'),'方案二造型线稿')),
 page('挂件角色的表情','用表情、服饰与身体比例区分挂件角色的性格。',image(art('gift-charm1-flat'),'挂件方案一 · 平面彩稿'),image(art('gift-charm2-flat'),'挂件方案二 · 平面彩稿'))]),
 chapter('bags','羊包','让角色成为可携带的物件',[
 page('羊形包袋 · 方案一','以角色身体组织袋体、提手与装饰，展示毛绒材质意向。此图为效果示意。',image(art('gift-bag1'),'方案一 · 毛绒包袋效果示意')),
 page('羊形包袋 · 方案二','比较另一种角色轮廓与包袋表达，未据效果图推断容量与生产规格。',image(art('gift-bag2'),'方案二 · 毛绒包袋效果示意')),
 page('从平面到材质','对照平面造型和材质效果，观察表情、轮廓与配饰的延续。',image(art('gift-bag1-flat'),'平面设计稿'),image(art('gift-bag1'),'材质效果示意'))]),
 chapter('charms','挂件','把角色缩成日常陪伴',[
 page('挂件方案一','展示服饰与表情在毛绒挂件中的效果。效果图与平面稿的服饰差异按原图保留。',image(art('gift-charm1'),'挂件方案一 · 效果示意'),image(art('gift-charm1-line'),'形象线稿')),
 page('挂件方案二','围绕同一新年主题，以另一种角色与配色组织挂件。',image(art('gift-charm2'),'挂件方案二 · 效果示意'),image(art('gift-charm2-flat'),'平面形象稿'))]),
 chapter('packaging','包装与红包','色彩、字体与产品应用',[
 page('包装方向 A · 图形与层次','围绕不同礼品组织系列包装。客户字样已在展示副本中隐去。',image(art('gift-pack2-cheese-left'),'羊奶酪包装提案'),image(art('gift-pack2-tea-left'),'茶礼包装提案')),
 page('包装方向 B · 鲜明色块','用高辨识度配色与大字号探索系列识别。',image(art('gift-pack3-cheese-left'),'食品包装提案'),image(art('gift-pack3-tea-left'),'茶礼包装提案')),
 page('包装方向 B · 灯具应用','以橙粉色延展到水晶灯与无线充电器礼盒。',image(art('gift-pack3-lamp-left'),'灯具礼盒效果示意')),
 page('包装方向 C · 另一种配色','同一产品组合下的候选包装表达。',image(art('gift-pack4-cheese'),'食品包装候选方案'),image(art('gift-pack4-tea-left'),'茶礼候选方案')),
 page('包装方向 D · 另一种编排','比较不同配色和编排在产品上的呈现。',image(art('gift-pack5-cheese-left'),'食品包装候选方案'),image(art('gift-pack5-tea-left'),'茶礼候选方案')),
 page('红包 · 灯火迎新与岁岁红火','围绕节日主题的两款纸品应用，保留原有插画与构图。',image(art('gift-red-lantern'),'灯火迎新 · 红包设计'),image(art('gift-red-harvest'),'岁岁红火 · 红包设计'))])]},
 {id:'wallpaper',category:'aigc',number:'03',title:'系列壁纸与视觉内容',short:'系列壁纸与视觉内容',en:'WALLPAPER SERIES',cover:old('wallpaper.webp'),stage:'独立创作 / 内容运营',color:'#d2c1ed',
 intro:'以夏日静物、自然光与轻松的手写风格标注，创作适用于日常屏幕的系列壁纸。',role:'视觉创作、图片筛选修改、画幅适配与独立运营',note:'GPT 指令迭代与 Photoshop 辅助修改；标注由 AI 指令迭代完成。',chapters:[
 chapter('image','画面与光影','材质与构图的基础',[page('夏日的一小块生活','先从静物、自然光和材质关系建立生活气氛。',image(old('wallpaper-clean.webp'),'纯画面版本'))]),
 chapter('series','系列表达','不同配色下的生活主题',[page('Summer · 日常里的小确幸','以果蔬、透明水瓶和织物组织夏日静物。',image(old('wallpaper.webp'),'手机竖屏壁纸')),page('Retro Breeze · 复古色彩','调整色调与标注，延展系列气质。',image(old('wallpaper-retro.webp'),'复古主题壁纸')),page('Lemon Fizz · 清凉主题','以清凉色彩与细节表达另一种夏日情绪。',image(old('wallpaper-lemon.webp'),'清凉主题壁纸'))]),
 chapter('application','发布与使用','从画面走向日常屏幕',[page('内容发布与反馈','独立运营壁纸账号，发布系列内容并开展付费销售，根据用户对主题与画幅的反馈调整内容。',image(old('wallpaper.webp'),'系列壁纸 · 使用画幅展示'),image(old('wallpaper-clean.webp'),'纯画面版本'))])]},
 {id:'drama',category:'aigc',number:'04',title:'AI 短剧视觉资产',short:'AI 短剧视觉资产',en:'SCENES & PROPS',cover:old('drama.webp'),stage:'2026.04—06 / 视觉资产',color:'#c5d2c3',
 intro:'将剧本的时代、空间与镜头需求转化为视觉资产，为后续视频制作提供场景和道具参照。',role:'需求拆解、场景与道具生成、审图及反馈修改',note:'展示场景与道具资产，不宣称独立完成整部短剧。',chapters:[
 chapter('scene','场景设定','空间、天气与建筑关系',[page('海上孤岛监狱','围绕孤岛、建筑与天气组织环境全景。',image(old('drama.webp'),'环境全景资产')),page('古城门','以建筑形制与空间尺度组织另一类剧本场景。',image(old('drama-city.webp'),'古城门场景资产'))]),
 chapter('continuity','同组环境','连接不同镜头的视觉线索',[page('监狱与放风区','调整建筑语言、天气与冷灰基调，建立同组环境的视觉联系。',image(old('drama.webp'),'孤岛监狱全景'),image(old('drama-yard.webp'),'同组放风区'))]),
 chapter('prop','道具参照','具体物件的多角度展示',[page('铜香炉','多角度图用于后续制作参照，局部结构与纹样仍需按镜头核对。',image(old('drama-prop.webp'),'铜香炉多角度视觉资产'))])]},
 {id:'newyear',category:'aigc',number:'05',title:'蛇年节日传播视觉',short:'蛇年节日传播视觉',en:'GRAPHIC DESIGN',cover:old('new-year.webp'),stage:'2025 / 平面传播设计',color:'#f4c9a6',
 intro:'以蛇形图形、网点纹理与字体编排，完成蛇年新年传播视觉。',role:'概念、蛇形图形、字体编排、配色与头图适配',note:'平面设计作品，已用于微信公众号新年内容。',chapters:[
 chapter('visual','完整主视觉','图形、字体与纹理的组合',[page('蛇年新年视觉','橙红建立节日底色，荧光绿突出生肖图形，黑白稳定信息层级。',image(old('new-year.webp'),'完整横向主视觉'))]),
 chapter('language','视觉语言','连续曲线与数字媒介感',[page('图形与编排','流动蛇形、像素化中英文字体与网点纹理，构成画面的视觉节奏。',image(old('new-year.webp'),'原有作品：图形、文字与网点关系'))]),
 chapter('application','传播应用','适配横向头图',[page('公众号新年内容','作品于 2025 年 1 月 29 日用于公众号新年专题与头图。',image(old('new-year.webp'),'文章头图设计'))])]},
 {id:'plane',category:'interaction',number:'06',title:'纸飞机毕业晚会交互',short:'纸飞机毕业晚会交互',en:'PAPER PLANE',cover:old('plane-poster.jpg'),stage:'真实晚会应用 / 体验设计',color:'#bdd4db',
 intro:'从投出纸飞机的动作出发，把数字飞行、星光与祝福组织成一段共同完成的告别。',role:'交互概念、视觉效果、体验流程与 AI 辅助实现',note:'视频为项目演示录屏，不标为晚会现场录像。',chapters:[
 chapter('experience','体验叙事','从一个动作到共同记忆',[page('投掷 → 飞行 → 星光 → 祝福','用熟悉的纸飞机连接实体动作与屏幕反馈，把参与者的动作变成体验的一部分。',image(old('plane-poster.jpg'),'数字粒子纸飞机视觉'))]),
 chapter('demo','观看演示','21 秒项目演示录屏',[{title:'把祝福放飞',description:'点击播放，观看数字粒子与纸飞机的视觉演示，默认不自动播放。',video:old('paper-plane.mp4'),poster:old('plane-poster.jpg')}]),
 chapter('delivery','现场应用','让创意进入实际场景',[page('真实小学毕业晚会应用','主导概念与视觉，通过 AI 辅助实现及调整网页。作品已在真实小学毕业晚会使用，此处为数字视觉展示。',image(old('plane-poster.jpg'),'交互作品的数字画面'))])]}
 ,{id:'christmas',category:'interaction',number:'07',title:'冬夜来信 · 圣诞互动',short:'冬夜来信 · 圣诞互动',en:'WINTER LETTER',cover:old('interaction/christmas-cover.webp'),stage:'个人交互练习',color:'#c7d4d4',
 intro:'以流星雨、点灯与圣诞树为开场，通过蝴蝶、礼盒与祝福卡组织一段可参与的冬夜体验。',role:'交互构思与体验反馈，AI 辅助网页实现',note:'个人交互练习。录屏为作品操作演示，网页副本已裁去摄像头小窗。',demoURL:'https://liqistudio.art/winter-letter/',chapters:[
 chapter('experience','体验设计','从引导星到圣诞祝福',[
 page('点亮冬夜','点击引导星进入流星雨，再通过拉绳点灯，呈现圣诞树与礼物场景。',image(old('interaction/christmas-cover.webp'),'圣诞树与冬夜场景 · 真实录屏画面'))]),
 chapter('demo','交互演示','观看完整操作录屏',[
 {title:'冬夜来信 · 作品演示',description:'观看点灯、选取礼物与展开祝福的操作录屏。实际交互作品也保留独立体验入口。',video:'https://liqistudio.art/portfolio/assets/interaction/christmas-demo.mp4',poster:old('interaction/christmas-cover.webp'),videoLabel:'冬夜来信圣诞交互作品演示录屏'}]),
 chapter('gifts','礼物与反馈','在操作中展开祝福',[
 page('礼盒与祝福卡','通过蝴蝶的停留选择礼物，礼盒来到面前后再展开祝福；支持鼠标操作与可选手势体验。',image(old('interaction/christmas-gift.webp'),'礼物选取与展开 · 真实录屏画面'),image(old('interaction/christmas-tree.webp'),'圣诞树、极光与礼物 · 真实录屏画面'))])]}
];
export const getProject = id => projects.find(project => project.id === id);
export const getCategory = id => categories.find(category => category.id === id);
