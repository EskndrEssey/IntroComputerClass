/* Computer Literacy - presentation engine */
const CH = [
  {n:'Welcome', c:'#7c4dff', icon:'👋'},
  {n:'What is a computer?', c:'#2f80ed', icon:'💡'},
  {n:'Meet the parts', c:'#ff8a00', icon:'🖥️'},
  {n:'How it works inside', c:'#00a3a3', icon:'⚙️'},
  {n:'Using a computer', c:'#23a455', icon:'🖱️'},
  {n:'The internet', c:'#3f51b5', icon:'🌍'},
  {n:'Staying safe online', c:'#e53965', icon:'🛡️'},
  {n:'You did it!', c:'#e09b00', icon:'🏆'}
];
const S = [];
function add(o){ S.push(o); }
function chap(ch, text, items){ S.push({ch, lay:'chap', title:CH[ch].n, text, items}); }

const $ = s => document.querySelector(s);
let cur = 0, timers = [], alive = 0;
const KEY = 'computer-literacy-v1';

const ctx = {
  every(f, ms){ const t = setInterval(f, ms); timers.push(() => clearInterval(t)); return t; },
  after(f, ms){ const t = setTimeout(f, ms); timers.push(() => clearTimeout(t)); return t; },
  on(el, ev, f, o){ el.addEventListener(ev, f, o); timers.push(() => el.removeEventListener(ev, f, o)); },
  raf(f){ const id = alive; const loop = t => { if (id !== alive) return; if (f(t) !== false) requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  alive(){ return alive; }
};

function confetti(el, n = 60){
  const cols = ['#7c4dff','#2f80ed','#00a3a3','#23a455','#ff8a00','#e53965','#ffd23f'];
  for (let i = 0; i < n; i++){
    const d = document.createElement('div');
    d.className = 'confetti';
    d.style.left = Math.random()*100 + '%';
    d.style.background = cols[i % cols.length];
    d.style.animationDelay = (Math.random()*0.6) + 's';
    d.style.animationDuration = (2 + Math.random()*1.4) + 's';
    el.appendChild(d);
    setTimeout(() => d.remove(), 4200);
  }
}

/* quiz helper: returns {art, init} */
function quiz(q, opts, ok, why){
  return {
    art: `<div class="quiz"><div class="qq">${q}</div><div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`,
    init(el){
      const fb = el.querySelector('.fb');
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (+b.dataset.i === ok){
          el.querySelectorAll('.opt').forEach(x => x.classList.remove('wrong'));
          b.classList.add('right'); fb.className = 'fb good'; fb.innerHTML = '🎉 Yes! ' + why; confetti(el);
        } else {
          b.classList.add('wrong'); fb.className = 'fb bad'; fb.innerHTML = 'Not quite. Try another one, you can do it!';
        }
      });
    }
  };
}

function bubbles(){
  let h = '';
  for (let i = 0; i < 7; i++){
    const s = 40 + (i*37) % 120;
    h += `<span class="bub" style="width:${s}px;height:${s}px;left:${(i*16+5)%95}%;top:${(i*29+8)%85}%;animation-delay:-${i}s"></span>`;
  }
  return h;
}

function render(n, dir = 1){
  timers.forEach(f => f()); timers = []; alive++;
  stopSpeak();
  cur = Math.max(0, Math.min(S.length - 1, n));
  const s = S[cur], c = CH[s.ch];
  document.documentElement.style.setProperty('--c', c.c);
  $('#chap').innerHTML = `${c.icon} ${s.ch && s.ch < 7 ? 'Chapter ' + s.ch + ': ' : ''}${c.n}`;
  let h;
  if (s.lay === 'chap'){
    h = `<section class="slide chap ${dir < 0 ? 'back' : ''}">${bubbles()}<div class="bigicon">${c.icon}</div><div class="cnum">Chapter ${s.ch}</div><h1>${s.title}</h1><p>${s.text}</p>${s.items ? `<ul class="clist">${s.items.map((x,i)=>`<li style="animation-delay:${0.5 + i*0.15}s">${x}</li>`).join('')}</ul>` : ''}</section>`;
  } else {
    const art = typeof s.art === 'function' ? s.art() : (s.art || '');
    h = `<section class="slide ${s.lay || ''} ${dir < 0 ? 'back' : ''}"><div class="art">${art}</div><div class="txt"><span class="kick">${c.icon} ${c.n}</span><h1>${s.title}</h1><div class="body">${s.text || ''}</div>${s.tip ? `<div class="tip"><span class="tl">${s.tipT || '💡 Good to know'}</span>${s.tip}</div>` : ''}</div></section>`;
  }
  $('#stage').innerHTML = h;
  if (s.init){ try { s.init($('#stage .art') || $('#stage'), ctx); } catch (e){ console.error(e); } }
  $('#prev').disabled = cur === 0;
  $('#next').textContent = cur === S.length - 1 ? 'Start again ↺' : 'Next ▶';
  $('#bar').style.width = ((cur + 1) / S.length * 100) + '%';
  $('#count').textContent = `Slide ${cur + 1} of ${S.length}`;
  try { localStorage.setItem(KEY, cur); } catch (e){}
  try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e){}
  window.scrollTo(0, 0);
}
function go(n){ render(n, n >= cur ? 1 : -1); }
function next(){ if (cur === S.length - 1) go(0); else go(cur + 1); }
function prev(){ if (cur > 0) go(cur - 1); }

