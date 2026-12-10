const IS = require(process.env.ENG || './engine.js');
const { Sim, DEFAULTS } = IS;
function run(p, label) {
  const t0 = Date.now(); let s;
  try { s = new Sim(p); { let v = 0; for (let n = 0; n < s.M; n++) if (s.exists[n]) v += s.Vp[n]; s.p.potKg = Math.ceil((v * s.res.rho * 1.3 + 0.1) * 100) / 100; } s.reset(); s.openInlet(); s.seqAuto = true;
    while (s.inletOpen && s.filledAt == null && s.stalledAt == null && s.t < 7200) s.advance(5, 60);
    const fillT = s.t; if (s.inletOpen) s.closeInlet();
    while (s.tClose != null && s.t - s.tClose < 900) s.advance(15, 60);
    s.closeVent(); s.startCure();
    while (s.curing && s.cureProg.phase !== 'done' && !s.cureProg.interrupted && s.t < 3e5) s.advance(60, 60);
    const r = s.results();
    const bad = Object.entries(r).filter(([k, v]) => typeof v === 'number' && !isFinite(v) && v !== Infinity).map(([k]) => k);
    return { label, ms: Date.now() - t0, fillT: Math.round(fillT), pot: s.p.potKg, trap: +r.massTrap.toFixed(3), mIn: +r.massIn.toFixed(3), part: +r.massPart.toFixed(3), plateau: s.fillPlateau, potEmptyAt: r.potEmptyAt, filled: s.filledAt != null, stalled: s.stalledAt, ff: +s.fillFraction().toFixed(3), Vf: +(r.Vf*100).toFixed(1), voids: r.voids && +r.voids.toFixed(2), alpha: +(r.alphaMean*100).toFixed(1), Tg: r.Tg && +r.Tg.toFixed(0), h: r.h, nan: bad };
  } catch (e) { return { label, ERROR: e.message, stack: e.stack.split('\n')[1] }; }
}
module.exports = run;
if (require.main === module) { console.log(Object.keys(new Sim({}).results())); console.log(run({}, 'default')); }
