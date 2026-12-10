const IS = require(process.env.ENG||'./engine.js'); const { Sim } = IS;
const need = s => { let v = 0; for (let n = 0; n < s.M; n++) if (s.exists[n]) v += s.Vp[n]; return Math.ceil((v * s.res.rho * 1.3 + 0.1) * 100) / 100; };
const cases = { def: {}, rt2: { racetrack: true }, rt5: { racetrack: true, rtBridge: 0.005 }, brakeOff: { brake: false }, lateral: { layout: 'lateral' }, heavyDM: { dmType: 'heavy', dmCov: 1 }, leak: { leak: true }, pleat: { pleatNet: true, pleatN: 20, pleatLen: 1.2, pleatH: 0.03, pleatSeed: 7 }, small: { L: 0.4, W: 0.1 } };
for (const [k, p] of Object.entries(cases)) {
  const s = new Sim(p); s.p.potKg = need(s); s.reset(); s.openInlet(); s.seqAuto = true;
  while (s.inletOpen && s.filledAt == null && s.stalledAt == null && s.t < 7200) s.advance(5, 60);
  const tf = s.t; if (s.inletOpen) s.closeInlet();
  while (s.tClose != null && s.t - s.tClose < 1200) s.advance(15, 60);
  const r = s.results();
  console.log(k.padEnd(9), 'pot', s.p.potKg, 'tfill', Math.round(tf), 'filled', s.filledAt != null, 'plateau', s.fillPlateau, 'potEmptyAt', r.potEmptyAt && Math.round(r.potEmptyAt), '| in', r.massIn.toFixed(3), 'trap', r.massTrap.toFixed(3), 'part', r.massPart.toFixed(3), 'bilan(in-trap-part)', (r.massIn - r.massTrap - r.massPart).toFixed(3), 'dry%', r.dryPct.toFixed(1));
}
