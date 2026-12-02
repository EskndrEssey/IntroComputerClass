/* ===== CHAPTER 0: WELCOME ===== */
add({ch:0, lay:'hero', title:'Computer Literacy',
  text:`A friendly, step-by-step course for complete beginners.<br><br>By the end you will know <b>what a computer is</b>, <b>how to use one</b>, and <b>how to use the internet safely</b>.`,
  tipT:'😊 No experience needed',
  tip:`Go at your own pace. You cannot break anything here: every button in this course is safe to press.`,
  art:() => SVG(
    P(100,325,1,'fade',0,D.table(600)) +
    P(290,161,1,'drop',.3,D.monitor(D.land() + A('pop',1.5,tx(110,60,'Hello!',{fs:34})) )) +
    P(600,170,1,'drop',.6,D.tower()) +
    P(215,262,.8,'drop',.9,D.speaker()) + P(525,262,.8,'drop',.9,D.speaker()) +
    P(270,346,1,'rise',1.1,D.kb(260,28)) +
    P(560,343,.42,'rise',1.2,D.mouse()) +
    bub(110,90,'✉️','#ffd6e0',1.8) + bub(690,80,'📷','#d6f5ff',2) + bub(90,240,'🖼️','#fff0c2',2.2) + bub(740,265,'🌍','#dff7df',2.4) + bub(400,80,'💬','#efe3ff',2.6)
  )});

add({ch:0, title:'How to use this course',
  text:`Press the big green <b>Next</b> button to go forward, and <b>Back</b> to go back.<br><br>Press <b>🔊 Read to me</b> at the top to hear a slide read out loud. Press <b>A+</b> to make the words bigger.`,
  tipT:'⌨️ Keyboard shortcut', tip:`The arrow keys <b>◀ ▶</b> on the keyboard also move between slides.`,
  art:() => {
    const cap = (x, y, t) => `<g transform="translate(${x} ${y})"><rect y="8" width="84" height="74" rx="14" fill="#9aa0bb"/><rect width="84" height="74" rx="14" fill="#fff" stroke="#9aa0bb" stroke-width="3"/><text x="42" y="50" font-size="34" font-weight="900" text-anchor="middle" fill="#1d2140">${t}</text></g>`;
    return SVG(
      P(60,120,1,'pop',.2,`<rect y="10" width="240" height="100" rx="26" fill="#cfc4ee"/><rect width="240" height="100" rx="26" fill="#ece6fb"/><text x="120" y="64" font-size="40" font-weight="900" fill="#1d2140" text-anchor="middle">◀ Back</text>`) +
      P(430,120,1,'pop',.4,A('pulse',0,`<rect y="10" width="300" height="100" rx="26" fill="#168a42"/><rect width="300" height="100" rx="26" fill="#21b65a"/><text x="150" y="66" font-size="46" font-weight="900" fill="#fff" text-anchor="middle">Next ▶</text>`)) +
      `<circle cx="590" cy="175" r="44" fill="none" stroke="#21b65a" stroke-width="7" class="ripple"/>` +
      `<g transform="translate(580 165)"><g class="mvclick">${D.cursor(1.8)}</g></g>` +
      P(70,300,1,'rise',.8,cap(0,0,'◀') + cap(100,0,'▶') + tx(92,118,'Arrow keys',{fs:22,c:'#4f5578'})) +
      bub(420,345,'🔊','#ffe3c2',1.1,48) + tx(420,430,'Read to me',{fs:22,c:'#4f5578',cls:'fade',dl:1.2}) +
      P(620,345,1,'pop',1.3,`<circle r="48" fill="#e3f0ff" stroke="#fff" stroke-width="4"/><text y="16" font-size="44" font-weight="900" text-anchor="middle" fill="#2f80ed">A+</text>`) + tx(620,430,'Bigger words',{fs:22,c:'#4f5578',cls:'fade',dl:1.4})
    );
  }});

add({ch:0, title:'Your learning journey',
  text:`We will travel through <b>six short chapters</b>, one stop at a time. Every stop has pictures, animations and little practice games.`,
  tipT:'🧭 Lost?', tip:`Press <b>☰ All slides</b> at the top left to jump to any page.`,
  art:() => {
    const pts = [[140,390],[400,390],[660,390],[660,150],[400,150],[140,150]];
    const ic = ['💡','🖥️','⚙️','🖱️','🌍','🛡️'];
    const nm = ['What is a computer?','Meet the parts','How it works','Using it','The internet','Staying safe'];
    const cs = ['#2f80ed','#ff8a00','#00a3a3','#23a455','#3f51b5','#e53965'];
    const road = 'M140 390H660C780 390 780 150 660 150H140';
    return SVG(
      `<path d="${road}" fill="none" stroke="#efe3d0" stroke-width="46" stroke-linecap="round"/><path d="${road}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="18 16" class="fade"/>` +
      pts.map((p, i) => P(p[0], p[1], 1, 'pop', .4 + i * .35, `<circle r="46" fill="${cs[i]}"/><circle r="37" fill="#fff"/><text dominant-baseline="central" text-anchor="middle" font-size="38" y="2">${ic[i]}</text>`) +
        tx(p[0], p[1] + (i < 3 ? 76 : -64), (i + 1) + '. ' + nm[i], {fs:22, c:cs[i], cls:'fade', dl:.6 + i * .35, halo:6})).join('') +
      mover(road, 9, 2.6, `<circle r="15" fill="#ffd23f" stroke="#fff" stroke-width="5"/>`)
    );
  }});

/* ===== CHAPTER 1: WHAT IS A COMPUTER ===== */
chap(1, `Let us start at the very beginning: what <i>is</i> a computer?`, ['A helper machine','Computers all around you','Different kinds','What you can do with one']);

