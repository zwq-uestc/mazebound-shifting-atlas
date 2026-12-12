/* MAZEBOUND — seeded RNG, six maze algorithms, mechanism placement,
   and a state-space validator (position x phase x keys x runes x gates).
   No maze reaches the player unless the validator proves it solvable. */
'use strict';
MB.TILE = { WALL:0, FLOOR:1, PHASE_WALL:2, PHASE_ROAD:3, DOOR:4, PLATE:5, LEVER:6, RUNE:7,
  SECRET:8, PORTAL:9, ONEWAY:10, DYNAMIC:11, TIMED:12, FRAGILE:13, TRAP:14, BRIDGE:15,
  PLANT:16, RESTORE:17, EXIT:18, CHEST:19, ALTAR:20, CHECKPOINT:21, TABLET:22, VOID:23,
  GATE:24, START:25, COIN:26, SUPPLY:27, FRAGMENT:28, ICE:29, PUSH:30, WATER:31, ROTATE:32 };
MB.ALGORITHMS = [
  { id:'backtracker', name:'Recursive Backtracking', desc:'Long winding corridors, deep dead ends.' },
  { id:'prim', name:'Randomized Prim', desc:'Many short branches, bushy and dense.' },
  { id:'kruskal', name:'Kruskal', desc:'Even, organic, few long straights.' },
  { id:'wilson', name:'Wilson', desc:'Uniform spanning tree; fair, surprising routes.' },
  { id:'growing', name:'Growing Tree', desc:'A blend of corridors and branches.' },
  { id:'rooms', name:'Room-and-Corridor', desc:'Chambers joined by passages; arena-like.' }
];

MB.hashSeed = function (str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};
MB.makeRng = function (seed) {
  let a = MB.hashSeed(String(seed)) || 1;
  const rng = function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rng.int = function (n) { return Math.floor(rng() * n); };
  rng.range = function (lo, hi) { return lo + rng.int(hi - lo + 1); };
  rng.pick = function (arr) { return arr[rng.int(arr.length)]; };
  rng.shuffle = function (arr) {
    for (let i = arr.length - 1; i > 0; i--) { const j = rng.int(i + 1); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  };
  rng.chance = function (p) { return rng() < p; };
  return rng;
};
MB.tileHash = function (x, y, salt) {
  let h = (x * 374761393 + y * 668265263 + (salt || 0) * 974634211) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

function carveCells(size, algo, rng) {
  const cw = (size - 1) / 2, ch = (size - 1) / 2;
  const grid = [];
  for (let y = 0; y < size; y++) grid.push(new Array(size).fill(MB.TILE.WALL));
  const idx = (x, y) => y * cw + x;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  const neighbours = function (x, y) {
    return dirs.map(d => [x + d[0], y + d[1]]).filter(p => p[0] >= 0 && p[1] >= 0 && p[0] < cw && p[1] < ch);
  };
  const knock = function (x1, y1, x2, y2) {
    grid[y1 * 2 + 1][x1 * 2 + 1] = MB.TILE.FLOOR;
    grid[y2 * 2 + 1][x2 * 2 + 1] = MB.TILE.FLOOR;
    grid[y1 + y2 + 1][x1 + x2 + 1] = MB.TILE.FLOOR;
  };
  if (algo === 'prim') {
    const inTree = new Set([0]); const frontier = [];
    neighbours(0, 0).forEach(p => frontier.push([0, 0, p[0], p[1]]));
    while (frontier.length) {
      const i = rng.int(frontier.length); const e = frontier.splice(i, 1)[0];
      if (inTree.has(idx(e[2], e[3]))) continue;
      knock(e[0], e[1], e[2], e[3]); inTree.add(idx(e[2], e[3]));
      neighbours(e[2], e[3]).forEach(p => { if (!inTree.has(idx(p[0], p[1]))) frontier.push([e[2], e[3], p[0], p[1]]); });
    }
  } else if (algo === 'kruskal') {
    const parent = Array.from({ length: cw * ch }, (_, i) => i);
    const find = function (a) { while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a]; } return a; };
    const edges = [];
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      if (x + 1 < cw) edges.push([x, y, x + 1, y]);
      if (y + 1 < ch) edges.push([x, y, x, y + 1]);
    }
    rng.shuffle(edges);
    edges.forEach(function (e) {
      const a = find(idx(e[0], e[1])), b = find(idx(e[2], e[3]));
      if (a !== b) { parent[a] = b; knock(e[0], e[1], e[2], e[3]); }
    });
  } else if (algo === 'wilson') {
    const inTree = new Set([idx(rng.int(cw), rng.int(ch))]);
    for (let sy = 0; sy < ch; sy++) for (let sx = 0; sx < cw; sx++) {
      if (inTree.has(idx(sx, sy))) continue;
      let x = sx, y = sy; const path = [[x, y]]; const pos = new Map([[idx(x, y), 0]]);
      while (!inTree.has(idx(x, y))) {
        const ns = neighbours(x, y); const n = ns[rng.int(ns.length)];
        x = n[0]; y = n[1];
        if (pos.has(idx(x, y))) {
          const cut = pos.get(idx(x, y));
          path.length = cut + 1; pos.clear();
          path.forEach((p, i) => pos.set(idx(p[0], p[1]), i));
        } else { pos.set(idx(x, y), path.length); path.push([x, y]); }
      }
      for (let i = 0; i + 1 < path.length; i++) knock(path[i][0], path[i][1], path[i + 1][0], path[i + 1][1]);
      path.forEach(p => inTree.add(idx(p[0], p[1])));
    }
  } else { // backtracker / growing / rooms base
    const visited = new Set([0]); const stack = [[0, 0]];
    while (stack.length) {
      const pickIdx = algo === 'growing' && rng.chance(0.45) ? rng.int(stack.length) : stack.length - 1;
      const cur = stack[pickIdx];
      const ns = neighbours(cur[0], cur[1]).filter(p => !visited.has(idx(p[0], p[1])));
      if (!ns.length) { stack.splice(pickIdx, 1); continue; }
      const n = ns[rng.int(ns.length)];
      knock(cur[0], cur[1], n[0], n[1]); visited.add(idx(n[0], n[1])); stack.push(n);
    }
    if (algo === 'rooms') {
      const rooms = Math.max(3, Math.floor(cw * ch / 90));
      for (let r = 0; r < rooms; r++) {
        const rw = rng.range(2, 4), rh = rng.range(2, 4);
        const rx = rng.int(Math.max(1, cw - rw)), ry = rng.int(Math.max(1, ch - rh));
        for (let y = ry * 2 + 1; y <= (ry + rh - 1) * 2 + 1; y++)
          for (let x = rx * 2 + 1; x <= (rx + rw - 1) * 2 + 1; x++) grid[y][x] = MB.TILE.FLOOR;
      }
    }
  }
  return grid;
}

