/* ===== CHAPTER 5: THE INTERNET ===== */
chap(5, `The internet connects computers all over the world. Let us see how it works, and how to use it.`, ['What it is','How it reaches your home','Wi-Fi','How messages travel','Websites','The web browser','Addresses','Searching','Email','Video calls']);

add({ch:5, title:'What is the internet?',
  text:`The <b>internet</b> is millions of computers all over the world, <b>connected together</b>, so they can send each other messages, pictures and videos in the blink of an eye.`,
  tipT:'🛣️ Think of it like this', tip:`The world's road system, but for information instead of cars. Messages zoom along the roads from one computer to another.`,
  art:() => {
    const pts = [[130,95,'💻'],[670,95,'📱'],[70,250,'🏠'],[730,250,'🏢'],[130,405,'🏥'],[670,405,'🏫'],[400,40,'🖥️'],[400,462,'📺']];
    const pairs = [[0,5],[1,4],[2,3],[6,7],[0,3],[1,2],[6,4],[7,1]];
    const cs = ['#e53965','#ffb020','#23a455','#7c4dff'];
    return SVG(
      P(400,250,1,'pop',.1,A('pulse',0,D.globe(150))) +
      pairs.map(([a, b], i) => { const d = `M${pts[a][0]} ${pts[a][1]}Q400 250 ${pts[b][0]} ${pts[b][1]}`; return `<path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-opacity=".85" class="dash"/>` + mover(d, 2.6 + (i % 3) * .5, .8 + i * .3, dot(cs[i % 4], 7)); }).join('') +
      pts.map((p, i) => bub(p[0], p[1], p[2], ['#d6f5ff','#ffe3c2','#dff7df','#efe3ff'][i % 4], .3 + i * .12, 34)).join('')
    );
  }});

add({ch:5, title:'How the internet gets into your home',
  text:`You pay an <b>internet provider</b> (often your phone or cable company). A cable brings the internet into your home, to a box called a <b>router</b>.<br><br>The router shares the internet with all your devices.`,
  tipT:'🚥 The box with lights', tip:`If the internet stops working, try this: unplug the router, wait 30 seconds, and plug it back in. It fixes problems surprisingly often!`,
  art:() => SVG(
    `<rect x="0" y="375" width="800" height="125" fill="#ecd9b8"/><rect x="0" y="370" width="800" height="8" fill="#7fc97f"/>` +
    P(40,150,1,'drop',.1,`<rect width="150" height="225" rx="6" fill="#5d6bff"/>${[0,1,2,3,4,5].map(r => [0,1,2].map(c => `<rect x="${18 + c * 42}" y="${18 + r * 34}" width="28" height="20" rx="3" fill="#cfe1ff"/>`).join('')).join('')}<path d="M110 0V-50M95 -40L110 -50L125 -40" stroke="#3d4466" stroke-width="5" fill="none"/>`) +
    rings(150,100,30,'#5d6bff',2,4) +
    lab(115,62,'Internet provider','#3f51b5',.6,17) +
    `<path d="M120 375V430H500V350" fill="none" stroke="#3d4466" stroke-width="9"/><path d="M120 375V430H500V350" fill="none" stroke="#ffd23f" stroke-width="3" class="dash"/>` +
    mover('M120 375V430H500V350',2.4,.8,dot('#ffb020',8)) + mover('M120 375V430H500V350',2.4,2,dot('#e53965',8)) +
    lab(300,470,'Cable under the ground','#4f5578',1,17) +
    P(420,85,1,'pop',.4,`<path d="M0 105L170 0L340 105z" fill="#ff7a59"/><rect x="20" y="105" width="300" height="180" fill="#fff4e0"/>`) +
    rings(500,320,40,'#2f80ed',3,5,2.4) +
    P(465,290,.55,'pop',.9,D.router()) +
    lab(500,265,'Router','#2f80ed',1.2,17) +
    P(580,250,.4,'pop',1.4,D.laptop(D.desk(8,9,184,114))) +
    P(690,240,.5,'pop',1.6,D.phone(D.desk(5,12,54,94))) +
    P(650,170,1,'pop',1.8,D.wifi('#2f80ed',.8)) +
    tx(660,140,'Wi-Fi',{fs:20,c:'#2f80ed',cls:'fade',dl:1.9})
  )});

add({ch:5, title:'Wi-Fi: internet through the air',
  text:`<b>Wi-Fi</b> sends the internet through the air using invisible radio waves, so no cable is needed.<br><br>To join, choose your network's <b>name</b> from the list and type its <b>password</b>.`,
  tipT:'🏷️ Look for the sticker', tip:`The Wi-Fi name and password are often printed on a sticker on the router itself.`,
  art:() => SVG(
    rings(280,290,150,'#2f80ed',4,6,3) +
    P(150,230,2,'pop',.1,D.router()) +
    P(520,90,.7,'pop',.6,D.laptop(D.desk(8,9,184,114))) + P(560,62,1,'pop',.8,D.wifi('#23a455',.55)) +
    P(690,230,.75,'pop',.9,D.phone(D.desk(5,12,54,94))) + P(714,212,1,'pop',1.1,D.wifi('#23a455',.5)) +
    P(520,300,.6,'pop',1.2,D.tablet(D.desk(9,12,112,146))) + P(560,280,1,'pop',1.4,D.wifi('#23a455',.5)) +
    P(70,395,1,'rise',1.6,`<rect width="380" height="90" rx="14" fill="#fffbe6" stroke="#e3b100" stroke-width="3" stroke-dasharray="8 6"/><text x="20" y="38" font-size="21" font-weight="800" fill="#1d2140">Wi-Fi name: <tspan fill="#2f80ed">HOME-1234</tspan></text><text x="20" y="72" font-size="21" font-weight="800" fill="#1d2140">Password: <tspan fill="#e53965">blue-tiger-58</tspan></text>`) +
    tx(260,385,'Sticker on the router (example)',{fs:16,c:'#7a5b00',cls:'fade',dl:1.7})
  )});