add({ch:1, title:'A computer is a helper machine',
  text:`A computer is a machine that <b>follows instructions</b>, very, very fast.<br><br>You give it a job, it works on it, and it shows you the answer.`,
  tipT:'🍳 Think of it like this', tip:`A super-fast kitchen helper. You hand it a recipe, it cooks, and it serves the dish, without ever getting tired.`,
  art:() => SVG(
    P(40,120,1,'slL',.2,`<rect width="200" height="110" rx="16" fill="#fff" stroke="#2f80ed" stroke-width="4"/><text x="100" y="72" font-size="46" font-weight="900" text-anchor="middle" fill="#2f80ed">2 + 2 = ?</text>`) +
    P(42,282,.76,'slL',.4,D.kb(260,40)) +
    tx(140,375,'1. You give it a job',{fs:21,c:'#2f80ed',cls:'fade',dl:.6}) +
    arrow(252,185,318,185,'#2f80ed',.9) + mover('M252 185H318',1.2,1,dot('#2f80ed',7)) +
    P(375,175,1,'pop',1.1,A('spin',0,D.gear(52,11,'#ffb020'))) +
    P(445,245,1,'pop',1.2,A('spinr',0,D.gear(34,8,'#ff8a00'))) +
    tx(410,375,'2. It works it out',{fs:21,c:'#ff8a00',cls:'fade',dl:1.4}) +
    arrow(492,185,548,185,'#23a455',1.6) + mover('M492 185H548',1.2,1.7,dot('#23a455',7)) +
    P(555,110,1,'pop',1.8,D.monitor(`<rect x="10" y="10" width="200" height="120" fill="#e9fff1"/>` + A('pulse',0,tx(110,100,'4',{fs:84,c:'#23a455',w:900})))) +
    tx(665,375,'3. It shows you',{fs:21,c:'#23a455',cls:'fade',dl:2}) +
    P(400,450,1,'fade',2.4,tx(0,0,'In → Think → Out',{fs:30,c:'#1d2140',w:900}))
  )});

add({ch:1, title:'Computers are all around you',
  text:`You probably use computers every day without knowing it! Many things have a <b>tiny computer</b> hidden inside.`,
  tipT:'🔎 Look around', tip:`A phone, a TV remote, a car, a microwave, a cash machine: each one has a small computer following instructions.`,
  art:() => {
    const it = [[400,70,'📱','Phone'],[625,150,'📺','TV'],[625,350,'🚗','Car'],[400,412,'🏧','Cash machine'],[175,350,'⌚','Watch'],[175,150,'🎮','Games']];
    const cs = ['#d6f5ff','#ffe3c2','#dff7df','#efe3ff','#ffd6e0','#fff0c2'];
    return SVG(
      it.map((p, i) => `<line x1="400" y1="250" x2="${p[0]}" y2="${p[1]}" stroke="#c9d7f0" stroke-width="5" class="dash"/>` + mover(`M400 250L${p[0]} ${p[1]}`, 1.8, i * .3, dot('#2f80ed', 6))).join('') +
      P(400,250,1,'pop',.1,A('pulse',0,D.chip(100,'chip'))) +
      it.map((p, i) => bub(p[0], p[1], p[2], cs[i], .5 + i * .2, 42) + tx(p[0], p[1] + 66, p[3], {fs:20, cls:'fade', dl:.7 + i * .2, halo:6})).join('')
    );
  }});

add({ch:1, title:'Kinds of computers',
  text:`Computers come in many shapes and sizes. Big or small, they all do the <b>same basic jobs</b>.`,
  tipT:'🤝 Good news', tip:`Once you learn one, the others feel familiar. The ideas in this course work on all of them.`,
  art:() => SVG(
    `<rect x="0" y="382" width="800" height="6" rx="3" fill="#efe3d0"/>` +
    P(30,247,.75,'drop',.2,D.monitor(D.desk())) + P(200,262,.68,'drop',.35,D.tower()) +
    P(312,240,.9,'drop',.6,D.laptop(D.desk(8,9,184,114))) +
    P(545,246,.8,'drop',.9,D.tablet(D.desk(9,12,112,146))) +
    P(690,284,.8,'drop',1.2,D.phone(D.desk(5,12,54,94))) +
    tx(140,425,'Desktop',{fs:22,c:'#2f80ed',cls:'fade',dl:.5}) + tx(140,452,'Stays on a desk',{fs:15,c:'#4f5578',w:700,cls:'fade',dl:.5}) +
    tx(410,425,'Laptop',{fs:22,c:'#ff8a00',cls:'fade',dl:.8}) + tx(410,452,'Folds up to carry',{fs:15,c:'#4f5578',w:700,cls:'fade',dl:.8}) +
    tx(597,425,'Tablet',{fs:22,c:'#23a455',cls:'fade',dl:1.1}) + tx(597,452,'Big touch screen',{fs:15,c:'#4f5578',w:700,cls:'fade',dl:1.1}) +
    tx(716,425,'Smartphone',{fs:22,c:'#e53965',cls:'fade',dl:1.4}) + tx(716,452,'Fits in a pocket',{fs:15,c:'#4f5578',w:700,cls:'fade',dl:1.4}) +
    P(400,80,1,'fade',1.8,tx(0,0,'All of these are computers!',{fs:32,w:900,c:'#1d2140'}))
  )});

add({ch:1, title:'What can you do with a computer?',
  text:`So much! Here are some favourite things people do every day.`,
  tipT:'❤️ Most loved', tip:`Seeing and talking to family on a <b>video call</b>, even when they live far away. You will learn how in Chapter 5.`,
  art:() => {
    const it = [['📞','Video call family','#d6f5ff'],['✉️','Send email','#ffd6e0'],['📷','Share photos','#fff0c2'],['📰','Read the news','#dff7df'],['🎬','Watch videos','#efe3ff'],['🩺','Book a doctor','#ffe3c2'],['🛒','Shop','#d6f5ff'],['🃏','Play games','#ffd6e0']];
    let s = P(300,160,1,'pop',.1,D.laptop(`<rect x="8" y="9" width="184" height="114" fill="#ffe9d6"/>` + T(100,70,D.face({hair:'#c9c9c9',glasses:1,shirt:'#e53965'}),.68)));
    it.forEach((p, i) => {
      const a = -Math.PI / 2 + i * Math.PI / 4, x = 400 + 320 * Math.cos(a), y = 235 + 170 * Math.sin(a);
      s += bub(x, y, p[0], p[2], .4 + i * .18, 38) + tx(x, y + 60, p[1], {fs:18, cls:'fade', dl:.5 + i * .18, halo:6});
    });
    return SVG(s);
  }});

