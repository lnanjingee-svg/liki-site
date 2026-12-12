/** Narrative concepts supplied by Li Qi; stills are extracted from the actual films. */
const media = name => `assets/stories/${name}`;
const still = (id, frame, title, time, description) => ({src:media(`${id}-${frame}.webp`),title,time,description});

export const stories = [
  {
    id:'guanzhong-snow',title:'陕西关中麦田雪地跳舞',
    quote:'麦子睡了，雪替它做梦。',
    description:'陕西关中的冬日麦田，雪落满地。几个人在田野里起舞，身后是村庄，脚下是尚未被雪完全盖住的麦苗。',
    intent:'从家乡的土地和身体的动作出发，记录一种不需要舞台的快乐。没有正式演出，冬天的田野本身就是现场。',
    method:'以固定视点的一镜到底容纳人物动作与持续落雪，让身体、土地和天气共同形成节奏。',
    width:1280,height:720,
    stills:[still('guanzhong-snow',1,'冬日麦田','00:02','村庄、麦苗与雪中的舞者。'),still('guanzhong-snow',2,'身体与雪','00:05','不同的动作在同一个画面中发生。'),still('guanzhong-snow',3,'没有舞台','00:08','田野成为自然的表演现场。')]
  },
  {
    id:'red-coat-band',title:'东北雪地乐队 · 红大衣',
    poster:media('red-coat-band-cover.webp'),
    quote:'钢是冷的，琴是热的。',
    description:'大雪中的老工业城镇，高炉、管道和烟囱前，一群人用钢琴、手风琴、竹笛与舞蹈展开演出。低饱和画面里，红大衣保留着一点暖意。',
    intent:'以《钢的琴》为情绪参照，把工业空间的冷峻与人的浪漫并置。红色承担情绪，而不只是装饰。',
    method:'固定机位、一镜到底，以人物之间的动作关系和克制的色彩对比组织画面。',
    width:1280,height:720,
    stills:[still('red-coat-band',1,'钢厂前的演出','00:02','乐器、舞者与厂区同处一个空间。'),still('red-coat-band',2,'红色的温度','00:05','红大衣与冷灰环境形成对照。'),still('red-coat-band',3,'雪里的节奏','00:08','人物动作在固定机位中交织。')]
  },
  {
    id:'crossing',title:'他只是想过马路',
    duration:'约 10 秒',seconds:239/24,
    note:'个人剧情影像练习。网页仅展示视频模型生成片段，片头参考画面已省略；原文件保留。',
    quote:'他只是想过马路。',
    description:'复古北美街头，密集车流穿过城市。一个小小的人影站在车流之间，等待着过街的空隙。',
    intent:'用一个日常动作表现城市尺度下人的处境。车流始终向前，想过马路的人却被留在中间。',
    method:'以大全景和人物与车辆的尺度关系表达城市压力。',
    width:1344,height:608,
    stills:[still('crossing',1,'城市的尺度','00:04','街道与车辆构成密集的环境。'),still('crossing',2,'过街的人','00:06','人物在车流中等待。'),still('crossing',3,'路的另一边','00:08','一个简单的动作成为短片的中心。')]
  },
  {
    id:'last-note',title:'最后一个音符',
    quote:'最后一个音落下，雪继续下。',
    description:'东北老工业城镇的大雪中，一台旧钢琴放在钢厂前。一个人弹琴，随后起身离开，钢琴与雪留在原地。',
    intent:'把告别写成一个安静的动作：声音结束，人走远，环境继续。空琴和脚印承接人物离开后的余韵。',
    method:'用全景、人物与琴键细节以及离场后的空镜组织叙事，保留环境与声音的空间。',
    width:1280,height:720,
    stills:[still('last-note',1,'钢琴与厂房','00:01','工业空间中的一台旧钢琴。'),still('last-note',2,'离开之前','00:05','人物与钢琴构成告别的线索。'),still('last-note',3,'雪继续下','00:09','离场后的环境延续情绪。')]
  },
  {
    id:'snow-mountain',title:'高海拔登山 · 暴风雪',
    quote:'山不说话，人往前走。',
    description:'蓝调时刻的雪山，一名戴头灯、背着大包的登山者在风雪中前行。摄影机从近处绕到身后，逐渐拉开人与山的距离。',
    intent:'渺小和坚持可以同时存在。镜头越远，人物越小，头灯留下的一点光却仍然可见。',
    method:'弧线环绕接后撤的一镜到底，从人物近景转向环境远景，以尺度变化延展情绪。',
    width:1376,height:576,
    stills:[still('snow-mountain',1,'一盏头灯','00:02','近处的人物与风雪。'),still('snow-mountain',2,'走入山间','00:05','视点逐渐绕至人物后方。'),still('snow-mountain',3,'人在远处','00:08','雪山的尺度慢慢显现。')]
  },
  {
    id:'birthday-new-york',title:'生日 POV · 1986 年纽约',
    quote:'1986 年的秋天，陌生人祝我生日快乐。',
    description:'设定在 1986 年纽约的秋日下午。红砖公寓、复古店铺与落叶之间，路人迎面走来，送上生日祝福。镜头就是被祝福者的眼睛。',
    intent:'把生日愿望放进一个无法亲历的年代。第一人称让观看者走进画面，短暂接住陌生人的善意。',
    method:'以第一人称的一镜到底组织迎面互动，使用暖色秋光与街道细节建立年代想象。',
    width:1376,height:576,
    stills:[still('birthday-new-york',1,'秋日街头','00:02','街景和路人建立年代氛围。'),still('birthday-new-york',2,'迎面的祝福','00:05','视线与人物产生直接交流。'),still('birthday-new-york',3,'共同过一个生日','00:08','第一人称邀请观看者进入故事。')]
  },
  {
    id:'tilted-world',title:'动态荷兰角 · 白笑脸面具',
    quote:'世界歪了，他还在笑。',
    description:'破损神像之间，一个身穿黑大衣、戴白色笑脸面具与尖刺光环的人注视镜头。摄影机推进，同时缓缓旋转，环境一点点倾斜。',
    intent:'把失衡从一个构图变成正在发生的过程。夸张的笑脸与破损的神像并置，留下镇定与麻木之间的疑问。',
    method:'一镜到底，推进与绕光轴旋转同时发生，用动态荷兰角改变观看者的重心。',
    width:1376,height:576,
    stills:[still('tilted-world',1,'站立的人','00:02','面具、黑大衣与残损神像。'),still('tilted-world',2,'缓慢倾斜','00:05','视线在靠近中逐渐失衡。'),still('tilted-world',3,'世界歪了','00:08','画面旋转放大笑脸的陌生感。')]
  },
  {
    id:'sand-ridge',title:'沙脊 · 塔克拉玛干',
    quote:'沙漠没有路，脚印就是路。',
    description:'设定在塔克拉玛干沙漠的黄昏。一名蒙着头巾的人牵着驮有行李的骆驼，沿沙脊前行。镜头从侧面绕到身后，再慢慢后撤。',
    intent:'与雪山短片构成一组冷暖对照。在辽阔环境里，人依然用脚步留下自己的尺度。',
    method:'侧跟、弧线转向与后撤连成一个长镜头，用近处的面部和远处的沙海建立层次。',
    width:1344,height:576,
    stills:[still('sand-ridge',1,'风沙中的面孔','00:02','头巾与人物的近距离细节。'),still('sand-ridge',2,'沿着沙脊','00:05','人与骆驼向前行走。'),still('sand-ridge',3,'沙海里的剪影','00:08','视点拉开，显现环境的辽阔。')]
  },
  {
    id:'shijiazhuang-mv',title:'杀死那个石家庄人',format:'手绘风格音乐 MV',medium:'代码动画 / 手绘风格 MV',
    description:'以万能青年旅店的同名歌曲为音乐线索，将厂房、铁轨、街道和青年组织为一座工业城市的手绘风格影像。',
    intent:'用略带歪斜的线条与变化的建筑表达摇晃的生活，让人物的日常与城市的时代记忆相互映照。',
    method:'通过代码绘制场景、人物和字形，以音乐频段与音量变化驱动画面，并编排全曲的场景切换与视觉节奏。全片以代码动画完成。',
    note:'个人音乐影像练习，非官方 MV。音乐：万能青年旅店《杀死那个石家庄人》。人物与部分情节为虚构，画面为代码绘制的手绘风格动画。',
    width:1280,height:720,duration:'5 分 44 秒',seconds:344.253,
    stills:[still('shijiazhuang-mv',1,'城市与日常','00:45','手绘风格的工业城市叙事。'),still('shijiazhuang-mv',2,'街道与青年','01:55','场景、人物与原曲节奏相互回应。'),still('shijiazhuang-mv',3,'建筑与回声','04:25','代码绘制的场景与图形变化。')]
  }
].map(story => ({
  category:'ai-story',format:'AI 剧情短片',medium:'生成式剧情影像',
  duration:'10 秒',seconds:10,frameRate:'24 fps',practice:true,audioLabel:'含音轨',
  note:'个人剧情影像练习。画面由视频模型生成，非实地拍摄；地点与年代为创作设定。',
  ...story,
  resolution:`${story.width} × ${story.height}`,
  video:media(`${story.id}.mp4`),
  poster:story.poster||media(`${story.id}-2.webp`)
}));

export const getStory = id => stories.find(story => story.id === id);
