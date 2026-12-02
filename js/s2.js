/* ===== CHAPTER 4: USING A COMPUTER ===== */
chap(4, `Time to try it yourself! The next pages have little practice games. Have fun with them.`, ['Turning it on','The desktop','Clicking','Double-clicking','Scrolling','Dragging','Typing','Windows','Files and folders','Turning it off']);

/* manual double-click detector (generous timing for beginners) */
function dbl(el, single, double){
  let last = 0;
  el.addEventListener('click', e => {
    const now = Date.now();
    if (now - last < 650){ last = 0; double(e); } else { last = now; single(e); }
  });
}

add({ch:4, title:'Turning the computer on',
  text:`Find the <b>power button</b>. It has this symbol: <b>⏻</b><br><br>Press it once and let go. The computer takes a little while to wake up, so be patient.`,
  tipT:'💻 On a laptop', tip:`Open the lid. The power button is usually above the keyboard or on the side. On a desktop, switch the monitor on too.`,
  art:() => SVG(
    `<rect x="60" y="306" width="680" height="14" rx="5" fill="#d9a06e"/>` +
    P(150,40,1.5,'pop',.1,D.monitor(
      `<g id="pwoff"><rect x="10" y="10" width="200" height="120" fill="#14162b"/><text x="110" y="76" font-size="13" font-weight="700" fill="#555c80" text-anchor="middle">(the screen is off)</text></g>` +
      `<g id="pwboot" style="display:none"><rect x="10" y="10" width="200" height="120" fill="#14162b"/><rect x="92" y="40" width="16" height="16" fill="#ff7a59"/><rect x="112" y="40" width="16" height="16" fill="#5cc96b"/><rect x="92" y="60" width="16" height="16" fill="#5d9bff"/><rect x="112" y="60" width="16" height="16" fill="#ffc94d"/>${T(110,100,`<g class="spinf"><circle r="9" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="30 30"/></g>`)}</g>` +
      `<g id="pwdesk" style="display:none">${D.desk()}<text x="110" y="62" font-size="18" font-weight="900" fill="#1d2140" text-anchor="middle">Welcome!</text></g>`
    )) +
    T(560,60,`<g id="pwtower">${D.tower('#9aa0bb')}</g><circle id="pwring" cx="42" cy="58" r="20" fill="none" stroke="#ffb020" stroke-width="5" class="pulse"/><rect x="0" y="0" width="85" height="175" fill="transparent" style="cursor:pointer" id="pwhit"/>`,1.4) +
    `<text id="pwhint" x="620" y="40" font-size="20" font-weight="900" fill="#ffb020" text-anchor="middle">Press me! ⬇</text>`
  ) + `<button class="bigbtn" id="pwb">⏻ Press the power button</button><div class="status" id="pws">The power button is on the computer box. It has this symbol: ⏻</div>`,
  init(el, ctx){
    const $$ = id => el.querySelector('#' + id);
    let on = false, busy = false;
    const press = () => {
      if (busy) return;
      if (!on){
        busy = true; on = true;
        $$('pwtower').innerHTML = D.tower('#39e07a'); $$('pwring').style.display = 'none'; $$('pwhint').style.display = 'none';
        $$('pwoff').style.display = 'none'; $$('pwboot').style.display = '';
        $$('pws').textContent = 'Starting up… A real computer can take a minute or two. Be patient!';
        ctx.after(() => { $$('pwboot').style.display = 'none'; $$('pwdesk').style.display = ''; $$('pws').textContent = '🎉 It is on! This first screen is called the desktop.'; $$('pwb').textContent = '↺ Try it again'; busy = false; confetti(el, 40); }, 2800);
      } else {
        on = false;
        $$('pwtower').innerHTML = D.tower('#9aa0bb'); $$('pwring').style.display = ''; $$('pwhint').style.display = '';
        $$('pwdesk').style.display = 'none'; $$('pwoff').style.display = '';
        $$('pwb').textContent = '⏻ Press the power button';
        $$('pws').textContent = 'The power button is on the computer box. It has this symbol: ⏻';
      }
    };
    $$('pwb').onclick = press; $$('pwhit').onclick = press;
  }});

