function drawBike(d, x, y, z, yaw, pitch, roll, col, spin, siren) {
  d.f = frame(x, y, z, yaw, pitch, roll); d.toy(TOY.bik, 0, 0, 0, 0, col); for (const w of [-.72, .72]) d.toy(TOY.whl, 0, .4, w, 0, col, spin || 0);
  if (siren) { const f = Math.sin(G.time * 16) > 0; d.glow = f ? 2.4 : 1; d.box(-.12, 1, -.86, .16, .14, .16, 0, f ? 0xff3030 : 0x551010); d.glow = f ? 1 : 2.4; d.box(.12, 1, -.86, .16, .14, .16, 0, f ? 0x102055 : 0x3080ff); d.glow = 1; }
  d.f = null;
}
