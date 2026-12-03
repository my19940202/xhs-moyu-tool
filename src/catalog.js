export const FISH = [
  ['madai','真鲷','海里的红衣绅士','Pagrus major'],
  ['aji','竹荚鱼','闪着银光的小小巡游家','Trachurus japonicus'],
  ['seabass','日本花鲈','慢慢游，也很有气场','Lateolabrax japonicus','suzuki'],
  ['saba','日本鲭','把海浪穿在身上','Scomber japonicus'],
  ['buri','鰤鱼','一尾有力量的蓝色','Seriola quinqueradiata'],
  ['hiramasa','黄条鰤','沿着金色侧线出发','Seriola lalandi'],
  ['kihada','黄鳍金枪鱼','今天也不必游得那么快','Thunnus albacares'],
  ['kurodai','黑鲷','银灰色的安静时刻','Acanthopagrus schlegelii'],
  ['mebaru','眼张鱼','大眼睛，慢生活','Sebastes inermis'],
  ['kasago','褐菖鲉','藏在礁石旁的小脾气','Sebastiscus marmoratus'],
  ['magochi','鲬鱼','贴着海底发一会儿呆','Platycephalus sp.'],
  ['kamasu','魣鱼','修长的身形，利落的转身','Sphyraena sp.'],
  ['sawara','蓝点马鲛','带着斑点穿过海流','Scomberomorus niphonius'],
  ['tachiuo','带鱼','一条会游泳的银色丝带','Trichiurus lepturus'],
  // ['katakuchi','日本鳀','小小一条，也自在','Engraulis japonicus'], // 暂无完整资源，暂不展示
  ['isaki','三线矶鲈','在浅海里偷个闲','Parapristipoma trilineatum'],
  ['kakurekumanomi','眼斑双锯鱼','躲在海葵里的橘色朋友','Amphiprion ocellaris',null,'reef'],
  ['royalgramma','皇家丝鲈','紫色和黄色的相遇','Gramma loreto',null,'reef'],
  ['debasuzume','蓝绿光鳃鱼','一闪一闪的珊瑚礁邻居','Chromis viridis',null,'reef'],
  ['medaka','青鳉','小小身影，慢慢游','Oryzias latipes',null,'fresh'],
  ['ayu','香鱼','顺着清流散一会儿步','Plecoglossus altivelis',null,'fresh'],
  ['koi_kohaku','红白锦鲤','把好心情游成红白色','Cyprinus carpio',null,'fresh'],
  ['neontetra','霓虹灯鱼','把一束蓝光带进水里','Paracheirodon innesi',null,'tropical'],
  ['cardinal','宝莲灯鱼','红蓝相间的小小星光','Paracheirodon axelrodi',null,'tropical'],
  ['guppy','孔雀鱼','尾巴像一面彩色小旗','Poecilia reticulata',null,'tropical'],
  ['plush_tetra','毛绒宝莲灯鱼','软绵绵的水中朋友','',null,'plush'],
  ['aori','莱氏拟乌贼','伸展腕足，慢慢漂浮','Sepioteuthis lessoniana',null,'other','squid'],
  ['redbee','水晶虾','在水底轻轻散步','Caridina cf. cantonensis',null,'other','shrimp']
].map(([id,name,note,latin,file,category='sea',kind='fish']) => ({id,name,note,latin,file:file || id,category,kind}));
export const CATEGORIES = [
  {id:'sea',name:'海洋鱼'}, {id:'reef',name:'珊瑚礁鱼'}, {id:'fresh',name:'淡水鱼'},
  {id:'tropical',name:'热带淡水鱼'}, {id:'plush',name:'毛绒鱼'}, {id:'other',name:'其他生物'}
];
export const MOTIONS = [
  {id:'swim',name:'悠闲巡游',symbol:'≈',hint:'不赶时间，慢慢游'},
  {id:'power',name:'全速游动',symbol:'»',hint:'摆动鱼尾，全力向前'},
  {id:'landed',name:'扑腾',symbol:'↝',hint:'翻个身，再跳一下'},
  {id:'turn',name:'转身',symbol:'↶',hint:'换个方向，继续摸鱼'}
];
export const SPECIAL_MOTIONS = {
  squid:[
    {id:'hover',name:'悬停',symbol:'≈',hint:'轻轻摆动鳍，浮在水中'},
    {id:'forward',name:'向前游',symbol:'→',hint:'摆动鳍向前游'},
    {id:'turn',name:'转身',symbol:'↶',hint:'慢慢换个方向'},
    {id:'escape',name:'喷墨逃跑',symbol:'✦',hint:'喷出墨汁，快速游开'}
  ],
  shrimp:[
    {id:'auto',name:'随意活动',symbol:'≈',hint:'走走停停，偶尔游一下'},
    {id:'graze',name:'觅食',symbol:'·',hint:'在水底找点吃的'},
    {id:'walk',name:'散步',symbol:'↝',hint:'迈开小脚慢慢走'},
    {id:'swim',name:'游泳',symbol:'»',hint:'划动腹肢向前游'}
  ]
};
