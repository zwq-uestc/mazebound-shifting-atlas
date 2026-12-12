/* MAZEBOUND — game state, save profile, run engine, mechanisms, enemy AI,
   modes, scoring and settlement. Rendering lives in render.js, screens in ui.js. */
'use strict';
MB.SAVE_KEY = 'mazebound-save-v1';
MB.defaultSave = function () {
  return {
    version: 1, name: 'Pathfinder', level: 1, xp: 0, talentPoints: 2,
    resources: { gold: 120, crystals: 6, shards: 0 },
    settings: { difficulty: 'adventurer', tutorial: true, autosave: true, moveSpeed: 1,
      hints: true, cameraFollow: true, minimap: true, master: 0.8, music: 0.5, sfx: 0.8,
      ambience: 0.4, muted: false, quality: 'high', particles: 1, shadows: true, shake: true,
      animations: true, uiScale: 1, mousePath: true, contrast: false, reducedMotion: false,
      colorblind: false, largeText: false, reduceFlash: false,
      keys: { up:'KeyW', down:'KeyS', left:'KeyA', right:'KeyD', phase:'Space', interact:'KeyE',
        scan:'KeyQ', hint:'KeyH', map:'KeyM', bag:'KeyI', marker:'KeyB', center:'KeyF' } },
    levels: {}, skinsOwned: ['pathfinder'], skin: 'pathfinder',
    talents: {}, items: { compass: 2, lantern: 2, repair: 1, chalk: 3, shield: 1 },
    hotbar: ['compass', 'lantern', 'repair', 'shield', 'chalk', null],
    relics: {}, achievements: {}, trackedAchievement: null,
    quests: [], questsDone: 0, stories: {}, critters: {}, codexSeen: {},
    stats: { playSeconds: 0, escapes: 0, totalSteps: 0, totalExplored: 0, bestTime: null,
      bestScore: 0, bestEndless: 0, phaseShifts: 0, secretsFound: 0, itemsUsed: 0,
      hintsUsed: 0, gatesOpened: 0, runesLit: 0, portalsUsed: 0, deaths: 0,
      dailyDone: 0, dailyStreak: 0, lastDaily: null, puzzleDone: 0, survivalDone: 0,
      customDone: 0, trialGold: 0, noHintWins: 0, flawlessWins: 0, bestExplore: 0,
      talentsSpent: 0, chestsOpened: 0, goldEarned: 0 },
    history: [], trials: {}, dailyHistory: {}, customPresets: [],
    notifications: [], tutorialDone: {}, welcomed: false, runSnapshot: null,
    endlessBest: 0, lastMode: 'campaign', lastLevel: 'verdant-1'
  };
};
MB.loadSave = function () {
  try {
    const raw = localStorage.getItem(MB.SAVE_KEY);
    if (!raw) return MB.defaultSave();
    const parsed = JSON.parse(raw);
    return MB.migrateSave(parsed);
  } catch (e) { return MB.defaultSave(); }
};
MB.migrateSave = function (data) {
  if (!data || typeof data !== 'object') throw new Error('Save is not an object');
  const base = MB.defaultSave();
  const merged = Object.assign(base, data);
  merged.settings = Object.assign(base.settings, data.settings || {});
  merged.settings.keys = Object.assign(base.settings.keys, (data.settings || {}).keys || {});
  merged.resources = Object.assign(base.resources, data.resources || {});
  merged.stats = Object.assign(base.stats, data.stats || {});
  merged.version = 1;
  return merged;
};
MB.storeSave = function () {
  if (!MB.G.save.settings.autosave && !MB.G.forceSave) return;
  try {
    localStorage.setItem(MB.SAVE_KEY, JSON.stringify(MB.G.save));
    MB.G.saveOk = true;
  } catch (e) { MB.G.saveOk = false; }
};
MB.worldUnlocked = function (save, worldId) {
  const i = MB.WORLDS.findIndex(w => w.id === worldId);
  if (i <= 0) return true;
  const prev = MB.WORLDS[i - 1];
  return MB.LEVELS.filter(l => l.world === prev.id)
    .some(l => save.levels[l.id] && save.levels[l.id].stars > 0) &&
    MB.LEVELS.filter(l => l.world === prev.id && l.index === 5)
    .every(l => save.levels[l.id] && save.levels[l.id].stars > 0);
};
MB.levelUnlocked = function (save, level) {
  if (!MB.worldUnlocked(save, level.world)) return false;
  if (level.index === 0) return true;
  const prev = MB.LEVELS.find(l => l.world === level.world && l.index === level.index - 1);
  return !!(save.levels[prev.id] && save.levels[prev.id].stars > 0);
};
MB.totalStars = function (save) {
  return Object.values(save.levels).reduce((a, l) => a + (l.stars || 0), 0);
};
MB.skinUnlocked = function (save, skin) {
  if (save.skinsOwned.indexOf(skin.id) >= 0) return true;
  const how = skin.how;
  if (how === 'default') return true;
  if (how.startsWith('world:')) {
    const w = how.slice(6);
    return MB.LEVELS.filter(l => l.world === w && l.index === 5)
      .every(l => save.levels[l.id] && save.levels[l.id].stars > 0);
  }
  if (how.startsWith('endless:')) return save.stats.bestEndless >= +how.slice(8);
  if (how.startsWith('survival:')) return save.stats.survivalDone >= +how.slice(9);
  if (how.startsWith('relics:')) return Object.keys(save.relics).length >= +how.slice(7);
  if (how.startsWith('secrets:')) return save.stats.secretsFound >= +how.slice(8);
  if (how.startsWith('stars:')) return MB.totalStars(save) >= +how.slice(6);
  if (how.startsWith('phase:')) return save.stats.phaseShifts >= +how.slice(6);
  if (how === 'eternal') return Object.keys(save.relics).length >= MB.RELICS.length &&
    MB.LEVELS.every(l => save.levels[l.id] && save.levels[l.id].stars > 0);
  return false;
};
MB.talentRank = function (save, name) {
  const t = MB.TALENTS.find(t => t.name === name);
  return t ? (save.talents[t.id] || 0) : 0;
};
MB.metricValue = function (save, metric) {
  const s = save.stats;
  const levelsDone = MB.LEVELS.filter(l => save.levels[l.id] && save.levels[l.id].stars > 0).length;
  const worldDone = function (w) {
    return MB.LEVELS.filter(l => l.world === w && l.index === 5)
      .every(l => save.levels[l.id] && save.levels[l.id].stars > 0) ? 1 : 0;
  };
  const map = { escapes: s.escapes, levelsDone: levelsDone, stars: MB.totalStars(save),
    worldVerdant: worldDone('verdant'), worldClockwork: worldDone('clockwork'),
    worldShadow: worldDone('shadow'), worldNexus: worldDone('nexus'),
    worldFrost: worldDone('frost'), worldEmber: worldDone('ember'),
    worldAstral: worldDone('astral'), worldAbyssal: worldDone('abyssal'),
    shards: save.resources.shards || 0,
    bestExplore: s.bestExplore, secretsFound: s.secretsFound, totalSteps: s.totalSteps,
    totalExplored: s.totalExplored, phaseShifts: s.phaseShifts, gatesOpened: s.gatesOpened,
    runesLit: s.runesLit, portalsUsed: s.portalsUsed, bestEndless: s.bestEndless,
    trialGold: s.trialGold, dailyDone: s.dailyDone, puzzleDone: s.puzzleDone,
    survivalDone: s.survivalDone, customDone: s.customDone,
    relicsOwned: Object.keys(save.relics).length, talentsSpent: s.talentsSpent,
    noHintWins: s.noHintWins, flawlessWins: s.flawlessWins };
  return map[metric] || 0;
};
MB.checkAchievements = function (silent) {
  const save = MB.G.save; const fresh = [];
  MB.ACHIEVEMENTS.forEach(function (a) {
    if (save.achievements[a.id]) return;
    if (MB.metricValue(save, a.metric) >= a.target) {
      save.achievements[a.id] = Date.now(); fresh.push(a);
      save.resources.crystals += 2;
      MB.notify('Achievement unlocked: ' + a.name, 'trophy');
      if (!silent && MB.UI) MB.UI.toast('Achievement — ' + a.name, a.desc + '  (+2 echo crystals)', 'trophy');
      MB.Audio.sfx('achievement');
    }
  });
  MB.SKINS.forEach(function (sk) {
    if (save.skinsOwned.indexOf(sk.id) < 0 && MB.skinUnlocked(save, sk)) {
      save.skinsOwned.push(sk.id);
      MB.notify('New appearance unlocked: ' + sk.name, 'user');
      if (!silent && MB.UI) MB.UI.toast('Appearance unlocked — ' + sk.name, sk.unlock, 'user');
    }
  });
  return fresh;
};
MB.notify = function (text, icon) {
  MB.G.save.notifications.unshift({ text: text, icon: icon || 'bell', at: Date.now() });
  MB.G.save.notifications = MB.G.save.notifications.slice(0, 40);
};
MB.ensureQuests = function () {
  const save = MB.G.save;
  while (save.quests.filter(q => !q.claimed).length < 3) {
    const idx = (save.questsDone + save.quests.length) % MB.QUEST_TEMPLATES.length;
    const tpl = MB.QUEST_TEMPLATES[idx];
    if (save.quests.some(q => q.tpl === tpl.id && !q.claimed)) break;
    save.quests.push({ tpl: tpl.id, progress: 0, claimed: false });
  }
};
MB.questProgress = function (metric, amount) {
  const save = MB.G.save;
  save.quests.forEach(function (q) {
    if (q.claimed) return;
    const tpl = MB.QUEST_TEMPLATES.find(t => t.id === q.tpl);
    if (tpl && tpl.metric === metric) q.progress = Math.min(tpl.target, q.progress + (amount || 1));
  });
};
MB.gainXp = function (amount) {
  const save = MB.G.save;
  save.xp += Math.round(amount * (1 + 0.15 * MB.talentRank(save, 'Field Notes')));
  let leveled = false;
  while (save.xp >= save.level * 120) {
    save.xp -= save.level * 120; save.level++; save.talentPoints++;
    leveled = true;
  }
  if (leveled) {
    MB.Audio.sfx('levelup');
    MB.notify('Explorer level ' + save.level + ' reached (+1 talent point)', 'star');
    if (MB.UI) MB.UI.toast('Level ' + save.level + '!', 'You gained a talent point.', 'star');
  }
  return leveled;
};