add({ch:5, title:'How a message travels',
  text:`When you send a message, the computer cuts it into small pieces called <b>packets</b>. Each piece finds its own way through many computers, then they are put back together at the other end.<br><br>Press <b>Send</b> and watch!`,
  tipT:'🧩 Like a puzzle in the post', tip:`Imagine mailing a puzzle as separate envelopes, each with the address and its piece number. They can travel different roads and still be put back together.`,
  art:() => {
    const N = {Y:[150,240], R1:[280,110], R2:[280,370], R3:[420,240], R4:[560,110], R5:[560,370], S:[650,240]};
    const L = [['Y','R1'],['Y','R2'],['R1','R3'],['R2','R3'],['R1','R4'],['R3','R4'],['R3','R5'],['R2','R5'],['R4','S'],['R5','S']];
    let s = L.map(([a, b]) => `<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}" stroke="#c5cdf0" stroke-width="7" stroke-linecap="round"/>`).join('');
    ['R1','R2','R3','R4','R5'].forEach(k => s += T(N[k][0], N[k][1], `<circle r="24" fill="#3f51b5"/><path d="M-10 -4h20M10 -4l-6-6M-10 4h20M-10 4l6 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`));
    s += P(30,190,.55,'pop',.1,D.laptop(`<rect x="8" y="9" width="184" height="114" fill="#ffe9d6"/>` + T(100,70,D.face({hair:'#c9c9c9',glasses:1,shirt:'#e53965'}),.68))) + tx(85,312,'You',{fs:22,c:'#e53965'});
    s += P(660,190,.55,'pop',.2,D.laptop(`<rect x="8" y="9" width="184" height="114" fill="#e3f0ff"/>` + T(100,70,D.face({hair:'#6b4a2f',shirt:'#23a455'}),.68))) + tx(715,312,'Sam',{fs:22,c:'#23a455'});
    s += `<rect x="30" y="20" width="250" height="50" rx="12" fill="#fff" stroke="#e53965" stroke-width="3"/><text x="155" y="54" font-size="22" font-weight="900" fill="#e53965" text-anchor="middle">"See you Sunday!"</text>`;
    s += `<g id="slots">${[0,1,2,3].map(i => `<rect x="${430 + i * 88}" y="430" width="80" height="46" rx="10" fill="#f1f3f9" stroke="#c5cdf0" stroke-width="3"/><text class="sl" x="${470 + i * 88}" y="461" font-size="20" font-weight="900" fill="#23a455" text-anchor="middle"></text>`).join('')}</g><text x="420" y="461" font-size="18" font-weight="800" fill="#4f5578" text-anchor="end">Sam receives:</text>`;
    const cols = ['#e53965','#ff8a00','#7c4dff','#00a3a3'];
    s += cols.map((c, i) => `<g class="pk" style="display:none">${T(-28,-19,D.env(c,56,38))}<circle cx="24" cy="-18" r="13" fill="${c}"/><text x="24" y="-12" font-size="16" font-weight="900" fill="#fff" text-anchor="middle">${i + 1}</text></g>`).join('');
    return SVG(s) + `<button class="bigbtn" id="snd">✉ Send the message</button>`;
  },
  init(el, ctx){
    const N = {Y:[150,240], R1:[280,110], R2:[280,370], R3:[420,240], R4:[560,110], R5:[560,370], S:[650,240]};
    const routes = [['Y','R1','R4','S'],['Y','R2','R5','S'],['Y','R1','R3','R5','S'],['Y','R2','R3','R4','S']];
    const words = ['See ','you ','Sun','day!'];
    const pk = [...el.querySelectorAll('.pk')], sl = [...el.querySelectorAll('.sl')], btn = el.querySelector('#snd');
    let running = false;
    btn.onclick = () => {
      if (running) return; running = true; btn.textContent = '✉ Sending…';
      sl.forEach(t => t.textContent = '');
      const t0 = performance.now(), dur = [2600, 2900, 3700, 4000], delay = [0, 300, 600, 900];
      const done = [false, false, false, false];
      ctx.raf(now => {
        let all = true;
        routes.forEach((r, i) => {
          const pts = r.map(k => N[k]);
          let t = (now - t0 - delay[i]) / dur[i];
          if (t < 0){ all = false; return; }
          if (t >= 1){ t = 1; if (!done[i]){ done[i] = true; sl[i].textContent = words[i].trim(); pk[i].style.display = 'none'; } return; }
          all = false;
          const seg = pts.length - 1, f = t * seg, k = Math.min(seg - 1, Math.floor(f)), u = f - k;
          const x = pts[k][0] + (pts[k + 1][0] - pts[k][0]) * u, y = pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u;
          pk[i].style.display = ''; pk[i].setAttribute('transform', `translate(${x} ${y})`);
        });
        if (all){ running = false; btn.textContent = '🎉 Message complete! Send again?'; confetti(el, 40); return false; }
      });
    };
  }});

add({ch:5, title:'Websites live on servers',
  text:`A <b>website</b> is a set of pages stored on a powerful computer called a <b>server</b>.<br><br>When you visit a website, your computer <b>asks</b> the server for a page, and the server <b>sends it back</b>, all in about a second.`,
  tipT:'📚 Like a library', tip:`The server is a library that never closes. You ask for a book (a web page) and a copy is sent straight to your screen.`,
  art:() => SVG(
    P(60,170,.95,'pop',.1,D.laptop(`<g class="ws-page"><rect x="8" y="9" width="184" height="114" fill="#fff"/><rect x="8" y="9" width="184" height="24" fill="#2f80ed"/><text x="100" y="27" font-size="13" font-weight="900" fill="#fff" text-anchor="middle">Weather Today</text><text x="60" y="88" font-size="40" text-anchor="middle">☀️</text><text x="140" y="85" font-size="26" font-weight="900" fill="#1d2140" text-anchor="middle">72°</text></g>`)) +
    tx(155,380,'Your computer',{fs:22,c:'#3f51b5'}) +
    [0,1,2].map(i => P(540 + i * 72,150,.85,'pop',.3 + i * .15,D.rack())).join('') +
    tx(645,310,'Server',{fs:24,c:'#3f51b5'}) + tx(645,338,'stores websites',{fs:18,c:'#4f5578',w:700}) +
    `<path d="M290 205H530" stroke="#c5cdf0" stroke-width="5" stroke-dasharray="8 8"/><path d="M290 265H530" stroke="#c5cdf0" stroke-width="5" stroke-dasharray="8 8"/>` +
    `<g class="ws-req">${T(280,182,D.env('#e53965',46,32))}</g>` +
    `<g class="ws-res">${T(492,240,`<rect width="42" height="50" rx="4" fill="#fff" stroke="#2f80ed" stroke-width="3"/><rect x="5" y="6" width="32" height="8" fill="#2f80ed"/><text x="21" y="40" font-size="18" text-anchor="middle">☀️</text>`)}</g>` +
    tx(410,190,'1. "Weather page, please!"',{fs:18,c:'#e53965',halo:5}) +
    tx(410,320,'2. "Here it is!"',{fs:18,c:'#2f80ed',halo:5})
  )});

