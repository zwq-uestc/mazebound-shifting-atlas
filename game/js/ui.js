/* MAZEBOUND — screens, lobby, HUD, modals, input and the main loop.
   Every nav entry opens a real, working screen; there are no dead buttons. */
'use strict';
MB.UI = (function () {
  const $ = sel => document.querySelector(sel);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g,
    c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const icon = (name, color, size) => MB.Icon(name, color, size || 19);
  let currentScreen = 'lobby';
  let screenOpts = {};
  let modalStack = [];

  const NAV = [
    ['Adventure', [
      ['lobby', 'Observatory', 'atlas'], ['continue', 'Continue Expedition', 'play'],
      ['campaign', 'Campaign', 'door'], ['atlas', 'World Atlas', 'map'],
      ['mode-endless', 'Endless Labyrinth', 'spiral'], ['mode-trials', 'Time Trials', 'hourglass'],
      ['mode-daily', 'Daily Expedition', 'sun'], ['mode-puzzle', 'Puzzle Vault', 'rune'],
      ['mode-survival', 'Survival', 'flame'], ['mode-custom', 'Custom Maze', 'compass']
    ]],
    ['Progression', [
      ['character', 'Character', 'user'], ['talents', 'Talent Tree', 'talent'],
      ['relics', 'Relic Collection', 'gem'], ['workshop', 'Workshop & Bag', 'hammer'],
      ['achievements', 'Achievements', 'trophy']
    ]],
    ['Archive', [
      ['codex', 'World Codex', 'book'], ['stats', 'Statistics', 'chart'],
      ['records', 'Local Records', 'list'], ['settings', 'Settings', 'settings']
    ]]
  ];

  const ZH = { 'Observatory':'观星台', 'Continue Expedition':'继续探险', 'Campaign':'战役',
    'World Atlas':'世界星图', 'Endless Labyrinth':'无尽迷宫', 'Time Trials':'计时挑战',
    'Daily Expedition':'每日探险', 'Puzzle Vault':'谜题宝库', 'Survival':'生存模式',
    'Custom Maze':'自定义迷宫', 'Character':'角色', 'Talent Tree':'天赋树',
    'Relic Collection':'遗物收藏', 'Workshop & Bag':'工坊与背包', 'Achievements':'成就',
    'World Codex':'世界图鉴', 'Statistics':'统计', 'Local Records':'本地纪录',
    'Settings':'设置', 'Adventure':'冒险', 'Progression':'成长', 'Archive':'档案',
    'BEGIN EXPEDITION':'开始探险', 'Continue':'继续', 'Quick Play':'快速开始',
    'Random Maze':'随机迷宫', 'Objective':'目标', 'Mechanism State':'机关状态',
    'Backpack':'背包', 'Expedition Log':'探险日志', 'Exploration':'探索',
    'World Law':'世界法则', 'Guardians Here':'此地守护者', 'Wildlife':'野生小动物',
    'Phase Shift':'相位切换', 'Interact':'互动', 'Scan':'扫描', 'Hint':'提示',
    'Marker':'标记', 'Map':'地图', 'Live Map':'实时地图' };
  function L(text) {
    return (MB.G.save.settings.lang === 'zh' && ZH[text]) ? ZH[text] : text;
  }
  function renderNav() {
    const save = MB.G.save;
    const badges = {
      relics: Object.keys(save.relics).length + '/' + MB.RELICS.length,
      achievements: Object.keys(save.achievements).length + '/' + MB.ACHIEVEMENTS.length,
      campaign: MB.totalStars(save) + '★'
    };
    $('#sidenav').innerHTML = NAV.map(function (group) {
      return '<div class="nav-group">' + L(group[0]) + '</div>' + group[1].map(function (item) {
        const active = currentScreen === item[0] ||
          (item[0] === 'campaign' && currentScreen === 'levels') ||
          (item[0] === 'lobby' && currentScreen === 'game');
        return '<button class="nav-item' + (active ? ' active' : '') + '" data-action="nav" data-screen="' +
          item[0] + '">' + icon(item[2]) + '<span>' + L(item[1]) + '</span>' +
          (badges[item[0]] ? '<em class="nav-badge">' + badges[item[0]] + '</em>' : '') + '</button>';
      }).join('');
    }).join('') +
    '<div class="nav-foot">' +
      '<div class="nav-foot-title">' + icon('atlas', '#E8C98A', 14) + ' Eight Worlds</div>' +
      '<div class="nav-worlds">' + MB.WORLDS.map(function (w) {
        const done = MB.LEVELS.filter(l => l.world === w.id &&
          save.levels[l.id] && save.levels[l.id].stars > 0).length;
        return '<button class="nav-world" data-action="world" data-id="' + w.id +
          '" title="' + esc(w.name) + '" style="color:' + w.accent + ';border-color:' + w.accent + '">' +
          icon(MB.worldUnlocked(save, w.id) ? 'door' : 'lock', w.accent, 13) +
          '<span>' + esc(w.name.replace('The ', '').split(' ')[0]) + '</span><b>' + done + '/6</b></button>';
      }).join('') + '</div>' +
      '<div class="nav-foot-stats">' +
        '<span style="color:#FFD166">' + icon('star', '#FFD166', 13) + MB.totalStars(save) + '</span>' +
        '<span style="color:#FF8FA3">' + icon('gem', '#FF8FA3', 13) +
          Object.keys(save.relics).length + '/' + MB.RELICS.length + '</span>' +
        '<span style="color:#58D6D0">' + icon('trophy', '#58D6D0', 13) +
          Object.keys(save.achievements).length + '/' + MB.ACHIEVEMENTS.length + '</span>' +
        '<span style="color:#7BC47F">' + icon('atlas', '#7BC47F', 13) +
          save.resources.shards + '/' + MB.WORLDS.length + '</span>' +
      '</div>' +
    '</div>';
  }
  function refreshTop() {
    const save = MB.G.save;
    const ti = $('#top-icons');
    if (ti && !ti.dataset.done) {
      ti.dataset.done = '1';
      ti.innerHTML = [['door','#7BC47F'],['key','#E8C98A'],['chest','#FF9A5C'],['rune','#9C7CFF'],
        ['portal','#58D6D0'],['gem','#FF8FA3'],['trap','#E56B65'],['phase','#B8A2FF'],
        ['coin','#FFD166'],['eye','#7BC47F'],['shield','#58A6D6'],['compass','#7BC47F'],
        ['lantern','#FFD166'],['map','#58D6D0'],['star','#FFE9B0'],['heart','#FF8FA3'],
        ['snow','#BFEFFF'],['wave','#58A6D6'],['block','#C9A86A'],['rotate','#9C7CFF'],
        ['bag','#FF9A5C'],['trophy','#FFD166'],['atlas','#E8C98A'],['spark','#FF8FA3']]
        .map(function (l) { return '<span>' + icon(l[0], l[1], 18) + '</span>'; }).join('');
    }
    $('#profile-name').textContent = save.name;
    $('#profile-level').textContent = 'Explorer Lv.' + save.level + ' · ' +
      MB.totalStars(save) + '★ · ' + Object.keys(save.relics).length + ' relics';
    $('#xp-fill').style.width = Math.min(100, save.xp / (save.level * 120) * 100) + '%';
    $('#res-shards').textContent = save.resources.shards;
    $('#res-gold').textContent = save.resources.gold;
    $('#res-crystals').textContent = save.resources.crystals;
    const badge = $('#notify-badge');
    badge.hidden = !save.notifications.length;
    badge.textContent = Math.min(9, save.notifications.length);
    $('#music-btn').classList.toggle('off', save.settings.muted || save.settings.music === 0);
    const avatar = $('#top-avatar');
    if (avatar) MB.RenderPortrait(avatar, MB.skinById(save.skin), performance.now() / 1000);
  }
  function pulseResources() {
    document.querySelectorAll('.resource').forEach(el => {
      el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
    });
  }

  function show(screen, opts) {
    opts = opts || {};
    if (screen === 'continue') {
      if (MB.G.save.runSnapshot && MB.restoreSnapshot()) { enterGame(); return; }
      toast('No expedition in progress', 'Start from the Observatory — your autosave will appear here.', 'play');
      screen = 'lobby';
    }
    if (screen === 'atlas') screen = 'campaign';
    currentScreen = screen; screenOpts = opts;
    MB.G.screen = screen;
    renderNav(); refreshTop();
    const el = $('#screen');
    const renderers = {
      lobby: renderLobby, campaign: renderCampaign, levels: renderLevels,
      'mode-endless': () => renderModeIntro('endless'),
      'mode-trials': renderTrials, 'mode-daily': renderDaily,
      'mode-puzzle': renderPuzzle, 'mode-survival': () => renderModeIntro('survival'),
      'mode-custom': renderCustom, character: renderCharacter, talents: renderTalents,
      relics: renderRelics, workshop: renderWorkshop, achievements: renderAchievements,
      codex: renderCodex, stats: renderStats, records: renderRecords,
      settings: renderSettings, help: renderHelp
    };
    if (renderers[screen]) {
      el.innerHTML = renderers[screen](opts);
      if (el.firstElementChild && location.search.indexOf('shot=') < 0) el.firstElementChild.classList.add('screen-anim');
      afterRender(screen);
    }
    if (screen !== 'game') MB.Audio.music('lobby');
  }
  function npcLook(npc) {
    return { cape: npc.color, trim: npc.trim, hood: npc.color, hat: npc.hat };
  }
  function afterRender(screen) {
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      if (!el.innerHTML) el.innerHTML = icon(el.dataset.icon);
    });
    document.querySelectorAll('canvas[data-portrait]').forEach(function (cv) {
      const look = MB.skinById(cv.dataset.portrait) ||
        MB.NPCS.find(n => n.id === cv.dataset.portrait);
      if (look) MB.RenderPortrait(cv, look, performance.now() / 1000);
    });
    document.querySelectorAll('canvas[data-npc]').forEach(function (cv) {
      const npc = MB.NPCS.concat(MB.WORLD_NPCS || []).find(n => n.id === cv.dataset.npc);
      if (npc) MB.RenderPortrait(cv, npcLook(npc), performance.now() / 1000);
    });
    document.querySelectorAll('canvas[data-codex-art]').forEach(function (cv) {
      const parts = cv.dataset.codexArt.split(':');
      const ctx = cv.getContext('2d');
      if (parts[0] === 'enemies') {
        const def = MB.ENEMIES.find(d => d.id === parts[1]);
        if (def) MB.drawEnemyFigure(ctx, 110, 118, 170, def, 'patrol', performance.now() / 1000, 0);
      } else if (parts[0] === 'critters') {
        const def = MB.CRITTERS.find(d => d.id === parts[1]);
        if (def) MB.drawCritter(ctx, 110, 118, 150, def, performance.now() / 1000);
      } else {
        const npc = MB.NPCS.concat(MB.WORLD_NPCS || []).find(n => n.id === parts[1]);
        if (npc) MB.RenderPortrait(cv, npcLook(npc), performance.now() / 1000);
      }
    });
    if (screen === 'lobby') sizeAtlas();
  }
  function head(title, sub, extra) {
    return '<div class="screen-head"><div><h2>' + title + '</h2><p>' + sub + '</p></div>' +
      '<div class="spacer"></div>' + (extra || '') + '</div>';
  }
  function starsHtml(n) {
    return '<span class="stars">' + [1, 2, 3].map(i =>
      '<span class="' + (i <= n ? 'lit' : '') + '">★</span>').join('') + '</span>';
  }

  /* ---------------- Lobby ---------------- */
  function nextLevel() {
    return MB.LEVELS.find(l => MB.levelUnlocked(MB.G.save, l) &&
      !(MB.G.save.levels[l.id] && MB.G.save.levels[l.id].stars > 0)) || MB.LEVELS[0];
  }
  function renderLobby() {
    const save = MB.G.save;
    const next = nextLevel();
    const quest = save.quests.find(q => !q.claimed);
    const questTpl = quest && MB.QUEST_TEMPLATES.find(t => t.id === quest.tpl);
    const today = new Date();
    const dateKey = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') +
      '-' + String(today.getDate()).padStart(2, '0');
    const dailyBest = save.dailyHistory[dateKey];
    const recentRelicId = Object.keys(save.relics).sort((a, b) => save.relics[b] - save.relics[a])[0];
    const recentRelic = MB.RELICS.find(r => r.id === recentRelicId);
    const nearAch = MB.ACHIEVEMENTS.filter(a => !save.achievements[a.id])
      .map(a => ({ a: a, pct: MB.metricValue(save, a.metric) / a.target }))
      .sort((x, y) => y.pct - x.pct).slice(0, 3);
    const worldsDone = MB.WORLDS.map(w =>
      MB.LEVELS.filter(l => l.world === w.id && save.levels[l.id] && save.levels[l.id].stars > 0).length);
    const broadcast = [
      'The Atlas shifted at dawn. Phase walls in the Shadow Archive are restless.',
      'Rowan Ashfall reminds explorers: mark your forks, trust your thread.',
      'Mira Coil has fresh Trap Shields in the workshop.',
      'Selene Meridian has polished the record stones. Your ghost awaits.'
    ][today.getDate() % 4];
    return '<div class="lobby">' +
      '<section class="lobby-center" aria-label="World Atlas">' +
        '<div class="lobby-title"><h2>THE SHIFTING ATLAS</h2>' +
        '<p>EIGHT WORLDS · ONE ETERNAL DOOR</p></div>' +
        '<canvas id="atlas-canvas" aria-label="Interactive world atlas: click a world node"></canvas>' +
        '<div class="lobby-actions">' +
          '<button class="btn primary big begin-btn" data-action="begin">' + icon('play', '#241A0C', 22) +
            ' BEGIN EXPEDITION</button>' +
          '<button class="btn" data-action="continue">' + icon('refresh') + ' Continue</button>' +
          '<button class="btn cyan" data-action="quick">' + icon('zap') + ' Quick Play</button>' +
          '<button class="btn ghost" data-action="random">' + icon('spiral') + ' Random Maze</button>' +
          '<button class="btn ghost" data-action="difficulty">' + icon('flame') + ' ' +
            MB.difficultyById(save.settings.difficulty).name + '</button>' +
        '</div>' +
        '<div style="padding:0 16px 16px"><div class="panel brass" style="padding:12px 14px">' +
          '<h3>' + icon('user') + 'The Observatory Keepers</h3>' +
          '<div class="npc-strip">' + MB.NPCS.map(n =>
            '<button class="npc-btn" data-action="npc" data-id="' + n.id + '" title="' +
            esc(n.name + ' — ' + n.title) + '"><canvas data-npc="' + n.id + '" width="120" height="120"></canvas>' +
            '<span>' + esc(n.name.split(' ')[0]) + '<br><small class="muted">' + esc(n.title.split(' ').slice(-1)[0]) +
            '</small></span></button>').join('') + '</div>' +
          '<div class="dock" style="margin-top:12px">' +
            '<button class="btn small ghost" data-action="nav" data-screen="workshop">' + icon('bag') + ' Backpack</button>' +
            '<button class="btn small ghost" data-action="nav" data-screen="character">' + icon('user') + ' ' +
              esc(MB.skinById(save.skin).name) + '</button>' +
            '<button class="btn small ghost" data-action="nav" data-screen="relics">' + icon('gem') + ' Relics ' +
              Object.keys(save.relics).length + '/' + MB.RELICS.length + '</button>' +
            '<button class="btn small ghost" data-action="training">' + icon('eye') + ' Training</button>' +
            '<button class="btn small ghost" data-action="nav" data-screen="help">' + icon('book') + ' Field Guide</button>' +
            '<button class="btn small ghost" data-action="save-manage">' + icon('download') + ' Save Data</button>' +
          '</div></div></div>' +
      '</section>' +
      '<aside class="lobby-rail" aria-label="Expedition cards">' +
        railCard('atlas', 'Current Expedition',
          '<p><strong class="gold">' + esc(next.name) + '</strong> · ' +
          esc(MB.worldById(next.world).name) + '</p><p>' + esc(next.objective) + '</p>' +
          '<div class="progress"><span style="width:' +
          Math.round(MB.totalStars(save) / 72 * 100) + '%"></span></div>' +
          '<p class="small muted">' + MB.totalStars(save) + ' / ' + (MB.LEVELS.length * 3) + ' stars · reward ' +
          next.rewardGold + ' gold</p>', 'begin') +
        (questTpl ? railCard('ledger', 'Active Quest',
          '<p><strong>' + esc(questTpl.name) + '</strong> — ' +
          esc(questTpl.text.replace('{n}', questTpl.target)) + '</p>' +
          '<div class="progress"><span style="width:' +
          Math.round(quest.progress / questTpl.target * 100) + '%"></span></div>' +
          '<p class="small muted">' + quest.progress + ' / ' + questTpl.target +
          ' · reward ' + questTpl.reward + ' gold</p>', 'quests') : '') +
        railCard('sun', 'Daily Expedition',
          '<p>' + dateKey + ' · seed <span class="cyan">daily-' + dateKey + '</span></p>' +
          '<p>' + (dailyBest ? 'Best today: <strong class="gold">' + dailyBest.score +
            '</strong> in ' + MB.formatTime(dailyBest.time) : 'Not yet attempted today.') +
          ' Streak: ' + save.stats.dailyStreak + ' day(s).</p>', 'mode-daily') +
        railCard('gem', 'Relic Discovery',
          recentRelic ? '<p><strong class="gold">' + esc(recentRelic.name) + '</strong> · ' +
            MB.rarityOf(recentRelic.rarity).name + '</p><p><em>' + esc(recentRelic.lore) + '</em></p>'
            : '<p>No relics recovered yet. Altars sleep in hidden chambers.</p>', 'relics') +
        railCard('map', 'Exploration Progress',
          MB.WORLDS.map((w, i) => '<div class="kv"><span>' + esc(w.name.replace('The ', '')) +
            '</span><strong>' + worldsDone[i] + '/6</strong></div>').join('') +
          '<p class="small muted">Secrets found: ' + save.stats.secretsFound +
          ' · tiles mapped: ' + save.stats.totalExplored.toLocaleString() + '</p>', 'campaign') +
        railCard('trophy', 'Nearest Achievements',
          nearAch.map(x => '<div class="kv"><span>' + esc(x.a.name) + '</span><strong>' +
            Math.min(100, Math.round(x.pct * 100)) + '%</strong></div>').join(''), 'achievements') +
        railCard('chart', 'Explorer Records',
          '<div class="kv"><span>Fastest escape</span><strong>' +
            (save.stats.bestTime ? MB.formatTime(save.stats.bestTime) : '—') + '</strong></div>' +
          '<div class="kv"><span>Best score</span><strong>' + save.stats.bestScore.toLocaleString() + '</strong></div>' +
          '<div class="kv"><span>Deepest Endless</span><strong>Floor ' + save.stats.bestEndless + '</strong></div>',
          'records') +
        railCard('bell', 'Atlas Broadcast', '<p><em>' + esc(broadcast) + '</em></p>', 'codex') +
      '</aside></div>';
  }
  function railCard(ic, title, body, screen) {
    return '<article class="panel rail-card" data-action="nav" data-screen="' + screen +
      '" tabindex="0" role="button"><h3>' + icon(ic) + title + '</h3>' + body + '</article>';
  }
  function sizeAtlas() {
    const cv = $('#atlas-canvas');
    if (!cv) return;
    const rect = cv.getBoundingClientRect();
    cv.width = Math.max(320, Math.floor(rect.width));
    cv.height = Math.max(240, Math.floor(rect.height));
  }

  /* ---------------- Campaign / levels / modes ---------------- */
  function renderCampaign() {
    const save = MB.G.save;
    return '<div class="screen-scroll">' +
      head('WORLD ATLAS', 'Eight worlds guard the Eternal Door. Finish a world’s boss maze to unlock the next. ' +
        'Every level is a seeded, validator-proven maze with its own mechanisms, objective and optional challenge.',
        '<span class="chip on">' + icon('star', null, 15) + MB.totalStars(save) + ' / ' + (MB.LEVELS.length * 3) + ' stars</span>' +
        '<span class="chip">' + icon('atlas', null, 15) + save.resources.shards + ' / ' + MB.WORLDS.length + ' Atlas Shards</span>') +
      '<div class="grid cols2">' + MB.WORLDS.map(function (w) {
        const unlocked = MB.worldUnlocked(save, w.id);
        const done = MB.LEVELS.filter(l => l.world === w.id && save.levels[l.id] && save.levels[l.id].stars > 0).length;
        const stars = MB.LEVELS.filter(l => l.world === w.id)
          .reduce((a, l) => a + ((save.levels[l.id] || {}).stars || 0), 0);
        return '<article class="panel card world-card" data-action="world" data-id="' + w.id + '">' +
          '<div class="world-banner" style="background:linear-gradient(120deg,' + w.floor + ',' +
            w.wallTop + ' 55%,' + w.fog + ')">' +
            '<div><div class="level-num" style="color:' + w.accent + '">' +
              (unlocked ? done + ' / 6 levels · ' + stars + ' stars' : 'Locked — finish the previous boss') +
            '</div><h3>' + esc(w.name) + '</h3></div>' +
            '<span style="margin-left:auto;color:' + w.accent + '">' + icon(unlocked ? 'door' : 'lock', w.accent, 34) + '</span></div>' +
          '<div class="world-body"><p style="margin:0 0 8px"><em>' + esc(w.tag) + '</em></p>' +
          '<p class="muted" style="margin:0 0 10px">' + esc(w.law) + '</p>' +
          '<div style="display:flex;gap:7px;flex-wrap:wrap">' +
            w.mechanisms.map(m => '<span class="chip">' + esc(m) + '</span>').join('') + '</div>' +
          '<div class="progress" style="margin-top:13px"><span style="width:' + Math.round(done / 6 * 100) + '%"></span></div>' +
          (function () {
            const keeper = (MB.WORLD_NPCS || []).find(n => n.world === w.id);
            if (!keeper) return '';
            return '<button class="keeper-strip" data-action="npc" data-id="' + keeper.id + '">' +
              '<canvas data-npc="' + keeper.id + '" width="96" height="96"></canvas>' +
              '<span><strong>' + esc(keeper.name) + '</strong><small>' + esc(keeper.title) +
              ' — tap to talk</small></span></button>';
          })() +
          '</div></article>';
      }).join('') + '</div></div>';
  }
  function renderLevels(opts) {
    const save = MB.G.save;
    const world = MB.worldById(opts.world || MB.G.selectedWorld);
    MB.G.selectedWorld = world.id;
    const selected = MB.LEVELS.find(l => l.id === (opts.level || MB.G.selectedLevel)) ||
      MB.LEVELS.find(l => l.world === world.id && MB.levelUnlocked(save, l) &&
        !(save.levels[l.id] && save.levels[l.id].stars > 0)) ||
      MB.LEVELS.find(l => l.world === world.id);
    MB.G.selectedLevel = selected.id;
    const rec = save.levels[selected.id] || {};
    return '<div class="screen-scroll">' +
      head(world.name.toUpperCase(), esc(world.tag) + ' ' + esc(world.law),
        '<button class="btn ghost" data-action="nav" data-screen="campaign">' + icon('map') + ' All Worlds</button>') +
      '<div class="tabs">' + MB.WORLDS.map(w =>
        '<button class="tab' + (w.id === world.id ? ' active' : '') + '" data-action="world" data-id="' +
        w.id + '">' + esc(w.name.replace('The ', '')) + (MB.worldUnlocked(save, w.id) ? '' : ' ✦') + '</button>').join('') + '</div>' +
      '<div class="level-grid">' + MB.LEVELS.filter(l => l.world === world.id).map(function (lv) {
        const unlocked = MB.levelUnlocked(save, lv);
        const r = save.levels[lv.id] || {};
        return '<button class="panel card level-card' + (unlocked ? '' : ' locked') +
          (lv.id === selected.id ? ' selected' : '') + '" data-action="level" data-id="' + lv.id + '">' +
          '<div class="level-num">Level ' + (lv.index + 1) + (lv.features.boss ? ' · Boss Maze' : '') +
          ' · ' + lv.size + '×' + lv.size + '</div>' +
          '<div class="level-name">' + (unlocked ? esc(lv.name) : '✦ ' + esc(lv.name)) + '</div>' +
          starsHtml(r.stars || 0) +
          '<p class="muted small" style="margin:7px 0 0">' + esc(lv.objective) + '</p>' +
          '<p class="small" style="margin:5px 0 0;color:var(--cyan)">Optional: ' + esc(lv.optional) + '</p>' +
          (r.bestTime ? '<p class="small muted" style="margin:5px 0 0">Best ' + MB.formatTime(r.bestTime) +
            ' · ' + r.bestSteps + ' steps · ' + (r.bestScore || 0).toLocaleString() + ' pts</p>' : '') +
          '</button>';
      }).join('') + '</div>' +
      '<section class="panel brass" style="margin-top:16px"><h3>' + icon('compass') + 'Expedition Loadout — ' +
        esc(selected.name) + '</h3>' +
        '<div class="grid cols3" style="align-items:start">' +
          '<div><p style="margin-top:0"><strong class="gold">Objective.</strong> ' + esc(selected.objective) + '</p>' +
          '<p><strong class="cyan">Optional challenge.</strong> ' + esc(selected.optional) + '</p>' +
          '<p class="muted">Par ' + MB.formatTime(selected.parTime) + ' · ' + selected.parSteps +
          ' steps · reward ' + selected.rewardGold + ' gold, ' + selected.rewardXp + ' XP. ' +
          'Algorithm: ' + esc((MB.ALGORITHMS.find(a => a.id === selected.algo) || {}).name) + '.</p></div>' +
          '<div><label class="field">Difficulty<select id="loadout-difficulty">' +
            MB.DIFFICULTIES.map(d => '<option value="' + d.id + '"' +
              (save.settings.difficulty === d.id ? ' selected' : '') + '>' + d.name + ' — ' + d.desc + '</option>').join('') +
            '</select></label>' +
            '<p class="small muted">Difficulty changes vision, trap pace, hint cost, stability and rewards.</p></div>' +
          '<div><div class="kv"><span>Appearance</span><strong>' + esc(MB.skinById(save.skin).name) + '</strong></div>' +
          '<div class="kv"><span>Hotbar</span><strong>' +
            save.hotbar.filter(Boolean).map(id => MB.itemById(id).name).join(', ') + '</strong></div>' +
          '<div style="display:flex;gap:9px;margin-top:12px;flex-wrap:wrap">' +
            '<button class="btn primary" data-action="start-level" data-id="' + selected.id + '"' +
              (MB.levelUnlocked(save, selected) ? '' : ' disabled') + '>' + icon('play', '#241A0C') + ' Enter Maze</button>' +
            '<button class="btn ghost" data-action="nav" data-screen="workshop">' + icon('bag') + ' Prepare Items</button>' +
          '</div></div>' +
        '</div></section></div>';
  }
  function modeHead(mode) {
    const m = MB.MODES.find(x => x.id === mode);
    return head(m.name.toUpperCase(), m.desc,
      '<span class="chip" style="color:' + m.color + ';border-color:' + m.color + '">' +
      icon(m.icon, m.color, 15) + m.name + '</span>');
  }
  function renderModeIntro(mode) {
    const save = MB.G.save;
    if (mode === 'endless') {
      return '<div class="screen-scroll">' + modeHead('endless') +
        '<div class="grid cols3">' +
          statCard('Deepest floor', save.stats.bestEndless, 'spiral') +
          statCard('Boons in the pool', MB.BOONS.length, 'spark') +
          statCard('Guardian mazes', 'Every 5th floor', 'shield') +
        '</div><section class="panel brass" style="margin-top:15px"><h3>' + icon('spiral') + 'How the descent works</h3>' +
        '<p>Each floor is a fresh seeded maze, larger and denser than the last, rotating through the eight worlds. ' +
        'Escape a floor and choose <strong class="gold">one of three boons</strong> for the rest of the run. ' +
        'Every fifth floor is a guardian maze with a boss seal. Fall, and you keep half the gold you found — ' +
        'your deepest floor is recorded forever.</p>' +
        '<div class="grid cols4" style="margin:14px 0">' + MB.BOONS.map(b =>
          '<div class="panel static card"><strong class="gold">' + esc(b.name) + '</strong>' +
          '<p class="muted small" style="margin:5px 0 0">' + esc(b.desc) + '</p></div>').join('') + '</div>' +
        '<button class="btn primary big" data-action="start-mode" data-mode="endless">' +
          icon('play', '#241A0C') + ' Begin Descent</button></section></div>';
    }
    return '<div class="screen-scroll">' + modeHead('survival') +
      '<div class="grid cols3">' +
        statCard('Survival escapes', save.stats.survivalDone, 'flame') +
        statCard('Warning time', 'One full cycle', 'bell') +
        statCard('Goal', 'Always the exit', 'door') +
      '</div><section class="panel brass" style="margin-top:15px"><h3>' + icon('flame') + 'The collapsing maze</h3>' +
      '<p>Sections of the maze lose stability in waves: amber warning first, then collapse. ' +
      'Your stability also drains slowly — sanctuaries, supply caches and speed are your tools. ' +
      'Guardians hunt as usual. The goal never changes: <strong class="gold">find the route and escape</strong>, ' +
      'never to fight.</p>' +
      '<div class="tabs">' + MB.WORLDS.map((w, i) =>
        '<button class="tab' + (i === 0 ? ' active' : '') + '" data-action="survival-world" data-id="' + i + '">' +
        esc(w.name.replace('The ', '')) + '</button>').join('') + '</div>' +
      '<button class="btn primary big" data-action="start-mode" data-mode="survival">' +
        icon('play', '#241A0C') + ' Enter Survival</button></section></div>';
  }
  function statCard(label, value, ic) {
    return '<div class="panel card static stat-card">' + icon(ic, 'var(--cyan)', 22) +
      '<strong>' + value + '</strong><span>' + label + '</span></div>';
  }
  function renderTrials() {
    const save = MB.G.save;
    return '<div class="screen-scroll">' + modeHead('trials') +
      '<div class="grid cols2">' + MB.TRIALS.map(function (t) {
        const rec = save.trials[t.id];
        const w = MB.worldById(t.world);
        return '<article class="panel card"><div class="level-num" style="color:' + w.accent + '">' +
          esc(w.name) + ' · seed ' + t.seed + ' · ' + t.size + '×' + t.size + '</div>' +
          '<div class="level-name">' + esc(t.name) + '</div>' +
          '<div class="kv"><span>🥇 Gold'.replace('🥇 ', '◆ ') + '</span><strong>' + MB.formatTime(t.gold) + '</strong></div>' +
          '<div class="kv"><span>◆ Silver</span><strong>' + MB.formatTime(t.silver) + '</strong></div>' +
          '<div class="kv"><span>◆ Bronze</span><strong>' + MB.formatTime(t.bronze) + '</strong></div>' +
          '<div class="kv"><span>Your best</span><strong>' +
            (rec ? MB.formatTime(rec.bestTime) + ' · ' + rec.bestSteps + ' steps' +
              (rec.medal ? ' · ' + rec.medal : '') : 'No record yet') + '</strong></div>' +
          '<p class="muted small">Standardized abilities for fairness. Your best route returns as a golden ghost trail.</p>' +
          '<button class="btn primary" data-action="start-trial" data-id="' + t.id + '">' +
            icon('hourglass', '#241A0C') + ' Race</button></article>';
      }).join('') + '</div></div>';
  }
  function renderDaily() {
    const save = MB.G.save;
    const today = new Date();
    const dateKey = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') +
      '-' + String(today.getDate()).padStart(2, '0');
    const cfg = MB.buildRunConfig('daily', {});
    const best = save.dailyHistory[dateKey];
    const history = Object.keys(save.dailyHistory).sort().reverse().slice(0, 10);
    return '<div class="screen-scroll">' + modeHead('daily') +
      '<div class="grid cols3">' +
        statCard('Today', dateKey, 'sun') +
        statCard('Streak', save.stats.dailyStreak + ' day(s)', 'flame') +
        statCard('Expeditions done', save.stats.dailyDone, 'check') +
      '</div><section class="panel brass" style="margin-top:15px"><h3>' + icon('sun') +
        'Today in ' + esc(MB.worldById(cfg.world).name) + '</h3>' +
        '<p><strong class="gold">Rule of the day:</strong> ' + esc(cfg.rule) + '</p>' +
        '<p class="muted">Generated entirely offline from your local date — the same maze all day, ' +
        'a new one tomorrow. No servers, no invented global leaderboard: your records are yours.</p>' +
        (best ? '<p>Best today: <strong class="gold">' + best.score.toLocaleString() + '</strong> points in ' +
          MB.formatTime(best.time) + ' (' + best.steps + ' steps). Replays earn practice rewards.</p>'
          : '<p>Not attempted yet today. First completion claims the full daily reward.</p>') +
        '<div style="display:flex;gap:11px;flex-wrap:wrap">' +
        '<button class="btn primary big" data-action="start-mode" data-mode="daily">' +
          icon('play', '#241A0C') + ' Start Daily</button>' +
        '<button class="btn cyan big" data-action="start-weekly">' +
          icon('hourglass', '#DFF7F5') + ' Weekly Challenge</button></div>' +
        '<p class="small muted">The Weekly Challenge is a larger offline maze seeded by the local week — ' +
        'same all week, new every Monday-ish turn of the calendar.</p></section>' +
      (history.length ? '<section class="panel" style="margin-top:15px"><h3>' + icon('list') +
        'Daily History</h3><table class="records"><tr><th>Date</th><th>Score</th><th>Time</th><th>Steps</th></tr>' +
        history.map(d => '<tr><td>' + d + '</td><td>' + save.dailyHistory[d].score.toLocaleString() +
          '</td><td>' + MB.formatTime(save.dailyHistory[d].time) + '</td><td>' +
          save.dailyHistory[d].steps + '</td></tr>').join('') + '</table></section>' : '') +
      '</div>';
  }
  function renderPuzzle() {
    return '<div class="screen-scroll">' + modeHead('puzzle') +
      '<div class="grid cols2">' + MB.CHALLENGES.map(function (c, i) {
        const w = MB.WORLDS[i % 4];
        return '<article class="panel card"><div class="level-num" style="color:' + w.accent + '">' +
          esc(w.name) + ' · Vault ' + (i + 1) + ' of 8</div>' +
          '<div class="level-name">' + esc(c.name) + '</div>' +
          '<p class="muted" style="margin:0 0 12px">' + esc(c.rule) + '</p>' +
          '<button class="btn echo" data-action="start-puzzle" data-id="' + c.id + '">' +
            icon('rune', '#D8CCFF') + ' Enter Vault</button></article>';
      }).join('') + '</div>' +
      '<p class="muted" style="margin-top:14px">Every vault is validator-proven solvable under its rule. ' +
      'Breaking the rule ends the attempt with a clear reason — never a silent soft-lock.</p></div>';
  }
  function renderCustom() {
    const c = MB.G.custom; const save = MB.G.save;
    const field = function (label, inner) {
      return '<label class="field">' + label + inner + '</label>';
    };
    const num = function (id, val, min, max) {
      return '<input type="number" id="custom-' + id + '" value="' + val + '" min="' + min + '" max="' + max + '">';
    };
    const check = function (id, label, on) {
      return '<div class="setting-row"><label>' + label + '</label>' +
        '<span class="switch"><input type="checkbox" id="custom-' + id + '"' + (on ? ' checked' : '') +
        '><i></i></span></div>';
    };
    return '<div class="screen-scroll">' + modeHead('custom') +
      '<div class="custom-grid"><section class="panel brass"><h3>' + icon('compass') + 'Maze Parameters</h3>' +
      '<div class="form-grid">' +
        field('Size (tiles, odd)', num('size', c.size, 11, 81)) +
        field('Seed', '<input type="text" id="custom-seed" value="' + esc(c.seed) + '">') +
        field('World theme', '<select id="custom-world">' + MB.WORLDS.map(w =>
          '<option value="' + w.id + '"' + (c.world === w.id ? ' selected' : '') + '>' + esc(w.name) + '</option>').join('') + '</select>') +
        field('Generation algorithm', '<select id="custom-algo">' + MB.ALGORITHMS.map(a =>
          '<option value="' + a.id + '"' + (c.algo === a.id ? ' selected' : '') + '>' + a.name + '</option>').join('') + '</select>') +
        field('Difficulty', '<select id="custom-difficulty">' + MB.DIFFICULTIES.map(d =>
          '<option value="' + d.id + '"' + (c.difficulty === d.id ? ' selected' : '') + '>' + d.name + '</option>').join('') + '</select>') +
        field('Loop density (0–0.4)', '<input type="number" id="custom-loops" value="' + c.loops + '" min="0" max="0.4" step="0.02">') +
        field('Keys & gates', num('keys', c.keys, 0, 4)) +
        field('Chests', num('chests', c.chests, 0, 10)) +
        field('Trap density', num('traps', c.traps, 0, 6)) +
        field('Time limit (seconds, 0 = none)', num('timeLimit', c.timeLimit, 0, 3600)) +
      '</div>' +
      check('phase', 'Dual-phase space', c.phase) +
      check('fog', 'Fog of war', c.fog) +
      check('dynamic', 'Dynamic walls & timed gates', c.dynamic) +
      check('hints', 'Hints allowed', c.hints) +
      '<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">' +
        '<button class="btn primary" data-action="start-custom">' + icon('play', '#241A0C') + ' Generate & Enter</button>' +
        '<button class="btn ghost" data-action="custom-random">' + icon('spiral') + ' Randomize</button>' +
        '<button class="btn ghost" data-action="custom-validate">' + icon('check') + ' Validate Only</button>' +
        '<button class="btn ghost" data-action="custom-save-preset">' + icon('download') + ' Save Preset</button>' +
      '</div><p class="small muted" id="custom-verdict">Every custom maze is proven solvable by the state-space validator before you enter. Impossible parameters are adjusted with a clear message, never silently.</p>' +
      '</section>' +
      '<section class="panel"><h3>' + icon('list') + 'Saved Presets</h3>' +
        (save.customPresets.length ? save.customPresets.map((p, i) =>
          '<div class="kv"><span>' + esc(p.seed) + ' · ' + p.size + '×' + p.size + ' · ' +
          esc(MB.worldById(p.world).name.replace('The ', '')) + '</span>' +
          '<button class="btn small ghost" data-action="custom-load-preset" data-id="' + i + '">Load</button></div>').join('')
          : '<div class="empty-state">' + icon('compass', null, 40) + '<h3>No presets yet</h3>' +
            '<p>Design a labyrinth you love, then save it here.</p></div>') +
        '<h3 style="margin-top:20px">' + icon('gear') + 'Algorithms</h3>' +
        MB.ALGORITHMS.map(a => '<div class="kv"><span>' + a.name + '</span><strong class="small muted">' +
          a.desc + '</strong></div>').join('') +
      '</section></div></div>';
  }
  function readCustom() {
    const v = id => { const el = document.getElementById('custom-' + id); return el ? el.value : null; };
    const on = id => { const el = document.getElementById('custom-' + id); return el ? el.checked : false; };
    MB.G.custom = {
      size: Math.max(11, Math.min(81, parseInt(v('size'), 10) || 25)),
      seed: v('seed') || 'custom', world: v('world'), algo: v('algo'),
      difficulty: v('difficulty'), loops: Math.max(0, Math.min(0.4, parseFloat(v('loops')) || 0)),
      keys: Math.max(0, Math.min(4, parseInt(v('keys'), 10) || 0)),
      chests: Math.max(0, Math.min(10, parseInt(v('chests'), 10) || 0)),
      traps: Math.max(0, Math.min(6, parseInt(v('traps'), 10) || 0)),
      timeLimit: Math.max(0, parseInt(v('timeLimit'), 10) || 0),
      phase: on('phase'), fog: on('fog'), dynamic: on('dynamic'), hints: on('hints')
    };
    return MB.G.custom;
  }

  /* ---------------- Character / talents / relics / workshop ---------------- */
  function renderCharacter() {
    const save = MB.G.save;
    const skin = MB.skinById(save.skin);
    return '<div class="screen-scroll">' +
      head('CHARACTER', 'The Pathfinder — keeper of the thread through every maze. ' +
        'Appearances change silhouette, colours, headgear and particles in-game; they never grant hidden stats.') +
      '<div class="grid" style="grid-template-columns:320px minmax(0,1fr);align-items:start">' +
        '<section class="panel brass" style="text-align:center"><h3>' + icon('user') + esc(save.name) + '</h3>' +
          '<canvas data-portrait="' + skin.id + '" width="260" height="260" style="width:230px;height:230px"></canvas>' +
          '<p><strong class="gold">' + esc(skin.name) + '</strong> · ' + MB.rarityOf(skin.rarity).name + '</p>' +
          '<div class="kv"><span>Explorer level</span><strong>' + save.level + '</strong></div>' +
          '<div class="kv"><span>Experience</span><strong>' + save.xp + ' / ' + (save.level * 120) + '</strong></div>' +
          '<div class="progress"><span style="width:' + Math.round(save.xp / (save.level * 120) * 100) + '%"></span></div>' +
          '<div class="kv"><span>Campaign stars</span><strong>' + MB.totalStars(save) + ' / 72</strong></div>' +
          '<div class="kv"><span>Escapes</span><strong>' + save.stats.escapes + '</strong></div>' +
          '<div class="kv"><span>Talent points</span><strong>' + save.talentPoints + '</strong></div>' +
          '<button class="btn cyan" data-action="nav" data-screen="talents" style="margin-top:10px">' +
            icon('talent', '#DFF7F5') + ' Talent Tree</button>' +
        '</section>' +
        '<section><div class="skin-grid">' + MB.SKINS.map(function (sk) {
          const unlocked = MB.skinUnlocked(save, sk);
          return '<button class="panel card skin-card' + (save.skin === sk.id ? ' equipped' : '') +
            (unlocked ? '' : ' locked') + '" data-action="skin" data-id="' + sk.id + '">' +
            '<canvas data-portrait="' + sk.id + '" width="160" height="160"></canvas>' +
            '<h4 style="margin:6px 0 2px;color:' + MB.rarityOf(sk.rarity).color + '">' + esc(sk.name) + '</h4>' +
            '<p class="small muted" style="margin:0">' + MB.rarityOf(sk.rarity).name +
            (save.skin === sk.id ? ' · Equipped' : unlocked ? ' · Click to equip' : '') + '</p>' +
            '<p class="small" style="margin:5px 0 0">' + esc(sk.unlock) + '</p></button>';
        }).join('') + '</div></section>' +
      '</div></div>';
  }
  function renderTalents() {
    const save = MB.G.save;
    return '<div class="screen-scroll">' +
      head('TALENT TREE', 'Three branches, twenty-four talents, every effect real in the maze. ' +
        'Points come from campaign first-clears and explorer levels. Reset refunds every point.',
        '<span class="chip on">' + icon('talent', null, 15) + save.talentPoints + ' points available</span>' +
        '<button class="btn ghost" data-action="talent-reset">' + icon('refresh') + ' Reset Talents</button>') +
      '<div class="talent-wrap">' + MB.TALENT_BRANCHES.map(function (branch) {
        const nodes = MB.TALENTS.filter(t => t.branch === branch.id);
        return '<section class="panel"><h3 style="color:' + branch.color + '">' +
          icon('talent', branch.color) + branch.name + '</h3>' +
          '<p class="muted small" style="margin-top:-4px">' + branch.desc + '</p>' +
          nodes.map(function (t, i) {
            const rank = save.talents[t.id] || 0;
            const prevOk = i === 0 || (save.talents[nodes[i - 1].id] || 0) > 0;
            const maxed = rank >= t.max;
            return '<button class="talent-node' + (maxed ? ' maxed' : '') + (prevOk ? '' : ' locked') +
              '" data-action="talent" data-id="' + t.id + '">' +
              MB.ItemGlyph(t.icon, maxed ? 4 : rank ? 2 : 0, i) +
              '<span style="flex:1"><strong>' + esc(t.name) + '</strong>' +
              '<span class="small muted" style="display:block;margin-top:2px">' + esc(t.desc) + '</span>' +
              '<span class="pips">' + Array.from({ length: t.max }, (_, k) =>
                '<i class="' + (k < rank ? 'on' : '') + '"></i>').join('') + '</span></span>' +
              '<span class="chip' + (maxed ? ' on' : '') + '">' +
              (maxed ? 'MAX' : prevOk ? '1 pt' : 'Locked') + '</span></button>';
          }).join('') + '</section>';
      }).join('') + '</div></div>';
  }
  let relicFilter = { world: 'all', rarity: 'all', owned: 'all', query: '', sort: 'world' };
  function renderRelics() {
    const save = MB.G.save;
    let list = MB.RELICS.filter(function (r) {
      if (relicFilter.world !== 'all' && r.world !== relicFilter.world) return false;
      if (relicFilter.rarity !== 'all' && r.rarity !== +relicFilter.rarity) return false;
      if (relicFilter.owned === 'owned' && !save.relics[r.id]) return false;
      if (relicFilter.owned === 'missing' && save.relics[r.id]) return false;
      if (relicFilter.query && r.name.toLowerCase().indexOf(relicFilter.query.toLowerCase()) < 0) return false;
      return true;
    });
    if (relicFilter.sort === 'rarity') list = list.slice().sort((a, b) => b.rarity - a.rarity);
    if (relicFilter.sort === 'recent') list = list.slice().sort((a, b) =>
      (save.relics[b.id] || 0) - (save.relics[a.id] || 0));
    const owned = Object.keys(save.relics).length;
    const sel = (id, val, options) => '<select id="relic-' + id + '" data-relic-filter="' + id + '">' +
      options.map(o => '<option value="' + o[0] + '"' + (String(val) === String(o[0]) ? ' selected' : '') +
        '>' + o[1] + '</option>').join('') + '</select>';
    return '<div class="screen-scroll">' +
      head('RELIC COLLECTION', 'Seventy-two relics of the eight worlds and the roads between them. ' +
        'Missing pieces show their silhouette and where they sleep.',
        '<span class="chip on">' + icon('gem', null, 15) + owned + ' / ' + MB.RELICS.length + ' · ' +
        Math.round(owned / MB.RELICS.length * 100) + '%</span>') +
      '<div class="toolbar">' +
        sel('world', relicFilter.world, [['all', 'All worlds']].concat(
          MB.WORLDS.map(w => [w.id, w.name]), [['universal', 'Universal']])) +
        sel('rarity', relicFilter.rarity, [['all', 'All rarities']].concat(
          MB.RARITY.map((r, i) => [i, r.name]))) +
        sel('owned', relicFilter.owned, [['all', 'Owned + missing'], ['owned', 'Owned'], ['missing', 'Missing']]) +
        sel('sort', relicFilter.sort, [['world', 'Sort: world'], ['rarity', 'Sort: rarity'], ['recent', 'Sort: recent']]) +
        '<input type="text" id="relic-query" placeholder="Search relics…" value="' + esc(relicFilter.query) + '">' +
      '</div>' +
      (list.length ? '<div class="relic-grid">' + list.map(function (r) {
        const has = !!save.relics[r.id];
        const worldName = r.world === 'universal' ? 'Universal' : MB.worldById(r.world).name;
        return '<button class="panel card relic-card' + (has ? '' : ' locked') +
          '" data-action="relic" data-id="' + r.id + '">' +
          MB.ItemGlyph(['gem','compass','crown','key','eye','hourglass','gear','star'][parseInt(r.id.split('-')[1], 10) % 8],
            r.rarity, parseInt(r.id.split('-')[1], 10)) +
          '<h4 style="color:' + (has ? MB.rarityOf(r.rarity).color : 'var(--muted)') + '">' +
            (has ? esc(r.name) : '✦ ' + esc(r.name)) + '</h4>' +
          '<p>' + MB.rarityOf(r.rarity).name + ' · ' + esc(worldName.replace('The ', '')) + '</p>' +
          '<p style="margin-top:5px">' + (has ? '<em>' + esc(r.lore) + '</em>' : esc(r.how)) + '</p></button>';
      }).join('') + '</div>'
      : '<div class="empty-state">' + icon('gem', null, 44) + '<h3>No relics match</h3>' +
        '<p>Loosen the filters — the Atlas is patient.</p></div>') +
      '</div>';
  }
  let workshopQty = {};
  function renderWorkshop() {
    const save = MB.G.save;
    const capacity = 24 + 2 * MB.talentRank(save, 'Deep Pockets');
    const carried = Object.values(save.items).reduce((a, n) => a + n, 0);
    const discount = 1 - 0.15 * MB.talentRank(save, 'Workshop Friend');
    return '<div class="screen-scroll">' +
      head('WORKSHOP & BACKPACK', 'Mira Coil crafts second chances: scanners, shields, anchors and sparks. ' +
        'Assign six items to the hotbar (keys 1–6). The campaign never requires crafting to progress.',
        '<span class="chip">' + icon('coin', null, 15) + save.resources.gold + ' gold</span>' +
        '<span class="chip">' + icon('gem', null, 15) + save.resources.crystals + ' crystals</span>' +
        '<span class="chip">' + icon('bag', null, 15) + carried + ' / ' + capacity + ' carried</span>') +
      '<section class="panel brass" style="margin-bottom:15px"><h3>' + icon('bag') + 'Hotbar — click a slot, then an item below</h3>' +
        '<div class="hotbar" style="margin:0;flex-wrap:wrap">' + save.hotbar.map(function (id, i) {
          const item = id && MB.itemById(id);
          return '<button class="ability" data-action="hotbar-clear" data-id="' + i + '" title="Click to clear slot ' + (i + 1) + '">' +
            '<kbd>' + (i + 1) + '</kbd>' + (item ? icon(item.icon, MB.rarityOf(item.rarity).color, 24) : icon('plus', 'var(--muted)', 24)) +
            '<span>' + (item ? esc(item.name) : 'Empty') + '</span>' +
            (item ? '<em class="count">×' + (save.items[id] || 0) + '</em>' : '') + '</button>';
        }).join('') + '</div></section>' +
      '<div class="grid cols3">' + MB.ITEMS.map(function (item) {
        const qty = workshopQty[item.id] || 1;
        const cost = Math.round(item.cost * qty * discount);
        const crystalCost = (item.crystals || 0) * qty;
        const afford = save.resources.gold >= cost && save.resources.crystals >= crystalCost &&
          carried + qty <= capacity;
        return '<article class="panel card static"><div style="display:flex;gap:13px;align-items:flex-start">' +
          MB.ItemGlyph(item.icon, item.rarity, item.name.length) +
          '<div style="flex:1"><strong style="color:' + MB.rarityOf(item.rarity).color + '">' + esc(item.name) +
          '</strong><span class="chip" style="margin-left:8px">×' + (save.items[item.id] || 0) + ' owned</span>' +
          '<p class="muted small" style="margin:5px 0 0">' + esc(item.desc) + '</p></div></div>' +
          '<div style="display:flex;gap:8px;align-items:center;margin-top:13px;flex-wrap:wrap">' +
            '<button class="btn small ghost" data-action="craft-qty" data-id="' + item.id + '" data-delta="-1">−</button>' +
            '<strong style="min-width:26px;text-align:center">' + qty + '</strong>' +
            '<button class="btn small ghost" data-action="craft-qty" data-id="' + item.id + '" data-delta="1">+</button>' +
            '<button class="btn small primary" data-action="craft" data-id="' + item.id + '"' +
              (afford ? '' : ' disabled') + '>' + icon('hammer', '#241A0C', 15) + ' Craft · ' + cost + ' gold' +
              (crystalCost ? ' + ' + crystalCost + '◆' : '') + '</button>' +
            '<button class="btn small cyan" data-action="equip" data-id="' + item.id + '">Equip</button>' +
          '</div>' +
          (!afford ? '<p class="small danger" style="margin:8px 0 0">' +
            (carried + qty > capacity ? 'Backpack full — raise Deep Pockets or use items first.'
              : 'Not enough resources yet. Chests, quests and escapes pay well.') + '</p>' : '') +
          '</article>';
      }).join('') + '</div></div>';
  }
  let achTab = 'achievements';
  function renderAchievements() {
    const save = MB.G.save;
    const tabs = '<div class="tabs">' +
      '<button class="tab' + (achTab === 'achievements' ? ' active' : '') + '" data-action="ach-tab" data-id="achievements">Achievements ' +
        Object.keys(save.achievements).length + '/30</button>' +
      '<button class="tab' + (achTab === 'quests' ? ' active' : '') + '" data-action="ach-tab" data-id="quests">Quests</button></div>';
    if (achTab === 'quests') {
      MB.ensureQuests();
      return '<div class="screen-scroll">' +
        head('QUESTS', 'Three active quests, tracked from real events. Claim rewards once — the ledger prevents double payment.') +
        tabs + '<div class="grid cols3">' + save.quests.filter(q => !q.claimed).map(function (q) {
          const tpl = MB.QUEST_TEMPLATES.find(t => t.id === q.tpl);
          const done = q.progress >= tpl.target;
          return '<article class="panel card static"><h3>' + icon('ledger') + esc(tpl.name) + '</h3>' +
            '<p>' + esc(tpl.text.replace('{n}', tpl.target)) + '</p>' +
            '<div class="progress"><span style="width:' + Math.round(q.progress / tpl.target * 100) + '%"></span></div>' +
            '<div class="kv"><span>Progress</span><strong>' + q.progress + ' / ' + tpl.target + '</strong></div>' +
            '<div class="kv"><span>Reward</span><strong>' + tpl.reward + ' gold</strong></div>' +
            '<button class="btn ' + (done ? 'primary' : 'ghost') + '" data-action="quest-claim" data-id="' +
              tpl.id + '"' + (done ? '' : ' disabled') + '>' +
              (done ? 'Claim Reward' : 'In Progress') + '</button></article>';
        }).join('') + '</div>' +
        '<p class="muted" style="margin-top:14px">Quests completed: ' + save.questsDone +
        ' of ' + MB.QUEST_TEMPLATES.length + ' templates in rotation.</p></div>';
    }
    const pools = ['Campaign', 'Exploration', 'Mechanisms', 'Modes', 'Collection'];
    return '<div class="screen-scroll">' +
      head('ACHIEVEMENTS', 'Thirty badges across five pools. Pin one to track it in the lobby. ' +
        'Each unlock pays 2 echo crystals.') + tabs +
      pools.map(function (pool) {
        const items = MB.ACHIEVEMENTS.filter(a => a.pool === pool);
        const done = items.filter(a => save.achievements[a.id]).length;
        return '<h3 style="letter-spacing:.2em;color:var(--gold);margin:18px 0 10px">' +
          pool.toUpperCase() + ' · ' + done + '/' + items.length + '</h3>' +
          '<div class="grid cols2">' + items.map(function (a) {
            const has = !!save.achievements[a.id];
            const val = MB.metricValue(save, a.metric);
            return '<article class="panel ach-row' + (has ? '' : ' locked') + '">' +
              MB.ItemGlyph(a.icon, has ? 4 : 0, a.name.length) +
              '<div style="flex:1"><strong style="color:' + (has ? 'var(--gold-bright)' : 'var(--text)') + '">' +
              esc(a.name) + '</strong><p class="muted small" style="margin:2px 0 6px">' + esc(a.desc) + '</p>' +
              '<div class="progress"><span style="width:' + Math.min(100, Math.round(val / a.target * 100)) + '%"></span></div></div>' +
              '<div style="text-align:right"><strong>' + Math.min(val, a.target) + '/' + a.target + '</strong><br>' +
              '<button class="btn small ghost" data-action="ach-track" data-id="' + a.id + '">' +
              (save.trackedAchievement === a.id ? 'Tracked' : 'Track') + '</button></div></article>';
          }).join('') + '</div>';
      }).join('') + '</div>';
  }

  /* ---------------- Codex / stats / records / settings / help ---------------- */
  let codexSel = { cat: 'worlds', id: 'verdant' };
  function codexEntries() {
    const save = MB.G.save;
    return {
      worlds: MB.WORLDS.map(w => ({ id: w.id, title: w.name, icon: 'atlas',
        body: '<p><em>' + esc(w.tag) + '</em></p><p>' + esc(w.law) + '</p>' +
          '<p><strong class="gold">Signature mechanisms:</strong> ' + w.mechanisms.join(' · ') + '</p>' +
          '<p><strong class="gold">Boss:</strong> ' + esc(w.boss) + '</p>' +
          '<p class="muted">Decor of this world includes ' + w.decor.slice(0, 8).join(', ') +
          ' and ' + (w.decor.length - 8) + ' more. Floors: ' + w.floorVar.join(', ') +
          '. Walls: ' + w.wallVar.join(', ') + '.</p>' })),
      mechanisms: MB.MECHANISMS.map(m => ({ id: m[0], title: m[1],
        icon: ({ phase:'phase', door:'key', plate:'plate', lever:'gear', rune:'rune',
          secret:'eye', portal:'portal', oneway:'trail', dynamic:'gear', timed:'hourglass',
          fragile:'crack', trap:'trap', bridge:'atlas', plant:'leaf', checkpoint:'marker',
          sanctuary:'heart', altar:'gem', tablet:'book', chest:'chest', supply:'bag',
          ice:'snow', push:'block', water:'wave', rotate:'rotate' })[m[0]] || 'gear',
        body: '<p>' + esc(m[2]) + '</p>' })),
      enemies: MB.ENEMIES.map(e => ({ id: e.id, title: e.name, icon: 'eye',
        body: '<p><strong class="gold">' + esc(MB.worldById(e.world).name) + '</strong> · role: ' + e.role + '</p>' +
          '<p>' + esc(e.diff) + '</p><p class="muted">States: idle → patrol → observe → alert → chase → ' +
          'search → return, plus mechanism-stunned. State is shown by icon, colour and motion.</p>' })),
      critters: MB.CRITTERS.map(c => ({ id: c.id, title: c.name, icon: 'feather',
        body: '<p>' + (save.critters[c.id] ? 'Discovered in ' + esc(MB.worldById(c.world).name) +
          '. Harmless, and entirely unbothered by guardians.'
          : 'Not yet spotted. It lives in ' + esc(MB.worldById(c.world).name) + '.') + '</p>' })),
      stories: MB.STORIES.map(s => ({ id: s.id, title: save.stories[s.id] ? s.title : '✦ Undiscovered Tablet',
        icon: 'book', body: save.stories[s.id]
          ? '<p><em>' + esc(s.text) + '</em></p><p class="muted">From ' + esc(MB.worldById(s.world).name) + '.</p>'
          : '<p>A story tablet sleeps in ' + esc(MB.worldById(s.world).name) +
            '. Read it in the maze to add it here.</p>' })),
      modes: MB.MODES.map(m => ({ id: m.id, title: m.name, icon: m.icon, body: '<p>' + esc(m.desc) + '</p>' })),
      npcs: MB.NPCS.concat(MB.WORLD_NPCS || []).map(n => ({ id: n.id, title: n.name, icon: 'user',
        body: '<p><strong class="gold">' + esc(n.title) + '</strong>' +
          (n.world ? ' · ' + esc(MB.worldById(n.world).name) : ' · The Observatory') +
          '</p><p><em>“' + esc(n.line) + '”</em></p>' }))
    };
  }
  function renderCodex() {
    const cats = [['worlds', 'Worlds'], ['mechanisms', 'Mechanisms'], ['enemies', 'Guardians'],
      ['critters', 'Critters'], ['stories', 'Story Archive'], ['modes', 'Modes'], ['npcs', 'Keepers']];
    const entries = codexEntries()[codexSel.cat] || [];
    const current = entries.find(e => e.id === codexSel.id) || entries[0];
    const idx = entries.indexOf(current);
    return '<div class="screen-scroll">' +
      head('WORLD CODEX', 'The Atlas, annotated: worlds, mechanisms, guardians, critters and the story archive. ' +
        Object.keys(MB.G.save.stories).length + ' / ' + MB.STORIES.length + ' story tablets read.') +
      '<div class="tabs">' + cats.map(c =>
        '<button class="tab' + (codexSel.cat === c[0] ? ' active' : '') + '" data-action="codex-cat" data-id="' +
        c[0] + '">' + c[1] + '</button>').join('') + '</div>' +
      '<div class="codex-layout"><div class="codex-list">' + entries.map(e =>
        '<button class="codex-item' + (current && e.id === current.id ? ' active' : '') +
        '" data-action="codex-item" data-id="' + e.id + '">' + icon(e.icon, null, 15) + ' ' + esc(e.title) + '</button>').join('') +
      '</div>' +
      (current ? '<article class="panel brass"><h3>' + icon(current.icon) + esc(current.title) + '</h3>' +
        '<div style="display:flex;gap:18px;align-items:flex-start">' +
        ((codexSel.cat === 'enemies' || codexSel.cat === 'critters' || codexSel.cat === 'npcs')
          ? '<figure style="margin:0;text-align:center;flex:none">' +
            '<canvas data-codex-art="' + codexSel.cat + ':' + current.id + '" width="220" height="220" ' +
            'style="width:170px;height:170px;border-radius:14px;background:radial-gradient(circle at 50% 34%,rgba(88,214,208,.2),rgba(13,22,36,.7) 74%);border:1px solid rgba(205,166,107,.45)"></canvas>' +
            '<figcaption class="small muted" style="margin-top:5px">' + esc(current.title) + '</figcaption></figure>'
          : '<div style="flex:none">' + MB.ItemGlyph(current.icon, 3, current.title.length) + '</div>') +
        '<div style="font-size:14px;line-height:1.65;min-width:0">' + current.body + '</div></div>' +
        '<div style="display:flex;gap:10px;margin-top:18px">' +
          '<button class="btn ghost" data-action="codex-step" data-delta="-1"' + (idx <= 0 ? ' disabled' : '') + '>← Previous</button>' +
          '<button class="btn ghost" data-action="codex-step" data-delta="1"' + (idx >= entries.length - 1 ? ' disabled' : '') + '>Next →</button>' +
        '</div></article>' : '') +
      '</div></div>';
  }
  function renderStats() {
    const save = MB.G.save, s = save.stats;
    const cards = [
      ['Total play time', MB.formatTime(s.playSeconds), 'hourglass'],
      ['Escapes', s.escapes, 'door'], ['Total steps', s.totalSteps.toLocaleString(), 'steps'],
      ['Tiles mapped', s.totalExplored.toLocaleString(), 'map'],
      ['Fastest escape', s.bestTime ? MB.formatTime(s.bestTime) : '—', 'zap'],
      ['Best score', s.bestScore.toLocaleString(), 'trophy'],
      ['Deepest Endless', 'Floor ' + s.bestEndless, 'spiral'],
      ['Campaign stars', MB.totalStars(save) + ' / 72', 'star'],
      ['Relics', Object.keys(save.relics).length + ' / ' + MB.RELICS.length, 'gem'],
      ['Achievements', Object.keys(save.achievements).length + ' / 30', 'trophy'],
      ['Phase shifts', s.phaseShifts, 'phase'], ['Secrets found', s.secretsFound, 'secret'],
      ['Items used', s.itemsUsed, 'bag'], ['Hints used', s.hintsUsed, 'eye'],
      ['Daily streak', s.dailyStreak + ' day(s)', 'sun'], ['Falls', s.deaths, 'heart']
    ];
    const worldBars = MB.WORLDS.map(function (w) {
      const done = MB.LEVELS.filter(l => l.world === w.id && save.levels[l.id] && save.levels[l.id].stars > 0).length;
      return '<div class="bar-row"><span>' + esc(w.name.replace('The ', '')) + '</span>' +
        '<div class="progress"><span style="width:' + Math.round(done / 6 * 100) + '%"></span></div>' +
        '<strong>' + done + '/6</strong></div>';
    }).join('');
    const recent = save.history.slice(0, 8);
    const maxScore = Math.max(1, ...recent.map(h => h.score));
    return '<div class="screen-scroll">' +
      head('STATISTICS', 'Every number below comes from your real expeditions. No invented rivals, no padded totals.') +
      '<div class="stat-grid">' + cards.map(c => statCard(c[0], c[1], c[2])).join('') + '</div>' +
      '<div class="grid cols2" style="margin-top:15px">' +
        '<section class="panel"><h3>' + icon('atlas') + 'World Completion</h3>' + worldBars + '</section>' +
        '<section class="panel"><h3>' + icon('chart') + 'Recent Run Scores</h3>' +
          (recent.length ? recent.map(h =>
            '<div class="bar-row"><span>' + esc(h.title) + '</span>' +
            '<div class="progress"><span style="width:' + Math.round(h.score / maxScore * 100) + '%"></span></div>' +
            '<strong>' + h.score.toLocaleString() + '</strong></div>').join('')
            : '<div class="empty-state">' + icon('chart', null, 40) + '<h3>No runs yet</h3>' +
              '<p>Your first escape will chart itself here.</p></div>') +
        '</section></div></div>';
  }
  let recordFilter = { mode: 'all', sort: 'recent' };
  function renderRecords() {
    const save = MB.G.save;
    let rows = save.history.filter(h => recordFilter.mode === 'all' || h.mode === recordFilter.mode);
    if (recordFilter.sort === 'time') rows = rows.slice().sort((a, b) => a.time - b.time);
    if (recordFilter.sort === 'steps') rows = rows.slice().sort((a, b) => a.steps - b.steps);
    if (recordFilter.sort === 'score') rows = rows.slice().sort((a, b) => b.score - a.score);
    return '<div class="screen-scroll">' +
      head('LOCAL RECORDS', 'Your personal record stones — stored only on this device, labelled honestly as local. ' +
        'Re-challenge any seed from Custom Maze.') +
      '<div class="toolbar">' +
        '<select id="record-mode" data-record-filter="mode">' +
          [['all', 'All modes']].concat(MB.MODES.map(m => [m.id, m.name]))
            .map(o => '<option value="' + o[0] + '"' + (recordFilter.mode === o[0] ? ' selected' : '') +
              '>' + o[1] + '</option>').join('') + '</select>' +
        '<select id="record-sort" data-record-filter="sort">' +
          [['recent', 'Sort: recent'], ['time', 'Sort: fastest'], ['steps', 'Sort: fewest steps'], ['score', 'Sort: best score']]
            .map(o => '<option value="' + o[0] + '"' + (recordFilter.sort === o[0] ? ' selected' : '') +
              '>' + o[1] + '</option>').join('') + '</select>' +
      '</div>' +
      (rows.length ? '<section class="panel" style="padding:6px 14px"><table class="records">' +
        '<tr><th>Run</th><th>Mode</th><th>Result</th><th>Time</th><th>Steps</th><th>Explore</th><th>Score</th><th>Seed</th></tr>' +
        rows.map(h => '<tr><td>' + esc(h.title) + '</td><td>' + esc(h.mode) + '</td><td>' +
          (h.won ? '<span class="success">Escaped</span>' : '<span class="danger">Fell</span>') +
          '</td><td>' + MB.formatTime(h.time) + '</td><td>' + h.steps + '</td><td>' + h.explore +
          '%</td><td>' + h.score.toLocaleString() + '</td><td class="muted">' + esc(h.seed || '') +
          '</td></tr>').join('') + '</table></section>'
        : '<div class="empty-state">' + icon('list', null, 44) + '<h3>No records yet</h3>' +
          '<p>Finish any maze and your first record stone will be carved here.</p>' +
          '<button class="btn primary" data-action="begin">' + icon('play', '#241A0C') + ' Begin Expedition</button></div>') +
      '</div>';
  }
  function settingRow(label, sub, control) {
    return '<div class="setting-row"><label>' + label + (sub ? '<small>' + sub + '</small>' : '') +
      '</label>' + control + '</div>';
  }
  function switchHtml(key, on) {
    return '<span class="switch"><input type="checkbox" data-setting="' + key + '"' +
      (on ? ' checked' : '') + '><i></i></span>';
  }
  function rangeHtml(key, val) {
    return '<input type="range" min="0" max="1" step="0.05" value="' + val + '" data-setting-range="' + key + '">';
  }
  function renderSettings() {
    const s = MB.G.save.settings;
    const bindRow = function (action, label) {
      return settingRow(label, '', '<button class="key-bind" data-action="rebind" data-id="' + action + '">' +
        esc(s.keys[action]) + '</button>');
    };
    return '<div class="screen-scroll">' +
      head('SETTINGS', 'Five categories, every control wired to real behaviour and saved locally.',
        '<button class="btn ghost" data-action="save-manage">' + icon('download') + ' Export / Import Save</button>') +
      '<div class="settings-grid">' +
        '<section class="panel"><h3>' + icon('compass') + 'Gameplay</h3>' +
          settingRow('Difficulty', MB.difficultyById(s.difficulty).desc,
            '<select data-setting-select="difficulty">' + MB.DIFFICULTIES.map(d =>
              '<option value="' + d.id + '"' + (s.difficulty === d.id ? ' selected' : '') + '>' + d.name + '</option>').join('') + '</select>') +
          settingRow('Tutorial hints', 'Contextual guidance in early levels', switchHtml('tutorial', s.tutorial)) +
          settingRow('Autosave', 'Profile and in-progress expedition', switchHtml('autosave', s.autosave)) +
          settingRow('Movement speed', '', '<input type="range" min="0.6" max="1.6" step="0.1" value="' +
            s.moveSpeed + '" data-setting-range="moveSpeed">') +
          settingRow('Hints allowed', 'Three grades, score cost only', switchHtml('hints', s.hints)) +
          settingRow('Camera follow', 'Off keeps the camera where you leave it', switchHtml('cameraFollow', s.cameraFollow)) +
          settingRow('Minimap', 'Show the live minimap panel', switchHtml('minimap', s.minimap)) +
        '</section>' +
        '<section class="panel"><h3>' + icon('music') + 'Audio</h3>' +
          settingRow('Master volume', '', rangeHtml('master', s.master)) +
          settingRow('Music volume', '8 procedural themes', rangeHtml('music', s.music)) +
          settingRow('Sound effects', MB.Audio.sfxNames().length + ' synthesized effects', rangeHtml('sfx', s.sfx)) +
          settingRow('Ambience', '', rangeHtml('ambience', s.ambience)) +
          settingRow('Mute all', '', switchHtml('muted', s.muted)) +
          '<p class="small muted">Audio is synthesized live with Web Audio — no files, no network, ' +
          'and it starts only after your first click or key press.</p>' +
        '</section>' +
        '<section class="panel"><h3>' + icon('eye') + 'Graphics</h3>' +
          settingRow('Render quality', 'Particles, shadows and ambient detail',
            '<select data-setting-select="quality">' + ['high', 'medium', 'low'].map(q =>
              '<option value="' + q + '"' + (s.quality === q ? ' selected' : '') + '>' +
              q[0].toUpperCase() + q.slice(1) + '</option>').join('') + '</select>') +
          settingRow('Particle density', '', '<input type="range" min="0" max="1.5" step="0.25" value="' +
            s.particles + '" data-setting-range="particles">') +
          settingRow('Dynamic shadows', '', switchHtml('shadows', s.shadows)) +
          settingRow('Screen shake', '', switchHtml('shake', s.shake)) +
          settingRow('UI animations', '', switchHtml('animations', s.animations)) +
          settingRow('UI scale', '', '<input type="range" min="0.85" max="1.2" step="0.05" value="' +
            s.uiScale + '" data-setting-range="uiScale">') +
          '<div class="setting-row"><label>Fullscreen</label>' +
            '<button class="btn small ghost" data-action="fullscreen">' + icon('fullscreen') + ' Toggle</button></div>' +
        '</section>' +
        '<section class="panel"><h3>' + icon('settings') + 'Controls</h3>' +
          bindRow('up', 'Move up') + bindRow('down', 'Move down') +
          bindRow('left', 'Move left') + bindRow('right', 'Move right') +
          bindRow('phase', 'Phase Shift') + bindRow('interact', 'Interact') +
          bindRow('scan', 'Scan') + bindRow('hint', 'Hint') +
          bindRow('map', 'Full map') + bindRow('marker', 'Place marker') +
          settingRow('Click-to-pathfind', 'Only through explored, legal tiles', switchHtml('mousePath', s.mousePath)) +
          '<button class="btn small ghost" data-action="keys-reset" style="margin-top:10px">' +
            icon('refresh') + ' Restore Default Keys</button>' +
        '</section>' +
        '<section class="panel"><h3>' + icon('heart') + 'Accessibility</h3>' +
          settingRow('High contrast', 'Stronger panels and text', switchHtml('contrast', s.contrast)) +
          settingRow('Reduced motion', 'Calmer transitions and effects', switchHtml('reducedMotion', s.reducedMotion)) +
          settingRow('Colour-blind support', 'Mechanisms always pair colour with shape, icon and motion',
            switchHtml('colorblind', s.colorblind)) +
          settingRow('Large text', '', switchHtml('largeText', s.largeText)) +
          settingRow('Reduced flashing', 'Softens danger pulses', switchHtml('reduceFlash', s.reduceFlash)) +
          settingRow('Interface language / 界面语言', 'Main navigation and HUD labels switch between English and Chinese',
            '<button class="btn small' + (s.lang !== 'zh' ? ' primary' : ' ghost') +
            '" data-action="set-lang" data-id="en">English</button> ' +
            '<button class="btn small' + (s.lang === 'zh' ? ' primary' : ' ghost') +
            '" data-action="set-lang" data-id="zh">中文</button>') +
        '</section>' +
        '<section class="panel"><h3>' + icon('atlas') + 'About & Credits</h3>' +
          '<p><strong class="gold">MAZEBOUND: The Shifting Atlas</strong></p>' +
          '<p class="muted" style="line-height:1.6">An original dual-phase maze adventure. ' +
          'Eight worlds, 48 campaign mazes, seven modes, twenty-four mechanisms, twenty-four guardians, ' +
          'seventy-two relics and one Eternal Door — all artwork and audio generated procedurally in your browser. ' +
          'Runs fully offline from local files; progress lives in local storage with JSON export.</p>' +
          '<p class="small muted">Version 1.0 · Save format v1 · ' +
          (MB.G.saveOk ? 'Local storage healthy.' : 'Local storage unavailable — use Export Save.') + '</p>' +
          '<button class="btn danger" data-action="reset-save">' + icon('refresh') + ' Reset All Progress</button>' +
        '</section>' +
      '</div></div>';
  }
  let helpQuery = '';
  function renderHelp() {
    const list = MB.HELP.filter(h => !helpQuery ||
      (h.title + h.text).toLowerCase().indexOf(helpQuery.toLowerCase()) >= 0);
    return '<div class="screen-scroll">' +
      head('FIELD GUIDE', 'Thirty-two entries covering movement, mechanisms, modes and systems. ' +
        'Rowan Ashfall approves of explorers who read.') +
      '<div class="toolbar"><input type="text" id="help-query" placeholder="Search the guide…" value="' +
        esc(helpQuery) + '" style="min-width:280px">' +
        '<span class="chip">' + list.length + ' entries</span></div>' +
      '<div class="grid cols2">' + list.map(h =>
        '<article class="panel card static"><h3>' + icon('book') + esc(h.title) + '</h3>' +
        '<p style="margin:0;line-height:1.6;color:#D6E0EC">' + esc(h.text) + '</p></article>').join('') +
      '</div>' +
      '<section class="panel brass" style="margin-top:15px"><h3>' + icon('settings') + 'Default Controls</h3>' +
      '<p style="line-height:2"><kbd class="key">W A S D</kbd> / arrows move · <kbd class="key">Space</kbd> Phase Shift · ' +
      '<kbd class="key">E</kbd> interact · <kbd class="key">Q</kbd> scan · <kbd class="key">H</kbd> hint · ' +
      '<kbd class="key">M</kbd> full map · <kbd class="key">Tab</kbd> map layer · <kbd class="key">B</kbd> marker · ' +
      '<kbd class="key">1–6</kbd> items · <kbd class="key">+ / −</kbd> zoom · <kbd class="key">F</kbd> centre · ' +
      '<kbd class="key">Esc</kbd> pause · mouse click walks explored ground.</p></section></div>';
  }

  /* ---------------- Game screen / HUD ---------------- */
  function enterGame() {
    currentScreen = 'game'; MB.G.screen = 'game';
    renderNav(); refreshTop();
    const run = MB.G.run;
    const save = MB.G.save;
    $('#screen').innerHTML =
      '<div class="game-layout">' +
        '<header class="panel hud-top">' +
          '<span style="color:' + run.world.accent + '">' + icon('atlas', run.world.accent, 30) + '</span>' +
          '<div class="hud-title"><h2>' + esc(run.title) + '</h2><p>' + esc(run.subtitle) +
            ' · ' + run.cfg.difficulty.name + ' · seed ' + esc(run.cfg.seed) + '</p></div>' +
          '<div class="hud-stats">' +
            hudStat('Time', 'hud-time', '00:00') + hudStat('Steps', 'hud-steps', '0') +
            hudStat('Score', 'hud-score', '0') + hudStat('Explored', 'hud-explore', '0%') +
            hudStat('Secrets', 'hud-secrets', '0') +
            '<div class="hud-stat"><span>Stability</span><strong id="hud-stability">100</strong>' +
              '<div class="stability-bar" id="stability-bar"><span style="width:100%"></span></div></div>' +
            '<button class="icon-btn" data-action="pause" title="Pause (Esc)">' + icon('pause') + '</button>' +
            '<button class="icon-btn" data-action="restart" title="Restart run">' + icon('refresh') + '</button>' +
            '<button class="icon-btn" data-action="quit-run" title="Return to Observatory">' + icon('home') + '</button>' +
          '</div></header>' +
        '<div class="game-main">' +
          '<aside class="hud-side">' +
            (save.settings.minimap ?
              '<section class="panel"><h3>' + icon('map') + 'Live Map · <span id="map-layer">Material</span></h3>' +
              '<canvas id="minimap" width="440" height="440" title="Click for the full map"></canvas>' +
              '<div class="map-tools">' +
                '<button class="btn small ghost" data-action="map-layer">Layer</button>' +
                '<button class="btn small ghost" data-action="map-zoom" data-delta="0.25">＋</button>' +
                '<button class="btn small ghost" data-action="map-zoom" data-delta="-0.25">−</button>' +
                '<button class="btn small ghost" data-action="full-map">Full</button>' +
              '</div></section>' : '') +
            '<section class="panel"><h3>' + icon('compass') + 'Exploration</h3><div id="hud-explore-card"></div></section>' +
            '<section class="panel"><h3>' + icon('rune') + 'World Law</h3>' +
              '<canvas id="law-art" width="460" height="90" class="panel-art"></canvas>' +
              '<p style="margin:0;line-height:1.45;color:#D6E0EC;font-size:11.5px">' + esc(run.world.law) + '</p>' +
              '<div class="legend">' +
                [['door','Exit','#FFE9B0'],['key','Key','#E8C98A'],['chest','Chest','#FF9A5C'],
                 ['rune','Rune','#9C7CFF'],['portal','Portal','#58D6D0'],['gem','Relic','#FF8FA3'],
                 ['trap','Trap','#E56B65'],['phase','Phase','#B8A2FF'],['coin','Gold','#FFD166'],
                 ['eye','Secret','#7BC47F']].map(function (l) {
                   return '<span style="color:' + l[2] + '">' + icon(l[0], l[2], 13) + l[1] + '</span>';
                 }).join('') +
              '</div></section>' +
            '<section class="panel"><h3>' + icon('shield') + 'Guardians & Wildlife</h3>' +
              '<div class="gallery" id="hud-enemies"></div></section>' +
          '</aside>' +
          '<section class="maze-stage" id="maze-stage">' +
            '<canvas id="maze-canvas" aria-label="Maze play area"></canvas>' +
            '<div class="phase-badge" id="phase-badge">' + icon('phase', null, 16) +
              '<span id="phase-label">MATERIAL REALM</span></div>' +
            '<div class="tutorial-banner" id="tutorial-banner" hidden></div>' +
          '</section>' +
          '<aside class="hud-side">' +
            '<section class="panel"><h3>' + icon('door') + 'Objective</h3>' +
              '<div class="objective-art">' + MB.ItemGlyph('door', 4, 7) +
              '<div><p class="objective-main" id="hud-objective" style="margin:0"></p>' +
              '<p class="small" style="color:var(--cyan);margin:4px 0 0" id="hud-optional"></p></div></div>' +
              '<div class="progress-rings" id="hud-rings"></div>' +
              '<div class="icon-strip">' + MB.WORLDS.map(function (w) {
                return '<span title="' + esc(w.name) + '">' +
                  icon(MB.worldUnlocked(save, w.id) ? 'door' : 'lock', w.accent, 17) + '</span>';
              }).join('') +
              [['star','#FFD166'],['gem','#FF8FA3'],['coin','#E8C98A'],['trophy','#FFD166'],
               ['heart','#FF8FA3'],['shield','#58A6D6'],['key','#E8C98A'],['rune','#9C7CFF'],
               ['portal','#58D6D0'],['chest','#FF9A5C'],['eye','#7BC47F'],['compass','#7BC47F']]
              .map(function (l) { return '<span>' + icon(l[0], l[1], 17) + '</span>'; }).join('') +
              '</div></section>' +
            '<section class="panel"><h3>' + icon('gear') + 'Mechanism State</h3>' +
              '<div class="mech-grid" id="hud-mech-grid"></div><div id="hud-mech"></div></section>' +
            '<section class="panel"><h3>' + icon('bag') + 'Backpack</h3><div id="hud-bag"></div></section>' +
            '<section class="panel"><h3>' + icon('list') + 'Expedition Log</h3>' +
              '<div class="log-list" id="hud-log"></div></section>' +
          '</aside>' +
        '</div>' +
        '<footer class="panel hud-bottom">' +
          abilityBtn('phase', 'phase', 'Phase Shift', 'Space', true) +
          abilityBtn('interact', 'key', 'Interact', 'E') +
          abilityBtn('scan', 'scan', 'Scan', 'Q') +
          abilityBtn('hint', 'eye', 'Hint', 'H') +
          abilityBtn('marker', 'marker', 'Marker', 'B') +
          abilityBtn('full-map', 'map', 'Map', 'M') +
          '<div class="bottom-strip">' +
            '<span class="strip-chip" style="color:' + run.world.accent + '">' +
              icon('atlas', run.world.accent, 15) + esc(run.world.name) + '</span>' +
            '<span class="strip-chip" style="color:#FFD166">' + icon('star', '#FFD166', 15) +
              MB.totalStars(save) + ' stars</span>' +
            '<span class="strip-chip" style="color:#58D6D0">' + icon('gem', '#58D6D0', 15) +
              save.resources.crystals + ' crystals</span>' +
            '<span class="strip-chip" style="color:#E8C98A">' + icon('coin', '#E8C98A', 15) +
              save.resources.gold + ' gold</span>' +
            '<span class="strip-chip" style="color:#FF8FA3">' + icon('heart', '#FF8FA3', 15) +
              esc(run.cfg.difficulty.name) + '</span>' +
            '<span class="strip-keys"><kbd class="key">WASD</kbd> move · click ground to walk · ' +
            '<kbd class="key">Space</kbd> phase · <kbd class="key">E</kbd> interact · ' +
            '<kbd class="key">Q</kbd> scan · <kbd class="key">H</kbd> hint · ' +
            '<kbd class="key">M</kbd> map · <kbd class="key">+/−</kbd> zoom · <kbd class="key">F</kbd> centre</span>' +
          '</div>' +
          '<div class="hotbar" id="hud-hotbar"></div>' +
        '</footer>' +
        '<div class="footer-extra">' +
          '<section class="panel extra-col"><h3>' + icon('atlas') + 'Eight Worlds</h3>' +
            '<div class="extra-icons">' + MB.WORLDS.map(function (w) {
              const done = MB.LEVELS.filter(l => l.world === w.id &&
                save.levels[l.id] && save.levels[l.id].stars > 0).length;
              return '<span style="color:' + w.accent + '">' +
                icon(MB.worldUnlocked(save, w.id) ? 'door' : 'lock', w.accent, 17) +
                '<b>' + done + '/6</b></span>';
            }).join('') + '</div></section>' +
          '<section class="panel extra-col"><h3>' + icon('gem') + 'Collection</h3>' +
            '<div class="extra-icons">' +
            [['gem','#FF8FA3',Object.keys(save.relics).length + '/' + MB.RELICS.length],
             ['trophy','#FFD166',Object.keys(save.achievements).length + '/' + MB.ACHIEVEMENTS.length],
             ['star','#FFE9B0',MB.totalStars(save) + '/144'],
             ['atlas','#E8C98A',save.resources.shards + '/' + MB.WORLDS.length],
             ['coin','#E8C98A',save.resources.gold],
             ['heart','#FF8FA3','Lv.' + save.level]]
            .map(function (l) {
              return '<span style="color:' + l[1] + '">' + icon(l[0], l[1], 17) +
                '<b>' + l[2] + '</b></span>';
            }).join('') + '</div></section>' +
          '<section class="panel extra-col"><h3>' + icon('compass') + 'This Run</h3>' +
            '<div class="extra-icons" id="extra-run"></div></section>' +
          '<section class="panel extra-col"><h3>' + icon('spark') + 'Mechanisms</h3>' +
            '<div class="extra-icons">' +
            [['door','#FFE9B0'],['key','#E8C98A'],['chest','#FF9A5C'],['rune','#9C7CFF'],
             ['portal','#58D6D0'],['gem','#FF8FA3'],['trap','#E56B65'],['phase','#B8A2FF'],
             ['coin','#FFD166'],['eye','#7BC47F'],['snow','#BFEFFF'],['wave','#58A6D6'],
             ['block','#C9A86A'],['rotate','#9C7CFF'],['shield','#58A6D6'],['lantern','#FFD166']]
            .map(function (l) { return '<span>' + icon(l[0], l[1], 17) + '</span>'; }).join('') +
            '</div></section>' +
        '</div>' +
      '</div>';
    sizeMazeCanvas();
    refreshHud(); refreshLog();
    if (run.cfg.level && run.cfg.level.features.teach && save.settings.tutorial)
      tutorialHint(run.cfg.level.features.teach);
  }
  function hudStat(label, id, value) {
    return '<div class="hud-stat"><span>' + label + '</span><strong id="' + id + '">' + value + '</strong></div>';
  }
  const ABILITY_ICONS = {
    'phase': [['phase','#9C7CFF'],['eye','#B8A2FF'],['star','#FFD166']],
    'interact': [['key','#E8C98A'],['chest','#FF9A5C'],['door','#FFE9B0']],
    'scan': [['scan','#58D6D0'],['eye','#7BC47F'],['map','#58A6D6']],
    'hint': [['eye','#FFD166'],['marker','#FF8FA3'],['compass','#7BC47F']],
    'marker': [['marker','#FF8FA3'],['map','#58D6D0'],['star','#FFD166']],
    'full-map': [['map','#58D6D0'],['atlas','#E8C98A'],['compass','#7BC47F']]
  };
  const ABILITY_DESC = {
    'phase': 'Swap realm walls', 'interact': 'Use / open / talk',
    'scan': 'Reveal nearby tiles', 'hint': 'Show next step',
    'marker': 'Drop a map pin', 'full-map': 'Open full atlas'
  };
  function abilityBtn(action, ic, label, key, phase) {
    return '<button class="ability' + (phase ? ' phase-btn' : '') + '" data-action="' + action + '">' +
      '<span class="ability-top">' + (ABILITY_ICONS[action] || []).map(function (l) {
        return icon(l[0], l[1], 16);
      }).join('') + '<kbd>' + key + '</kbd></span>' +
      icon(ic, null, 30) + '<span>' + label + '</span>' +
      '<small class="ability-desc">' + (ABILITY_DESC[action] || '') + '</small>' +
      '<span class="ability-icons">' + (ABILITY_ICONS[action] || []).map(function (l) {
        return icon(l[0], l[1], 15);
      }).join('') + '</span>' +
      '<i class="ability-bar"><b></b></i>' +
      '<span class="ability-foot">' + icon('star', '#FFD166', 14) +
      '<small>READY</small>' + icon('spark', '#FF8FA3', 14) + '</span></button>';
  }
  function sizeMazeCanvas() {
    const cv = $('#maze-canvas'), stage = $('#maze-stage');
    if (!cv || !stage) return;
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    cv.width = Math.max(320, Math.floor(rect.width * dpr));
    cv.height = Math.max(240, Math.floor(rect.height * dpr));
  }
  let mapLayer = null, mapZoom = 1;
  function refreshHud() {
    const run = MB.G.run;
    if (!run || currentScreen !== 'game') return;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('hud-time', MB.formatTime(run.time));
    set('hud-steps', run.steps);
    set('hud-score', run.score.toLocaleString());
    set('hud-explore', (run.explorePct || 0) + '%');
    set('hud-secrets', run.secretsFound);
    set('hud-stability', Math.ceil(run.stability) + '/' + run.maxStability);
    const bar = $('#stability-bar');
    if (bar) {
      bar.querySelector('span').style.width =
        Math.max(0, run.stability / run.maxStability * 100) + '%';
      bar.classList.toggle('low', run.stability < run.maxStability * 0.32);
    }
    const badge = $('#phase-badge');
    if (badge) {
      badge.classList.toggle('echo', run.phase === 1);
      set('phase-label', run.phase === 1 ? 'ECHO REALM' : 'MATERIAL REALM');
    }
    set('map-layer', (mapLayer == null ? run.phase : mapLayer) === 1 ? 'Echo' : 'Material');
    set('hud-objective', run.objectiveText || '');
    set('hud-optional', run.cfg.level ? 'Optional: ' + run.cfg.level.optional :
      run.cfg.challenge ? 'Rule: ' + run.cfg.challenge.rule :
      run.mode === 'endless' ? 'Boons: ' + (run.boons.length ? run.boons.map(b =>
        (MB.BOONS.find(x => x.id === b) || {}).name).join(', ') : 'none yet') : '');
    const keysHeld = Object.keys(run.keysHeld).filter(k => run.keysHeld[k] > 0)
      .map(k => k + ' ×' + run.keysHeld[k]).join(', ') || 'none';
    const exploreCard = $('#hud-explore-card');
    if (exploreCard) exploreCard.innerHTML =
      kv(icon('map', '#58D6D0', 14) + ' Tiles mapped', run.explored[run.phase].size,
        miniBar(run.explorePct || 0, '#58D6D0') + '<small>of ' +
        (run.maze.w * run.maze.h) + '</small>') +
      kv(icon('compass', '#7BC47F', 14) + ' Exploration', (run.explorePct || 0) + '%',
        miniBar(run.explorePct || 0, '#7BC47F') + '<small>' +
        (run.phase === 1 ? 'Echo map' : 'Material map') + '</small>') +
      kv(icon('key', '#E8C98A', 14) + ' Keys held', keysHeld,
        MB.SIGILS.map(function (sg) {
          return '<span style="opacity:' + ((run.keysHeld[sg] || 0) > 0 ? 1 : 0.25) + '">' +
            icon('key', MB.SIGIL_COLORS[sg], 13) + '</span>';
        }).join('')) +
      kv(icon('rune', '#9C7CFF', 14) + ' Runes lit',
        run.runesLit.size + '/' + (run.maze.objectiveRunes || 0),
        pips(run.runesLit.size, run.maze.objectiveRunes || 0, 'rune', '#9C7CFF') +
        (run.maze.objectiveRunes ? '' : '<small>exit open</small>')) +
      kv(icon('chest', '#FF9A5C', 14) + ' Chests opened', run.chestsCount,
        pips(run.chestsCount, Math.max(run.chestsCount, 3), 'chest', '#FF9A5C')) +
      kv(icon('coin', '#FFD166', 14) + ' Gold found', run.gold,
        pips(Math.min(6, Math.ceil(run.gold / 25)), 6, 'coin', '#FFD166') +
        '<small>' + (run.crystals || 0) + ' crystals</small>') +
      kv(icon('marker', '#58D6D0', 14) + ' Position', (run.player.x + 1) + ', ' + (run.player.y + 1),
        '<small>' + esc(run.world.name) + ' · ' + run.maze.w + '×' + run.maze.h + '</small>') +
      '<div class="bar" style="height:7px;border-radius:4px;background:#0D1624;overflow:hidden;margin:6px 0 5px">' +
        '<i style="display:block;height:100%;width:' + (run.explorePct || 0) +
        '%;background:linear-gradient(90deg,#58D6D0,#7BC47F,#FFD166,#FF8FA3)"></i></div>' +
      '<div class="icon-strip">' +
        [['door','#FFE9B0'],['key','#E8C98A'],['chest','#FF9A5C'],['rune','#9C7CFF'],
         ['portal','#58D6D0'],['gem','#FF8FA3'],['trap','#E56B65'],['phase','#B8A2FF'],
         ['coin','#FFD166'],['eye','#7BC47F'],['shield','#58A6D6'],['compass','#7BC47F'],
         ['lantern','#FFD166'],['map','#58D6D0'],['star','#FFE9B0'],['heart','#FF8FA3'],
         ['snow','#BFEFFF'],['wave','#58A6D6'],['block','#C9A86A'],['rotate','#9C7CFF'],
         ['bag','#FF9A5C'],['trophy','#FFD166']]
        .map(function (l) {
          return '<span title="' + l[0] + '">' + icon(l[0], l[1], 17) + '</span>';
        }).join('') + '</div>' +
      '<div class="sigil-row">' + MB.SIGILS.map(function (sg) {
        const has = (run.keysHeld[sg] || 0) > 0;
        return '<span class="sigil-slot' + (has ? ' has' : '') + '" style="color:' +
          MB.SIGIL_COLORS[sg] + ';border-color:' + MB.SIGIL_COLORS[sg] + '">' +
          icon('key', MB.SIGIL_COLORS[sg], 15) + sg + (has ? ' ×' + run.keysHeld[sg] : '') + '</span>';
      }).join('') + '</div>';
    const mechGrid = $('#hud-mech-grid');
    if (mechGrid) {
      const cells = [
        ['door', '#FFE9B0', run.exitOpen() ? 'OPEN' : 'SEALED', 'Exit', run.exitOpen()],
        ['key', '#E8C98A', run.doorsOpen.size + run.gatesOpen.size, 'Gates', run.gatesOpen.size > 0],
        ['plate', '#65C8A0', run.platesLit.size, 'Plates', run.platesLit.size > 0],
        ['eye', '#7BC47F', run.secretsOpen.size, 'Secrets', run.secretsOpen.size > 0],
        ['phase', '#B8A2FF', run.phaseShifts, 'Shifts', run.phase === 1],
        ['rune', '#9C7CFF', run.runesLit.size, 'Runes', run.runesLit.size > 0],
        ['shield', '#58D6D0', run.shieldOn ? 'ON' : '—', 'Shield', run.shieldOn],
        ['hint', '#FFD166', run.hintsUsed, 'Hints', false]
      ];
      mechGrid.innerHTML = cells.map(function (c) {
        return '<div class="mech-cell' + (c[4] ? ' on' : '') + '">' + icon(c[0], c[1], 20) +
          '<b style="color:' + c[1] + '">' + c[2] + '</b><small>' + c[3] + '</small></div>';
      }).join('');
    }
    const rings = $('#hud-rings');
    if (rings) {
      const runePct = run.maze.objectiveRunes ? Math.round(run.runesLit.size / run.maze.objectiveRunes * 100) : 100;
      rings.innerHTML =
        '<div class="ring"><b>' + (run.explorePct || 0) + '%</b><div class="bar"><i style="width:' +
          (run.explorePct || 0) + '%"></i></div>Explored</div>' +
        '<div class="ring"><b>' + runePct + '%</b><div class="bar"><i style="width:' + runePct +
          '%;background:linear-gradient(90deg,#9C7CFF,#FF8FA3)"></i></div>Runes</div>' +
        '<div class="ring"><b>' + Math.ceil(run.stability) + '</b><div class="bar"><i style="width:' +
          Math.max(0, run.stability / run.maxStability * 100) +
          '%;background:linear-gradient(90deg,#65C8A0,#FFD166)"></i></div>Stability</div>';
    }
    paintGalleries(run);
    const extraRun = $('#extra-run');
    if (extraRun) extraRun.innerHTML =
      [['steps','#58D6D0',run.steps],['hourglass','#E8C98A',MB.formatTime(run.time)],
       ['star','#FFD166',run.score],['coin','#FFD166',run.gold],
       ['gem','#FF8FA3',run.crystals || 0],['heart','#FF8FA3',Math.round(run.stability)]]
      .map(function (l) {
        return '<span style="color:' + l[1] + '">' + icon(l[0], l[1], 17) +
          '<b>' + l[2] + '</b></span>';
      }).join('');
    const mech = $('#hud-mech');
    if (mech) mech.innerHTML =
      kv(icon('portal', '#58D6D0', 14) + ' Portals used', run.portalsUsed || 0,
        pips(Math.min(5, run.portalsUsed || 0), 5, 'portal', '#58D6D0') +
        '<small>pairs teleport</small>') +
      kv(icon('trap', '#E56B65', 14) + ' Traps sprung', run.trapsSprung || 0,
        pips(Math.min(5, run.trapsSprung || 0), 5, 'trap', '#E56B65') +
        '<small>stability ' + Math.round(run.stability) + '</small>') +
      kv(icon('star', '#FFD166', 14) + ' Realm', run.phase === 1 ?
        '<span class="echo">Echo</span>' : '<span class="cyan">Material</span>',
        '<small>' + (run.phaseShifts || 0) + ' shifts · Space to swap</small>');
    const bag = $('#hud-bag');
    if (bag) {
      const items = MB.ITEMS.filter(i => MB.G.save.items[i.id] > 0);
      bag.innerHTML = items.length ? '<div class="bag-grid">' + items.slice(0, 3).map(i =>
        '<button class="bag-tile" data-action="use-item" data-id="' + i.id + '" title="' +
        esc(i.name + ' — ' + i.desc) + '">' + MB.ItemGlyph(i.icon, i.rarity, i.name.length) +
        '<span>' + esc(i.name) + '</span><b>×' + MB.G.save.items[i.id] + '</b></button>').join('') + '</div>'
        : '<p class="muted small" style="margin:0">Empty. Craft supplies in the Workshop.</p>';
    }
    const hotbar = $('#hud-hotbar');
    if (hotbar) hotbar.innerHTML = MB.G.save.hotbar.map(function (id, i) {
      const item = id && MB.itemById(id);
      return '<button class="ability" data-action="use-item" data-id="' + (id || '') + '" ' +
        (item ? 'title="' + esc(item.name + ' — ' + item.desc) + '"' : 'disabled') + '>' +
        '<span class="ability-top">' + icon('bag', '#FF9A5C', 15) +
        icon('star', '#FFD166', 15) + '<kbd>' + (i + 1) + '</kbd></span>' +
        (item ? icon(item.icon, MB.rarityOf(item.rarity).color, 30) : icon('plus', 'var(--muted)', 30)) +
        '<span>' + (item ? esc(item.name.split(' ')[0]) : 'Empty') + '</span>' +
        '<small class="ability-desc">' + (item ? esc(item.desc.split('.')[0]) : 'Assign in Workshop') + '</small>' +
        '<span class="ability-icons">' + icon('gem', '#FF8FA3', 15) +
        icon('coin', '#E8C98A', 15) + icon('heart', '#FF8FA3', 15) + '</span>' +
        '<i class="ability-bar"><b></b></i>' +
        '<span class="ability-foot">' + icon('star', '#FFD166', 14) +
        '<small>' + (item ? '×' + (MB.G.save.items[id] || 0) + ' READY' : 'EMPTY') + '</small>' +
        icon('spark', '#FF8FA3', 14) + '</span></button>';
    }).join('');
  }
  function kv(k, v, mid) {
    return '<div class="kv"><span>' + k + '</span>' +
      '<span class="kv-mid">' + (mid || '') + '</span>' +
      '<strong>' + v + '</strong></div>';
  }
  function pips(n, total, ic, col) {
    let out = '';
    for (let i = 0; i < Math.max(total, n); i++) {
      out += '<span style="opacity:' + (i < n ? 1 : 0.25) + '">' + icon(ic, col, 13) + '</span>';
    }
    return out;
  }
  function miniBar(pct, col) {
    return '<span class="kv-minibar"><i style="width:' + Math.max(0, Math.min(100, pct)) +
      '%;background:' + col + '"></i></span>';
  }
  let gallerySig = '';
  function paintPanelArt(run) {
    const cv = $('#law-art');
    if (!cv || cv.dataset.done) return;
    cv.dataset.done = '1';
    const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, MB.shade(run.world.floor, 10));
    g.addColorStop(1, MB.shade(run.world.fog, 18));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 46; i++) {
      ctx.globalAlpha = 0.25 + (i % 5) * 0.12;
      ctx.fillStyle = ['#FFD166', '#58D6D0', '#FF8FA3', '#9C7CFF', '#7BC47F'][i % 5];
      ctx.beginPath();
      ctx.arc((i * 97) % W, (i * 53) % (H - 26), 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = MB.shade(run.world.floor, 52);
    ctx.fillRect(0, H - 26, W, 26);
    const keeper = (MB.WORLD_NPCS || []).find(n => n.world === run.world.id);
    if (keeper) MB.drawFigure(ctx, W * 0.12, 50, 66, { cape: keeper.color, trim: keeper.trim, hood: keeper.color, hat: keeper.hat, particle: keeper.trim }, [1, 0], 0, 0);
    MB.drawFigure(ctx, W * 0.34, 50, 62, MB.skinById(MB.G.save.skin), [1, 0], 0.4, 1);
    const foe = MB.ENEMIES.find(e => e.world === run.world.id);
    if (foe) MB.drawEnemyFigure(ctx, W * 0.58, 50, 62, foe, 'patrol', 1, 0);
    const crit = MB.CRITTERS.find(c => c.world === run.world.id);
    if (crit) MB.drawCritter(ctx, W * 0.8, 54, 52, crit, 1);
    const foe2 = MB.ENEMIES.filter(e => e.world === run.world.id)[1];
    if (foe2) MB.drawEnemyFigure(ctx, W * 0.94, 50, 56, foe2, 'alert', 2, 1);
  }
  function paintGalleries(run) {
    paintPanelArt(run);
    const sig = run.enemies.map(e => e.def.id + ':' + e.state).join('|') + '#' +
      run.critters.map(c => c.def.id).join('|') + '#' + run.phase;
    if (sig === gallerySig) return;
    gallerySig = sig;
    const eg = $('#hud-enemies'), cg = eg;
    if (eg) {
      const seen = {};
      const list = run.enemies.filter(function (e) {
        if (seen[e.def.id]) return false; seen[e.def.id] = 1; return true;
      }).slice(0, 6);
      eg.innerHTML = list.length ? list.map(function (e) {
        return '<figure><canvas width="104" height="104" data-enemy="' + e.def.id +
          '" data-state="' + e.state + '"></canvas><figcaption>' + esc(e.def.name) +
          '<small class="state-' + e.state + '">' + e.state + ' · ' + esc(e.def.role) +
          '</small></figcaption></figure>';
      }).join('') : '<p class="muted small" style="margin:0">No guardians in this maze.</p>';
      eg.querySelectorAll('canvas[data-enemy]').forEach(function (cv) {
        const def = MB.ENEMIES.find(d => d.id === cv.dataset.enemy);
        if (def) MB.drawEnemyFigure(cv.getContext('2d'), 52, 56, 84, def,
          cv.dataset.state, performance.now() / 1000, run.phase);
      });
    }
    if (cg) {
      const seen = {};
      const list = run.critters.filter(function (c) {
        if (seen[c.def.id]) return false; seen[c.def.id] = 1; return true;
      }).slice(0, 6);
      cg.innerHTML += list.length ? list.map(function (c) {
        return '<figure><canvas width="104" height="104" data-critter="' + c.def.id +
          '"></canvas><figcaption>' + esc(c.def.name) + '<small>harmless</small></figcaption></figure>';
      }).join('') : '';
      cg.querySelectorAll('canvas[data-critter]').forEach(function (cv) {
        const def = MB.CRITTERS.find(d => d.id === cv.dataset.critter);
        if (def) MB.drawCritter(cv.getContext('2d'), 52, 56, 76, def, performance.now() / 1000);
      });
    }
  }
  function refreshLog() {
    const el = $('#hud-log');
    if (!el || !MB.G.run) return;
    el.innerHTML = MB.G.run.log.map(l =>
      '<div><time>' + MB.formatTime(l.at) + '</time>' + esc(l.text) + '</div>').join('');
  }
  function tutorialHint(stage) {
    const banner = $('#tutorial-banner');
    if (!banner) return;
    const texts = {
      move: '<b>Move</b> with WASD or arrow keys. The map fills in as you explore — find the golden exit.',
      secret: '<b>Secret walls</b> crack where they hide. Face one and press <b>E</b>, or scan with <b>Q</b>.',
      rune: '<b>Rune nodes</b> unseal the exit. Step on each glowing rune to light it.',
      phase: '<b>Phase Shift</b> with Space. Violet walls exist in only one realm — shift to pass.',
      timed: '<b>Timed gates</b> ride the citadel clock. The ring shows when they open.',
      echo: 'The <b>Echo Realm</b> is thin here. Shift with Space to reveal hidden roads and runes.'
    };
    banner.innerHTML = texts[stage] || '';
    banner.hidden = !texts[stage];
    clearTimeout(banner._timer);
    banner._timer = setTimeout(() => { banner.hidden = true; }, 11000);
  }
  function bumpFeedback() { /* wall bump: sound + tiny shake handled by CSS-free canvas pulse */ }

  /* ---------------- Toasts & modals ---------------- */
  function toast(title, body, ic) {
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = icon(ic || 'bell', 'var(--gold-bright)', 24) +
      '<div><strong>' + esc(title) + '</strong><p>' + esc(body || '') + '</p></div>';
    el.addEventListener('click', () => dismiss());
    box.appendChild(el);
    while (box.children.length > 4) box.firstChild.remove();
    const dismiss = () => { el.classList.add('out'); setTimeout(() => el.remove(), 320); };
    setTimeout(dismiss, 5200);
  }
  function modal(html, opts) {
    opts = opts || {};
    const root = $('#modal-root');
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + '</div>';
    root.appendChild(backdrop);
    modalStack.push(backdrop);
    backdrop.addEventListener('mousedown', function (e) {
      if (e.target === backdrop && !opts.sticky) closeModal();
    });
    const firstBtn = backdrop.querySelector('.modal-actions .btn, .btn');
    if (firstBtn) firstBtn.focus();
    return backdrop;
  }
  function closeModal() {
    const top = modalStack.pop();
    if (top) top.remove();
    if (MB.G.run && !MB.G.run.finished && currentScreen === 'game' && !modalStack.length)
      MB.G.paused = false;
  }
  function confirmModal(title, body, confirmLabel, onConfirm, danger) {
    const el = modal('<h2>' + esc(title) + '</h2><p style="line-height:1.65;color:#D6E0EC">' +
      esc(body) + '</p><div class="modal-actions">' +
      '<button class="btn ghost" data-action="modal-close">Cancel</button>' +
      '<button class="btn ' + (danger ? 'danger' : 'primary') + '" id="confirm-yes">' +
      esc(confirmLabel) + '</button></div>');
    el.querySelector('#confirm-yes').addEventListener('click', function () {
      closeModal(); onConfirm();
    });
  }
  function storyModal(story) {
    MB.G.paused = true;
    modal('<p class="level-num">Story Tablet · ' + esc(MB.worldById(story.world).name) + '</p>' +
      '<h2>' + esc(story.title) + '</h2>' +
      '<p style="font-size:17px;line-height:1.75;font-style:italic;color:#EDE6D6">“' + esc(story.text) + '”</p>' +
      '<p class="muted">Added to the Codex story archive (' +
      Object.keys(MB.G.save.stories).length + ' / 12).</p>' +
      '<div class="modal-actions"><button class="btn primary" data-action="modal-close">Continue Exploring</button></div>');
  }
  function relicModal(relic) {
    MB.G.paused = true;
    modal('<div style="text-align:center">' +
      MB.ItemGlyph('gem', relic.rarity, relic.name.length) +
      '<p class="level-num" style="margin-top:8px">Relic Recovered · ' + MB.rarityOf(relic.rarity).name + '</p>' +
      '<h2 style="color:' + MB.rarityOf(relic.rarity).color + '">' + esc(relic.name) + '</h2>' +
      '<p style="font-size:16.5px;line-height:1.7;font-style:italic">“' + esc(relic.lore) + '”</p>' +
      '<p class="muted">Collection: ' + Object.keys(MB.G.save.relics).length + ' / 40</p></div>' +
      '<div class="modal-actions" style="justify-content:center">' +
      '<button class="btn primary" data-action="modal-close">Treasure It</button></div>');
    const glyph = document.querySelector('.modal .glyph');
    if (glyph) { glyph.style.width = '92px'; glyph.style.height = '92px'; }
  }
  function settlement(result) {
    const run = MB.G.run;
    MB.G.paused = true;
    refreshTop(); pulseResources();
    const isEndlessWin = result.won && result.mode === 'endless';
    const boonChoices = isEndlessWin
      ? MB.BOONS.slice().sort(() => 0.5 - Math.random()).slice(0, 3) : [];
    const html =
      '<p class="level-num" style="text-align:center">' + esc(result.title) + ' · ' +
        esc(run.world.name) + '</p>' +
      '<h2 style="text-align:center">' + (result.won
        ? (result.ending ? 'THE ETERNAL DOOR OPENS' : 'ESCAPED THE ATLAS')
        : 'THE MAZE PREVAILS') + '</h2>' +
      (result.won && result.stars ? '<div class="settlement-stars">' +
        [1, 2, 3].map(i => '<span style="color:' + (i <= result.stars ? 'var(--gold-bright)' : '#3A4A5E') +
          ';text-shadow:' + (i <= result.stars ? '0 0 22px rgba(232,201,138,.8)' : 'none') + '">★</span>').join('') + '</div>' : '') +
      (result.medal ? '<p style="text-align:center" class="gold">' + result.medal + ' medal</p>' : '') +
      (result.newRecord ? '<p style="text-align:center" class="cyan">✦ New personal record ✦</p>' : '') +
      (result.reason ? '<p style="text-align:center;color:#D6E0EC;line-height:1.6">' + esc(result.reason) + '</p>' : '') +
      (result.ending ? '<p style="text-align:center;line-height:1.75;font-style:italic;color:#EDE6D6">' +
        'Behind the Eternal Door is not treasure. It is the first morning — and every path you ever took, ' +
        'laid out like a garden. The Atlas is whole. The thread is yours.</p>' : '') +
      '<canvas id="route-canvas" width="900" height="380" aria-label="Your route through the maze"></canvas>' +
      '<div class="settlement-grid">' +
        statCard('Time', MB.formatTime(result.time), 'hourglass') +
        statCard('Steps', result.steps, 'steps') +
        statCard('Score', result.score.toLocaleString(), 'trophy') +
        statCard('Explored', result.explore + '%', 'map') +
        statCard('Gold earned', '+' + result.gold, 'coin') +
        statCard('Experience', '+' + result.xp + ' XP', 'star') +
      '</div>' +
      (result.unlocks && result.unlocks.length
        ? '<p class="success" style="text-align:center">' + result.unlocks.map(esc).join(' · ') + '</p>' : '') +
      (isEndlessWin
        ? '<h3 style="text-align:center;letter-spacing:.18em;color:var(--gold-bright);margin:14px 0 10px">' +
          'CHOOSE A BOON FOR FLOOR ' + result.nextFloor + '</h3>' +
          '<div class="grid cols3">' + boonChoices.map(b =>
            '<button class="panel card" data-action="boon" data-id="' + b.id + '">' +
            '<strong class="gold">' + esc(b.name) + '</strong>' +
            '<p class="muted small" style="margin:5px 0 0">' + esc(b.desc) + '</p></button>').join('') + '</div>'
        : '') +
      '<div class="modal-actions" style="justify-content:center">' +
        (result.won && run.cfg.level && run.cfg.level.index < 5
          ? '<button class="btn primary" data-action="next-level">' + icon('play', '#241A0C') + ' Next Level</button>' : '') +
        (result.won && run.cfg.level && run.cfg.level.index === 5 &&
          MB.WORLDS[MB.WORLDS.findIndex(w => w.id === run.world.id) + 1]
          ? '<button class="btn primary" data-action="next-world">' + icon('atlas', '#241A0C') + ' Next World</button>' : '') +
        '<button class="btn cyan" data-action="retry-run">' + icon('refresh', '#DFF7F5') +
          (result.won ? ' Replay' : ' Try Again') + '</button>' +
        '<button class="btn ghost" data-action="route-replay">' + icon('trail') + ' Replay Route</button>' +
        '<button class="btn ghost" data-action="settlement-stats">' + icon('chart') + ' Statistics</button>' +
        '<button class="btn ghost" data-action="settlement-home">' + icon('home') + ' Observatory</button>' +
      '</div>';
    modal(html, { sticky: true });
    MB.G.lastResult = result;
    animateRoute(result);
    if (result.won) MB.Audio.music(result.ending ? 'ending' : 'lobby');
  }
  let routeAnim = null;
  function animateRoute(result) {
    if (routeAnim) cancelAnimationFrame(routeAnim);
    const t0 = performance.now();
    const dur = Math.min(4200, 900 + result.route.length * 26);
    const tick = function (now) {
      const frac = Math.min(1, (now - t0) / dur);
      drawRoute(result, frac);
      if (frac < 1) routeAnim = requestAnimationFrame(tick);
    };
    routeAnim = requestAnimationFrame(tick);
  }
  function drawRoute(result, frac) {
    const cv = document.getElementById('route-canvas');
    if (!cv || !MB.G.run) return;
    const ctx = cv.getContext('2d');
    const maze = MB.G.run.maze;
    const sx = cv.width / maze.w, sy = cv.height / maze.h;
    const s = Math.min(sx, sy);
    const ox = (cv.width - s * maze.w) / 2, oy = (cv.height - s * maze.h) / 2;
    ctx.fillStyle = '#0A0F18'; ctx.fillRect(0, 0, cv.width, cv.height);
    for (let y = 0; y < maze.h; y++) for (let x = 0; x < maze.w; x++) {
      const explored = MB.G.run.explored[0].has(x + ',' + y) || MB.G.run.explored[1].has(x + ',' + y);
      if (!explored) continue;
      ctx.fillStyle = maze.grid[y][x] === MB.TILE.WALL ? '#2E4258' : '#1B2A3F';
      ctx.fillRect(ox + x * s, oy + y * s, s - 0.5, s - 0.5);
    }
    const upto = Math.max(1, Math.floor(result.route.length * (frac == null ? 1 : frac)));
    const grad = ctx.createLinearGradient(ox, oy, ox + s * maze.w, oy + s * maze.h);
    grad.addColorStop(0, '#58D6D0'); grad.addColorStop(0.5, '#E8C98A'); grad.addColorStop(1, '#FF8FA3');
    ctx.strokeStyle = grad; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath();
    result.route.slice(0, upto).forEach(function (p, i) {
      const px = ox + (p[0] + 0.5) * s, py = oy + (p[1] + 0.5) * s;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();
    const head = result.route[upto - 1];
    if (head && frac != null && frac < 1) {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ox + (head[0] + 0.5) * s, oy + (head[1] + 0.5) * s, Math.max(4.5, s * 0.46), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#58D6D0'; ctx.lineWidth = 2; ctx.stroke();
    }
    const dot = function (p, col) {
      ctx.fillStyle = col; ctx.beginPath();
      ctx.arc(ox + (p[0] + 0.5) * s, oy + (p[1] + 0.5) * s, Math.max(4, s * 0.42), 0, Math.PI * 2); ctx.fill();
    };
    dot(maze.start, '#58D6D0'); dot(maze.exit, '#FFE9B0');
  }

  /* ---------------- Actions ---------------- */
  function startCampaignLevel(levelId) {
    const diffEl = document.getElementById('loadout-difficulty');
    MB.startRun('campaign', { levelId: levelId,
      difficulty: diffEl ? diffEl.value : MB.G.save.settings.difficulty });
    mapLayer = null; enterGame();
  }
  function pauseMenu() {
    if (!MB.G.run || MB.G.run.finished) return;
    MB.G.paused = true;
    modal('<h2 style="text-align:center">PAUSED</h2>' +
      '<p style="text-align:center" class="muted">' + esc(MB.G.run.title) + ' · ' +
      MB.formatTime(MB.G.run.time) + ' · ' + MB.G.run.steps + ' steps</p>' +
      '<div style="display:flex;flex-direction:column;gap:10px;margin-top:18px">' +
        '<button class="btn primary" data-action="modal-close">' + icon('play', '#241A0C') + ' Resume</button>' +
        '<button class="btn cyan" data-action="full-map">' + icon('map', '#DFF7F5') + ' Full Map</button>' +
        '<button class="btn ghost" data-action="pause-help">' + icon('book') + ' Field Guide</button>' +
        '<button class="btn ghost" data-action="pause-settings">' + icon('settings') + ' Settings</button>' +
        '<button class="btn ghost" data-action="restart">' + icon('refresh') + ' Restart Run</button>' +
        '<button class="btn danger" data-action="quit-run">' + icon('home') + ' Abandon & Return</button>' +
      '</div>');
  }
  function fullMap() {
    const run = MB.G.run;
    if (!run) return;
    MB.G.paused = true;
    const el = modal('<h2>ATLAS MAP</h2>' +
      '<p class="muted">Explored ground only — the unknown stays unknown. ' +
      'Layer: <strong class="cyan" id="fullmap-layer">' +
      ((mapLayer == null ? run.phase : mapLayer) === 1 ? 'Echo' : 'Material') + '</strong> · ' +
      (run.explorePct || 0) + '% explored · position ' + (run.player.x + 1) + ', ' + (run.player.y + 1) + '</p>' +
      '<canvas id="fullmap-canvas" width="760" height="760" style="width:100%;border-radius:12px;border:1px solid #37506E"></canvas>' +
      '<p class="small muted">Legend: <span class="gold">◆ exit</span> · <span class="cyan">◆ portal/rune</span> · ' +
      '<span class="echo">◆ phase</span> · <span class="danger">◆ trap</span> · coloured sigils are sealed gates.</p>' +
      '<div class="modal-actions">' +
        '<button class="btn ghost" data-action="map-layer-full">Switch Layer (Tab)</button>' +
        '<button class="btn ghost" data-action="marker-clear">Clear Markers</button>' +
        '<button class="btn primary" data-action="modal-close">Back to the Maze</button></div>');
    const cv = el.querySelector('#fullmap-canvas');
    MB.RenderMinimap(cv, run, mapLayer, 1, null);
  }
  function npcDialog(npc) {
    MB.Audio.sfx('open');
    const el = modal('<div style="display:flex;gap:20px;align-items:flex-start">' +
      '<canvas data-npc="' + npc.id + '" width="200" height="200" style="width:150px;height:150px;flex:none"></canvas>' +
      '<div><p class="level-num">' + esc(npc.title) + '</p><h2>' + esc(npc.name) + '</h2>' +
      '<p style="font-size:16.5px;line-height:1.7;font-style:italic;color:#EDE6D6">“' + esc(npc.line) + '”</p></div></div>' +
      '<div class="modal-actions"><button class="btn ghost" data-action="modal-close">Farewell</button>' +
      '<button class="btn primary" data-action="npc-fn" data-id="' + npc.id + '">' + esc(npc.fnLabel) + '</button></div>');
    const cv = el.querySelector('canvas[data-npc]');
    if (cv) MB.RenderPortrait(cv, npcLook(npc), performance.now() / 1000);
  }
  function saveManage() {
    const el = modal('<h2>SAVE DATA</h2>' +
      '<p class="muted" style="line-height:1.6">Export your whole profile as JSON, or import one. ' +
      'Imports are parsed and validated (structure + version) before anything is applied — ' +
      'imported data is never executed.</p>' +
      '<textarea id="save-json" rows="7" style="width:100%" placeholder="Paste a MAZEBOUND save JSON here to import…"></textarea>' +
      '<div class="modal-actions">' +
        '<button class="btn ghost" data-action="modal-close">Close</button>' +
        '<button class="btn cyan" id="save-export">' + icon('download', '#DFF7F5') + ' Export</button>' +
        '<button class="btn primary" id="save-import">' + icon('upload', '#241A0C') + ' Import</button>' +
      '</div>');
    el.querySelector('#save-export').addEventListener('click', function () {
      const text = JSON.stringify(MB.G.save);
      const ta = el.querySelector('#save-json');
      ta.value = text; ta.select();
      try {
        const blob = new Blob([text], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'mazebound-save.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      } catch (e) { /* textarea copy still works */ }
      toast('Save exported', 'Download started; the JSON is also in the box above.', 'download');
    });
    el.querySelector('#save-import').addEventListener('click', function () {
      try {
        const parsed = JSON.parse(el.querySelector('#save-json').value);
        if (!parsed || typeof parsed !== 'object' || !parsed.resources || !parsed.settings)
          throw new Error('Missing required save sections');
        MB.G.save = MB.migrateSave(parsed);
        MB.G.forceSave = true; MB.storeSave(); MB.G.forceSave = false;
        applySettingsToBody();
        closeModal(); show('lobby');
        toast('Save imported', 'Welcome back, ' + MB.G.save.name + '.', 'check');
      } catch (err) {
        toast('Import rejected', 'That file is not a valid MAZEBOUND save: ' + err.message, 'x');
        MB.Audio.sfx('phaseDeny');
      }
    });
  }
  function applySettingsToBody() {
    const s = MB.G.save.settings;
    document.body.classList.toggle('large-text', !!s.largeText);
    document.body.classList.toggle('contrast', !!s.contrast);
    document.body.classList.toggle('reduced-motion', !!s.reducedMotion || !s.animations);
    document.documentElement.style.setProperty('--font-scale', s.uiScale || 1);
    MB.Audio.setSettings(s);
  }

  const actions = {
    'nav': el => { MB.Audio.sfx('click'); show(el.dataset.screen); },
    'begin': () => { MB.Audio.sfx('open'); startCampaignLevel(nextLevel().id); },
    'continue': () => show('continue'),
    'quick': () => {
      const modes = ['endless', 'daily', 'survival'];
      const mode = modes[Math.floor(Math.random() * modes.length)];
      MB.startRun(mode, { runSeed: 'quick-' + Date.now() });
      enterGame();
    },
    'random': () => {
      MB.G.custom.seed = 'atlas-' + Math.floor(Math.random() * 999999);
      MB.G.custom.world = MB.WORLDS[Math.floor(Math.random() * 4)].id;
      MB.G.custom.algo = MB.ALGORITHMS[Math.floor(Math.random() * 6)].id;
      MB.startRun('custom', {});
      enterGame();
    },
    'training': () => { startCampaignLevel('verdant-1'); toast('Training maze', 'The First Step teaches movement, fog, keys and the exit.', 'eye'); },
    'difficulty': () => {
      const save = MB.G.save;
      const i = MB.DIFFICULTIES.findIndex(d => d.id === save.settings.difficulty);
      save.settings.difficulty = MB.DIFFICULTIES[(i + 1) % MB.DIFFICULTIES.length].id;
      MB.storeSave(); show(currentScreen, screenOpts);
      toast('Difficulty: ' + MB.difficultyById(save.settings.difficulty).name,
        MB.difficultyById(save.settings.difficulty).desc, 'flame');
    },
    'world': el => {
      const w = MB.worldById(el.dataset.id);
      if (!MB.worldUnlocked(MB.G.save, w.id)) {
        modal('<h2>' + esc(w.name) + '</h2><p style="line-height:1.65"><em>' + esc(w.tag) + '</em></p>' +
          '<p>' + esc(w.law) + '</p><p><strong class="gold">Signature mechanisms:</strong> ' +
          w.mechanisms.join(' · ') + '</p>' +
          '<p class="muted">Locked. Defeat the previous world’s boss maze to open this gate. ' +
          'Your Atlas Shards: ' + MB.G.save.resources.shards + ' / ' + MB.WORLDS.length + '.</p>' +
          '<div class="modal-actions"><button class="btn primary" data-action="modal-close">Understood</button></div>');
        return;
      }
      MB.Audio.sfx('open');
      show('levels', { world: w.id });
    },
    'level': el => {
      const lv = MB.LEVELS.find(l => l.id === el.dataset.id);
      if (!MB.levelUnlocked(MB.G.save, lv)) {
        toast('Level locked', 'Complete the previous level to open ' + lv.name + '.', 'lock');
        MB.Audio.sfx('phaseDeny');
        return;
      }
      MB.Audio.sfx('click');
      show('levels', { world: lv.world, level: lv.id });
    },
    'start-level': el => startCampaignLevel(el.dataset.id),
    'start-mode': el => {
      MB.Audio.sfx('open');
      MB.startRun(el.dataset.mode, { runSeed: 'run-' + Date.now(),
        worldIndex: MB.G.survivalWorld || 0 });
      enterGame();
    },
    'survival-world': el => {
      MB.G.survivalWorld = +el.dataset.id;
      document.querySelectorAll('[data-action="survival-world"]').forEach(b =>
        b.classList.toggle('active', b === el));
    },
    'start-weekly': () => { MB.startRun('daily', { weekly: true }); enterGame(); },
    'start-trial': el => { MB.startRun('trials', { trialId: el.dataset.id }); enterGame(); },
    'start-puzzle': el => { MB.startRun('puzzle', { challengeId: el.dataset.id }); enterGame(); },
    'start-custom': () => { readCustom(); MB.startRun('custom', {}); enterGame(); },
    'custom-random': () => {
      readCustom();
      MB.G.custom.seed = 'atlas-' + Math.floor(Math.random() * 999999);
      MB.G.custom.size = 15 + Math.floor(Math.random() * 7) * 4;
      MB.G.custom.world = MB.WORLDS[Math.floor(Math.random() * 4)].id;
      MB.G.custom.algo = MB.ALGORITHMS[Math.floor(Math.random() * 6)].id;
      show('mode-custom');
    },
    'custom-validate': () => {
      const c = readCustom();
      const cfg = MB.buildRunConfig('custom', {});
      const maze = MB.generateMaze({ seed: cfg.seed, size: cfg.size, algo: cfg.algo,
        world: cfg.world, features: cfg.features, loops: cfg.loops, chests: cfg.chests });
      const verdict = document.getElementById('custom-verdict');
      if (verdict) verdict.innerHTML = maze.validation.ok
        ? '<span class="success">✓ Validator proof passed</span> — solvable in ' +
          maze.validation.iterations + ' resource-closure rounds (' + maze.validation.states +
          ' states). Par route: ' + maze.parSteps + ' steps.'
        : '<span class="danger">Validator could not prove this configuration</span> — generation will adjust it safely.';
      MB.Audio.sfx(maze.validation.ok ? 'check' : 'phaseDeny');
    },
    'custom-save-preset': () => {
      readCustom();
      MB.G.save.customPresets.unshift(Object.assign({}, MB.G.custom));
      MB.G.save.customPresets = MB.G.save.customPresets.slice(0, 12);
      MB.storeSave(); show('mode-custom');
      toast('Preset saved', 'Seed ' + MB.G.custom.seed + ' is in your preset list.', 'download');
    },
    'custom-load-preset': el => {
      MB.G.custom = Object.assign({}, MB.G.save.customPresets[+el.dataset.id]);
      show('mode-custom');
    },
    'skin': el => {
      const sk = MB.SKINS.find(s => s.id === el.dataset.id);
      if (!MB.skinUnlocked(MB.G.save, sk)) {
        toast(sk.name + ' is locked', sk.unlock, 'lock');
        MB.Audio.sfx('phaseDeny');
        return;
      }
      MB.G.save.skin = sk.id;
      if (MB.G.save.skinsOwned.indexOf(sk.id) < 0) MB.G.save.skinsOwned.push(sk.id);
      MB.storeSave(); MB.Audio.sfx('open');
      show('character'); refreshTop();
      toast('Appearance equipped', sk.name + ' will walk the maze with you.', 'user');
    },
    'talent': el => {
      const save = MB.G.save;
      const t = MB.TALENTS.find(x => x.id === el.dataset.id);
      const nodes = MB.TALENTS.filter(x => x.branch === t.branch);
      const idx = nodes.indexOf(t);
      const rank = save.talents[t.id] || 0;
      if (rank >= t.max) { toast(t.name + ' is mastered', t.desc, 'talent'); return; }
      if (idx > 0 && !(save.talents[nodes[idx - 1].id] > 0)) {
        toast('Talent locked', 'Learn ' + nodes[idx - 1].name + ' first — branches grow in order.', 'lock');
        MB.Audio.sfx('phaseDeny'); return;
      }
      if (save.talentPoints < 1) {
        toast('No talent points', 'Earn points from campaign first-clears and explorer levels.', 'talent');
        MB.Audio.sfx('phaseDeny'); return;
      }
      save.talentPoints--;
      save.talents[t.id] = rank + 1;
      save.stats.talentsSpent++;
      MB.Audio.sfx('levelup');
      MB.checkAchievements(); MB.storeSave();
      show('talents');
      toast(t.name + ' rank ' + (rank + 1), t.desc, 'talent');
    },
    'talent-reset': () => confirmModal('Reset talents?',
      'Every spent talent point returns to your pool. Branch progress resets.',
      'Reset Talents', function () {
        const save = MB.G.save;
        const spent = Object.values(save.talents).reduce((a, n) => a + n, 0);
        save.talents = {}; save.talentPoints += spent;
        MB.storeSave(); show('talents');
        toast('Talents reset', spent + ' point(s) refunded.', 'refresh');
      }),
    'relic': el => {
      const r = MB.RELICS.find(x => x.id === el.dataset.id);
      const has = !!MB.G.save.relics[r.id];
      modal('<div style="text-align:center">' + MB.ItemGlyph('gem', r.rarity, r.name.length) +
        '<h2 style="color:' + MB.rarityOf(r.rarity).color + '">' + esc(r.name) + '</h2>' +
        '<p class="muted">' + MB.rarityOf(r.rarity).name + ' · ' +
        esc(r.world === 'universal' ? 'Universal' : MB.worldById(r.world).name) +
        (r.added ? ' · Atlas addition' : '') + '</p>' +
        '<p style="font-style:italic;line-height:1.7">“' + esc(r.lore) + '”</p>' +
        '<p class="muted">' + (has ? 'Recovered ' + new Date(MB.G.save.relics[r.id]).toLocaleDateString()
          : esc(r.how)) + '</p></div>' +
        '<div class="modal-actions" style="justify-content:center">' +
        '<button class="btn primary" data-action="modal-close">Close</button></div>');
      const glyph = document.querySelector('.modal .glyph');
      if (glyph) { glyph.style.width = '84px'; glyph.style.height = '84px'; }
    },
    'craft-qty': el => {
      const id = el.dataset.id;
      workshopQty[id] = Math.max(1, Math.min(9, (workshopQty[id] || 1) + (+el.dataset.delta)));
      show('workshop');
    },
    'craft': el => {
      const save = MB.G.save;
      const item = MB.itemById(el.dataset.id);
      const qty = workshopQty[item.id] || 1;
      const discount = 1 - 0.15 * MB.talentRank(save, 'Workshop Friend');
      const cost = Math.round(item.cost * qty * discount);
      const crystalCost = (item.crystals || 0) * qty;
      if (save.resources.gold < cost || save.resources.crystals < crystalCost) {
        toast('Not enough resources', 'Mira shakes her head. More gold, Pathfinder.', 'coin');
        MB.Audio.sfx('phaseDeny'); return;
      }
      save.resources.gold -= cost;
      save.resources.crystals -= crystalCost;
      save.items[item.id] = (save.items[item.id] || 0) + qty;
      MB.Audio.sfx('craft'); MB.storeSave();
      show('workshop'); refreshTop(); pulseResources();
      toast('Crafted ' + qty + ' × ' + item.name, item.desc, item.icon);
    },
    'equip': el => {
      const save = MB.G.save;
      const empty = save.hotbar.indexOf(null);
      const slot = empty >= 0 ? empty : 0;
      save.hotbar[slot] = el.dataset.id;
      MB.storeSave(); MB.Audio.sfx('click');
      show('workshop');
      toast('Equipped to hotbar ' + (slot + 1), MB.itemById(el.dataset.id).name + ' is ready (key ' + (slot + 1) + ').', 'bag');
    },
    'hotbar-clear': el => {
      MB.G.save.hotbar[+el.dataset.id] = null;
      MB.storeSave(); show('workshop');
    },
    'ach-tab': el => { achTab = el.dataset.id; show('achievements'); },
    'ach-track': el => {
      MB.G.save.trackedAchievement = el.dataset.id;
      MB.storeSave(); show('achievements');
      toast('Achievement tracked', 'It will surface in the Observatory cards.', 'trophy');
    },
    'quest-claim': el => {
      const save = MB.G.save;
      const q = save.quests.find(x => x.tpl === el.dataset.id && !x.claimed);
      const tpl = MB.QUEST_TEMPLATES.find(t => t.id === el.dataset.id);
      if (!q || q.progress < tpl.target) return;
      q.claimed = true; save.questsDone++;
      const reward = Math.round(tpl.reward * (1 + 0.25 * (MB.talentRank(save, 'Quest Ledger') ? 1 : 0)));
      save.resources.gold += reward;
      save.quests = save.quests.filter(x => !x.claimed);
      MB.ensureQuests();
      MB.Audio.sfx('quest'); MB.storeSave();
      show('achievements'); refreshTop(); pulseResources();
      toast('Quest complete: ' + tpl.name, '+' + reward + ' gold. A new quest is posted.', 'ledger');
    },
    'codex-cat': el => {
      codexSel.cat = el.dataset.id;
      codexSel.id = (codexEntries()[codexSel.cat][0] || {}).id;
      show('codex');
    },
    'codex-item': el => { codexSel.id = el.dataset.id; show('codex'); },
    'codex-step': el => {
      const entries = codexEntries()[codexSel.cat];
      const idx = entries.findIndex(e => e.id === codexSel.id) + (+el.dataset.delta);
      if (entries[idx]) codexSel.id = entries[idx].id;
      show('codex');
    },
    'npc': el => npcDialog(MB.NPCS.concat(MB.WORLD_NPCS || []).find(n => n.id === el.dataset.id)),
    'npc-fn': el => {
      const npc = MB.NPCS.concat(MB.WORLD_NPCS || []).find(n => n.id === el.dataset.id);
      closeModal();
      if (npc.fn === 'atlas') show('campaign');
      else if (npc.fn === 'workshop') show('workshop');
      else if (npc.fn === 'relics') show('relics');
      else if (npc.fn === 'help') show('help');
      else if (npc.fn === 'records') show('records');
      else if (npc.fn === 'hint') {
        toast('Orin points, vaguely but truly',
          '“' + ['Secret walls crack near treasure. Scan when the corridor feels too plain.',
            'Guardians forget you after two corners. Watchers never chase — they tell.',
            'The exit seal counts runes, not courage. Light them all, then run.',
            'Fragile floors guard optional gold. The only road is never made of glass.']
            [Math.floor(Math.random() * 4)] + '”', 'spark');
      }
    },
    'resource': el => {
      const info = {
        shards: ['Atlas Shards', 'Recovered from each world’s boss maze. Four shards wake the Eternal Door.'],
        gold: ['Ancient Gold', 'Earned from chests, coins, quests and escapes. Spent crafting items in the Workshop.'],
        crystals: ['Echo Crystals', 'Earned from secrets, achievements and rare chests. Spent on advanced crafting.']
      }[el.dataset.kind];
      modal('<h2>' + info[0] + '</h2><p style="line-height:1.65">' + info[1] + '</p>' +
        '<p class="muted">All resources are purely in-game. No payments, no ads, no network.</p>' +
        '<div class="modal-actions"><button class="btn primary" data-action="modal-close">Understood</button></div>');
    },
    'notifications': () => {
      const save = MB.G.save;
      modal('<h2>NOTIFICATIONS</h2>' +
        (save.notifications.length
          ? save.notifications.map(n => '<div class="kv"><span>' + icon(n.icon, null, 15) + ' ' +
              esc(n.text) + '</span><strong class="small muted">' +
              new Date(n.at).toLocaleDateString() + '</strong></div>').join('')
          : '<div class="empty-state">' + icon('bell', null, 40) + '<h3>All quiet</h3>' +
            '<p>Unlocks, achievements and rewards will gather here.</p></div>') +
        '<div class="modal-actions"><button class="btn ghost" data-action="notify-clear">Clear</button>' +
        '<button class="btn primary" data-action="modal-close">Close</button></div>');
    },
    'notify-clear': () => { MB.G.save.notifications = []; MB.storeSave(); closeModal(); refreshTop(); },
    'toggle-music': () => {
      const s = MB.G.save.settings;
      s.muted = !s.muted;
      MB.Audio.setSettings(s); MB.storeSave(); refreshTop();
      toast(s.muted ? 'Audio muted' : 'Audio on', 'Adjust volumes in Settings.', 'music');
    },
    'fullscreen': () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    },
    'save-manage': () => saveManage(),
    'reset-save': () => confirmModal('Reset all progress?',
      'Levels, relics, achievements, resources and records will be erased from this device. This cannot be undone.',
      'Erase Everything', function () {
        MB.G.save = MB.defaultSave();
        MB.G.forceSave = true; MB.storeSave(); MB.G.forceSave = false;
        MB.ensureQuests(); applySettingsToBody(); show('lobby');
        toast('A new Atlas', 'Your thread begins again, Pathfinder.', 'atlas');
      }, true),
    'keys-reset': () => {
      MB.G.save.settings.keys = MB.defaultSave().settings.keys;
      MB.storeSave(); show('settings');
    },
    'rebind': el => {
      el.classList.add('listening');
      el.textContent = 'Press a key…';
      const handler = function (e) {
        e.preventDefault();
        window.removeEventListener('keydown', handler, true);
        if (e.code !== 'Escape') {
          MB.G.save.settings.keys[el.dataset.id] = e.code;
          MB.storeSave();
        }
        show('settings');
      };
      window.addEventListener('keydown', handler, true);
    },
    /* in-run */
    'pause': () => pauseMenu(),
    'pause-help': () => { closeModal(); MB.G.paused = false; show('help'); },
    'pause-settings': () => { closeModal(); MB.G.paused = false; show('settings'); },
    'restart': () => confirmModal('Restart this run?',
      'The maze regenerates from the same seed. Progress in this attempt is lost.',
      'Restart', function () {
        const run = MB.G.run;
        const cfg = run.cfg;
        MB.startRun(run.mode, { levelId: cfg.level && cfg.level.id, floor: cfg.floor,
          runSeed: cfg.runSeed, boons: run.boons, trialId: cfg.trial && cfg.trial.id,
          challengeId: cfg.challenge && cfg.challenge.id, custom: cfg.custom,
          difficulty: cfg.difficulty.id });
        while (modalStack.length) closeModal();
        MB.G.paused = false;
        enterGame();
      }),
    'quit-run': () => confirmModal('Abandon this expedition?',
      'You keep half the gold found. The autosave snapshot is cleared.',
      'Return to Observatory', function () {
        const run = MB.G.run;
        if (run && !run.finished) {
          MB.G.save.resources.gold += Math.floor(run.gold / 2);
          MB.G.save.runSnapshot = null;
          MB.storeSave();
        }
        while (modalStack.length) closeModal();
        MB.G.paused = false; MB.G.run = null;
        show('lobby');
      }),
    'phase': () => MB.phaseShift(MB.G.run),
    'interact': () => MB.interact(MB.G.run),
    'scan': () => MB.doScan(MB.G.run, false),
    'hint': () => MB.useHint(MB.G.run),
    'marker': () => MB.placeMarker(MB.G.run),
    'full-map': () => fullMap(),
    'map-layer': () => {
      mapLayer = (mapLayer == null ? MB.G.run.phase : mapLayer) === 1 ? 0 : 1;
      refreshHud();
    },
    'map-layer-full': () => {
      mapLayer = (mapLayer == null ? MB.G.run.phase : mapLayer) === 1 ? 0 : 1;
      closeModal(); fullMap();
    },
    'map-zoom': el => { mapZoom = Math.max(0.6, Math.min(2.6, mapZoom + (+el.dataset.delta))); },
    'marker-clear': () => { MB.G.run.markers = []; closeModal(); fullMap(); },
    'use-item': el => { if (el.dataset.id) MB.useItem(MB.G.run, el.dataset.id); },
    'modal-close': () => closeModal(),
    'boon': el => {
      const run = MB.G.run;
      const boons = run.boons.concat([el.dataset.id]);
      const floor = run.cfg.floor + 1;
      const runSeed = run.cfg.runSeed;
      while (modalStack.length) closeModal();
      MB.G.paused = false;
      MB.startRun('endless', { floor: floor, runSeed: runSeed, boons: boons });
      enterGame();
      toast('Boon chosen', (MB.BOONS.find(b => b.id === el.dataset.id) || {}).name +
        ' — floor ' + floor + ' awaits.', 'spark');
    },
    'next-level': () => {
      const lv = MB.G.run.cfg.level;
      const next = MB.LEVELS.find(l => l.world === lv.world && l.index === lv.index + 1);
      while (modalStack.length) closeModal();
      MB.G.paused = false;
      if (next) startCampaignLevel(next.id);
    },
    'next-world': () => {
      while (modalStack.length) closeModal();
      MB.G.paused = false;
      const idx = MB.WORLDS.findIndex(w => w.id === MB.G.run.world.id);
      show('levels', { world: MB.WORLDS[idx + 1].id });
    },
    'retry-run': () => {
      const run = MB.G.run; const cfg = run.cfg;
      while (modalStack.length) closeModal();
      MB.G.paused = false;
      MB.startRun(run.mode, { levelId: cfg.level && cfg.level.id, floor: cfg.floor,
        runSeed: cfg.runSeed, boons: run.boons, trialId: cfg.trial && cfg.trial.id,
        challengeId: cfg.challenge && cfg.challenge.id, custom: cfg.custom,
        difficulty: cfg.difficulty.id });
      enterGame();
    },
    'route-replay': () => { if (MB.G.lastResult) animateRoute(MB.G.lastResult); },
    'set-lang': el => {
      MB.G.save.settings.lang = el.dataset.id;
      MB.storeSave(); renderNav(); show('settings');
      toast(el.dataset.id === 'zh' ? '界面语言：中文' : 'Interface language: English', '', 'book');
    },
    'settlement-stats': () => {
      while (modalStack.length) closeModal();
      MB.G.paused = false; show('stats');
    },
    'settlement-home': () => {
      while (modalStack.length) closeModal();
      MB.G.paused = false; MB.G.run = null; show('lobby');
    }
  };

  /* ---------------- Input ---------------- */
  function bindInput() {
    document.addEventListener('click', function (e) {
      MB.Audio.unlock();
      const el = e.target.closest('[data-action]');
      if (el && actions[el.dataset.action]) {
        if (el.disabled) return;
        actions[el.dataset.action](el, e);
      }
    });
    document.addEventListener('change', function (e) {
      const save = MB.G.save;
      if (e.target.dataset.setting) {
        save.settings[e.target.dataset.setting] = e.target.checked;
        applySettingsToBody(); MB.storeSave();
        toast('Setting saved', 'It applies immediately and persists locally.', 'settings');
      }
      if (e.target.dataset.settingSelect) {
        save.settings[e.target.dataset.settingSelect] = e.target.value;
        MB.storeSave();
      }
      if (e.target.dataset.relicFilter) {
        relicFilter[e.target.dataset.relicFilter] = e.target.value;
        show('relics');
      }
      if (e.target.dataset.recordFilter) {
        recordFilter[e.target.dataset.recordFilter] = e.target.value;
        show('records');
      }
    });
    document.addEventListener('input', function (e) {
      if (e.target.dataset.settingRange) {
        MB.G.save.settings[e.target.dataset.settingRange] = parseFloat(e.target.value);
        applySettingsToBody(); MB.storeSave();
      }
      if (e.target.id === 'relic-query') {
        relicFilter.query = e.target.value;
        const pos = e.target.selectionStart;
        show('relics');
        const input = document.getElementById('relic-query');
        if (input) { input.focus(); input.setSelectionRange(pos, pos); }
      }
      if (e.target.id === 'help-query') {
        helpQuery = e.target.value;
        const pos = e.target.selectionStart;
        show('help');
        const input = document.getElementById('help-query');
        if (input) { input.focus(); input.setSelectionRange(pos, pos); }
      }
    });
    document.addEventListener('mouseover', function (e) {
      const el = e.target.closest('button, .card, .rail-card, .nav-item');
      if (el && !el.disabled) MB.Audio.sfx('hover');
    });
    window.addEventListener('keydown', function (e) {
      MB.Audio.unlock();
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      const run = MB.G.run;
      const bind = MB.G.save.settings.keys;
      if (e.code === 'Escape') {
        if (modalStack.length) { closeModal(); return; }
        if (currentScreen === 'game' && run && !run.finished) { pauseMenu(); return; }
        if (currentScreen !== 'lobby') { show('lobby'); return; }
      }
      if (currentScreen !== 'game' || !run || run.finished) return;
      if (modalStack.length) return;
      MB.G.keysDown[e.code] = true;
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Tab'].indexOf(e.code) >= 0)
        e.preventDefault();
      if (e.repeat) return;
      if (e.code === bind.phase) MB.phaseShift(run);
      else if (e.code === bind.interact) MB.interact(run);
      else if (e.code === bind.scan) MB.doScan(run, false);
      else if (e.code === bind.hint) MB.useHint(run);
      else if (e.code === bind.map) fullMap();
      else if (e.code === bind.bag) { MB.G.paused = true; show('workshop'); }
      else if (e.code === bind.marker) MB.placeMarker(run);
      else if (e.code === bind.center) {
        run.cam.x = run.player.px - 7; run.cam.y = run.player.py - 5;
      }
      else if (e.code === 'Tab') actions['map-layer']();
      else if (e.code === 'Equal' || e.code === 'NumpadAdd') run.zoom = Math.min(1.7, run.zoom + 0.12);
      else if (e.code === 'Minus' || e.code === 'NumpadSubtract') run.zoom = Math.max(0.62, run.zoom - 0.12);
      else if (/^Digit[1-6]$/.test(e.code)) {
        const id = MB.G.save.hotbar[+e.code.slice(5) - 1];
        if (id) MB.useItem(run, id);
      }
      else if (e.code === 'KeyR') actions.restart();
    });
    window.addEventListener('keyup', function (e) { delete MB.G.keysDown[e.code]; });
    window.addEventListener('blur', function () { MB.G.keysDown = {}; });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { MB.G.keysDown = {}; MB.snapshotRun(); MB.storeSave(); }
    });
    window.addEventListener('resize', function () {
      sizeAtlas(); sizeMazeCanvas();
    });
    // maze canvas clicks: adjacent step or explored pathfinding
    document.addEventListener('mousedown', function (e) {
      if (e.target.id === 'minimap') { fullMap(); return; }
      if (e.target.id === 'atlas-canvas') {
        const rect = e.target.getBoundingClientRect();
        const mx = (e.clientX - rect.left) * (e.target.width / rect.width);
        const my = (e.clientY - rect.top) * (e.target.height / rect.height);
        const node = (MB._atlasNodes || []).find(n => Math.hypot(n.x - mx, n.y - my) <= n.r + 14);
        if (node) actions.world({ dataset: { id: node.id } });
        return;
      }
      if (e.target.id !== 'maze-canvas') return;
      const run = MB.G.run;
      if (!run || run.finished || MB.G.paused) return;
      const rect = e.target.getBoundingClientRect();
      const scaleX = e.target.width / rect.width, scaleY = e.target.height / rect.height;
      const tx = Math.floor(run.cam.x + (e.clientX - rect.left) * scaleX / run.tileSize);
      const ty = Math.floor(run.cam.y + (e.clientY - rect.top) * scaleY / run.tileSize);
      const p = run.player;
      if (Math.abs(tx - p.x) + Math.abs(ty - p.y) === 1) {
        MB.tryMove(run, tx - p.x, ty - p.y);
        return;
      }
      if (!MB.G.save.settings.mousePath) return;
      if (!run.explored[run.phase].has(tx + ',' + ty)) {
        toast('Unexplored ground', 'Click-pathfinding only crosses explored, legal tiles.', 'map');
        return;
      }
      const route = MB.findRoute(run.maze, [p.x, p.y], [tx, ty], MB.liveState(run));
      if (route && route.length > 1) {
        MB.G.pathQueue = route.slice(1);
        MB.logEvent(run, 'Walking the known road (' + (route.length - 1) + ' steps).');
      } else {
        toast('No legal route', 'A gate, phase wall or mechanism blocks that path for now.', 'gate');
      }
    });
    document.addEventListener('mousemove', function (e) {
      if (e.target.id === 'atlas-canvas') {
        const rect = e.target.getBoundingClientRect();
        const mx = (e.clientX - rect.left) * (e.target.width / rect.width);
        const my = (e.clientY - rect.top) * (e.target.height / rect.height);
        MB.G.atlasMouse = { x: mx, y: my };
        const node = (MB._atlasNodes || []).find(n => Math.hypot(n.x - mx, n.y - my) <= n.r + 14);
        MB.G.atlasHover = node ? node.id : null;
        e.target.style.cursor = node ? 'pointer' : 'default';
      }
    });
  }

  /* ---------------- Main loop ---------------- */
  let lastTs = 0, minimapTimer = 0;
  function loop(ts) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
    lastTs = ts;
    const time = ts / 1000;
    if (currentScreen === 'lobby') {
      const cv = document.getElementById('atlas-canvas');
      if (cv) {
        const rect = cv.getBoundingClientRect();
        if (Math.abs(cv.width - rect.width) > 4 || Math.abs(cv.height - rect.height) > 4) sizeAtlas();
        MB.RenderAtlas(cv, MB.G.save, MB.G.atlasHover, time, MB.G.atlasMouse);
      }
    }
    if (currentScreen === 'game' && MB.G.run) {
      const run = MB.G.run;
      if (!document.hidden) MB.updateRun(run, dt);
      const cv = document.getElementById('maze-canvas');
      if (cv) MB.RenderMaze(cv, run, run.time + (run.finished ? time % 10 : 0));
      minimapTimer -= dt;
      if (minimapTimer <= 0) {
        minimapTimer = 0.14;
        const mm = document.getElementById('minimap');
        if (mm) MB.RenderMinimap(mm, run, mapLayer, mapZoom, null);
      }
    }
  }

  /* ---------------- Screenshot states (real engine, seeded profile) ---------------- */
  function seedDemoProfile() {
    const save = MB.G.save;
    save.name = 'Pathfinder'; save.level = 9; save.xp = 640; save.talentPoints = 3;
    save.resources = { gold: 1284, crystals: 23, shards: 2 };
    MB.LEVELS.slice(0, 13).forEach(function (lv, i) {
      save.levels[lv.id] = { stars: i % 3 === 0 ? 3 : 2, bestTime: 140 + i * 17,
        bestSteps: 180 + i * 22, bestScore: 2400 + i * 160 };
    });
    MB.RELICS.slice(0, 26).forEach(function (r, i) { save.relics[r.id] = Date.now() - i * 86400000; });
    MB.ACHIEVEMENTS.slice(0, 17).forEach(function (a) { save.achievements[a.id] = Date.now(); });
    save.skinsOwned = MB.SKINS.slice(0, 7).map(s => s.id);
    save.skin = 'shadow';
    save.stats.escapes = 31; save.stats.bestScore = 4820; save.stats.bestTime = 96;
    save.stats.bestEndless = 12; save.stats.secretsFound = 14;
    save.stats.totalSteps = 18420; save.stats.totalExplored = 9210;
    save.stats.dailyStreak = 4; save.stats.phaseShifts = 212;
    save.items = { compass: 3, scanner: 2, lantern: 3, chalk: 5, repair: 3,
      phasecell: 2, anchor: 1, recall: 2, shield: 2, mapfrag: 2, lens: 1, spark: 1 };
    save.hotbar = ['compass', 'scanner', 'lantern', 'repair', 'shield', 'spark'];
    save.welcomed = true;
  }
  function walkSolution(run, fraction) {
    const route = run.maze.solution;
    const steps = Math.floor(route.length * fraction);
    for (let i = 1; i < steps; i++) {
      const dx = route[i][0] - run.player.x, dy = route[i][1] - run.player.y;
      if (Math.abs(dx) + Math.abs(dy) === 1) {
        if (!MB.tryMove(run, dx, dy)) {
          // mechanism in the way: grant the matching key / open gate as a real player would have
          const meta = run.maze.meta[route[i][0] + ',' + route[i][1]] || {};
          if (meta.sigil) run.keysHeld[meta.sigil] = (run.keysHeld[meta.sigil] || 0) + 1;
          if (meta.link) { run.gatesOpen.add(meta.link); run.bridgesOn.add(meta.link); }
          MB.tryMove(run, dx, dy);
        }
      } else {
        run.player.x = route[i][0]; run.player.y = route[i][1];
        MB.updateFog(run);
      }
      run.time += 0.62;
    }
    run.player.px = run.player.x; run.player.py = run.player.y;
    run.score = MB.liveScore(run);
    MB.updateFog(run); MB.updateObjective(run);
  }
  function applyShotMode(shot) {
    seedDemoProfile();
    MB.ensureQuests();
    if (shot === 'lobby') { show('lobby'); return; }
    if (shot === 'relics') { show('relics'); return; }
    if (shot === 'talents') { show('talents'); return; }
    if (shot === 'campaign') { show('campaign'); return; }
    if (shot === 'codex') { codexSel.cat = 'enemies'; show('codex'); return; }
    if (['frost', 'ember', 'astral', 'abyssal'].indexOf(shot) >= 0) {
      MB.G.save.skin = shot;
      MB.startRun('campaign', { levelId: shot + '-4' });
      walkSolution(MB.G.run, 0.66);
      enterGame();
      return;
    }
    if (shot === 'echo') {
      MB.startRun('campaign', { levelId: 'shadow-4' });
      const run = MB.G.run;
      walkSolution(run, 0.62);
      run.explored[1] = new Set(run.explored[0]);
      run.phaseShifts = 6;
      run.phaseCooldown = 0;
      if (!MB.phaseShift(run)) { run.phase = 1; MB.updateFog(run); }
      run.phaseAnim = 0;
      MB.updateFog(run);
      enterGame();
      return;
    }
    // default cover: verdant gameplay mid-expedition
    MB.G.save.skin = 'verdant';
    MB.startRun('campaign', { levelId: 'verdant-5' });
    const run = MB.G.run;
    walkSolution(run, 0.76);
    enterGame();
  }

  /* ---------------- Init ---------------- */
  function init() {
    MB.G.save = MB.loadSave();
    MB.ensureQuests();
    applySettingsToBody();
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      el.innerHTML = icon(el.dataset.icon);
    });
    bindInput();
    const params = new URLSearchParams(location.search);
    const shot = params.get('shot');
    const fill = document.getElementById('boot-fill');
    const note = document.getElementById('boot-note');
    const stages = ['Unfolding the Atlas…', 'Proving mazes solvable…',
      'Lighting the Observatory…', 'Waking the guardians…'];
    let stage = 0;
    const bootTimer = setInterval(function () {
      stage++;
      if (fill) fill.style.width = Math.min(100, 18 + stage * 27) + '%';
      if (note && stages[stage]) note.textContent = stages[stage];
      if (stage >= 3) {
        clearInterval(bootTimer);
        if (fill) fill.style.width = '100%';
        setTimeout(function () {
          const bootEl = document.getElementById('boot');
          bootEl.classList.add('done');
          if (shot) bootEl.style.display = 'none';
          if (shot) applyShotMode(shot);
          else {
            show('lobby');
            if (!MB.G.save.welcomed) {
              MB.G.save.welcomed = true; MB.storeSave();
              setTimeout(function () {
                modal('<div class="welcome-hero"><h2>MAZEBOUND</h2>' +
                  '<p class="cyan" style="letter-spacing:.3em">THE SHIFTING ATLAS</p></div>' +
                  '<p style="line-height:1.7;text-align:center">Eight worlds. Forty-eight mazes. ' +
                  'Two realms in every corridor. Press <strong class="gold">BEGIN EXPEDITION</strong> ' +
                  'and the Atlas will teach you as you walk — movement first, then keys, runes and ' +
                  'the Phase Shift that bends every wall.</p>' +
                  '<div class="modal-actions" style="justify-content:center">' +
                  '<button class="btn ghost" data-action="modal-close">Explore the Observatory</button>' +
                  '<button class="btn primary" data-action="welcome-begin">' +
                  icon('play', '#241A0C') + ' Begin Expedition</button></div>');
                const btn = document.querySelector('[data-action="welcome-begin"]');
                if (btn) btn.addEventListener('click', function () {
                  closeModal(); startCampaignLevel('verdant-1');
                });
              }, 450);
            }
          }
        }, shot ? 60 : 340);
      }
    }, shot ? 40 : 210);
    requestAnimationFrame(loop);
  }
  document.addEventListener('DOMContentLoaded', init);

  return {
    show: show, toast: toast, modal: modal, closeModal: closeModal,
    settlement: settlement, storyModal: storyModal, relicModal: relicModal,
    tutorialHint: tutorialHint, refreshHud: refreshHud, refreshLog: refreshLog,
    bumpFeedback: bumpFeedback, enterGame: enterGame, refreshTop: refreshTop
  };
})();
