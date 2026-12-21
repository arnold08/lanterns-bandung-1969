(function () {
  const D = window.LANTERNS;
  const ui = D.ui;
  const app = document.getElementById('app');
  const state = { scene: 0, page: 0, picks: {}, big: false };

  // Pin positions were measured on a 390 x 844 screen showing a 736 x 1600 picture
  // (object-fit: cover, anchored centre bottom). Convert them to picture coordinates
  // so they stay on target at any screen size.
  const IMG_W = 736, IMG_H = 1600;
  const S0 = Math.max(390 / IMG_W, 844 / IMG_H);
  const OFFY0 = 844 - IMG_H * S0;
  function placePin(pos) {
    const W = app.clientWidth, H = app.clientHeight;
    const s = Math.max(W / IMG_W, H / IMG_H);
    const ix = pos[0] / S0, iy = (pos[1] - OFFY0) / S0;
    return { x: (W - IMG_W * s) / 2 + ix * s, y: H - IMG_H * s + iy * s };
  }

  function el(tag, attrs, kids) {
    const n = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k === 'style') n.setAttribute('style', attrs[k]);
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    (kids || []).forEach((c) => c && n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
    return n;
  }

  const backIcon = () => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '22'); svg.setAttribute('height', '22'); svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(ns, 'path'); p.setAttribute('d', 'M15 5l-7 7 7 7'); svg.appendChild(p);
    return svg;
  };

  // An off-path pick with a branch replaces the rest of its scene with the branch pages.
  function pagesOf(i) {
    const sc = D.scenes[i];
    for (let c = 0; c < sc.pages.length; c++) {
      const pg = sc.pages[c];
      if (pg.kind === 'text') continue;
      const o = pg.opts.find((x) => x.id === state.picks[i + ':' + c]);
      if (o && o.branch) return sc.pages.slice(0, c + 1).concat(o.branch.map((paras) => ({ kind: 'text', paras })));
    }
    return sc.pages;
  }
  // A branch can change one line later on, such as Cici's first whisper in scene 5.
  function swapped(t) {
    for (const k in state.picks) {
      const [i, c] = k.split(':').map(Number);
      const o = (D.scenes[i].pages[c].opts || []).find((x) => x.id === state.picks[k]);
      if (o && o.swap && t === o.swap[0]) return o.swap[1];
    }
    return t;
  }

  function go(scene, page) {
    state.scene = scene; state.page = page; render();
    const focusable = app.querySelector('.text, .card.top');
    if (focusable) focusable.scrollTop = 0;
  }
  function prev() {
    if (state.page > 0) go(state.scene, state.page - 1);
    else if (state.scene > 0) go(state.scene - 1, pagesOf(state.scene - 1).length - 1);
  }
  function next() {
    if (state.page < pagesOf(state.scene).length - 1) go(state.scene, state.page + 1);
    else if (state.scene < D.scenes.length - 1) go(state.scene + 1, 0);
    else { state.picks = {}; go(0, 0); }
  }

  function render() {
    const sc = D.scenes[state.scene];
    const pages = pagesOf(state.scene);
    const pg = pages[state.page];
    const key = state.scene + ':' + state.page;
    const picked = state.picks[key];
    const isChoice = pg.kind !== 'text';
    const blocked = isChoice && !picked;
    const last = state.page === pages.length - 1;
    const lastScene = state.scene === D.scenes.length - 1;
    const first = state.scene === 0 && state.page === 0;
    const cur = isChoice ? pg.opts.find((o) => o.id === picked) : null;
    const size = state.big ? '20px' : '17px';
    document.title = sc.title;
    app.textContent = '';

    app.appendChild(sc.img
      ? el('img', { class: 'picture', src: sc.img, alt: sc.alt })
      : el('div', { class: 'slot', role: 'img', 'aria-label': sc.slot, text: sc.slot }));

    app.appendChild(el('div', { class: 'topbar' }, [
      el('button', { class: 'size', 'aria-label': ui.size, onclick: () => { state.big = !state.big; render(); }, text: state.big ? 'A−' : 'A+' })
    ]));

    const head = el('div', { class: 'head' }, [
      el('div', { class: 'eyebrow', text: sc.eyebrow }),
      el('div', { class: 'count', text: (state.page + 1) + ' / ' + pages.length })
    ]);
    const prevBtn = el('button', { class: 'prev', 'aria-label': ui.prev, disabled: first, onclick: prev }, [backIcon()]);
    const pickLabel = (pg.kind === 'pins') ? ui.choose : ui.pick;
    const nextLabel = !last ? ui.next : (lastScene ? ui.end : ui.nextscene);
    const nextBtn = el('button', { class: 'main', disabled: blocked, onclick: next, text: blocked ? pickLabel : nextLabel });
    const pickNotes = cur ? [el('p', { class: 'echo', text: cur.echo }), !cur.main && !cur.branch ? el('p', { class: 'note', text: ui.offpath }) : null] : [];

    if (pg.kind === 'pins') {
      app.appendChild(el('section', { class: 'card top', 'aria-label': sc.title }, [
        head,
        el('p', { class: 'lead', style: 'font-size:' + size, text: pg.text }),
        el('div', { class: 'q' }, [el('h2', { text: pg.q }), picked ? null : el('p', { class: 'hint', text: ui.tap })].concat(pickNotes))
      ]));
      pg.opts.forEach((o) => {
        const at = placePin(o.pos);
        const [, , bx, stem, down] = o.pos;
        const on = picked === o.id;
        app.appendChild(el('div', { class: 'pin' + (on ? ' on' : ''), style: 'left:' + at.x + 'px;top:' + at.y + 'px' }, [
          el('div', { class: 'dot', 'aria-hidden': 'true' }),
          el('div', { class: 'stem', 'aria-hidden': 'true', style: (down ? 'top:5px' : 'bottom:5px') + ';height:' + stem + 'px' }),
          el('button', {
            class: 'pinbtn', 'aria-pressed': on ? 'true' : 'false',
            style: 'left:' + bx + 'px;' + (down ? 'top:' : 'bottom:') + (stem + 5) + 'px',
            onclick: () => { state.picks[key] = o.id; render(); }
          }, [el('span', { class: 'badge', text: o.key }), el('span', {}, [el('span', { class: 'label', text: o.label }), el('span', { class: 'sub', text: o.hint })])])
        ]));
      });
      app.appendChild(el('div', { class: 'nav floating' }, [prevBtn, nextBtn]));
      return;
    }

    const body = [];
    if (pg.kind === 'text') {
      pg.paras.forEach((t) => body.push(el('p', { text: swapped(t) })));
      if (last && lastScene) body.push(el('p', { class: 'endnote', text: ui.endnote }));
    } else {
      body.push(el('h2', { text: pg.q }));
      body.push(el('div', { class: 'opts' }, pg.opts.map((o) => el('button', {
        class: 'opt', 'aria-pressed': picked === o.id ? 'true' : 'false',
        onclick: () => { state.picks[key] = o.id; render(); }
      }, [el('span', { class: 'badge', text: o.key }), el('span', {}, [el('span', { class: 'label', text: o.label }), o.hint ? el('span', { class: 'sub', text: o.hint }) : null])]))));
      pickNotes.forEach((n) => n && body.push(n));
    }
    app.appendChild(el('section', { class: 'card bottom', 'aria-label': sc.title }, [
      head,
      el('div', { class: 'text', style: 'font-size:' + size }, body),
      el('div', { class: 'nav' }, [prevBtn, nextBtn])
    ]));
  }

  document.addEventListener('keydown', (e) => {
    if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const pg = pagesOf(state.scene)[state.page];
    const blocked = pg.kind !== 'text' && !state.picks[state.scene + ':' + state.page];
    if (e.key === 'ArrowRight' && !blocked) next();
    if (e.key === 'ArrowLeft') prev();
  });
  window.addEventListener('resize', render);
  render();
})();
