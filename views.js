let focusDay=1;
function clearTripFilters(){}
const highlights=[
['20:45 Leave for HKG|出发前往香港机场','21:55 Check in at Hong Kong airport|抵达香港机场办理登机','00:55 KE2012 to Seoul on 30 Jan|1月30日 KE2012 飞往首尔'],
['08:30 Arrive at LAX and collect the car|抵达洛杉矶，入境后取车','11:30 SpaceX rocket|拍摄 SpaceX 火箭','13:15 Griffith Observatory · Hollywood Sign|格里菲斯天文台，远眺好莱坞标志','16:00 Santa Monica Pier through sunset|Santa Monica 码头漫步至日落','18:40 The Lighthouse Café & Hermosa Beach Pier|《爱乐之城》The Lighthouse Café 外观及 Hermosa Beach 码头','19:45 Leave for Anaheim|出发去 Anaheim'],
['08:00 Breakfast and walk to the park|早餐后步行往乐园','10:00 Disneyland rides and shows, hours pending|迪士尼游乐设施及表演，开园时间待确认','19:30 Walk back and pack for Chicago|步行回酒店，准备翌日飞往芝加哥'],
['07:00 Drive to LAX and return the car|前往洛杉矶机场还车','12:00 Target nonstop to Chicago, unbooked|暂定直飞芝加哥，待订','18:00 Chicago time · Pick up Hertz and drive to Evanston|芝加哥时间，Hertz 取车后往 Evanston'],
['09:00 UChicago · Rosenwald Hall, registered|芝加哥大学 Rosenwald Hall，已登记','14:30 Northwestern and Medill if available|西北大学及 Medill，待确认','17:30 Starstruck VR if available|Starstruck 星空体验，待确认'],
['06:30 Leave Evanston, clocks forward one hour|离开 Evanston，时钟拨快一小时','11:00 Notre Dame campus tour, pending|圣母大学导览，待订','15:00 Kalamazoo break en route to Ann Arbor|在 Kalamazoo 休息，再往 Ann Arbor'],
["09:00 Michigan tour, pending|密歇根大学导览待订", "14:30 Boardman coffee stop|Boardman 途中休息", "17:15 Carnegie Mellon self-guided walk|卡内基美隆大学自行参观"],
["09:15 Bedford fuel stop|Bedford 加油", "11:45 Harrisburg lunch|Harrisburg 午餐", "16:30 Midtown hotel and Herald Square|曼哈顿中城入住及 Herald Square", "18:30 Reunion dinner in New York · reserve ahead|纽约除夕团年饭，需订座"],
['10:30 Chinatown · Firecracker festival starts at 11|唐人街贺岁，活动11时开始','13:00 Dim sum before Fifth Avenue|饮茶后往第五大道','14:30 The Met · Temple of Dendur|大都会博物馆，丹铎神庙','19:00 Broadway · SHOW, tickets pending|百老汇 SHOW，门票待订'],
['08:30 Harbour excursion · see choices below|海港行程，详见下方选项','13:30 Madison Square Garden tour if available|麦迪逊广场花园导览，待确认','15:30 NBC Studios tour, pending|NBC 影城导览，待订','17:00 Rockefeller Center and Fifth Avenue|洛克菲勒中心及第五大道'],
["09:00 UN check-in or Columbia visit|联合国报到或参观哥伦比亚大学", "14:30 Newark, Delaware break|Delaware 州 Newark 休息", "17:30 Lincoln Memorial at dusk|傍晚游林肯纪念堂"],
["08:00 White House, Capitol & National Mall|白宫、国会大厦及国家广场", "10:00 Smithsonian Air and Space · timed pass|史密森航空航天博物馆，需预约", "16:00 Spy Museum · tickets pending|间谍博物馆，门票待订", "15:45 Optional Old Town Alexandria and dinner|可选 Alexandria 旧城游及晚餐"],
["09:30 Harrisburg coffee stop|Harrisburg 途中休息", "11:45 Williamsport lunch|Williamsport 午餐", "15:00 Cornell visit · guided slot pending|康奈尔大学，导览待确认", "17:00 Ithaca Commons dinner|Ithaca Commons 晚餐"],
["08:15 Oneonta breakfast|Oneonta 早餐", "11:00 Bennington lunch and fuel|Bennington 午餐及加油", "14:00 Dartmouth tour if available|达特茅斯学院导览待订", "20:00 Target arrival at Hilton Logan|预计抵达机场希尔顿酒店"],
['09:30 Wellesley campus visit if available|Wellesley 校园参观，待确认','13:00 Boston University check-in · 13:30 tour confirmed|波士顿大学报到，13:30 导览已登记','18:30 Hertz return deadline at Logan|最迟在 Logan 机场 Hertz 还车'],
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
  return '<span class="roomBadge '+state+'"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><path d="'+(ok?'M6 10l3 3 5-6':'M10 5.5V10l3 2')+'"/></svg>'+ (ok?L('Hotel booked','酒店已预订'):L('Hotel unbooked','酒店待预订'))+'</span>';
 };
 all.forEach((el,n)=>{
  const d=base[n],badge=hotelBadge(d);
  if(!badge)return;
  const note=el.querySelector('.hotel-status');
  if(note)note.closest('.detail').querySelector('.label').insertAdjacentHTML('afterend',badge);
 });
 const status=n=>[0,1,15,16].includes(n)?L('Ticketed','已出票'):n===3?L('Flight pending','机票待订'):n===4?L('UChicago confirmed','芝大已登记'):n===14?L('BU confirmed','波士顿大学已登记'):n===13?L('Hilton booked','酒店已订'):L('Planned','计划中');
 {
  const stops=meta().overview.slice(1),target=[4,5,6,7,8,11,12,13,14];
  const labels=['Chicago','Notre Dame','Ann Arbor','Pittsburgh','New York','Washington, DC','Ithaca','Hanover','Boston'];
  const zhLabels=['芝加哥','Notre Dame','Ann Arbor','匹兹堡','纽约','华盛顿','Ithaca','Hanover','波士顿'];
  const coords=stops.map(({coords:[x,y]})=>[(x+90)*32,(47-y)*51]);
  const offsets=[[0,-27],[15,44],[0,-28],[-6,45],[44,31],[0,39],[-42,-24],[12,-31],[37,31]];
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
   const park=n===2,back=n===3;
   const ca=[[84,63,'Santa Monica',1,75,-26],[177,167,'LAX',1,-58,6],[254,212,'SpaceX',1,12,49],[605,296,'Anaheim',2,-21,53],[181,278,'Hermosa Beach',1,0,59],[404,72,L('Griffith Observatory','格里菲斯天文台'),1,123,-21]];
   const places=park?[[243,311,"Stovall’s Inn",2,-101,8],[379,104,L('Disneyland Park','迪士尼乐园'),2,113,7]]:ca;
   const header=n===0?L('29–30 Jan · Hong Kong → Seoul → Los Angeles','1月29至30日 · 香港 → 首尔 → 洛杉矶'):back?L('1 Feb · LAX → Chicago · flight pending','2月1日 · 洛杉矶 → 芝加哥 · 机票待订'):park?L('31 Jan · Anaheim · 20–25 min each way','1月31日 · Anaheim · 单程步行20–25分钟'):L('30 Jan · Los Angeles → Anaheim','1月30日 · 洛杉矶 → Anaheim');
   const bg=park?`<rect width="688" height="382" fill="#f4f1e9"/><rect x="75" y="-30" width="482" height="117" rx="32" fill="#c9e6cc"/><rect x="280" y="146" width="270" height="115" rx="20" fill="#d1e8cf"/><path d="M0 283H688 M250 382V215Q250 162 201 113L168 0 M582 0V382 M0 128H572" stroke="white" stroke-width="18" fill="none"/><g class="minor"><text x="423" y="207">California Adventure</text><text x="445" y="290">W Katella Ave</text><text x="133" y="82">Downtown Disney</text><text x="581" y="178" transform="rotate(90 581 178)">Harbor Blvd</text></g>`:`<path fill="#f6f5ec" d="M0 0H688V382H436L378 319 339 313 299 306 280 346 239 347 199 310 182 262 155 223 127 160 117 117 84 63 39 49 0 45Z"/><path fill="#d7e8d5" d="M0 0H405L330 28 238 12 156 37 75 19 0 27ZM688 64L608 100 568 90 688 8Z"/><path d="M72 41L359 54 432 149 490 376M223 0L236 222 260 328M305 0L312 222 365 311M0 34L349 16 467 59 621 44M195 279L435 199 688 182M556 0L557 382M390 21L666 353" fill="none" stroke="#fff" stroke-width="7"/><g class="minor"><text x="345" y="40">${L('Los Angeles','洛杉矶')}</text><text x="368" y="295">Long Beach</text><text x="83" y="221">${L('Pacific Ocean','太平洋')}</text></g>`;
   const paths=park?['M243 311 Q175 190 379 104']:back?['M605 296 Q430 135 177 167']:['M177 167 Q220 166 254 212','M254 212 Q367 176 404 72','M404 72 Q223 138 84 63','M84 63 Q119 203 181 278','M181 278 Q382 232 605 296'];
   const ink=park?'#087458':'#176ed1';
   west.innerHTML='<div class="legTitle">'+header+'</div><div class="westPlot"><svg viewBox="0 0 688 382" role="img" aria-label="'+header+'"><defs><marker id="toward" markerUnits="userSpaceOnUse" markerWidth="21" markerHeight="21" refX="10" refY="10" orient="auto"><path d="M0 0L20 10 0 20 5 10Z" fill="'+ink+'"/></marker></defs>'+bg+paths.map(path=>{
    const nums=path.match(/[0-9]+/g).map(Number),[x,y,c,d,u,v]=nums;
    const half='M'+x+' '+y+' Q'+[(x+c)/2,(y+d)/2,(x+2*c+u)/4,(y+2*d+v)/4].join(' ');
    return '<path d="'+path+'" stroke="white" stroke-width="12" fill="none"/><path d="'+path+'" stroke="'+ink+'" stroke-width="6" fill="none" '+(park?'stroke-dasharray="8 7"':'')+'/><path d="'+half+'" fill="none" stroke="none" marker-end="url(#toward)"/>';
   }).join('')+places.filter((_,i)=>!back||i===1||i===3).map(([x,y,name,day,dx,dy])=>'<text x="'+(x+dx)+'" y="'+(y+dy)+'">'+name+'</text>').join('')+'</svg><small>'+L('Schematic','路线示意图')+'</small></div>';
   const plot=west.lastChild;
   places.forEach(([x,y,name,day],i)=>{
    const id=park?i+1:[4,1,2,6,5,3][i];
    const b=btn(back?['',2,'',1][i]:id,()=>{focusDay=park?2:back?3:1;paint();sheet.querySelector('h2').textContent=name;sheet.querySelector('p').textContent=park?dual(journey[2][2]):back?dual(journey[3][1]):[L('16:00 until sunset','16:00 到达，停留至日落'),L('08:30 arrival · collect rental car','08:30 抵达，入境后取车'),L('11:30 · Rocket photo stop','11:30 · 火箭外观拍照'),L('Evening · Hotel check-in','晚间 · 办理入住'),L('18:40 · The Lighthouse Café & pier','18:40 · The Lighthouse Café 及码头'),L('13:15 · Terrace and Hollywood Sign','13:15 · 露台远眺好莱坞标志')][i]});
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
   sheet.innerHTML='<div class="sheetdate">'+fmt(n)+'</div><h2>'+(n===2?L('Disneyland · Anaheim','迪士尼乐园 · Anaheim'):label(n))+'</h2><p>'+(n===2?L('10:00–19:30 planned park visit · tickets pending','预计10:00–19:30 游园・门票待订'):dual(journey[n][1]))+'</p><div class="pair">'+pairs[n]+'</div><div class="sheetactions"></div>';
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
  const item={name,frames},b=btn('',()=>openStory(item));
  stories.push(item);b.dataset.post=name==='Pittsburgh'?6:days[0];b.dataset.days=days.join(',');
  b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label',name+' · '+frames.length+L(frames.length===1?' photo':' photos',' 张照片'));
  b.append(thumb,document.createTextNode(name));album.append(b);
 }
 function openStory(group){
  const viewer=document.createElement('dialog');
  viewer.className='reel';viewer.setAttribute('aria-label',L('Trip photos','行程相册'));
  viewer.innerHTML='<div class="reelPhoto"><img alt=""><div class="reelMeter"></div><div class="reelHead"><b></b></div><div class="reelInfo"><small></small><h2></h2><a target="_blank" rel="noopener"></a><div></div></div></div>';
  document.body.append(viewer);
  const q=s=>viewer.querySelector(s),stage=q('.reelPhoto'),photoEl=q('img'),head=q('.reelHead'),meter=q('.reelMeter'),actions=q('.reelInfo div');
  let i=0,start,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const close=()=>viewer.close(),pause=btn('',()=>{paused=!paused;sync()});
  const control=(text,name,fn)=>{const b=btn(text,fn);b.setAttribute('aria-label',name);return b};
  const fit=control('⛶',L('Show full image','查看完整照片'),()=>{
   const full=stage.classList.toggle('full');
   fit.setAttribute('aria-pressed',full);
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
  function sync(){
   pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?L('Play','播放'):L('Pause','暂停'));
   meter.classList.toggle('paused',paused||document.hidden);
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
   const {pic,n,img}=group.frames[i],credit=pic.querySelector('figcaption a');
   photoEl.src=img.src;photoEl.alt=tr(img.alt);stage.style.backgroundImage='url("'+img.src+'")';
   head.firstChild.textContent=group.name+'   '+(i+1)+' / '+group.frames.length;
   q('small').textContent=fmt(n);q('h2').textContent=tr(img.alt);
   q('a').href=credit.href;q('a').textContent=credit.textContent;
   social.hidden=!['sign','cafe','jazz'].includes(pic.dataset.place);
   stage.classList.toggle('widePhoto',!social.hidden);
   go.textContent=L('View itinerary','查看当天行程')+' ↗';
   meter.innerHTML=group.frames.map((_,j)=>'<i class="'+(j<i?'done':j===i?'now':'')+'"></i>').join('');
   sync();
  }
  meter.onanimationend=e=>{if(e.target===meter.querySelector('.now'))step(1)};
  stage.onpointerdown=e=>{if(e.target.closest('button,a'))return;start=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId);meter.classList.add('held')};
  stage.onpointercancel=()=>{start=null;meter.classList.remove('held')};
  stage.onpointerup=e=>{
   if(!start)return;
   const [x,y]=start,dx=e.clientX-x,dy=e.clientY-y;stage.onpointercancel();
   if(dy>55&&Math.abs(dx)<dy)return close();
   step(Math.max(Math.abs(dx),Math.abs(dy))>35?(Math.abs(dx)>Math.abs(dy)?Math.sign(-dx):Math.sign(-dy)):(x-stage.getBoundingClientRect().left<stage.clientWidth*.38?-1:1));
  };
  viewer.onkeydown=e=>{if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();step(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)}};
  document.addEventListener('visibilitychange',sync);
  viewer.onclose=()=>{document.removeEventListener('visibilitychange',sync);viewer.remove()};
  viewer.onclick=e=>{if(e.target===viewer)close()};
  draw();viewer.showModal();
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
 const sub=document.createElement('div');sub.className='digest';
 sub.append(s.querySelector('.journey'));
 if(m)sub.insertAdjacentHTML('beforeend','<a href="'+esc(m.url)+'" target="_blank" rel="noopener">Google Maps ↗</a>');
 post.append(sub);
 const times=document.createElement('ol');times.className='mini-times';
 const lines=[...highlights[n]];
 if(n===10&&tripPrefs.harbor==='heli')lines[0]='08:30 Helicopter transfer · flight pending|往直升机场，航班待订';
 if(n===9){const first=dayWithChoices(d).activities[0].time.slice(0,5);lines[0]=first+' '+(tripPrefs.harbor==='heli'?L('Lower Manhattan walk','曼哈顿下城漫步'):pair(tripPlanning.harbor.find(h=>h.id===tripPrefs.harbor).name))}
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