add({ch:5, title:'The web browser',
  text:`A <b>web browser</b> is the app you use to visit websites. Common ones are <b>Google Chrome</b>, <b>Microsoft Edge</b>, <b>Safari</b> and <b>Firefox</b>.<br><br>They all look much the same.`,
  tipT:'⬅️ Made a wrong turn?', tip:`Press the <b>Back</b> arrow in the top corner to return to the page you were on before.`,
  art:() => SVG(
    P(30,50,1,'pop',.1,
      `<rect width="740" height="420" rx="16" fill="#e7eaf3"/>` +
      `<path d="M20 42V18Q20 10 28 10H190Q198 10 198 18V42z" fill="#fff"/><text x="40" y="33" font-size="16" font-weight="800" fill="#1d2140">☀️ Weather</text><text x="182" y="32" font-size="14" fill="#9aa0bb" text-anchor="end">✕</text>` +
      `<path d="M204 42V20Q204 13 211 13H356Q363 13 363 20V42z" fill="#d6dbea"/><text x="222" y="34" font-size="16" font-weight="800" fill="#4f5578">📰 News</text>` +
      `<rect x="0" y="42" width="740" height="48" fill="#fff"/>` +
      `<circle cx="38" cy="66" r="16" fill="#eef1f8"/><path d="M45 66H31M37 60L31 66L37 72" stroke="#1d2140" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<circle cx="82" cy="66" r="16" fill="#eef1f8"/><path d="M75 66H89M83 60L89 66L83 72" stroke="#9aa0bb" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<circle cx="126" cy="66" r="16" fill="#eef1f8"/><path d="M133 66a7 7 0 1 1-2.5-5.4M131 56v5h-5" stroke="#1d2140" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<rect x="160" y="50" width="566" height="32" rx="16" fill="#eef1f8"/><text x="178" y="72" font-size="16">🔒</text><text x="202" y="72" font-size="17" font-weight="700" fill="#1d2140">https://www.example.com/weather</text>` +
      `<rect x="0" y="90" width="740" height="330" fill="#fff"/><rect x="0" y="90" width="740" height="56" fill="#2f80ed"/><text x="30" y="127" font-size="26" font-weight="900" fill="#fff">Weather Today</text>` +
      `<text x="560" y="270" font-size="90" text-anchor="middle" class="pulse">☀️</text><text x="560" y="350" font-size="40" font-weight="900" fill="#1d2140" text-anchor="middle">72° Sunny</text>` +
      `<rect x="30" y="290" width="330" height="12" rx="6" fill="#e6e8f0"/><rect x="30" y="314" width="290" height="12" rx="6" fill="#e6e8f0"/><text x="30" y="370" font-size="20" font-weight="800" fill="#1a47c9" text-decoration="underline">See next week ›</text>`
    ) +
    lab(140,22,'Tabs: many pages open at once','#ff8a00',.7,15) +
    lab(70,210,'Back','#e53965',1,17) + arrow(68,192,68,134,'#e53965',1,4) +
    lab(170,260,'Refresh','#23a455',1.3,17) + arrow(160,242,156,134,'#23a455',1.3,4) +
    lab(470,210,'Address bar: the website name','#7c4dff',1.6,17) + arrow(470,192,470,135,'#7c4dff',1.6,4) +
    lab(330,452,'The web page','#2f80ed',1.9,19)
  )});

add({ch:5, title:'Web addresses',
  text:`Every website has an <b>address</b>, just like a house has a street address. Type it into the address bar at the top of the browser and press <b>Enter</b>.<br><br>Tap each coloured part to learn what it means.`,
  tipT:'🔤 Spelling matters', tip:`One wrong letter can take you to a completely different website, so type addresses carefully.`,
  art:() => `<div class="urlbar" id="ub"><button data-p="0" style="background:#23a455">🔒</button><button data-p="1" style="background:#2f80ed">https://</button><button data-p="2" style="background:#7c4dff">www.</button><button data-p="3" style="background:#e53965">example</button><button data-p="4" style="background:#ff8a00">.com</button><button data-p="5" style="background:#00a3a3">/weather</button></div><div class="urlinfo" id="ui">👆 Tap any coloured part of the address above.</div>`,
  init(el){
    const info = [
      ['🔒 The padlock','The connection is <b>private</b>: nobody can listen in between you and the website. But careful: it does <b>not</b> prove the website is honest.'],
      ['https://','The <b>s</b> stands for <b>secure</b>. Good websites start like this. You usually do not need to type it.'],
      ['www.','Short for <b>World Wide Web</b>. Many addresses work without it.'],
      ['example','The <b>name</b> of the website. Read this part carefully: tricksters use look-alike names such as <b>amaz0n</b> (with a zero) or <b>paypa1</b>.'],
      ['.com','The <b>ending</b>. Others you will see: <b>.org</b> (charities), <b>.gov</b> (US government), <b>.edu</b> (schools), <b>.co.uk</b> (UK companies).'],
      ['/weather','Which <b>page</b> of the website you are looking at, like a room number in a building.']
    ];
    const cols = ['#23a455','#2f80ed','#7c4dff','#e53965','#ff8a00','#00a3a3'];
    el.querySelectorAll('#ub button').forEach(b => b.onclick = () => {
      el.querySelectorAll('#ub button').forEach(x => x.classList.remove('cur')); b.classList.add('cur');
      const [h, t] = info[+b.dataset.p];
      const u = el.querySelector('#ui'); u.style.borderColor = cols[+b.dataset.p];
      u.innerHTML = `<b style="color:${cols[+b.dataset.p]}">${h}</b><br>${t}`;
    });
  }});

add({ch:5, title:'Searching the internet',
  text:`Do not know a website's address? <b>Search</b> for it! Type a few words into the search box, press <b>Enter</b>, then click one of the <b>blue links</b>.`,
  tipT:'📢 Watch for ads', tip:`Results marked <b>Sponsored</b> or <b>Ad</b> are paid advertisements. They are not always the best or safest choice.`,
  art:`<div class="mock"><div class="mtop"><i style="background:#ff6159"></i><i style="background:#ffbd2e"></i><i style="background:#28c941"></i><div class="maddr">🔒 search.example.com</div></div><div class="mbody"><div class="logo"><span style="color:#2f80ed">S</span><span style="color:#e53965">e</span><span style="color:#ffb020">a</span><span style="color:#2f80ed">r</span><span style="color:#23a455">c</span><span style="color:#e53965">h</span></div><div class="sbox"><div class="sin" id="sin"></div><button class="sgo" id="sgo">🔍 Search</button></div><div id="sres"></div></div></div>`,
  init(el, ctx){
    const sin = el.querySelector('#sin'), sgo = el.querySelector('#sgo'), res = el.querySelector('#sres');
    const q = 'weather today'; let i = 0, phase = 0, wait = 0;
    const results = [
      ['<span class="ad">Sponsored</span>Best Weather App – Download Now!','ads.example.net'],
      ['Weather Today: Sunny, 72°','www.weather.example.com'],
      ['10-Day Forecast for Your Town','www.forecast.example.org']
    ];
    ctx.every(() => {
      if (wait > 0){ wait--; return; }
      if (phase === 0){
        if (i <= q.length){ sin.innerHTML = q.slice(0, i) + '<span class="caret" style="display:inline-block;width:3px;height:1em;background:#2f80ed;vertical-align:-3px;animation:blink 1s infinite"></span>'; i++; }
        else { phase = 1; wait = 2; }
      } else if (phase === 1){
        sgo.classList.add('press'); ctx.after(() => sgo.classList.remove('press'), 250);
        res.innerHTML = results.map((r, j) => `<div class="res" style="animation-delay:${j * .25}s"><div class="rt">${r[0]}</div><div class="ru">${r[1]}</div></div>`).join('');
        phase = 2; wait = 22;
      } else { res.innerHTML = ''; sin.textContent = ''; i = 0; phase = 0; wait = 2; }
    }, 180);
  }});

