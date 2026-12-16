// Assemble actual browser captures locally. These files are excluded from dist and git.
const fs = require('node:fs'),
  out = 'previews.local/campus/';
const timing = ['before', 'after'].map((k) => JSON.parse(fs.readFileSync(out + 'motion-' + k + '.json')));
const metrics = timing[1]
  .map((row) => {
    const old = timing[0].find((r) => r.mobile === row.mobile && r.mode === row.mode);
    return (
      '<tr><th>' +
      (row.mobile ? '手機模擬' : '桌面') +
      ' · ' +
      (row.mode === 'guide' ? '導覽' : '自由探索') +
      '</th><td>' +
      old.fps +
      ' → ' +
      row.fps +
      '</td><td>' +
      old.p95 +
      ' → ' +
      row.p95 +
      ' ms</td><td>' +
      old.stats.draws +
      ' → ' +
      row.stats.draws +
      '</td><td>' +
      row.long +
      '</td></tr>'
    );
  })
  .join('');
const shots = {
  'walk-amr-robot': '方向鍵往左 · 停在機器人前',
  'walk-drone': '方向鍵往右 · 停在無人機前',
  'guide-entry': '入口直行',
  'guide-fork': '往工作室與咖啡庭院的岔路',
  'guide-overhead': '中央步道與圓弧分岔',
  'guide-rear': '後排展區與腳踏車方向',
  'guide-cafe': '咖啡庭院',
  'follow-ai-pc': 'AMR 走到 AI PC',
  'follow-drone': 'AI PC 走到無人機',
  'bike-bay': '後方車位與嬰兒車',
  'ride-avenue': '從後方騎向庭院',
  'map-bike': '腳踏車旁',
  'map-narrow': '320 像素窄螢幕',
  boundary: '範圍提示',
  'boundary-gate': '門外步道終點',
  'map-walk': '沿入口走道移動',
  'map-outside': '走出拱門',
  'map-seat': '長椅入座',
  'map-babyflow': 'BabyFlow 展台前',
  'map-esg-board-game': 'Wi-Thrive 展台前',
  'map-cafe': '咖啡庭院',
  'map-kiosk': '導覽機旁',
  'rail-57': '先抬起雙手',
  'rail-84': '越過前欄',
  'rail-96': '托穩寶寶',
  'rail-121': '提起包巾',
  'rail-137': '退回床外',
  'bike-frame': '藍色公路車 · 車架近照',
  'bike-side': '往公路車方向環看',
  'cat-invite': '橘貓來打招呼',
  'cat-pet': '摸摸小貓',
  'cat-joy': '小貓開心地抬頭',
  'dog-invite': '小白狗來打招呼',
  'dog-pet': '摸摸小狗',
  'dog-joy': '小狗開心地搖尾巴',
  'run-out': '小貓跑出畫面',
  depart: '小狗跑出畫面',
  rub: '蹭蹭腳邊',
  follow: '跟著訪客走一小段',
  clock: '時間與光線',
  profile: '認識 Jack',
  meet: '與 Jack 見面',
  cradle: 'Jack 抱起寶寶',
  'directory-care': '導覽機旁的問候',
  'coffee-hello': '庭院問候',
  lit: '白天展台下方燈光',
  'lit-night': '夜間投射燈',
  sip: '拿起飲料',
  bite: '吃餅乾',
  finished: '享用完畢',
  phone: '休息時看手機',
  'relax-care': '轉頭聽 Jack 說話',
  'bike-menu': '公路車路線',
  'ride-studio': '經過工作室',
  'ride-gallery': '經過展覽館',
  'ride-coffee': '騎去喝咖啡',
  'ride-lab': '騎過實驗室',
  'at-counter': 'Jack 回到櫃檯',
  pastry: '點心玻璃櫃',
  'car-orbit-5': '模型車展示櫃',
  barista: 'Jack 從櫃檯走出來',
  treat: '吃點心',
  'hands-down': '吃完後手放在腿上',
  lap: '放下手機',
  'resume-phone': '繼續看手機',
  drinks: '咖啡庭院 · 四款飲品',
  loading: '載入選項',
  farewell: '門外道別',
  kiosk: '入口地圖導覽牌',
  work: 'Jack 的工作室',
  souvenir: '拱門合照',
  welcome: '接待廣場',
  boy: '男生 · 黃色後背包',
  boyface: '男生近景',
  girl: '女生 · 焦糖色斜背包',
  girlface: '女生近景',
  bag: '側面 · 包身與背帶',
  strap: '背面 · 肩帶走向',
  sage: '鼠尾草綠',
  brick: '磚紅',
  navy: '海軍藍',
  pose: '動作 · 比 YA',
  'male-brick': '男生 · 磚紅',
  'pack-navy': '男生 · 海軍藍',
  natural: '自然',
  happy: '喜',
  angry: '怒',
  sad: '哀',
  laugh: '樂',
  info: '服務台與拍貼機',
  desk: '螢幕、鍵盤、名片與簡介',
  'desk-night': '資訊球燈 · 夜間',
  screen: 'MoldMage 螢幕與模具',
  speech: 'AI PC 開場白',
  offer: 'Jack 送咖啡',
  received: '訪客接杯',
  seated: '庭院入座',
  tea: '直接入座',
  'bench-tea': '長椅旁的點心',
  booth: '入口左轉到拍貼機',
  'check-in': 'Jack 主動關心',
  keys: '操作說明',

  map: '園區平面圖',
  arch: '回望入口拱門',
  serve: 'Jack 請你喝咖啡',
  ride: '騎一圈',
  sit: '長椅休息',
  terrace: '庭院座椅與模型車',
  stamps: '拍貼機選景與蓋章',
  wardrobe: '訪客裝扮',
  jump: '跳躍',
  pair: '咖啡庭院合照',
  camera: '實驗室合照（測試鏡頭）',
  'esg-board-game': 'Wi-Thrive · ESG 桌遊',
  'tour-babyflow': 'BabyFlow',
  'tour-angleasy': 'Angleasy',
  'tour-moldmage': 'MoldMage',
  'tour-amr-robot': 'Wifundity AMR',
  babyflow: 'BabyFlow',
  angleasy: 'Angleasy',
  'amr-robot': 'Wifundity AMR',
  'ai-pc': 'AI PC',
  drone: 'Drone System',
  'tour-drone': 'Drone System',
  'tour-esg-board-game': 'Wi-Thrive',
  'tour-ai-pc': 'AI PC',
  entry: '接待廣場',
  front: 'Jack 正面',
  side: '側面',
  back: '背面',
  close: '臉部近景',
  wave: '揮手',
  walk: '步行',
  visitor: '訪客近景',
  pack: '訪客背包',
  free: '自由探索',
  lab: '抵達 AI 實驗室',
  decision: 'MoldMage 決策',
  night: '夜間感應燈',
  cafe: '咖啡庭院',
  postcard: '紀念卡',
  menu: '全站選單',
};
function grid(prefix, names) {
  return names
    .split(' ')
    .map((n) => {
      const url = prefix + '-' + n + '.jpg';
      return (
        '<figure><a href="' +
        url +
        '"><img loading="lazy" decoding="async" src="' +
        url +
        '" alt="' +
        shots[n] +
        '"></a><figcaption>' +
        shots[n] +
        '</figcaption></figure>'
      );
    })
    .join('');
}
const html = `<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jack’s Product Campus · v1 · 互動更新</title>
<style>
*{box-sizing:border-box}body{color:#142e4c;background:#faf7ed;margin:auto;max-width:1150px;padding:4vw 20px 60px;font:16px/1.65 system-ui,sans-serif}
h1{font-size:clamp(30px,5vw,62px);line-height:1.12;letter-spacing:-.04em;margin:.28em 0}h2{margin:48px 0 14px}
a{color:#125968;font-weight:600;text-underline-offset:4px}nav{display:flex;flex-wrap:wrap;gap:12px;margin:20px 0 34px}nav a{padding:10px 18px;border-radius:26px;background:#142e4c;color:white;text-decoration:none}nav a:first-child{background:#ffcd43;color:#142e4c}
small{color:#83580f;font-weight:750;letter-spacing:2px}
section{display:grid;gap:16px;grid-template-columns:repeat(2,1fr)}img,video{display:block;width:100%;border-radius:17px;border:1px solid #10284514}
figure{margin:0}figcaption{padding:.4em .5em .8em;font-weight:600}.phone{grid-template-columns:repeat(4,1fr)}
div{overflow:auto}table{border-collapse:collapse;width:100%;text-align:left;white-space:nowrap}td,th{padding:11px;border-bottom:1px solid #14324d29}p{max-width:820px}
@media(max-width:660px){section{grid-template-columns:1fr}.phone{grid-template-columns:repeat(2,1fr)}}
</style><small>PREVIEW 07　 /　2026.12.14</small>
<h1>Jack’s Product Campus</h1>
<p>點上衣圖示試穿搭，點園區導覽找展品。按 ? 或點鍵盤圖示可看操作說明。以下是本機 Chrome 截圖，點圖可放大。</p>
<nav><a href="http://127.0.0.1:8096/campus-preview">進入園區 →</a><a href="card.png" download="Jack-Chen-business-card.png">下載名片 PNG</a></nav>
<h2 id="walk">地面導引與 Jack 的路線</h2>
<p>從拱門直走到腳踏車，第一個岔路可以左轉去工作室、右轉去咖啡庭院。再往前走，兩側是 AI 實驗室和產品展覽館。沿著機器人、筆電、無人機來回走，Jack 會在靠展台的一側同行。下面兩段錄影只擷取 3D 畫面，操作介面和對話框請見截圖。</p>
<section><figure><video controls playsinline muted preload="metadata" poster="d-follow-ai-pc.jpg" src="escort.webm"></video><figcaption>實際操作錄影 · AMR → AI PC → Drone</figcaption></figure>
<figure><video controls playsinline muted preload="metadata" poster="d-farewell.jpg" src="wave.webm"></video><figcaption>實際操作錄影 · 走出拱門再返回</figcaption></figure></section>
<section>${grid('d', 'guide-entry guide-overhead follow-ai-pc follow-drone walk-amr-robot walk-drone')}</section>
<section class="phone">${grid('m', 'guide-fork guide-overhead follow-ai-pc follow-drone')}</section>
<h2 id="farewell">走出拱門</h2><p>從園區導覽選入口，點「走出拱門」。Jack 會揮手，小貓和小狗從另一側跑來道別。走回園區後，牠們才會分頭離開。到了步道盡頭，畫面會提示換個方向。</p>
<section>${grid('d', 'farewell boundary-gate')}</section>
<section class="phone">${grid('m', 'farewell boundary-gate map-bike map-narrow')}</section>
<h2 id="bike">藍色公路車</h2><p>公路車斜停在園區後方，後面有一台嬰兒車。可以騎一圈，或從這裡騎往咖啡庭院。</p>
<section>${grid('d', 'bike-bay ride-avenue')}</section>
<section class="phone">${grid('m', 'bike-bay ride-gallery ride-lab ride-coffee')}</section>
<h2 id="location">You are here · 訪客位置</h2><p>移動後點「園區導覽」，紅點標示訪客當下的位置。入口右側的導覽牌也會同步更新。地圖放大了較小的展台，方便點選。</p>
<section>${grid('d', 'map map-bike map-seat map-outside')}</section>
<section class="phone">${grid('m', 'map-walk map-esg-board-game map-kiosk map-outside')}</section>
<h2 id="babyflow">BabyFlow · 抱起與放回</h2><p>前欄先降下，Jack 抬手越過欄杆，托住寶寶再抱起。放回時，雙手離開後前欄才升回。以下近照使用側面測試鏡頭。</p>
<section>${grid('d', 'rail-57 rail-84 rail-96 rail-121 rail-137 cradle')}</section>
<h2 id="pets">來找你的橘貓與小白狗</h2>
<p>選「自己逛」後留在入口。第一次摸過橘貓後，等牠離開畫面約 4 秒，小白狗就會出發。摸摸牠，這次牠會多留一會兒，接下來也會更常來。牠們沿著走道離開，轉動鏡頭跟拍時也會繼續跑，直到尾巴離開畫面。</p>
<section><figure><video controls playsinline muted preload="metadata" poster="d-run-out.jpg" src="cat-exit.webm"></video><figcaption>小貓跟隨與離場</figcaption></figure>
<figure><video controls playsinline muted preload="metadata" poster="d-depart.jpg" src="dog-exit.webm"></video><figcaption>小狗離場</figcaption></figure></section>
<section>${grid('d', 'cat-invite cat-pet dog-invite dog-pet')}</section>
<section class="phone">${grid('m', 'cat-pet run-out dog-pet depart')}</section>
<h2>在庭院休息</h2><p>吃完一片餅乾後，手會回到腿上。點心吃完、飲料喝完後，訪客會說出感想。Jack 過來時，訪客會轉頭聽他說話，接著放下手機。待一會兒沒動，就會再拿起手機。</p>
<section>${grid('d', 'pastry car-orbit-5 at-counter treat hands-down finished phone barista relax-care lap')}</section>
<section class="phone">${grid('m', 'phone relax-care lap resume-phone')}</section>
<h2>騎車看看園區</h2><section>${grid('d', 'bike-menu ride-gallery ride-studio ride-coffee')}</section>
<h2>導覽與人物</h2><section>${grid('d', 'clock profile directory-care coffee-hello lit lit-night meet cradle')}</section>
<h2>入口與道別</h2><p>入口右側導覽牌使用實際的園區地圖。由「園區導覽」點「入口」，再選「走出拱門」，Jack 會跑到門口道別。也可以自己往門外走，再隨時回來。</p>
<section>${grid('d', 'loading welcome arch kiosk booth work')}</section>
<h2>訪客穿搭</h2><p>角色在上方切換，穿搭和動作分列兩側，觀看角度在下方。選一套配色，外套、內搭、褲裝和鞋子會一起變化。女生配焦糖色斜背包，男生配黃色後背包。</p>
${grid('d', 'sage')}<section>${grid('d', 'girl boy bag strap brick navy male-brick pack-navy girlface boyface')}</section>
<h2>手機穿搭與動作</h2><p>手機畫面下方可切換穿搭與動作。點「Jack」可看表情。畫面以 390 × 844 的行動裝置模擬。</p>
<section class="phone">${grid('m', 'sage pose strap laugh')}</section>
<h2>Jack 的表情</h2><section>${grid('d', 'happy angry sad laugh')}</section>
<h2>服務台與導覽</h2><p>入口左轉直達拍貼機。自由探索時暫停約 9 秒，Jack 會主動詢問是否需要協助。</p>
<section>${grid('d', 'keys check-in desk desk-night')}</section>
<h2>七件展品</h2><p>每一站各有三句開場白。第一次抵達隨機選一句，再次到訪會換下一句。</p>
<section>${grid('d', 'screen decision tour-babyflow tour-angleasy tour-amr-robot speech tour-drone tour-esg-board-game')}</section>
<h2>咖啡與拍貼</h2><p>有美式咖啡、拿鐵、卡布奇諾、鮮奶茶四種選擇。Jack 送上飲料，訪客接杯後先說「謝謝！」，再到最近的座位休息。直接坐下也有飲料與點心。到拍貼機可以選場景、勾選作品標籤，下載合照。</p>
<nav><a href="d-postcard.png" download="Jack-Campus.png">入口合照 PNG</a><a href="m-postcard.png" download="Jack-Campus-Lab.png">實驗室合照 PNG</a></nav>
<section>${grid('d', 'drinks offer received seated bench-tea stamps postcard pair')}</section>
<h2>手機探索</h2><section class="phone">${grid('m', 'loading welcome arch farewell info kiosk booth work screen speech tour-drone tour-esg-board-game drinks offer received seated')}</section>
<h2>本機瀏覽效能</h2>
<div><table><tr><th>Chrome · 園區初版 → 目前預覽</th><th>平均 FPS</th><th>第 95 百分位幀時間</th><th>終點繪圖呼叫</th><th>修改後超過 50 ms 的幀數</th></tr>${metrics}</table></div>
<p>本機開發伺服器，Chrome 桌面 1312 × 840 及手機觸控模擬 390 × 844，DPR 2。無 CPU 或網路限速。量測從入口走到 MoldMage，以及交替前進與後退 12 秒的 WebGL 畫面提交間隔。幀時間愈低愈好。這是單次比較，溫度、其他分頁及 GPU 負載都會影響結果。尚未在實體手機上測試。</p>
<p>Jack 採 Blender 重建的綁骨模型，動作由網頁驅動。訪客使用程式曲面模型。下一步美術可以加強髮際、衣領、手部接觸與表情細節。</p></html>`;
fs.writeFileSync(out + 'review.html', html);