/* ===== CHAPTER 2: MEET THE PARTS ===== */
chap(2, `A desktop computer is a team of parts that work together. Let us meet each one.`, ['Monitor','Computer box','Keyboard','Mouse','Speakers and more','Laptops, tablets, phones']);

add({ch:2, title:'Let us build a computer desk',
  text:`Watch the parts arrive one by one. Each part has its own job, and together they make a <b>complete computer</b>.`,
  tipT:'🔌 They all connect', tip:`Every part plugs into the <b>computer box</b> with a cable, or connects without wires.`,
  art:() => SVG(
    P(100,325,1,'fade',0,D.table(600)) +
    `<path d="M600 315C560 320 545 305 505 300" stroke="#555c80" stroke-width="5" fill="none" class="fade" style="animation-delay:1.8s"/>` +
    P(290,161,1,'drop',.5,D.monitor(D.desk())) + lab(400,250,'Monitor (screen)','#ff8a00',1.0) +
    P(600,170,1,'drop',1.3,D.tower()) + lab(642,145,'Computer box','#2f80ed',1.8) +
    P(270,346,1,'rise',2.2,D.kb(260,28)) + lab(400,440,'Keyboard','#23a455',2.6) +
    P(560,343,.42,'rise',2.9,D.mouse()) + lab(600,440,'Mouse','#e53965',3.2) +
    P(215,262,.8,'drop',3.5,D.speaker()) + P(525,262,.8,'drop',3.5,D.speaker()) + lab(200,240,'Speakers','#7c4dff',3.9) +
    P(386,133,.7,'drop',4.3,D.webcam()) + lab(400,108,'Webcam','#00a3a3',4.7)
  )});

add({ch:2, title:'The monitor (the screen)',
  text:`The <b>monitor</b> shows you words, pictures and videos. It is like a TV for your computer.`,
  tipT:'🖥️ Black screen?', tip:`Monitors have their <b>own power button</b>, usually on the bottom edge or the back. Check it is switched on.`,
  art:() => SVG(
    P(213,62,1.7,'pop',.1,D.monitor(
      `<g class="cyc">${D.land()}</g><g class="cyc" style="animation-delay:3s">${D.letter()}</g><g class="cyc" style="animation-delay:6s"><rect x="10" y="10" width="200" height="120" fill="#ffe9d6"/>${T(110,80,D.face({hair:'#c9c9c9',glasses:1,shirt:'#7c4dff'}),.68)}</g>`
    )) +
    lab(105,135,'Screen','#ff8a00',.8) + arrow(160,150,250,185,'#ff8a00',.8) +
    lab(690,300,'Power light','#23a455',1.2,18) + arrow(690,280,572,305,'#23a455',1.2,4) +
    lab(130,400,'Stand','#7c4dff',1.5,18) + arrow(178,395,320,380,'#7c4dff',1.5,4) +
    tx(400,480,'Pictures 🏞️  ·  Letters ✉️  ·  Video calls 👵',{fs:22,c:'#4f5578',cls:'fade',dl:1.8})
  )});

add({ch:2, title:'The computer box',
  text:`This box holds the <b>real computer</b>: the brain, the memory, and the place where your photos and letters are kept. Every other part plugs into it.`,
  tipT:'💻 On a laptop', tip:`All of this is squeezed in underneath the keyboard.`,
  art:() => {
    let vents = '';
    for (let i = 0; i < 4; i++) vents += `<rect x="${618}" y="${338 + i * 12}" width="84" height="5" rx="2.5" fill="#555c80"/>`;
    return SVG(
      tx(128,65,'Outside',{fs:24,c:'#4f5578'}) + P(60,95,1.6,'slL',.1,D.tower()) +
      arrow(208,250,252,250,'#ff8a00',.5,6) +
      tx(510,40,'Inside',{fs:24,c:'#4f5578'}) +
      P(262,58,1,'pop',.6,`<rect width="500" height="400" rx="18" fill="#3d4466"/><rect x="18" y="18" width="464" height="364" rx="10" fill="#2e8b57"/>`) +
      `<path d="M300 300C360 270 420 300 520 260M330 120C400 140 470 110 560 150" stroke="#9be7b5" stroke-width="3" fill="none" opacity=".55" class="fade" style="animation-delay:.9s"/>` +
      P(430,170,1,'pop',1.0,`<rect x="-55" y="-55" width="110" height="110" rx="12" fill="#c0c5d8"/><circle r="45" fill="#262b45"/>`) +
      P(430,170,1,'pop',1.0,A('spinf',0,`<path d="M0 -40Q16 -20 0 0Q-16 -20 0 -40zM40 0Q20 16 0 0Q20 -16 40 0zM0 40Q-16 20 0 0Q16 20 0 40zM-40 0Q-20 -16 0 0Q-20 16 -40 0z" fill="#8a90b0"/><circle r="9" fill="#ffb020"/>`)) +
      [0,1,2].map(i => P(548 + i * 24,105,1,'rise',1.3 + i * .1,`<rect width="16" height="135" rx="3" fill="#1f5f3f"/>${[0,1,2,3,4].map(j => `<rect x="3" y="${10 + j * 25}" width="10" height="16" fill="#ffc94d"/>`).join('')}`)).join('') +
      P(330,320,1,'pop',1.6,`<rect width="120" height="55" rx="8" fill="#555c80"/><rect x="10" y="12" width="100" height="10" rx="3" fill="#8a90b0"/><circle cx="105" cy="42" r="4" fill="#39e07a" class="blink"/>`) +
      P(600,300,1,'pop',1.8,`<rect width="135" height="95" rx="8" fill="#6b7190"/>${T(50,47,A('spinf',0,`<circle r="30" fill="#2b3050"/><path d="M0 -26Q11 -13 0 0Q-11 -13 0 -26zM26 0Q13 11 0 0Q13 -11 26 0zM0 26Q-11 13 0 0Q11 13 0 26zM-26 0Q-13 -11 0 0Q-13 11 -26 0z" fill="#8a90b0"/>`))}`) +
      lab(430,250,'Brain (processor)','#ff8a00',2.1,17) +
      lab(584,88,'Memory','#2f80ed',2.3,17) +
      lab(390,300,'Storage (files)','#7c4dff',2.5,17) +
      lab(667,282,'Power','#e53965',2.7,17) +
      lab(430,95,'Fan keeps it cool','#00a3a3',2.9,15)
    );
  }});