MB.G = {
  save: null, screen: 'boot', run: null, paused: false, overlay: null,
  selectedWorld: 'verdant', selectedLevel: null, difficulty: 'adventurer',
  saveOk: true, forceSave: false, lastFrame: 0, keysDown: {}, pathQueue: [],
  moveCooldown: 0, enemyTimer: 0, hudTimer: 0, atlasHover: null, atlasMouse: null,
  custom: { size: 25, seed: 'my-labyrinth', world: 'verdant', algo: 'backtracker',
    difficulty: 'adventurer', loops: 0.12, keys: 2, chests: 4, traps: 2,
    phase: true, fog: true, dynamic: true, timeLimit: 0, hints: true }
};

/* ---------------- Run construction ---------------- */
MB.buildRunConfig = function (mode, opts) {
  opts = opts || {};
  const save = MB.G.save;
  const diff = MB.difficultyById(opts.difficulty || save.settings.difficulty);
  if (mode === 'campaign') {
    const lv = MB.LEVELS.find(l => l.id === opts.levelId) || MB.LEVELS[0];
    const worldRelics = MB.RELICS.filter(r => r.world === lv.world && !save.relics[r.id]);
    const stories = MB.STORIES.filter(s => s.world === lv.world && !save.stories[s.id]);
    return { mode: mode, level: lv, world: lv.world, seed: lv.seed, size: lv.size,
      algo: lv.algo, features: lv.features, difficulty: diff,
      relicHere: worldRelics.length ? worldRelics[0].id : null,
      storyHere: (lv.index % 2 === 1 && stories.length) ? stories[0].id : null,
      title: lv.name, subtitle: MB.worldById(lv.world).name };
  }
  if (mode === 'endless') {
    const floor = opts.floor || 1;
    const world = MB.WORLDS[(floor - 1) % 4];
    const guardian = floor % 5 === 0;
    return { mode: mode, floor: floor, world: world.id, seed: 'endless-' + (opts.runSeed || 'run') + '-' + floor,
      size: Math.min(51, 19 + floor * 2), algo: MB.ALGORITHMS[floor % 6].id, difficulty: diff,
      features: { keys: 1 + Math.floor(floor / 4), plates: 1 + Math.floor(floor / 3),
        levers: 1 + Math.floor(floor / 4), runes: Math.min(4, Math.floor(floor / 2)),
        phase: Math.min(4, Math.floor(floor / 2)), portals: Math.min(3, Math.floor(floor / 3)),
        traps: 1 + Math.floor(floor / 2), secrets: 1, enemies: Math.min(7, 1 + Math.floor(floor / 2) + (guardian ? 2 : 0)),
        timed: world.id === 'clockwork' ? 2 : 0, dynamic: floor > 3 ? 2 : 0,
        bridges: floor > 5 ? 1 : 0, oneway: world.id === 'nexus' ? 2 : 0, boss: guardian },
      relicHere: floor % 3 === 0 ? (MB.RELICS.find(r => !save.relics[r.id]) || {}).id : null,
      title: 'Endless Floor ' + floor + (guardian ? ' — Guardian Maze' : ''),
      subtitle: world.name, boons: opts.boons || [], runSeed: opts.runSeed };
  }
  if (mode === 'trials') {
    const trial = MB.TRIALS.find(t => t.id === opts.trialId) || MB.TRIALS[0];
    return { mode: mode, trial: trial, world: trial.world, seed: trial.seed, size: trial.size,
      algo: 'backtracker', difficulty: diff, standardized: true,
      features: { keys: 2, plates: 1, levers: 1, runes: 1, phase: 2, portals: 1,
        traps: 2, secrets: 1, enemies: 2, timed: 1, dynamic: 1 },
      title: trial.name, subtitle: 'Time Trial · fixed seed' };
  }
  if (mode === 'daily') {
    const today = opts.date || new Date();
    const dateKey = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') +
      '-' + String(today.getDate()).padStart(2, '0');
    const dayNum = Math.floor(today.getTime() / 86400000);
    const weekNum = Math.floor(dayNum / 7);
    const world = MB.WORLDS[(opts.weekly ? weekNum : dayNum) % 4];
    const rule = MB.DAILY_RULES[(opts.weekly ? weekNum : dayNum) % MB.DAILY_RULES.length];
    return { mode: mode, dateKey: opts.weekly ? 'week-' + weekNum : dateKey,
      weekly: !!opts.weekly, rule: rule, world: world.id,
      seed: opts.weekly ? 'weekly-' + weekNum : 'daily-' + dateKey,
      size: opts.weekly ? 33 : 27,
      algo: MB.ALGORITHMS[(opts.weekly ? weekNum : dayNum) % 6].id, difficulty: diff,
      standardized: true,
      features: { keys: 2, plates: 2, levers: 2, runes: 2, phase: 3, portals: 2,
        traps: 3, secrets: 2, enemies: 4, timed: 2, dynamic: 2, bridges: 1, oneway: 1 },
      relicHere: (MB.RELICS.find(r => r.world === 'universal' && !save.relics[r.id]) || {}).id,
      title: opts.weekly ? 'Weekly Challenge' : 'Daily Expedition',
      subtitle: (opts.weekly ? 'Week ' + weekNum : dateKey) + ' · ' + rule };
  }
  if (mode === 'puzzle') {
    const ch = MB.CHALLENGES.find(c => c.id === opts.challengeId) || MB.CHALLENGES[0];
    const world = MB.WORLDS[MB.CHALLENGES.indexOf(ch) % 4];
    const feats = { keys: 1, plates: 1, levers: 1, runes: 0, phase: 2, portals: 0,
      traps: 1, secrets: 1, enemies: 1 };
    if (ch.kind === 'runeOrder') { feats.runes = 3; feats.runeOrder = true; }
    if (ch.kind === 'portal') { feats.portals = 3; feats.keys = 2; }
    if (ch.kind === 'fragile') { feats.traps = 0; }
    if (ch.kind === 'timed') { feats.timed = 3; feats.dynamic = 2; }
    if (ch.kind === 'phase') { feats.phase = 4; feats.runes = 1; }
    return { mode: mode, challenge: ch, world: world.id, seed: 'vault-' + ch.id,
      size: 23, algo: 'wilson', difficulty: diff, features: feats,
      dark: ch.kind === 'dark', noHints: ch.kind === 'dark',
      title: ch.name, subtitle: 'Puzzle Vault · ' + ch.rule };
  }
  if (mode === 'survival') {
    const world = MB.WORLDS[opts.worldIndex || 0];
    return { mode: mode, world: world.id, seed: 'survival-' + (opts.runSeed || Date.now()),
      size: 29, algo: 'growing', difficulty: diff, survival: true,
      features: { keys: 2, plates: 2, levers: 2, runes: 2, phase: 2, portals: 2,
        traps: 3, secrets: 1, enemies: 4, dynamic: 2 },
      title: 'Survival', subtitle: world.name + ' · the maze is collapsing' };
  }
  // custom
  const c = Object.assign({}, MB.G.custom, opts.custom || {});
  return { mode: 'custom', custom: c, world: c.world, seed: c.seed || 'custom',
    size: c.size, algo: c.algo, difficulty: MB.difficultyById(c.difficulty),
    loops: c.loops, chests: c.chests, noHints: !c.hints, revealAll: !c.fog,
    timeLimit: c.timeLimit || 0,
    features: { keys: c.keys, plates: 2, levers: 2, runes: 2,
      phase: c.phase ? 3 : 0, portals: 2, traps: c.traps, secrets: 2, enemies: 3,
      dynamic: c.dynamic ? 2 : 0, timed: c.dynamic ? 2 : 0, bridges: 1, oneway: 1 },
    title: 'Custom Maze', subtitle: 'Seed ' + c.seed + ' · ' + c.size + '×' + c.size };
};

