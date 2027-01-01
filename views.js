let focusDay=1;
function clearTripFilters(){}
const highlights=[
['20:45 Leave for HKG|出发前往香港机场','21:55 Check in at Hong Kong airport|抵达香港机场办理登机','00:55 KE2012 to Seoul on 30 Jan|1月30日 KE2012 飞往首尔'],
['08:30 Arrive at LAX and collect the car|抵达洛杉矶，入境后取车','11:30 SpaceX rocket|拍摄 SpaceX 火箭','13:15 Griffith Observatory · Hollywood Sign|格里菲斯天文台，远眺好莱坞标志','16:00 Santa Monica Pier through sunset|Santa Monica 码头漫步至日落','18:40 The Lighthouse Café & Hermosa Beach Pier|《爱乐之城》The Lighthouse Café 外观及 Hermosa Beach 码头','19:45 Hyatt LAX · 5959 W Century Blvd|前往凯悦酒店 · 5959 W Century Blvd'],
['07:00 Hyatt → Mickey & Friends · 30–45 min|凯悦酒店 → 迪士尼停车楼 · 30–45分钟','07:45 Parking, security and tram|停车、安检、乘接驳车','08:45 Target park entry · check hours|预计入园 · 核实开园时间','16:15 Walk or take tram to car|离园返回停车楼','16:45 Drive to Hyatt · 35–60 min|开车返回凯悦酒店 · 35–60分钟'],
['04:30 Check out · return Hertz car at LAX|机场酒店退房，前往 Hertz 还车','07:50 Delta DL967 · ORD around 14:00, pending|达美 DL967 待订，约 14:00 抵达芝加哥','16:30 Oak Park check-in · buy Fair Oaks tickets|入住 Oak Park 民宿，停车后购买农场门票','19:00 ★ Must visit · Bavette’s Bar & Boeuf · 5 guests · Resy pending|★ 必去 · Bavette’s Bar & Boeuf · 五人桌待订'],
['09:00 UChicago · Rosenwald Hall, registered|芝加哥大学 Rosenwald Hall，已登记','13:00 Northwestern and Medill · tentative|西北大学及 Medill，待确认','15:45 Queue at Asador Bastian|到 Asador Bastian 排队','16:00 ★ Must visit · Asador Bastian · walk-in at opening|★ 必去 · Asador Bastian 开门即入，现场候位','18:00 Return to Oak Park · second night|返回 Oak Park 民宿，连住第二晚'],
['06:00 CT · Check out of Oak Park and drive to Fair Oaks|中部时间 · 从 Oak Park 退房，开车去农场','09:00 CT · Birthing Barn and nursery|中部时间 · 产犊牛舍和幼犊护理区','09:40 CT · Dairy Farm Tour pending|中部时间 · 奶牛场导览待订','11:30 CT · Drive to Notre Dame, clocks +1h|中部时间 · 开车去圣母大学，拨快一小时','14:30 ET · Eck Visitors Center|东部时间 · Eck 游客中心','15:00 ET · Private tour requested, pending|东部时间 · 私人导览已申请，待确认','18:15 ET · Kalamazoo dinner|东部时间 · Kalamazoo 晚餐','20:45 ET · Depot Town loft, Ypsilanti · free parking|东部时间 · 伊普西兰蒂 Depot Town 阁楼，免费停车'],
["08:00 Check out and drive to Michigan Union · 18–40 min|退房去 Michigan Union · 18–40分钟","09:00 Michigan self-guided walk|密歇根大学自行参观","11:30 Leave for Pittsburgh|开车去匹兹堡", "14:30 Boardman coffee stop|Boardman 途中休息", "17:15 Carnegie Mellon self-guided walk|卡内基美隆大学自行参观","18:00 Forbes Avenue dinner|Forbes Avenue 晚餐","19:00 Drive to Pittsburgh Airbnb|开车前往匹兹堡民宿"],
["07:15 Leave Pittsburgh Airbnb|从匹兹堡民宿出发","09:40 Bedford break|Bedford 休息", "12:30 Harrisburg lunch|Harrisburg 午餐", "17:00 Check in · Midtown West|曼哈顿中城西区入住", "18:30 Reunion dinner|年夜饭", "20:00 Times Square|时代广场"],
["09:40 9/11 Memorial & Oculus|9/11 纪念广场和 Oculus", "10:45 Chinatown festival · timing pending|唐人街贺岁 · 时间待定", "12:30 Dim sum · Little Italy|饮茶及小意大利", "15:00 DUMBO · Brooklyn Bridge Park|DUMBO 和布鲁克林大桥公园", "16:00 Early dinner|晚餐", "17:15 Barclays Center entry|进入 Barclays Center", "18:00 Nets vs Wizards · tickets pending|篮网对奇才 · 待购票"],
["08:30 Taxi to Whitehall|打车去 Whitehall 码头", "09:15 Staten Island Ferry · Statue views|免费渡轮远眺自由女神像", "11:30 The Met Fifth Avenue|大都会艺术博物馆", "14:45 Rockefeller Center · FAO Schwarz|洛克菲勒中心及 FAO Schwarz", "15:30 NBC tour · pending|NBC 导览 · 待订", "17:30 Early dinner|晚餐", "19:00 SHOW · tickets pending|百老汇 SHOW · 待购票"],
["08:30 Check out with luggage|退房带行李", "09:00 Park near UN · 333 E 45th St|联合国附近停车 · 东45街333号", "10:00 Taxi to Columbia · early lunch|打车去哥大，提前吃午餐", "11:40 Broadway north gate · Uris Hall, Hepburn Lounge|Broadway 校门北侧入口 · Uris Hall 报到", "12:00 Columbia campus tour · confirmed for 3|哥伦比亚大学校园导览 · 三人已确认", "12:35 Leave tour early for Broadway gates|提前离队，步行到 Broadway 校门", "12:45 Taxi to UN · pickup to arrange|打车直达联合国 · 待约车", "13:45 UN check-in deadline · 801 First Ave|联合国报到截止 · 第一大道 801 号", "14:45 UN Chinese tour · confirmed|联合国中文导览 · 已订", "16:10 Drive to Washington · Newark dinner|开车去华盛顿 · Newark 晚餐", "21:55 DC hotel|华盛顿酒店"],
["09:00 National Geographic · currently unavailable|国家地理探索博物馆 · 目前无法预约", "10:45 White House and Capitol · start earlier without tickets|白宫及国会大厦 · 无票则提前", "12:00 Smithsonian Air and Space|史密森航空航天博物馆", "13:30 Faster Than Light · tentative|天文馆 Faster Than Light · 待确认", "14:45 International Spy Museum|国际间谍博物馆", "17:15 The Wharf dinner|The Wharf 晚餐", "19:00 Lincoln Memorial at night|夜游林肯纪念堂"],
["09:30 Harrisburg coffee stop|Harrisburg 途中休息", "11:45 Williamsport lunch|Williamsport 午餐", "15:00 Cornell visit · guided slot pending|康奈尔大学，导览待确认", "17:00 Ithaca Commons dinner|Ithaca Commons 晚餐"],
["08:15 Oneonta breakfast|Oneonta 早餐", "11:00 Bennington lunch and fuel|Bennington 午餐及加油", "13:15 Dartmouth · self-guided|达特茅斯学院 · 自行参观", "14:30 Drive to Concord · I-89|开车前往 Concord", "15:45 St. Paul’s School · check access|圣保罗中学 · 到访待确认", "16:45 Drive to Boston|开车去波士顿", "19:00 Hilton Logan · booked|机场希尔顿 · 已订"],
['10:00 Boston Common · optional walk|波士顿公园 · 可选散步','13:00 Boston University check-in · 13:30 tour confirmed|波士顿大学报到，13:30 导览已登记','18:30 Hertz return deadline at Logan|最迟在 Logan 机场 Hertz 还车'],
['07:30 Walk to Terminal E from Hilton|从希尔顿步行往 E 航站楼','08:10 Korean Air check-in and security|大韩航空办理登机及安检','11:10 KE092 to Seoul · arrives next day|KE092 飞往首尔，翌日抵达'],
['16:55 Seoul Terminal 2 · Transfer and dinner|首尔二号航站楼转机及晚餐','20:00 KE2011 departs for Hong Kong|KE2011 飞往香港','23:10 Land in Hong Kong|抵达香港']
];
function layoutTrip(){
 const app=document.querySelector('#app'),list=app.querySelector('.schedule-list'),bar=app.querySelector('.quick'),all=[...list.children];
 document.body.dataset.view='maps';
 const base=plan().days;
 const row=(n)=>all[n].querySelector('summary');
 const feature=document.createElement('section');feature.className='feature';list.before(feature);
 const fmt=n=>date(base[n]);
 const label=n=>dual(journey[n][0]);
 const pics=all.map((el,n)=>[...el.querySelectorAll('.day-photos figure')]);
 const linkFor=n=>mapsFor(base[n]).find(m=>!m.pin);
 const btn=(text,handler)=>{const b=document.createElement('button');b.type='button';b.innerText=text;b.onclick=handler;return b};
 const hotelState=d=>!d.hotel.status?'':/^BOOKED\b/i.test(d.hotel.status)?'reserved':'pending';
 const hotelBadge=d=>{
  const state=hotelState(d);
  if(!state)return '';
  const ok=state==='reserved';
  return '<span class="roomBadge '+state+'"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><path d="'+(ok?'M6 10l3 3 5-6':'M10 5.5V10l3 2')+'"/></svg>'+ (ok?[3,4,5,6].includes(d.day)?L('Airbnb booked','Airbnb 已预订'):L('Hotel booked','酒店已预订'):L('Hotel unbooked','酒店待预订'))+'</span>';
 };
 all.forEach((el,n)=>{
  const d=base[n],badge=hotelBadge(d);
  if(!badge)return;
  const note=el.querySelector('.hotel-status');
  if(note)note.closest('.detail').querySelector('.label').insertAdjacentHTML('afterend',badge);
 });
 const status=n=>[0,1,15,16].includes(n)?L('Ticketed','已出票'):n===3?L('Flight pending','机票待订'):n===4?L('UChicago confirmed','芝大已登记'):n===10?L('Columbia + UN confirmed','哥大及联合国已订'):n===14?L('BU confirmed','波士顿大学已登记'):n===13?L('Hilton booked','酒店已订'):L('Planned','计划中');
 {
  const stops=meta().overview.slice(1),target=[4,5,5,6,7,8,11,12,13,13,14];
  const labels=['Chicago','Fair Oaks','Notre Dame','Ann Arbor','Pittsburgh','New York','Washington, DC','Ithaca','Hanover','Concord','Boston'];
  const zhLabels=['芝加哥','Fair Oaks','Notre Dame','Ann Arbor','匹兹堡','纽约','华盛顿','Ithaca','Hanover','Concord','波士顿'];
  const coords=stops.map(({coords:[x,y]})=>[(x+90)*32,(47-y)*51]);
  const offsets=[[0,-27],[-8,45],[60,24],[0,-28],[-6,45],[44,31],[0,39],[-42,-24],[-20,-33],[57,-12],[37,33]];
  const shape=states.features.map(f=>(f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).map(c=>'<path d="'+c[0].map(([x,y],i)=>(i?'L':'M')+((x+90)*32).toFixed(1)+','+((47-y)*51).toFixed(1)).join('')+'Z"/>').join('')).join('');
  const path=coords.map(p=>p.join(',')).join(' ');
  feature.innerHTML='<div class="atlas"><svg viewBox="0 0 688 465" aria-label="'+L('Eastern driving route, schematic','东部自驾路线示意图')+'"><path fill="#e5f2d9" d="M0 0H688V70L630 135 533 105 495 130 450 165 402 172 334 238 215 259 202 166 184 94 0 31Z"/><path fill="#c1e6f8" d="M193 48Q220 60 213 107L251 150 245 211 203 248 183 187 182 110Z M214 239L294 213 352 200 336 227 278 254 225 263Z M345 185Q370 160 448 143L447 175 390 196 344 195Z"/><g fill="#f7f8f1" stroke="#cedacb" stroke-width="1.6">'+shape+'</g><polyline points="'+path+'" fill="none" stroke="white" stroke-width="12" stroke-linejoin="round"/><polyline points="'+path+'" fill="none" stroke="#1678ef" stroke-width="7" stroke-linejoin="round"/>'+coords.map(([x,y],i)=>'<text x="'+(x+offsets[i][0])+'" y="'+(y+offsets[i][1])+'">'+L(labels[i],zhLabels[i])+'</text>').join('')+'</svg><small>'+L('Route sketch','东部自驾示意图')+'</small></div><div class="sheet"></div>';
  const atlas=feature.firstChild,sheet=feature.lastChild;
  const west=document.createElement('div');west.className='atlas west';
  const tabs=document.createElement('div');tabs.className='mapRegions';
  const regions=[L('Hong Kong → LA','香港 → 洛杉矶'),L('Chicago → Boston','芝加哥 → 波士顿')];
  regions.forEach((title,i)=>tabs.append(btn(title,()=>jump(i?4:0))));
  feature.prepend(tabs);atlas.before(west);
  function drawWest(n){
   if(n===0){
    west.innerHTML='<div class="legTitle">'+L('29 Jan · Airport check-in by 21:55','1月29日 · 21:55 前抵达香港机场办理登机')+'</div><div class="airlegs"><b>HKG → ICN</b><span>KE2012 · 30 Jan · 00:55 → 05:20</span><b>ICN → LAX</b><span>KE017 · 30 Jan · 14:30 → 08:30</span><small>'+L('Local times · Arrive on 30 January','均为当地时间 · 1月30日抵达洛杉矶')+'</small></div>';return;
   }
   if(n===2)return renderPark(west);
   const back=n===3;
   const ca=[[84,63,'Santa Monica',1,75,-26],[177,167,'LAX',1,-58,6],[254,212,'SpaceX',1,12,49],[282,145,L('Hyatt LAX','凯悦酒店'),1,78,8],[181,278,'Hermosa Beach',1,0,59],[404,72,L('Griffith Observatory','格里菲斯天文台'),1,123,-21]];
   const places=ca;
   const header=back?L('1 Feb · LAX → Chicago · flight pending','2月1日 · 洛杉矶 → 芝加哥 · 机票待订'):L('30 Jan · Los Angeles → LAX hotel','1月30日 · 洛杉矶 → 机场酒店');
   const bg=`<path fill="#f6f5ec" d="M0 0H688V382H436L378 319 339 313 299 306 280 346 239 347 199 310 182 262 155 223 127 160 117 117 84 63 39 49 0 45Z"/><path fill="#d7e8d5" d="M0 0H405L330 28 238 12 156 37 75 19 0 27ZM688 64L608 100 568 90 688 8Z"/><path d="M72 41L359 54 432 149 490 376M223 0L236 222 260 328M305 0L312 222 365 311M0 34L349 16 467 59 621 44M195 279L435 199 688 182M556 0L557 382M390 21L666 353" fill="none" stroke="#fff" stroke-width="7"/><g class="minor"><text x="345" y="40">${L('Los Angeles','洛杉矶')}</text><text x="368" y="295">Long Beach</text><text x="83" y="221">${L('Pacific Ocean','太平洋')}</text></g>`;
   const paths=back?['M282 145 Q224 112 177 167']:['M177 167 Q220 166 254 212','M254 212 Q367 176 404 72','M404 72 Q223 138 84 63','M84 63 Q119 203 181 278','M181 278 Q329 271 282 145'];
   const ink='#176ed1';
   west.innerHTML='<div class="legTitle">'+header+'</div><div class="westPlot"><svg viewBox="0 0 688 382" role="img" aria-label="'+header+'"><defs><marker id="toward" markerUnits="userSpaceOnUse" markerWidth="21" markerHeight="21" refX="10" refY="10" orient="auto"><path d="M0 0L20 10 0 20 5 10Z" fill="'+ink+'"/></marker></defs>'+bg+paths.map(path=>{
    const nums=path.match(/[0-9]+/g).map(Number),[x,y,c,d,u,v]=nums;
    const half='M'+x+' '+y+' Q'+[(x+c)/2,(y+d)/2,(x+2*c+u)/4,(y+2*d+v)/4].join(' ');
    return '<path d="'+path+'" stroke="white" stroke-width="12" fill="none"/><path d="'+path+'" stroke="'+ink+'" stroke-width="6" fill="none"/><path d="'+half+'" fill="none" stroke="none" marker-end="url(#toward)"/>';
   }).join('')+places.filter((_,i)=>!back||i===1||i===3).map(([x,y,name,day,dx,dy])=>'<text x="'+(x+dx)+'" y="'+(y+dy)+'">'+name+'</text>').join('')+'</svg><small>'+L('Schematic','路线示意图')+'</small></div>';
   const plot=west.lastChild;
   places.forEach(([x,y,name,day],i)=>{
    const id=[4,1,2,6,5,3][i];
    const b=btn(back?['',2,'',1][i]:id,()=>{focusDay=back?3:1;paint();sheet.querySelector('h2').textContent=name;sheet.querySelector('p').textContent=back?dual(journey[3][1]):[L('16:00 until sunset','16:00 到达，停留至日落'),L('08:30 arrival · collect rental car','08:30 抵达，入境后取车'),L('11:30 · Rocket photo stop','11:30 · 火箭外观拍照'),L('Evening · Hotel check-in','晚间 · 办理入住'),L('18:40 · The Lighthouse Café & pier','18:40 · The Lighthouse Café 及码头'),L('13:15 · Terrace and Hollywood Sign','13:15 · 露台远眺好莱坞标志')][i]});
    if(back&&i!==1&&i!==3)return;
    b.className='pin';b.style.left=x/6.88+'%';b.style.top=y/3.82+'%';b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',true);plot.append(b);
   });
  }
  const dates=document.createElement('div');dates.className='westDays';west.before(dates);
  [0,1,2,3].forEach((n)=>{const b=btn('',()=>{focusDay=n;paint()});b.innerHTML='<small>'+fmt(n)+'</small><strong>'+[L('Depart','出发'),L('LA','洛杉矶'),L('Disneyland','迪士尼'),L('Chicago','芝加哥')][n]+'</strong>';dates.append(b)});
  const pins=coords.map(([x,y],i)=>{
   const b=btn(i+1,()=>{focusDay=target[i];paint(i)});b.className='pin';b.style.left=x/6.88+'%';b.style.top=y/4.65+'%';b.setAttribute('aria-label',L(labels[i],zhLabels[i]));atlas.append(b);return b
  });
  const pairs=all.map((e,n)=>e.querySelector('.journey').outerHTML+e.querySelector('.stay').outerHTML+hotelBadge(base[n]));
  function paint(idx){
   const n=focusDay;
   const opening=n<4;
   west.hidden=dates.hidden=!opening;atlas.hidden=opening;
   [...tabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(!opening)));
   [...dates.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
   if(opening)drawWest(n);
   pins.forEach((b,i)=>b.setAttribute('aria-pressed',idx==null?target[i]===n:i===idx));
   sheet.innerHTML='<div class="sheetdate">'+fmt(n)+'</div><h2>'+(n===2?L('Disneyland · Anaheim','迪士尼乐园 · Anaheim'):label(n))+'</h2><p>'+(n===2?L('09:00–16:15 planned park visit · tickets pending','预计09:00–16:15 游园・门票待订'):dual(journey[n][1]))+'</p><div class="pair">'+pairs[n]+'</div><div class="sheetactions"></div>';
   const acts=sheet.lastChild;
   acts.append(btn(L('See post','查看行程'),()=>jump(n)));
   const m=linkFor(n);if(m)acts.insertAdjacentHTML('beforeend','<a href="'+esc(m.url)+'" target="_blank" rel="noopener">Google Maps ↗</a>');
   for(const step of [-1,1]){const b=btn(step<0?'‹':'›',()=>{focusDay+=step;paint()});b.disabled=!base[n+step];b.setAttribute('aria-label',step<0?L('Previous day','前一天'):L('Next day','后一天'));acts.append(b)}
  }
  paint();
  window.pickPost=n=>{focusDay=Number(n);paint()};
 }
 const album=document.createElement('div');album.className='album';
 bar.after(album);
 const groups=[
  ['LA',[1],'story-griffith'],['Disney',[2]],['Chicago',[4]],['Notre Dame',[5]],['Michigan',[6]],['Pittsburgh',[6],'story-pittsburgh'],
  ['NYC',[7,8,9,10],'timessquare'],['DC',[10,11],'story-lincoln'],['Cornell',[12]],['Dartmouth',[13]],['Boston',[14]]
 ];
 const videoCredits={"griffith": {"author": "the Dronalist", "license": "CC BY 3.0", "url": "https://commons.wikimedia.org/wiki/File:Aerial_views_of_Hollywood_Sign,_Hollywoodland,_Griffith_Observatory,_Los_Feliz_and_Hollywood_Heights,_Los_Angeles,_California,_USA.webm"}, "la": {"author": "the Dronalist", "license": "CC BY 3.0", "url": "https://commons.wikimedia.org/wiki/File:Aerial_views_of_Santa_Monica_Pier,_Santa_Monica_Ferris_Wheel,_the_boardwalk_and_downtown_Santa_Monica,_California,_USA.webm"}, "train": {"author": "coolgurl5555", "license": "CC0", "url": "https://commons.wikimedia.org/wiki/File:Casie’s_Jr._Circus_Train.webm"}, "disney": {"author": "Trenth486", "license": "CC0", "url": "https://commons.wikimedia.org/wiki/File:Disneyland_Anahiem_New_Year's_Day_Countdown_2022.webm"}, "chicago": {"author": "Mike Collins", "license": "CC BY 3.0", "url": "https://commons.wikimedia.org/wiki/File:Chicago_Skyline_Timelapse_from_Lake_Michigan_Shore.webm"}, "nyc": {"author": "FASTILY", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Times_Square_1_2023-06-10.webm"}, "nyca": {"author": "the Dronalist", "license": "CC BY 3.0", "url": "https://commons.wikimedia.org/wiki/File:Aerial_views_at_night_of_Times_Square,_Midtown_Manhattan,_Times_Square_Tower,_One_Times_Square,_One_Five_One,_New_York_City,_USA.webm"}, "liberty": {"author": "U.S. National Park Service", "license": "Public domain", "url": "https://commons.wikimedia.org/wiki/File:Liberty_Island_from_boat-S_to_N_(3m19s).webm"}, "dc": {"author": "G. Edward Johnson", "license": "CC BY 4.0", "url": "https://commons.wikimedia.org/wiki/File:Washington_Monument_flags_2022-03-28_18-48-12_1.webm"}, "boston": {"author": "FASTILY", "license": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Boston_Harbor_1_2019-12-11.webm"}};
 const clipsByCity={
  LA:[['griffith','griffith','Hollywood Sign & Griffith Observatory|好莱坞标志与格里菲斯天文台'],['la','santamonica','Santa Monica Pier at sunset|日落时分的 Santa Monica 码头']],
  Disney:[['train','disney','Casey Jr. Circus Train|小飞象马戏团小火车'],['disney','disney','New Year’s Eve fireworks · 2021 archive|跨年烟花 · 2021 年影像']],
  Chicago:[['chicago','uchicago','Chicago skyline · time-lapse|芝加哥天际线 · 延时摄影']],
  NYC:[['nyc','timessquare','Times Square at street level|时代广场街景'],['nyca','timessquare','Times Square after dark|俯瞰时代广场夜景'],['liberty','liberty','Liberty Island from the water|船上远眺自由女神像']],
  DC:[['dc','nationalmall','Flags at the Washington Monument|华盛顿纪念碑下的旗帜']],
  Boston:[['boston','bu','Boston Harbor in winter|波士顿港冬景']]
 };
 const stories=[];
 for(const [name,days,cover] of groups){
  const frames=days.flatMap(n=>pics[n].map(pic=>({pic,n,img:pic.querySelector('img')}))).filter(({n,img,pic})=>{
   if(n===10)return (name==='DC')===img.src.includes('story-lincoln');
   if(n===6)return (name==='Pittsburgh')===['cmu','pittsburgh'].includes(pic.dataset.place);
   return true;
  });
  if(!frames.length)continue;
  const thumb=(frames.find(f=>cover&&f.img.src.includes(cover))||frames[0]).img.cloneNode();
  thumb.alt='';thumb.loading='eager';
  const count=frames.length;
  for(const [key,place,caption] of clipsByCity[name]||[]){
   const match=frames.find(f=>!f.clip&&f.pic.dataset.place===place);
   if(!match)continue;
   const clip={...videoCredits[key],src:'visit-'+key+'.mp4',title:dual(caption)};
   frames.splice(count===frames.length?0:frames.indexOf(match)+1,0,{...match,clip});
  }
  const hasVideo=frames.length>count;
  const item={name,frames},b=btn('',()=>openStory(item));
  b.classList.toggle("hasClip",hasVideo);
  stories.push(item);b.dataset.post=name==='Pittsburgh'?6:days[0];b.dataset.days=days.join(',');
  b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label',name+' · '+count+L(count===1?' photo':' photos',' 张照片')+(hasVideo?' · '+(frames.length-count)+L(frames.length-count===1?' video clip':' video clips',' 段短片'):''));
  b.append(thumb,document.createTextNode(name));album.append(b);
 }
 function openStory(group){
  const viewer=document.createElement('dialog');
  viewer.className='reel';viewer.setAttribute('aria-label',L('Trip photos and videos','行程影像'));
  viewer.innerHTML='<div class="reelPhoto"><img alt=""><div class="reelMeter"></div><div class="reelHead"><b></b></div><div class="reelInfo"><small></small><h2></h2><a target="_blank" rel="noopener"></a><div></div></div></div>';
  document.body.append(viewer);
  const q=s=>viewer.querySelector(s),stage=q('.reelPhoto'),photoEl=q('img'),head=q('.reelHead'),meter=q('.reelMeter'),actions=q('.reelInfo div');
  let i=0,start,video,loadTimer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const close=()=>viewer.close(),pause=btn('',()=>{paused=!paused;sync()});
  const control=(text,name,fn)=>{const b=btn(text,fn);b.setAttribute('aria-label',name);return b};
  const fit=control('⛶',L('Show full image','查看完整照片'),()=>{
   const full=stage.classList.toggle('full');
   fit.setAttribute('aria-pressed',full);fit.setAttribute('aria-label',full?L('Fill frame','填充画面'):L('Show full image','查看完整照片'));
   if(full)paused=true;
   sync();
  });
  head.append(fit,pause,control('×',L('Close','关闭'),close));
  const social=document.createElement('a');
  social.className='cafeSocial';
  social.href='https://www.instagram.com/thelighthousecafe/';
  social.target='_blank';social.rel='noopener noreferrer';
  social.textContent='Instagram · @thelighthousecafe ↗';
  social.onclick=()=>{paused=true;sync()};
  actions.before(social);
  const go=btn('',()=>{const day=group.frames[i].n;close();jump(day)});
  actions.append(control('‹',L('Previous photo','上一张'),()=>step(-1)),go,control('›',L('Next photo','下一张'),()=>step(1)));
  function removeClip(){
   clearTimeout(loadTimer);
   if(video){
    const old=video;video=null;
    old.pause();old.removeAttribute('src');old.load();old.remove();
   }
   meter.classList.remove('film');
   stage.classList.remove('playingClip');
   photoEl.hidden=false;
  }
  function mountClip(clip){
   const v=video=document.createElement('video');
   v.muted=true;v.defaultMuted=true;v.playsInline=true;v.preload='auto';
   v.setAttribute('aria-label',clip.title);
   meter.classList.add('film');
   const fail=()=>{
    if(v!==video)return;
    removeClip();
    const {img,pic}=group.frames[i],credit=pic.querySelector('figcaption a');
    q('small').textContent=fmt(group.frames[i].n)+L(' · Photo preview',' · 照片预览');
    q('h2').textContent=tr(img.alt);q('a').href=credit.href;q('a').textContent=credit.textContent;
    sync();
   };
   v.onerror=fail;loadTimer=setTimeout(fail,12000);
   v.onloadeddata=()=>{
    if(video!==v)return;
    clearTimeout(loadTimer);photoEl.hidden=true;stage.classList.add('playingClip');
   };
   v.ontimeupdate=()=>{if(video===v&&v.duration)meter.style.setProperty('--played',v.currentTime/v.duration)};
   v.onended=()=>{if(video===v)step(1)};
   meter.style.setProperty('--played',0);
   photoEl.after(v);v.src=clip.src;
  }
  function sync(){
   pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?L('Play','播放'):L('Pause','暂停'));
   const stop=paused||document.hidden||meter.classList.contains('held');
   meter.classList.toggle('paused',stop);
   if(video){
    const v=video;
    if(stop)v.pause();
    else v.play().catch(err=>{
     if(video!==v||err.name==='AbortError')return;
     if(err.name==='NotAllowedError'){paused=true;sync()}else v.onerror();
    });
   }
  }
  function step(dir){
   i+=dir;
   if(i<0||i>=group.frames.length){
    const next=stories[stories.indexOf(group)+dir];
    if(!next){if(dir>0)return close();i=0}
    else{group=next;i=dir>0?0:group.frames.length-1}
   }
   draw();
  }
  function draw(){
   removeClip();
   const {pic,n,img,clip}=group.frames[i],credit=pic.querySelector('figcaption a');
   photoEl.src=img.src;photoEl.alt=tr(img.alt);stage.style.backgroundImage='url("'+img.src+'")';
   head.firstChild.textContent=group.name+'   '+(i+1)+' / '+group.frames.length;
   q('small').textContent=fmt(n);q('h2').textContent=tr(img.alt);
   q('a').href=credit.href;q('a').textContent=credit.textContent;
   if(clip){
    q('small').textContent=fmt(n)+L(' · 7s silent excerpt',' · 7 秒无声片段');
    q('h2').textContent=clip.title;
    q('a').href=clip.url;q('a').textContent=clip.author+' · '+clip.license+' ↗';
   }
   social.hidden=!['sign','cafe','jazz'].includes(pic.dataset.place);
   stage.classList.toggle('widePhoto',!social.hidden);
   go.textContent=L('View itinerary','查看当天行程')+' ↗';
   meter.innerHTML=group.frames.map((_,j)=>'<i class="'+(j<i?'done':j===i?'now':'')+'"></i>').join('');
   stage.classList.toggle('full',Boolean(clip));fit.setAttribute('aria-pressed',Boolean(clip));fit.setAttribute('aria-label',clip?L('Fill frame','填充画面'):L('Show full image','查看完整照片'));if(clip)mountClip(clip);
   sync();
  }
  meter.onanimationend=e=>{if(!video&&e.target===meter.querySelector('.now'))step(1)};
  stage.onpointerdown=e=>{if(e.target.closest('button,a'))return;start=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId);meter.classList.add('held');sync()};
  stage.onpointercancel=()=>{start=null;meter.classList.remove('held');sync()};
  stage.onpointerup=e=>{
   if(!start)return;
   const [x,y]=start,dx=e.clientX-x,dy=e.clientY-y;stage.onpointercancel();
   if(dy>55&&Math.abs(dx)<dy)return close();
   step(Math.max(Math.abs(dx),Math.abs(dy))>35?(Math.abs(dx)>Math.abs(dy)?Math.sign(-dx):Math.sign(-dy)):(x-stage.getBoundingClientRect().left<stage.clientWidth*.38?-1:1));
  };
  viewer.onkeydown=e=>{if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();step(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)}};
  document.addEventListener('visibilitychange',sync);
  viewer.onclose=()=>{removeClip();document.removeEventListener('visibilitychange',sync);viewer.remove()};
  viewer.onclick=e=>{if(e.target===viewer)close()};
  viewer.showModal();draw();
 }
 const layout=document.createElement('div');layout.className='combined';feature.before(layout);layout.append(feature,list);
 const regionTabs=feature.querySelector('.mapRegions');
 layout.before(regionTabs);
 regionTabs.classList.add('route-switch');
 const syncAlbum=n=>{
   const items=[...album.children];
   const selected=items.find(b=>Number(b.dataset.post)===n)||items.find(b=>b.dataset.days.split(",").includes(String(n)));
   items.forEach(b=>b.setAttribute('aria-pressed',b===selected));
   const anchor=selected||items.find(b=>Number(b.dataset.post)>n)||items.at(-1);
   if(anchor)album.scrollLeft=n<3?0:anchor.offsetLeft-album.offsetLeft-12;
 };
 const pick=window.pickPost;
 window.pickPost=n=>{pick(n);syncAlbum(Number(n))};
 syncAlbum(focusDay);
 bar.querySelector('[data-guide=routes]').onclick=()=>{
 const seen=all.findIndex(e=>e.closest('.post').getBoundingClientRect().bottom>110);
 if(seen>=0&&window.scrollY>feature.offsetHeight)window.pickPost(seen);
 feature.scrollIntoView({block:'start',behavior:smooth()});
 };
 all.forEach((el,n)=>{
 const post=document.createElement('article');post.className='post';post.id='post-'+n;el.before(post);
 const s=row(n),d=base[n],m=linkFor(n);
 const gallery=el.querySelector('.day-photos');
 const title=document.createElement('div');title.className='posttitle';
 title.innerHTML='<div><time>'+fmt(n)+'</time><h2>'+label(n)+'</h2></div><span>'+status(n)+'</span>';post.append(title);
 if(gallery){
  post.append(gallery);
  if(pics[n].length>1){
   const nav=document.createElement('div');nav.className='dots';
   pics[n].forEach((pic,i)=>{const dot=btn('',()=>gallery.scrollTo({left:i*gallery.clientWidth,behavior:smooth()}));dot.setAttribute('aria-label',L('Photo ','照片 ')+(i+1));nav.append(dot)});
   const sync=()=>[...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',Math.round(gallery.scrollLeft/gallery.clientWidth)===i));gallery.onscroll=sync;post.append(nav);sync();
  }
 }
 if(n===1){
  const link=document.createElement('a');
  link.href='https://www.instagram.com/thelighthousecafe/';link.target='_blank';link.rel='noopener noreferrer';
  link.className='venueProfile';link.textContent='The Lighthouse Café · Instagram ↗';
  post.append(link);
 }
 if(n===2){
  const openMap=btn(L('Disneyland Park map · rides, food & services ↑','园内地图 · 游乐设施、餐饮和洗手间 ↑'),()=>{window.pickPost(2);feature.scrollIntoView({block:'start',behavior:smooth()});feature.querySelector('.parkTabs button').focus({preventScroll:true})});
  openMap.className='parkJump';post.append(openMap);
 }
 const sub=document.createElement('div');sub.className='digest';
 sub.append(s.querySelector('.journey'));
 if(m)sub.insertAdjacentHTML('beforeend','<a href="'+esc(m.url)+'" target="_blank" rel="noopener">Google Maps ↗</a>');
 post.append(sub);
 if(n===1){
 const note=document.createElement('aside');note.className='liberty-weather';note.textContent=L('30 Jan–1 Feb · 5959 W Century Blvd. Two large beds. Listing shows two guests and two breakfasts per day. Verify coverage for three.','1月30日–2月1日 · 5959 W Century Blvd。两张大床，页面显示2人入住、每天2份早餐，需核实第三人入住及早餐。');post.append(note);
 }
 if(n===2){
 for(const [i,label] of [L('Hyatt → Disney parking','凯悦 → 迪士尼停车楼'),L('Parking → Hyatt','停车楼 → 凯悦')].entries()){
 const l=document.createElement('a');l.className='venueProfile';l.href=d.links[i].url;l.target='_blank';l.rel='noopener';l.textContent=label+' ↗';post.append(l);}
 }
 if(n===13){
 for(const [i,title] of [[1,L('Dartmouth → St. Paul’s → Hilton','达特茅斯 → 圣保罗中学 → 希尔顿')],[3,L('St. Paul’s · Lot A','圣保罗中学 · A 区停车')],[4,L('Admissions · no appointment booked','招生办 · 未预约')]]){
 const link=document.createElement('a');link.className='venueProfile';link.href=d.links[i].url;link.target='_blank';link.rel='noopener';link.textContent=title+' ↗';post.append(link);}
 }
 if(n===3||n===4){
 const note=document.createElement('aside');note.className='liberty-weather';note.textContent=L('Oak Park Airbnb booked · 1–3 Feb · two-car garage. Check in from 16:00. Leave at 06:00 on 3 Feb, checkout by 11:00. Maps use the town only. Open Airbnb for the exact address.','Oak Park 民宿已订 · 2月1–3日 · 双车位车库。16:00 起入住，3日计划06:00离开，最迟11:00退房。地图只标城镇，请在 Airbnb 查看具体地址。');post.append(note);
 }
 if(n===5){
 const note=document.createElement('aside');note.className='liberty-weather';note.textContent=L('Airbnb booked · 3–4 Feb · 2 bedrooms and free parking. Check in from 16:00, out by 11:00. Use Airbnb for the exact address and evening entry instructions.','Airbnb 已订 · 2月3–4日 · 两卧室，免费停车。16:00 起入住，次日 11:00 前退房。详细地址及晚间入住指引请查看 Airbnb。');post.append(note);
 }
 if(n===6){
  const note=document.createElement('aside');note.className='liberty-weather';note.textContent=L('Pittsburgh Airbnb booked · 4–5 Feb · one night. Check in from 15:00. Check out by 11:00. Plan to leave at 07:15 for New York.','匹兹堡 Airbnb 已订 · 2月4–5日 · 1晚。15:00 起入住，次日 11:00 前退房。计划 07:15 出发去纽约。');post.append(note);
  const stay=document.createElement('a');stay.className='venueProfile';stay.href=base[n].hotel.url;stay.target='_blank';stay.rel='noopener';stay.textContent=L('Airbnb Trips · address and directions ↗','Airbnb 行程 · 地址与导航 ↗');post.append(stay);
 }
 if(n===3||n===5){
  const a=document.createElement('a');a.className='venueProfile';a.href=base[n].links.find(l=>l.url.includes('roller.app')).url;a.target='_blank';a.rel='noopener';
  a.textContent=(n===3?L('1 Feb · Buy Fair Oaks tickets for 3 Feb','2月1日 · 购买2月3日农场门票'):L('Fair Oaks Farms · tickets pending','Fair Oaks Farms · 门票待订'))+' ↗';post.append(a);
  const detail=document.createElement('p');detail.className='ny-ticket-note';detail.textContent=L('Three admissions ≈ US$75. Select three included 09:40 CT Dairy Farm Tour seats. Birthing Barn included.','三人约75美元。另选中部时间09:40奶牛场导览三个免费名额，产犊牛舍已含。');post.append(detail);
 }
 if([3,8,9].includes(n)){
  const wx=document.createElement('aside');
  wx.className='liberty-weather';
  const heading=n===3?L('Feb 1 · First forecast','2 月 1 日 · 初看预报'):n===8?L('Feb 6 · Choose your ferry plan','2 月 6 日 · 确定渡轮方案'):L('Feb 7 · Before leaving the hotel','2 月 7 日 · 离开酒店前');
  const note=n===3?L('Check the Feb 7 morning outlook for New York Harbor. Look for fog, snow and high winds. Recheck Feb 6.','查看 2 月 7 日上午纽约港的能见度、降雪和风力预报。2 月 6 日再确认。'):n===8?L('Check visibility, wind and ferry alerts for Feb 7. If views look poor, plan an indoor morning instead.','查看 2 月 7 日的能见度、风力和渡轮公告。若视野不佳，上午改为室内活动。'):L('Check ferry service and visibility. Return by 10:45 for The Met.','确认渡轮班次和能见度，10:45 前返回曼哈顿，随后去大都会艺术博物馆。');
  wx.innerHTML='<strong>'+heading+'</strong><p>'+note+'</p><div></div>';
  for(const [title,url] of [['AccuWeather','https://www.accuweather.com/en/us/statue-of-liberty-national-monument/10004/weather-forecast/21695_poi'],[L('Park & ferry alerts','公园及渡轮公告'),'https://www.nps.gov/stli/planyourvisit/conditions.htm']]){
   const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener';link.textContent=title+' ↗';wx.lastElementChild.append(link);
  }
  wx.firstElementChild.prepend(L('Statue of Liberty · ','自由女神像 · '));
  post.append(wx);
 }
 if(n===10){
  const note=document.createElement('aside');note.className='liberty-weather';note.textContent=L('Columbia · Bring one registration email and photo IDs. Each visitor aged 15+ needs their own QR code sent on Feb 7. The tour runs until about 13:00. Tell the guide you need to leave at 12:35, earlier in heavy traffic.','哥大 · 带一份确认邮件和带照片的证件，年满15岁的访客各自出示2月7日收到的二维码。导览约13:00结束，请告知向导计划12:35提前离队，堵车时再提前。');post.append(note);
  const security=document.createElement('a');security.className='venueProfile';security.target='_blank';security.rel='noopener';security.href='https://www.un.org/en/visitor-centre-new-york/page/arrival';
  security.textContent=L('UN · Register all visitors before arrival ↗','联合国 · 全员提前安全登记 ↗');post.append(security);
 }
 if(n===11){
 const ticket=document.createElement('a');ticket.className='venueProfile';ticket.target='_blank';ticket.rel='noopener';ticket.href='https://moe.nationalgeographic.org/en/tickets';ticket.textContent=L('National Geographic · check Feb 9 ↗','国家地理探索博物馆 · 查询 2 月 9 日门票 ↗');post.append(ticket);
 }
 if([8,9,10,11].includes(n)){
  const links=dayWithChoices(d).links;
  const offers=n===8?[[L('Nets · Ticketmaster','篮网 · 官方购票'),links.at(-2).url],[L('SeatGeek · 3 seats','SeatGeek · 三人票'),links.at(-1).url]]:
   n===9?(tripPrefs.show==='hamilton'?[['Hamilton · Broadway Direct',links.at(-2).url],['Broadway.com',links.at(-1).url]]:[[links.at(-1).label,links.at(-1).url]]):
   n===10?[[L('Taxi to Columbia','打车去哥大'),links[7].url],[L('Garage · unbooked · check vehicle size','停车场 · 待订 · 请核对车型'),links[5].url],[L('Columbia → UN by taxi','哥大打车去联合国'),links[4].url],[L('Backup garage','备用停车场'),links[6].url]]:
   [['Faster Than Light','https://www.si.edu/theaters/movie/faster-light']];
  for(const [text,url] of offers){const l=document.createElement('a');l.className='venueProfile';l.href=url;l.target='_blank';l.rel='noopener';l.textContent=text+' ↗';post.append(l);}
  if(n===8||n===9&&tripPrefs.show==='hamilton'){
   const tag=document.createElement('p');tag.className='ny-ticket-note';
   tag.textContent=n===8?L('3 together · limit US$155 each including fees and tax. Check Section 26, then Section 19.','三人连座 · 含税费每人上限 155 美元。先看 26 区，再看 19 区。'):L('Richard Rodgers Theatre · arrive 18:30. Rear Mezzanine reference US$456.96 for three. Check live prices.','Richard Rodgers Theatre · 18:30 到场。后楼座三人参考价 456.96 美元，以实时价格为准。');post.append(tag);
  }
 }
 if(n===3||n===4){
  const dining=document.createElement('a');dining.className='venueProfile';dining.target='_blank';dining.rel='noopener';
  dining.href=n===3?'https://resy.com/cities/chicago-il/venues/bavettes-bar-and-boeuf?date=2027-02-01&seats=5':'https://www.asadorbastian.com/location/asador-bastian/';
  dining.textContent=n===3?L('Bavette’s · Resy for 5 ↗','Bavette’s · Resy 五人桌 ↗'):L('Asador Bastian · Walk-in details ↗','Asador Bastian · 营业时间及地址 ↗');post.append(dining);
 }
 const times=document.createElement('ol');times.className='mini-times';
 const lines=[...highlights[n]];
 if(n===9&&tripPrefs.harbor!=='free')lines.splice(0,2,'08:30 Taxi to Pier 83|打车去 Pier 83','09:15 '+tripPlanning.harbor.find(h=>h.id===tripPrefs.harbor).name.join('|'));

 for(const item of lines){
 const line=(item.slice(0,6)+dual(item.slice(6))).replace('SHOW',({wicked:'Wicked',hamilton:'Hamilton',potter:'Harry Potter'})[tripPrefs.show]);
 times.insertAdjacentHTML('beforeend','<li><time>'+esc(line.slice(0,5))+'</time><span>'+esc(line.slice(6))+'</span></li>');
 }
 post.append(times);
 const night=document.createElement('div');night.className='night';
 night.innerHTML=glyph('bed')+'<span>'+esc(tr(d.hotel.name))+'</span><b>'+esc(n>=1&&n<=14?d.restWindow:'')+'</b>';
 if(hotelState(d)){
  night.classList.add(hotelState(d));
  night.insertAdjacentHTML('afterbegin',hotelBadge(d));
 }
 post.append(night);
 s.innerHTML='<span>'+L('Full schedule & links','完整时间表及链接')+'</span>'+glyph('down');
 post.append(el);
 });
}
