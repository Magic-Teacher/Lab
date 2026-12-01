/* Shared tools for the Lab's exercises: computer type, read-aloud buttons, belts, small messages. */
(function(){
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '';
  const IS_MAC = /mac|iphone|ipad/i.test(platform);
  const MOD = IS_MAC ? '⌘' : 'Ctrl';

  /* ---------- styles used by the tools ---------- */
  const css = `
  .lab-say{display:inline-grid;place-items:center;width:34px;height:34px;margin-left:8px;vertical-align:middle;border-radius:50%;border:1.5px solid rgba(241,236,255,.35);background:#0B0918;color:#F1ECFF;font-size:16px;line-height:1;cursor:pointer;flex:none}
  .lab-say:hover{border-color:#F1ECFF}
  .lab-say:focus-visible{outline:3px solid #F1ECFF;outline-offset:2px}
  .belt{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 auto 24px;padding:10px 18px;border-radius:999px;background:#1D1940;width:max-content;max-width:100%}
  .belt svg{width:64px;height:26px;flex:none}
  .belt .bt{display:flex;flex-direction:column;line-height:1.25;text-align:left}
  .belt b{font-size:1.05rem}
  .belt small{color:#C9C1EC;font-size:.9rem}
  .lab-toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:50;background:#F1ECFF;color:#15122B;font-weight:700;font-size:1.1rem;padding:12px 22px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.5);display:flex;align-items:center;gap:10px}
  .lab-toast svg{width:54px;height:22px}
  @media (prefers-reduced-motion:no-preference){.lab-toast{animation:labpop .35s ease-out}}
  @keyframes labpop{from{opacity:0;transform:translate(-50%,16px)}to{opacity:1;transform:translate(-50%,0)}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- read-aloud ---------- */
  function speak(text, lang){
    if(!('speechSynthesis' in window) || !text) return;
    text = text.replace(/[\p{Extended_Pictographic}\uFE0F\u20E3]/gu, '').replace(/⌘/g, lang === 'en' ? 'command' : 'commande').replace(/→/g, ', ');
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'fr-FR'; u.rate = 0.9;
    speechSynthesis.speak(u);
  }
  // adds a 🔊 button at the end of every element matching the selectors
  function voice(root, selectors, lang){
    if(!('speechSynthesis' in window)) return;
    root.querySelectorAll(selectors).forEach(el => {
      if(el.querySelector(':scope > .lab-say')) return;
      const text = el.textContent.replace(/\s+/g, ' ').trim(); if(!text) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'lab-say'; b.textContent = '🔊';
      b.dataset.text = text; b.dataset.sayLang = lang;
      b.setAttribute('aria-label', lang === 'en' ? 'Listen' : 'Écouter');
      el.appendChild(b);
    });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.lab-say'); if(!b) return;
    e.preventDefault(); e.stopPropagation(); speak(b.dataset.text, b.dataset.sayLang);
  }, true);

  /* ---------- belts: one per exercise, earned step by step ---------- */
  const BELTS = [
    { fr: 'blanche', en: 'white',  hex: '#F2F2F7' },
    { fr: 'jaune',   en: 'yellow', hex: '#FFD43B' },
    { fr: 'orange',  en: 'orange', hex: '#FF9A3C' },
    { fr: 'verte',   en: 'green',  hex: '#4CD964' },
    { fr: 'bleue',   en: 'blue',   hex: '#4C8DFF' },
    { fr: 'marron',  en: 'brown',  hex: '#9A5B2F' },
    { fr: 'noire',   en: 'black',  hex: '#111111', edge: '#E8C26A' }
  ];
  function beltSVG(b){
    const s = b.edge ? ' stroke="' + b.edge + '" stroke-width="1.5"' : ' stroke="rgba(0,0,0,.25)" stroke-width="1"';
    return '<svg viewBox="0 0 64 26" aria-hidden="true"><rect x="1" y="8" width="62" height="9" rx="2" fill="' + b.hex + '"' + s + '/>' +
      '<path d="M29 17 L23 25 M35 17 L41 25" stroke="' + b.hex + '" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="26" y="5" width="12" height="15" rx="3" fill="' + b.hex + '"' + s + '/></svg>';
  }
  const key = ex => 'lab-ceinture-' + ex;
  function got(ex){ try{ return new Set(JSON.parse(localStorage.getItem(key(ex)) || '[]')); }catch(e){ return new Set(); } }
  function beltOf(ex, steps){ const s = got(ex); return Math.min(steps.filter(m => s.has(m.id)).length, BELTS.length - 1); }
  // returns the badge shown in an exercise's menu
  function badge(ex, steps, lang){
    const s = got(ex), b = BELTS[beltOf(ex, steps)];
    const next = steps.find(m => !s.has(m.id));
    const title = lang === 'en' ? (b.en.charAt(0).toUpperCase() + b.en.slice(1) + ' belt') : 'Ceinture ' + b.fr;
    const sub = next ? (lang === 'en' ? 'Next belt: ' : 'Prochaine ceinture\u00a0: ') + (next[lang] || next.fr) : (lang === 'en' ? 'You have every belt!' : 'Tu as toutes les ceintures\u00a0!');
    return '<div class="belt">' + beltSVG(b) + '<span class="bt"><b>' + title + '</b><small>' + sub + '</small></span></div>';
  }
  // marks a step as done; shows a message when it earns a new belt
  function award(ex, steps, id, lang){
    const s = got(ex); if(s.has(id) || !steps.some(m => m.id === id)) return false;
    const before = beltOf(ex, steps);
    s.add(id); try{ localStorage.setItem(key(ex), JSON.stringify([...s])); }catch(e){}
    const after = beltOf(ex, steps);
    if(after > before){ const b = BELTS[after]; toast((lang === 'en' ? 'New belt: ' + b.en + '!' : 'Nouvelle ceinture\u00a0: ' + b.fr + '\u00a0!'), beltSVG(b)); }
    return true;
  }

  /* ---------- small message at the bottom of the screen ---------- */
  let toastTimer = null;
  function toast(msg, icon){
    let el = document.querySelector('.lab-toast');
    if(!el){ el = document.createElement('div'); el.className = 'lab-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.innerHTML = (icon || '') + '<span></span>'; el.querySelector('span').textContent = msg;
    el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 3500);
  }

  window.LabOutils = { IS_MAC, MOD, speak, voice, badge, award, toast, BELTS, beltSVG };
})();