MB.startRun = function (mode, opts) {
  const cfg = MB.buildRunConfig(mode, opts);
  const save = MB.G.save;
  const maze = MB.generateMaze({ seed: cfg.seed, size: cfg.size, algo: cfg.algo,
    world: cfg.world, features: cfg.features, loops: cfg.loops, chests: cfg.chests,
    relicHere: cfg.relicHere, storyHere: cfg.storyHere,
    hiddenRooms: Math.max(1, (cfg.features.secrets || 0)) });
  const diff = cfg.difficulty;
  const std = cfg.standardized;
  const viewBonus = std ? 0 : 0.5 * MB.talentRank(save, 'Lantern Reach');
  const run = {
    cfg: cfg, maze: maze, world: MB.worldById(cfg.world), mode: mode,
    title: cfg.title, subtitle: cfg.subtitle,
    player: { x: maze.start[0], y: maze.start[1], px: maze.start[0], py: maze.start[1],
      dir: [1, 0], walk: 0 },
    phase: 0, phaseCooldown: 0, phaseAnim: 0, phaseShifts: 0,
    explored: [new Set(), new Set()], visible: new Set(),
    cam: { x: maze.start[0] - 6, y: maze.start[1] - 4 }, tileSize: 46, zoom: 1,
    doorsOpen: new Set(), gatesOpen: new Set(), bridgesOn: new Set(),
    runesLit: new Set(), platesLit: new Set(), secretsOpen: new Set(),
    chestsOpen: new Set(), altarsTaken: new Set(), coinsTaken: new Set(),
    keysTaken: new Set(), broken: new Set(), markers: [],
    keysHeld: {}, checkpoint: maze.start.slice(),
    stability: diff.stability + (std ? 0 : 15 * MB.talentRank(save, 'Sturdy Heart')),
    maxStability: diff.stability + (std ? 0 : 15 * MB.talentRank(save, 'Sturdy Heart')),
    time: 0, steps: 0, bumps: 0, score: 0, gold: 0, crystals: 0,
    hintsUsed: 0, itemsUsed: 0, damageTaken: 0, secretsFound: 0,
    chestsCount: 0, mechanisms: 0, portalsUsed: 0, route: [maze.start.slice()],
    hintPath: null, hintUntil: 0, ghostPath: null, scanUntil: 0,
    scanRadius: 4 + (std ? 0 : MB.talentRank(save, 'Deep Scan')),
    shieldOn: false, invuln: 0, compassUntil: 0, objectivePos: maze.exit,
    viewRadius: (cfg.dark ? 3.4 : diff.view) + viewBonus,
    quality: save.settings.quality, skin: MB.skinById(save.skin),
    revealAll: !!cfg.revealAll, talentCrack: MB.talentRank(save, 'Crack Reader') > 0,
    dangerPulse: 0, unstable: new Set(), collapsed: new Set(),
    collapseTimer: 0, finished: false, startedAt: Date.now(),
    runeSequence: [], lanternUntil: 0, freezeUntil: 0, trapShieldUsed: false,
    secondWind: MB.talentRank(save, 'Second Wind') > 0 && !std,
    boons: cfg.boons || [], log: [], tutorialStage: 0
  };
  run.exitOpen = function () {
    return run.runesLit.size >= (maze.objectiveRunes || 0) &&
           run.platesLit.size >= (maze.objectivePlates || 0);
  };
  run.trapPhase = function (meta) {
    if (run.freezeUntil > run.time) return 0;
    const cyc = (run.time * (0.8 + diff.trapMul * 0.35) + (meta.offset || 0)) % 6;
    if (cyc < 3.4) return 0;
    if (cyc < 4.4) return 1;
    if (cyc < 5.4) return 2;
    return 0;
  };
  run.timedOpen = function (meta) {
    if (run.freezeUntil > run.time) return true;
    return ((run.time + (meta.offset || 0)) % 8) < 5;
  };
  run.timedFraction = function (meta) { return ((run.time + (meta.offset || 0)) % 8) / 8; };
  run.enemies = maze.enemies.map(function (e) {
    return { def: MB.ENEMIES.find(d => d.id === e.def), x: e.x, y: e.y, px: e.x, py: e.y,
      home: e.home, patrol: e.patrol, patrolIdx: 0, state: 'idle', stateTime: 0,
      lastSeen: null, revealed: false, stun: 0 };
  });
  run.critters = maze.critters.map(function (c) {
    return { def: MB.CRITTERS.find(d => d.id === c.def), x: c.x, y: c.y, tx: c.x, ty: c.y, timer: Math.random() * 3 };
  });
  if (mode === 'trials' && save.trials[cfg.trial.id] && save.trials[cfg.trial.id].route)
    run.ghostPath = save.trials[cfg.trial.id].route;
  run.boons.forEach(function (b) {
    if (b === 'boon-vision') run.viewRadius += 1;
    if (b === 'boon-heart') { run.maxStability += 30; run.stability += 30; }
    if (b === 'boon-shield') run.shieldOn = true;
    if (b === 'boon-scan') run.scanRadius += 2;
  });
  MB.G.run = run; MB.G.paused = false; MB.G.pathQueue = [];
  MB.logEvent(run, 'Entered ' + cfg.title + '.');
  if (cfg.level && cfg.level.features.teach) MB.UI && MB.UI.tutorialHint(cfg.level.features.teach);
  MB.updateFog(run);
  MB.updateObjective(run);
  MB.Audio.music(cfg.features && cfg.features.boss ? 'boss' : run.world.music);
  save.lastMode = mode;
  if (cfg.level) save.lastLevel = cfg.level.id;
  MB.snapshotRun();
  return run;
};

MB.logEvent = function (run, text) {
  run.log.unshift({ text: text, at: Math.floor(run.time) });
  run.log = run.log.slice(0, 60);
  if (MB.UI && MB.UI.refreshLog) MB.UI.refreshLog();
};
MB.updateObjective = function (run) {
  const maze = run.maze;
  const unlit = Object.keys(maze.meta).filter(k => maze.meta[k].type === MB.TILE.RUNE && !run.runesLit.has(k));
  if (unlit.length) {
    unlit.sort((a, b) => {
      const pa = a.split(',').map(Number), pb = b.split(',').map(Number);
      return (Math.abs(pa[0] - run.player.x) + Math.abs(pa[1] - run.player.y)) -
             (Math.abs(pb[0] - run.player.x) + Math.abs(pb[1] - run.player.y));
    });
    run.objectivePos = unlit[0].split(',').map(Number);
    run.objectiveText = 'Activate rune nodes (' + run.runesLit.size + '/' + (maze.objectiveRunes || 0) + ')';
  } else if (run.platesLit.size < (maze.objectivePlates || 0)) {
    run.objectivePos = maze.exit;
    run.objectiveText = 'Press the boss plates (' + run.platesLit.size + '/' + maze.objectivePlates + ')';
  } else {
    run.objectivePos = maze.exit;
    run.objectiveText = 'Reach the final exit';
  }
};
MB.hasLineOfSight = function (maze, x1, y1, x2, y2, phase) {
  const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) * 2;
  for (let i = 1; i < steps; i++) {
    const x = Math.round(x1 + (x2 - x1) * i / steps);
    const y = Math.round(y1 + (y2 - y1) * i / steps);
    const t = maze.grid[y][x];
    if (t === MB.TILE.WALL || t === MB.TILE.SECRET) return false;
    if (t === MB.TILE.PHASE_WALL && phase === 0) return false;
    if (t === MB.TILE.DOOR) return false;
  }
  return true;
};
MB.updateFog = function (run) {
  const maze = run.maze;
  const radius = run.viewRadius + (run.lanternUntil > run.time ? 2 : 0);
  run.visible = new Set();
  const px = run.player.x, py = run.player.y;
  const r = Math.ceil(radius);
  for (let y = Math.max(0, py - r); y <= Math.min(maze.h - 1, py + r); y++)
    for (let x = Math.max(0, px - r); x <= Math.min(maze.w - 1, px + r); x++) {
      const d = Math.hypot(x - px, y - py);
      if (d > radius) continue;
      if (d > 1.6 && !MB.hasLineOfSight(maze, px, py, x, y, run.phase)) continue;
      const k = x + ',' + y;
      run.visible.add(k);
      if (!run.explored[run.phase].has(k)) {
        run.explored[run.phase].add(k);
        MB.G.save.stats.totalExplored++;
        MB.questProgress('tiles', 1);
      }
    }
  run.explorePct = Math.round(100 * run.explored[run.phase].size /
    Math.max(1, maze.w * maze.h * 0.52));
};