add({ch:2, title:'The keyboard',
  text:`The <b>keyboard</b> is for typing letters, numbers and words. Press a key and its letter appears on the screen.<br><br>Watch the special keys: <b>Shift</b> makes a capital letter, <b>Space</b> makes a gap, <b>Backspace</b> rubs out, and <b>Enter</b> means "done".`,
  tipT:'🐢 No rush', tip:`Take your time and look for each letter. Nobody types fast at first, and the computer happily waits for you.`,
  art:() => SVG(
    `<rect x="120" y="14" width="560" height="160" rx="16" fill="#2d3250"/><rect x="134" y="28" width="532" height="132" rx="6" fill="#fff"/>` +
    `<text x="160" y="104" font-size="48" font-weight="900" fill="#1d2140"><tspan id="kbt"></tspan><tspan class="blink" fill="#ff8a00">|</tspan></text>` +
    `<text id="kbcap" x="400" y="146" font-size="20" font-weight="800" fill="#ff8a00" text-anchor="middle"></text>` +
    T(55,222,D.qwerty())
  ),
  init(el, ctx){
    const t = el.querySelector('#kbt'), cap = el.querySelector('#kbcap');
    const seq = [['Shift','H'],['E'],['L'],['L'],['O'],['Space'],['Shift','M'],['A'],['R'],['Y'],['Back'],['Back'],['Back'],['Back'],['Shift','S'],['A'],['M'],['Enter']];
    let i = 0, s = '', wait = 0;
    const flash = k => { const r = el.querySelector(`[data-k="${k}"] rect`); if (!r) return; r.classList.add('hit'); ctx.after(() => r.classList.remove('hit'), 380); };
    ctx.every(() => {
      if (wait > 0){ wait--; return; }
      if (i >= seq.length){ i = 0; s = ''; t.textContent = ''; cap.textContent = ''; return; }
      const keys = seq[i++], k = keys[keys.length - 1];
      keys.forEach(flash);
      if (k === 'Back'){ s = s.slice(0, -1); cap.textContent = 'Backspace rubs out the last letter'; }
      else if (k === 'Space'){ s += ' '; cap.textContent = 'Space bar makes a gap'; }
      else if (k === 'Enter'){ cap.textContent = 'Enter means "I am done!" ✓'; wait = 5; }
      else if (keys[0] === 'Shift'){ s += k; cap.textContent = 'Shift + ' + k + ' makes a capital ' + k; }
      else { s += k.toLowerCase(); cap.textContent = ''; }
      t.textContent = s;
    }, 650);
  }});

add({ch:2, title:'The mouse',
  text:`The <b>mouse</b> is your pointing hand. When you slide it on the table, an <b>arrow</b> moves on the screen in the same direction.`,
  tipT:'🖱️ Three parts to know', tip:`<b>Left button</b>: click (you will use this most). <b>Right button</b>: shows extra choices. <b>Wheel</b>: scrolls the page up and down.`,
  art:() => SVG(
    P(90,140,2.4,'pop',.1,D.mouse('#e53965')) +
    lab(115,95,'Left button: click','#e53965',.7,16) + arrow(118,112,128,170,'#e53965',.7,4) +
    lab(300,180,'Right button: menu','#7c4dff',1,16) + arrow(240,182,185,182,'#7c4dff',1,4) +
    lab(150,390,'Wheel: scroll','#2f80ed',1.3,16) + arrow(150,370,150,206,'#2f80ed',1.3,4) +
    P(440,40,1.35,'pop',.4,D.monitor(D.land() + T(100,60,`<g class="cmove">${D.cursor(1)}</g>`))) +
    `<rect x="520" y="330" width="150" height="120" rx="18" fill="#efe3ff"/>` +
    T(572,352,`<g class="mmove">${D.mouse('#e53965')}</g>`,.9) +
    tx(595,480,'Move the mouse: the arrow moves too!',{fs:19,c:'#4f5578',cls:'fade',dl:1})
  )});

add({ch:2, title:'Speakers and headphones',
  text:`<b>Speakers</b> let you hear sound: music, videos, and the voices of family on a video call. <b>Headphones</b> do the same, just for your ears.`,
  tipT:'🔈 No sound?', tip:`Look for the little speaker symbol at the bottom corner of the screen. Click it to turn the volume up. Also check the speakers are switched on.`,
  art:() => SVG(
    rings(195,262,70,'#7c4dff',3,5) + rings(605,262,70,'#7c4dff',3,5) +
    P(150,170,1.6,'drop',.1,D.speaker()) + P(560,170,1.6,'drop',.3,D.speaker()) +
    P(330,175,1.4,'pop',.6,A('bob',0,D.headphones())) +
    ['♪','♫','♪','♫'].map((n, i) => `<text x="${370 + i * 22}" y="300" font-size="40" fill="${['#e53965','#2f80ed','#ff8a00','#23a455'][i]}" class="note" style="animation-delay:${i * .75}s">${n}</text>`).join('') +
    tx(195,380,'Speakers',{fs:24,c:'#7c4dff',cls:'fade',dl:.8}) + tx(605,380,'Speakers',{fs:24,c:'#7c4dff',cls:'fade',dl:.8}) +
    tx(400,350,'Headphones',{fs:24,c:'#ff7a59',cls:'fade',dl:1}) +
    P(400,445,1,'pop',1.3,`<rect x="-150" y="-30" width="300" height="60" rx="30" fill="#efe3ff"/><text x="-95" y="12" font-size="32" text-anchor="middle">🔈</text><rect x="-60" y="-6" width="170" height="12" rx="6" fill="#d6c9f5"/><rect x="-60" y="-6" width="120" height="12" rx="6" fill="#7c4dff" class="charge"/>`)
  )});

