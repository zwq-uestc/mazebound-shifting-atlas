/* MAZEBOUND: THE SHIFTING ATLAS — content data.
   4 worlds, 24 campaign levels, 7 modes, 20 mechanisms, 12 skins,
   24 talents, 12 items, 40 relics, 30 achievements, 12 quests,
   12 stories, 8 hidden rooms, 8 challenges, 12 enemies, 10 critters,
   6 lobby NPCs, 32 help entries. Data-driven; no network assets. */
'use strict';
const MB = window.MB = window.MB || {};

MB.PALETTE = {
  bg:'#090E16', panel:'#111B27', panel2:'#172433', gold:'#CDA66B',
  goldBright:'#E8C98A', cyan:'#58D6D0', echo:'#9C7CFF', text:'#E5E9F0',
  muted:'#8496AA', danger:'#E56B65', success:'#65C8A0', ink:'#0B1220'
};
MB.RARITY = [
  { id:'common',    name:'Common',    color:'#9FB4C8', glow:'rgba(159,180,200,.35)' },
  { id:'uncommon',  name:'Uncommon',  color:'#65C8A0', glow:'rgba(101,200,160,.4)' },
  { id:'rare',      name:'Rare',      color:'#58A6D6', glow:'rgba(88,166,214,.45)' },
  { id:'epic',      name:'Epic',      color:'#9C7CFF', glow:'rgba(156,124,255,.5)' },
  { id:'legendary', name:'Legendary', color:'#E8C98A', glow:'rgba(232,201,138,.55)' },
  { id:'mythic',    name:'Mythic',    color:'#FF8FA3', glow:'rgba(255,143,163,.55)' }
];
MB.rarityOf = function (i) { return MB.RARITY[Math.max(0, Math.min(5, i | 0))]; };

MB.WORLDS = [
  { id:'verdant', name:'The Verdant Ruins', cn:'苍翠遗迹', tag:'Where the Atlas first learned to grow.',
    accent:'#7BC47F', accent2:'#CDA66B', floor:'#4A5C3A', floorAlt:'#54683F', wall:'#4A5C3E',
    wallTop:'#3E4D34', wallFace:'#3A4A30', fog:'#0A140C', particle:'firefly', music:'verdant',
    law:'Ancient roots open and close living walls as you walk.',
    mechanisms:['Keys & gates','Pressure plates','Secret walls','Growing plant walls'],
    decor:['mossy pillar','broken statue','fern cluster','amber crystal','root arch','stone lantern',
      'vine curtain','mushroom ring','carved obelisk','fallen column','glow lichen','stone basin',
      'thorn hedge','moss tablet','amber sapling','ruined arch','firefly jar','root knot',
      'sun dial','weathered gargoyle','lily pool','hanging moss'],
    floorVar:['cracked flagstone','moss seams','leaf litter','root-veined stone','amber inlay'],
    wallVar:['moss cap','vine drape','cracked face','carved glyphs','root brace'],
    levels:['The First Step','Whispering Stones','The Amber Gate','Roots Below','The Forgotten Shrine','Heart of the Ruins'],
    boss:'The Stoneheart Altar' },
  { id:'clockwork', name:'The Clockwork Citadel', cn:'发条城堡', tag:'A city that still keeps time for no one.',
    accent:'#E0A458', accent2:'#58A6D6', floor:'#3D4A66', floorAlt:'#46536F', wall:'#5C4A30',
    wallTop:'#54401F', wallFace:'#453620', fog:'#0B0F18', particle:'steam', music:'clockwork',
    law:'Timed gates and dynamic walls move on the citadel clock.',
    mechanisms:['Timed gates','Dynamic walls','Lever chains','Energy bridges'],
    decor:['brass gear','steam pipe','pendulum','pressure gauge','copper valve','riveted plate',
      'clock face','piston housing','chain hoist','oil lamp','gear arch','brass telescope',
      'spring coil','flywheel','rivet column','steam vent','anvil block','copper conduit',
      'escapement wheel','boiler door','signal bell','winding key'],
    floorVar:['riveted brass','grate walkway','oil-stained plate','gear inlay','copper seams'],
    wallVar:['gear relief','pipe run','rivet rows','gauge cluster','vent grille'],
    levels:['Brass Corridor','The Turning Halls','Pressure Logic','Gears of Passage','The Pendulum Vault','The Grand Mechanism'],
    boss:'The Chrono Engine' },
  { id:'shadow', name:'The Shadow Archive', cn:'幽影档案馆', tag:'Every lost road is shelved here, in the dark.',
    accent:'#9C7CFF', accent2:'#58D6D0', floor:'#3A2F5C', floorAlt:'#44376B', wall:'#443A66',
    wallTop:'#3A3054', wallFace:'#322A4D', fog:'#0A0714', particle:'page', music:'shadow',
    law:'The Echo Realm is thin here — phase walls guard the stacks.',
    mechanisms:['Phase walls','Phase roads','Rune order','Echo secrets'],
    decor:['tall bookshelf','floating page','ghost lantern','ink well','reading desk','scroll rack',
      'candle cluster','archive ladder','sealed tome','quill stand','star chart','velvet rope',
      'card catalogue','globe of echoes','banned shelf','paper crane','hourglass','ink bottle',
      'bookmark ribbon','moth lamp','whisper vent','index statue'],
    floorVar:['dark parquet','rune carpet','ink-stained stone','page-scattered tile','violet mosaic'],
    wallVar:['book spines','rune script','candle niches','torn tapestry','ghost script'],
    levels:['The Silent Library','Pages in the Dark','Echo Script','Hidden Knowledge','The Unwritten Passage','Keeper of Secrets'],
    boss:'The Echo Warden' },
  { id:'nexus', name:'The Infinite Nexus', cn:'无限中枢', tag:'All paths return. Only one leaves.',
    accent:'#E8C98A', accent2:'#FF8FA3', floor:'#343A4D', floorAlt:'#3D4359', wall:'#3E445E',
    wallTop:'#363C52', wallFace:'#2C3145', fog:'#07080F', particle:'star', music:'nexus',
    law:'Every law at once: phase, portals, one-way folds, shifting walls.',
    mechanisms:['Portal pairs','One-way folds','Phase + timed chains','Multi-rune seals'],
    decor:['orrery ring','reality shard','star pillar','void lantern','meridian arch','prism cluster',
      'gravity well','atlas globe','fracture mirror','orbit ring','door fragment','constellation tile',
      'zero bell','phase monolith','star compass','echo obelisk','rift curtain','golden astrolabe',
      'void basin','meridian stone','infinity loop','eternal keyhole'],
    floorVar:['obsidian tile','star inlay','fractured marble','gold circuit','void glass'],
    wallVar:['iridescent edge','star map relief','fracture lines','gold filigree','phase shimmer'],
    levels:['Fractured Reality','All Paths Return','The Impossible Gate','Echoes of Four','The Last Labyrinth','The Eternal Door'],
    boss:'The Eternal Door' }
];
MB.worldById = function (id) { return MB.WORLDS.find(w => w.id === id) || MB.WORLDS[0]; };

