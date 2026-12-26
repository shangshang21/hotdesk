// 镜头和时间：全是进度的纯函数
import * as THREE from 'three';
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (p, a, b) => clamp((p - a) / (b - a));
export const smooth = (t) => t * t * (3 - 2 * t);
export const ss = (p, a, b) => smooth(seg(p, a, b));
export const mix = (a, b, t) => a + (b - a) * t;
export const backOut = (t, s = 1.7) => { const u = clamp(t) - 1; return 1 + (s + 1) * u * u * u + s * u * u; };

// 关键帧：[p, tx,ty,tz, 距离, 俯角°, 偏航°, 视角°, 倾斜°]。单调三次插值，不会冲过头
export function track(keys) {
  const n = keys.length, m = keys[0].length;
  const slopes = []; for (let c = 1; c < m; c++) {
    const d = [], s = new Array(n).fill(0); for (let i = 0; i < n - 1; i++) d.push((keys[i + 1][c] - keys[i][c]) / (keys[i + 1][0] - keys[i][0]));
    for (let i = 1; i < n - 1; i++) s[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    slopes.push(s);
  }
  return (p) => {
    p = clamp(p, keys[0][0], keys[n - 1][0]); let i = 0; while (i < n - 2 && p > keys[i + 1][0]) i++;
    const h = keys[i + 1][0] - keys[i][0], t = (p - keys[i][0]) / h, t2 = t * t, t3 = t2 * t, out = [];
    for (let c = 1; c < m; c++) out.push((2 * t3 - 3 * t2 + 1) * keys[i][c] + (t3 - 2 * t2 + t) * h * slopes[c - 1][i] + (-2 * t3 + 3 * t2) * keys[i + 1][c] + (t3 - t2) * h * slopes[c - 1][i + 1]);
    return out;
  };
}
const D = Math.PI / 180, e = new THREE.Euler(0, 0, 0, 'YXZ'), f = new THREE.Vector3();
export function aim(cam, k, drift = 0, t = 0) {
  const [x, y, z, d, pitch, yaw, fov, roll] = k;
  const py = pitch * D + Math.sin(t * .31) * .006 * drift, yy = yaw * D + Math.sin(t * .23 + 1) * .010 * drift;
  f.set(Math.sin(yy) * Math.cos(py), Math.sin(py), Math.cos(yy) * Math.cos(py)); cam.position.set(x, y, z).addScaledVector(f, d);
  e.set(-py, yy, roll * D); cam.quaternion.setFromEuler(e); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
