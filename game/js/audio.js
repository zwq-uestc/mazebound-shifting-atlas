/* MAZEBOUND — procedural Web Audio: 36 synthesized SFX + 12 music themes
   (8 worlds, lobby, echo realm, boss, ending). No audio files, no network.
   Audio starts only after a real user gesture (autoplay policy). */
'use strict';
MB.Audio = (function () {
  let ctx = null, master = null, musicGain = null, sfxGain = null, ambGain = null;
  let settings = { master: 0.8, music: 0.5, sfx: 0.8, ambience: 0.4, muted: false };
  let musicTimer = null, currentTheme = null, step = 0, noiseBuf = null;

  const THEMES = {
    lobby:     { scale:[220,261.6,329.6,392,493.9], tempo:520, wave:'sine',     bass:110 },
    verdant:   { scale:[196,246.9,293.7,392,440],  tempo:560, wave:'triangle', bass:98 },
    clockwork: { scale:[174.6,220,261.6,349.2,392],tempo:380, wave:'square',   bass:87.3 },
    shadow:    { scale:[164.8,196,246.9,329.6,392],tempo:640, wave:'sine',     bass:82.4 },
    frost:     { scale:[261.6,329.6,392,523.3,587.3],tempo:620, wave:'sine',   bass:130.8 },
    ember:     { scale:[185,220,277.2,370,440],  tempo:420, wave:'sawtooth', bass:92.5 },
    astral:    { scale:[293.7,370,440,587.3,740],tempo:580, wave:'sine',     bass:146.8 },
    abyssal:   { scale:[174.6,233.1,261.6,349.2,466.2],tempo:660, wave:'triangle', bass:87.3 },
    nexus:     { scale:[220,277.2,329.6,440,554.4],tempo:460, wave:'triangle', bass:110 },
    echo:      { scale:[233.1,311.1,466.2,622.3],  tempo:700, wave:'sine',     bass:116.5 },
    boss:      { scale:[146.8,174.6,220,293.7,349.2],tempo:300, wave:'sawtooth', bass:73.4 },
    ending:    { scale:[261.6,329.6,392,523.3,659.3],tempo:600, wave:'triangle', bass:130.8 }
  };
  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.connect(master);
    ambGain = ctx.createGain(); ambGain.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    applySettings();
    return true;
  }
  function applySettings() {
    if (!ctx) return;
    master.gain.value = settings.muted ? 0 : settings.master;
    musicGain.gain.value = settings.music * 0.5;
    sfxGain.gain.value = settings.sfx;
    ambGain.gain.value = settings.ambience * 0.35;
  }
  function tone(freq, dur, type, vol, dest, slideTo, delay) {
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol || 0.15, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest || sfxGain);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function noise(dur, vol, filterFreq, delay) {
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    src.loop = true;
    const flt = ctx.createBiquadFilter(); flt.type = 'bandpass';
    flt.frequency.value = filterFreq || 800; flt.Q.value = 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol || 0.1, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(flt); flt.connect(g); g.connect(sfxGain);
    src.start(t0); src.stop(t0 + dur + 0.05);
  }
  const SFX = {
    click:      () => tone(660, 0.07, 'triangle', 0.1),
    hover:      () => tone(880, 0.04, 'sine', 0.035),
    open:       () => { tone(392, 0.16, 'triangle', 0.12); tone(587, 0.2, 'triangle', 0.1, null, null, 0.06); },
    close:      () => tone(440, 0.12, 'triangle', 0.09, null, 330),
    step:       () => noise(0.05, 0.045, 500),
    stepEcho:   () => { noise(0.05, 0.04, 900); tone(1180, 0.08, 'sine', 0.03); },
    bump:       () => tone(120, 0.09, 'sine', 0.12, null, 80),
    key:        () => { tone(988, 0.12, 'triangle', 0.14); tone(1319, 0.18, 'triangle', 0.12, null, null, 0.07); },
    door:       () => { noise(0.5, 0.14, 300); tone(98, 0.5, 'sawtooth', 0.06, null, 65); },
    gate:       () => { noise(0.35, 0.1, 700); tone(196, 0.35, 'square', 0.05); },
    plate:      () => { tone(180, 0.12, 'square', 0.1, null, 120); noise(0.08, 0.06, 400); },
    lever:      () => { noise(0.09, 0.12, 1200); tone(330, 0.14, 'square', 0.07, null, 220, 0.05); },
    rune:       () => { tone(523, 0.3, 'sine', 0.14); tone(784, 0.36, 'sine', 0.12, null, null, 0.09); tone(1047, 0.4, 'sine', 0.1, null, null, 0.18); },
    runeWrong:  () => tone(233, 0.25, 'sawtooth', 0.08, null, 175),
    secret:     () => { noise(0.7, 0.12, 250); tone(262, 0.6, 'triangle', 0.1, null, 392, 0.15); },
    chest:      () => { noise(0.2, 0.08, 900); [659, 880, 1175].forEach((f, i) => tone(f, 0.22, 'triangle', 0.12, null, null, 0.08 * i)); },
    relic:      () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.5, 'sine', 0.13, null, null, 0.1 * i)),
    coin:       () => tone(1568, 0.09, 'square', 0.05, null, 2093),
    crystal:    () => tone(2093, 0.16, 'sine', 0.09, null, 2637),
    portal:     () => tone(300, 0.45, 'sine', 0.14, null, 1400),
    phase:      () => { tone(1200, 0.5, 'sine', 0.13, null, 300); noise(0.45, 0.07, 1800); },
    phaseDeny:  () => tone(196, 0.18, 'square', 0.08, null, 147),
    trapWarn:   () => tone(1175, 0.08, 'square', 0.06),
    trap:       () => { noise(0.22, 0.16, 2400); tone(160, 0.22, 'sawtooth', 0.1, null, 90); },
    hurt:       () => tone(220, 0.2, 'sawtooth', 0.12, null, 130),
    shield:     () => tone(784, 0.25, 'triangle', 0.12, null, 1175),
    heal:       () => [392, 523, 659].forEach((f, i) => tone(f, 0.3, 'sine', 0.11, null, null, 0.08 * i)),
    scan:       () => tone(600, 0.6, 'sine', 0.09, null, 1800),
    hint:       () => { tone(880, 0.15, 'sine', 0.1); tone(1109, 0.2, 'sine', 0.09, null, null, 0.1); },
    item:       () => tone(740, 0.14, 'triangle', 0.11, null, 988),
    craft:      () => { noise(0.12, 0.1, 1500); tone(587, 0.2, 'triangle', 0.11, null, null, 0.1); },
    quest:      () => [587, 740, 880].forEach((f, i) => tone(f, 0.28, 'triangle', 0.12, null, null, 0.09 * i)),
    achievement:() => [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.4, 'triangle', 0.13, null, null, 0.1 * i)),
    levelup:    () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.45, 'sine', 0.14, null, null, 0.11 * i)),
    victory:    () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.7, 'triangle', 0.14, null, null, 0.13 * i)),
    defeat:     () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.6, 'triangle', 0.12, null, null, 0.18 * i)),
    alert:      () => { tone(988, 0.1, 'square', 0.07); tone(988, 0.1, 'square', 0.07, null, null, 0.14); },
    checkpoint: () => tone(659, 0.35, 'sine', 0.12, null, 988),
    marker:     () => tone(1047, 0.09, 'triangle', 0.08)
  };
  function playMusicStep() {
    if (!ctx || !currentTheme) return;
    const th = THEMES[currentTheme]; if (!th) return;
    const rng = MB.makeRng(currentTheme + ':' + Math.floor(step / 8));
    const bar = step % 8;
    if (bar === 0) tone(th.bass, th.tempo / 1000 * 3.4, 'sine', 0.16, musicGain);
    if (bar === 4) tone(th.bass * 1.5, th.tempo / 1000 * 2.6, 'sine', 0.1, musicGain);
    if (rng() < 0.82) {
      const note = th.scale[Math.floor(rng() * th.scale.length)] * (rng() < 0.22 ? 2 : 1);
      tone(note, th.tempo / 1000 * 1.7, th.wave, 0.055, musicGain);
      // harmony third + sparkle arp layer
      tone(note * 1.25, th.tempo / 1000 * 1.4, 'sine', 0.022, musicGain, null, 0.02);
      if (bar % 2 === 1) tone(note * 2, 0.22, 'sine', 0.016, ambGain, null, th.tempo / 2000);
    }
    if (bar === 2 || bar === 6) tone(th.bass * 2, th.tempo / 1000 * 1.8, 'triangle', 0.035, musicGain);
    if (currentTheme === 'frost' && rng() < 0.4) tone(1568, 0.4, 'sine', 0.014, ambGain);
    if (currentTheme === 'ember' && bar % 2 === 0) noise(0.08, 0.018, 500);
    if (currentTheme === 'astral' && rng() < 0.35) tone(th.scale[4] * 2, 0.7, 'sine', 0.02, ambGain);
    if (currentTheme === 'abyssal' && bar === 0) noise(0.9, 0.03, 320);
    if (currentTheme === 'clockwork' && bar % 2 === 0) noise(0.03, 0.02, 3000);
    if ((currentTheme === 'verdant' || currentTheme === 'shadow') && rng() < 0.3)
      tone(th.scale[th.scale.length - 1] * 2, 0.5, 'sine', 0.025, ambGain);
    step++;
    musicTimer = setTimeout(playMusicStep, th.tempo);
  }
  return {
    unlock: function () { return ensure(); },
    setSettings: function (s) { settings = Object.assign(settings, s || {}); applySettings(); },
    getSettings: function () { return Object.assign({}, settings); },
    sfx: function (name) { if (ctx && SFX[name]) SFX[name](); },
    sfxNames: function () { return Object.keys(SFX); },
    themeNames: function () { return Object.keys(THEMES); },
    music: function (theme) {
      if (!ensure()) { currentTheme = theme; return; }
      if (currentTheme === theme && musicTimer) return;
      currentTheme = theme; step = 0;
      if (musicTimer) clearTimeout(musicTimer);
      playMusicStep();
    },
    stopMusic: function () { currentTheme = null; if (musicTimer) clearTimeout(musicTimer); musicTimer = null; }
  };
})();