add({ch:4, title:'The desktop',
  text:`When the computer is ready, you see the <b>desktop</b>. It is your starting place, like the top of a real desk.<br><br>Small pictures called <b>icons</b> open things when you double-click them.`,
  tipT:'🪟 Start button', tip:`Everything on the computer can be found from the <b>Start button</b> in the bottom corner. On a Mac, look at the row of icons along the bottom, called the Dock.`,
  art:() => {
    const icon = (y, draw, name, dl) => P(112, y, 1, 'pop', dl, draw + `<text y="44" font-size="13" font-weight="800" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#1d2140" stroke-width="3">${name}</text>`);
    return SVG(
      `<rect x="50" y="20" width="700" height="410" rx="18" fill="#2d3250"/>` + D.land(66,36,668,378) +
      icon(90,T(-22,-26,D.folder(),.5),'Documents',.4) +
      icon(180,`<path d="M-16 -18H16L13 22H-13z" fill="#e8ebf5" stroke="#8a90b0" stroke-width="2"/><rect x="-20" y="-24" width="40" height="7" rx="3" fill="#8a90b0"/>`,'Trash',.55) +
      icon(270,`<circle r="22" fill="#2f80ed"/><ellipse rx="10" ry="22" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M-22 0H22M-18 -11H18M-18 11H18" stroke="#fff" stroke-width="2.5"/>`,'Internet',.7) +
      `<rect x="66" y="368" width="668" height="46" fill="#1d2140" opacity=".9"/>` +
      `<rect x="80" y="374" width="36" height="34" rx="8" fill="#2f80ed"/><path d="M89 382h8v8h-8zM99 382h8v8h-8zM89 392h8v8h-8zM99 392h8v8h-8z" fill="#fff"/>` +
      [0,1,2].map(i => `<rect x="${140 + i * 46}" y="376" width="32" height="30" rx="7" fill="${['#ffc94d','#2f80ed','#e53965'][i]}"/>`).join('') +
      `<text x="700" y="398" font-size="18" font-weight="800" fill="#fff" text-anchor="middle">10:30</text>` +
      lab(470,140,'Background picture','#3f51b5',1) +
      lab(300,190,'Icons: double-click to open','#ff8a00',1.4,18) + arrow(178,190,150,190,'#ff8a00',1.4,4) +
      lab(130,470,'Start button','#2f80ed',1.8,18) + arrow(105,452,98,414,'#2f80ed',1.8,4) +
      lab(400,470,'Taskbar','#7c4dff',2.1,18) + arrow(400,452,400,418,'#7c4dff',2.1,4) +
      lab(700,470,'Clock','#23a455',2.4,18) + arrow(700,452,700,412,'#23a455',2.4,4)
    );
  }});

