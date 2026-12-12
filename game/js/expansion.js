/* MAZEBOUND expansion: the full eight-world Atlas.
   Restores Frostbound Vault, Ember Depths, Astral Observatory and
   Abyssal Garden with their levels, bosses, guardians, critters,
   world keepers, relics, stories and signature mechanisms
   (ice, pushable blocks, water levels, rotating chambers),
   plus the six extra items. Loaded after data.js; rebuilds the
   campaign as 8 worlds x 6 levels = 48 validator-proven mazes. */
'use strict';
(function () {
  const frost = { id:'frost', name:'The Frostbound Vault', cn:'永冻秘库',
    tag:'A treasury the winter never gave back.',
    accent:'#9FD8F2', accent2:'#E5F2FA', floor:'#3A4E66', floorAlt:'#435A75', wall:'#4A6076',
    wallTop:'#33465C', wallFace:'#2A3C50', fog:'#081018', particle:'snow', music:'frost',
    law:'Ice floors carry your momentum. Slide with intent, stop with walls.',
    mechanisms:['Ice slides','Frozen gates','Pushable ice blocks','Snow secrets'],
    decor:['ice pillar','frozen statue','snowdrift','crystal shard','frost lantern','icicle arch',
      'frozen waterfall','ice mirror','snow pine','glacier crack','rime obelisk','frozen basin',
      'aurora vent','ice bell','frost rune','snow tablet','frozen gate','ice chandelier',
      'glacier tooth','frost fern','ice dial','winter gargoyle'],
    floorVar:['polished ice','snow crust','frost seams','glacier stone','rime mosaic'],
    wallVar:['ice cap','frost drape','cracked glacier','carved snowflake','icicle fringe'],
    levels:['The Frozen Threshold','Hall of Still Water','The Sliding Deep','Vault of Rime','The Aurora Stair','Heart of Winter'],
    boss:'The Winterheart Vault' };
  const ember = { id:'ember', name:'The Ember Depths', cn:'熔火深渊',
    tag:'The Atlas remembers being forged.',
    accent:'#FF9A5C', accent2:'#E56B65', floor:'#4A3428', floorAlt:'#553C2E', wall:'#5C4030',
    wallTop:'#453022', wallFace:'#38261A', fog:'#140A06', particle:'ember', music:'ember',
    law:'Water levels rise and fall by lever. Flood the low road, drain the high one.',
    mechanisms:['Water levels','Ember traps','Forge bridges','Ash secrets'],
    decor:['obsidian pillar','lava vent','forge bellows','ember crystal','ash statue','magma channel',
      'iron gate','cinder lantern','basalt column','forge anvil','ember rune','smoke vent',
      'molten dial','ash tablet','fire arch','obsidian mirror','ember basin','coal seam',
      'forge chimney','lava lamp','cinder fern','ember gargoyle'],
    floorVar:['basalt tile','ash crust','ember seams','obsidian glass','forge plate'],
    wallVar:['obsidian cap','ember veins','cracked basalt','carved flame','ash drape'],
    levels:['The Ashen Gate','Rivers of Fire','The Drowning Forge','Cinder Halls','The Molten Stair','Heart of the Forge'],
    boss:'The Forgeheart' };
  const astral = { id:'astral', name:'The Astral Observatory', cn:'星海天文台',
    tag:'Charts for roads that only exist at night.',
    accent:'#8FB7FF', accent2:'#E8C98A', floor:'#2E3A5C', floorAlt:'#36456B', wall:'#3E4E75',
    wallTop:'#2C3A59', wallFace:'#24304A', fog:'#070B18', particle:'star', music:'astral',
    law:'Rotating chambers turn on their axis. Time the turn, ride the room.',
    mechanisms:['Rotating chambers','Star portals','Phase charts','Comet traps'],
    decor:['telescope','star chart','orrery','comet lantern','zodiac ring','moon dial',
      'astral pillar','nebula mirror','star basin','eclipse arch','constellation tablet','orbit model',
      'meteor shard','celestial bell','star rune','void telescope','aurora curtain','planet model',
      'star compass','eclipse statue','nebula fern','astral gargoyle'],
    floorVar:['star tile','nebula marble','zodiac inlay','midnight stone','comet glass'],
    wallVar:['star relief','zodiac script','eclipse niches','nebula drape','orbit lines'],
    levels:['The Night Threshold','Hall of Constellations','The Turning Sky','Observatory Deep','The Eclipse Stair','Heart of Stars'],
    boss:'The Celestial Engine' };
  const abyssal = { id:'abyssal', name:'The Abyssal Garden', cn:'深渊花园',
    tag:'Something down there is still gardening.',
    accent:'#65C8A0', accent2:'#FF8FA3', floor:'#27473E', floorAlt:'#2F5448', wall:'#33594C',
    wallTop:'#24423A', wallFace:'#1C352E', fog:'#06120E', particle:'spore', music:'abyssal',
    law:'Pushable seed-blocks hold plates and open living gates. Garden with weight.',
    mechanisms:['Pushable blocks','Living gates','Spore secrets','Tide pools'],
    decor:['glow mushroom','abyssal flower','coral pillar','spore lantern','vine arch','pearl basin',
      'kelp curtain','glow anemone','shell tablet','deep crystal','garden statue','spore vent',
      'tide pool','biolume fern','coral arch','abyssal dial','glow root','pearl gate',
      'deep bell','spore ring','abyssal obelisk','garden gargoyle'],
    floorVar:['mossy abyss stone','pearl inlay','spore carpet','coral tile','deep slate'],
    wallVar:['coral cap','kelp drape','glow veins','carved shell','spore niches'],
    levels:['The Sinking Gate','Gardens of the Deep','The Spore Halls','Tidewater Maze','The Blooming Stair','Heart of the Abyss'],
    boss:'The Abyssal Gardener' };
  // Insert in Atlas order: verdant, clockwork, frost, ember, shadow, astral, abyssal, nexus
  MB.WORLDS.splice(2, 0, frost, ember);
  MB.WORLDS.splice(5, 0, astral, abyssal);
  MB.WORLDS[7].levels[3] = 'Echoes of Eight';

  /* Rebuild campaign: 48 levels, feature templates per world theme */
  const algos = ['backtracker','prim','kruskal','wilson','growing','rooms'];
  const theme = {
    verdant:  { keys:2, plates:2, levers:1, runes:1, phase:1, portals:1, traps:2, secrets:2, enemies:3 },
    clockwork:{ keys:2, plates:2, levers:3, runes:2, phase:1, portals:1, traps:3, secrets:2, enemies:4, timed:2, dynamic:2, bridges:1 },
    frost:    { keys:2, plates:1, levers:2, runes:2, phase:1, portals:1, traps:2, secrets:2, enemies:3, ice:3, push:1 },
    ember:    { keys:2, plates:2, levers:3, runes:2, phase:1, portals:1, traps:4, secrets:2, enemies:4, water:2, bridges:1 },
    shadow:   { keys:2, plates:1, levers:2, runes:3, phase:3, portals:2, traps:2, secrets:3, enemies:4, dark:1 },
    astral:   { keys:3, plates:2, levers:2, runes:3, phase:2, portals:3, traps:3, secrets:2, enemies:4, rotate:1, oneway:2 },
    abyssal:  { keys:2, plates:3, levers:2, runes:2, phase:2, portals:1, traps:3, secrets:3, enemies:4, push:2, water:1 },
    nexus:    { keys:3, plates:3, levers:3, runes:4, phase:4, portals:3, traps:5, secrets:3, enemies:6, timed:2, dynamic:2, bridges:2, oneway:2, ice:1, rotate:1 }
  };
  const optionalPool = [
    'Finish without using a hint','Find the hidden chamber','Explore at least 70% of the maze',
    'Open every chest','Take no damage','Finish under par time','Collect 25 ancient gold',
    'Use Phase Shift at most 6 times','Discover every secret wall','Finish with 90% stability'
  ];
  const teachByWorld = { verdant:'move', clockwork:'timed', frost:'ice', ember:'water',
    shadow:'echo', astral:'rotate', abyssal:'push', nexus:null };
  MB.LEVELS = [];
  MB.WORLDS.forEach(function (w, wi) {
    w.levels.forEach(function (name, li) {
      const i = wi * 6 + li;
      const base = theme[w.id];
      const f = {};
      Object.keys(base).forEach(function (k) {
        f[k] = Math.max(0, Math.round(base[k] * (0.45 + li * 0.22)));
      });
      if (li === 0) { f.enemies = Math.min(1, f.enemies); f.traps = Math.min(1, f.traps); }
      if (li === 5) { f.boss = true; }
      if (w.id === 'nexus' && li === 5) f.finale = true;
      if (w.id === 'shadow' && li >= 2) f.runeOrder = true;
      if (w.id === 'nexus' && li >= 3) f.runeOrder = true;
      const teach = li === 0 ? teachByWorld[w.id] :
        (w.id === 'verdant' && li === 1 ? 'secret' :
         w.id === 'verdant' && li === 2 ? 'rune' :
         w.id === 'verdant' && li === 3 ? 'phase' : null);
      if (teach) f.teach = teach;
      const size = 15 + wi * 2 + li * 2 + (f.boss ? 4 : 0);
      MB.LEVELS.push({
        id: w.id + '-' + (li + 1), world: w.id, index: li, name: name,
        seed: 'atlas-' + w.id + '-' + (li + 1) + '-v4', size: size,
        algo: algos[(i + wi) % algos.length], features: f,
        objective: f.boss ? 'Awaken ' + w.boss + ', complete its stages, and escape through the final exit.'
          : (f.runes ? 'Activate ' + f.runes + ' rune node' + (f.runes > 1 ? 's' : '') + ', then reach the exit.'
                     : 'Find the key, open the way, and reach the exit.'),
        optional: optionalPool[i % optionalPool.length],
        parTime: 90 + i * 12, parSteps: Math.round(size * size * 0.62),
        rewardGold: 40 + i * 9, rewardXp: 30 + i * 8
      });
    });
  });

  /* Six restored items */
  MB.ITEMS.push(
    { id:'bridgerune', name:'Bridge Rune', rarity:3, icon:'rune', cost:75, crystals:1,
      desc:'Raises a temporary energy bridge over the void ahead of you.', use:'bridge' },
    { id:'luckycharm', name:'Lucky Charm', rarity:2, icon:'star', cost:60,
      desc:'The next chest you open holds double rewards.', use:'luck' },
    { id:'frostboots', name:'Frost Boots', rarity:2, icon:'steps', cost:55,
      desc:'Ice no longer slides you, for 60 seconds.', use:'iceboots' },
    { id:'embercloak', name:'Ember Cloak', rarity:3, icon:'flame', cost:80, crystals:1,
      desc:'Walk through deep water and ember traps unharmed for 30 seconds.', use:'cloak' },
    { id:'portalbeacon', name:'Portal Beacon', rarity:3, icon:'portal', cost:85, crystals:2,
      desc:'Teleport to the nearest discovered portal pair.', use:'beacon' },
    { id:'echothread', name:'Echo Thread', rarity:2, icon:'echo', cost:50,
      desc:'Reveals the explored map of the other realm around you.', use:'thread' }
  );

  /* Twelve restored guardians (3 per restored world) */
  MB.ENEMIES.push(
    { id:'frost-wraith', world:'frost', name:'Frost Wraith', role:'chaser', color:'#9FD8F2', shape:'wraith', speed:0.7, sight:4.4,
      diff:'Glides over ice without sliding. You do not.' },
    { id:'ice-golem', world:'frost', name:'Ice Golem', role:'guard', color:'#BFE6FF', shape:'golem', speed:0.3, sight:3.8,
      diff:'A slow vault guard; its post is wherever the treasure is.' },
    { id:'snow-owl', world:'frost', name:'Snow Owl', role:'watcher', color:'#E5F2FA', shape:'eye', speed:0.35, sight:5.8,
      diff:'Silent wings, far sight. It alerts the vault without a sound.' },
    { id:'ember-imp', world:'ember', name:'Ember Imp', role:'patrol', color:'#FF9A5C', shape:'crawler', speed:0.8, sight:3.8,
      diff:'Darts between forge vents; fast, fragile attention.' },
    { id:'magma-brute', world:'ember', name:'Magma Brute', role:'blocker', color:'#E56B65', shape:'golem', speed:0.35, sight:4,
      diff:'Fills a corridor like a slow landslide. Wait for the gap.' },
    { id:'ash-watcher', world:'ember', name:'Ash Watcher', role:'watcher', color:'#C9A227', shape:'eye', speed:0.3, sight:5.6,
      diff:'An eye of cinders that calls the forge guard.' },
    { id:'star-sentinel', world:'astral', name:'Star Sentinel', role:'phase', color:'#8FB7FF', shape:'sentry', speed:0.55, sight:4.8,
      diff:'Watches both realms from the observatory ring.' },
    { id:'comet-hound', world:'astral', name:'Comet Hound', role:'chaser', color:'#E8C98A', shape:'hound', speed:0.9, sight:4.2,
      diff:'Leaves a tail of light and very little time to think.' },
    { id:'void-mimic', world:'astral', name:'Void Mimic', role:'mimic', color:'#4A5A9A', shape:'mimic', speed:0.65, sight:2.2,
      diff:'A chest-shaped hole in the star chart. Scan before you open.' },
    { id:'spore-hulk', world:'abyssal', name:'Spore Hulk', role:'guard', color:'#65C8A0', shape:'golem', speed:0.3, sight:3.8,
      diff:'The garden’s own scarecrow, grown teeth.' },
    { id:'tide-serpent', world:'abyssal', name:'Tide Serpent', role:'patrol', color:'#3A9A8A', shape:'crawler', speed:0.65, sight:4,
      diff:'Swims its circuit through tide pools and corridors alike.' },
    { id:'bloom-eye', world:'abyssal', name:'Bloom Eye', role:'watcher', color:'#FF8FA3', shape:'eye', speed:0.3, sight:5.6,
      diff:'A flower that opens only when it sees you. Then everything knows.' }
  );

  /* Six restored critters */
  [['frost','Snow Fox','#E5F2FA','lizard'],['frost','Aurora Moth','#9FD8F2','butterfly'],
   ['ember','Ember Salamander','#FF9A5C','lizard'],['astral','Comet Sprite','#E8C98A','firefly'],
   ['abyssal','Glow Jelly','#FF8FA3','fish'],['abyssal','Pearl Crab','#65C8A0','spider']
  ].forEach(function (c) {
    MB.CRITTERS.push({ id:'critter-' + MB.CRITTERS.length, world:c[0], name:c[1], color:c[2], shape:c[3] });
  });

  /* Eight world keepers (NPCs) with real functions */
  MB.WORLD_NPCS = [
    { id:'npc-verdant', world:'verdant', name:'Elowen Root', title:'Warden of the Ruins', color:'#3E6B35', trim:'#A8C686', hat:'leaf', fn:'help', fnLabel:'Ask about the Ruins',
      line:'The roots open for the patient. Count your steps, and the plant walls will count with you.' },
    { id:'npc-clockwork', world:'clockwork', name:'Tobias Gear', title:'Citadel Timekeeper', color:'#6B4A26', trim:'#E0A458', hat:'goggles', fn:'records', fnLabel:'View Time Records',
      line:'Every gate here is a second hand. Ride the clock, never fight it.' },
    { id:'npc-frost', world:'frost', name:'Sigrun Vale', title:'Vault Keeper of Winter', color:'#4A6E8A', trim:'#E5F2FA', hat:'fur', fn:'help', fnLabel:'Ask about the Ice',
      line:'Ice is honest: it takes your momentum and keeps it. Aim your slides at walls you trust.' },
    { id:'npc-ember', world:'ember', name:'Kael Forge', title:'Master of the Depths', color:'#7A2E22', trim:'#FF9A5C', hat:'hood', fn:'workshop', fnLabel:'Open the Workshop',
      line:'Water and fire negotiate here daily. Levers are how you join the conversation.' },
    { id:'npc-shadow', world:'shadow', name:'Noctis Vale', title:'Archivist of Echoes', color:'#3A2E5C', trim:'#9C7CFF', hat:'hood', fn:'relics', fnLabel:'View Relics',
      line:'Read the Echo Script from the other side. Everything here is written twice.' },
    { id:'npc-astral', world:'astral', name:'Lyra Starling', title:'Observatory Keeper', color:'#24365E', trim:'#E8C98A', hat:'star', fn:'atlas', fnLabel:'Open the World Atlas',
      line:'The chambers turn with the sky. Stand still, watch one full turn, then walk.' },
    { id:'npc-abyssal', world:'abyssal', name:'Maren Bloom', title:'Gardener of the Abyss', color:'#1E4A44', trim:'#FF8FA3', hat:'leaf', fn:'help', fnLabel:'Ask about the Garden',
      line:'Push the seed-blocks gently. The garden opens for weight given kindly.' },
    { id:'npc-nexus', world:'nexus', name:'The Custodian', title:'Keeper of the Eternal Door', color:'#2E3247', trim:'#E8C98A', hat:'crown', fn:'hint', fnLabel:'Ask for a hint',
      line:'Eight worlds, eight laws, one door. You have walked them all, Pathfinder. Almost.' }
  ];

  /* Relics for restored worlds: 5 originals + 3 additions each */
  const relicSets = {
    frost:[['Winterheart','It beats once a year, at the solstice.'],['Aurora Veil','Woven light, cold to the touch.'],
      ['Glacier Key','It melts only in the lock it belongs to.'],['Snowglobe Atlas','Shake it and the maze snows.'],
      ['Rime Crown','For the monarch of the vault.'],['Frost Lantern','Burns blue and never warm.'],
      ['Ice Compass','Points to the coldest truth nearby.'],['Stillwater Pearl','A frozen moment, perfectly round.']],
    ember:[['Forgeheart Ember','It has never gone out. It is waiting.'],['Obsidian Blade','Cut from the first eruption.'],
      ['Ashen Crown','Heavy with every fire that ended.'],['Magma Dial','Tells time by cooling.'],
      ['Cinder Bell','Rings only in smoke.'],['Ember Chalice','Drinks fire, pours light.'],
      ['Basalt Idol','A guardian of the deep forge.'],['Phoenix Quill','Writes in ash, reads in flame.']],
    astral:[['Star Chart Prime','The first map of roads at night.'],['Eclipse Lens','See the corona of any secret.'],
      ['Comet Tail','Caught, bottled, still moving.'],['Zodiac Ring','Twelve signs, one road.'],
      ['Moon Dial','Keeps the observatory honest.'],['Nebula Pearl','A galaxy in a marble.'],
      ['Astral Astrolabe','Measures doors between worlds.'],['Void Compass','Points away from everything.']],
    abyssal:[['Abyssal Bloom','It flowers in total darkness.'],['Pearl of Tides','The sea keeps its promises in it.'],
      ['Spore Lantern','A garden in a jar.'],['Coral Crown','Grown, never made.'],
      ['Deep Pearl','Pressure made it perfect.'],['Glowroot Staff','Roots that remember light.'],
      ['Tidewater Atlas','Its pages are always wet, always right.'],['Gardener Shears','They prune paths, not plants.']]
  };
  Object.keys(relicSets).forEach(function (wid) {
    const w = MB.worldById(wid);
    relicSets[wid].forEach(function (r, i) {
      MB.RELICS.push({ id:'relic-' + MB.RELICS.length, name:r[0], lore:r[1], world:wid,
        rarity: Math.min(5, 1 + Math.floor(i / 2)), added: i >= 5,
        how:'Hidden in ' + w.name + ' — altars, secret chambers and boss vaults.' });
    });
  });

  /* Stories: 3 per restored world */
  [['frost','The Winterheart Vault','The vault was not locked against thieves. It was locked against spring.'],
   ['frost','Aurora Stair','Climb it on the coldest night and the sky rearranges into a map.'],
   ['frost','Still Water','The hall of still water froze mid-argument. The ripples still disagree.'],
   ['ember','The Drowning Forge','They flooded the forge to cool a blade that would not stop burning. The water learned to boil politely.'],
   ['ember','Rivers of Fire','Every river here flows toward the Forgeheart, like iron remembering a magnet.'],
   ['ember','Ashen Gate','Knock three times. The ash remembers who built it and decides.'],
   ['astral','The Turning Sky','The observatory chambers rotate to match the stars. The maze is a calendar you walk.'],
   ['astral','Eclipse Stair','Each step is a shadow crossing a sun. At the top, briefly, it is always dawn.'],
   ['astral','Heart of Stars','The Celestial Engine does not power the observatory. It apologises to it, constantly, in light.'],
   ['abyssal','The Sinking Gate','It sinks a little every year and blooms a little more. The garden is winning.'],
   ['abyssal','Spore Halls','Breathe shallow here. The spores carry memories, and not all of them are yours.'],
   ['abyssal','Heart of the Abyss','The Gardener is not a monster. It is a promise the deep made to keep something alive.']
  ].forEach(function (s) {
    MB.STORIES.push({ id:'story-' + MB.STORIES.length, world:s[0], title:s[1], text:s[2] });
  });

  /* Hidden rooms: 2 per restored world */
  [['Ice Treasury','Frozen chests in a hall of blue light.'],['Aurora Shrine','A shrine under a ceiling of moving light.'],
   ['Forge Vault','Weapons and wealth, still warm.'],['Ember Garden','Flowers of ash and ember.'],
   ['Star Vault','Charts and crystals under a glass dome.'],['Eclipse Chamber','A room where it is always totality.'],
   ['Pearl Grotto','A grotto of glow-pearls and tide pools.'],['Bloom Chamber','The garden’s secret heart, in flower.']
  ].forEach(function (h) {
    MB.HIDDEN_ROOMS.push({ id:'hidden-' + MB.HIDDEN_ROOMS.length, name:h[0], desc:h[1] });
  });

  /* Mechanism codex + help for restored mechanisms */
  MB.MECHANISMS.push(
    ['ice','Ice Floor','You slide until a wall or rough floor stops you. Frost Boots grip.'],
    ['push','Pushable Block','Walk into it to push. Blocks hold pressure plates and plug corridors.'],
    ['water','Water Level','Deep water blocks the way; levers raise and drain the flood.'],
    ['rotate','Rotating Chamber','A chamber ring that turns 90 degrees on its cycle. Ride the turn.']
  );
  [['Ice Floors','Entering ice slides you in your direction until a wall or rough floor stops you. Plan slides like moves. Frost Boots cancel sliding.'],
   ['Pushable Blocks','Walk into a seed-block to push it one tile. Blocks can hold pressure plates open — and can plug a corridor, so push with care.'],
   ['Water Levels','Deep water is impassable; shallow water is walkable. Levers raise and drain the flood, swapping which road is open. An Ember Cloak wades deep water safely.'],
   ['Rotating Chambers','Chamber rings turn 90 degrees on a step cycle, carrying their walls with them. Warning runes glow before the turn.'],
   ['The Eight Worlds','Verdant, Clockwork, Frostbound, Ember, Shadow, Astral, Abyssal and the Infinite Nexus. Each boss maze yields an Atlas Shard; eight shards wake the Eternal Door.']
  ].forEach(function (h) { MB.HELP.push({ id:'help-' + MB.HELP.length, title:h[0], text:h[1] }); });

  /* Achievements for restored worlds + full campaign */
  const achIcons = ['snow','flame','star','bloom','crown','gem','gem','star','atlas','door'];
  [['Frostbound Restored','Complete The Frostbound Vault.','worldFrost',1],
   ['Ember Restored','Complete The Ember Depths.','worldEmber',1],
   ['Astral Restored','Complete The Astral Observatory.','worldAstral',1],
   ['Abyssal Restored','Complete The Abyssal Garden.','worldAbyssal',1],
   ['Eightfold Atlas','Complete all 48 campaign levels.','levelsDone',48],
   ['Relic Sovereign','Collect 60 relics.','relicsOwned',60],
   ['Full Collection','Collect every relic in the Atlas.','relicsOwned',72],
   ['Star Sovereign','Earn 100 campaign stars.','stars',100],
   ['Shard Bearer','Recover 4 Atlas Shards.','shards',4],
   ['Door Opener','Recover all 8 Atlas Shards.','shards',8]
  ].forEach(function (a, i) {
    MB.ACHIEVEMENTS.push({ id:'ach-' + MB.ACHIEVEMENTS.length, name:a[0], desc:a[1],
      metric:a[2], target:a[3], pool:'Campaign', icon:achIcons[i] || 'star' });
  });
  // Retarget old full-campaign achievements to the eight-world totals
  MB.ACHIEVEMENTS.forEach(function (a) {
    if (a.name === 'The Eternal Pathfinder') { a.desc = 'Complete 24 campaign levels.'; }
    if (a.name === 'Grand Collection') { a.desc = 'Collect 40 relics.'; }
  });

  /* Skins: restored-world skins now unlock from their worlds */
  MB.SKINS.forEach(function (s) {
    if (s.id === 'frost') { s.unlock = 'Complete The Frostbound Vault.'; s.how = 'world:frost'; }
    if (s.id === 'ember') { s.unlock = 'Complete The Ember Depths.'; s.how = 'world:ember'; }
    if (s.id === 'astral') { s.unlock = 'Complete The Astral Observatory.'; s.how = 'world:astral'; }
    if (s.id === 'abyssal') { s.unlock = 'Complete The Abyssal Garden.'; s.how = 'world:abyssal'; }
    if (s.id === 'golden') { s.unlock = 'Earn 100 campaign stars.'; s.how = 'stars:100'; }
    if (s.id === 'eternal') { s.unlock = 'Finish the campaign and collect every relic.'; }
  });
  MB.NPCS[0].line = 'The Atlas shifted again last night, Pathfinder. Eight worlds, one door — and your thread through all of it.';
  MB.NPCS[2].line = 'Seventy-two relics sleep in the Atlas. I keep their names warm until you bring them home.';
  MB.MODES[0].desc = '48 hand-tuned mazes across eight worlds. Restore the Atlas, world by world.';
})();
