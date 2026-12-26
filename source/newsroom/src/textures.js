// 程序贴图：噪声、印在东西上的字。不用任何图片素材。
import * as THREE from 'three';

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function noiseTexture(N = 256) {
  const R = rng(7), d = new Uint8Array(N * N * 4);
  const layer = (cx, cy) => { // 可平铺的值噪声
    const g = new Float32Array(cx * cy).map(() => R());
    return (x, y) => {
      const fx = x / N * cx, fy = y / N * cy, ix = Math.floor(fx), iy = Math.floor(fy);
      let u = fx - ix, v = fy - iy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
      const a = g[(iy % cy) * cx + ix % cx], b = g[(iy % cy) * cx + (ix + 1) % cx], c = g[((iy + 1) % cy) * cx + ix % cx], e = g[((iy + 1) % cy) * cx + (ix + 1) % cx];
      return (a + (b - a) * u) * (1 - v) + (c + (e - c) * u) * v;
    };
  };
  const f = [layer(6, 6), layer(13, 13), layer(29, 29), layer(61, 61)], w = [.5, .27, .15, .08];
  const s1 = layer(9, 90), s2 = layer(22, 128), p1 = layer(128, 128), p2 = layer(40, 90);
  const rr = new Float32Array(N * N); let lo = 9, hi = -9;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0; f.forEach((l, i) => v += l(x, y) * w[i]); rr[y * N + x] = v; lo = Math.min(lo, v); hi = Math.max(hi, v); }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 4;
    d[i] = (rr[y * N + x] - lo) / (hi - lo) * 255;
    d[i + 1] = (s1(x, y) * .55 + s2(x, y) * .45) * 255;
    d[i + 2] = (R() * .45 + p1(x, y) * .3 + p2(x, y) * .25) * 255;
    d[i + 3] = R() * 255;
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

// 印花图集：1024 见方，单通道（白＝墨）。返回各块的 uv 框 [u0,v0,u1,v1]
export function decalAtlas() {
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), R = rng(21), box = {};
  g.fillStyle = '#000'; g.fillRect(0, 0, S, S); g.fillStyle = g.strokeStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'center';
  const put = (name, x, y, w, h, fn) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); fn(w, h); g.restore(); box[name] = [(x + 2) / S, 1 - (y + h - 2) / S, (x + w - 2) / S, 1 - (y + 2) / S]; };
  const wob = (x0, y0, x1, y1, lw) => { g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); const n = 6; for (let i = 1; i <= n; i++) { const t = i / n; g.lineTo(x0 + (x1 - x0) * t + (R() - .5) * 3, y0 + (y1 - y0) * t + (R() - .5) * 3); } g.stroke(); };
  put('sign', 0, 0, 640, 256, (w, h) => { g.font = '236px Bao'; g.fillText('报馆', w / 2 + 4, h / 2 + 10, w - 40); });
  put('vert', 640, 0, 160, 440, (w, h) => { g.font = '150px Bao'; '夜班'.split('').forEach((ch, i) => g.fillText(ch, w / 2, 118 + i * 200)); });
  put('clock', 800, 0, 224, 224, (w) => { const m = w / 2; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, r0 = i % 3 ? 84 : 70; wob(m + Math.sin(a) * r0, m - Math.cos(a) * r0, m + Math.sin(a) * 96, m - Math.cos(a) * 96, i % 3 ? 7 : 13); } });
  put('news', 0, 256, 512, 512, (w, h) => { // 报纸版面：一个大标题，几栏灰字，一张图
    g.font = '92px Bao'; g.fillText('夜班新闻', w / 2, 62, w - 40); wob(16, 118, w - 16, 118, 8); wob(16, 130, w - 16, 130, 3);
    g.strokeRect(24, 156, 200, 150); g.lineWidth = 5; for (let i = 0; i < 16; i++) wob(30 + i * 12, 300, 60 + i * 12 - (i % 5) * 9, 200 + (i * 37) % 60, 5);
    for (let col = 0; col < 2; col++) for (let i = 0; i < 13; i++) { const x = col ? 252 : 24, y = (col ? 162 : 330) + i * 26; if (y > h - 14) break; wob(x, y, x + (i % 5 === 4 ? 110 : (col ? 232 : 200)), y, 9); }
  });
  put('small', 512, 440, 256, 128, (w, h) => { g.font = '74px Bao'; g.fillText('送报', w / 2, h / 2 + 4); });
  ['一', '二', '三'].forEach((ch, i) => put('n' + (i + 1), 640 + i * 60, 940, 60, 80, (w, h) => { g.font = '56px Bao'; g.fillText(ch, w / 2, h / 2 + 2); }));
  ['头条', '企鹅', '百家'].forEach((ch, i) => put('pf' + i, 512 + i * 170, 772, 168, 84, (w, h) => { g.font = '78px Bao'; g.fillText(ch, w / 2, h / 2 + 3, w - 10); }));
  put('coin', 850, 850, 170, 150, (w, h) => { g.font = '104px Bao'; g.fillText('5元', w / 2, h / 2 + 4, w - 8); });
  put('manual', 512, 860, 330, 80, (w, h) => { g.font = '50px Bao'; g.fillText('没有自动发布', w / 2, h / 2 + 2, w - 24); });
  put('stripe', 768, 440, 256, 256, (w, h) => { for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 32, h); });
  put('shadeA', 512, 570, 256, 200, (w, h) => { // 窗里的人影：主编和一摞书
    g.beginPath(); g.ellipse(92, 128, 44, 40, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(34, 104); g.lineTo(150, 100); g.lineTo(96, 44); g.fill(); g.beginPath(); g.ellipse(92, 210, 62, 54, 0, 0, 7); g.fill();
    [[178, 178, 60, 22], [184, 156, 52, 20], [174, 134, 62, 20], [186, 114, 44, 18]].forEach(b => g.fillRect(...b));
  });
  put('machine', 0, 770, 512, 254, (w, h) => { // 大窗里的印刷机剪影
    g.fillRect(40, 190, 430, 64); g.fillRect(70, 90, 30, 120); g.fillRect(400, 70, 34, 140);
    [[160, 130, 56], [276, 130, 56], [218, 60, 34]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.lineWidth = 16; g.stroke(); wob(x - r, y, x + r, y, 7); wob(x, y - r, x, y + r, 7); });
    wob(300, 74, 420, 96, 9); wob(330, 186, 480, 150, 10);
  });
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.colorSpace = THREE.NoColorSpace;
  return { tex: t, box };
}