add({ch:4, title:'Practice: clicking',
  text:`<b>Hold the mouse gently</b>, with your hand resting on it and your pointer finger on the <b>left button</b>.<br><br>To <b>click</b>: point the arrow at something, then press the button and let go, quickly, like a tap. Pop all the balloons!`,
  tipT:'🖐️ Handy trick', tip:`Ran out of table? Lift the mouse up, put it back in the middle, and keep going. The arrow does not move while the mouse is in the air.`,
  art:`<div class="play" id="pl"><div class="pmsg" id="pm">Click each balloon to pop it! <span id="pc">0</span> of 6</div></div>`,
  init(el, ctx){
    const pl = el.querySelector('#pl');
    const cols = ['#e53965','#2f80ed','#ffb020','#23a455','#7c4dff','#ff7a59'];
    const build = () => {
      pl.querySelectorAll('.balloon,.boom,.bigbtn').forEach(b => b.remove());
      el.querySelector('#pm').innerHTML = 'Click each balloon to pop it! <span id="pc">0</span> of 6';
      let n = 0;
      cols.forEach((c, i) => {
        const b = document.createElement('button');
        b.className = 'balloon'; b.setAttribute('aria-label', 'balloon');
        b.style.left = (6 + i * 15) + '%'; b.style.top = (22 + ((i * 37) % 45)) + '%';
        b.style.animationDelay = (-i * .6) + 's';
        b.innerHTML = `<svg viewBox="0 0 60 90"><path d="M30 2C14 2 4 15 4 30c0 18 15 30 26 34 11-4 26-16 26-34C56 15 46 2 30 2z" fill="${c}"/><ellipse cx="20" cy="20" rx="6" ry="9" fill="#fff" opacity=".45"/><path d="M27 64h6l-3 5z" fill="${c}"/><path d="M30 69Q24 78 30 88" stroke="#8a90b0" stroke-width="1.5" fill="none"/></svg>`;
        b.onclick = () => {
          b.classList.add('popped');
          const boom = document.createElement('div'); boom.className = 'boom'; boom.textContent = '💥';
          boom.style.left = b.style.left; boom.style.top = b.style.top; pl.appendChild(boom);
          n++; el.querySelector('#pc').textContent = n;
          if (n === cols.length){
            el.querySelector('#pm').innerHTML = '🎉 Wonderful! You are a clicking expert!';
            confetti(pl);
            const again = document.createElement('button'); again.className = 'bigbtn'; again.textContent = '↺ Play again';
            again.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5';
            again.onclick = build; pl.appendChild(again);
          }
        };
        pl.appendChild(b);
      });
    };
    build();
  }});

add({ch:4, title:'Practice: double-click and right-click',
  text:`To <b>open</b> an icon, you <b>double-click</b>: two quick clicks, one right after the other, without moving the mouse.<br><br>Try opening the folder. Then try the <b>right button</b> on the folder to see a menu of extra choices.`,
  tipT:'🐇 Not opening?', tip:`Click a little faster, and keep the mouse very still between the two clicks. It takes practice, so keep trying!`,
  art:`<div class="play" id="dp"><div class="pmsg" id="dm">Double-click the folder to open it</div><button class="folderbtn" id="fb"><span class="ficon">📁</span>Family Photos</button></div>`,
  init(el){
    const dp = el.querySelector('#dp'), fb = el.querySelector('#fb'), dm = el.querySelector('#dm');
    const closeMenu = () => { const m = dp.querySelector('.ctxmenu'); if (m) m.remove(); };
    dbl(fb, () => { closeMenu(); fb.classList.add('sel'); dm.innerHTML = '👍 That was <span>one click</span>: it selects the folder. Now click <span>twice, quickly!</span>'; },
      () => {
        closeMenu(); fb.classList.remove('sel');
        dm.innerHTML = '🎉 You opened it with a <span>double-click!</span>';
        const w = document.createElement('div'); w.className = 'openwin';
        w.innerHTML = `<div class="bar">📁 Family Photos <button aria-label="Close">✕</button></div><div class="photos"><span>🌻</span><span>🐶</span><span>🎂</span><span>👨‍👩‍👧</span><span>🏖️</span><span>🎄</span></div>`;
        w.querySelector('button').onclick = () => { w.remove(); dm.innerHTML = 'Closed with the ✕ button. Now try a <span>right-click</span> on the folder.'; };
        dp.appendChild(w); confetti(dp, 40);
      });
    fb.addEventListener('contextmenu', e => {
      e.preventDefault(); closeMenu();
      const r = dp.getBoundingClientRect(), m = document.createElement('div');
      m.className = 'ctxmenu'; m.innerHTML = '<div>📂 Open</div><div>✏️ Rename</div><div>📋 Copy</div><div>🗑️ Delete</div>';
      m.style.left = Math.min(e.clientX - r.left, r.width - 170) + 'px'; m.style.top = Math.min(e.clientY - r.top, r.height - 190) + 'px';
      dp.appendChild(m);
      dm.innerHTML = '👏 That was a <span>right-click!</span> It shows a menu of extra choices.';
      m.onclick = ev => { ev.stopPropagation(); closeMenu(); };
    });
    dp.addEventListener('click', e => { if (!e.target.closest('.ctxmenu') && !e.target.closest('#fb')) closeMenu(); });
  }});