/* ---------------- Movement & mechanisms ---------------- */
MB.liveState = function (run) {
  return { phase: run.phase, keys: run.keysHeld, doorsOpen: run.doorsOpen,
    gatesOpen: run.gatesOpen, secretsOpen: run.secretsOpen,
    bridgesOn: run.bridgesOn, broken: run.broken, exitOpen: run.exitOpen(),
    waterHigh: !!run.waterHigh, cloak: run.cloakUntil > run.time };
};
MB.canEnter = function (run, x, y, fromX, fromY) {
  const maze = run.maze, T = MB.TILE;
  if (x < 0 || y < 0 || x >= maze.w || y >= maze.h) return false;
  if (run.collapsed.has(x + ',' + y)) return false;
  const t = maze.grid[y][x]; const meta = maze.meta[x + ',' + y] || {};
  if (t === T.ROTATE) {
    if (run.freezeUntil > run.time) return true;
    const cyc = ((run.steps + (meta.offset || 0)) % (meta.period || 8)) / (meta.period || 8);
    return cyc < 0.5;
  }
  if (t === T.DYNAMIC || t === T.PLANT) {
    if (run.freezeUntil > run.time) return true;
    const cyc = ((run.steps + (meta.offset || 0)) % (meta.period || 6)) / (meta.period || 6);
    return cyc < 0.5;
  }
  if (t === T.TIMED && !run.timedOpen(meta)) {
    // may leave a timed gate tile, never enter a closed one
    return maze.grid[fromY][fromX] === T.TIMED;
  }
  if (t === T.BRIDGE && !run.bridgesOn.has(meta.link)) return false;
  return MB.tilePassable(maze, x, y, fromX, fromY, MB.liveState(run));
};
MB.tryMove = function (run, dx, dy) {
  if (run.finished || MB.G.paused) return false;
  const p = run.player;
  p.dir = [dx, dy];
  const nx = p.x + dx, ny = p.y + dy;
  if (run.maze.grid[ny] && run.maze.grid[ny][nx] === MB.TILE.PUSH) {
    const bx = nx + dx, by = ny + dy;
    const bt = run.maze.grid[by] && run.maze.grid[by][bx];
    if (bt === MB.TILE.FLOOR || bt === MB.TILE.PLATE || bt === MB.TILE.ICE) {
      run.maze.grid[by][bx] = MB.TILE.PUSH;
      run.maze.meta[bx + ',' + by] = { type: MB.TILE.PUSH };
      run.maze.grid[ny][nx] = MB.TILE.FLOOR;
      delete run.maze.meta[nx + ',' + ny];
      MB.Audio.sfx('plate');
      MB.logEvent(run, 'You pushed the seed-block.');
      if (bt === MB.TILE.PLATE) {
        run.platesLit.add(bx + ',' + by);
        MB.logEvent(run, 'The block holds the pressure plate down.');
      }
    } else {
      run.bumps++; MB.Audio.sfx('bump');
      if (MB.UI) MB.UI.bumpFeedback(nx, ny);
      return false;
    }
  }
  if (!MB.canEnter(run, nx, ny, p.x, p.y)) {
    run.bumps++;
    MB.Audio.sfx('bump');
    if (MB.UI) MB.UI.bumpFeedback(nx, ny);
    return false;
  }
  const prevTile = run.maze.grid[p.y][p.x];
  const prevPos = [p.x, p.y];
  p.x = nx; p.y = ny; run.steps++;
  MB.G.save.stats.totalSteps++;
  run.route.push([nx, ny]);
  MB.Audio.sfx(run.phase === 1 ? 'stepEcho' : 'step');
  if (prevTile === MB.TILE.FRAGILE) {
    run.broken.add(prevPos.join(','));
    MB.Particles.spawn(prevPos[0] + 0.5, prevPos[1] + 0.5, 8, '#AADCEB', 1, 0.7, 2.4);
    MB.logEvent(run, 'The fragile floor shattered behind you.');
  }
  MB.onEnterTile(run, nx, ny);
  // ice slide: keep sliding while on ice and the way is open
  let guard = 0;
  while (run.maze.grid[p.y][p.x] === MB.TILE.ICE && !(run.iceBootsUntil > run.time) &&
         guard++ < 40 && !run.finished) {
    const sx = p.x + dx, sy = p.y + dy;
    if (!MB.canEnter(run, sx, sy, p.x, p.y)) break;
    if (run.maze.grid[sy][sx] === MB.TILE.PUSH) break;
    p.x = sx; p.y = sy; run.steps++;
    MB.G.save.stats.totalSteps++;
    run.route.push([sx, sy]);
    MB.Audio.sfx('scan');
    MB.Particles.spawn(sx + 0.5, sy + 0.5, 3, '#BFE6FF', 0.8, 0.5, 2);
    MB.onEnterTile(run, sx, sy);
  }
  MB.updateFog(run);
  MB.updateObjective(run);
  MB.checkPuzzleLimits(run);
  return true;
};
MB.onEnterTile = function (run, x, y) {
  const maze = run.maze, T = MB.TILE, save = MB.G.save;
  const k = x + ',' + y;
  const t = maze.grid[y][x]; const meta = maze.meta[k] || {};
  // coins
  const coinIdx = maze.coins.findIndex(c => c[0] === x && c[1] === y);
  if (coinIdx >= 0 && !run.coinsTaken.has(k)) {
    run.coinsTaken.add(k);
    const gain = run.boons.indexOf('boon-gold') >= 0 ? 8 : 5;
    run.gold += gain; save.stats.goldEarned += gain;
    MB.questProgress('gold', gain);
    MB.Audio.sfx('coin');
    MB.Particles.spawn(x + 0.5, y + 0.5, 6, '#E8C98A', 1.1, 0.6, 2.4);
  }
  if (meta.pickupKey && !run.keysTaken.has(k)) {
    run.keysTaken.add(k);
    run.keysHeld[meta.pickupKey] = (run.keysHeld[meta.pickupKey] || 0) + 1;
    MB.Audio.sfx('key');
    MB.logEvent(run, 'Picked up the ' + meta.pickupKey + ' key.');
    if (MB.UI) MB.UI.toast(meta.pickupKey[0].toUpperCase() + meta.pickupKey.slice(1) + ' key',
      'It opens the matching sealed gate.', 'key');
    MB.Particles.spawn(x + 0.5, y + 0.5, 12, MB.SIGIL_COLORS[meta.pickupKey], 1.6, 0.8, 3);
  }
  if (t === T.DOOR && !run.doorsOpen.has(k)) {
    run.doorsOpen.add(k);
    run.keysHeld[meta.sigil] = Math.max(0, (run.keysHeld[meta.sigil] || 0) - 1);
    save.stats.gatesOpened++; run.mechanisms++;
    MB.questProgress('gates', 1);
    MB.Audio.sfx('door');
    MB.logEvent(run, 'The ' + meta.sigil + ' gate swung open.');
    MB.Particles.spawn(x + 0.5, y + 0.5, 16, MB.SIGIL_COLORS[meta.sigil], 1.8, 0.9, 3);
  }
  if (t === T.PLATE && !run.platesLit.has(k)) {
    run.platesLit.add(k); run.mechanisms++;
    if (meta.link) run.gatesOpen.add(meta.link);
    MB.Audio.sfx('plate'); setTimeout(() => MB.Audio.sfx('gate'), 120);
    MB.logEvent(run, 'Pressure plate latched — a gate opened somewhere.');
    MB.Particles.spawn(x + 0.5, y + 0.5, 12, '#65C8A0', 1.5, 0.8, 3);
  }
  if (t === T.RUNE && !run.runesLit.has(k)) {
    if (maze.runeOrder && (meta.order || 0) !== run.runeSequence.length) {
      run.runeSequence = [];
      run.runesLit.clear();
      MB.Audio.sfx('runeWrong');
      MB.logEvent(run, 'Wrong rune order — the sequence reset.');
      if (MB.UI) MB.UI.toast('Rune sequence reset', 'Light them in the numbered order.', 'rune');
    } else {
      run.runesLit.add(k); run.runeSequence.push(k); run.mechanisms++;
      save.stats.runesLit++; MB.questProgress('runes', 1);
      MB.Audio.sfx('rune');
      MB.logEvent(run, 'Rune node activated (' + run.runesLit.size + '/' + maze.objectiveRunes + ').');
      MB.Particles.spawn(x + 0.5, y + 0.5, 20, '#58D6D0', 2, 1, 3.2);
      if (run.exitOpen()) {
        MB.logEvent(run, 'The final exit has unsealed.');
        if (MB.UI) MB.UI.toast('Exit unsealed', 'The way out glows gold. Escape!', 'door');
      }
    }
  }
  if (t === T.PORTAL && meta.pair && !run.portalCooldown) {
    run.portalCooldown = 0.8;
    run.player.x = meta.pair[0]; run.player.y = meta.pair[1];
    run.player.px = meta.pair[0]; run.player.py = meta.pair[1];
    run.portalsUsed++; save.stats.portalsUsed++; run.mechanisms++;
    MB.Audio.sfx('portal');
    MB.Particles.spawn(x + 0.5, y + 0.5, 18, '#58D6D0', 2, 0.9, 3);
    MB.Particles.spawn(meta.pair[0] + 0.5, meta.pair[1] + 0.5, 18, '#9C7CFF', 2, 0.9, 3);
    MB.logEvent(run, 'The portal folded the road short.');
    MB.updateFog(run);
  }
  if (t === T.CHECKPOINT) {
    if (run.checkpoint.join(',') !== k) {
      run.checkpoint = [x, y];
      MB.Audio.sfx('checkpoint');
      MB.logEvent(run, 'Checkpoint shrine attuned.');
    }
  }
  if (t === T.RESTORE && run.stability < run.maxStability) {
    const heal = Math.round(34 * (1 + 0.5 * MB.talentRank(save, 'Sanctuary Bloom')));
    run.stability = Math.min(run.maxStability, run.stability + heal);
    MB.Audio.sfx('heal');
    MB.logEvent(run, 'The sanctuary restored your stability.');
    MB.Particles.spawn(x + 0.5, y + 0.5, 16, '#65C8A0', 1.4, 1, 3);
  }
  if (t === T.SUPPLY && !run.chestsOpen.has(k)) {
    run.chestsOpen.add(k);
    run.stability = Math.min(run.maxStability, run.stability + 26);
    MB.Audio.sfx('heal');
    MB.logEvent(run, 'Supply cache: stability restored.');
  }
  if (t === T.FRAGMENT && !run.chestsOpen.has(k)) {
    run.chestsOpen.add(k);
    MB.revealArea(run, x, y, 5);
    MB.Audio.sfx('scan');
    MB.logEvent(run, 'Map fragment revealed the surrounding maze.');
  }
  if (t === T.CHEST && !run.chestsOpen.has(k)) MB.openChest(run, x, y);
  if (t === T.ALTAR && !run.altarsTaken.has(k)) MB.claimRelic(run, x, y);
  if (t === T.TABLET && meta.story && !save.stories[meta.story]) {
    save.stories[meta.story] = Date.now();
    const story = MB.STORIES.find(s => s.id === meta.story);
    MB.Audio.sfx('open');
    if (story && MB.UI) MB.UI.storyModal(story);
    MB.logEvent(run, 'Story tablet read: ' + (story ? story.title : ''));
  }
  if (t === T.TRAP && run.trapPhase(meta) === 2) MB.damagePlayer(run, 16, 'trap');
  if (t === T.EXIT && run.exitOpen()) MB.finishRun(run, true);
  // hidden room discovery
  maze.hiddenRooms.forEach(function (h) {
    if (!h.found && Math.abs(h.x - x) <= 1 && Math.abs(h.y - y) <= 1) {
      h.found = true; run.secretsFound++; save.stats.secretsFound++;
      MB.questProgress('secrets', 1);
      MB.Audio.sfx('secret');
      MB.logEvent(run, 'Discovered a hidden chamber: ' + h.template.name + '.');
      if (MB.UI) MB.UI.toast('Hidden chamber — ' + h.template.name, h.template.desc, 'secret');
      MB.Particles.spawn(h.x + 0.5, h.y + 0.5, 26, '#E8C98A', 2.2, 1.1, 3.4);
      MB.checkAchievements();
    }
  });
  // critter discovery
  run.critters.forEach(function (c) {
    if (!save.critters[c.def.id] && Math.hypot(c.x - x, c.y - y) < 3) {
      save.critters[c.def.id] = Date.now();
      MB.logEvent(run, 'Spotted a ' + c.def.name + ' (added to Codex).');
    }
  });
  MB.snapshotRun();
};
MB.revealArea = function (run, cx, cy, r) {
  for (let y = Math.max(0, cy - r); y <= Math.min(run.maze.h - 1, cy + r); y++)
    for (let x = Math.max(0, cx - r); x <= Math.min(run.maze.w - 1, cx + r); x++)
      if (Math.hypot(x - cx, y - cy) <= r) {
        run.explored[0].add(x + ',' + y);
        run.explored[1].add(x + ',' + y);
      }
};
MB.openChest = function (run, x, y) {
  const k = x + ',' + y; const save = MB.G.save;
  run.chestsOpen.add(k); run.chestsCount++; save.stats.chestsOpened++;
  MB.questProgress('chests', 1);
  const rng = MB.makeRng(run.cfg.seed + ':chest:' + k);
  const meta = run.maze.meta[k] || {};
  const gold = Math.round((meta.rich ? 70 : 34) * (0.8 + rng() * 0.7) *
    (1 + 0.2 * MB.talentRank(save, 'Goldnose')) * (run.boons.indexOf('boon-luck') >= 0 ? 1.5 : 1) *
    (run.luckNext ? 2 : 1));
  if (run.luckNext) { run.luckNext = false; MB.logEvent(run, 'Lucky Charm doubled the chest gold.'); }
  run.gold += gold; save.stats.goldEarned += gold;
  let extra = '';
  if (rng() < 0.4) { run.crystals += 1; extra = ' and an echo crystal'; }
  if (rng() < 0.35) {
    const item = MB.ITEMS[rng.int(MB.ITEMS.length)];
    save.items[item.id] = (save.items[item.id] || 0) + 1;
    extra += ' and a ' + item.name;
  }
  MB.Audio.sfx('chest');
  MB.logEvent(run, 'Chest opened: +' + gold + ' gold' + extra + '.');
  if (MB.UI) MB.UI.toast('Treasure chest', '+' + gold + ' ancient gold' + extra + '.', 'chest');
  MB.Particles.spawn(x + 0.5, y + 0.5, 22, '#FFE9B0', 2, 1, 3.2);
};
MB.claimRelic = function (run, x, y) {
  const k = x + ',' + y; const save = MB.G.save;
  run.altarsTaken.add(k);
  let relic = MB.RELICS.find(r => r.id === run.cfg.relicHere && !save.relics[r.id]) ||
              MB.RELICS.find(r => r.world === run.world.id && !save.relics[r.id]) ||
              MB.RELICS.find(r => !save.relics[r.id]);
  if (!relic) {
    run.crystals += 3;
    if (MB.UI) MB.UI.toast('Relic altar', 'The collection is complete — +3 echo crystals.', 'gem');
    return;
  }
  save.relics[relic.id] = Date.now();
  MB.questProgress('relics', 1);
  MB.Audio.sfx('relic');
  MB.logEvent(run, 'Relic recovered: ' + relic.name + '.');
  if (MB.UI) MB.UI.relicModal(relic);
  MB.Particles.spawn(x + 0.5, y + 0.5, 34, '#FFE9B0', 2.4, 1.3, 3.6);
  MB.checkAchievements();
};
MB.interact = function (run) {
  const p = run.player, maze = run.maze, T = MB.TILE;
  const spots = [[p.x, p.y], [p.x + p.dir[0], p.y + p.dir[1]],
    [p.x + 1, p.y], [p.x - 1, p.y], [p.x, p.y + 1], [p.x, p.y - 1]];
  for (const [x, y] of spots) {
    if (x < 0 || y < 0 || x >= maze.w || y >= maze.h) continue;
    const t = maze.grid[y][x]; const meta = maze.meta[x + ',' + y] || {};
    if (t === T.LEVER) {
      const link = meta.link;
      if (meta.water) {
        run.waterHigh = !run.waterHigh;
        MB.logEvent(run, run.waterHigh ? 'The flood rose — deep channels shifted.' : 'The flood fell — shallow paths returned.');
      } else if (meta.bridge) {
        if (run.bridgesOn.has(link)) run.bridgesOn.delete(link); else run.bridgesOn.add(link);
      } else {
        if (run.gatesOpen.has(link)) run.gatesOpen.delete(link); else run.gatesOpen.add(link);
      }
      run.mechanisms++;
      MB.Audio.sfx('lever'); setTimeout(() => MB.Audio.sfx('gate'), 110);
      MB.logEvent(run, 'Lever thrown — mechanisms shifted.');
      MB.Particles.spawn(x + 0.5, y + 0.5, 10, '#E0A458', 1.4, 0.7, 2.8);
      return true;
    }
    if (t === T.SECRET && !run.secretsOpen.has(x + ',' + y)) {
      run.secretsOpen.add(x + ',' + y); run.mechanisms++;
      MB.Audio.sfx('secret');
      MB.logEvent(run, 'A secret wall ground open.');
      MB.Particles.spawn(x + 0.5, y + 0.5, 18, '#C9B8A8', 1.6, 0.9, 3);
      MB.updateFog(run);
      return true;
    }
    if (t === T.CHEST && !run.chestsOpen.has(x + ',' + y)) { MB.openChest(run, x, y); return true; }
    if (t === T.ALTAR && !run.altarsTaken.has(x + ',' + y)) { MB.claimRelic(run, x, y); return true; }
  }
  if (MB.UI) MB.UI.toast('Nothing to interact with', 'Face a lever, secret wall, chest or altar and press E.', 'eye');
  return false;
};
MB.phaseShift = function (run) {
  if (run.finished || MB.G.paused) return false;
  if (run.phaseCooldown > 0) {
    MB.Audio.sfx('phaseDeny');
    if (MB.UI) MB.UI.toast('Phase Shift recharging', 'Wait a breath, or use a Phase Battery.', 'phase');
    return false;
  }
  const p = run.player;
  const target = 1 - run.phase;
  const st = MB.liveState(run); st.phase = target;
  if (!MB.tilePassable(run.maze, p.x, p.y, p.x, p.y, st)) {
    MB.Audio.sfx('phaseDeny');
    if (MB.UI) MB.UI.toast('Cannot shift here', 'The other realm is solid at this spot. Move, then shift.', 'phase');
    return false;
  }
  run.phase = target;
  run.phaseShifts++; MB.G.save.stats.phaseShifts++;
  MB.questProgress('phase', 1);
  run.phaseCooldown = (run.boons.indexOf('boon-phase') >= 0 ? 0.55 : 1.15);
  run.phaseAnim = 1;
  MB.Audio.sfx('phase');
  MB.Audio.music(target === 1 && (run.world.id === 'shadow' || run.world.id === 'nexus')
    ? 'echo' : run.world.music);
  MB.Particles.spawn(p.x + 0.5, p.y + 0.5, 30, target === 1 ? '#9C7CFF' : '#58D6D0', 2.6, 1, 3.4);
  MB.logEvent(run, target === 1 ? 'Shifted into the Echo Realm.' : 'Returned to the Material Realm.');
  MB.updateFog(run);
  MB.checkPuzzleLimits(run);
  MB.checkAchievements();
  return true;
};
MB.damagePlayer = function (run, amount, source) {
  if (run.finished || run.invuln > 0) return;
  const save = MB.G.save;
  if (run.shieldOn) {
    run.shieldOn = false; run.invuln = 1;
    MB.Audio.sfx('shield');
    MB.logEvent(run, 'Your Trap Shield absorbed the hit.');
    if (MB.UI) MB.UI.toast('Shield consumed', 'The ' + source + ' could not touch you.', 'shield');
    return;
  }
  const reduced = Math.round(amount * run.cfg.difficulty.trapMul *
    (1 - 0.2 * MB.talentRank(save, 'Trapwise')));
  run.stability -= reduced;
  run.damageTaken += reduced;
  run.invuln = 1.1;
  run.dangerPulse = 1;
  MB.Audio.sfx(source === 'trap' ? 'trap' : 'hurt');
  MB.Particles.spawn(run.player.x + 0.5, run.player.y + 0.5, 14, '#E56B65', 2, 0.8, 3);
  MB.logEvent(run, 'Stability -' + reduced + ' (' + source + ').');
  if (run.stability <= 0) {
    if (run.secondWind) {
      run.secondWind = false; run.stability = 1;
      MB.logEvent(run, 'Second Wind! You refuse to fall.');
      if (MB.UI) MB.UI.toast('Second Wind', 'You survive at 1 stability.', 'heart');
    } else {
      run.stability = 0;
      MB.finishRun(run, false, 'Your stability shattered in the ' + run.world.name + '.');
    }
  }
};
MB.checkPuzzleLimits = function (run) {
  if (run.mode !== 'puzzle' || run.finished) return;
  const ch = run.cfg.challenge;
  if (ch.kind === 'steps' && run.steps > ch.limit)
    MB.finishRun(run, false, 'Step limit exceeded (' + run.steps + '/' + ch.limit + '). The vault resets.');
  if (ch.kind === 'phase' && run.phaseShifts > ch.limit)
    MB.finishRun(run, false, 'Phase limit exceeded. The vault resets.');
};

