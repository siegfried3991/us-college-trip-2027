const journey=[
['Hong Kong → Seoul|香港 → 首尔','HKG by 21:55 · KE2012 departs 30 Jan|21:55 前到机场，30 日凌晨起飞','00:55 · 3h 25m|00:55 · 3小时25分','In flight|机上'],
['Seoul → Los Angeles|首尔 → 洛杉矶','KE017 · Griffith Observatory · Santa Monica · Hermosa Beach|KE017、格里菲斯天文台、Santa Monica 和 Hermosa Beach','14:30 · 11h + car|14:30 · 11小时再驾车','Anaheim'],
['Anaheim','Disneyland Park|迪士尼乐园','Walk 20–25 min|步行20–25分','Anaheim'],
['Los Angeles → Chicago|洛杉矶 → 芝加哥','Delta DL967 pending · 18:30 ★ Bavette’s|达美 DL967 待订 · 18:30 ★ Bavette’s','07:50 · ~4h|07:50 · 约4小时','Evanston'],
['Chicago & Evanston|芝加哥及 Evanston','UChicago ✓ · Northwestern · 16:00 ★ Asador Bastian|芝大已登记 · 西北大学 · 16:00 ★ Asador Bastian','07:15 · Local drives|07:15 · 市内自驾','Evanston'],
['Chicago → Ann Arbor|芝加哥 → Ann Arbor','Notre Dame · Move clocks forward 1h|圣母大学，时钟拨快一小时','06:30 · 5½–6½h|06:30 · 5.5–6.5小时','Ann Arbor'],
["Ann Arbor → Pittsburgh|Ann Arbor → 匹兹堡", "Michigan and CMU campus walk|密歇根大学及 CMU 校园散步", "11:30 · ~4h 35m|11:30 · 约4小时35分", "Oakland"],
["Pittsburgh → New York|匹兹堡 → 纽约", "Reunion dinner in Manhattan|曼哈顿除夕团年饭", "07:15 · ~6h 25m|07:15 · 约6小时25分", "Midtown West|曼哈顿中城"],
['New York City|纽约','Chinatown festival · The Met · Broadway|唐人街贺岁、大都会博物馆、百老汇','Taxi & walk|出租车及步行','Midtown West|曼哈顿中城'],
['New York City|纽约','Harbour · MSG · NBC Studios|海港、MSG、NBC 影城','Taxi & walk|出租车及步行','Midtown West|曼哈顿中城'],
["New York → Washington, DC|纽约 → 华盛顿", "UN or Columbia · Lincoln Memorial|联合国或哥伦比亚大学、林肯纪念堂", "12:00 · ~4h|12:00 · 约4小时", "Washington, DC|华盛顿"],
["Washington, DC|华盛顿", "National Mall · Smithsonian · Spy Museum · Optional Virginia|国家广场、史密森、间谍博物馆、可选弗吉尼亚州", "Walk & car|步行及开车", "Washington, DC|华盛顿"],
["Washington → Ithaca|华盛顿 → Ithaca", "Cornell afternoon visit|下午参观康奈尔大学", "07:00 · ~5h 50m|07:00 · 约5小时50分", "Ithaca"],
["Ithaca → Boston|Ithaca → 波士顿", "Dartmouth · Hilton booked|达特茅斯学院、希尔顿已订", "06:15 · ~7h 45m|06:15 · 约7小时45分", "Hilton Logan"],
['Boston & Wellesley|波士顿及 Wellesley','BU 13:30 confirmed · Hertz return 18:30|波士顿大学13:30 已登记，18:30 还车','08:00 · Local drives|08:00 · 市内自驾','Hilton Logan'],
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
 const info=n===10&&tripPrefs.harbor==='heli'?L('Helicopter · Newark, Delaware break','直升机、Newark, Delaware 休息'):what;
 day.innerHTML='<summary><span class="stamp"><small>'+month+'</small><strong>'+dt.getUTCDate()+'</strong><small>'+weekday+'</small></span><span class="brief"><b>'+place+'</b><span>'+info+'</span></span><span class="journey">'+glyph(air?'air':n===2?'walk':'car')+(air?L('Flight ','航班 '):[2,4,8,9,11,14].includes(n)?'':L('Drive ','驾车 '))+ride+'</span><span class="stay">'+glyph('bed')+stay+'</span>'+glyph('down')+'</summary>';
 const map=el.querySelector('.day-directions');if(map)el.prepend(map);
 const pics=el.querySelector('.day-photos');if(pics)el.append(pics);
 day.append(el);list.append(day);
 });
 root.replaceChildren(bar,list,panel,root.querySelector('.footer'),root.querySelector('.sources'));
 document.getElementById('site-title').textContent=L('US College Trip','美国行程');
 document.getElementById('site-dates').textContent=L('29 Jan – 14 Feb 2027','2027年1月29日 – 2月14日');
 document.getElementById('budget-launch').textContent=L('Budget','预算');
}