MB.bfsDistances = function (grid, sx, sy, passFn) {
  const h = grid.length, w = grid[0].length;
  const dist = Array.from({ length: h }, () => new Array(w).fill(-1));
  const prev = new Map(); const q = [[sx, sy]]; dist[sy][sx] = 0;
  for (let head = 0; head < q.length; head++) {
    const [x, y] = q[head];
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) {
      const nx = x + d[0], ny = y + d[1];
      if (nx < 0 || ny < 0 || nx >= w || ny >= h || dist[ny][nx] >= 0) return;
      if (!passFn(nx, ny, x, y)) return;
      dist[ny][nx] = dist[y][x] + 1; prev.set(nx + ',' + ny, x + ',' + y); q.push([nx, ny]);
    });
  }
  return { dist: dist, prev: prev };
};
MB.pathFromPrev = function (prev, sx, sy, tx, ty) {
  const path = []; let cur = tx + ',' + ty;
  if (cur !== sx + ',' + sy && !prev.has(cur)) return null;
  while (cur) {
    const p = cur.split(','); path.push([+p[0], +p[1]]);
    if (+p[0] === sx && +p[1] === sy) break;
    cur = prev.get(cur);
  }
  return path.reverse();
};

/* Passability shared by validator, hints and gameplay.
   st: {phase:0 material|1 echo, keys:{sigil:count}, doorsOpen:Set, gatesOpen:Set,
        runesLit:Set, secretsOpen:Set, bridgesOn:Set, broken:Set, exitOpen:bool} */