add({ch:5, title:'Email',
  text:`<b>Email</b> is like a letter that arrives in seconds, anywhere in the world, for free.<br><br>Everyone has their own email address, and it always has an <b>@</b> sign in the middle. You say it "at".`,
  tipT:'📎 Be careful with attachments', tip:`Only open attachments and links from people you know. If a message from a friend seems strange, phone them to check it is really from them.`,
  art:() => SVG(
    P(40,150,.75,'pop',.1,D.laptop(`<rect x="8" y="9" width="184" height="114" fill="#ffe9d6"/>` + T(100,70,D.face({hair:'#c9c9c9',glasses:1,shirt:'#e53965'}),.68))) +
    P(610,150,.75,'pop',.3,D.laptop(`<rect x="8" y="9" width="184" height="114" fill="#e3f0ff"/>` + T(100,70,D.face({hair:'#6b4a2f',shirt:'#23a455'}),.68))) +
    P(400,95,1,'pop',.5,A('float',0,D.cloud() + `<text y="12" font-size="34" font-weight="900" fill="#3f51b5" text-anchor="middle">@</text>`)) +
    `<path d="M200 170Q400 -20 620 170" fill="none" stroke="#c5cdf0" stroke-width="4" stroke-dasharray="8 8"/>` +
    mover('M200 170Q400 -20 620 170',3,.8,T(-28,-19,D.env('#e53965',56,38))) +
    mover('M200 170Q400 -20 620 170',3,2.3,`<text font-size="26" text-anchor="middle">❤️</text>`) +
    `<rect x="40" y="340" width="720" height="80" rx="40" fill="#f1f3f9"/>` +
    tx(380,394,'mary.smith',{fs:40,c:'#2f80ed',a:'end',w:900}) + tx(402,394,'@',{fs:44,c:'#ff8a00',w:900}) + tx(424,394,'example.com',{fs:40,c:'#23a455',a:'start',w:900}) +
    lab(280,460,'Your name','#2f80ed',1.2,17) + lab(402,460,'at','#ff8a00',1.4,17) + lab(540,460,'Email company','#23a455',1.6,17)
  )});

add({ch:5, title:'Video calls',
  text:`With a <b>video call</b> you can <b>see and talk</b> to family anywhere in the world, free over the internet.<br><br>Popular apps include <b>FaceTime</b>, <b>WhatsApp</b>, <b>Zoom</b> and <b>Google Meet</b>.`,
  tipT:'💡 Look your best', tip:`Sit facing a window or a lamp so your family can see your face clearly, and hold the tablet or phone at eye level.`,
  art:() => SVG(
    P(70,110,1.3,'slL',.1,D.tablet(`<rect x="9" y="12" width="112" height="146" fill="#e3f0ff"/>` + T(65,92,D.face({hair:'#6b4a2f',shirt:'#23a455'}),.9) + `<rect x="85" y="18" width="30" height="40" rx="5" fill="#ffe9d6" stroke="#fff" stroke-width="2"/>` + T(100,40,D.face({hair:'#c9c9c9',glasses:1,shirt:'#e53965'}),.25))) +
    P(560,110,1.3,'slR',.2,D.tablet(`<rect x="9" y="12" width="112" height="146" fill="#ffe9d6"/>` + T(65,92,D.face({hair:'#c9c9c9',glasses:1,shirt:'#e53965'}),.9) + `<rect x="85" y="18" width="30" height="40" rx="5" fill="#e3f0ff" stroke="#fff" stroke-width="2"/>` + T(100,40,D.face({hair:'#6b4a2f',shirt:'#23a455'}),.25))) +
    `<path d="M250 210H550" stroke="#c5cdf0" stroke-width="4" stroke-dasharray="8 8"/><path d="M550 260H250" stroke="#c5cdf0" stroke-width="4" stroke-dasharray="8 8"/>` +
    mover('M250 210H550',1.6,.6,dot('#3f51b5',8)) + mover('M250 210H550',1.6,1.4,dot('#3f51b5',8)) +
    mover('M550 260H250',1.6,1,dot('#e53965',8)) + mover('M550 260H250',1.6,1.8,dot('#e53965',8)) +
    ['❤️','💛','💜'].map((h, i) => `<text x="${370 + i * 30}" y="330" font-size="34" class="note" style="animation-delay:${i}s">${h}</text>`).join('') +
    tx(155,440,'You',{fs:24,c:'#e53965',cls:'fade',dl:.8}) + tx(645,440,'Family far away',{fs:24,c:'#23a455',cls:'fade',dl:1})
  )});

add(Object.assign({ch:5, title:'Quick check',
  text:`You have learned so much about the internet. One quick question!`},
  quiz('Which app do you use to <b>visit websites</b>?', ['🌐 A web browser','🧮 The calculator','🖨️ The printer'], 0, 'Chrome, Edge, Safari and Firefox are all web browsers.')));

/* ===== CHAPTER 6: STAYING SAFE ===== */
chap(6, `The internet is mostly a wonderful place. A few simple habits keep the tricksters away.`, ['Strong passwords','Scam emails','Fake warnings','Scam phone calls','Safe website addresses','Safe or scam game','Updates','Stop, think, ask']);