/* read aloud */
function stopSpeak(){
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const b = $('#say'); if (b) b.classList.remove('on');
}
function speak(){
  if (!('speechSynthesis' in window)) return;
  if (speechSynthesis.speaking){ stopSpeak(); return; }
  const parts = [...document.querySelectorAll('#stage h1, #stage .body, #stage .tip, #stage .chap p, #stage .clist li, #stage .qq')].map(e => e.innerText);
  const t = parts.join('. ').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, '').replace(/[◀▶↵⌫⇧]/g, '');
  const u = new SpeechSynthesisUtterance(t);
  u.rate = 0.88; u.lang = 'en-US';
  u.onend = () => $('#say').classList.remove('on');
  speechSynthesis.speak(u);
  $('#say').classList.add('on');
}

/* menu */
function buildMenu(){
  let h = `<button class="bigbtn alt" id="mclose" style="float:right;margin:0">✕ Close</button><h2>All slides</h2>`;
  let last = -1;
  S.forEach((s, i) => {
    if (s.ch !== last){ last = s.ch; h += `<div class="mch" style="background:${CH[s.ch].c}">${CH[s.ch].icon} ${CH[s.ch].n}</div>`; }
    h += `<button class="mi ${i === cur ? 'cur' : ''}" data-i="${i}">${i + 1}. ${s.lay === 'chap' ? 'Chapter start' : s.title}</button>`;
  });
  $('#mpanel').innerHTML = h;
  $('#mclose').onclick = closeMenu;
  $('#mpanel').querySelectorAll('.mi').forEach(b => b.onclick = () => { closeMenu(); go(+b.dataset.i); });
}
function openMenu(){ buildMenu(); $('#menu').hidden = false; const c = $('#mpanel .cur'); if (c) c.scrollIntoView({block:'center'}); }
function closeMenu(){ $('#menu').hidden = true; }

function setFs(v){
  v = Math.max(0.8, Math.min(1.6, Math.round(v * 10) / 10));
  document.documentElement.style.setProperty('--fs', v);
  try { localStorage.setItem(KEY + '-fs', v); } catch (e){}
}

function start(){
  $('#next').onclick = next;
  $('#prev').onclick = prev;
  $('#menuBtn').onclick = openMenu;
  $('#menu').onclick = e => { if (e.target.id === 'menu') closeMenu(); };
  if (!('speechSynthesis' in window)) $('#say').style.display = 'none';
  $('#say').onclick = speak;
  let fs = 1;
  try { fs = parseFloat(localStorage.getItem(KEY + '-fs')) || 1; } catch (e){}
  setFs(fs);
  $('#bigger').onclick = () => setFs(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs')) + 0.1);
  $('#smaller').onclick = () => setFs(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs')) - 0.1);
  document.addEventListener('keydown', e => {
    const t = e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA') return;
    if (e.key === 'Escape') closeMenu();
    if (!$('#menu').hidden) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown'){ e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp'){ e.preventDefault(); prev(); }
  });
  let n = 0;
  const m = location.hash.match(/^#(\d+)$/);
  if (m) n = +m[1] - 1;
  else { try { n = +(localStorage.getItem(KEY) || 0); } catch (e){} }
  render(n);
}