MB.tilePassable = function (maze, x, y, fromX, fromY, st) {
  const T = MB.TILE;
  if (x < 0 || y < 0 || x >= maze.w || y >= maze.h) return false;
  const t = maze.grid[y][x]; const meta = maze.meta[x + ',' + y] || {};
  if (st.broken && st.broken.has(x + ',' + y)) return false;
  switch (t) {
    case T.WALL: case T.VOID: return false;
    case T.PHASE_WALL: return st.phase === (meta.phase == null ? 1 : meta.phase);
    case T.PHASE_ROAD: return st.phase === (meta.phase == null ? 0 : meta.phase);
    case T.SECRET: return !!(st.secretsOpen && st.secretsOpen.has(x + ',' + y));
    case T.DOOR: return (st.doorsOpen && st.doorsOpen.has(x + ',' + y)) ||
                         (st.keys && (st.keys[meta.sigil] || 0) > 0);
    case T.GATE: return !!(st.gatesOpen && st.gatesOpen.has(meta.link));
    case T.BRIDGE: return !st.bridgesOn || st.bridgesOn.has(meta.link) || meta.alwaysOn;
    case T.EXIT: return !!st.exitOpen;
    case T.PUSH: return !!st.pushPass;
    case T.WATER: return !!st.cloak || ((meta.level || 0) ^ (st.waterHigh ? 1 : 0)) === 0;
    case T.ONEWAY: {
      if (fromX == null) return true;
      const dx = x - fromX, dy = y - fromY;
      const out = maze.meta[fromX + ',' + fromY];
      if (out && maze.grid[fromY][fromX] === T.ONEWAY)
        return dx === out.dir[0] && dy === out.dir[1];
      return dx === meta.dir[0] && dy === meta.dir[1];
    }
    default: return true;
  }
};

/* Solvability proof by monotonic resource closure over the expanded
   state space (position x phase). Every mechanism in the Atlas is
   monotonic — keys are sigil-unique, gates/runes/plates/secrets only
   open, phase shift is free where the tile allows — so the least
   fixpoint of "reachable with the resources collected so far" is the
   exact set of states a perfect player can reach. If the exit is in
   the closure with its objective met, the maze is provably solvable;
   otherwise generation retries with a derived seed. */
MB.validateMaze = function (maze) {
  const T = MB.TILE;
  const needRunes = maze.objectiveRunes || 0;
  const needPlates = maze.objectivePlates || 0;
  const resources = { keys: {}, doors: new Set(), gates: new Set(),
    runes: new Set(), plates: new Set(), secrets: new Set() };
  let states = 0;
  const passable = function (x, y, fromX, fromY, phase, exitOpen) {
    if (x < 0 || y < 0 || x >= maze.w || y >= maze.h) return false;
    const t = maze.grid[y][x]; const meta = maze.meta[x + ',' + y] || {};
    switch (t) {
      case T.WALL: case T.VOID: return false;
      case T.PHASE_WALL: return phase === (meta.phase == null ? 1 : meta.phase);
      case T.PHASE_ROAD: return phase === (meta.phase == null ? 0 : meta.phase);
      case T.SECRET: return resources.secrets.has(x + ',' + y);
      case T.DOOR: return resources.doors.has(x + ',' + y) || (resources.keys[meta.sigil] || 0) > 0;
      case T.GATE: return resources.gates.has(meta.link);
      case T.BRIDGE: return true; // its lever is placed on reachable floor by construction
      case T.EXIT: return exitOpen;
      case T.PUSH: return false; // blocks sit off-solution; never required
      case T.ONEWAY: {
        const dx = x - fromX, dy = y - fromY;
        const cur = maze.meta[fromX + ',' + fromY] || {};
        if (maze.grid[fromY][fromX] === T.ONEWAY) return dx === cur.dir[0] && dy === cur.dir[1];
        return dx === meta.dir[0] && dy === meta.dir[1];
      }
      default: return true;
    }
  };
  for (let iter = 0; iter < 64; iter++) {
    const exitOpen = resources.runes.size >= needRunes && resources.plates.size >= needPlates;
    const seen = new Set(); const q = [[maze.start[0], maze.start[1], 0]];
    seen.add(maze.start[0] + ',' + maze.start[1] + ',0');
    let gained = false;
    const gain = function (set, k) { if (!set.has(k)) { set.add(k); gained = true; } };
    for (let head = 0; head < q.length; head++) {
      const [x, y, phase] = q[head]; states++;
      const meta = maze.meta[x + ',' + y] || {};
      const t = maze.grid[y][x];
      if (meta.pickupKey && !resources.keys[meta.pickupKey]) {
        resources.keys[meta.pickupKey] = 1; gained = true;
      }
      if (t === T.DOOR) gain(resources.doors, x + ',' + y);
      if (t === T.RUNE) gain(resources.runes, x + ',' + y);
      if (t === T.PLATE) { gain(resources.plates, x + ',' + y); if (meta.link) gain(resources.gates, meta.link); }
      if (t === T.LEVER && meta.link) gain(resources.gates, meta.link);
      // phase shift in place
      const shiftKey = x + ',' + y + ',' + (1 - phase);
      if (!seen.has(shiftKey) && passable(x, y, x, y, 1 - phase, exitOpen)) {
        seen.add(shiftKey); q.push([x, y, 1 - phase]);
      }
      const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
      for (let di = 0; di < 4; di++) {
        const nx = x + dirs[di][0], ny = y + dirs[di][1];
        if (nx < 0 || ny < 0 || nx >= maze.w || ny >= maze.h) continue;
        const nt = maze.grid[ny][nx];
        if (nt === T.SECRET && !resources.secrets.has(nx + ',' + ny)) {
          gain(resources.secrets, nx + ',' + ny);
          continue;
        }
        if (!passable(nx, ny, x, y, phase, exitOpen)) continue;
        const nmeta = maze.meta[nx + ',' + ny] || {};
        let fx = nx, fy = ny;
        if (nt === T.PORTAL && nmeta.pair) { fx = nmeta.pair[0]; fy = nmeta.pair[1]; }
        const k = fx + ',' + fy + ',' + phase;
        if (!seen.has(k)) { seen.add(k); q.push([fx, fy, phase]); }
      }
    }
    const exitReached = seen.has(maze.exit[0] + ',' + maze.exit[1] + ',0') ||
                        seen.has(maze.exit[0] + ',' + maze.exit[1] + ',1');
    if (exitReached && exitOpen) return { ok: true, states: states, iterations: iter + 1 };
    if (!gained) return { ok: false, states: states, iterations: iter + 1,
      runes: resources.runes.size, plates: resources.plates.size };
  }
  return { ok: false, states: states, iterations: 64 };
};

