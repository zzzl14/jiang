(function(){
'use strict';

// ============================================================
// DATA: 10 locations (冬5 + 夏5)
// ============================================================
const locations=[
  // --- WINTER ---
  {
    id:0,zh:'阿勒泰',en:'Altay',season:'冬',bg:'./photos/阿勒泰1.jpg',coords:'47°50\'N 88°08\'E',
    intro:'阿勒泰被国际滑雪界公认为"人类滑雪起源地"——敦德布拉克洞穴中的岩画记录了距今一万两千年前的滑雪狩猎场景。阿勒泰地区拥有国内少见的天然粉雪，雪质干爽如面粉。冬天的克兰河谷被厚雪覆盖，河岸的石头被积雪塑造成圆润的"雪蘑菇"——这是极寒地区独有的自然奇观。',
    diary:'2026.01.15  晴  −28°C\n早上六点就醒了，窗外是零下二十八度的阿勒泰。坐上缆车，城市在脚下越来越小。到了山顶，阳光刚好越过东边的山脊，整片雪原被照得闪闪发光。我深吸一口冷冽的空气，踩着单板滑下去——风声在耳边呼啸，那一瞬间，世界只剩下速度和自由。',
    photos:['阿勒泰1','阿勒泰2','阿勒泰3']
  },
  {
    id:1,zh:'禾木',en:'Hemu',season:'冬',bg:'./photos/禾木1.jpg',coords:'48°34\'N 87°26\'E',
    intro:'禾木村是中国最美的图瓦人村落之一，位于喀纳斯湖畔的山谷中。村里的木屋全部由原木搭建，斜尖顶的设计是为了让大雪自然滑落。禾木的日出被誉为中国最美日出——第一缕阳光越过山脊，穿透河谷中升腾的晨雾，金色的光线像聚光灯一样打在木屋群上。',
    diary:'2026.01.18  晴  −32°C\n手指冻得几乎按不下快门。睫毛结了冰，呼出的气在围巾上凝成了霜。几百个人挤在观景台上，安静得就像在教堂里等待某种仪式。然后光来了——金色的光穿透雾气，像聚光灯一样打在木屋群上。我按下快门，知道这一刻永远不会重来。',
    photos:['禾木1','禾木2','禾木3','禾木4','禾木5','禾木6','禾木7']
  },
  {
    id:2,zh:'喀纳斯',en:'Kanas',season:'冬',bg:'./photos/喀纳斯1.jpg',coords:'48°41\'N 87°02\'E',
    intro:'喀纳斯湖是中国最深的冰碛堰塞湖，以"湖怪"传说和绝美的自然风光闻名。冬天的喀纳斯完全被冰雪封存，湖面冰层呈现出梦幻的蓝绿色。观鱼台建在骆驼峰顶，海拔2030米，登顶俯瞰，整个冰封的喀纳斯湖尽收眼底，远处的友谊峰终年积雪。',
    diary:'2026.01.20  阴  −25°C\n1068级台阶，在冬天变成了一场小型探险。爬到一半想放弃，但转头看了一眼身后——喀纳斯湖在晨雾中泛着蓝绿色的光。到了顶上，整个湖都在脚下，冰面上有裂纹，像一块巨大的蓝宝石被摔碎后又被冻住了。',
    photos:['喀纳斯1','喀纳斯2','喀纳斯3']
  },
  {
    id:3,zh:'白哈巴',en:'Baihaba',season:'冬',bg:'./photos/白哈巴1.jpg',coords:'48°41\'N 86°47\'E',
    intro:'白哈巴村位于中国与哈萨克斯坦的边境线上，被称为"西北第一村"。图瓦人木屋保持着最原始的风貌。村西南方向就是中哈边境的界河——阿克哈巴河。白哈巴的日落极震撼——夕阳光从身后照射过来，把对面哈萨克斯坦境内的雪山染成粉色和金色，即著名的"日照金山"。',
    diary:'凌晨四点起床去看日出。零下三十几度，把所有衣服都穿上了，还是冷得直哆嗦。站在村后的山坡上，天空从深蓝变成了浅紫，然后是粉红，再是金色——这个过程只有大约二十分钟，但每一秒都值得用眼睛去记录。炊烟从木屋的烟囱里飘出来，被晨光染成金色。这个中国最西北角落的日出，安静到你能听见雪落的声音。',
    photos:['白哈巴1','白哈巴2','白哈巴3']
  },
  {
    id:4,zh:'布尔津',en:'Burqin',season:'冬',bg:'./photos/布尔津1.jpg',coords:'47°42\'N 86°51\'E',
    intro:'布尔津县位于阿勒泰地区，额尔齐斯河从这里流过——这是中国唯一一条流入北冰洋的河流。县城以北的五彩滩是中国唯一的临水雅丹地貌，含有不同矿物质的岩石在阳光下呈现红、黄、紫、绿、白五种颜色。冬天的五彩滩被白雪半掩，像是大地的调色盘。',
    diary:'到达五彩滩的时候正好是傍晚。光线从额尔齐斯河的方向斜射过来，整个雅丹地貌被笼罩在一种不真实的紫色暮光中。红色的岩层像火，黄色的像金子，紫色的像梦境——五种颜色在白雪的映衬下格外分明。我站在观景台上，风从河面吹过来，带着冰雪的味道。',
    photos:['布尔津1','布尔津2','布尔津3']
  },
  // --- SUMMER ---
  {
    id:5,zh:'伊犁',en:'Yili',season:'夏',bg:'./photos/伊犁1.jpg',coords:'44°03\'N 80°52\'E',
    intro:'伊犁的霍城县是中国最大的薰衣草种植基地，被誉为"中国的普罗旺斯"。每年六月，数万亩薰衣草同时绽放，紫色的花海从天山脚下一直延伸到视野的尽头。空气中弥漫着薰衣草的芳香，蜜蜂在花丛中忙碌，远处的天山雪峰在阳光下闪闪发光。',
    diary:'走进花田的那一刻，薰衣草的香气像一堵柔软的墙迎面撞来。紫色的波浪在风中起伏，远处的天山雪峰像一个沉默的守护者。我摘下一小朵薰衣草放在掌心，它轻得像不存在。蜜蜂在周围嗡嗡地忙碌，阳光把一切都镀上了一层金色。一个当地的阿姨递给我一束刚割下来的薰衣草，说"拿回去，放在枕头边，睡觉香。"我接过来，觉得接住了一整个夏天的味道。',
    photos:['伊犁1','伊犁2','伊犁3','伊犁4','伊犁5']
  },
  {
    id:6,zh:'赛里木湖',en:'Sayram Lake',season:'夏',bg:'./photos/赛里木湖1.jpg',coords:'44°35\'N 81°10\'E',
    intro:'赛里木湖被称为"大西洋的最后一滴眼泪"——它是大西洋暖湿气流能够到达的最东端。湖水呈现出一种不真实的宝石蓝色，透明度高达12米，站在湖边可以看到水底的鹅卵石。湖对岸是天山的雪峰，倒映在平静的湖面上——这个画面会让任何第一次见到的人发出惊叹。',
    diary:'第一次看到赛里木湖的时候，我以为是自己的眼睛出了问题——世界上怎么会有这么蓝的湖？不是天空的蓝，不是大海的蓝，是一种纯粹到不真实的宝石蓝。坐在湖边的石头上，把脚伸进水里，冰凉从脚踝蔓延到全身。有几个当地的小孩在湖边捡石头，他们黝黑的皮肤和蓝宝石般的湖面形成奇妙的对比。我捡了一块光滑的鹅卵石装进口袋——这是赛里木湖送给我的礼物。',
    photos:['赛里木湖1','赛里木湖2','赛里木湖3','赛里木湖4','赛里木湖5','赛里木湖6','赛里木湖7']
  },
  {
    id:7,zh:'那拉提',en:'Nalati',season:'夏',bg:'./photos/那拉提1.jpg',coords:'43°20\'N 84°00\'E',
    intro:'那拉提的空中草原海拔超过两千米，是新疆最著名的高山草甸之一。夏天，整个草原被一层厚厚的绿草覆盖，各色野花点缀其间。最令人震撼的是这里的云——因为海拔高，云层常常就在你的脚下翻涌。哈萨克牧民的毡房散落在草原上，骑着马的牧羊人赶着羊群从远处缓缓走过。',
    diary:'站在空中草原的那一刻，我理解了"那拉提"在蒙古语中的意思——"最先见到太阳的地方"。海拔两千米的草原上，云就在脚下翻涌，像一片白色的海。一个骑着马的少年从远处跑过来，用不太流利的普通话问我要不要骑马。我摇了摇头，只想静静地站一会儿。风吹过草原，草浪一层一层地推向远方。那拉提，你是天山最温柔的一面。',
    photos:['那拉提1','那拉提2','那拉提3','那拉提4','那拉提5','那拉提6']
  },
  {
    id:8,zh:'库尔德宁',en:'Kuldning',season:'夏',bg:'./photos/库尔德宁1.jpg',coords:'43°12\'N 82°50\'E',
    intro:'库尔德宁是天山世界自然遗产的核心区域，拥有中国最密集的雪岭云杉原始森林。这些云杉高达四五十米，树龄动辄数百年，笔直地插向天空。走在林间会让人感到一种宗教般的肃穆，阳光从树冠的缝隙中洒下来，松针铺成的地毯柔软厚实。这里是天山深处最原始的秘境。',
    diary:'走进这片云杉林的第一感觉是——安静。那种安静不是没有声音，而是一种被巨大生命体包围着的、深沉的静默。这些树在这里站了几百年，看过无数个日出日落，经历过无数场暴风雪。我走到一棵特别粗的云杉前，把手掌贴在树皮上。树皮粗糙而温暖。在原始森林里待了一个小时，走出来的时候，觉得内心被重新格式化了。',
    photos:['库尔德宁1','库尔德宁2','库尔德宁3','库尔德宁4','库尔德宁5']
  },
  {
    id:9,zh:'喀拉峻',en:'Kalajun',season:'夏',bg:'./photos/喀拉峻1.jpg',coords:'43°08\'N 82°10\'E',
    intro:'喀拉峻草原位于新疆伊犁河谷的特克斯县境内，海拔在2000-3600米之间，是天山世界自然遗产的核心区域。"喀拉峻"在哈萨克语中意为"黑色莽原"——但这片草原的色彩远比名字丰富得多。起伏的草甸在光影的雕刻下呈现出酷似人体曲线的曼妙轮廓，被誉为"人体草原"。',
    diary:'为了拍人体草原，凌晨四点半就起床了。到达拍摄点的时候，天边刚刚泛白。草原还在沉睡，起伏的曲线在微光中若隐若现。然后太阳升起来了——低角度的阳光从侧面打过来，把每一道曲线都勾勒出来，绿的、金的、暗的、亮的，像一幅巨大的浮雕。我终于明白为什么叫"人体草原"——那些曲线太像人体了，柔软而有力，安静而充满张力。大自然是最伟大的雕塑家。',
    photos:['喀拉峻1','喀拉峻2','喀拉峻3']
  }
];

// Theme background colors (dark variants for left-bottom)
locations[0].themeBg='#0d6888';locations[1].themeBg='#884810';locations[2].themeBg='#006858';
locations[3].themeBg='#881840';locations[4].themeBg='#382088';locations[5].themeBg='#582088';
locations[6].themeBg='#004888';locations[7].themeBg='#287008';locations[8].themeBg='#087028';
locations[9].themeBg='#886000';

// ============================================================
// DOM REFS
// ============================================================
const body=document.body;
const leftBottom=document.getElementById('leftBottom');
const textDirectory=document.getElementById('textDirectory');
const directoryGrid=document.getElementById('directoryGrid');
const detailLocZh=document.getElementById('detailLocZh');
const detailLocEn=document.getElementById('detailLocEn');
const stampContainer=document.getElementById('stampContainer');
const detailIntro=document.getElementById('detailIntro');
const detailDiary=document.getElementById('detailDiary');
const detailOverlay=document.getElementById('detailOverlay');
const detailRight=document.getElementById('detailRight');
const photoMainImg=document.getElementById('photoMainImg');
const photoThumbs=document.getElementById('photoThumbs');
const photoPageNum=document.getElementById('photoPageNum');
const filmFrame=document.getElementById('filmFrame');
const chapterNum=document.getElementById('chapterNum');
const exposureCount=document.getElementById('exposureCount');
const filmCoords=document.getElementById('filmCoords');
const filmDate=document.getElementById('filmDate');
const photoNavHint=document.getElementById('photoNavHint');
const detailBack=document.getElementById('detailBack');

let activeLocation=0;
let currentPhotoIdx=0;
let totalPhotos=0;
let typewriterTimers=[];
let hoverTimeout=null;

// ============================================================
// BUILD TEXT DIRECTORY (with season headers)
// ============================================================
function buildTextDirectory(){
  let html='';
  locations.forEach(loc=>{
    html+=`
      <li class="text-dir-item" data-loc="${loc.id}">
        <span class="tdi-num">${String(loc.id+1).padStart(2,'0')}</span>
        <span class="tdi-zh">${loc.zh}</span>
        <span class="tdi-en">${loc.en} ${loc.season==='冬'?'❄️':'☀️'}</span>
      </li>`;
  });
  textDirectory.innerHTML=html;
}

// ============================================================
// BUILD DIRECTORY CARDS (with season divider)
// ============================================================
function buildDirectoryCards(){
  let html='';
  locations.forEach((loc,i)=>{
    html+=buildCardHTML(loc,i);
  });
  directoryGrid.innerHTML=html;
}

function buildCardHTML(loc,i){
  return `
    <div class="dir-card banner" data-loc="${loc.id}"
         style="animation:fadeSlideIn .5s ease ${i*0.05}s forwards;opacity:0;">
      <div class="dir-card-bg" style="background-image:url(${loc.bg})"></div>
      <div class="dir-card-overlay"></div>
      <div class="dir-card-content">
        <div class="dc-left">
          <div class="dc-num">${String(loc.id+1).padStart(2,'0')}</div>
          <div class="dc-en">${loc.en}</div>
        </div>
        <div class="dc-zh">${loc.zh}</div>
      </div>
    </div>`;
}

// ============================================================
// HIGHLIGHT MECHANISM
// ============================================================
function highlightLocation(locId){
  body.setAttribute('data-theme',locId);
  leftBottom.style.backgroundColor=locations[locId].themeBg;
  textDirectory.querySelectorAll('.text-dir-item').forEach(it=>it.classList.remove('highlight'));
  const target=textDirectory.querySelector(`[data-loc="${locId}"]`);
  if(target)target.classList.add('highlight');
}
function clearHighlight(){
  textDirectory.querySelectorAll('.text-dir-item').forEach(it=>it.classList.remove('highlight'));
  leftBottom.style.backgroundColor='';
  body.setAttribute('data-theme',activeLocation);
  leftBottom.style.backgroundColor=locations[activeLocation].themeBg;
}

// ============================================================
// BIND CARD EVENTS
// ============================================================
function bindCardEvents(){
  directoryGrid.querySelectorAll('.dir-card').forEach(card=>{
    card.addEventListener('mouseenter',()=>{
      clearTimeout(hoverTimeout);
      highlightLocation(parseInt(card.getAttribute('data-loc')));
    });
    card.addEventListener('mouseleave',()=>{
      hoverTimeout=setTimeout(clearHighlight,250);
    });
    card.addEventListener('click',()=>{
      const locId=parseInt(card.getAttribute('data-loc'));
      activeLocation=locId;
      body.setAttribute('data-theme',locId);
      leftBottom.style.backgroundColor=locations[locId].themeBg;
      textDirectory.querySelectorAll('.text-dir-item').forEach(it=>it.classList.remove('highlight'));
      const t=textDirectory.querySelector(`[data-loc="${locId}"]`);
      if(t)t.classList.add('highlight');
      openDetail(locId);
    });
  });
}

// ============================================================
// TYPEWRITER
// ============================================================
function clearTypewriters(){
  typewriterTimers.forEach(t=>clearTimeout(t));
  typewriterTimers=[];
}
function typewrite(el,text,speed,cb){
  el.textContent='';
  let i=0;
  function tick(){
    if(i<text.length){el.textContent+=text[i];i++;const t=setTimeout(tick,speed);typewriterTimers.push(t)}
    else{if(cb)cb()}
  }
  tick();
}

// ============================================================
// STAMP
// ============================================================
function triggerStamp(){
  stampContainer.classList.remove('animate');
  void stampContainer.offsetWidth;
  stampContainer.classList.add('animate');
}

// ============================================================
// OPEN / CLOSE DETAIL (full-screen overlay)
// ============================================================
function openDetail(locId){
  clearTypewriters();
  const loc=locations[locId];

  // Main photo — original ratio, full display
  photoMainImg.src=`./photos/${loc.photos[0]}.jpg`;
  photoMainImg.alt=loc.zh;
  totalPhotos=loc.photos.length;
  currentPhotoIdx=0;
  photoThumbs.innerHTML=loc.photos.map((name,i)=>`
    <div class="thumb-item${i===0?' active':''}" data-index="${i}">
      <img src="./photos/${name}.jpg" alt="" loading="lazy">
    </div>
  `).join('');
  photoThumbs.querySelectorAll('.thumb-item').forEach(thumb=>{
    thumb.addEventListener('click',()=>switchPhoto(parseInt(thumb.getAttribute('data-index'))));
  });

  // Film metadata
  chapterNum.textContent=String(locId+1).padStart(2,'0');
  document.getElementById('detailBigNum').textContent=String(locId+1).padStart(2,'0');
  exposureCount.textContent=loc.photos.length;
  photoPageNum.textContent='01';
  filmFrame.textContent=`FRAME ${String(locId+1).padStart(2,'0')}`;
  filmCoords.textContent=loc.coords||'';
  filmDate.textContent='2026.'+String(locId+1).padStart(2,'0')+'.15';

  // Pull quote — first sentence of diary
  const firstLine=loc.diary.split('。')[0]+'。';
  document.getElementById('pullQuote').textContent=firstLine;

  detailLocZh.textContent=loc.zh;
  detailLocEn.textContent=loc.en;
  detailIntro.textContent='';
  detailDiary.textContent='';

  body.setAttribute('data-theme',locId);
  detailOverlay.classList.add('visible');
  photoNavHint.style.display='flex';
  document.body.style.overflow='hidden';

  setTimeout(triggerStamp,400);
  setTimeout(()=>{
    typewrite(detailIntro,loc.intro,22,()=>{
      setTimeout(()=>{typewrite(detailDiary,loc.diary,25);},400);
    });
  },950);
}

function switchPhoto(idx){
  const loc=locations[activeLocation];if(!loc)return;
  currentPhotoIdx=Math.max(0,Math.min(idx,totalPhotos-1));
  photoMainImg.classList.add('switching');
  setTimeout(()=>{
    photoMainImg.src=`./photos/${loc.photos[currentPhotoIdx]}.jpg`;
    photoMainImg.classList.remove('switching');
  },180);
  photoPageNum.textContent=String(currentPhotoIdx+1).padStart(2,'0');
  filmFrame.textContent=`FRAME ${String(currentPhotoIdx+1).padStart(2,'0')}`;
  photoThumbs.querySelectorAll('.thumb-item').forEach((t,i)=>t.classList.toggle('active',i===currentPhotoIdx));
  const at=photoThumbs.querySelector('.thumb-item.active');
  if(at)at.scrollIntoView({behavior:'smooth',block:'nearest'});
}

function closeDetail(){
  clearTypewriters();
  detailOverlay.classList.remove('visible');
  setTimeout(()=>{
    photoNavHint.style.display='none';
    document.body.style.overflow='';
  },120);
}
detailBack.addEventListener('click',closeDetail);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&detailOverlay.classList.contains('visible'))closeDetail();
});