add({ch:2, title:'More helpers',
  text:`Some extra parts that make a computer even more useful. You do not need all of them, but they are handy!`,
  art:() => {
    const cell = (x, y, col, dev, t, l1, l2, dl) => P(x, y, 1, 'pop', dl, `<rect width="375" height="220" rx="22" fill="${col}"/>${dev}<text x="185" y="80" font-size="28" font-weight="900" fill="#1d2140">${t}</text><text x="185" y="114" font-size="18" font-weight="700" fill="#4f5578">${l1}</text><text x="185" y="140" font-size="18" font-weight="700" fill="#4f5578">${l2}</text>`);
    return SVG(
      cell(17,22,'#fff0c2', T(25,55,D.printer() + `<g class="paper"><rect x="24" y="62" width="72" height="52" fill="#fff" stroke="#aab0c6"/><text x="60" y="96" font-size="22" text-anchor="middle">🌻</text></g>`,1.25), 'Printer','Puts your letters','and photos on paper',.1) +
      cell(408,22,'#d6f5ff', T(55,45,D.webcam(),2.3), 'Webcam','A tiny camera so','family can see you',.3) +
      cell(17,258,'#ffd6e0', rings(80,60,40,'#e53965',3,4) + T(55,30,D.mic(),1.7), 'Microphone','Lets other people','hear your voice',.5) +
      cell(408,258,'#dff7df', `<rect x="128" y="70" width="26" height="70" rx="4" fill="#9aa0bb"/><rect x="132" y="92" width="18" height="26" fill="#2d3250"/>` + T(20,90,`<g class="plug">${D.usb()}</g>`), 'Memory stick','Carries your files','between computers',.7)
    );
  }});

add({ch:2, title:'The laptop',
  text:`A <b>laptop</b> is a whole computer that folds up like a book. The screen, keyboard, speakers and camera are all <b>built in</b>.`,
  tipT:'👆 The touchpad', tip:`The flat square below the keys is a <b>touchpad</b>. Slide one finger on it to move the arrow. Tap it to click. It works just like a mouse.`,
  art:() => SVG(
    P(200,62,2,'fade',0,`<g class="lid">${`<rect width="200" height="132" rx="10" fill="#2d3250"/><rect x="8" y="9" width="184" height="114" rx="3" fill="#cfefff"/>${D.desk(8,9,184,114)}<circle cx="100" cy="4.5" r="2.4" fill="#8a90b0"/>`}</g>` + D.laptop().replace(/<g class="lidg">[\s\S]*?<\/g>/, '')) +
    lab(400,190,'Screen','#ff8a00',1.8) +
    lab(400,32,'Webcam','#00a3a3',2.1,18) + arrow(400,50,400,64,'#00a3a3',2.1,4) +
    lab(95,320,'Keyboard','#23a455',2.4,18) + arrow(150,330,210,340,'#23a455',2.4,4) +
    lab(400,470,'Touchpad = mouse','#e53965',2.7,18) + arrow(400,450,400,400,'#e53965',2.7,4) +
    `<path d="M648 400C690 410 700 440 735 445" stroke="#555c80" stroke-width="5" fill="none" class="fade" style="animation-delay:3s"/>` +
    P(735,430,1,'pop',3.1,`<rect width="40" height="30" rx="6" fill="#3d4466"/><path d="M22 4L12 17H20L16 27L28 12H20z" fill="#ffd23f"/>`) +
    tx(745,410,'Charger',{fs:18,c:'#4f5578',cls:'fade',dl:3.2})
  )});

add({ch:2, title:'Tablets and smartphones',
  text:`Tablets and smartphones are computers with a <b>touch screen</b>. Instead of a mouse, you use your <b>finger</b>.`,
  tipT:'✋ Finger moves', tip:`<b>Tap</b> = click. <b>Swipe</b> = slide your finger to move the page. <b>Pinch</b> two fingers apart to make things bigger.`,
  art:() => {
    let apps = '';
    const ac = ['#ff7a7a','#ffc94d','#5cc96b','#5d9bff','#b388ff','#ff8a00','#00a3a3','#e53965','#7c4dff','#23a455','#2f80ed','#ffb020'];
    const ae = ['✉️','📷','📞','🌐','🎵','🗓️','🌦️','❤️','🃏','🗺️','📰','⏰'];
    for (let i = 0; i < 12; i++){ const x = 22 + (i % 3) * 34, y = 24 + Math.floor(i / 3) * 34; apps += `<rect x="${x}" y="${y}" width="26" height="26" rx="7" fill="${ac[i]}"/><text x="${x + 13}" y="${y + 19}" font-size="15" text-anchor="middle">${ae[i]}</text>`; }
    const pics = ['#ffe3c2','#d6f5ff','#efe3ff'], pe = ['🌻','🐶','🎂'];
    let strip = '';
    pics.forEach((c, i) => { strip += `<rect x="${5 + i * 54}" y="12" width="54" height="94" fill="${c}"/><text x="${32 + i * 54}" y="68" font-size="30" text-anchor="middle">${pe[i]}</text>`; });
    return SVG(
      `<defs><clipPath id="phc"><rect x="5" y="12" width="54" height="94"/></clipPath></defs>` +
      P(120,70,1.65,'drop',.1,D.tablet(`<rect x="9" y="12" width="112" height="146" fill="#1d2140"/>` + apps + `<circle cx="${22 + 34 + 13}" cy="${24 + 34 + 13}" r="16" fill="#fff" class="tap"/>`)) +
      P(520,90,1.9,'drop',.4,`<rect width="64" height="120" rx="12" fill="#2d3250"/><g clip-path="url(#phc)"><g class="swipe">${strip}</g></g><circle cx="32" cy="113" r="3.5" fill="#555c80"/><g class="finger"><circle cx="48" cy="60" r="9" fill="#fff" stroke="#2d3250" stroke-width="2" opacity=".85"/></g>`) +
      lab(228,420,'Tap = click','#23a455',1) +
      lab(581,420,'Swipe = slide','#e53965',1.3)
    );
  }});