add({ch:4, title:'Practice: scrolling',
  text:`Some pages are longer than the screen. <b>Scrolling</b> moves the page up and down, like rolling a scroll of paper.<br><br>Roll the mouse <b>wheel</b> toward you to go down. There is a present at the bottom!`,
  tipT:'🌀 No wheel?', tip:`Drag the bar on the right edge. On a laptop touchpad, slide <b>two fingers</b> up or down. On a phone or tablet, swipe the page with one finger.`,
  art:() => {
    const items = ['🍎 Apples','🍌 Bananas','🍇 Grapes','🍊 Oranges','🍓 Strawberries','🍉 Watermelon','🍍 Pineapple','🥝 Kiwi','🍒 Cherries','🍑 Peaches','🍐 Pears','🥭 Mango'];
    return `<div class="play"><div class="pmsg" id="sm">Scroll down to find the present ⬇</div><div class="scrollbox" id="sb">${items.map((t, i) => `<div class="it">${t}${i % 3 === 2 ? ' <small style="color:#9aa0bb">keep going ⬇</small>' : ''}</div>`).join('')}<div class="gift"><span>🎁</span>You found the present! Well done!</div></div></div>`;
  },
  init(el){
    const sb = el.querySelector('#sb'), sm = el.querySelector('#sm'); let done = false;
    sb.addEventListener('scroll', () => {
      if (!done && sb.scrollTop + sb.clientHeight >= sb.scrollHeight - 12){ done = true; sm.innerHTML = '🎉 You reached the bottom! Now scroll back <span>up</span> to the top.'; confetti(el, 40); }
      else if (done && sb.scrollTop < 5){ sm.innerHTML = '⭐ Perfect! You can scroll up and down.'; }
    });
  }});

add({ch:4, title:'Practice: dragging',
  text:`<b>Dragging</b> moves things around the screen.<br><br>Point at the letter, <b>press and hold</b> the left button, move the mouse to the mailbox, then <b>let go</b>.`,
  tipT:'📂 Where you will use it', tip:`Dragging is how you move a photo into a folder, or move a window to another part of the screen.`,
  art:`<div class="play" id="gp"><div class="pmsg" id="gm">Drag the letter into the mailbox</div><div class="mailbox" id="mb">📮<small>Mailbox</small></div><div class="dragitem" id="lt" style="left:9%;top:42%">✉️</div></div>`,
  init(el){
    const gp = el.querySelector('#gp'), lt = el.querySelector('#lt'), mb = el.querySelector('#mb'), gm = el.querySelector('#gm');
    let dx = 0, dy = 0, drag = false;
    const over = () => { const a = lt.getBoundingClientRect(), b = mb.getBoundingClientRect(); const cx = a.left + a.width / 2, cy = a.top + a.height / 2; return cx > b.left - 20 && cx < b.right + 20 && cy > b.top - 20 && cy < b.bottom + 20; };
    lt.addEventListener('pointerdown', e => { drag = true; lt.setPointerCapture(e.pointerId); const r = lt.getBoundingClientRect(); dx = e.clientX - r.left; dy = e.clientY - r.top; lt.classList.add('dragging'); gm.innerHTML = 'Keep holding… now move to the <span>mailbox</span>'; });
    lt.addEventListener('pointermove', e => {
      if (!drag) return;
      const g = gp.getBoundingClientRect();
      lt.style.left = Math.max(0, Math.min(g.width - 90, e.clientX - g.left - dx)) + 'px';
      lt.style.top = Math.max(0, Math.min(g.height - 90, e.clientY - g.top - dy)) + 'px';
      mb.classList.toggle('hot', over());
    });
    const end = () => {
      if (!drag) return; drag = false; lt.classList.remove('dragging'); mb.classList.remove('hot');
      if (over()){
        lt.style.display = 'none'; gm.innerHTML = '🎉 Delivered! You dragged and dropped it!'; confetti(gp, 50);
        const again = document.createElement('button'); again.className = 'bigbtn'; again.textContent = '↺ Try again';
        again.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5';
        again.onclick = () => { again.remove(); lt.style.display = ''; lt.style.left = '9%'; lt.style.top = '42%'; gm.textContent = 'Drag the letter into the mailbox'; };
        gp.appendChild(again);
      } else gm.innerHTML = 'You let go too early. That is OK, <span>try again!</span>';
    };
    lt.addEventListener('pointerup', end); lt.addEventListener('pointercancel', end);
  }});