// ============================================================
// KEYBOARD + WHEEL PHOTO NAV
// ============================================================
document.addEventListener('keydown',e=>{
  if(!detailOverlay.classList.contains('visible'))return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    switchPhoto(currentPhotoIdx+(e.key==='ArrowDown'?1:-1));
  }
});
// Mouse wheel support
let wheelTimeout;
document.addEventListener('wheel',e=>{
  if(!detailOverlay.classList.contains('visible'))return;
  if(Math.abs(e.deltaY)<20)return;
  e.preventDefault();
  if(wheelTimeout)return;
  wheelTimeout=setTimeout(()=>{wheelTimeout=null;},300);
  switchPhoto(currentPhotoIdx+(e.deltaY>0?1:-1));
},{passive:false});

// ============================================================
// BIND TEXT DIRECTORY CLICKS
// ============================================================
function bindTextDirClicks(){
  textDirectory.querySelectorAll('.text-dir-item').forEach(item=>{
    item.addEventListener('click',()=>{
      const locId=parseInt(item.getAttribute('data-loc'));
      activeLocation=locId;
      body.setAttribute('data-theme',locId);
      leftBottom.style.backgroundColor=locations[locId].themeBg;
      textDirectory.querySelectorAll('.text-dir-item').forEach(it=>it.classList.remove('highlight'));
      item.classList.add('highlight');
      openDetail(locId);
    });
  });
}

// ============================================================
// INIT
// ============================================================
buildTextDirectory();
buildDirectoryCards();
bindCardEvents();
bindTextDirClicks();
highlightLocation(0);
activeLocation=0;

const s=document.createElement('style');
s.textContent='@keyframes fadeSlideIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}';
document.head.appendChild(s);

// Scroll parallax on left panel
let parallaxTicking=false;
window.addEventListener('scroll',()=>{
  if(!parallaxTicking){
    requestAnimationFrame(()=>{
      const scrolled=window.scrollY;
      const vh=window.innerHeight;
      const progress=Math.min(scrolled/vh,1);
      const leftTop=document.querySelector('.left-top');
      if(leftTop){
        leftTop.style.opacity=1-progress*0.15;
        leftTop.style.transform=`translateY(${-progress*12}px)`;
      }
      parallaxTicking=false;
    });
    parallaxTicking=true;
  }
},{passive:true});

console.log('🏔️ 新疆 · Tianshan');
console.log('❄️ 冬5 · ☀️ 夏5 — 10个地点');
console.log('⌨️ ↑↓ 翻页 · ESC 返回');
})();