add({ch:6, title:'The internet is like a big city',
  text:`Most places are friendly and helpful. But, like any city, there are a few <b>tricksters</b> who try to fool people into giving them <b>money</b> or <b>private information</b>.`,
  tipT:'🛡️ Good news', tip:`You do not need to be a computer expert to stay safe. You only need a few good habits, and you will learn them on the next pages.`,
  art:() => {
    const b = [[20,180,110,'#ff7a59'],[140,120,90,'#5d9bff'],[240,200,100,'#ffc94d'],[350,90,120,'#7c4dff'],[480,170,90,'#23a455'],[580,130,100,'#e53965'],[690,190,95,'#00a3a3']];
    let s = `<rect width="800" height="500" fill="#eaf6ff"/><circle cx="680" cy="70" r="40" fill="#ffd23f"/>`;
    b.forEach(([x, y, w, c], i) => {
      let win = '';
      for (let r = 0; r < Math.floor((380 - y) / 40); r++) for (let k = 0; k < Math.floor(w / 34); k++) win += `<rect x="${x + 12 + k * 32}" y="${y + 16 + r * 40}" width="18" height="22" rx="3" fill="#fff" opacity=".8"/>`;
      s += P(0,0,1,'rise',i * .12,`<rect x="${x}" y="${y}" width="${w}" height="${400 - y}" rx="6" fill="${c}"/>${win}`);
    });
    s += `<rect y="400" width="800" height="100" fill="#c9cfe2"/><rect y="440" width="800" height="8" fill="#fff" opacity=".7"/>`;
    s += bub(90,110,'💬','#fff',1,30) + bub(300,60,'❤️','#fff',1.2,30) + bub(560,80,'📚','#fff',1.4,30);
    s += P(650,330,1.1,'fade',1.6,A('bob',0,D.trick())) + P(720,250,1,'pop',2,A('pulse',0,`<circle r="24" fill="#fff" stroke="#e0344f" stroke-width="4"/><text y="10" font-size="28" font-weight="900" fill="#e0344f" text-anchor="middle">?</text>`));
    s += P(330,330,1.1,'pop',.9,D.face({hair:'#c9c9c9',glasses:1,shirt:'#7c4dff'})) + P(440,320,1,'pop',2.4,A('pulse',0,D.shield()));
    s += lab(395,470,'You + good habits = safe','#23a455',2.6,20);
    return SVG(s);
  }});

add({ch:6, title:'Strong passwords',
  text:`A <b>password</b> is a secret word that locks your accounts. The best passwords are <b>long</b>. Three or four random words work great, like <b>purple-tiger-river-58</b>.<ul><li>Never tell anyone your password</li><li>Use a different one for each important account</li><li>Keep them in a notebook at home, not on a note stuck to the screen</li></ul>`,
  tipT:'⚠️ Practice only', tip:`Never type your real password into a practice page like this one. Make up a pretend one!`,
  art:`<div class="pw"><svg viewBox="-60 -60 120 120" class="pwlock" id="pwl">${D.lock('#e0344f')}</svg><input class="kin" id="pwi" placeholder="Type a pretend password" autocomplete="off" spellcheck="false"><div class="meter" id="pwm"><i></i><i></i><i></i><i></i><i></i></div><div class="verdict" id="pwv">Start typing…</div><ul class="pwchk" id="pwc"><li data-c="len">12 or more letters</li><li data-c="num">Has a number</li><li data-c="up">Has a CAPITAL letter</li><li data-c="sym">Has a symbol like - ! ?</li><li data-c="com">Not an easy guess</li></ul><button class="bigbtn alt" id="pwe">Show me a good example</button></div>`,
  init(el){
    const inp = el.querySelector('#pwi'), m = [...el.querySelectorAll('#pwm i')], v = el.querySelector('#pwv'), lock = el.querySelector('#pwl');
    const common = ['password','123456','qwerty','111111','abc123','letmein','iloveyou','admin','welcome','12345'];
    const lv = [['Very weak 😟','#e0344f'],['Weak 😕','#ff7a59'],['Okay 🙂','#ffb020'],['Strong 💪','#7cc95a'],['Very strong! 🎉','#1fa85a']];
    const check = () => {
      const p = inp.value, lo = p.toLowerCase();
      const c = {len: p.length >= 12, num: /\d/.test(p), up: /[A-Z]/.test(p), sym: /[^A-Za-z0-9]/.test(p), com: p.length > 0 && !common.some(w => lo.includes(w))};
      Object.keys(c).forEach(k => el.querySelector(`#pwc [data-c="${k}"]`).classList.toggle('ok', c[k]));
      if (!p){ m.forEach(x => x.style.background = ''); v.textContent = 'Start typing…'; v.style.color = ''; lock.classList.remove('closed'); return; }
      let s = 0;
      if (p.length >= 8) s++; if (p.length >= 12) s++; if (p.length >= 16) s++;
      if ([c.num, c.up, c.sym].filter(Boolean).length >= 2) s++;
      if (!c.com) s = 0;
      s = Math.min(4, s);
      m.forEach((x, i) => x.style.background = i <= s ? lv[s][1] : '');
      v.textContent = lv[s][0]; v.style.color = lv[s][1];
      lock.classList.toggle('closed', s >= 3);
      lock.querySelector('rect').setAttribute('fill', s >= 3 ? '#1fa85a' : '#e0344f');
    };
    inp.addEventListener('input', check);
    el.querySelector('#pwe').onclick = () => { inp.value = 'Purple-Tiger-River-58'; check(); };
  }});

add({ch:6, title:'Spot the scam email',
  text:`Scammers send emails that <b>look</b> like they come from your bank, a delivery company, or the government.<br><br>This one is fake. Can you find the <b>6 warning signs</b>? Click anything that looks suspicious.`,
  tipT:'☎️ When in doubt', tip:`Do not click anything in the email. Call the company using the number on the back of your card, or on a letter you trust.`,
  art:`<div class="email"><div class="eh"><b>From:</b> Your Bank Security <span class="flag" data-f="0">&lt;security@yourbank-alerts.info&gt;</span><br><b>Subject:</b> <span class="flag" data-f="1">URGENT!! Your account will be CLOSED in 24 hours</span></div><div class="eb"><span class="flag" data-f="2">Dear Customer,</span><br>We have detected unusual activity. <span class="flag" data-f="3">Please verify you're identity now</span> or lose access forever.<br><span class="fakebtn flag" data-f="4">👉 Click here to verify</span><br><span class="flag" data-f="5">Reply with your card number and PIN to unlock your account.</span><br>Thank you, Security Team</div></div><div class="flaginfo" id="fi"><span class="ct">Found 0 of 6</span><br>Click on the parts of the email that look wrong.</div><button class="bigbtn alt" id="fall">Show me all of them</button>`,
  init(el){
    const why = [
      'The sender address is strange: a real bank uses its own name, not "yourbank-alerts.info".',
      'It rushes and scares you. Tricksters use URGENT and threats so you do not stop to think.',
      'It does not use your name. Your real bank knows who you are.',
      'Spelling mistakes: it should say "your identity". Real companies check their spelling.',
      'A button asking you to click and "verify". It could take you to a fake website.',
      'It asks for your card number and PIN. A real bank will NEVER ask for these by email.'
    ];
    const fi = el.querySelector('#fi'); const found = new Set();
    const mark = f => {
      found.add(f); el.querySelector(`.flag[data-f="${f}"]`).classList.add('found');
      fi.innerHTML = `<span class="ct">Found ${found.size} of 6 ${found.size === 6 ? '🎉' : ''}</span><br>🚩 ${why[f]}`;
      if (found.size === 6) confetti(el);
    };
    el.querySelectorAll('.flag').forEach(s => s.onclick = () => mark(+s.dataset.f));
    el.querySelector('#fall').onclick = () => { [0,1,2,3,4,5].forEach(f => { found.add(f); el.querySelector(`.flag[data-f="${f}"]`).classList.add('found'); }); fi.innerHTML = '<span class="ct">All 6 warning signs</span><br>' + why.map(w => '🚩 ' + w).join('<br>'); };
  }});