add({ch:4, title:'Practice: typing',
  text:`Click in the white box, then type your name. Press <b>Enter</b> when you are done.<ul><li><b>Space bar</b>: the long key, makes a gap</li><li><b>⌫ Backspace</b>: rubs out a mistake</li><li><b>⇧ Shift</b>: hold it while pressing a letter for a CAPITAL</li><li><b>Enter ↵</b>: "I am done"</li></ul>`,
  tipT:'👀 Find the blinking line', tip:`The little blinking line is called the <b>cursor</b>. It shows where your next letter will appear.`,
  art:() => {
    const rows = ['QWERTYUIOP'.split('').concat(['Back']), 'ASDFGHJKL'.split('').concat(['Enter']), ['Shift'].concat('ZXCVBNM'.split('')), ['Space']];
    const nm = {Back:'⌫ Back', Enter:'Enter ↵', Shift:'⇧ Shift', Space:'Space bar'};
    const kb = rows.map(r => `<div class="row">${r.map(k => `<button data-k="${k}" class="${k === 'Space' ? 'space' : nm[k] ? 'wide' : ''}">${nm[k] || k}</button>`).join('')}</div>`).join('');
    return `<div class="kwrap"><div class="kscreen" id="ks"><span id="kt"></span><span class="caret"></span></div><input class="kin" id="kin" placeholder="Click here, then type your name" autocomplete="off" spellcheck="false"><div class="hello" id="kh"></div><div class="okb" id="okb">${kb}</div></div>`;
  },
  init(el, ctx){
    const kin = el.querySelector('#kin'), kt = el.querySelector('#kt'), kh = el.querySelector('#kh');
    let shift = false;
    const lit = k => { const b = el.querySelector(`#okb [data-k="${k}"]`); if (!b) return; b.classList.add('lit'); ctx.after(() => b.classList.remove('lit'), 250); };
    const sync = () => { kt.textContent = kin.value; };
    const enter = () => { const v = kin.value.trim(); kh.textContent = v ? `Hello, ${v}! 👋 Nice to meet you!` : 'Type your name first, then press Enter.'; if (v) confetti(el, 40); };
    kin.addEventListener('input', sync);
    kin.addEventListener('keydown', e => {
      const k = e.key === ' ' ? 'Space' : e.key === 'Backspace' ? 'Back' : e.key.length === 1 ? e.key.toUpperCase() : e.key;
      lit(k);
      if (e.key === 'Enter') enter();
    });
    el.querySelectorAll('#okb button').forEach(b => b.onclick = () => {
      const k = b.dataset.k; lit(k);
      if (k === 'Back') kin.value = kin.value.slice(0, -1);
      else if (k === 'Space') kin.value += ' ';
      else if (k === 'Enter') enter();
      else if (k === 'Shift'){ shift = !shift; b.style.background = shift ? '#ffd23f' : ''; return; }
      else { kin.value += shift ? k : k.toLowerCase(); }
      if (shift && k !== 'Shift'){ shift = false; el.querySelector('#okb [data-k="Shift"]').style.background = ''; }
      sync();
    });
  }});