/* ---------------- Items, scan, hints ---------------- */
MB.useItem = function (run, itemId) {
  const save = MB.G.save;
  const item = MB.itemById(itemId);
  if (!item || run.finished) return false;
  if (!save.items[itemId]) {
    if (MB.UI) MB.UI.toast('No ' + item.name + ' left', 'Craft more in the Workshop.', item.icon);
    MB.Audio.sfx('phaseDeny');
    return false;
  }
  const p = run.player;
  let used = true;
  switch (item.use) {
    case 'objective':
      run.compassUntil = run.time + 10; MB.updateObjective(run);
      MB.logEvent(run, 'Compass needle swings toward the objective.');
      break;
    case 'scan': MB.doScan(run, true); break;
    case 'vision': run.lanternUntil = run.time + 30; MB.updateFog(run);
      MB.logEvent(run, 'Lantern raised — vision widened.'); break;
    case 'marker': MB.placeMarker(run); break;
    case 'heal':
      if (run.stability >= run.maxStability) { used = false; break; }
      run.stability = Math.min(run.maxStability, run.stability + 40);
      MB.Audio.sfx('heal'); MB.logEvent(run, 'Repair Kit restored stability.');
      MB.Particles.spawn(p.x + 0.5, p.y + 0.5, 14, '#65C8A0', 1.5, 0.9, 3);
      break;
    case 'phase':
      run.phaseCooldown = 0; MB.logEvent(run, 'Phase Battery charged your shift.'); break;
    case 'freeze':
      run.freezeUntil = run.time + 12;
      MB.logEvent(run, 'Time Anchor froze the mechanisms.');
      MB.Particles.spawn(p.x + 0.5, p.y + 0.5, 24, '#BFE6FF', 2, 1, 3);
      break;
    case 'recall':
      p.x = run.checkpoint[0]; p.y = run.checkpoint[1];
      p.px = p.x; p.py = p.y; MB.updateFog(run);
      MB.Audio.sfx('portal'); MB.logEvent(run, 'Recall Stone returned you to the shrine.');
      break;
    case 'shield':
      run.shieldOn = true; MB.Audio.sfx('shield');
      MB.logEvent(run, 'Trap Shield armed.'); break;
    case 'reveal':
      MB.revealArea(run, p.x, p.y, 6); MB.Audio.sfx('scan');
      MB.logEvent(run, 'Map Fragment revealed the area.'); break;
    case 'lens': {
      const doors = Object.keys(run.maze.meta)
        .filter(k => run.maze.meta[k].type === MB.TILE.DOOR && !run.doorsOpen.has(k));
      doors.forEach(k => {
        const [x, y] = k.split(',').map(Number);
        run.explored[run.phase].add(k);
        MB.revealArea(run, x, y, 1);
      });
      MB.logEvent(run, 'Gate Lens: ' + doors.length + ' sealed gate(s) marked on your map.');
      if (MB.UI) MB.UI.toast('Gate Lens', doors.length + ' sealed gate(s) revealed with their sigils.', 'lens');
      break;
    }
    case 'spark':
      MB.doScan(run, true); run.phaseCooldown = 0;
      MB.Particles.spawn(p.x + 0.5, p.y + 0.5, 30, '#FFE9B0', 2.6, 1.1, 3.4);
      break;
    case 'bridge': {
      const tx = p.x + p.dir[0], ty = p.y + p.dir[1];
      if (run.maze.grid[ty] && (run.maze.grid[ty][tx] === MB.TILE.WALL || run.maze.grid[ty][tx] === MB.TILE.VOID)) {
        run.maze.grid[ty][tx] = MB.TILE.BRIDGE;
        run.maze.meta[tx + ',' + ty] = { type: MB.TILE.BRIDGE, link: 'rune-bridge', alwaysOn: true };
        run.bridgesOn.add('rune-bridge');
        MB.Particles.spawn(tx + 0.5, ty + 0.5, 20, '#58D6D0', 1.8, 0.9, 3);
        MB.logEvent(run, 'Bridge Rune opened a crossing.');
      } else used = false;
      break;
    }
    case 'luck':
      run.luckNext = true;
      MB.logEvent(run, 'Lucky Charm glows — the next chest pays double.');
      break;
    case 'iceboots':
      run.iceBootsUntil = run.time + 45;
      MB.logEvent(run, 'Frost Boots grip the ice for 45s.');
      break;
    case 'cloak':
      run.cloakUntil = run.time + 45;
      MB.logEvent(run, 'Ember Cloak lets you wade deep water for 45s.');
      break;
    case 'beacon': {
      let best = null;
      Object.keys(run.maze.meta).forEach(k => {
        if (run.maze.meta[k].type === MB.TILE.PORTAL && run.explored[run.phase].has(k)) best = k;
      });
      if (best) {
        const [bx, by] = best.split(',').map(Number);
        p.x = bx; p.y = by; p.px = bx; p.py = by;
        MB.updateFog(run); MB.Audio.sfx('portal');
        MB.logEvent(run, 'Portal Beacon pulled you to a discovered portal.');
      } else used = false;
      break;
    }
    case 'thread': {
      const other = run.explored[1 - run.phase];
      other.forEach(k => run.explored[run.phase].add(k));
      MB.Audio.sfx('scan');
      MB.logEvent(run, 'Echo Thread wove the other realm\'s map into yours.');
      break;
    }
    default: used = false;
  }
  if (!used) {
    if (MB.UI) MB.UI.toast('Cannot use ' + item.name + ' now', item.desc, item.icon);
    return false;
  }
  save.items[itemId]--;
  run.itemsUsed++; save.stats.itemsUsed++;
  MB.Audio.sfx('item');
  if (MB.UI) MB.UI.refreshHud();
  MB.storeSave();
  return true;
};
MB.placeMarker = function (run) {
  const save = MB.G.save;
  const max = 6 + 3 * MB.talentRank(save, 'Marker Satchel');
  const labels = ['◆', '▲', '●', '✦', '⬟', '⬢'];
  const colors = ['#E8C98A', '#E56B65', '#58D6D0', '#9C7CFF', '#65C8A0', '#FF8FA3'];
  const i = run.markers.length % labels.length;
  const existing = run.markers.findIndex(m => m.x === run.player.x && m.y === run.player.y);
  if (existing >= 0) {
    run.markers.splice(existing, 1);
    MB.logEvent(run, 'Marker removed.');
  } else {
    if (run.markers.length >= max) run.markers.shift();
    run.markers.push({ x: run.player.x, y: run.player.y, label: labels[i], color: colors[i] });
    MB.logEvent(run, 'Marker placed.');
  }
  MB.Audio.sfx('marker');
};
MB.doScan = function (run, free) {
  if (!free && run.scanCooldown > run.time) {
    if (MB.UI) MB.UI.toast('Scan recharging', 'The echo needs a moment to settle.', 'scan');
    return false;
  }
  run.scanUntil = run.time + 1.1;
  run.scanCooldown = run.time + Math.max(2.5, 7 * (1 - 0.2 * MB.talentRank(MB.G.save, 'Quick Echo')));
  const p = run.player;
  let found = 0;
  for (let y = Math.max(0, p.y - run.scanRadius); y <= Math.min(run.maze.h - 1, p.y + run.scanRadius); y++)
    for (let x = Math.max(0, p.x - run.scanRadius); x <= Math.min(run.maze.w - 1, p.x + run.scanRadius); x++) {
      if (Math.hypot(x - p.x, y - p.y) > run.scanRadius) continue;
      const t = run.maze.grid[y][x];
      if (t === MB.TILE.SECRET || t === MB.TILE.RUNE || t === MB.TILE.CHEST || t === MB.TILE.ALTAR) {
        run.explored[run.phase].add(x + ',' + y); found++;
      }
    }
  run.enemies.forEach(e => {
    if (e.def.role === 'mimic' && Math.hypot(e.x - p.x, e.y - p.y) <= run.scanRadius) e.revealed = true;
  });
  MB.Audio.sfx('scan');
  MB.logEvent(run, 'Scan complete: ' + found + ' point(s) of interest revealed.');
  return true;
};
MB.useHint = function (run) {
  const save = MB.G.save;
  if (run.cfg.noHints || !save.settings.hints) {
    if (MB.UI) MB.UI.toast('Hints disabled', 'This challenge forbids hints.', 'eye');
    return;
  }
  run.hintsUsed++; save.stats.hintsUsed++;
  const grade = Math.min(3, run.hintsUsed);
  MB.updateObjective(run);
  const target = run.objectivePos;
  const dx = target[0] - run.player.x, dy = target[1] - run.player.y;
  const compass = ['east','south-east','south','south-west','west','north-west','north','north-east'];
  const dirName = compass[Math.round(((Math.atan2(dy, dx) * 180 / Math.PI) + 360) % 360 / 45) % 8];
  MB.Audio.sfx('hint');
  if (grade === 1) {
    run.compassUntil = run.time + 8;
    if (MB.UI) MB.UI.toast('Hint I — direction', 'Your objective lies to the ' + dirName + '.', 'compass');
    MB.logEvent(run, 'Hint: objective to the ' + dirName + '.');
  } else {
    const st = MB.liveState(run); st.exitOpen = true;
    const route = MB.findRoute(run.maze, [run.player.x, run.player.y], target, st);
    if (route && route.length > 1) {
      run.hintPath = grade === 2 ? route.slice(0, Math.min(9, route.length)) : route;
      run.hintUntil = run.time + 14;
      if (MB.UI) MB.UI.toast(grade === 2 ? 'Hint II — next fork' : 'Hint III — legal route',
        grade === 2 ? 'Follow the cyan thread to the next decision point.'
                    : 'The full legal route is drawn. It honours keys, phase and gates.', 'trail');
      MB.logEvent(run, 'Hint route drawn (' + run.hintPath.length + ' tiles).');
    } else {
      run.compassUntil = run.time + 8;
      if (MB.UI) MB.UI.toast('Hint — direction', 'No direct legal route yet: a mechanism stands between. Objective: ' + dirName + '.', 'compass');
    }
  }
  if (MB.UI) MB.UI.refreshHud();
};