/* Campaign level configs: size = tile grid (odd), algo, feature density.
   Objectives / optional challenge / par values drive stars + settlement. */
MB.LEVELS = [];
(function buildLevels() {
  const algos = ['backtracker','prim','kruskal','wilson','growing','rooms'];
  const feats = [
    // verdant: teach move, fog, key, secret, rune, boss plates
    { keys:1, plates:0, levers:0, runes:0, phase:0, portals:0, traps:0, secrets:0, enemies:0, teach:'move' },
    { keys:1, plates:1, levers:0, runes:0, phase:0, portals:0, traps:1, secrets:1, enemies:1, teach:'secret' },
    { keys:2, plates:1, levers:1, runes:1, phase:0, portals:0, traps:1, secrets:1, enemies:2, teach:'rune' },
    { keys:2, plates:2, levers:1, runes:1, phase:1, portals:0, traps:2, secrets:1, enemies:2, teach:'phase' },
    { keys:2, plates:2, levers:2, runes:2, phase:1, portals:1, traps:2, secrets:2, enemies:3 },
    { keys:3, plates:3, levers:2, runes:2, phase:1, portals:1, traps:3, secrets:2, enemies:3, boss:true },
    // clockwork: timed + dynamic + bridges
    { keys:1, plates:1, levers:1, runes:0, phase:0, portals:0, traps:2, secrets:1, enemies:2, timed:1, teach:'timed' },
    { keys:2, plates:1, levers:2, runes:1, phase:0, portals:0, traps:2, secrets:1, enemies:3, dynamic:2 },
    { keys:2, plates:3, levers:2, runes:1, phase:1, portals:0, traps:3, secrets:1, enemies:3, timed:2 },
    { keys:2, plates:2, levers:3, runes:2, phase:1, portals:1, traps:3, secrets:2, enemies:4, dynamic:3, bridges:1 },
    { keys:3, plates:3, levers:3, runes:2, phase:1, portals:1, traps:4, secrets:2, enemies:4, timed:3, bridges:2 },
    { keys:3, plates:3, levers:4, runes:3, phase:1, portals:2, traps:4, secrets:2, enemies:5, boss:true, timed:3, dynamic:3, bridges:2 },
    // shadow: phase flagship, dark
    { keys:1, plates:0, levers:1, runes:1, phase:2, portals:0, traps:1, secrets:2, enemies:2, dark:1, teach:'echo' },
    { keys:2, plates:1, levers:1, runes:2, phase:2, portals:1, traps:2, secrets:2, enemies:3, dark:1 },
    { keys:2, plates:1, levers:2, runes:3, phase:3, portals:1, traps:2, secrets:2, enemies:3, runeOrder:true },
    { keys:2, plates:2, levers:2, runes:3, phase:3, portals:2, traps:3, secrets:3, enemies:4, dark:1 },
    { keys:3, plates:2, levers:3, runes:3, phase:4, portals:2, traps:3, secrets:3, enemies:4, runeOrder:true },
    { keys:3, plates:3, levers:3, runes:4, phase:4, portals:2, traps:4, secrets:3, enemies:5, boss:true, runeOrder:true, dark:1 },
    // nexus: everything
    { keys:2, plates:2, levers:2, runes:2, phase:3, portals:2, traps:3, secrets:2, enemies:4, oneway:2 },
    { keys:3, plates:2, levers:3, runes:3, phase:3, portals:3, traps:4, secrets:2, enemies:5, dynamic:2, oneway:3 },
    { keys:3, plates:3, levers:3, runes:3, phase:4, portals:3, traps:4, secrets:3, enemies:5, timed:2, bridges:2 },
    { keys:3, plates:3, levers:4, runes:4, phase:4, portals:3, traps:5, secrets:3, enemies:6, runeOrder:true, oneway:3 },
    { keys:4, plates:4, levers:4, runes:4, phase:5, portals:4, traps:5, secrets:3, enemies:6, dynamic:3, timed:3, bridges:2 },
    { keys:4, plates:4, levers:4, runes:5, phase:5, portals:4, traps:6, secrets:4, enemies:7, boss:true, finale:true, runeOrder:true, timed:3, dynamic:3, bridges:3, oneway:3 }
  ];
  const optionalPool = [
    'Finish without using a hint','Find the hidden chamber','Explore at least 70% of the maze',
    'Open every chest','Take no damage','Finish under par time','Collect 25 ancient gold',
    'Use Phase Shift at most 6 times','Discover every secret wall','Finish with 90% stability'
  ];
  MB.WORLDS.forEach(function (w, wi) {
    w.levels.forEach(function (name, li) {
      const i = wi * 6 + li, f = feats[i];
      const size = 15 + wi * 4 + li * 2 + (f.boss ? 4 : 0);
      MB.LEVELS.push({
        id: w.id + '-' + (li + 1), world: w.id, index: li, name: name,
        seed: 'atlas-' + w.id + '-' + (li + 1) + '-v3', size: size,
        algo: algos[(i + wi) % algos.length], features: f,
        objective: f.boss ? 'Awaken ' + w.boss + ', complete its stages, and escape through the final exit.'
          : (f.runes ? 'Activate ' + f.runes + ' rune node' + (f.runes > 1 ? 's' : '') + ', then reach the exit.'
                     : 'Find the key, open the way, and reach the exit.'),
        optional: optionalPool[i % optionalPool.length],
        parTime: 90 + i * 18, parSteps: Math.round(size * size * 0.62),
        rewardGold: 40 + i * 12, rewardXp: 30 + i * 10
      });
    });
  });
})();