add({ch:4, title:'Practice: windows',
  text:`Each program opens in its own box called a <b>window</b>. Three buttons in the top corner control it:<ul><li><b>—</b> hides it (it waits on the taskbar)</li><li><b>▢</b> makes it fill the screen</li><li><b>✕</b> closes it</li></ul>Try all the tasks below the picture!`,
  tipT:'🍎 On a Mac', tip:`The buttons are three coloured circles on the <b>left</b>: red closes, yellow hides, green fills the screen.`,
  art:`<div class="desk" id="dk"><button class="dicon" id="di"><span class="di">📝</span>Notes</button><div class="win" id="wn"><div class="tb"><span>📝 My Notes</span><button id="bmin" aria-label="Hide">—</button><button id="bmax" aria-label="Fill the screen">▢</button><button id="bx" class="x" aria-label="Close">✕</button></div><div class="wb">Dear diary,<br>Today I learned how to use a computer! 😊</div></div><div class="taskbar"><div class="start">⊞</div><button class="tbapp" id="tba">📝 Notes</button><div class="clock">10:30</div></div></div>
   <ul class="checks" id="ck"><li data-t="min">Hide it with —</li><li data-t="back">Bring it back from the taskbar</li><li data-t="max">Fill the screen with ▢</li><li data-t="x">Close it with ✕</li><li data-t="open">Double-click Notes to open it again</li></ul>`,
  init(el){
    const w = el.querySelector('#wn'), tba = el.querySelector('#tba'), di = el.querySelector('#di');
    const done = t => { const li = el.querySelector(`#ck [data-t="${t}"]`); if (li && !li.classList.contains('done')){ li.classList.add('done'); if (el.querySelectorAll('#ck .done').length === 5) confetti(el); } };
    el.querySelector('#bmin').onclick = () => { w.classList.add('min'); tba.classList.add('glow'); done('min'); };
    tba.onclick = () => { if (w.classList.contains('min')){ w.classList.remove('min'); tba.classList.remove('glow'); done('back'); } };
    el.querySelector('#bmax').onclick = () => { w.classList.toggle('max'); done('max'); };
    el.querySelector('#bx').onclick = () => { w.classList.add('gone'); w.classList.remove('max'); tba.hidden = true; done('x'); };
    dbl(di, () => di.classList.add('sel'), () => { di.classList.remove('sel'); w.classList.remove('gone', 'min'); tba.hidden = false; tba.classList.remove('glow'); done('open'); });
  }});

add({ch:4, title:'Files and folders',
  text:`A <b>file</b> is one thing you save: a letter, a photo, a song.<br><br>A <b>folder</b> holds files together, just like a paper folder. Folders can even go inside other folders!`,
  tipT:'🏷️ Name it clearly', tip:`Give files names you will recognise later, like <b>Birthday photos 2026</b> or <b>Letter to Sam</b>.`,
  art:() => SVG(
    P(560,90,1,'pop',.1,`<rect width="190" height="330" rx="12" fill="#8a90b0"/><rect x="14" y="16" width="162" height="92" rx="8" fill="#b9bfd6"/><rect x="14" y="222" width="162" height="92" rx="8" fill="#b9bfd6"/><rect x="70" y="52" width="50" height="12" rx="6" fill="#555c80"/><rect x="70" y="258" width="50" height="12" rx="6" fill="#555c80"/>`) +
    `<g class="ff-drawer">${T(574,122,`<rect width="162" height="92" rx="8" fill="#d3d8ea" stroke="#8a90b0" stroke-width="3"/><rect x="56" y="36" width="50" height="12" rx="6" fill="#555c80"/><text x="81" y="80" font-size="16" font-weight="900" fill="#1d2140" text-anchor="middle">Documents</text>`)}</g>` +
    `<g class="ff-folder">${T(310,190,D.folder() + `<text x="45" y="52" font-size="15" font-weight="900" fill="#7a5b00" text-anchor="middle">Letters</text>`,1.3)}</g>` +
    `<g class="ff-paper">${T(70,170,D.doc(),1.25)}</g>` +
    tx(108,300,'Letter to Sam',{fs:20,c:'#2f80ed'}) + tx(368,310,'Folder',{fs:20,c:'#e09b00'}) + tx(655,450,'Storage',{fs:20,c:'#4f5578'}) +
    `<g class="ff-path"><rect x="95" y="360" width="440" height="56" rx="28" fill="#e7f8ee"/><text x="315" y="396" font-size="22" font-weight="900" fill="#23a455" text-anchor="middle">Documents › Letters › Letter to Sam</text></g>`
  )});

