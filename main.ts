import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const buf = readFileSync(inDir + '/' + name);
const n = buf.length;
let out = Buffer.allocUnsafe(n * 2 + 1048576);
let o = 0;
let i = 0;
const T = new Int16Array(256).fill(-1);
for (let k = 0; k < 10; k++) T[48 + k] = k;
for (let k = 0; k < 26; k++) { T[65 + k] = 10 + k; T[97 + k] = 10 + k; }

while (i < n) {
  if (o + 11 > out.length) {
    const bigger = Buffer.allocUnsafe(out.length * 2);
    out.copy(bigger);
    out = bigger;
  }
  let e = buf.indexOf(10, i);
  if (e < 0) e = n;
  let p = i;
  while (p < e && buf[p] === 32) p++;
  let c0 = p < e ? buf[p] : 0;
  if (c0 >= 97 && c0 <= 122) c0 -= 32;
  if (c0 < 65 || c0 > 90) {
    out[o++] = 88; out[o++] = 88; out[o++] = 32; out[o++] = 73; out[o++] = 78;
    out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68;
    out[o++] = 10;
    i = e + 1;
    continue;
  }
  p++;
  while (p < e && buf[p] === 32) p++;
  let c1 = p < e ? buf[p] : 0;
  if (c1 >= 97 && c1 <= 122) c1 -= 32;
  if (c1 < 65 || c1 > 90) {
    out[o++] = 88; out[o++] = 88; out[o++] = 32; out[o++] = 73; out[o++] = 78;
    out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68;
    out[o++] = 10;
    i = e + 1;
    continue;
  }
  p++;
  while (p < e && buf[p] === 32) p++;
  const d0 = p < e ? buf[p] : 0;
  p++;
  while (p < e && buf[p] === 32) p++;
  const d1 = p < e ? buf[p] : 0;
  if (d0 < 48 || d0 > 57 || d1 < 48 || d1 > 57) {
    out[o++] = c0; out[o++] = c1; out[o++] = 32; out[o++] = 73; out[o++] = 78;
    out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68;
    out[o++] = 10;
    i = e + 1;
    continue;
  }
  const head = ((c0 - 55) * 100 + (c1 - 55)) * 100 + (d0 - 48) * 10 + (d1 - 48);
  let len = 4;
  let acc = 0;
  for (p++; p < e; p++) {
    const b = buf[p];
    if (b === 32) continue;
    len++;
    if (len > 34) { len = 99; break; }
    const v = T[b];
    if (v < 0) { len = 99; break; }
    acc = v < 10 ? acc * 10 + v : acc * 100 + v;
    if (acc > 10737417) acc %= 97;
  }
  if (len >= 15 && len <= 34 && ((acc % 97) * 27 + head) % 97 === 1) {
    out[o++] = c0; out[o++] = c1; out[o++] = 32; out[o++] = 86; out[o++] = 65;
    out[o++] = 76; out[o++] = 73; out[o++] = 68; out[o++] = 10;
  } else {
    out[o++] = c0; out[o++] = c1; out[o++] = 32; out[o++] = 73; out[o++] = 78;
    out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68;
    out[o++] = 10;
  }
  i = e + 1;
}

writeFileSync(outDir + '/' + name.replace(/\.in$/, '.out'), out.subarray(0, o));