/* ---------------- Enemy AI: ten behaviour states ---------------- */
MB.enemyTick = function (run, dt) {
  const p = run.player;
  run.enemies.forEach(function (e) {
    e.stateTime += dt;
    if (e.stun > 0) { e.stun -= dt; e.state = 'stunned'; return; }
    const dist = Math.hypot(e.x - p.x, e.y - p.y);
    const phaseVisible = e.def.id !== 'ink-wraith' || run.phase === 1;
    const canSee = phaseVisible && dist <= e.def.sight &&
      MB.hasLineOfSight(run.maze, Math.round(e.x), Math.round(e.y), p.x, p.y, run.phase);
    const prevState = e.state;
    if (e.def.role === 'mimic' && !e.revealed && dist > 2.2) { e.state = 'idle'; return; }
    if (e.def.role === 'mimic' && dist <= 2.2 && !e.revealed) {
      e.revealed = true; e.state = 'alert';
      MB.Audio.sfx('alert');
      MB.logEvent(run, 'The chest was an Echo Mimic!');
      if (MB.UI) MB.UI.toast('Echo Mimic!', 'That chest has teeth. Run or outmanoeuvre it.', 'chest');
    }
    if (canSee) {
      e.lastSeen = [p.x, p.y];
      if (e.def.role === 'watcher') {
        e.state = 'alert';
        run.enemies.forEach(other => {
          if (other !== e && other.state !== 'chase' &&
              Math.hypot(other.x - e.x, other.y - e.y) < 9) {
            other.state = 'search'; other.lastSeen = [p.x, p.y];
          }
        });
        if (prevState !== 'alert') { MB.Audio.sfx('alert'); MB.logEvent(run, e.def.name + ' spotted you and raised the alarm.'); }
      } else if (dist <= e.def.sight * 0.62) {
        if (e.state !== 'chase') { MB.Audio.sfx('alert'); }
        e.state = 'chase';
      } else {
        e.state = 'observe';
      }
    } else if (e.state === 'chase' || e.state === 'observe' || e.state === 'alert') {
      e.state = 'search'; e.stateTime = 0;
    } else if (e.state === 'search' && e.stateTime > 6) {
      e.state = 'return';
    }
    // phase sentinel follows your realm
    if (e.def.id === 'phase-sentinel' && e.state === 'chase') e.phaseFollow = run.phase;
    // movement target by state
    let target = null;
    if (e.state === 'chase' || e.state === 'search') target = e.lastSeen;
    else if (e.state === 'return') target = e.home;
    else if (e.def.role === 'patrol' || e.def.role === 'sweeper' || e.def.role === 'blocker') {
      e.state = e.state === 'idle' ? 'patrol' : e.state;
      target = e.patrol[e.patrolIdx % e.patrol.length];
      if (Math.round(e.x) === target[0] && Math.round(e.y) === target[1])
        e.patrolIdx++;
    } else if (e.state === 'idle') e.state = 'patrol';
    if (e.def.role === 'guard' || e.def.role === 'watcher') target = null;
    if (target && e.def.speed > 0) {
      e.moveAcc = (e.moveAcc || 0) + dt * e.def.speed *
        (e.state === 'chase' ? 1.55 : 1) * (run.cfg.difficulty.id === 'nightmare' ? 1.2 : 1);
      while (e.moveAcc >= 0.5) {
        e.moveAcc -= 0.5;
        const st = MB.liveState(run); st.exitOpen = true;
        const route = MB.findRoute(run.maze, [Math.round(e.x), Math.round(e.y)], target, st);
        if (route && route.length > 1) {
          e.x = route[1][0]; e.y = route[1][1];
        } else break;
      }
    }
    if (e.def.id === 'fracture-wraith' && e.state === 'search' && e.lastSeen &&
        Math.hypot(e.x - e.lastSeen[0], e.y - e.lastSeen[1]) > 5 && !e.fractureCd) {
      e.fractureCd = 5;
      e.x = e.lastSeen[0]; e.y = e.lastSeen[1];
      MB.Particles.spawn(e.x + 0.5, e.y + 0.5, 16, '#FF8FA3', 2, 0.8, 3);
      MB.logEvent(run, 'The Fracture Wraith folded space toward you.');
    }
    if (e.fractureCd) e.fractureCd = Math.max(0, e.fractureCd - dt);
    // trap / phase interaction: mechanism-affected state
    const tileHere = run.maze.grid[Math.round(e.y)][Math.round(e.x)];
    if (tileHere === MB.TILE.TRAP) {
      const meta = run.maze.meta[Math.round(e.x) + ',' + Math.round(e.y)] || {};
      if (run.trapPhase(meta) === 2 && e.state !== 'stunned') {
        e.stun = 2.4; e.state = 'stunned';
        MB.logEvent(run, e.def.name + ' was caught by its own trap.');
      }
    }
    // contact
    if (Math.round(e.x) === p.x && Math.round(e.y) === p.y && run.invuln <= 0) {
      if (e.def.id === 'ink-wraith' && run.phase === 0) return;
      MB.damagePlayer(run, 14, e.def.name);
      if (MB.talentRank(MB.G.save, 'Unbroken') === 0) {
        const back = run.route[Math.max(0, run.route.length - 3)] || run.checkpoint;
        p.x = back[0]; p.y = back[1]; p.px = back[0]; p.py = back[1];
        MB.updateFog(run);
      }
      e.state = 'return'; e.lastSeen = null;
    }
  });
  // critters wander harmlessly
  run.critters.forEach(function (c) {
    c.timer -= dt;
    if (c.timer <= 0) {
      c.timer = 2 + Math.random() * 3;
      const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
      const d = dirs[Math.floor(Math.random() * 4)];
      const nx = Math.round(c.x) + d[0], ny = Math.round(c.y) + d[1];
      if (run.maze.grid[ny] && run.maze.grid[ny][nx] !== MB.TILE.WALL) { c.tx = nx; c.ty = ny; }
    }
    c.x += (c.tx - c.x) * Math.min(1, dt * 1.6);
    c.y += (c.ty - c.y) * Math.min(1, dt * 1.6);
  });
};