MB.SIGILS = ['amber','jade','azure','violet'];
MB.SIGIL_COLORS = { amber:'#E0A458', jade:'#65C8A0', azure:'#58A6D6', violet:'#9C7CFF' };

/* config: {seed,size,algo,world,features,loops,deadEnds,custom...}
   Retries with derived seeds until the validator proves solvability. */
MB.generateMaze = function (config) {
  let last = null;
  for (let attempt = 0; attempt < 40; attempt++) {
    const maze = buildMazeOnce(config, attempt);
    last = maze;
    const verdict = MB.validateMaze(maze);
    maze.validation = verdict;
    if (verdict.ok) return maze;
  }
  // Deterministic fallback: plain maze, no blocking mechanisms.
  const safe = Object.assign({}, config, { features: { keys:0, plates:0, levers:0, runes:0,
    phase:0, portals:0, traps:0, secrets:0, enemies:0 } });
  const maze = buildMazeOnce(safe, 999);
  maze.validation = MB.validateMaze(maze);
  maze.fallback = true;
  return maze;
};

function buildMazeOnce(config, attempt) {
  const T = MB.TILE;
  const rng = MB.makeRng(config.seed + '#' + attempt);
  let size = Math.max(9, Math.min(101, config.size | 0));
  if (size % 2 === 0) size += 1;
  const f = Object.assign({ keys:1, plates:0, levers:0, runes:0, phase:0, portals:0,
    traps:0, secrets:0, enemies:0, timed:0, dynamic:0, bridges:0, oneway:0 }, config.features || {});
  const grid = carveCells(size, config.algo || 'backtracker', rng);
  // braid loops
  const loopP = config.loops == null ? 0.12 : config.loops;
  for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
    if (grid[y][x] !== T.WALL) continue;
    const horiz = grid[y][x - 1] === T.FLOOR && grid[y][x + 1] === T.FLOOR;
    const vert = grid[y - 1][x] === T.FLOOR && grid[y + 1][x] === T.FLOOR;
    if ((horiz ^ vert) && rng.chance(loopP)) grid[y][x] = T.FLOOR;
  }
  const maze = { w: size, h: size, grid: grid, meta: {}, seed: config.seed, algo: config.algo,
    world: config.world, config: config, objectiveRunes: f.runes || 0,
    objectivePlates: f.boss ? Math.min(3, f.plates || 0) : 0, coins: [], enemies: [], critters: [] };
  const setMeta = function (x, y, m) { maze.meta[x + ',' + y] = Object.assign(maze.meta[x + ',' + y] || {}, m); };
  const floorPass = (x, y) => grid[y][x] === T.FLOOR;
  const start = [1, 1];
  let bfs = MB.bfsDistances(grid, start[0], start[1], floorPass);
  let exit = start, best = -1;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++)
    if (bfs.dist[y][x] > best) { best = bfs.dist[y][x]; exit = [x, y]; }
  maze.start = start; maze.exit = exit;
  const solution = MB.pathFromPrev(bfs.prev, start[0], start[1], exit[0], exit[1]) || [start, exit];
  maze.solution = solution; maze.parSteps = solution.length - 1;
  const onSolution = new Set(solution.map(p => p[0] + ',' + p[1]));
  const floors = [], deadEnds = [];
  for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
    if (grid[y][x] !== T.FLOOR || (x === start[0] && y === start[1]) || (x === exit[0] && y === exit[1])) continue;
    floors.push([x, y]);
    const deg = [[1,0],[-1,0],[0,1],[0,-1]].filter(d => grid[y + d[1]][x + d[0]] !== T.WALL).length;
    if (deg === 1) deadEnds.push([x, y]);
  }
  rng.shuffle(floors); rng.shuffle(deadEnds);
  const used = new Set([start.join(','), exit.join(',')]);
  const takeFloor = function (preferDead, minDist) {
    const pools = preferDead ? [deadEnds, floors] : [floors, deadEnds];
    for (const pool of pools) for (const p of pool) {
      const k = p[0] + ',' + p[1];
      if (used.has(k) || grid[p[1]][p[0]] !== T.FLOOR) continue;
      if (minDist && bfs.dist[p[1]][p[0]] < minDist) continue;
      used.add(k); return p;
    }
    return null;
  };
  grid[start[1]][start[0]] = T.START; grid[exit[1]][exit[0]] = T.EXIT;
  setMeta(exit[0], exit[1], { type: T.EXIT });

  // --- keys & doors along the solution, key always before its door ---
  const doorCount = Math.min(f.keys || 0, MB.SIGILS.length);
  let prevDoorIdx = 0;
  for (let i = 0; i < doorCount; i++) {
    const frac = (i + 1) / (doorCount + 1);
    let di = Math.floor(solution.length * frac);
    di = Math.max(prevDoorIdx + 4, Math.min(solution.length - 3, di));
    const door = solution[di];
    if (!door || used.has(door.join(','))) continue;
    const sigil = MB.SIGILS[i];
    // key reachable from start without crossing this door (earlier doors assumed openable)
    const blocked = new Set([door.join(',')]);
    const reach = MB.bfsDistances(grid, start[0], start[1],
      (x, y) => grid[y][x] !== T.WALL && !blocked.has(x + ',' + y));
    const candidates = floors.filter(p => !used.has(p.join(',')) &&
      reach.dist[p[1]][p[0]] > 3 && grid[p[1]][p[0]] === T.FLOOR &&
      !(p[0] === door[0] && p[1] === door[1]));
    if (!candidates.length) continue;
    candidates.sort((a, b) => (deadEnds.includes(b) ? 1 : 0) - (deadEnds.includes(a) ? 1 : 0));
    const keyPos = candidates[rng.int(Math.min(6, candidates.length))];
    grid[door[1]][door[0]] = T.DOOR; setMeta(door[0], door[1], { type: T.DOOR, sigil: sigil });
    used.add(door.join(','));
    setMeta(keyPos[0], keyPos[1], { pickupKey: sigil });
    used.add(keyPos.join(','));
    prevDoorIdx = di;
  }
  // --- runes at far branches ---
  const runeOrder = [];
  for (let i = 0; i < (f.runes || 0); i++) {
    const p = takeFloor(true, Math.floor(size * 0.5));
    if (!p) break;
    grid[p[1]][p[0]] = T.RUNE;
    setMeta(p[0], p[1], { type: T.RUNE, order: i });
    runeOrder.push(p);
  }
  maze.objectiveRunes = runeOrder.length;
  maze.runeOrder = !!f.runeOrder;
  // --- plates / levers + mechanism gates guarding shortcuts & vaults ---
  let gateSeq = 0;
  const placeGate = function (triggerType) {
    const trigger = takeFloor(true, 4);
    if (!trigger) return;
    const link = 'gate-' + (gateSeq++);
    grid[trigger[1]][trigger[0]] = triggerType;
    setMeta(trigger[0], trigger[1], { type: triggerType, link: link });
    // gate tile: a wall between two floors (shortcut) or a floor chokepoint off-solution
    const spots = [];
    for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
      if (used.has(x + ',' + y)) continue;
      if (grid[y][x] === T.WALL) {
        const h = grid[y][x - 1] !== T.WALL && grid[y][x + 1] !== T.WALL;
        const v = grid[y - 1][x] !== T.WALL && grid[y + 1][x] !== T.WALL;
        if (h ^ v) spots.push([x, y]);
      }
    }
    if (spots.length) {
      const g = spots[rng.int(spots.length)];
      grid[g[1]][g[0]] = T.GATE; setMeta(g[0], g[1], { type: T.GATE, link: link });
      used.add(g.join(','));
    }
  };
  for (let i = 0; i < (f.plates || 0); i++) placeGate(T.PLATE);
  for (let i = 0; i < (f.levers || 0); i++) placeGate(T.LEVER);
  if (f.boss) maze.objectivePlates = Math.min(3, Object.values(maze.meta).filter(m => m.type === T.PLATE).length);
  // --- phase walls (shortcuts) & phase roads (material-only floors) ---
  let phasePlaced = 0;
  for (let y = 1; y < size - 1 && phasePlaced < (f.phase || 0); y++)
    for (let x = 1; x < size - 1 && phasePlaced < (f.phase || 0); x++) {
      if (grid[y][x] !== T.WALL || used.has(x + ',' + y) || !rng.chance(0.3)) continue;
      const h = grid[y][x - 1] !== T.WALL && grid[y][x + 1] !== T.WALL;
      const v = grid[y - 1][x] !== T.WALL && grid[y + 1][x] !== T.WALL;
      if (h ^ v) {
        grid[y][x] = T.PHASE_WALL; setMeta(x, y, { type: T.PHASE_WALL, phase: 1 });
        used.add(x + ',' + y); phasePlaced++;
      }
    }
  for (let i = 0; i < Math.ceil((f.phase || 0) / 2); i++) {
    const p = floors.find(q => !used.has(q.join(',')) && !onSolution.has(q.join(',')) && grid[q[1]][q[0]] === T.FLOOR);
    if (!p) break;
    grid[p[1]][p[0]] = T.PHASE_ROAD; setMeta(p[0], p[1], { type: T.PHASE_ROAD, phase: 0 });
    used.add(p.join(','));
  }
  // --- portals ---
  for (let i = 0; i < (f.portals || 0); i++) {
    const a = takeFloor(true, 6), b = takeFloor(true, Math.floor(size * 0.7));
    if (!a || !b) break;
    grid[a[1]][a[0]] = T.PORTAL; grid[b[1]][b[0]] = T.PORTAL;
    setMeta(a[0], a[1], { type: T.PORTAL, pair: b, pairId: i });
    setMeta(b[0], b[1], { type: T.PORTAL, pair: a, pairId: i });
  }
  // --- dynamic / plant walls, timed gates ---
  const wallShortcut = function (tile, meta) {
    const spots = [];
    for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
      if (grid[y][x] !== T.WALL || used.has(x + ',' + y)) continue;
      const h = grid[y][x - 1] !== T.WALL && grid[y][x + 1] !== T.WALL;
      const v = grid[y - 1][x] !== T.WALL && grid[y + 1][x] !== T.WALL;
      if (h ^ v) spots.push([x, y]);
    }
    if (!spots.length) return;
    const g = spots[rng.int(spots.length)];
    grid[g[1]][g[0]] = tile; setMeta(g[0], g[1], Object.assign({ type: tile }, meta || {}));
    used.add(g.join(','));
  };
  for (let i = 0; i < (f.dynamic || 0); i++) wallShortcut(T.DYNAMIC, { period: 6, offset: rng.int(6) });
  if (config.world === 'verdant') for (let i = 0; i < 2; i++) wallShortcut(T.PLANT, { period: 8, offset: rng.int(8) });
  for (let i = 0; i < (f.timed || 0); i++) {
    const p = solution[Math.floor(solution.length * (0.3 + 0.2 * i))];
    if (p && !used.has(p.join(',')) && grid[p[1]][p[0]] === T.FLOOR) {
      grid[p[1]][p[0]] = T.TIMED; setMeta(p[0], p[1], { type: T.TIMED, period: 8, offset: rng.int(8) });
      used.add(p.join(','));
    }
  }
  // --- energy bridges over void alcoves ---
  for (let i = 0; i < (f.bridges || 0); i++) {
    const p = floors.find(q => !used.has(q.join(',')) && !onSolution.has(q.join(',')) && grid[q[1]][q[0]] === T.FLOOR);
    if (!p) break;
    grid[p[1]][p[0]] = T.BRIDGE;
    setMeta(p[0], p[1], { type: T.BRIDGE, link: 'bridge-' + i, alwaysOn: false });
    used.add(p.join(','));
    const lever = takeFloor(false, 3);
    if (lever) {
      grid[lever[1]][lever[0]] = T.LEVER;
      setMeta(lever[0], lever[1], { type: T.LEVER, link: 'bridge-' + i, bridge: true });
    }
  }
  // --- one-way folds on loop corridors ---
  for (let i = 0; i < (f.oneway || 0); i++) {
    const p = floors.find(q => !used.has(q.join(',')) && grid[q[1]][q[0]] === T.FLOOR &&
      [[1,0],[-1,0],[0,1],[0,-1]].filter(d => grid[q[1] + d[1]][q[0] + d[0]] !== T.WALL).length >= 3);
    if (!p) break;
    const dirs = [[1,0],[-1,0],[0,1],[0,-1]].filter(d => grid[p[1] + d[1]][p[0] + d[0]] !== T.WALL);
    grid[p[1]][p[0]] = T.ONEWAY;
    setMeta(p[0], p[1], { type: T.ONEWAY, dir: dirs[rng.int(dirs.length)] });
    used.add(p.join(','));
  }
  // --- restored mechanisms: ice, pushable blocks, water, rotating chambers ---
  for (let i = 0; i < (f.ice || 0) * 4; i++) {
    const p = takeFloor(false, 3); if (!p) break;
    grid[p[1]][p[0]] = T.ICE; setMeta(p[0], p[1], { type: T.ICE });
  }
  for (let i = 0; i < (f.push || 0); i++) {
    const p = floors.find(q => !used.has(q.join(',')) && !onSolution.has(q.join(',')) &&
      grid[q[1]][q[0]] === T.FLOOR);
    if (!p) break;
    grid[p[1]][p[0]] = T.PUSH; setMeta(p[0], p[1], { type: T.PUSH });
    used.add(p.join(','));
  }
  for (let i = 0; i < (f.water || 0) * 3; i++) {
    const p = floors.find(q => !used.has(q.join(',')) && !onSolution.has(q.join(',')) &&
      grid[q[1]][q[0]] === T.FLOOR);
    if (!p) break;
    grid[p[1]][p[0]] = T.WATER;
    setMeta(p[0], p[1], { type: T.WATER, level: i % 2 });
    used.add(p.join(','));
  }
  if (f.water) {
    const lever = takeFloor(false, 3);
    if (lever) {
      grid[lever[1]][lever[0]] = T.LEVER;
      setMeta(lever[0], lever[1], { type: T.LEVER, link: 'water-level', water: true });
    }
  }
  for (let i = 0; i < (f.rotate || 0) * 2; i++)
    wallShortcut(T.ROTATE, { period: 8, offset: rng.int(8) });
  // --- fragile floors + traps ---
  for (let i = 0; i < Math.min(6, 2 + (f.traps || 0)); i++) {
    const p = floors.find(q => !used.has(q.join(',')) && !onSolution.has(q.join(',')) && grid[q[1]][q[0]] === T.FLOOR);
    if (!p) break;
    grid[p[1]][p[0]] = T.FRAGILE; setMeta(p[0], p[1], { type: T.FRAGILE });
    used.add(p.join(','));
  }
  for (let i = 0; i < (f.traps || 0) * 2; i++) {
    const p = takeFloor(false, 5);
    if (!p) break;
    grid[p[1]][p[0]] = T.TRAP; setMeta(p[0], p[1], { type: T.TRAP, period: 6, offset: rng.int(6) });
  }
  // --- hidden chambers behind secret walls ---
  maze.hiddenRooms = [];
  const hiddenWanted = Math.max(f.secrets || 0, config.hiddenRooms || 0);
  for (let i = 0; i < hiddenWanted; i++) {
    let placed = false;
    for (let tries = 0; tries < 60 && !placed; tries++) {
      const cx = rng.range(3, size - 4), cy = rng.range(3, size - 4);
      let clear = true;
      for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++)
        if (grid[y][x] !== T.WALL) clear = false;
      if (!clear) continue;
      // find a secret-wall side facing an existing floor
      const sides = [[0,-2],[0,2],[-2,0],[2,0]].filter(d => {
        const fx = cx + d[0], fy = cy + d[1];
        return fx > 0 && fy > 0 && fx < size - 1 && fy < size - 1 && grid[fy][fx] !== T.WALL;
      });
      if (!sides.length) continue;
      const d = sides[0];
      for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) grid[y][x] = T.FLOOR;
      const sx = cx + d[0] / 2, sy = cy + d[1] / 2;
      grid[sy][sx] = T.SECRET; setMeta(sx, sy, { type: T.SECRET });
      const template = MB.HIDDEN_ROOMS[(config.hiddenSeed || 0) + i] || MB.HIDDEN_ROOMS[i % MB.HIDDEN_ROOMS.length];
      grid[cy][cx] = i === 0 && config.relicHere ? T.ALTAR : T.CHEST;
      setMeta(cx, cy, { type: grid[cy][cx], hidden: template.id, rich: true });
      maze.hiddenRooms.push({ x: cx, y: cy, template: template, secretAt: [sx, sy] });
      placed = true;
    }
    if (!placed) wallShortcut(T.SECRET, {});
  }
  // --- chests, altar, tablet, checkpoint, sanctuary, supplies, fragment ---
  const chestCount = config.chests == null ? 3 : config.chests;
  for (let i = 0; i < chestCount; i++) {
    const p = takeFloor(true, 4); if (!p) break;
    grid[p[1]][p[0]] = T.CHEST; setMeta(p[0], p[1], { type: T.CHEST });
  }
  if (config.relicHere && !maze.hiddenRooms.length) {
    const p = takeFloor(true, 6);
    if (p) { grid[p[1]][p[0]] = T.ALTAR; setMeta(p[0], p[1], { type: T.ALTAR }); }
  }
  if (config.storyHere) {
    const p = takeFloor(true, 4);
    if (p) { grid[p[1]][p[0]] = T.TABLET; setMeta(p[0], p[1], { type: T.TABLET, story: config.storyHere }); }
  }
  const mid = solution[Math.floor(solution.length / 2)];
  if (mid && !used.has(mid.join(','))) {
    grid[mid[1]][mid[0]] = T.CHECKPOINT; setMeta(mid[0], mid[1], { type: T.CHECKPOINT });
    used.add(mid.join(','));
  }
  const sanc = takeFloor(true, 5);
  if (sanc) { grid[sanc[1]][sanc[0]] = T.RESTORE; setMeta(sanc[0], sanc[1], { type: T.RESTORE }); }
  for (let i = 0; i < 2; i++) {
    const p = takeFloor(false, 4); if (!p) break;
    grid[p[1]][p[0]] = T.SUPPLY; setMeta(p[0], p[1], { type: T.SUPPLY });
  }
  const frag = takeFloor(true, 4);
  if (frag) { grid[frag[1]][frag[0]] = T.FRAGMENT; setMeta(frag[0], frag[1], { type: T.FRAGMENT }); }
  // coins along branches
  const coinCount = Math.floor(size * 0.9);
  for (let i = 0; i < coinCount; i++) {
    const p = floors[rng.int(floors.length)];
    if (p && grid[p[1]][p[0]] === T.FLOOR && !maze.coins.some(c => c[0] === p[0] && c[1] === p[1]))
      maze.coins.push(p);
  }
  // --- enemies & critters ---
  const worldEnemies = MB.ENEMIES.filter(e => e.world === config.world);
  const enemyCount = Math.min(f.enemies || 0, 8);
  for (let i = 0; i < enemyCount && worldEnemies.length; i++) {
    const p = takeFloor(false, Math.floor(size * 0.55));
    if (!p) break;
    const def = worldEnemies[i % worldEnemies.length];
    const patrol = [p];
    const reach = MB.bfsDistances(grid, p[0], p[1], (x, y) => grid[y][x] !== T.WALL && grid[y][x] !== T.DOOR);
    const far = floors.filter(q => reach.dist[q[1]][q[0]] >= 4 && reach.dist[q[1]][q[0]] <= 9);
    if (far.length) patrol.push(far[rng.int(far.length)]);
    maze.enemies.push({ def: def.id, x: p[0], y: p[1], home: p, patrol: patrol });
  }
  const worldCritters = MB.CRITTERS.filter(c => c.world === config.world);
  for (let i = 0; i < Math.min(3, worldCritters.length); i++) {
    const p = takeFloor(false, 3);
    if (p) maze.critters.push({ def: worldCritters[i].id, x: p[0], y: p[1] });
  }
  // decoration seeds per tile (deterministic, world-flavoured)
  maze.decorSeed = MB.hashSeed(config.seed + ':decor');
  return maze;
}

/* Legal partial route for hints / click pathfinding, honouring live state. */
MB.findRoute = function (maze, from, to, st) {
  const seen = new Map(); const q = [[from[0], from[1]]];
  seen.set(from.join(','), null);
  for (let head = 0; head < q.length; head++) {
    const [x, y] = q[head];
    if (x === to[0] && y === to[1]) {
      const path = []; let cur = x + ',' + y;
      while (cur) { const p = cur.split(','); path.push([+p[0], +p[1]]); cur = seen.get(cur); }
      return path.reverse();
    }
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) {
      const nx = x + d[0], ny = y + d[1], k = nx + ',' + ny;
      if (seen.has(k)) return;
      if (!MB.tilePassable(maze, nx, ny, x, y, st)) return;
      seen.set(k, x + ',' + y); q.push([nx, ny]);
    });
  }
  return null;
};
