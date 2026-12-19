// Tutui: rumo ao colégio — ParallaxManager (visual "premium" por camadas)
// Desenhado por código, como o resto do jogo. Um tema entra no visual novo com TH.<tema>.premium.
// bg(): camadas do fundo (antes dos blocos) · world(): luz sobre o chão (no mundo) · fg(): plantas na frente (por cima de tudo)
const PARALLAX = (() => {
  const TAU = Math.PI * 2;
  // número pseudoaleatório fixo por posição: as camadas não "pulam" quando a câmera anda
  const rn = (i, k) => (hs(i, k) % 1000) / 1000;
  // camada que se repete na horizontal: chama fn(i, x) para cada pedaço visível
  function strip(par, sp, fn) {
    const off = camX * par, i0 = Math.floor(off / sp) - 1, i1 = i0 + Math.ceil(VW / sp) + 2;
    for (let i = i0; i <= i1; i++) fn(i, i * sp - off);
  }
  const yOf = (worldY, par) => worldY - camY * par;   // altura na tela de algo no mundo, com parallax vertical

  // ---------------- fundo do mar (Rio) ----------------
  function seabedLayer(par, baseY, amp, f, col) {
    cx.fillStyle = col; cx.beginPath(); cx.moveTo(0, VH);
    const by = yOf(baseY, .92);
    for (let x = 0; x <= VW; x += 6) {
      const w = x + camX * par;
      cx.lineTo(x, by - Math.abs(Math.sin(w * f)) * amp - Math.sin(w * f * 2.7 + 1) * amp * .25);
    }
    cx.lineTo(VW, VH); cx.closePath(); cx.fill();
  }
  function kelp(x, yb, h, sway, now, col, wdt) {
    cx.strokeStyle = col; cx.lineWidth = wdt; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x, yb);
    const n = 6;
    for (let k = 1; k <= n; k++) {
      const t = k / n, bend = Math.sin(now * 1.3 + sway + t * 2.2) * 7 * t;
      cx.lineTo(x + bend, yb - h * t);
    }
    cx.stroke();
    // folhinhas
    cx.fillStyle = col;
    for (let k = 1; k < n; k++) {
      const t = k / n, bx = x + Math.sin(now * 1.3 + sway + t * 2.2) * 7 * t, byy = yb - h * t, s = k % 2 ? 1 : -1;
      cx.beginPath(); cx.ellipse(bx + s * 4, byy, 4.5, 1.8, s * .6, 0, TAU); cx.fill();
    }
  }
  function coral(x, yb, s, c1, c2) {
    cx.fillStyle = c1;
    cx.beginPath(); cx.ellipse(x, yb, 14 * s, 7 * s, 0, Math.PI, 0); cx.fill();
    cx.strokeStyle = c2; cx.lineWidth = 3 * s; cx.lineCap = 'round';
    for (let k = -2; k <= 2; k++) {
      cx.beginPath(); cx.moveTo(x + k * 4 * s, yb - 4 * s);
      cx.quadraticCurveTo(x + k * 7 * s, yb - 14 * s, x + k * 5 * s, yb - (18 + Math.abs(k) * -3) * s); cx.stroke();
    }
  }
  function fish(x, y, s, dir, col, now, i) {
    const w = Math.sin(now * 8 + i) * .25;
    cx.save(); cx.translate(x, y); cx.scale(dir * s, s);
    cx.fillStyle = col; cx.beginPath(); cx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); cx.fill();
    cx.beginPath(); cx.moveTo(-4, 0); cx.lineTo(-8, -2.6 + w * 4); cx.lineTo(-8, 2.6 + w * 4); cx.closePath(); cx.fill();
    cx.restore();
  }
  function underwater(th, now) {
    const surf = Math.max(-20, yOf(M.water ? M.water.top : 96, 1));
    // céu acima da superfície (quando aparece)
    if (surf > 0) {
      cx.fillStyle = lg(0, surf, th.s1, th.s2); cx.fillRect(0, 0, VW, surf + 1);
      cx.save(); cx.beginPath(); cx.rect(0, 0, VW, surf); cx.clip();
      const sx = 380 - camX * .02, sy = surf - 30;
      const rg = cx.createRadialGradient(sx, sy, 4, sx, sy, 80); rg.addColorStop(0, 'rgba(255,250,215,.9)'); rg.addColorStop(1, 'rgba(255,250,215,0)');
      cx.fillStyle = rg; cx.fillRect(0, 0, VW, surf); el(sx, sy, 18, 18, th.sun);
      cx.fillStyle = 'rgba(255,255,255,.85)';
      for (let i = 0; i < 5; i++) { const span = VW + 240, c0 = ((i * 170 - camX * .12 + now * 5) % span + span) % span - 120, cy = surf - 50 + (i * 23) % 30; cx.beginPath(); cx.ellipse(c0, cy, 24, 8, 0, 0, TAU); cx.ellipse(c0 + 16, cy - 5, 15, 8, 0, 0, TAU); cx.fill(); }
      // margem do rio lá longe
      cx.fillStyle = '#5a9e6e'; cx.beginPath(); cx.moveTo(0, surf);
      for (let x = 0; x <= VW; x += 8) { const w = x + camX * .15; cx.lineTo(x, surf - 8 - Math.abs(Math.sin(w * .03)) * 10 - Math.sin(w * .11) * 3); }
      cx.lineTo(VW, surf); cx.closePath(); cx.fill();
      cx.restore();
    }
    const top = Math.max(0, surf);
    // água: clara perto da superfície, funda embaixo
    const g = cx.createLinearGradient(0, surf, 0, surf + 300);
    g.addColorStop(0, '#62d2ea'); g.addColorStop(.35, '#2a9fcf'); g.addColorStop(1, '#0d3f78');
    cx.fillStyle = g; cx.fillRect(0, top, VW, VH - top);
    // raios de sol entrando na água
    cx.save(); cx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      const base = ((i * 97 - camX * .18) % (VW + 160) + VW + 160) % (VW + 160) - 80;
      const sw = Math.sin(now * .6 + i * 1.7) * 14, wd = 14 + (i % 3) * 9, a = .05 + .035 * (Math.sin(now * .9 + i) + 1);
      const rg = cx.createLinearGradient(0, top, 0, top + 230); rg.addColorStop(0, `rgba(210,250,255,${a})`); rg.addColorStop(1, 'rgba(210,250,255,0)');
      cx.fillStyle = rg; cx.beginPath(); cx.moveTo(base, top); cx.lineTo(base + wd, top); cx.lineTo(base + wd + 70 + sw, top + 230); cx.lineTo(base + 40 + sw, top + 230); cx.closePath(); cx.fill();
    }
    cx.restore();
    // morros do fundo, cada vez mais perto e mais nítidos (perspectiva pela cor)
    seabedLayer(.12, 330, 70, .008, 'rgba(18,84,140,.5)');
    // cardume ao longe
    strip(.22, 170, (i, x) => {
      if (rn(i, 3) < .45) return;
      const dir = rn(i, 4) < .5 ? -1 : 1, y0 = yOf(150 + rn(i, 5) * 90, .9), drift = (now * 14 * dir) % 170;
      for (let k = 0; k < 7; k++) fish(x + drift + (k % 4) * 11 + rn(i, k) * 6, y0 + Math.floor(k / 4) * 7 + Math.sin(now * 2 + k) * 1.5, .7, dir, 'rgba(20,70,120,.55)', now, k + i);
    });
    seabedLayer(.3, 322, 38, .016, 'rgba(14,70,110,.7)');
    // corais e algas do meio
    strip(.45, 64, (i, x) => {
      const yb = yOf(316, .95) + rn(i, 2) * 4, k = rn(i, 1);
      if (k < .45) kelp(x, yb, 46 + rn(i, 6) * 46, i, now, 'rgba(30,120,100,.85)', 3);
      else if (k < .75) coral(x, yb, .8 + rn(i, 7) * .5, 'rgba(160,80,120,.75)', 'rgba(230,120,150,.7)');
      else { cx.fillStyle = 'rgba(40,90,110,.8)'; cx.beginPath(); cx.ellipse(x, yb, 16, 9, 0, Math.PI, 0); cx.fill(); }
    });
    // plâncton flutuando
    cx.fillStyle = 'rgba(220,250,255,.55)';
    for (let i = 0; i < 26; i++) {
      const x = ((i * 53 - camX * .6 + Math.sin(now * .5 + i) * 10) % VW + VW) % VW, y = top + ((i * 71 + now * (6 + i % 5)) % (VH - top + 20)) - 10;
      cx.fillRect(x, VH - (y - top) + top - 10, 1.4, 1.4);
    }
  }
  // luz dançando no chão (cáusticas), desenhada no mundo por cima dos blocos
  function caustics(now) {
    if (!M.water) return;
    const x0 = Math.max(M.water.x0 * T, camX - 20), x1 = camX + VW + 20;
    cx.save(); cx.globalCompositeOperation = 'lighter';
    for (let x = Math.floor(x0 / 18) * 18; x < x1; x += 18) {
      const n = Math.floor(x / 18);
      for (let ty = 5; ty < H; ty++) {
        if (!(M.g && M.g[ty] && M.g[ty][Math.floor(x / T)]) || (M.g[ty - 1] && M.g[ty - 1][Math.floor(x / T)])) continue;
        const a = .08 + .08 * Math.sin(now * 2.2 + n * 1.7) * Math.sin(now * 1.3 + n * .9);
        if (a <= 0) continue;
        cx.fillStyle = `rgba(200,250,255,${a})`;
        cx.beginPath(); cx.ellipse(x + 9 + Math.sin(now + n) * 3, ty * T + 2, 8, 2.2, 0, 0, TAU); cx.fill();
      }
    }
    cx.restore();
  }
  // algas escuras bem na frente da câmera (dão profundidade)
  function foreground(now) {
    strip(1.35, 230, (i, x) => {
      if (rn(i, 9) < .5) return;
      for (let k = 0; k < 3; k++) kelp(x + k * 9 - 9, VH + 8, (60 + rn(i, 8 + k) * 55) * (k === 1 ? 1.2 : .85), i * 2 + k, now, 'rgba(6,40,52,.42)', 5);
    });
  }

  const KIND = { mar: { bg: underwater, world: caustics, fg: foreground } };
  const on = th => !!(th && th.premium && KIND[th.premium] && !(typeof CFG !== 'undefined' && CFG.lowfx));
  return {
    bg(th, now) { if (!on(th)) return false; KIND[th.premium].bg(th, now); return true; },
    world(th, now) { if (on(th)) KIND[th.premium].world(now); },
    fg(th, now) { if (on(th)) KIND[th.premium].fg(now); },
  };
})();
TH.rio.premium = 'mar';