add({ch:6, title:'Fake warning pop-ups',
  text:`Sometimes a scary message suddenly fills the screen, maybe with loud beeping, saying your computer has a <b>virus</b> and you must <b>call a number</b>.<br><br><b>It is fake.</b><ul><li>Do not call the number</li><li>Do not click on it</li><li>Close the web browser</li><li>Still stuck? Turn the computer off and on again</li></ul>`,
  tipT:'🙅 Remember', tip:`Microsoft, Apple and your bank will <b>never</b> put a phone number on your screen and ask you to call.`,
  art:() => SVG(
    `<rect x="40" y="30" width="720" height="400" rx="16" fill="#2d3250"/>` + D.land(56,46,688,368) +
    P(400,220,1,'pop',.3,A('shake',0,`<rect x="-260" y="-150" width="520" height="300" rx="14" fill="#fff" stroke="#e0344f" stroke-width="8"/><rect x="-260" y="-150" width="520" height="60" rx="14" fill="#e0344f"/><rect x="-260" y="-110" width="520" height="20" fill="#e0344f"/><text y="-108" font-size="30" font-weight="900" fill="#fff" text-anchor="middle" class="blink">⚠ WARNING! VIRUS FOUND!</text><text y="-40" font-size="22" font-weight="800" fill="#1d2140" text-anchor="middle">Your computer is infected!</text><text y="0" font-size="22" font-weight="800" fill="#1d2140" text-anchor="middle">Call support NOW:</text><text y="50" font-size="36" font-weight="900" fill="#e0344f" text-anchor="middle">1-888-555-0199</text><text y="100" font-size="18" font-weight="800" fill="#4f5578" text-anchor="middle">Do not turn off your computer!</text>`)) +
    P(660,370,1,'pop',1.2,`<circle r="56" fill="#fff"/><text y="16" font-size="52" text-anchor="middle">📞</text>${D.no(52)}`) +
    lab(170,390,'FAKE!','#e0344f',1.6,30) +
    `<text x="680" y="105" font-size="44" class="blink">🚨</text>`
  )});

add({ch:6, title:'Scam phone calls and messages',
  text:`Tricksters also <b>phone</b>, <b>text</b> or message you, pretending to be the bank, the government, tech support, or even a grandchild in trouble.<ul><li>Never pay with <b>gift cards</b>, wire transfers or crypto</li><li>Never let a caller <b>control your computer</b></li><li>Never share your <b>PIN, passwords</b> or codes sent to your phone</li><li><b>Hang up</b>, then call back on a number you already trust</li></ul>`,
  tipT:'👪 Family safe word', tip:`A real grandchild will not mind if you hang up and call their parents to check. Some families agree on a secret "safe word" too.`,
  art:() => {
    const bubble = (cls, t1, t2) => `<g class="${cls}"><rect x="250" y="60" width="300" height="96" rx="22" fill="#fff" stroke="#e53965" stroke-width="4"/><path d="M270 156L250 186L300 156z" fill="#fff" stroke="#e53965" stroke-width="4" stroke-linejoin="round"/><rect x="268" y="150" width="34" height="10" fill="#fff"/><text x="400" y="100" font-size="20" font-weight="800" fill="#1d2140" text-anchor="middle">${t1}</text><text x="400" y="132" font-size="20" font-weight="800" fill="#1d2140" text-anchor="middle">${t2}</text></g>`;
    const row = (y, icon, t, dl) => P(470, y, 1, 'slR', dl, `<rect width="310" height="78" rx="18" fill="#fff0f3"/>${icon}<text x="110" y="35" font-size="20" font-weight="900" fill="#1d2140">${t[0]}</text><text x="110" y="60" font-size="17" font-weight="700" fill="#4f5578">${t[1]}</text>`);
    return SVG(
      P(90,180,2,'pop',.1,A('ring',0,D.phone(`<rect x="5" y="12" width="54" height="94" fill="#1d2140"/><text x="32" y="40" font-size="8" font-weight="800" fill="#fff" text-anchor="middle">Unknown</text><text x="32" y="51" font-size="8" font-weight="800" fill="#fff" text-anchor="middle">caller</text><circle cx="18" cy="88" r="8" fill="#e0344f"/><circle cx="46" cy="88" r="8" fill="#23a455"/>`))) +
      rings(155,300,60,'#e53965',3,4) +
      bubble('sp1','"This is your bank.','Read me your PIN."') + bubble('sp2','"Your computer has a','virus. Let me in!"') +
      bubble('sp3','"Grandma, I am in trouble!','Send gift cards!"') + bubble('sp4','"You owe taxes.','Pay right now!"') +
      row(225, T(50,39,`<g transform="scale(.5) translate(-60 -38)">${D.giftcard()}</g>` + D.no(30)), ['Gift cards','No real company asks'], .6) +
      row(315, T(50,39,`<text y="13" font-size="34" text-anchor="middle">🖥️</text>` + D.no(30)), ['Remote control','Never let a caller in'], .8) +
      row(405, T(50,39,`<text y="13" font-size="34" text-anchor="middle">🔢</text>` + D.no(30)), ['PIN or codes','Keep them secret'], 1)
    );
  }});