MB.DIFFICULTIES = [
  { id:'explorer',   name:'Explorer',   view:7.5, trapMul:0.6, hintCost:0, rewardMul:0.8, stability:130,
    desc:'Wide lantern light, gentler traps, free hints.' },
  { id:'adventurer', name:'Adventurer', view:6.5, trapMul:1,   hintCost:25, rewardMul:1,   stability:100,
    desc:'The intended Atlas experience.' },
  { id:'pathfinder', name:'Pathfinder', view:5.8, trapMul:1.3, hintCost:50, rewardMul:1.3, stability:90,
    desc:'Denser mechanisms, tighter routes, richer rewards.' },
  { id:'master',     name:'Master',     view:5.2, trapMul:1.6, hintCost:90, rewardMul:1.6, stability:80,
    desc:'Low tolerance. Enemies notice you sooner.' },
  { id:'nightmare',  name:'Nightmare',  view:4.6, trapMul:2,   hintCost:150, rewardMul:2.2, stability:70,
    desc:'A thin candle in a shifting dark. For the obsessed.' }
];
MB.difficultyById = function (id) { return MB.DIFFICULTIES.find(d => d.id === id) || MB.DIFFICULTIES[1]; };

MB.MODES = [
  { id:'campaign', name:'Campaign', icon:'atlas', color:'#CDA66B',
    desc:'24 hand-tuned mazes across four worlds. Restore the Atlas, world by world.' },
  { id:'endless', name:'Endless Labyrinth', icon:'spiral', color:'#58D6D0',
    desc:'Floor after floor, deeper and stranger. Choose a boon after every escape.' },
  { id:'trials', name:'Time Trials', icon:'hourglass', color:'#E0A458',
    desc:'Fixed seeds, medal times, your best route ghosted beside you.' },
  { id:'daily', name:'Daily Expedition', icon:'sun', color:'#7BC47F',
    desc:'One offline maze per local day, with a rotating rule combination.' },
  { id:'puzzle', name:'Puzzle Vault', icon:'rune', color:'#9C7CFF',
    desc:'Eight logic vaults: step limits, phase limits, rune orders, portal routes.' },
  { id:'survival', name:'Survival', icon:'flame', color:'#E56B65',
    desc:'The maze loses stability around you. Keep moving. Find the way out.' },
  { id:'custom', name:'Custom Maze', icon:'compass', color:'#58A6D6',
    desc:'Sixteen parameters, six algorithms, your own labyrinth — validated solvable.' }
];

MB.MECHANISMS = [
  ['wall','Atlas Wall','Blocks movement; carries the world material.'],
  ['road','Worn Road','Basic walkable floor with texture variants.'],
  ['door','Sealed Gate','A coloured lock that needs its matching key.'],
  ['key','Ancient Key','Opens one sealed gate of the same sigil.'],
  ['plate','Pressure Plate','Step on it to latch its linked gate open.'],
  ['lever','Brass Lever','Toggles linked gates, bridges and dynamic walls.'],
  ['rune','Rune Node','Activate runes (sometimes in order) to unseal the exit.'],
  ['secret','Secret Wall','Cracked masonry. Interact or scan to reveal a passage.'],
  ['phaseWall','Phase Wall','Solid in one realm, open in the other.'],
  ['phaseRoad','Phase Road','A bridge of echo-stone that exists in one realm only.'],
  ['portal','Portal Pair','Step in, arrive at its twin. Counts as one step.'],
  ['oneway','One-Way Fold','Pass only in the arrow direction.'],
  ['dynamic','Dynamic Wall','Rises and sinks on a step cycle, with warning runes.'],
  ['timed','Timed Gate','Opens and closes on the citadel clock.'],
  ['fragile','Fragile Floor','Cracks underfoot and breaks after you leave.'],
  ['trap','Cycle Trap','Warns, then strikes. Shield or timing saves you.'],
  ['bridge','Energy Bridge','A span of light over the void, switched by mechanisms.'],
  ['plant','Growing Plant Wall','Living roots that open and close with your steps.'],
  ['restore','Sanctuary','Restores stability and sets a safe return point.'],
  ['exit','Final Exit','Sealed until the objective is complete, then escape.'],
  ['chest','Treasure Chest','Gold, crystals, items — sometimes a relic.'],
  ['altar','Relic Altar','Holds a collectible relic of the world.'],
  ['checkpoint','Checkpoint Shrine','Your return point after a fall or a trap.'],
  ['tablet','Story Tablet','A fragment of the Atlas chronicle.'],
  ['fragment','Map Fragment','Reveals a legal patch of the surrounding maze.']
];