/* ---------------- Main update ---------------- */
MB.updateRun = function (run, dt) {
  if (run.finished || MB.G.paused) return;
  const save = MB.G.save;
  run.time += dt;
  save.stats.playSeconds += dt;
  run.phaseCooldown = Math.max(0, run.phaseCooldown - dt);
  run.phaseAnim = Math.max(0, run.phaseAnim - dt * 1.8);
  run.invuln = Math.max(0, run.invuln - dt);
  run.dangerPulse = Math.max(0, run.dangerPulse - dt * 1.6);
  run.portalCooldown = Math.max(0, (run.portalCooldown || 0) - dt);
  if (run.hintUntil && run.time > run.hintUntil) run.hintPath = null;
  // smooth player interpolation
  const p = run.player;
  const speed = 9 * save.settings.moveSpeed * (run.boons.indexOf('boon-swift') >= 0 ? 1.15 : 1);
  p.px += (p.x - p.px) * Math.min(1, dt * speed);
  p.py += (p.y - p.py) * Math.min(1, dt * speed);
  if (Math.hypot(p.x - p.px, p.y - p.py) > 0.04) p.walk += dt * 2.4;
  // camera
  const canvas = document.getElementById('maze-canvas');
  if (canvas) {
    run.tileSize = Math.max(30, Math.min(64, Math.min(canvas.width, canvas.height) / 12.2)) * run.zoom;
    const viewW = canvas.width / run.tileSize, viewH = canvas.height / run.tileSize;
    const targetX = save.settings.cameraFollow ? p.px + 0.5 - viewW / 2 : run.cam.x;
    const targetY = save.settings.cameraFollow ? p.py + 0.5 - viewH / 2 : run.cam.y;
    run.cam.x += (targetX - run.cam.x) * Math.min(1, dt * 6);
    run.cam.y += (targetY - run.cam.y) * Math.min(1, dt * 6);
    run.cam.x = Math.max(-1.5, Math.min(run.maze.w - viewW + 1.5, run.cam.x));
    run.cam.y = Math.max(-1.5, Math.min(run.maze.h - viewH + 1.5, run.cam.y));
    if (run.maze.w < viewW) run.cam.x = (run.maze.w - viewW) / 2;
    if (run.maze.h < viewH) run.cam.y = (run.maze.h - viewH) / 2;
  }
  // held-key movement + click path
  MB.G.moveCooldown -= dt;
  const interval = 0.19 / save.settings.moveSpeed /
    (run.boons.indexOf('boon-swift') >= 0 ? 1.15 : 1);
  if (MB.G.moveCooldown <= 0) {
    const k = MB.G.keysDown;
    const bind = save.settings.keys;
    let moved = false;
    if (k[bind.up] || k.ArrowUp) moved = MB.tryMove(run, 0, -1);
    else if (k[bind.down] || k.ArrowDown) moved = MB.tryMove(run, 0, 1);
    else if (k[bind.left] || k.ArrowLeft) moved = MB.tryMove(run, -1, 0);
    else if (k[bind.right] || k.ArrowRight) moved = MB.tryMove(run, 1, 0);
    else if (MB.G.pathQueue.length) {
      const next = MB.G.pathQueue[0];
      const dx = next[0] - p.x, dy = next[1] - p.y;
      if (Math.abs(dx) + Math.abs(dy) === 1) {
        moved = MB.tryMove(run, dx, dy);
        if (moved) MB.G.pathQueue.shift(); else MB.G.pathQueue = [];
      } else MB.G.pathQueue = [];
    }
    if (moved) MB.G.moveCooldown = interval;
    else if (Object.keys(k).length) MB.G.moveCooldown = 0.09;
  }
  // trap standing damage
  const tileHere = run.maze.grid[p.y][p.x];
  if (tileHere === MB.TILE.TRAP) {
    const meta = run.maze.meta[p.x + ',' + p.y] || {};
    if (run.trapPhase(meta) === 2) MB.damagePlayer(run, 16, 'trap');
    else if (run.trapPhase(meta) === 1 && !run.trapWarned) {
      run.trapWarned = true; MB.Audio.sfx('trapWarn');
    }
  } else run.trapWarned = false;
  MB.enemyTick(run, dt);
  // survival collapse
  if (run.cfg.survival) {
    run.collapseTimer -= dt;
    if (run.collapseTimer <= 0) {
      run.collapseTimer = Math.max(1.6, 4.2 - run.time / 90);
      const rng = Math.random;
      for (let i = 0; i < 3; i++) {
        const x = 1 + Math.floor(rng() * (run.maze.w - 2));
        const y = 1 + Math.floor(rng() * (run.maze.h - 2));
        const k = x + ',' + y;
        if (run.maze.grid[y][x] === MB.TILE.WALL || run.collapsed.has(k)) continue;
        if (Math.hypot(x - p.x, y - p.y) < 4) continue;
        if ((x === run.maze.exit[0] && y === run.maze.exit[1])) continue;
        if (run.unstable.has(k)) {
          run.unstable.delete(k); run.collapsed.add(k);
          MB.Particles.spawn(x + 0.5, y + 0.5, 10, '#E56B65', 1.6, 0.8, 3);
        } else run.unstable.add(k);
      }
      if (run.unstable.has(p.x + ',' + p.y))
        MB.logEvent(run, 'The ground beneath you is losing stability — move!');
    }
    if (run.collapsed.has(p.x + ',' + p.y)) {
      MB.damagePlayer(run, 20, 'collapse');
      p.x = run.checkpoint[0]; p.y = run.checkpoint[1]; p.px = p.x; p.py = p.y;
      MB.updateFog(run);
    }
    run.stability -= dt * 0.55;
    if (run.stability <= 0 && !run.finished)
      MB.finishRun(run, false, 'The collapsing maze claimed your stability.');
  }
  if (run.cfg.timeLimit && run.time > run.cfg.timeLimit && !run.finished)
    MB.finishRun(run, false, 'Time expired.');
  if (run.cfg.challenge && run.cfg.challenge.kind === 'gold' && !run.finished) {
    // checked at exit in finishRun
  }
  run.score = MB.liveScore(run);
  MB.Particles.update(dt);
  MB.G.hudTimer -= dt;
  if (MB.G.hudTimer <= 0) {
    MB.G.hudTimer = 0.12;
    if (MB.UI) MB.UI.refreshHud();
  }
};
MB.liveScore = function (run) {
  const exploreBonus = Math.round((run.explorePct || 0) * 6);
  const timeBonus = Math.max(0, 900 - Math.floor(run.time) * 2);
  const routeBonus = Math.max(0, 600 - Math.max(0, run.steps - run.maze.parSteps) * 3);
  return Math.max(0, 1000 + exploreBonus + timeBonus + routeBonus +
    run.secretsFound * 220 + run.chestsCount * 90 + run.gold * 2 -
    run.hintsUsed * 90 - run.damageTaken * 3 - run.bumps * 2);
};

