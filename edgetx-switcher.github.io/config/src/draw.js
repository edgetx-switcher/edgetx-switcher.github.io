/* ===== Pictograms and screen renderer ===== */
const ICONS = (() => {
  const gear = () => {
    let d = '', cx = 12, cy = 12, R = 10.5, r = 7.6, n = 8;
    for (let i = 0; i < n; i++){
      const a0 = (i / n) * Math.PI * 2, w = Math.PI / n;
      const pts = [[r, a0 - w * 0.62], [R, a0 - w * 0.36], [R, a0 + w * 0.36], [r, a0 + w * 0.62]];
      for (const [rr, a] of pts){ const x = (cx + rr * Math.cos(a)).toFixed(2), y = (cy + rr * Math.sin(a)).toFixed(2); d += (d ? ' L' : 'M') + x + ' ' + y; }
    }
    return d + ' Z M15.4 12 A3.4 3.4 0 1 0 8.6 12 A3.4 3.4 0 1 0 15.4 12 Z';
  };
  const ring = () => {
    const cx = 12, cy = 13.2, R = 9, r = 6.4, a0 = -Math.PI / 2 + 0.62, a1 = Math.PI * 1.5 - 0.62;
    const p = (rr, a) => (cx + rr * Math.cos(a)).toFixed(2) + ' ' + (cy + rr * Math.sin(a)).toFixed(2);
    return 'M' + p(R, a0) + ' A9 9 0 1 1 ' + p(R, a1) + ' L' + p(r, a1) + ' A6.4 6.4 0 1 0 ' + p(r, a0) + ' Z M10.7 2 H13.3 V12.5 H10.7 Z';
  };
  const P = {
    ARROW_L:'M2.5 12 L11 3.5 V8.5 H21.5 V15.5 H11 V20.5 Z', ARROW_R:'M21.5 12 L13 3.5 V8.5 H2.5 V15.5 H13 V20.5 Z',
    ARROW_U:'M12 2.5 L20.5 11 H15.5 V21.5 H8.5 V11 H3.5 Z', ARROW_D:'M12 21.5 L20.5 13 H15.5 V2.5 H8.5 V13 H3.5 Z',
    PREV:'M3.5 4 H7 V20 H3.5 Z M20.5 4 V20 L8.5 12 Z', NEXT:'M20.5 4 H17 V20 H20.5 Z M3.5 4 V20 L15.5 12 Z',
    PLAY:'M6 3 V21 L21 12 Z', PAUSE:'M5 4 H10 V20 H5 Z M14 4 H19 V20 H14 Z', SQUARE:'M4 4 H20 V20 H4 Z',
    CIRCLE:'M21 12 A9 9 0 1 0 3 12 A9 9 0 1 0 21 12 Z', TRIANGLE:'M12 3 L22 20.5 H2 Z',
    STAR:'M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z',
    PLUS:'M9 3 H15 V9 H21 V15 H15 V21 H9 V15 H3 V9 H9 Z', MINUS:'M3 9 H21 V15 H3 Z',
    CROSS:'M5.6 1.4 L12 7.8 L18.4 1.4 L22.6 5.6 L16.2 12 L22.6 18.4 L18.4 22.6 L12 16.2 L5.6 22.6 L1.4 18.4 L7.8 12 L1.4 5.6 Z',
    CHECK:'M1.8 12.6 L5.8 8.6 L9.8 12.6 L18.2 4.2 L22.2 8.2 L9.8 20.6 Z', PARAM:gear(), BOLT:'M14 1.5 L4 13.5 H11 L9 22.5 L20 9.5 H13 Z',
    BATTERY:'M2 7 H19 V10 H22 V14 H19 V17 H2 Z', POWER:ring(),
    SOUND:'M2.5 9 H7 L12.5 4 V20 L7 15 H2.5 Z M15 7.6 Q19.2 12 15 16.4 L16.6 17.8 Q22.2 12 16.6 6.2 Z',
    MUTE:'M2.5 9 H7 L12.5 4 V20 L7 15 H2.5 Z M14.6 9 L16 7.6 L18.6 10.2 L21.2 7.6 L22.6 9 L20 11.6 L22.6 14.2 L21.2 15.6 L18.6 13 L16 15.6 L14.6 14.2 L17.2 11.6 Z',
    WARNING:'M12 1.8 L23.2 21.5 H0.8 Z M10.7 8.5 H13.3 V15 H10.7 Z M10.7 16.8 H13.3 V19.3 H10.7 Z',
    HOME:'M12 2.5 L22.5 12 H19.5 V21.5 H14.5 V15 H9.5 V21.5 H4.5 V12 H1.5 Z',
    LOCK:'M4.5 10.5 H19.5 V22 H4.5 Z M7 10.5 V7.5 A5 5 0 0 1 17 7.5 V10.5 H14.4 V7.5 A2.4 2.4 0 0 0 9.6 7.5 V10.5 Z',
    UNLOCK:'M2.5 10.5 H17.5 V22 H2.5 Z M12.5 10.5 V6.5 A5 5 0 0 1 22.5 6.5 V8.5 H19.9 V6.5 A2.4 2.4 0 0 0 15.1 6.5 V10.5 Z',
    FLAG:'M4 1.5 H6.5 V22.5 H4 Z M6.5 2.5 H20.5 L17 8 L20.5 13.5 H6.5 Z', MENU:'M3 4.5 H21 V8 H3 Z M3 10.25 H21 V13.75 H3 Z M3 16 H21 V19.5 H3 Z'
  };
  const cache = {};
  const path2d = (n) => cache[n] || (cache[n] = (typeof Path2D !== 'undefined' ? new Path2D(P[n] || P.SQUARE) : null));
  const svg = (n, variant, cls) => '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (P[n] || '') + '" fill-rule="evenodd" ' +
    (variant === 'OFF' ? 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"' : 'fill="currentColor"') + '/></svg>';
  return {P, path2d, svg};
})();

const DRAW = (() => {
  const U = SWP;
  const lum = (hex) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
  const contrast = (hex) => lum(hex) > 0.55 ? '#000000' : '#FFFFFF';
  const CELL_BG = 'rgba(14,18,24,0.58)', CELL_LINE = 'rgba(235,240,245,0.55)', DIM = 'rgba(235,240,245,0.42)';

  function pill(ctx, x, y, w, h, rl, rr){
    ctx.beginPath();
    ctx.moveTo(x + rl, y); ctx.lineTo(x + w - rr, y);
    if (rr) ctx.arcTo(x + w, y, x + w, y + rr, rr), ctx.lineTo(x + w, y + h - rr), ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr); else ctx.lineTo(x + w, y), ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + rl, y + h);
    if (rl) ctx.arcTo(x, y + h, x, y + h - rl, rl), ctx.lineTo(x, y + rl), ctx.arcTo(x, y, x + rl, y, rl); else ctx.lineTo(x, y + h), ctx.lineTo(x, y);
    ctx.closePath();
  }
  function fitText(ctx, t, maxW){
    if (ctx.measureText(t).width <= maxW) return t;
    let s = t; while (s.length > 1 && ctx.measureText(s + '...').width > maxW) s = s.slice(0, -1);
    return s + '...';
  }
  function text(ctx, t, x, y, color, shadow, s){
    if (shadow){ ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillText(t, x + Math.max(1, s), y + Math.max(1, s)); }
    ctx.fillStyle = color; ctx.fillText(t, x, y);
  }
  function drawPicto(ctx, p, cx, cy, size, color){
    const path = ICONS.path2d(p.name); if (!path) return;
    ctx.save(); ctx.translate(cx - size / 2, cy - size / 2); ctx.scale(size / 24, size / 24);
    if (p.variant === 'OFF'){ ctx.strokeStyle = color; ctx.lineWidth = 1.9; ctx.lineJoin = 'round'; ctx.stroke(path); }
    else { ctx.fillStyle = color; ctx.fill(path, 'evenodd'); }
    ctx.restore();
  }
  const blinkSpec = (v, defOn, defOff) => {
    if (!v) return null;
    const m = /^(?:ACTIVE|INACTIVE|YES)?\s*(\d+(?:\.\d+)?)?(?:\/(\d+(?:\.\d+)?))?$/.exec(v.replace(/^(ACTIVE|INACTIVE|YES)\s*/, '$1 ').trim());
    const nums = (v.match(/\d+(?:\.\d+)?/g) || []).map(Number);
    const on = nums[0] || defOn, off = nums[1] || (nums[0] || defOff);
    return {on, off};
  };
  const phaseOn = (spec, t) => { if (!spec) return true; const p = (t / 1000) % (spec.on + spec.off); return p < spec.on; };

  /* sim state helpers */
  function stateOf(sim, c, sec, n, isFooter, pageIdx){
    if (!sim) return false;
    const e = U.effBtn(c, sec, n, isFooter);
    if (!e) return false;
    const key = isFooter ? 'footer' : e.from === 'global' ? 'global' : 'p' + pageIdx;
    const st = sim.secs[key]; if (!st) return false;
    if (isFooter && U.btnRole(sec, n, true) === 'MOMENTARY') return (st.until && st.until[n] > sim.now);
    return !!(st.act && st.act[n]);
  }

  /* draw one button section; returns hits */
  function drawButtons(ctx, c, F, sec, isFooter, o, pageIdx){
    const hits = [];
    const geo = U.cellsFor(c, F, sec, isFooter);
    const tierI = U.pageTier(c, F, sec, isFooter, F.measure, geo).tier;
    const [px, bold] = F.tiers[Math.max(0, tierI < 0 ? F.tiers.length - 1 : tierI)];
    const HL = U.up(U.gval(c, 'HIGHLIGHT')), shadow = U.up(U.gval(c, 'SHADOW')) !== 'NO';
    const lw = Math.max(2, Math.round(3 * F.s));
    const segs = [];
    for (const cell of geo.cells){
      const last = segs[segs.length - 1];
      if (last && cell.gi >= 0 && last.gi === cell.gi && last.r === cell.r) last.cells.push(cell);
      else segs.push({gi:cell.gi, r:cell.r, cells:[cell]});
    }
    const t = o.t || 0;
    const info = {};
    for (const cell of geo.cells){
      const e = U.effBtn(c, sec, cell.n, isFooter);
      const role = U.btnRole(sec, cell.n, isFooter);
      const act = stateOf(o.sim, c, sec, cell.n, isFooter, pageIdx);
      info[cell.n] = {e, role, act};
    }
    for (const sg of segs){
      const a = sg.cells[0], b = sg.cells[sg.cells.length - 1];
      const x = a.x, w = b.x + b.w - a.x, y = a.y, h = a.h;
      const rl = a.roundL ? F.r : 0, rr = b.roundR ? F.r : 0;
      const e0 = info[a.n].e;
      if (!e0 && sg.gi < 0 && isFooter && !o.editing) continue;
      pill(ctx, x, y, w, h, rl, rr); ctx.fillStyle = CELL_BG; ctx.fill();
      const mom = sg.gi < 0 && info[a.n].role === 'MOMENTARY';
      ctx.lineWidth = Math.max(1, F.s);
      ctx.strokeStyle = e0 || sg.gi >= 0 ? CELL_LINE : DIM;
      if (mom || (!e0 && isFooter)) ctx.setLineDash([3 * F.s, 3 * F.s]);
      if (!a.contL && !b.contR) { pill(ctx, x, y, w, h, rl, rr); ctx.stroke(); }
      else {
        pill(ctx, x, y, w, h, rl, rr); ctx.save(); ctx.clip(); ctx.restore();
        ctx.beginPath(); ctx.moveTo(x + rl, y); ctx.lineTo(x + w - rr, y); ctx.moveTo(x + rl, y + h); ctx.lineTo(x + w - rr, y + h); ctx.stroke();
        if (rl){ ctx.beginPath(); ctx.arc(x + rl, y + rl, rl, Math.PI, Math.PI * 1.5); ctx.moveTo(x, y + rl); ctx.lineTo(x, y + h - rl); ctx.arc(x + rl, y + h - rl, rl, Math.PI, Math.PI / 2, true); ctx.stroke(); }
        if (rr){ ctx.beginPath(); ctx.arc(x + w - rr, y + rr, rr, -Math.PI / 2, 0); ctx.lineTo(x + w, y + h - rr); ctx.arc(x + w - rr, y + h - rr, rr, 0, Math.PI / 2); ctx.stroke(); }
        ctx.setLineDash([4 * F.s, 4 * F.s]);
        if (a.contL){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke(); }
        if (b.contR){ ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w, y + h); ctx.stroke(); }
      }
      ctx.setLineDash([]);
      for (let i = 1; i < sg.cells.length; i++){
        const sx = sg.cells[i].x - F.g / 2;
        ctx.setLineDash([2 * F.s, 3 * F.s]); ctx.strokeStyle = CELL_LINE; ctx.beginPath(); ctx.moveTo(sx, y + 3 * F.s); ctx.lineTo(sx, y + h - 3 * F.s); ctx.stroke(); ctx.setLineDash([]);
      }
    }
    for (const cell of geo.cells){
      const {e, role, act} = info[cell.n];
      hits.push({kind:'btn', n:cell.n, footer:isFooter, x:cell.x, y:cell.y, w:cell.w, h:cell.h});
      const cx = cell.x + cell.w / 2, cy = cell.y + cell.h / 2;
      ctx.font = U.FONT(px, bold); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (!e){
        if (isFooter) continue;
        const et = U.emptyText(c); if (et) { ctx.globalAlpha = 0.5; text(ctx, U.up(et), cx, cy + 1, '#E8ECF0', shadow, F.s * 0.8); ctx.globalAlpha = 1; }
        continue;
      }
      const b = e.b;
      const blinkO = (b.opts || []).find(x => x.k === 'BLINK');
      const spec = blinkO && /^(ACTIVE|INACTIVE)/.test(blinkO.v) ? blinkSpec(blinkO.v, 0.5, 0.5) : null;
      const blinkMode = blinkO ? blinkO.v.split(' ')[0] : 'NO';
      let shown = act;
      let colored = true;
      if (spec && !phaseOn(spec, t)){ if (blinkMode === 'ACTIVE' && act) shown = false; if (blinkMode === 'INACTIVE' && !act) colored = false; }
      const col = shown ? U.colorHex(b.on || 'GREEN', '#00FF00') : (colored && b.off ? U.colorHex(b.off) : null);
      const rl = cell.roundL ? F.r : 0, rr = cell.roundR ? F.r : 0;
      let ink = '#FFFFFF', onFill = false;
      if (col && HL === 'FILL'){ pill(ctx, cell.x, cell.y, cell.w, cell.h, rl, rr); ctx.fillStyle = col; ctx.fill(); ink = contrast(col); onFill = true; }
      if (col && HL === 'FRAME'){ pill(ctx, cell.x + lw / 2, cell.y + lw / 2, cell.w - lw, cell.h - lw, Math.max(0, rl - lw / 2), Math.max(0, rr - lw / 2)); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); }
      if (role === 'MOMENTARY' && !act){ /* dotted at rest already from the segment */ }
      const to = (b.opts || []).find(x => x.k === 'TEXT_OFF');
      const label = (!act && to && to.v && (role === 'SINGLE' || role === 'MOMENTARY')) ? to.v : (b.txt || b.ann);
      const p = U.picto(label);
      if (p && p.ok){
        ctx.font = U.FONT(F.tiers[2][0], 0);
        const size = Math.min(cell.h - 2 * F.pad - 4 * F.s, ctx.measureText('MMM').width);
        const pc = onFill ? ink : (col || '#FFFFFF');
        drawPicto(ctx, p, cx, cy, size, pc);
      } else if (label){
        const shownT = U.up(label);
        text(ctx, shownT, cx, cy + 1, ink, shadow && !onFill, F.s * 0.8);
      }
      if (o.lockedBtns && !isFooter){}
    }
    /* group indicators */
    for (const ind of geo.inds){
      const g = sec.groups[ind.gi];
      const pc = 4;
      ctx.lineWidth = Math.max(1, F.s);
      ctx.fillStyle = CELL_BG; ctx.fillRect(ind.x, ind.y, ind.w, ind.h);
      ctx.strokeStyle = CELL_LINE; ctx.strokeRect(ind.x + 0.5, ind.y + 0.5, ind.w - 1, ind.h - 1);
      const fpx = F.tiers[1][0] * 0.74 <= ind.h - 2 * F.pad ? F.tiers[1][0] : F.tiers[2][0];
      ctx.font = U.FONT(fpx, 1); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (ind.err){ ctx.fillStyle = '#FF2020'; ctx.fillText('E', ind.x + ind.w / 2, ind.y + ind.h / 2 + 1); }
      else {
        const actN = g.sws.find(n => stateOf(o.sim, c, sec, n, false, pageIdx));
        if (actN){
          const b = sec.btn[actN]; const colr = U.colorHex(b && b.on || 'GREEN', '#00FF00');
          if (U.up(U.gval(c, 'INDICATOR_STYLE')) === 'FRAME'){ ctx.strokeStyle = colr; ctx.lineWidth = lw; ctx.strokeRect(ind.x + lw / 2, ind.y + lw / 2, ind.w - lw, ind.h - lw); text(ctx, String(actN), ind.x + ind.w / 2, ind.y + ind.h / 2 + 1, '#FFFFFF', true, F.s * 0.8); }
          else { ctx.fillStyle = colr; ctx.fillRect(ind.x, ind.y, ind.w, ind.h); ctx.fillStyle = contrast(colr); ctx.fillText(String(actN), ind.x + ind.w / 2, ind.y + ind.h / 2 + 1); }
        }
      }
      hits.push({kind:'ind', gi:ind.gi, n:g.sws[0], x:ind.x, y:ind.y, w:ind.w, h:ind.h});
    }
    return {hits, geo, tierI};
  }

  function drawStatusCell(ctx, c, F, cellG, sim, t, ink, shadow, px, bold, forceBlinkOnly){
    const cell = c.status.cells[cellG.n];
    if (!cell || cell.ch === undefined || !cell.vals.length) return false;
    const x = sim && sim.st && sim.st[cellG.n] !== undefined ? sim.st[cellG.n] : (U.isNum(cell.vals[0].v) ? +cell.vals[0].v : 0);
    const v = U.nearestVal(cell, x); if (!v) return false;
    const spec = v.blink && v.blink !== 'NO' ? (v.blink === 'YES' ? {on:0.5, off:0.5} : blinkSpec(v.blink, 0.5, 0.5)) : null;
    if (forceBlinkOnly && !spec) return false;
    const on = phaseOn(spec, t);
    if (forceBlinkOnly && !on) return false;
    if (forceBlinkOnly){ ctx.fillStyle = '#000'; ctx.fillRect(cellG.x, cellG.y, cellG.w, cellG.h); }
    const col = v.color ? U.colorHex(v.color) : null, lw = Math.max(2, Math.round(3 * F.s));
    let tc = '#FFFFFF', fill = false;
    if (col && on && v.disp === 'FILL'){ ctx.fillStyle = col; ctx.fillRect(cellG.x + 1, cellG.y, cellG.w - 2, cellG.h); tc = contrast(col); fill = true; }
    if (col && on && v.disp === 'FRAME'){ ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.strokeRect(cellG.x + 1 + lw / 2, cellG.y + lw / 2, cellG.w - 2 - lw, cellG.h - lw); }
    ctx.font = U.FONT(px, bold); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    text(ctx, U.up(v.txt || v.ann || 'DEFAUT'), cellG.x + cellG.w / 2, cellG.y + cellG.h / 2 + 1, tc, shadow && !fill, F.s * 0.8);
    return true;
  }

  /* whole screen. o: {scr, view, page, sim, t, sel, editing, bg, modelName, measure, showFooter, locked} */
  function drawScreen(ctx, c, o){
    const F = U.frame(c, o.scr); F.measure = o.measure;
    const sc = F.sc, W = sc.W, H = sc.H;
    const hits = [];
    /* background */
    if (o.bg && o.bg.complete && o.bg.naturalWidth){
      const r = Math.max(W / o.bg.naturalWidth, H / o.bg.naturalHeight), w = o.bg.naturalWidth * r, h = o.bg.naturalHeight * r;
      ctx.drawImage(o.bg, (W - w) / 2, (H - h) / 2, w, h);
    } else {
      const gr = ctx.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#2A3442'); gr.addColorStop(1, '#10151C');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 0.07; ctx.strokeStyle = '#9FB4C8'; ctx.lineWidth = 1;
      for (let i = -H; i < W; i += 22 * F.s){ ctx.beginPath(); ctx.moveTo(i, H); ctx.lineTo(i + H, 0); ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
    /* top bar */
    ctx.fillStyle = 'rgba(8,12,16,0.82)'; ctx.fillRect(0, 0, W, sc.top);
    ctx.fillStyle = '#E8ECF0'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.font = U.FONT(Math.round(14 * F.s), 1); ctx.fillText(fitText(ctx, o.modelName || '', W * 0.4), 10 * F.s, sc.top / 2);
    const pgTxt = c.pages.length ? (Math.min(o.page, c.pages.length - 1) + 1) + '/' + c.pages.length : '-/-';
    ctx.font = U.FONT(Math.round(16 * F.s), 1); ctx.textAlign = 'right';
    const pw = ctx.measureText(pgTxt).width + 14 * F.s;
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(W - pw - 70 * F.s, sc.top * 0.2, pw, sc.top * 0.6);
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(pgTxt, W - 77 * F.s, sc.top / 2 + 1);
    ctx.font = U.FONT(Math.round(13 * F.s), 0); ctx.fillStyle = '#C8D0D8'; ctx.fillText('12:00', W - 10 * F.s, sc.top / 2 + 1);
    hits.push({kind:'top', x:0, y:0, w:W, h:sc.top});
    ctx.save(); ctx.translate(0, sc.top);
    const footerOn = !!(o.showFooter && c.footer);
    let pageBottom = F.m;
    const pi = Math.max(0, Math.min(o.page, c.pages.length - 1));
    const sec = o.view === 'global' && c.global ? c.global : c.pages[pi];
    if (sec){
      const r = drawButtons(ctx, c, F, sec, false, o, pi);
      for (const h of r.hits) hits.push(Object.assign(h, {y:h.y + sc.top}));
      pageBottom = Math.max(...r.geo.cells.map(x => x.y + x.h));
      /* title */
      const tv = sec.kv && sec.kv.TITLE && U.up(sec.kv.TITLE.v.trim()) === 'YES' && sec.kv.NAME ? sec.kv.NAME.v.trim() : '';
      if (tv && o.view !== 'global'){
        let bottom = F.st.exists ? F.stTop : F.Hz;
        if (footerOn){ const fg = U.cellsFor(c, F, c.footer, true); bottom = Math.min(...fg.cells.map(x => x.y)); }
        const fpx = {480:16, 800:22, 320:13}[F.base];
        if (bottom - pageBottom >= fpx + 2 * F.g){
          ctx.font = U.FONT(fpx, 1); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          text(ctx, fitText(ctx, tv, W - 2 * F.m), W / 2, (pageBottom + bottom) / 2, '#FFFFFF', true, F.s * 0.8);
          hits.push({kind:'title', x:0, y:pageBottom + sc.top, w:W, h:bottom - pageBottom});
        }
      }
    }
    const shadow = U.up(U.gval(c, 'SHADOW')) !== 'NO';
    const sg = U.statusGeo(c, F);
    if (footerOn){
      ctx.fillStyle = 'rgba(0,0,0,0.0)';
      const r = drawButtons(ctx, c, F, c.footer, true, o, pi);
      for (const h of r.hits) hits.push(Object.assign(h, {y:h.y + sc.top}));
      if (sg){ const [px, b] = F.tiers[Math.max(0, sg.tier < 0 ? F.tiers.length - 1 : sg.tier)]; for (const cg of sg.cells) drawStatusCell(ctx, c, F, cg, o.sim, o.t || 0, '#fff', shadow, px, b, true); }
    } else if (sg){
      const [px, b] = F.tiers[Math.max(0, sg.tier < 0 ? F.tiers.length - 1 : sg.tier)];
      ctx.fillStyle = 'rgba(8,12,16,0.55)'; ctx.fillRect(0, F.stTop, W, F.Hz - F.stTop);
      for (const cg of sg.cells){
        ctx.strokeStyle = 'rgba(235,240,245,0.25)'; ctx.lineWidth = 1; ctx.strokeRect(cg.x + 0.5, cg.y + 0.5, cg.w - 1, cg.h - 1);
        drawStatusCell(ctx, c, F, cg, o.sim, o.t || 0, '#fff', shadow, px, b, false);
        hits.push({kind:'st', n:cg.n, x:cg.x, y:cg.y + sc.top, w:cg.w, h:cg.h});
      }
    }
    /* lock */
    if (o.locked){
      const top = F.rowY(1) + F.rowH, bottom = F.st.exists ? F.stTop : F.Hz;
      const [px] = F.tiers[0];
      ctx.font = U.FONT(px, 1); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      text(ctx, U.lockText(c), W / 2, (top + bottom) / 2, '#FF2A2A', true, F.s);
    }
    /* selection outline */
    if (o.sel){
      ctx.restore(); ctx.save();
      for (const h of hits){
        const isSel = (o.sel.kind === 'btn' && h.kind === 'btn' && h.n === o.sel.n && !!h.footer === !!o.sel.footer) ||
                      (o.sel.kind === 'st' && h.kind === 'st' && h.n === o.sel.n) ||
                      (o.sel.kind === 'grp' && h.kind === 'btn' && !h.footer && o.sel.sws && o.sel.sws.includes(h.n));
        if (!isSel) continue;
        ctx.strokeStyle = '#FFB020'; ctx.lineWidth = Math.max(2, 2.5 * F.s); ctx.setLineDash([6 * F.s, 4 * F.s]);
        ctx.strokeRect(h.x - 2 * F.s, h.y - 2 * F.s, h.w + 4 * F.s, h.h + 4 * F.s); ctx.setLineDash([]);
      }
    }
    ctx.restore();
    return {hits, F};
  }
  return {drawScreen, contrast, lum, blinkSpec};
})();
if (typeof module !== 'undefined') module.exports = {ICONS, DRAW};