MB.SKINS = [
  { id:'pathfinder', name:'The Pathfinder', rarity:1, cape:'#2E6E6A', trim:'#CDA66B', hood:'#1E4A47', hat:'hood', particle:'#58D6D0', unlock:'Default explorer garb.', how:'default' },
  { id:'verdant', name:'Verdant Warden', rarity:2, cape:'#3E6B35', trim:'#A8C686', hood:'#2A4A24', hat:'leaf', particle:'#7BC47F', unlock:'Complete The Verdant Ruins.', how:'world:verdant' },
  { id:'brass', name:'Brass Engineer', rarity:2, cape:'#6B4A26', trim:'#E0A458', hood:'#4A3319', hat:'goggles', particle:'#E0A458', unlock:'Complete The Clockwork Citadel.', how:'world:clockwork' },
  { id:'frost', name:'Frost Nomad', rarity:2, cape:'#7FA8C9', trim:'#E5F2FA', hood:'#4A6E8A', hat:'fur', particle:'#BFE6FF', unlock:'Reach Endless floor 10.', how:'endless:10' },
  { id:'ember', name:'Ember Seeker', rarity:3, cape:'#7A2E22', trim:'#FF9A5C', hood:'#4A1A12', hat:'hood', particle:'#FF9A5C', unlock:'Survive 3 Survival escapes.', how:'survival:3' },
  { id:'shadow', name:'Shadow Scribe', rarity:3, cape:'#3A2E5C', trim:'#9C7CFF', hood:'#241C3D', hat:'hood', particle:'#9C7CFF', unlock:'Complete The Shadow Archive.', how:'world:shadow' },
  { id:'astral', name:'Astral Cartographer', rarity:3, cape:'#24365E', trim:'#E8C98A', hood:'#16233F', hat:'star', particle:'#E8C98A', unlock:'Collect 20 relics.', how:'relics:20' },
  { id:'abyssal', name:'Abyssal Botanist', rarity:3, cape:'#1E4A44', trim:'#FF8FA3', hood:'#12302C', hat:'leaf', particle:'#65C8A0', unlock:'Find 10 hidden chambers.', how:'secrets:10' },
  { id:'nexus', name:'Nexus Guardian', rarity:4, cape:'#2E3247', trim:'#E8C98A', hood:'#1B1E2B', hat:'crown', particle:'#FF8FA3', unlock:'Complete The Infinite Nexus.', how:'world:nexus' },
  { id:'golden', name:'Golden Voyager', rarity:4, cape:'#8A6A2E', trim:'#FFE9B0', hood:'#5C4519', hat:'crown', particle:'#FFE9B0', unlock:'Earn 72 campaign stars.', how:'stars:72' },
  { id:'echo', name:'Echo Wanderer', rarity:4, cape:'#4A3A7A', trim:'#58D6D0', hood:'#2E2450', hat:'hood', particle:'#58D6D0', unlock:'Shift phase 300 times.', how:'phase:300' },
  { id:'eternal', name:'The Eternal Explorer', rarity:5, cape:'#E8E2D0', trim:'#CDA66B', hood:'#B8AC8E', hat:'crown', particle:'#FFFFFF', unlock:'Finish the campaign and collect all 40 relics.', how:'eternal' }
];
MB.skinById = function (id) { return MB.SKINS.find(s => s.id === id) || MB.SKINS[0]; };

MB.TALENT_BRANCHES = [
  { id:'navigator', name:'Navigator', color:'#58D6D0', desc:'See farther, map faster, never lose the thread.' },
  { id:'survivor', name:'Survivor', color:'#65C8A0', desc:'Endure traps, guardians and the collapsing dark.' },
  { id:'archivist', name:'Archivist', color:'#E8C98A', desc:'Turn exploration into knowledge and wealth.' }
];
MB.TALENTS = [
  ['navigator','Lantern Reach','+0.5 vision radius per rank.',3],['navigator','Cartographer Eye','Minimap reveals mechanism icons farther away.',3],
  ['navigator','Marker Satchel','+3 map markers per rank.',2],['navigator','Deep Scan','Scan radius +1 per rank.',3],
  ['navigator','Quick Echo','Scan cooldown -20% per rank.',3],['navigator','Forksense','Dead ends near you are faintly marked.',1],
  ['navigator','Trail Memory','Your walked route glows on the full map.',1],['navigator','Atlas Sight','Exit direction shimmers at forks.',1],
  ['survivor','Sturdy Heart','+15 max stability per rank.',3],['survivor','Trapwise','Trap damage -20% per rank.',3],
  ['survivor','Sanctuary Bloom','Sanctuaries restore +50% per rank.',2],['survivor','Supply Belt','+1 starting supply per rank.',2],
  ['survivor','Steady Nerves','Danger states fade 30% faster per rank.',2],['survivor','Early Warning','Traps warn one beat earlier.',1],
  ['survivor','Second Wind','Once per run, survive a fatal blow at 1 stability.',1],['survivor','Unbroken','Guardian contact no longer knocks you back.',1],
  ['archivist','Field Notes','+15% exploration XP per rank.',3],['archivist','Relic Sense','Relic altars glimmer through fog when near.',2],
  ['archivist','Crack Reader','Secret walls show clearer cracks.',2],['archivist','Deep Pockets','+2 backpack capacity per rank.',2],
  ['archivist','Goldnose','+20% ancient gold per rank.',3],['archivist','Workshop Friend','Crafting costs -15% per rank.',2],
  ['archivist','Quest Ledger','+25% quest rewards.',1],['archivist','Grand Archivist','Codex entries grant bonus XP when read.',1]
].map(function (t, i) {
  return { id:'talent-' + i, branch:t[0], name:t[1], desc:t[2], max:t[3], cost:1,
           icon:['eye','map','marker','scan','echo','fork','trail','atlas','heart','shield','bloom','belt',
                 'nerve','bell','wind','stone','book','gem','crack','pocket','coin','hammer','ledger','crown'][i] };
});