add({ch:4, title:'Turning the computer off',
  text:`When you are finished, click <b>Start</b>, then <b>Power</b>, then <b>Shut down</b>. Wait for the screen to go dark.<br><br>Do not just pull the plug: you could lose your work.`,
  tipT:'😴 Laptop shortcut', tip:`You can simply <b>close the lid</b>. The laptop goes to sleep and wakes up when you open it again.`,
  art:() => SVG(
    `<rect x="70" y="20" width="660" height="410" rx="18" fill="#2d3250"/>` + D.land(86,36,628,378) +
    `<rect x="86" y="372" width="628" height="42" fill="#1d2140" opacity=".9"/><rect x="100" y="377" width="34" height="32" rx="8" fill="#2f80ed"/><path d="M108 384h8v8h-8zM118 384h8v8h-8zM108 394h8v8h-8zM118 394h8v8h-8z" fill="#fff"/>` +
    `<g class="sd-menu"><rect x="96" y="160" width="250" height="210" rx="12" fill="#fff"/><text x="120" y="200" font-size="20" font-weight="800" fill="#1d2140">📄 Documents</text><text x="120" y="240" font-size="20" font-weight="800" fill="#1d2140">🌐 Internet</text><text x="120" y="280" font-size="20" font-weight="800" fill="#1d2140">⚙️ Settings</text><line x1="110" x2="330" y1="320" y2="320" stroke="#e6e8f0" stroke-width="2"/><circle cx="132" cy="350" r="15" fill="#ffe3e7"/><path d="M126 345a8 8 0 1 0 12 0M132 340v8" fill="none" stroke="#e0344f" stroke-width="3" stroke-linecap="round"/><text x="156" y="357" font-size="18" font-weight="800" fill="#4f5578">Power</text></g>` +
    `<g class="sd-sub"><rect x="190" y="230" width="190" height="130" rx="12" fill="#fff" stroke="#c9cfe2" stroke-width="2"/><rect class="sd-hl" x="198" y="282" width="174" height="36" rx="8" fill="#ffe3e7"/><text x="214" y="266" font-size="19" font-weight="800" fill="#1d2140">😴 Sleep</text><text x="214" y="307" font-size="19" font-weight="800" fill="#e0344f">⏻ Shut down</text><text x="214" y="348" font-size="19" font-weight="800" fill="#1d2140">↻ Restart</text></g>` +
    `<g class="sd-black"><rect x="86" y="36" width="628" height="378" fill="#0d0f1f"/><text x="400" y="230" font-size="28" font-weight="800" fill="#c9cfe2" text-anchor="middle">Shutting down…</text></g>` +
    `<g class="sd-cur">${D.cursor(1.3)}</g>` +
    `<text x="400" y="475" font-size="26" font-weight="900" fill="#23a455" text-anchor="middle" class="sd-c1">1. Click Start</text>` +
    `<text x="400" y="475" font-size="26" font-weight="900" fill="#23a455" text-anchor="middle" class="sd-c2">2. Click Power</text>` +
    `<text x="400" y="475" font-size="26" font-weight="900" fill="#e0344f" text-anchor="middle" class="sd-c3">3. Click Shut down</text>` +
    `<text x="400" y="475" font-size="26" font-weight="900" fill="#4f5578" text-anchor="middle" class="sd-c4">4. Wait for the screen to go dark ✓</text>`
  )});

add(Object.assign({ch:4, title:'Quick check',
  text:`One more little question. Take your time.`},
  quiz('How do you <b>open</b> a folder on the desktop?', ['Click it once','Double-click it','Press the power button'], 1, 'Two quick clicks open it. One click only selects it.')));