add({ch:6, title:'Safe website addresses',
  text:`Before typing anything private, look at the <b>address bar</b>. The padlock 🔒 means the connection is private, but a scam site can have one too.<br><br>So also <b>read the name carefully</b>. Is each address below real or suspicious?`,
  tipT:'🔍 The real owner', tip:`Look at the part just before the first single <b>/</b>. The last two pieces there (like <b>irs.gov</b>) tell you who really owns the site.`,
  art:`<div class="addr" id="ad"></div>`,
  init(el){
    const items = [
      ['https://www.amazon.com', true, 'Real. The name is spelled correctly and ends in .com.'],
      ['https://www.amaz0n-prize.shop', false, 'Suspicious! A zero instead of the letter o, the word "prize", and an odd .shop ending.'],
      ['https://www.irs.gov', true, 'Real. US government websites end in .gov.'],
      ['https://yourbank.com.verify-account.info/login', false, 'Suspicious! The real owner is verify-account.info. The bank name at the front is a trick.']
    ];
    el.querySelector('#ad').innerHTML = items.map((it, i) => `<div class="row"><code>🔒 ${it[0]}</code><div class="ab"><button data-i="${i}" data-a="1">✅ Looks real</button><button data-i="${i}" data-a="0">🚩 Suspicious</button><span class="r"></span></div></div>`).join('');
    let right = 0;
    el.querySelectorAll('.ab button').forEach(b => b.onclick = () => {
      const it = items[+b.dataset.i], ok = (b.dataset.a === '1') === it[1], r = b.parentNode.querySelector('.r');
      r.innerHTML = (ok ? '🎉 Correct! ' : '🤔 Look again. ') + it[2]; r.style.color = ok ? 'var(--good)' : 'var(--bad)';
      if (ok && !b.parentNode.dataset.done){ b.parentNode.dataset.done = 1; right++; if (right === items.length) confetti(el); }
    });
  }});

add({ch:6, title:'Game: safe or scam?',
  text:`Read each situation and decide: is it <b>safe</b>, or is it a <b>scam</b>? Trust your new instincts!`,
  tipT:'🧠 The pattern', tip:`Scams usually <b>rush</b> you, <b>scare</b> you, or promise something <b>too good to be true</b>.`,
  art:`<div class="game" id="gm"></div>`,
  init(el){
    const Q = [
      ['🏆','An email says you won a lottery you never entered. You just need to pay a small fee to collect it.', false, 'Scam! Real prizes never ask you to pay to collect them.'],
      ['⚙️','Your computer’s own Settings say updates are ready to install.', true, 'Safe! Updates from the computer’s own settings keep you protected.'],
      ['📞','A caller says he is from Microsoft and needs to control your computer to remove a virus.', false, 'Scam! Microsoft does not phone people. Hang up.'],
      ['🎁','Your "grandson" texts from a new number asking you to buy gift cards, urgently, and keep it secret.', false, 'Scam! Call your grandson on his usual number, or his parents, to check.'],
      ['🔒','You type your bank’s address yourself, carefully, and see the padlock.', true, 'Safe! Typing the address yourself is the safest way to visit.'],
      ['🚨','A pop-up flashes: "Your computer is infected! Call this number now!"', false, 'Scam! Close the browser. Never call the number.'],
      ['🩺','Your doctor’s office calls to remind you of the appointment you booked. They do not ask for money or passwords.', true, 'Safe! A reminder that asks for nothing private is normal.']
    ];
    let i = 0, score = 0;
    const g = el.querySelector('#gm');
    const show = () => {
      if (i >= Q.length){ g.innerHTML = `<div class="scard"><span class="sic">🏆</span>You scored ${score} out of ${Q.length}! ${score >= 6 ? 'You are a scam spotter!' : 'Great practice!'}</div><button class="bigbtn" id="gr">↺ Play again</button>`; g.querySelector('#gr').onclick = () => { i = 0; score = 0; show(); }; confetti(el); return; }
      const q = Q[i];
      g.innerHTML = `<div class="gscore">Question ${i + 1} of ${Q.length} · Score ${score}</div><div class="scard"><span class="sic">${q[0]}</span><span>${q[1]}</span></div><div class="gbtns"><button class="gsafe" data-a="1">✅ Safe</button><button class="gscam" data-a="0">🚩 Scam</button></div><div class="fb" id="gf"></div>`;
      g.querySelectorAll('.gbtns button').forEach(b => b.onclick = () => {
        const ok = (b.dataset.a === '1') === q[2], f = g.querySelector('#gf');
        if (ok) score++;
        f.className = 'fb ' + (ok ? 'good' : 'bad'); f.innerHTML = (ok ? '🎉 Right! ' : '❌ Not this time. ') + q[3];
        g.querySelector('.gbtns').innerHTML = `<button class="bigbtn" id="gn">Next ▶</button>`;
        g.querySelector('#gn').onclick = () => { i++; show(); };
      });
    };
    show();
  }});

add({ch:6, title:'Keep your devices up to date',
  text:`<b>Updates</b> fix weak spots that tricksters could use. When your computer, tablet or phone asks to update <b>from its own settings</b>, say yes.<br><br>Most computers also come with free virus protection built in, like <b>Microsoft Defender</b> on Windows. Keep it switched on.`,
  tipT:'🪤 Fake updates', tip:`A <b>website</b> that says "your software is out of date, download this now" is a trick. Real updates come from the device's Settings.`,
  art:() => SVG(
    P(150,70,1.6,'pop',.1,D.laptop(D.desk(8,9,184,114) + `<rect x="95" y="62" width="92" height="52" rx="6" fill="#fff" stroke="#2f80ed" stroke-width="2"/><text x="141" y="80" font-size="9" font-weight="900" fill="#1d2140" text-anchor="middle">Updates ready</text><rect x="106" y="90" width="70" height="16" rx="8" fill="#2f80ed"/><text x="141" y="102" font-size="8.5" font-weight="900" fill="#fff" text-anchor="middle">Restart now</text>`)) +
    P(150,60,1,'pop',.6,A('spin',0,`<path d="M0 -38A38 38 0 1 1 -38 0" fill="none" stroke="#23a455" stroke-width="9" stroke-linecap="round"/><path d="M-50 -6L-38 8L-24 -6" fill="none" stroke="#23a455" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`)) +
    P(640,150,1.1,'pop',.9,A('pulse',0,D.shield('#23a455'))) +
    lab(250,430,'From Settings: say YES ✓','#23a455',1.2,19) +
    P(530,300,1,'pop',1.5,`<rect width="240" height="110" rx="12" fill="#fff" stroke="#e0344f" stroke-width="4"/><text x="120" y="36" font-size="17" font-weight="900" fill="#e0344f" text-anchor="middle">Your software is old!</text><rect x="50" y="56" width="140" height="34" rx="17" fill="#e0344f"/><text x="120" y="79" font-size="16" font-weight="900" fill="#fff" text-anchor="middle">Download now</text>`) +
    P(770,300,1,'pop',1.8,D.no(26)) +
    lab(650,450,'From a website: NO ✗','#e0344f',2,19)
  )});