MB.ITEMS = [
  { id:'compass', name:'Compass', rarity:1, icon:'compass', cost:30, desc:'Points toward the current objective for 10 seconds.', use:'objective' },
  { id:'scanner', name:'Echo Scanner', rarity:2, icon:'scan', cost:45, desc:'Reveals hidden mechanisms and secret walls nearby.', use:'scan' },
  { id:'lantern', name:'Lantern', rarity:1, icon:'lantern', cost:25, desc:'+2 vision radius for 30 seconds.', use:'vision' },
  { id:'chalk', name:'Chalk Marker', rarity:0, icon:'chalk', cost:10, desc:'Places an extra permanent map marker.', use:'marker' },
  { id:'repair', name:'Repair Kit', rarity:1, icon:'repair', cost:35, desc:'Restores 40 stability immediately.', use:'heal' },
  { id:'phasecell', name:'Phase Battery', rarity:2, icon:'battery', cost:40, desc:'Resets Phase Shift cooldown and grants a free shift.', use:'phase' },
  { id:'anchor', name:'Time Anchor', rarity:3, icon:'anchor', cost:70, desc:'Freezes dynamic walls, timed gates and traps for 12 seconds.', use:'freeze' },
  { id:'recall', name:'Recall Stone', rarity:2, icon:'recall', cost:55, desc:'Returns you to the last checkpoint shrine.', use:'recall' },
  { id:'shield', name:'Trap Shield', rarity:2, icon:'shield', cost:50, desc:'Negates the next trap or guardian hit.', use:'shield' },
  { id:'mapfrag', name:'Map Fragment', rarity:2, icon:'map', cost:45, desc:'Reveals a legal patch of map around you.', use:'reveal' },
  { id:'lens', name:'Gate Lens', rarity:2, icon:'lens', cost:40, desc:'Shows which key each nearby gate needs, and where keys sleep.', use:'lens' },
  { id:'spark', name:'Atlas Spark', rarity:3, icon:'spark', cost:80, crystals:2, desc:'A burst of scan energy: reveals secrets and charges Phase Shift.', use:'spark' }
];
MB.itemById = function (id) { return MB.ITEMS.find(i => i.id === id); };

(function buildRelics() {
  const orig = {
    verdant:[['Amber Compass','It points to the oldest living thing nearby.'],['Mossbound Idol','A guardian that chose sleep over stone.'],
      ['Verdant Crown','Woven for a queen of roots.'],['Stonekeeper Seal','It still locks a door no one has found.'],['Heartseed','Plant it, and a maze grows around you.']],
    clockwork:[['Brass Hourglass','The sand falls upward on Tuesdays.'],['Broken Cog','The tooth that stopped the citadel.'],
      ['Pendulum Eye','It watches the swing of every second.'],['Mechanist Core','Warm, and faintly ticking.'],['Eternal Spring','Wound once, a thousand years ago.']],
    shadow:[['Lost Manuscript','Every page describes this exact moment.'],['Silent Quill','It writes only what was never said.'],
      ['Echo Lantern','Its light is visible in the other realm.'],['Forgotten Name','Speak it and a shelf somewhere opens.'],['Shadow Lens','Look through it to read the unwritten.']],
    nexus:[['Reality Shard','A splinter of a world that folded wrong.'],['Infinite Dial','It has no numbers, only directions home.'],
      ['Nexus Eye','It blinks when a path changes.'],['Fractured Atlas','The map that broke the world, in pieces.'],['Eternal Keystone','The last stone of the first door.']]
  };
  const added = {
    verdant:[['Sunroot Chalice','It fills with light at dawn, wherever it is.'],['Canopy Astrolabe','Charts stars through leaves.'],['Thornbound Codex','Its pages turn only for the patient.']],
    clockwork:[["Governor's Key",'Winds any mechanism, once.'],['Steamheart Locket','A tiny boiler that beats like a heart.'],['Chrono Flywheel','It spins a second ahead of now.']],
    shadow:[['Marginalia Bell','Rings when a footnote matters.'],['Inkwell of Hours','The ink is distilled time.'],['Unwritten Index','Lists books that were never finished.']],
    nexus:[['Möbius Sigil','One side, endless road.'],['Zero Meridian','The line every map secretly measures from.'],['Doorheart Prism','Splits one door into every door.']]
  };
  const universal = [['Pathfinder Thread','A thread that remembers every corridor.'],['Cartographer Coin','Heads: north. Tails: also north.'],
    ['Echo Pearl','It hums in the realm you are not in.'],['Starfall Token','Minted from a fallen constellation.'],
    ['Labyrinth Rose','It blooms at dead ends.'],["Warden's Bell",'Guardians pause when it tolls.'],
    ['Prism Compass','Seven needles, seven truths.'],['Origin Fragment','The first piece of the first map.']];
  MB.RELICS = [];
  MB.WORLDS.forEach(function (w) {
    orig[w.id].concat(added[w.id]).forEach(function (r, i) {
      MB.RELICS.push({ id:'relic-' + MB.RELICS.length, name:r[0], lore:r[1], world:w.id,
        rarity: Math.min(5, 1 + Math.floor(i / 2)), added: i >= 5,
        how:'Hidden in ' + w.name + ' — altars, secret chambers and boss vaults.' });
    });
  });
  universal.forEach(function (r, i) {
    MB.RELICS.push({ id:'relic-' + MB.RELICS.length, name:r[0], lore:r[1], world:'universal',
      rarity: 2 + (i % 3), added:true, how:'Endless depths, daily expeditions, puzzle vaults and the workshop.' });
  });
})();

