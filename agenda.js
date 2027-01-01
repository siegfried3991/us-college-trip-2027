const journey=[
['Hong Kong → Seoul|香港 → 首尔','HKG by 21:55 · KE2012 departs 30 Jan|21:55 前到机场，30 日凌晨起飞','00:55 · 3h 25m|00:55 · 3小时25分','In flight|机上'],
['Seoul → Los Angeles|首尔 → 洛杉矶','KE017 · Griffith Observatory · Santa Monica · Hermosa Beach|KE017、格里菲斯天文台、Santa Monica 和 Hermosa Beach','14:30 · 11h + car|14:30 · 11小时再驾车','Hyatt LAX'],
['LAX ↔ Anaheim','Disneyland Park|迪士尼乐园','30–45 min out · 35–60 back|去程30–45分钟 · 回程35–60分钟','Hyatt LAX'],
['Los Angeles → Chicago|洛杉矶 → 芝加哥','Delta DL967 pending · 19:00 ★ Bavette’s × 5|达美 DL967 待订 · 19:00 ★ Bavette’s 五人桌','07:50 · ~4h|07:50 · 约4小时','Oak Park'],
['Chicago → Oak Park|芝加哥 → Oak Park','UChicago ✓ · Northwestern · 16:00 ★ Asador Bastian|芝大已登记 · 西北大学 · 16:00 ★ Asador Bastian','18:00 · back to Oak Park|18:00 · 返回 Oak Park','Oak Park'],
['Fair Oaks → Ypsilanti|Fair Oaks → 伊普西兰蒂','Birthing Barn · Dairy tour · Notre Dame|产犊牛舍、奶牛场导览、圣母大学','06:00 CT · 2h30 to farm|06:00 中部时间 · 到农场预留2小时30分','Ypsilanti'],
["Ypsilanti → Ann Arbor → Pittsburgh|伊普西兰蒂 → 安娜堡 → 匹兹堡", "Michigan and CMU campus walk|密歇根大学及 CMU 校园散步", "08:00 · 18–40 min to campus|08:00 · 到校18–40分钟", "Pittsburgh|匹兹堡"],
["Pittsburgh → New York|匹兹堡 → 纽约", "Reunion dinner in Manhattan|曼哈顿除夕团年饭", "07:15 · ~6h 25m|07:15 · 约6小时25分", "Midtown West|曼哈顿中城"],
["New York City|纽约", "Chinatown · DUMBO · Nets|唐人街、DUMBO、篮网", "Taxi & walk|出租车及步行", "Midtown West|曼哈顿中城"],
["New York City|纽约", "Statue of Liberty · The Met · NBC · Broadway|自由女神像、大都会艺术博物馆、NBC、百老汇", "Taxi & walk|出租车及步行", "Midtown West|曼哈顿中城"],
["New York → Washington, DC|纽约 → 华盛顿", "Columbia 12:00 · UN 14:45 · confirmed|哥大 12:00、联合国 14:45 已订", "16:10 · ~5h45 incl. break|16:10 · 含休息约5小时45分", "Washington, DC|华盛顿"],
["Washington, DC|华盛顿", "Nat Geo if available · Smithsonian · Spy Museum · Lincoln at night|国家地理待确认、史密森、间谍博物馆、夜游林肯纪念堂", "Walk & car|步行及开车", "Washington, DC|华盛顿"],
["Washington → Ithaca|华盛顿 → Ithaca", "Cornell afternoon visit|下午参观康奈尔大学", "07:00 · ~5h 50m|07:00 · 约5小时50分", "Ithaca"],
["Ithaca → Boston|Ithaca → 波士顿", "Dartmouth · St. Paul’s School|达特茅斯学院、圣保罗中学", "06:15 · ~7h 45m|06:15 · 约7小时45分", "Hilton Logan"],
['Boston Common → BU|波士顿公园 → 波士顿大学','BU 13:30 confirmed · Hertz return 18:30|波士顿大学13:30 已登记，18:30 还车','09:15 · Local drives|09:15 · 市内自驾','Hilton Logan'],
['Boston → Seoul|波士顿 → 首尔','KE092 · Leave Hilton at 07:30|KE092，07:30 离开希尔顿','11:10 · 15h 45m|11:10 · 15小时45分','In flight|机上'],
['Seoul → Hong Kong|首尔 → 香港','KE2011 · Land at 23:10|KE2011，23:10 抵港','20:00 · 4h 10m|20:00 · 4小时10分','Home|回家']
];
const dual=s=>s.split('|')[lang==='zh'?1:0]||s.split('|')[0];
const glyph=k=>'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+({
air:'M2 12l8-2 6-7q4-2 3 2l-5 7 6 7-2 1-7-5-5 4-1 3-2-2-2-2 3-1 4-5Z',
car:'M3 16v-5l3-7h12l3 7v6H3zM3 11h18M6 14h1m10 0h1M5 17v3m14-3v3',
bed:'M2 19V5m0 10h20v4m0-4v-4q0-3-3-3h-7v7M5 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
walk:'M12 4a1.4 1.4 0 1 0 2 0a1.4 1.4 0 1 0-2 0M5 13l2-4 5-2 4 5h4M12 7l-2 8 5 2 1 5M10 15l-5 7',
down:'M6 9l6 6 6-6'
})[k]+'"/></svg>';
function agenda(){
 const root=document.getElementById('app'),days=[...root.querySelectorAll('.day')],select=document.getElementById('day-select');
 const bar=document.createElement('div');bar.className='quick';
 const list=document.createElement('div');list.className='schedule-list';
 const panel=document.createElement('div');panel.className='guide';
 const fold=(id,name,items)=>{
 let el=document.createElement('details');el.id=id;el.innerHTML='<summary>'+name+glyph('down')+'</summary>';el.append(...items.filter(Boolean));panel.append(el);
 };
 const table=[...root.querySelectorAll('.summary-section')];
 fold('bookings',L('Flights & confirmed visits','航班及已确认行程'),[root.querySelector('.booked-flights'),root.querySelector('.campus-confirmations')]);
 fold('routes',L('Route map & driving breaks','路线图及途中休息'),[root.querySelector('.overview'),root.querySelector('.google-routes'),table[2]]);
 fold('guidebook',L('Campuses, sights & photos','大学、景点及照片'),[root.querySelector('.route-highlights'),table[0],table[1]]);
 fold('estimates',L('Budget, hotels & car rental','预算、酒店及租车'),[root.querySelector('.trip-budget')]);
 bar.innerHTML='<label>'+L('Jump to date','选择日期')+glyph('down')+'</label>'+['routes','bookings','guidebook'].map((id,i)=>'<button type="button" data-guide="'+id+'">'+L(['Map','Bookings','Places'][i],['地图','预订','景点'][i])+'</button>').join('');
 bar.querySelector('label').append(select);select.setAttribute('aria-label',L('Jump to date','选择日期'));
 bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{const el=document.getElementById(b.dataset.guide);el.open=true;el.scrollIntoView()});
 days.forEach((el,n)=>{
 const d=plan().days[n],dt=new Date(d.date+'T12:00Z'),[place,what,ride,stay]=journey[n].map(dual),air=[0,1,3,15,16].includes(n);
 const day=document.createElement('details');day.className='entry';day.id='entry-'+n;
 const month=L(n<3?'Jan':'Feb',n<3?'1月':'2月'),weekday=dt.toLocaleDateString(lang==='zh'?'zh-CN':'en-GB',{weekday:'short',timeZone:'UTC'});
 select.options[n].textContent=date(d)+'  '+place;
 const info=what;
 day.innerHTML='<summary><span class="stamp"><small>'+month+'</small><strong>'+dt.getUTCDate()+'</strong><small>'+weekday+'</small></span><span class="brief"><b>'+place+'</b><span>'+info+'</span></span><span class="journey">'+glyph(air?'air':'car')+(air?L('Flight ','航班 '):[4,8,9,11,14].includes(n)?'':L('Drive ','驾车 '))+ride+'</span><span class="stay">'+glyph('bed')+stay+'</span>'+glyph('down')+'</summary>';
 const map=el.querySelector('.day-directions');if(map)el.prepend(map);
 const pics=el.querySelector('.day-photos');if(pics)el.append(pics);
 day.append(el);list.append(day);
 });
 root.replaceChildren(bar,list,panel,root.querySelector('.footer'),root.querySelector('.sources'));
 document.getElementById('site-title').textContent=L('US College Trip','美国行程');
 document.getElementById('site-dates').textContent=L('29 Jan – 14 Feb 2027','2027年1月29日 – 2月14日');
 document.getElementById('budget-launch').textContent=L('Budget','预算');
}