add({ch:2, title:'Power and cables',
  text:`A desktop computer must be <b>plugged in</b> to work. Laptops, tablets and phones have a <b>battery</b> inside. Charge them like a mobile phone.`,
  tipT:'⚡ Protect it', tip:`Plug your computer into a <b>power strip with a surge protector</b>. It guards against sudden power spikes, like during a storm.`,
  art:() => SVG(
    `<rect x="0" y="0" width="80" height="500" fill="#f6efe4"/>` +
    P(30,210,1,'pop',.1,`<rect width="56" height="86" rx="10" fill="#fff" stroke="#9aa0bb" stroke-width="3"/><rect x="18" y="22" width="6" height="16" rx="2" fill="#555c80"/><rect x="32" y="22" width="6" height="16" rx="2" fill="#555c80"/><circle cx="28" cy="58" r="5" fill="#555c80"/>`) +
    `<path d="M86 260C140 260 120 430 170 430" stroke="#3d4466" stroke-width="7" fill="none"/><path d="M86 260C140 260 120 430 170 430" stroke="#ffd23f" stroke-width="3" fill="none" class="dash"/>` +
    P(170,415,1,'pop',.3,`<rect width="270" height="36" rx="10" fill="#e8ebf5" stroke="#9aa0bb" stroke-width="3"/>${[0,1,2,3].map(i => `<rect x="${24 + i * 52}" y="10" width="30" height="16" rx="4" fill="#555c80"/>`).join('')}<rect x="236" y="9" width="22" height="18" rx="4" fill="#e0344f"/>`) +
    `<path d="M220 420C220 380 320 380 360 330" stroke="#3d4466" stroke-width="6" fill="none"/><path d="M220 420C220 380 320 380 360 330" stroke="#ffd23f" stroke-width="2.5" fill="none" class="dash"/>` +
    `<path d="M272 420C280 360 520 400 560 335" stroke="#3d4466" stroke-width="6" fill="none"/><path d="M272 420C280 360 520 400 560 335" stroke="#ffd23f" stroke-width="2.5" fill="none" class="dash"/>` +
    P(250,140,1,'pop',.5,D.monitor(D.desk())) + P(520,150,1.05,'pop',.7,D.tower()) +
    lab(100,180,'Wall socket','#4f5578',1.1,17) + lab(305,480,'Power strip','#e53965',1.3,17) +
    P(645,300,.55,'pop',1.5,D.laptop(D.desk(8,9,184,114))) +
    P(668,225,1,'pop',1.7,`<rect width="80" height="40" rx="8" fill="#fff" stroke="#1d2140" stroke-width="4"/><rect x="80" y="12" width="7" height="16" rx="2" fill="#1d2140"/><rect x="6" y="6" width="68" height="28" rx="4" fill="#23a455" class="charge"/><path d="M44 8L32 22H40L36 33L50 18H42z" fill="#fff"/>`) +
    tx(712,210,'Battery charging',{fs:17,c:'#23a455',cls:'fade',dl:1.8})
  )});

add(Object.assign({ch:2, title:'Quick check',
  text:`Let us see what you remember. Click the answer you think is right. It is fine to guess!`},
  quiz('Which part do you use to <b>point and click</b>?', ['⌨️ The keyboard','🖱️ The mouse','🔈 The speaker'], 1, 'The mouse moves the arrow on the screen, and you click its left button.')));

/* ===== CHAPTER 3: HOW IT WORKS INSIDE ===== */
chap(3, `What is going on inside the box? No science degree needed, we will use everyday examples.`, ['In, think, out, store','The brain','Memory and storage','Ones and zeros','Hardware and software','The operating system']);

add({ch:3, title:'Every computer does four jobs',
  text:`<b>1. In:</b> you give it information (typing, clicking, talking).<br><b>2. Think:</b> the brain works on it.<br><b>3. Out:</b> it shows or plays the result.<br><b>4. Store:</b> it saves things to use later.`,
  tipT:'🍲 Like cooking', tip:`Ingredients go <b>in</b>, you <b>cook</b>, the meal comes <b>out</b>, and leftovers are <b>stored</b> in the fridge.`,
  art:() => {
    const box = (x, y, w, h, col, t, dl) => P(x, y, 1, 'pop', dl, `<rect width="${w}" height="${h}" rx="20" fill="#fff" stroke="${col}" stroke-width="5"/><rect width="${w}" height="50" rx="20" fill="${col}"/><rect y="30" width="${w}" height="20" fill="${col}"/><text x="${w / 2}" y="35" font-size="25" font-weight="900" fill="#fff" text-anchor="middle">${t}</text>`);
    return SVG(
      box(30,90,210,215,'#2f80ed','1. IN',.1) + P(48,170,1,'fade',.4,D.kb(175,30)) + P(70,225,.6,'fade',.5,D.mic()) + P(165,225,.6,'fade',.6,D.mouse()) +
      box(295,90,210,215,'#ff8a00','2. THINK',.7) + P(400,210,1,'pop',1,A('pulse',0,D.chip(78))) +
      box(560,90,210,215,'#23a455','3. OUT',1.2) + P(578,152,.52,'fade',1.4,D.monitor(D.land())) + P(712,160,.55,'fade',1.5,D.speaker()) + P(690,228,.5,'fade',1.6,D.printer()) +
      box(295,350,210,135,'#7c4dff','4. STORE',1.8) + P(345,410,.62,'fade',2.1,D.folder()) + P(415,404,.6,'fade',2.2,D.doc('#7c4dff')) +
      arrow(244,198,288,198,'#2f80ed',1.2,6) + mover('M244 198H286',1,1.4,dot('#2f80ed',7)) +
      arrow(509,198,553,198,'#23a455',1.6,6) + mover('M509 198H551',1,1.8,dot('#23a455',7)) +
      `<g class="fade" style="animation-delay:2.2s">${arrow(385,310,385,343,'#7c4dff',0,6)}${arrow(415,343,415,310,'#7c4dff',0,6)}</g>` +
      mover('M385 310V343',1,2.5,dot('#7c4dff',6)) + mover('M415 343V310',1,3,dot('#7c4dff',6))
    );
  }});