add({ch:6, title:'Stop. Think. Ask.',
  text:`Whenever something online asks you to <b>click, pay or share</b>, especially if it feels urgent or scary, remember three words.`,
  tipT:'⏳ Take your time', tip:`Tricksters want you to hurry. Real banks, real companies and real family will always give you time to check.`,
  art:() => SVG(
    P(90,40,1,'pop',.1,`<rect x="50" y="380" width="20" height="80" fill="#555c80"/><rect width="120" height="380" rx="26" fill="#2d3250"/><circle class="tl-r" cx="60" cy="70" r="44" fill="#e0344f"/><circle class="tl-y" cx="60" cy="190" r="44" fill="#ffc94d"/><circle class="tl-g" cx="60" cy="310" r="44" fill="#23a455"/>`) +
    `<g class="tl-r"><text x="270" y="112" font-size="64" font-weight="900" fill="#e0344f">STOP</text><text x="272" y="148" font-size="22" font-weight="800" fill="#4f5578">Do not rush. Take a breath.</text></g>` +
    `<g class="tl-y"><text x="270" y="232" font-size="64" font-weight="900" fill="#e09b00">THINK</text><text x="272" y="268" font-size="22" font-weight="800" fill="#4f5578">Is it scary, urgent, or too good to be true?</text></g>` +
    `<g class="tl-g"><text x="270" y="352" font-size="64" font-weight="900" fill="#23a455">ASK</text><text x="272" y="388" font-size="22" font-weight="800" fill="#4f5578">Check with someone you trust.</text></g>`
  )});

/* ===== CHAPTER 7: FINISH ===== */
add({ch:7, title:'Look at everything you learned!',
  text:`You started with nothing, and now you know all of this. That is a real achievement!`,
  tipT:'🌱 Keep going', tip:`Practise a little every day. Many <b>public libraries</b> and <b>senior centres</b> offer free computer help, and a friend or family member can sit with you while you try email or a video call.`,
  art:() => `<ul class="recap">${[
    ['💡','A computer is a helper that follows instructions'],
    ['🖥️','Monitor, computer box, keyboard, mouse and speakers'],
    ['⚙️','In → think → out → store'],
    ['🖱️','Click, double-click, scroll, drag and type'],
    ['🌍','The internet connects computers around the world'],
    ['🔎','Browsers, addresses, searching, email and video calls'],
    ['🔒','Strong passwords and spotting scams'],
    ['🚦','Stop, think, ask']
  ].map((r, i) => `<li style="animation-delay:${i * .25}s"><i style="animation-delay:${i * .25 + .2}s">${r[0]}</i>${r[1]} <span style="margin-left:auto;color:var(--good);font-size:1.4em">✓</span></li>`).join('')}</ul>`});

add({ch:7, lay:'wide', title:'Congratulations!',
  text:`You finished the course. Type your name under the certificate, then print it if you like.<br><br><b>Well done!</b> 🎉`,
  art:() => {
    const corner = c => `<svg class="corner ${c}" viewBox="0 0 100 100"><path d="M4 96V30Q4 4 30 4H96" fill="none" stroke="#c9a227" stroke-width="3.5"/><path d="M13 96V36Q13 13 36 13H96" fill="none" stroke="#1d2a5b" stroke-width="1.6"/><circle cx="24" cy="24" r="6.5" fill="#c9a227"/><path d="M24 36Q32 32 36 24Q42 38 56 33Q47 44 36 37Q38 50 27 56Q32 43 24 36z" fill="#c9a227" opacity=".85"/><circle cx="62" cy="13" r="2.5" fill="#c9a227"/><circle cx="13" cy="62" r="2.5" fill="#c9a227"/></svg>`;
    let star = '';
    for (let i = 0; i < 48; i++){ const a = Math.PI * i / 24, r = i % 2 ? 80 : 94; star += `${i ? 'L' : 'M'}${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`; }
    const seal = `<svg class="sealsvg" viewBox="0 0 200 240"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7dc6f"/><stop offset=".5" stop-color="#c9a227"/><stop offset="1" stop-color="#f3d36b"/></linearGradient><path id="sarc" d="M100 100m-55 0a55 55 0 1 1 110 0a55 55 0 1 1-110 0"/></defs><path d="M68 150L42 236L74 214L94 240L102 160z" fill="#b8323f"/><path d="M132 150L158 236L126 214L106 240L98 160z" fill="#d6455a"/><path d="${star}z" fill="url(#sg)"/><circle cx="100" cy="100" r="70" fill="#1d2a5b"/><circle cx="100" cy="100" r="64" fill="none" stroke="#c9a227" stroke-width="2" stroke-dasharray="3 4"/><text font-size="12.5" font-weight="900" fill="#f3d36b" letter-spacing="2.6"><textPath href="#sarc">★ COMPUTER LITERACY ★ COMPLETED ★</textPath></text><text x="100" y="114" font-size="38" text-anchor="middle">🏆</text></svg>`;
    return `<div class="cert" id="ct"><div class="cpaper">${corner('tl')}${corner('tr')}${corner('bl')}${corner('br')}
      <div class="cin">
        <div class="cstars">★ ★ ★</div>
        <h2>Certificate</h2>
        <div class="csub"><span></span>of Completion<span></span></div>
        <p class="cthis">This certificate is proudly presented to</p>
        <div class="nm" id="cn">Your Name</div>
        <p class="cfor">for successfully completing the <b>Computer Literacy</b> course, and learning<br>how to use a computer and the internet <b>safely and confidently</b>.</p>
        <div class="cicons"><span>💡</span><span>🖥️</span><span>🖱️</span><span>🌍</span><span>🛡️</span></div>
        <div class="cfoot">
          <div class="sig"><div class="line" id="cd"></div><span>Date</span></div>
          ${seal}
          <div class="sig"><div class="line script">Well done!</div><span>Signature</span></div>
        </div>
      </div></div></div><div class="certctl"><input id="cin" placeholder="Type your name here" autocomplete="off"><button class="bigbtn" id="cpr">🖨️ Print</button><button class="bigbtn alt" id="cag">↺ Start again</button></div>`;
  },
  init(el, ctx){
    el.querySelector('#cd').textContent = new Date().toLocaleDateString('en-US', {year:'numeric', month:'long', day:'numeric'});
    const cin = el.querySelector('#cin'), cn = el.querySelector('#cn');
    try { const v = localStorage.getItem(KEY + '-name'); if (v){ cin.value = v; cn.textContent = v; } } catch (e){}
    cin.addEventListener('input', () => { cn.textContent = cin.value || 'Your Name'; try { localStorage.setItem(KEY + '-name', cin.value); } catch (e){} });
    el.querySelector('#cpr').onclick = () => window.print();
    el.querySelector('#cag').onclick = () => go(0);
    confetti(el, 80); ctx.after(() => confetti(el, 60), 1500);
  }});