/* ---------------- Settlement ---------------- */
MB.finishRun = function (run, won, reason) {
  if (run.finished) return;
  // puzzle gold rule: must collect every coin before escaping
  if (won && run.cfg.challenge && run.cfg.challenge.kind === 'gold' &&
      run.coinsTaken.size < run.maze.coins.length) {
    won = false;
    reason = 'You escaped with ' + run.coinsTaken.size + '/' + run.maze.coins.length +
      ' coins. The vault demands every one.';
  }
  run.finished = true;
  const save = MB.G.save;
  const cfg = run.cfg;
  const result = { won: won, reason: reason || '', mode: run.mode, title: run.title,
    time: Math.floor(run.time), steps: run.steps, explore: run.explorePct || 0,
    score: MB.liveScore(run), gold: run.gold, crystals: run.crystals,
    hints: run.hintsUsed, damage: run.damageTaken, secrets: run.secretsFound,
    chests: run.chestsCount, phaseShifts: run.phaseShifts, route: run.route.slice(),
    stars: 0, xp: 0, newRecord: false, medal: null, unlocks: [] };
  if (won) {
    save.stats.escapes++;
    MB.questProgress('escapes', 1);
    if (run.hintsUsed === 0) save.stats.noHintWins++;
    if (run.damageTaken === 0) { save.stats.flawlessWins++; MB.questProgress('flawless', 1); }
    if (run.time <= 240) MB.questProgress('swift', 1);
    save.stats.bestExplore = Math.max(save.stats.bestExplore, result.explore);
    if (!save.stats.bestTime || result.time < save.stats.bestTime) save.stats.bestTime = result.time;
    if (result.score > save.stats.bestScore) { save.stats.bestScore = result.score; result.newRecord = true; }
    const rewardMul = cfg.difficulty.rewardMul *
      (1 + 0.25 * (MB.talentRank(save, 'Quest Ledger') ? 1 : 0));
    result.gold = Math.round((run.gold + 40) * rewardMul);
    result.crystals = run.crystals + (run.secretsFound ? 1 : 0);
    result.xp = Math.round(40 + result.explore * 0.6 + run.secretsFound * 18);
    save.resources.gold += result.gold;
    save.resources.crystals += result.crystals;
    MB.gainXp(result.xp);
    MB.Audio.sfx('victory');
    MB.Particles.spawn(run.player.x + 0.5, run.player.y + 0.5, 60, '#FFE9B0', 3, 1.5, 3.6);
    if (cfg.level) {
      const lv = cfg.level;
      const optionalDone = MB.optionalDone(run, lv);
      const parDone = result.time <= lv.parTime || run.steps <= lv.parSteps;
      result.stars = 1 + (optionalDone ? 1 : 0) + (parDone ? 1 : 0);
      result.optionalDone = optionalDone; result.parDone = parDone;
      const prev = save.levels[lv.id] || { stars: 0 };
      const firstClear = !prev.stars;
      save.levels[lv.id] = {
        stars: Math.max(prev.stars || 0, result.stars),
        bestTime: prev.bestTime ? Math.min(prev.bestTime, result.time) : result.time,
        bestSteps: prev.bestSteps ? Math.min(prev.bestSteps, run.steps) : run.steps,
        bestScore: Math.max(prev.bestScore || 0, result.score)
      };
      if (lv.index === 5 && firstClear) {
        save.resources.shards = Math.min(MB.WORLDS.length, (save.resources.shards || 0) + 1);
        result.unlocks.push('Atlas Shard recovered (' + save.resources.shards + '/' + MB.WORLDS.length + ')');
        const nextWorld = MB.WORLDS[MB.WORLDS.findIndex(w => w.id === lv.world) + 1];
        if (nextWorld) result.unlocks.push(nextWorld.name + ' unlocked');
        if (lv.world === 'nexus') result.ending = true;
      }
      if (firstClear) result.unlocks.push('Talent point +1');
      if (firstClear) save.talentPoints++;
    }
    if (run.mode === 'endless') {
      save.stats.bestEndless = Math.max(save.stats.bestEndless, cfg.floor);
      save.endlessBest = save.stats.bestEndless;
      MB.questProgress('endless', cfg.floor);
      result.nextFloor = cfg.floor + 1;
    }
    if (run.mode === 'trials') {
      const tr = cfg.trial;
      result.medal = result.time <= tr.gold ? 'Gold' : result.time <= tr.silver ? 'Silver'
        : result.time <= tr.bronze ? 'Bronze' : null;
      if (result.medal === 'Gold') save.stats.trialGold++;
      const prev = save.trials[tr.id];
      if (!prev || result.time < prev.bestTime) {
        save.trials[tr.id] = { bestTime: result.time, bestSteps: run.steps,
          medal: result.medal, route: run.route.slice(0, 400) };
        result.newRecord = true;
      }
    }
    if (run.mode === 'daily') {
      const already = save.dailyHistory[cfg.dateKey];
      if (!already || result.score > already.score) {
        save.dailyHistory[cfg.dateKey] = { score: result.score, time: result.time, steps: run.steps };
      }
      if (!already) {
        save.stats.dailyDone++;
        const yesterday = new Date(Date.now() - 86400000);
        const yKey = yesterday.getFullYear() + '-' + String(yesterday.getMonth() + 1).padStart(2, '0') +
          '-' + String(yesterday.getDate()).padStart(2, '0');
        save.stats.dailyStreak = save.stats.lastDaily === yKey ? save.stats.dailyStreak + 1 : 1;
        save.stats.lastDaily = cfg.dateKey;
        result.unlocks.push('Daily reward claimed · streak ' + save.stats.dailyStreak);
      } else {
        result.gold = Math.round(result.gold / 2);
        result.unlocks.push('Daily reward already claimed today — practice rewards halved');
      }
    }
    if (run.mode === 'puzzle') save.stats.puzzleDone++;
    if (run.mode === 'survival') save.stats.survivalDone++;
    if (run.mode === 'custom') save.stats.customDone++;
  } else {
    save.stats.deaths++;
    MB.Audio.sfx('defeat');
    // partial rewards: keep half the gold found, endless keeps progress credit
    result.gold = Math.floor(run.gold / 2);
    save.resources.gold += result.gold;
    result.xp = Math.round(12 + (result.explore || 0) * 0.3);
    MB.gainXp(result.xp);
    if (run.mode === 'endless')
      save.stats.bestEndless = Math.max(save.stats.bestEndless, cfg.floor - 1);
  }
  save.history.unshift({ mode: run.mode, title: run.title, won: won, time: result.time,
    steps: run.steps, score: result.score, explore: result.explore, at: Date.now(),
    seed: cfg.seed, world: run.world.id, difficulty: cfg.difficulty.id });
  save.history = save.history.slice(0, 60);
  save.runSnapshot = null;
  MB.checkAchievements();
  MB.ensureQuests();
  MB.storeSave();
  run.result = result;
  if (MB.UI) MB.UI.settlement(result);
};
MB.optionalDone = function (run, lv) {
  const text = lv.optional;
  if (text.indexOf('without using a hint') >= 0) return run.hintsUsed === 0;
  if (text.indexOf('hidden chamber') >= 0) return run.secretsFound > 0;
  if (text.indexOf('70%') >= 0) return (run.explorePct || 0) >= 70;
  if (text.indexOf('every chest') >= 0) return run.chestsCount >= 3;
  if (text.indexOf('no damage') >= 0) return run.damageTaken === 0;
  if (text.indexOf('par time') >= 0) return run.time <= lv.parTime;
  if (text.indexOf('25 ancient gold') >= 0) return run.gold >= 25;
  if (text.indexOf('Phase Shift at most') >= 0) return run.phaseShifts <= 6;
  if (text.indexOf('secret wall') >= 0) return run.secretsOpen.size > 0;
  if (text.indexOf('90% stability') >= 0) return run.stability >= run.maxStability * 0.9;
  return false;
};

/* ---------------- Run snapshot (continue after reload) ---------------- */
MB.snapshotRun = function () {
  const run = MB.G.run;
  if (!run || run.finished || !MB.G.save.settings.autosave) return;
  const arr = s => Array.from(s);
  MB.G.save.runSnapshot = {
    mode: run.mode, cfg: { levelId: run.cfg.level && run.cfg.level.id,
      floor: run.cfg.floor, runSeed: run.cfg.runSeed, boons: run.boons,
      trialId: run.cfg.trial && run.cfg.trial.id,
      challengeId: run.cfg.challenge && run.cfg.challenge.id, custom: run.cfg.custom,
      difficulty: run.cfg.difficulty.id },
    player: [run.player.x, run.player.y], phase: run.phase,
    explored: [arr(run.explored[0]), arr(run.explored[1])],
    doorsOpen: arr(run.doorsOpen), gatesOpen: arr(run.gatesOpen),
    bridgesOn: arr(run.bridgesOn), runesLit: arr(run.runesLit),
    platesLit: arr(run.platesLit), secretsOpen: arr(run.secretsOpen),
    chestsOpen: arr(run.chestsOpen), altarsTaken: arr(run.altarsTaken),
    coinsTaken: arr(run.coinsTaken), keysTaken: arr(run.keysTaken),
    broken: arr(run.broken), keysHeld: run.keysHeld, checkpoint: run.checkpoint,
    stability: run.stability, time: run.time, steps: run.steps, gold: run.gold,
    hintsUsed: run.hintsUsed, damageTaken: run.damageTaken,
    secretsFound: run.secretsFound, markers: run.markers, route: run.route.slice(-300)
  };
  MB.storeSave();
};
MB.restoreSnapshot = function () {
  const snap = MB.G.save.runSnapshot;
  if (!snap) return false;
  const run = MB.startRun(snap.mode, snap.cfg);
  const set = a => new Set(a || []);
  run.player.x = snap.player[0]; run.player.y = snap.player[1];
  run.player.px = snap.player[0]; run.player.py = snap.player[1];
  run.phase = snap.phase || 0;
  run.explored = [set(snap.explored[0]), set(snap.explored[1])];
  run.doorsOpen = set(snap.doorsOpen); run.gatesOpen = set(snap.gatesOpen);
  run.bridgesOn = set(snap.bridgesOn); run.runesLit = set(snap.runesLit);
  run.platesLit = set(snap.platesLit); run.secretsOpen = set(snap.secretsOpen);
  run.chestsOpen = set(snap.chestsOpen); run.altarsTaken = set(snap.altarsTaken);
  run.coinsTaken = set(snap.coinsTaken); run.keysTaken = set(snap.keysTaken);
  run.broken = set(snap.broken); run.keysHeld = snap.keysHeld || {};
  run.checkpoint = snap.checkpoint || run.checkpoint;
  run.stability = snap.stability; run.time = snap.time || 0;
  run.steps = snap.steps || 0; run.gold = snap.gold || 0;
  run.hintsUsed = snap.hintsUsed || 0; run.damageTaken = snap.damageTaken || 0;
  run.secretsFound = snap.secretsFound || 0; run.markers = snap.markers || [];
  run.route = snap.route || run.route;
  MB.updateFog(run); MB.updateObjective(run);
  MB.logEvent(run, 'Expedition restored from autosave.');
  return true;
};
MB.formatTime = function (seconds) {
  seconds = Math.max(0, Math.floor(seconds));
  const m = Math.floor(seconds / 60), s = seconds % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
};