MB.ACHIEVEMENTS = [
  // campaign progress 8
  ['First Escape','Complete your first maze.','escapes',1],['Verdant Restored','Complete The Verdant Ruins.','worldVerdant',1],
  ['Clockwork Restored','Complete The Clockwork Citadel.','worldClockwork',1],['Archive Restored','Complete The Shadow Archive.','worldShadow',1],
  ['Nexus Restored','Complete The Infinite Nexus.','worldNexus',1],['Half the Atlas','Complete 12 campaign levels.','levelsDone',12],
  ['Star Collector','Earn 36 campaign stars.','stars',36],['The Eternal Pathfinder','Complete all 24 campaign levels.','levelsDone',24],
  // exploration 6
  ['Cartographer','Explore 90% of one maze.','bestExplore',90],['Hidden Truth','Find your first hidden chamber.','secretsFound',1],
  ['Secret Keeper','Find 10 hidden chambers.','secretsFound',10],['Long Journey','Walk 5,000 steps in total.','totalSteps',5000],
  ['Marathon Pathfinder','Walk 25,000 steps in total.','totalSteps',25000],['Every Corner','Explore 5,000 tiles in total.','totalExplored',5000],
  // mechanism & phase 5
  ['Beyond the Wall','Shift phase for the first time.','phaseShifts',1],['Echo Master','Shift phase 150 times.','phaseShifts',150],
  ['Gatekeeper','Open 25 sealed gates.','gatesOpened',25],['Rune Reader','Activate 40 rune nodes.','runesLit',40],
  ['Portal Hopper','Use 30 portal pairs.','portalsUsed',30],
  // modes 6
  ['Infinite Explorer','Reach Endless floor 10.','bestEndless',10],['Against the Clock','Earn a Time Trial gold medal.','trialGold',1],
  ['Daily Devotion','Complete 7 Daily Expeditions.','dailyDone',7],['Vault Solver','Solve 4 Puzzle Vaults.','puzzleDone',4],
  ['Last Light','Escape Survival 5 times.','survivalDone',5],['Architect','Complete a Custom Maze of your own design.','customDone',1],
  // collection & growth 5
  ['Collector','Collect 10 relics.','relicsOwned',10],['Grand Collection','Collect all 40 relics.','relicsOwned',40],
  ['Talent Bloom','Spend 12 talent points.','talentsSpent',12],['No Help Needed','Finish a level without hints.','noHintWins',1],
  ['Unbroken','Finish a level taking no damage.','flawlessWins',1]
].map(function (a, i) {
  const pools = ['Campaign','Campaign','Campaign','Campaign','Campaign','Campaign','Campaign','Campaign',
    'Exploration','Exploration','Exploration','Exploration','Exploration','Exploration',
    'Mechanisms','Mechanisms','Mechanisms','Mechanisms','Mechanisms',
    'Modes','Modes','Modes','Modes','Modes','Modes',
    'Collection','Collection','Collection','Collection','Collection'];
  return { id:'ach-' + i, name:a[0], desc:a[1], metric:a[2], target:a[3], pool:pools[i],
           icon:['door','leaf','gear','book','star','atlas','star','crown','map','secret','key','steps',
                 'steps','compass','phase','phase','gate','rune','portal','spiral','hourglass','sun',
                 'rune','flame','hammer','gem','gem','talent','eye','shield'][i] };
});

MB.QUEST_TEMPLATES = [
  ['Escape Artist','Complete {n} mazes.','escapes',3,60],['Deep Explorer','Explore {n} new tiles.','tiles',400,50],
  ['Key Bearer','Open {n} sealed gates.','gates',5,55],['Echo Walker','Shift phase {n} times.','phase',12,50],
  ['Treasure Hunter','Open {n} chests.','chests',4,65],['Secret Seeker','Find {n} hidden chambers.','secrets',2,90],
  ['Rune Liturgy','Activate {n} rune nodes.','runes',6,60],['Gold Rush','Collect {n} ancient gold.','gold',150,45],
  ['Swift Feet','Finish a maze under {n} seconds.','swift',240,80],['Endless Descent','Reach Endless floor {n}.','endless',5,100],
  ['Guardian Dodger','Finish {n} mazes taking no damage.','flawless',2,110],['Relic Hunter','Collect {n} relics.','relics',2,120]
].map(function (q, i) { return { id:'quest-' + i, name:q[0], text:q[1], metric:q[2], target:q[3], reward:q[4] }; });

MB.CHALLENGES = [
  { id:'vault-steps', name:'The Frugal Path', rule:'Reach the exit within the step limit.', kind:'steps', limit:130 },
  { id:'vault-phase', name:'Two Shifts Only', rule:'Escape with at most 2 Phase Shifts.', kind:'phase', limit:2 },
  { id:'vault-runes', name:'Order of Echoes', rule:'Light the runes in the shown order, then escape.', kind:'runeOrder', limit:0 },
  { id:'vault-portal', name:'The Folded Road', rule:'The exit is reachable only through portal pairs.', kind:'portal', limit:0 },
  { id:'vault-dark', name:'Candle Logic', rule:'A tiny lantern, a large dark. No hints.', kind:'dark', limit:0 },
  { id:'vault-gold', name:'Every Coin Counts', rule:'Collect every ancient gold coin, then escape.', kind:'gold', limit:0 },
  { id:'vault-fragile', name:'Glass Causeway', rule:'Fragile floors break behind you. Plan the whole route.', kind:'fragile', limit:0 },
  { id:'vault-timed', name:'The Citadel Clock', rule:'Timed gates only. Ride the clock to the exit.', kind:'timed', limit:0 }
];
MB.HIDDEN_ROOMS = [
  ['Relic Altar','A stone altar holding a world relic.'],['Ancient Treasure Room','Chests stacked by a forgotten quartermaster.'],
  ['Lost Library','Shelves of maps to places that moved.'],['Mechanism Workshop','Tools, supplies and a working lever.'],
  ['Echo Shrine','A shrine visible fully only in the Echo Realm.'],['Rune Garden','Runes bloom here like flowers.'],
  ['Hidden Portal Room','A portal pair no chart admits to.'],['Explorer Camp','A cold fire, a warm map fragment, a story.']
].map(function (h, i) { return { id:'hidden-' + i, name:h[0], desc:h[1] }; });

MB.STORIES = [
  ['verdant','The First Cartographer','She drew the Atlas not to escape the maze, but to teach it her name. The roots still whisper it at dawn.'],
  ['verdant','The Amber Gate','The gate was sealed with sap and a promise: whoever returns with the Heartseed may pass without a key. No one has. Yet.'],
  ['verdant','Stoneheart','The altar statue was a guardian who volunteered to become a lock. Its heart still beats when plates are pressed in kindness.'],
  ['clockwork','The City That Ticks','The citadel keeps perfect time for a appointment no one remembers. Every timed gate is a second hand.'],
  ['clockwork','The Governor','He wound the Grand Mechanism once and walked into the Echo Realm to watch it run. He is still watching.'],
  ['clockwork','Broken Cog','One tooth snapped, and the whole city learned improvisation. The engineers called it the first free day.'],
  ['shadow','The Unwritten Passage','Some corridors exist only because no one has described them. The Archive guards them by forgetting on purpose.'],
  ['shadow','Keeper of Secrets','The Keeper is not a person but a habit the library developed: shelving truths where only the curious bleed.'],
  ['shadow','Echo Script','Writing that can be read only from the other realm. Every sentence is a door described twice.'],
  ['nexus','Echoes of Four','Four worlds, four laws, one door. The Nexus is where the Atlas folds its own map.'],
  ['nexus','The Last Labyrinth','It is not the largest maze. It is the one that knows your habits and rearranges its kindness accordingly.'],
  ['nexus','The Eternal Door','Behind it is not treasure. Behind it is the first morning, and every path you ever took, laid out like a garden.']
].map(function (s, i) { return { id:'story-' + i, world:s[0], title:s[1], text:s[2] }; });