add({ch:3, title:'The brain: the processor',
  text:`The <b>processor</b> (also called the <b>CPU</b>) is the computer's brain. It does billions of tiny steps <b>every single second</b>.`,
  tipT:'🤯 How fast is that?', tip:`If you counted one number every second, day and night, it would take you over <b>30 years</b> to reach one billion. A processor does that in about a second.`,
  art:() => {
    const lines = ['M40 175H280','M40 265H280','M760 175H520','M760 265H520','M340 20V112','M460 20V112','M340 470V388','M460 470V388'];
    return SVG(
      lines.map((d, i) => `<path d="${d}" stroke="#9be7d9" stroke-width="6" fill="none" stroke-linecap="round"/>` + mover(d, 1.4, i * .18, dot(['#00a3a3','#ff8a00','#7c4dff','#e53965'][i % 4], 7))).join('') +
      P(400,220,1,'pop',.1,A('pulse',0,D.chip(150))) +
      `<rect x="215" y="415" width="370" height="64" rx="32" fill="#e0f7f5"/>` +
      `<text id="cnt" x="400" y="458" font-size="30" font-weight="900" fill="#00a3a3" text-anchor="middle">0 steps</text>`
    );
  },
  init(el, ctx){
    const c = el.querySelector('#cnt'); let n = 0;
    ctx.every(() => { n += 147000000 + Math.floor(Math.random() * 9000000); if (n > 9e11) n = 0; c.textContent = n.toLocaleString('en-US') + ' steps'; }, 50);
  }});

add({ch:3, title:'Memory and storage',
  text:`<b>Memory</b> is like the top of your desk: the things you are working on <b>right now</b>. When the computer turns off, the desk is cleared.<br><br><b>Storage</b> is like a filing cabinet: your photos and letters stay safe there, even when the power is off.`,
  tipT:'💾 That is why we "save"', tip:`Saving moves your work from the desk into the filing cabinet, so it is still there tomorrow.`,
  art:() => SVG(
    `<rect x="40" y="290" width="340" height="18" rx="4" fill="#d9a06e"/><rect x="58" y="308" width="14" height="140" fill="#8f5f3a"/><rect x="348" y="308" width="14" height="140" fill="#8f5f3a"/>` +
    P(520,140,1,'pop',.1,`<rect width="170" height="310" rx="10" fill="#8a90b0"/>${[0,1,2].map(i => `<rect x="12" y="${14 + i * 100}" width="146" height="88" rx="8" fill="#b9bfd6"/><rect x="60" y="${48 + i * 100}" width="50" height="12" rx="6" fill="#555c80"/>`).join('')}`) +
    P(560,155,.7,'fade',.2,D.doc('#7c4dff')) +
    `<g class="mem-paper">${T(578,160,D.doc('#00a3a3'),.8)}</g>` +
    `<text x="210" y="250" font-size="22" font-weight="900" fill="#00a3a3" text-anchor="middle" class="mem-on">Working on it now ✏️</text>` +
    `<rect width="800" height="500" fill="#1d2140" class="mem-dim"/>` +
    `<g class="mem-off"><rect x="300" y="20" width="200" height="64" rx="32" fill="#e0344f"/><text x="400" y="63" font-size="30" font-weight="900" fill="#fff" text-anchor="middle">⏻ Power off</text>` +
    `<text x="210" y="250" font-size="24" font-weight="900" fill="#fff" text-anchor="middle">Desk cleared!</text>` +
    `<text x="605" y="125" font-size="24" font-weight="900" fill="#fff" text-anchor="middle">Still saved ✓</text></g>` +
    lab(210,470,'Memory = your desk','#00a3a3',.6,19) + lab(605,478,'Storage = filing cabinet','#7c4dff',.8,18)
  )});

add({ch:3, title:'Everything is ones and zeros',
  text:`Deep inside, a computer only understands two things: <b>on</b> and <b>off</b>. We write them as <b>1</b> and <b>0</b>.<br><br>Every letter, photo and song is stored as millions of these tiny switches.`,
  tipT:'💡 Like light switches', tip:`Eight little switches are enough for one letter. The letter <b>H</b> is <b>01001000</b>.`,
  art:() => {
    let s = `<text id="bl" x="400" y="95" font-size="84" font-weight="900" fill="#00a3a3" text-anchor="middle">H</text>`;
    for (let i = 0; i < 8; i++){ s += T(120 + i * 80, 230, D.bulb(i)) + `<text class="bd" x="${120 + i * 80}" y="320" font-size="40" font-weight="900" fill="#1d2140" text-anchor="middle">0</text>`; }
    s += tx(400,400,'ON = 1     OFF = 0',{fs:30,c:'#4f5578'}) + `<text id="bcap" x="400" y="455" font-size="22" font-weight="800" fill="#00a3a3" text-anchor="middle"></text>`;
    return SVG(s);
  },
  init(el, ctx){
    const word = 'HELLO'; let i = 0;
    const show = () => {
      const ch = word[i % word.length], code = ch.charCodeAt(0).toString(2).padStart(8, '0');
      el.querySelector('#bl').textContent = ch;
      el.querySelectorAll('.bulb').forEach((b, j) => b.classList.toggle('on', code[j] === '1'));
      el.querySelectorAll('.bd').forEach((d, j) => { d.textContent = code[j]; d.setAttribute('fill', code[j] === '1' ? '#e09b00' : '#9aa0bb'); });
      el.querySelector('#bcap').textContent = `The letter ${ch} = ${code}`;
      i++;
    };
    show(); ctx.every(show, 2200);
  }});

