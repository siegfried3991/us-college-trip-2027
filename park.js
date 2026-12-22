// Original schematic. Locations grouped by land, not pedestrian routing.
function renderPark(root){
 const mapURL='https://cdn1.parksmedia.wdprapps.disney.com/vision-dam/digital/parks-platform/parks-standard-assets/disneyland/guide-maps/accessibility/Guide_Map-DLP-GWD-010826.pdf#page=2';
 const locations=[
 [232,298,'Main Street, U.S.A.|美国小镇大街','Main Street, U.S.A.|美国小镇大街','Enter under the railroad. Walk north toward the castle. The station is above the entrance.|从火车站下方入园，沿大街向北走向城堡。入口上方是火车站。'],
 [227,120,'Fantasyland|幻想世界','Fantasyland|幻想世界','Sleeping Beauty Castle · Peter Pan’s Flight · Matterhorn Bobsleds · “it’s a small world”|睡美人城堡 · 小飞侠天空之旅 · 马特洪峰雪橇 · 小小世界'],
 [219,39,'Toontown|卡通城','Mickey’s Toontown|米奇卡通城','Mickey & Minnie’s Runaway Railway · Roger Rabbit’s Car Toon Spin · Chip ’n’ Dale’s GADGETcoaster|米奇和米妮的失控列车 · 兔子罗杰卡通转转车 · 奇奇蒂蒂过山车'],
 [96,57,'Galaxy’s Edge|星球大战','Star Wars: Galaxy’s Edge|星球大战：银河边缘','Rise of the Resistance · Millennium Falcon: Smugglers Run|抵抗组织崛起 · 千年隼号：走私者大逃亡'],
 [51,151,'Bayou Country|河湾区','Bayou Country|河湾区','Tiana’s Bayou Adventure · The Many Adventures of Winnie the Pooh. Expect splashes on Tiana’s ride.|蒂安娜河湾冒险 · 小熊维尼历险记。搭乘河湾冒险可能会淋湿。'],
 [144,173,'Frontierland|西部世界','Frontierland|西部世界','Big Thunder Mountain Railroad · Mark Twain Riverboat · Rivers of America|巨雷山矿车 · 马克吐温号河轮 · 美国河'],
 [63,218,'New Orleans Sq.|新奥尔良广场','New Orleans Square|新奥尔良广场','Pirates of the Caribbean · Haunted Mansion · Disneyland Railroad station|加勒比海盗 · 幽灵公馆 · 迪士尼铁路车站'],
 [126,270,'Adventureland|探险世界','Adventureland|探险世界','Indiana Jones Adventure · Jungle Cruise · Walt Disney’s Enchanted Tiki Room|印第安纳琼斯冒险 · 森林河流之旅 · 提基神殿'],
 [321,194,'Tomorrowland|明日世界','Tomorrowland|明日世界','Space Mountain · Star Tours · Autopia · Finding Nemo Submarine Voyage|太空山 · 星际旅行 · 驰车天地 · 海底总动员潜艇之旅']
 ];
 const rides=[
  [323,236,'Space Mountain|太空山',8],
  [86,65,'Rise of the Resistance|抵抗组织崛起',3],
  [216,43,'Runaway Railway|米奇和米妮的失控列车',2],
  [289,90,'Small World|小小世界',1],
  [222,150,'Castle|睡美人城堡',1],
  [148,156,'Big Thunder|巨雷山',5],
  [52,167,'Tiana’s Bayou|蒂安娜河湾',4],
  [62,221,'Haunted Mansion|幽灵公馆',6],
  [144,228,'Pirates|加勒比海盗',6],
  [137,282,'Indiana Jones|印第安纳琼斯',7],
  [311,155,'Matterhorn|马特洪峰',1],
  [228,301,'Railroad|迪士尼铁路',0]
 ].map(([x,y,label,i])=>[x,y,label,locations[i][3],locations[i][4]]);
 const food=[
 [102,65,'Docking Bay 7','Docking Bay 7 Food and Cargo','Galaxy’s Edge · Quick-service meals near the Millennium Falcon.|星球大战园区 · 千年隼号附近的快餐厅。'],
 [221,41,'Café Daisy','Café Daisy','Mickey’s Toontown · Pizza and hot dogs.|米奇卡通城 · 披萨和热狗。'],
 [56,154,'Hungry Bear','Hungry Bear Barbecue Jamboree','Bayou Country · Barbecue by the river.|河湾区 · 河边烧烤餐厅。'],
 [190,112,'Red Rose','Red Rose Taverne','Fantasyland · Quick-service dining near the castle.|幻想世界 · 城堡附近的快餐厅。'],
 [141,192,'Rancho','Rancho del Zocalo Restaurante','Frontierland · Mexican food near Big Thunder Mountain.|西部世界 · 巨雷山附近的墨西哥餐厅。'],
 [63,224,'Tiana’s Palace','Tiana’s Palace','New Orleans Square · Gumbo and New Orleans classics.|新奥尔良广场 · 秋葵浓汤和当地风味菜。'],
 [162,277,'Bengal BBQ','Bengal Barbecue','Adventureland · Grilled skewers near Indiana Jones Adventure.|探险世界 · 印第安纳琼斯附近的烤串。'],
 [276,238,'Plaza Inn','Plaza Inn','At the end of Main Street, facing the central hub. Fried chicken at lunch and dinner.|美国小镇大街尽头，面向中央广场，午餐和晚餐供应炸鸡。'],
 [329,174,'Galactic Grill','Galactic Grill','Tomorrowland · Burgers and quick meals.|明日世界 · 汉堡和快餐。']
 ];
 const services=[
 [154,300,'Info · WC|咨询 · WC','City Hall · Guest Relations|市政厅 · 游客服务','Just inside the entrance, left of Town Square. Ask here for assistance or accessibility information. Restrooms nearby.|入园后位于小镇广场左侧，可咨询无障碍服务。附近有洗手间。'],
 [282,278,'Lockers|储物柜','Main Street lockers|美国小镇大街储物柜','On the right as you walk toward the castle, down the side street near Market House.|面向城堡，在大街右侧 Market House 附近的小街内。'],
 [277,226,'✚ First Aid|✚ 急救','First Aid · Baby Care Center|急救站 · 婴儿护理中心','At the castle end of Main Street, beside the Plaza Inn. The Baby Care Center is next door.|美国小镇大街靠城堡一端，在 Plaza Inn 旁。婴儿护理中心紧邻急救站。'],
 [315,321,'Rentals|租赁处','Strollers & wheelchairs|婴儿车和轮椅租赁','Outside the gates, on the right facing Disneyland Park. Check availability on arrival.|面向乐园大门，入口外右侧。数量以当天为准。'],
 [64,151,'WC','Bayou Country · WC|河湾区 · 洗手间','Near Hungry Bear Barbecue Jamboree.|在 Hungry Bear 烧烤餐厅附近。'],
 [85,233,'WC','New Orleans Square · WC|新奥尔良广场 · 洗手间','Near the Disneyland Railroad station and Tiana’s Palace.|迪士尼铁路车站及 Tiana’s Palace 附近。'],
 [182,208,'WC','Adventureland · WC|探险世界 · 洗手间','Near the entrance to Adventureland, by the Tiki Room.|探险世界入口，靠近提基神殿。'],
 [149,113,'WC','Fantasyland · WC|幻想世界 · 洗手间','Near the path between Fantasyland and Frontierland.|幻想世界与西部世界之间的通道附近。'],
 [244,46,'WC','Toontown · WC|卡通城 · 洗手间','Near the center of Mickey’s Toontown.|米奇卡通城中心附近。'],
 [114,61,'WC','Galaxy’s Edge · WC|星球大战 · 洗手间','Near the marketplace on Batuu.|巴图星市集附近。'],
 [345,192,'WC','Tomorrowland · WC|明日世界 · 洗手间','Near the Space Mountain and Pizza Planet area.|太空山与 Pizza Planet 附近。']
 ];
 root.innerHTML=`<section class="insidePark"><div class="parkTop"><b>${L('Disneyland Park','迪士尼乐园')}</b><a target="_blank" rel="noopener" href="${mapURL}">${L('Disney map · PDF ↗','官方地图 · PDF ↗')}</a></div>
 <div class="parkTabs"></div>
 <div class="parkPlan"><svg viewBox="0 0 390 350" aria-hidden="true">
 <rect width="390" height="350" fill="#dfefdd"/>
 <path d="M15 154Q3 41 132 31Q244 -31 311 70Q408 161 359 252Q327 296 235 326L183 326Q30 290 15 154Z" fill="#c5e1c1" stroke="#96bf9a" stroke-width="2" stroke-dasharray="3 3"/>
 <g stroke="#fffaf0" stroke-width="5" stroke-linejoin="round">
 <path fill="#dfc4a4" d="M19 108Q40 29 155 33L173 81 118 112 74 100Z"/>
 <path fill="#ffd4a2" d="M152 31Q223 -19 281 37L269 66 173 81Z"/>
 <path fill="#f0d1e7" d="M173 81L278 62 313 111 264 184 212 189 158 139Z"/>
 <path fill="#f7dbad" d="M107 126L163 93 194 158 214 190 167 220 104 198Z"/>
 <path fill="#a1d6c1" d="M18 104L80 108 64 189 38 214Q1 184 18 104Z"/>
 <path fill="#d6c8ed" d="M38 204L103 199 129 240 82 266Z"/>
 <path fill="#a7d6a9" d="M85 266L134 213 207 212 191 312 133 296Z"/>
 <path fill="#b4ddfa" d="M250 198L309 95Q388 111 366 215L314 286 253 248Z"/>
 <path fill="#ffdbbe" d="M194 314L207 214H249L257 314Z"/>
 </g>
 <path fill="#79c6eb" d="M54 121C69 66 151 97 134 142S113 218 78 206Q35 195 54 121"/>
 <path fill="#99c395" d="M69 128Q89 94 119 121L94 183Q59 192 69 128"/>
 <path d="M221 336L226 200 227 145 M148 258Q147 214 226 200L338 190 M148 177L226 200 300 126 M219 105L221 64 M96 73L167 93" stroke="#fff9e9" stroke-width="7" fill="none"/>
 <circle cx="226" cy="201" r="22" fill="#fffaf0"/><circle cx="226" cy="201" r="13" fill="#95c790"/>
 <path fill="#675298" stroke="white" stroke-width="1.7" d="M211 184V165L217 155 222 165V153L227 142 232 153V165L237 155 242 165V184Z"/>
 <path d="M221 184V176Q227 166 232 176V184" fill="white"/>
 <path fill="#95c394" d="M25 263l10-20 10 20h-5l9 14H21l9-14zm293-188 10-20 10 20h-5l9 14h-28l9-14z"/>
 <path d="M362 42V14l-6 14 6-3 6 3-6-14" fill="#476555" stroke="#476555"/>
 <text x="362" y="12">N</text>
 <text x="222" y="339">${L('↑ Entrance','↑ 主入口')}</text>
 <text x="56" y="335">${L('Schematic','园区示意图')}</text></svg><div class="parkPins"></div></div>
 <div class="parkDetail" aria-live="polite"></div></section>`;
 const tabs=root.querySelector('.parkTabs'),pins=root.querySelector('.parkPins'),detail=root.querySelector('.parkDetail');
 function show(k){
  const list=[locations,food,services,rides][k];
  pins.replaceChildren();pins.dataset.kind=k;
  [...tabs.children].forEach((el,i)=>el.setAttribute('aria-pressed',Number(el.dataset.layer)===k));
  for(const [x,y,label,name,description] of list){
   const b=document.createElement('button');b.type='button';b.textContent=dual(label);b.setAttribute('aria-label',k===3?dual(label)+' · '+dual(name):dual(name));
   b.style.left=x/3.9+'%';b.style.top=y/3.5+'%';
   b.onclick=()=>{
    for(const other of pins.children)other.setAttribute('aria-pressed',other===b);
    detail.innerHTML='<b>'+esc(dual(name))+'</b><span>'+esc(dual(description))+'</span>';
   };
   pins.append(b);
  }
  pins.firstChild.click();
 }
 for(const [k,label] of [[0,L('Lands','园区')],[3,L('Rides','游乐项目')],[1,L('Food','餐饮')],[2,L('Services & WC','服务及洗手间')]]){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.layer=k;b.onclick=()=>show(k);tabs.append(b);
 }
 show(0);
}