MB.ENEMIES = [
  { id:'moss-sentinel', world:'verdant', name:'Moss Sentinel', role:'guard', color:'#5A7A4A', shape:'golem', speed:0, sight:3.2,
    diff:'A rooted statue-guardian. It never chases — it seals its post and strikes only adjacent intruders.' },
  { id:'root-crawler', world:'verdant', name:'Root Crawler', role:'patrol', color:'#7A5A3A', shape:'crawler', speed:0.55, sight:3.6,
    diff:'Scuttles its patrol loop fast; loses you quickly around corners.' },
  { id:'amber-watcher', world:'verdant', name:'Amber Watcher', role:'watcher', color:'#E0A458', shape:'eye', speed:0.25, sight:5.5,
    diff:'A floating amber eye. It does not chase — it alerts every guardian nearby.' },
  { id:'gear-hound', world:'clockwork', name:'Gear Hound', role:'chaser', color:'#B07A3A', shape:'hound', speed:0.85, sight:4.2,
    diff:'The fastest chaser. Break line of sight twice to shake it.' },
  { id:'brass-sentry', world:'clockwork', name:'Brass Sentry', role:'blocker', color:'#C9A227', shape:'sentry', speed:0.4, sight:4,
    diff:'Paces a corridor and physically blocks it; time your pass.' },
  { id:'clockwork-sweeper', world:'clockwork', name:'Clockwork Sweeper', role:'sweeper', color:'#8A9BA8', shape:'sweeper', speed:0.6, sight:3.4,
    diff:'Sweeps a fixed circuit on the citadel clock, trap-like and predictable.' },
  { id:'ink-wraith', world:'shadow', name:'Ink Wraith', role:'phase', color:'#6A5AC9', shape:'wraith', speed:0.7, sight:4.4,
    diff:'Exists fully only in the Echo Realm. In the material world it is a harmless stain.' },
  { id:'whisper-eye', world:'shadow', name:'Whisper Eye', role:'watcher', color:'#9C7CFF', shape:'eye', speed:0.3, sight:6,
    diff:'Sees through fog farther than any guardian and whispers your position to others.' },
  { id:'echo-mimic', world:'shadow', name:'Echo Mimic', role:'mimic', color:'#4A3A7A', shape:'mimic', speed:0.65, sight:2.2,
    diff:'Disguised as a treasure chest until you come close. Scan reveals it.' },
  { id:'phase-sentinel', world:'nexus', name:'Phase Sentinel', role:'phase', color:'#58D6D0', shape:'sentry', speed:0.55, sight:4.6,
    diff:'Shifts realm to follow you. Neither world is safe for long.' },
  { id:'fracture-wraith', world:'nexus', name:'Fracture Wraith', role:'teleport', color:'#FF8FA3', shape:'wraith', speed:0.5, sight:4.8,
    diff:'Fractures short distances toward you when it loses sight.' },
  { id:'nexus-custodian', world:'nexus', name:'Nexus Custodian', role:'custodian', color:'#E8C98A', shape:'golem', speed:0.45, sight:5,
    diff:'The Eternal Door’s own guard. Slow, relentless, and it never forgets a corridor.' }
];
MB.CRITTERS = [
  ['verdant','Verdant Fireflies','#B8E986','firefly'],['verdant','Golden Butterfly','#E8C98A','butterfly'],
  ['verdant','Stone Lizard','#9FB4A8','lizard'],['clockwork','Micro Mech-Spider','#C9A227','spider'],
  ['clockwork','Copper Wing-Mite','#E0A458','mite'],['clockwork','Repair Bot','#8A9BA8','bot'],
  ['shadow','Page Sprite','#E5E9F0','page'],['shadow','Umbral Bird','#6A5AC9','bird'],
  ['nexus','Starlight Fish','#58D6D0','fish'],['nexus','Pocket Planet','#FF8FA3','planet']
].map(function (c, i) { return { id:'critter-' + i, world:c[0], name:c[1], color:c[2], shape:c[3] }; });

MB.NPCS = [
  { id:'aster', name:'Aster Vellum', title:'Keeper of the Atlas', color:'#2E6E6A', trim:'#CDA66B', hat:'hood', fn:'atlas', fnLabel:'Open the World Atlas',
    line:'The Atlas shifted again last night, Pathfinder. Four worlds, one door — and your thread through all of it.' },
  { id:'mira', name:'Mira Coil', title:'Workshop Mechanist', color:'#6B4A26', trim:'#E0A458', hat:'goggles', fn:'workshop', fnLabel:'Open the Workshop',
    line:'Bring me gold and crystal, and I will turn them into second chances. Scanners, shields, anchors — name it.' },
  { id:'lyra', name:'Lyra Nocturne', title:'Relic Archivist', color:'#3A2E5C', trim:'#9C7CFF', hat:'hood', fn:'relics', fnLabel:'View the Relic Collection',
    line:'Forty relics sleep in the Atlas. I keep their names warm until you bring them home.' },
  { id:'rowan', name:'Rowan Ashfall', title:'Expedition Mentor', color:'#3E6B35', trim:'#A8C686', hat:'leaf', fn:'help', fnLabel:'Read the Field Guide',
    line:'Rule one: the maze is never unfair, only unread. Rule two: mark your forks. Rule three: come back alive.' },
  { id:'selene', name:'Selene Meridian', title:'Keeper of Records', color:'#24365E', trim:'#E8C98A', hat:'star', fn:'records', fnLabel:'View Local Records',
    line:'Every escape is written here — yours alone, no invented rivals. Beat your own ghost, Pathfinder.' },
  { id:'orin', name:'Orin', title:'Atlas Sprite', color:'#58D6D0', trim:'#FFFFFF', hat:'sprite', fn:'hint', fnLabel:'Ask Orin for a hint',
    line:'I am small, I am bright, and I know where the walls pretend. Ask, and I shall point — vaguely, but truly.' }
];