add({ch:3, title:'Hardware and software',
  text:`<b>Hardware</b> is the parts you can touch: the screen, keyboard, the box.<br><br><b>Software</b> is the instructions that tell the hardware what to do. An <b>app</b> or <b>program</b> is a piece of software that does one job.`,
  tipT:'🎹 Like a piano', tip:`The piano is the <b>hardware</b>. The sheet music is the <b>software</b>. You need both to hear a song!`,
  art:() => {
    let keys = '';
    for (let i = 0; i < 8; i++) keys += `<rect x="${i * 40}" y="0" width="38" height="120" rx="4" fill="#fff" stroke="#9aa0bb" stroke-width="2" ${[1,3,6].includes(i) ? `class="kpr" style="animation-delay:${i * .4}s"` : ''}/>`;
    [0,1,3,4,5].forEach(i => keys += `<rect x="${i * 40 + 26}" y="0" width="26" height="72" rx="3" fill="#1d2140"/>`);
    let staff = '';
    for (let i = 0; i < 5; i++) staff += `<line x1="20" x2="280" y1="${40 + i * 16}" y2="${40 + i * 16}" stroke="#9aa0bb" stroke-width="2"/>`;
    const notes = [[60,96],[110,80],[160,104],[210,72],[250,88]].map(([x, y], i) => `<g class="pop" style="animation-delay:${1 + i * .2}s"><ellipse cx="${x}" cy="${y}" rx="10" ry="7.5" fill="#00a3a3"/><line x1="${x + 9}" y1="${y}" x2="${x + 9}" y2="${y - 40}" stroke="#00a3a3" stroke-width="3"/></g>`).join('');
    return SVG(
      `<style>.kpr{animation:kpr 2.4s infinite}@keyframes kpr{0%,8%{fill:#ffd23f}14%,100%{fill:#fff}}</style>` +
      tx(200,70,'HARDWARE',{fs:34,c:'#ff8a00',w:900}) + tx(200,105,'You can touch it',{fs:20,c:'#4f5578'}) +
      P(40,170,1,'slL',.2,`<rect x="-14" y="-40" width="348" height="174" rx="16" fill="#3d4466"/>${keys}`) +
      tx(600,70,'SOFTWARE',{fs:34,c:'#00a3a3',w:900}) + tx(600,105,'Instructions to follow',{fs:20,c:'#4f5578'}) +
      P(450,140,1,'slR',.5,`<rect width="300" height="170" rx="14" fill="#fff" stroke="#00a3a3" stroke-width="4"/>${staff}${notes}`) +
      ['♪','♫','♪'].map((n, i) => mover('M450 250C410 180 380 180 360 240', 2.4, 1.2 + i * .8, `<text font-size="38" fill="#7c4dff" text-anchor="middle">${n}</text>`)).join('') +
      P(400,410,1,'rise',1.8,`<rect x="-330" y="-46" width="660" height="92" rx="20" fill="#e0f7f5"/><text x="-300" y="10" font-size="22" font-weight="900" fill="#00a3a3">Apps:</text>${['🧮','🌐','✉️','🃏','📷','🎵'].map((e, i) => `<rect x="${-200 + i * 85}" y="-32" width="64" height="64" rx="16" fill="#fff" stroke="#9be7d9" stroke-width="3"/><text x="${-168 + i * 85}" y="12" font-size="34" text-anchor="middle">${e}</text>`).join('')}`)
    );
  }});

add({ch:3, title:'The operating system',
  text:`The <b>operating system</b> is the main software that runs everything. It is the <b>manager</b> that lets you, your apps, and the hardware work together.`,
  tipT:'🏷️ Names you will hear', tip:`<b>Windows</b> and <b>Mac</b> on computers. <b>Android</b> and <b>iPhone (iOS)</b> on phones and tablets.`,
  art:() => {
    const layer = (y, h, col, t, sub, dl) => P(130, y, 1, 'drop', dl, `<rect width="560" height="${h}" rx="18" fill="${col}"/><text x="280" y="${sub ? h / 2 - 2 : h / 2 + 10}" font-size="28" font-weight="900" fill="#fff" text-anchor="middle">${t}</text>${sub ? `<text x="280" y="${h / 2 + 26}" font-size="18" font-weight="700" fill="#fff" text-anchor="middle" opacity=".92">${sub}</text>` : ''}`);
    return SVG(
      layer(395,80,'#8a90b0','Hardware','screen · keyboard · box · mouse',.1) +
      layer(300,80,'#00a3a3','Operating system','Windows · Mac · Android · iPhone',.6) +
      layer(205,80,'#ff8a00','Apps','email · web browser · photos · games',1.1) +
      P(410,120,.95,'drop',1.6,D.face({hair:'#c9c9c9',glasses:1,shirt:'#7c4dff'})) + lab(520,110,'You!','#7c4dff',2,22) +
      `<g class="fade" style="animation-delay:2.2s">${arrow(80,440,80,140,'#00a3a3',0,6)}${arrow(730,140,730,440,'#00a3a3',0,6)}</g>` +
      mover('M80 440V140',2,2.4,dot('#ffb020',8)) + mover('M730 140V440',2,2.8,dot('#ffb020',8))
    );
  }});