MB.HELP = [
  ['Moving','WASD or arrow keys move tile by tile; hold to keep walking. Click an adjacent tile, or click explored ground to pathfind safely.'],
  ['Phase Shift','Press Space to swap between the Material and Echo realms. Phase walls and roads exist in only one realm. You cannot shift into solid stone.'],
  ['The Map','Fog lifts as you explore. The minimap remembers both realms; Tab switches its layer, M opens the full map, B places a marker.'],
  ['Keys & Gates','Coloured sigil keys open matching sealed gates. The Gate Lens shows which key a gate wants.'],
  ['Pressure Plates','Step on a plate to latch its linked gate open. Plates are carved with the gate sigil.'],
  ['Levers','Press E beside a lever to toggle its linked gates, bridges and dynamic walls.'],
  ['Rune Nodes','Stand on a rune and press E. Some vaults demand a shown order — a wrong rune resets the sequence, never the run.'],
  ['Secret Walls','Cracked masonry hides passages. Interact with E, or reveal cracks with Scan (Q) and the Echo Scanner.'],
  ['Portals','Portal pairs share a colour and sigil. Stepping in moves you to the twin and counts as one step.'],
  ['One-Way Folds','Arrow tiles may be entered and left only in the arrow direction. Plan the return before you commit.'],
  ['Dynamic Walls','Walls that rise and sink on a step cycle. Warning runes glow one step before they move.'],
  ['Timed Gates','Citadel gates open and close on a clock. The ring above the gate shows its phase.'],
  ['Fragile Floors','Cracked glass floors break after you leave them. They guard optional treasure, never the only road.'],
  ['Cycle Traps','Traps warn (amber), strike (red), then rest. A Trap Shield negates one strike.'],
  ['Energy Bridges','Light-spans over the void, switched by levers and runes. They never vanish under your feet.'],
  ['Plant Walls','Living roots open and close as you walk. Count your steps in the Verdant Ruins.'],
  ['Guardians','Enemies show their state: patrol, observe, alert, chase, search. Break line of sight to lose them. Touch costs stability.'],
  ['Stability','Your health. Traps and guardians drain it; sanctuaries, supplies and Repair Kits restore it. At zero, the run ends.'],
  ['Scan & Hints','Q scans for secrets. H gives three grades of hint, from a direction to a legal partial route. Hints cost score, never dignity.'],
  ['Items','Number keys 1–6 use hotbar items. Equip items in the Workshop; craft more with gold and echo crystals.'],
  ['Stars','One star for escaping, one for the optional challenge, one for par performance. Replay levels to perfect them.'],
  ['Talents','Talent points come from levels and modes. Navigator, Survivor and Archivist effects are always real. Reset refunds every point.'],
  ['Relics','Forty relics hide on altars, in secret chambers and boss vaults. The collection tracks clues for the missing.'],
  ['Endless Boons','After each Endless floor, choose one of three boons. Every fifth floor is a guardian maze.'],
  ['Time Trials','Fixed seeds and medal times. Your best route returns as a ghost trail to race.'],
  ['Daily Expedition','One maze per local day, generated offline from the date. Rewards claim once per day; streaks are kept.'],
  ['Puzzle Vault','Eight logic rules: step limits, phase limits, rune orders, portal roads, darkness, gold, glass and clocks.'],
  ['Survival','Instability spreads with warning. Safe ground, supplies and speed are your tools — the exit is still the goal.'],
  ['Custom Maze','Sixteen parameters and six algorithms. Every custom maze is validated solvable before you enter.'],
  ['Saving','Progress autosaves locally. Export a JSON save from Settings; import validates structure and version before applying.'],
  ['Difficulty','Five difficulties change vision, traps, hints, stability and rewards — never the fairness of the route.'],
  ['Accessibility','High contrast, colour-blind shapes, large text, reduced motion and reduced flashing live in Settings.']
].map(function (h, i) { return { id:'help-' + i, title:h[0], text:h[1] }; });

MB.BOONS = [
  { id:'boon-vision', name:'Wide Lantern', desc:'+1 vision radius for the rest of the descent.' },
  { id:'boon-heart', name:'Deep Heart', desc:'+30 max stability and restore 30 now.' },
  { id:'boon-swift', name:'Swift Boots', desc:'Move 15% faster.' },
  { id:'boon-gold', name:'Gilded Thread', desc:'+50% gold on every floor below.' },
  { id:'boon-phase', name:'Echo Lung', desc:'Phase Shift cooldown halved.' },
  { id:'boon-shield', name:'Warden Charm', desc:'Gain a shield at the start of every floor.' },
  { id:'boon-scan', name:'Far Scan', desc:'Scan radius +2, cooldown halved.' },
  { id:'boon-luck', name:'Atlas Favour', desc:'Chests below hold richer rewards.' }
];
MB.TRIALS = [
  { id:'trial-1', name:'Verdant Sprint', world:'verdant', seed:'trial-verdant-1', size:21, gold:75, silver:110, bronze:160 },
  { id:'trial-2', name:'Brass Dash', world:'clockwork', seed:'trial-brass-2', size:25, gold:95, silver:140, bronze:200 },
  { id:'trial-3', name:'Echo Circuit', world:'shadow', seed:'trial-echo-3', size:27, gold:115, silver:165, bronze:235 },
  { id:'trial-4', name:'Nexus Run', world:'nexus', seed:'trial-nexus-4', size:31, gold:140, silver:200, bronze:285 }
];
MB.DAILY_RULES = [
  'Phase walls are plentiful today.','Traps cycle faster; rewards are richer.','A dark day: lantern light is thin.',
  'Portals fold the road short.','Secret chambers are generous today.','Guardians are restless — and valuable.',
  'Timed gates rule the clock today.'
];
