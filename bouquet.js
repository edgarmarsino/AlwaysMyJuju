(() => {
  "use strict";

  // -----------------------------
  // Configuration (from Python)
  // -----------------------------
  const WIDTH = 1080;
  const HEIGHT = 1920;
  const SEED = 11;
  const VIEW_WIDTH = 1.0;

  const FRAME_WIDTH = 600.0;
  const CAMERA_CENTER = [314.0, 500.0];
  const DENSITY = 0.92; // Fast startup + crisp detail

  const CHAR_SIZE = 6.75;
  const LINE_HEIGHT = 0.90;
  const BOLD = true;
  const CELL_SAMPLES = [3, 5];
  const CELL_FILL = 0.62;
  const BRIGHTNESS = 1.25;
  const VIVID = 1.18;
  const GLOW_TINT = 0.25;
  const EDGE_CONTRAST = 0.07;
  const EDGE_SHARE = 0.26;
  const EDGE_FILL = 0.35;
  const EDGE_LIGHT = 1.12;
  const DARKEST_LETTER = 0.030;
  const FONT_FAMILY = 'Consolas, "JetBrains Mono", "Courier New", "DejaVu Sans Mono", Menlo, monospace';

  const HUD_SIZE = 26;
  const HUD_MARGIN = 56;
  const USERNAME = "diamondart.dev";
  const HUD_COLOR = "rgb(225, 225, 230)";
  const HUD_DIM = "rgb(140, 124, 96)";

  const FLOWERS = [
    [[300, 330, 60], [-0.06, -0.22, 0.97], 98, 1.00],
    [[248, 178, -20], [-0.18, -0.62, 0.76], 86, 0.96],
    [[422, 196, -34], [0.40, -0.52, 0.75], 76, 0.86],
    [[474, 322, 6], [0.60, -0.20, 0.77], 78, 0.84],
    [[136, 288, 2], [-0.60, -0.34, 0.72], 76, 0.95],
    [[182, 414, 40], [-0.42, -0.06, 0.90], 66, 1.00],
    [[428, 432, 30], [0.44, 0.02, 0.90], 66, 0.84],
    [[118, 168, -56], [-0.46, -0.64, 0.61], 60, 0.80],
    [[342, 92, -62], [0.08, -0.80, 0.59], 62, 0.80],
  ];

  const STEM_RADIUS = 5.0;
  const STEM_ROOT = [0.16, 0.30];

  const PETAL_ROWS = [
    [21, 1.00, 4.0, 0.0],
    [21, 0.90, 15.0, 4.0],
  ];
  const PETAL_WIDTH = 0.105;
  const PETAL_WIDEST = 0.36;
  const PETAL_POINT = 0.9;
  const PETAL_CURL = -14.0;
  const PETAL_TWIST = 0.30;
  const PETAL_STRAY = 0.18;
  const PETAL_CUP = 0.20;
  const PETAL_VEIN = 0.07;

  const DISC_SHARE = 0.40;
  const DISC_DOME = 0.07;
  const FLORETS = 420;
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));

  const TIE = [150.0, 745.0, 0.0];
  const MOUTH = [305.0, 285.0, -10.0];
  const CONE_RADIUS = [19.0, 232.0];
  const CONE_FLARE = 1.10;
  const CONE_DEPTH = 0.58;
  const CONE_LIP = 0.30;
  const TAIL_REACH = 0.20;
  const TAIL_RADIUS = 34.0;
  const PAPER_REACH = 1.50;
  const FRONT_TOP = [0.42, 0.95];
  const BACK_TOP = 1.22;
  const CORNER = [5.25, 0.12, 0.45];
  const CUFF = 0.07;
  const PLEATS = 11;
  const PLEAT_DEPTH = 0.10;
  const PLEAT_REACH = 0.22;
  const CRINKLE = 0.022;
  const TEAR = 0.010;
  const PAGE_RADIUS = 210.0;
  const FRONT_SLANT = 0.20;
  const BACK_SLANT = -0.12;
  const COLUMN_WIDTH = 70.0;
  const GUTTER = 6.0;
  const LINE_SPACING = 7.5;
  const WORD_LENGTH = 17.0;
  const BLOCK_HEIGHT = 60.0;
  const INK_DARK = 0.62;

  const TWINE_SPAN = [0.0, 0.07];
  const TWINE_TURNS = 3.0;
  const TWINE_RADIUS = 1.6;
  const TWINE_TWIST = 0.28;
  const BOW_RINGS = [
    [[-2, 0, 4], [-26, -16, 10], [-40, 2, 10], [-22, 12, 8], [-2, 2, 4]],
    [[2, 0, 4], [24, -18, 10], [40, -4, 10], [24, 10, 8], [2, 2, 4]],
  ];
  const BOW_TAILS = [
    [[0, 2, 4], [18, 40, 10], [40, 92, 6], [62, 150, 2]],
    [[0, 2, 4], [8, 46, 8], [20, 104, 4], [30, 134, 0]],
    [[0, 2, 4], [-8, 40, 8], [-6, 84, 6], [4, 118, 2]],
    [[0, 2, 4], [30, 30, 8], [64, 70, 4], [96, 118, 0]],
  ];

  const LEAVES = [
    [[232, 318, -26], [166, 236, -40], 20, 8],
    [[372, 300, -28], [440, 252, -42], 20, -8],
    [[212, 236, -48], [170, 96, -66], 20, 8],
    [[386, 168, -62], [500, 84, -80], 22, -8],
  ];
  const SPRIGS = [
    [[190, 236, -64], [56, 104, -72], 18, 5],
    [[300, 186, -72], [286, 34, -80], -14, 4],
    [[408, 206, -72], [548, 120, -82], 16, 5],
    [[482, 300, -44], [578, 248, -52], -10, 3],
    [[132, 324, -34], [36, 232, -42], 10, 3],
  ];
  const FILLER_SIZE = [7.0, 10.0];

  const LIGHT = [-0.72, -0.52, 0.46];
  const KEY_LIGHT = 1.34;
  const DIFFUSE_WRAP = 0.12;
  const KEY_COLOR = tone([255, 236, 205]);
  const FILL_DIRECTION = unitVec([0.75, 0.15, 0.62]);
  const FILL_LIGHT = 0.16;
  const FILL_COLOR = tone([150, 170, 220]);
  const AMBIENT = 0.10;
  const AMBIENT_COLOR = tone([255, 214, 170]);
  const THIN_LIGHT = 0.30;
  const SHADOW_STEPS = [3, 6, 10, 15, 21, 28, 37, 48, 62, 78];
  const SHADOW_BIAS = 1.2;
  const SHADOW_SOFT = 5.0;
  const SHADOW_THICK = 70.0;
  const SHADOW_LIGHT = 0.22;
  const NOOK_RADIUS = 7.0;
  const NOOK_DEPTH = 34.0;
  const NOOK_DARK = 0.70;
  const POOL_CENTER = [250.0, 380.0];
  const POOL_REACH = [330.0, 470.0];

  const PETAL_BASE = tone([226, 118, 10]);
  const PETAL_COLOR = tone([255, 184, 22]);
  const PETAL_TIP = tone([255, 210, 74]);
  const DISC_HEART = tone([96, 72, 18]);
  const DISC_MIDDLE = tone([72, 36, 12]);
  const DISC_RIM = tone([196, 116, 24]);
  const DISC_DARK = tone([26, 13, 5]);
  const STEM_COLOR = tone([78, 108, 34]);
  const LEAF_COLOR = tone([58, 88, 26]);
  const BRACT_COLOR = tone([62, 88, 26]);
  const PAPER_COLOR = tone([236, 218, 184]);
  const FILLER_COLOR = tone([246, 236, 226]);
  const FILLER_HEART = tone([214, 140, 150]);
  const TWINE_COLOR = tone([222, 202, 160]);

  const BLOOM_SCALE = 4;
  const BLOOM_RADII = [2, 6, 16];
  const BLOOM_GAINS = [0.18, 0.14, 0.10];
  const BLOOM_THRESHOLD = 0.42;
  const BLOOM_CEILING = 1.0;
  const BLOOM_TINT = [1.0, 0.82, 0.56];

  const NONE_M = 0, PETAL_M = 1, DISC_M = 2, PAPER_M = 3, STEM_M = 4,
        LEAF_M = 5, FILLER_M = 6, TWINE_M = 7, MOTE_M = 8, SPARK_M = 9, SMOKE_M = 10;

  const WORDS = {
    [PETAL_M]: "sunflower",
    [DISC_M]: "fibonacci",
    [PAPER_M]: "dailynewsmorningedition",
    [STEM_M]: "stem",
    [LEAF_M]: "leaf",
    [FILLER_M]: "waxflower",
    [TWINE_M]: "twine",
    [MOTE_M]: "\u00b7*",
    [SPARK_M]: "*+\u00b7",
    [SMOKE_M]: "mist",
  };
  const EDGE_CHARS = "/\\|_-=()[]<>^v~'`\",.:;+*LJTYV7rjilcoxzbdpq";
  const FAR = -200.0;
  const TAU = Math.PI * 2;
  const LUMA = [0.30, 0.59, 0.11];

  // -----------------------------
  // Deterministic PRNG (Mulberry32)
  // -----------------------------
  function createRng(seedA, seedB = 0) {
    let s = (Math.imul(seedA + 1, 0x9e3779b1) ^ Math.imul(seedB + 1, 0x85ebca6b)) >>> 0;
    const next = () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    next.uniform = (a, b) => a + (b - a) * next();
    next.int = (a, b) => a + Math.floor(next() * (b - a));
    next.normal = (mean = 0, std = 1) => {
      const u1 = Math.max(next(), 1e-7);
      const u2 = next();
      return mean + std * Math.sqrt(-2 * Math.log(u1)) * Math.cos(TAU * u2);
    };
    return next;
  }

  // -----------------------------
  // Math Helpers
  // -----------------------------
  function tone(c) {
    return [c[0] / 255, c[1] / 255, c[2] / 255];
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function smoothstep(lo, hi, v) {
    const t = clamp((v - lo) / (hi - lo), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeOutBack(t) {
    const c1 = 1.35;
    const c3 = c1 + 1;
    const x = clamp(t, 0, 1) - 1;
    return 1 + c3 * x * x * x + c1 * x * x;
  }

  function mixColor(a, b, t) {
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
    ];
  }

  function unitVec(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1e-6;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  function cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ];
  }

  function hashed(a, b) {
    const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
    return s - Math.floor(s);
  }

  function facingBasis(axis) {
    const z = unitVec(axis);
    const x = unitVec(cross([0.0, 1.0, 0.02], z));
    const y = cross(z, x);
    return [x, y, z];
  }

  function mulBasis(v, b) {
    return [
      v[0] * b[0][0] + v[1] * b[1][0] + v[2] * b[2][0],
      v[0] * b[0][1] + v[1] * b[1][1] + v[2] * b[2][1],
      v[0] * b[0][2] + v[1] * b[1][2] + v[2] * b[2][2],
    ];
  }

  function spline(points, count) {
    const n = points.length;
    const padded = [
      [2 * points[0][0] - points[1][0], 2 * points[0][1] - points[1][1], 2 * points[0][2] - points[1][2]],
      ...points,
      [2 * points[n - 1][0] - points[n - 2][0], 2 * points[n - 1][1] - points[n - 2][1], 2 * points[n - 1][2] - points[n - 2][2]],
    ];
    const out = new Array(count);
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0 : i / (count - 1);
      const place = clamp(t, 0, 1) * (n - 1);
      const idx = Math.min(Math.floor(place), n - 2);
      const f = place - idx;
      const f2 = f * f;
      const f3 = f2 * f;
      const a = padded[idx], b = padded[idx + 1], c = padded[idx + 2], d = padded[idx + 3];
      out[i] = [
        0.5 * (2 * b[0] + (c[0] - a[0]) * f + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * f2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * f3),
        0.5 * (2 * b[1] + (c[1] - a[1]) * f + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * f2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * f3),
        0.5 * (2 * b[2] + (c[2] - a[2]) * f + (2 * a[2] - 5 * b[2] + 4 * c[2] - d[2]) * f2 + (3 * b[2] - a[2] - 3 * c[2] + d[2]) * f3),
      ];
    }
    return out;
  }

  function newsprint(across, down) {
    const col = Math.floor(across / COLUMN_WIDTH);
    const inside = across - col * COLUMN_WIDTH;
    if (inside <= GUTTER) return 0;
    const kind = hashed(col, Math.floor(down / BLOCK_HEIGHT));
    const line = Math.floor(down / LINE_SPACING);
    const row = down / LINE_SPACING - line;
    const start = inside + 40 * hashed(line, col);
    const word = Math.floor(start / WORD_LENGTH);
    const letters = Math.abs(row - 0.5) < 0.24 && hashed(word + 7 * col, line) > 0.18 && (start % WORD_LENGTH) < 0.8 * WORD_LENGTH;
    const titleRow = down / (2.4 * LINE_SPACING);
    const title = Math.abs(titleRow - Math.floor(titleRow) - 0.5) < 0.33 && hashed(word, Math.floor(titleRow)) > 0.12;
    const photo = clamp(0.40 + 0.35 * Math.sin(across * 0.07 + down * 0.05 + 6 * kind) + 0.2 * Math.sin(1.3 * across) * Math.sin(1.3 * down), 0, 1);
    return kind > 0.85 ? (title ? 0.95 : 0) : kind > 0.76 ? photo : (letters ? 0.62 : 0);
  }

  function boxBlur1D(src, dst, w, h, radius, channels, horizontal) {
    const win = 2 * radius + 1;
    const inv = 1 / win;
    if (horizontal) {
      for (let y = 0; y < h; y++) {
        const row = y * w * channels;
        for (let c = 0; c < channels; c++) {
          let sum = 0;
          for (let x = -radius; x <= radius; x++) {
            const sx = clamp(x, 0, w - 1);
            sum += src[row + sx * channels + c];
          }
          for (let x = 0; x < w; x++) {
            dst[row + x * channels + c] = sum * inv;
            const addX = clamp(x + radius + 1, 0, w - 1);
            const subX = clamp(x - radius, 0, w - 1);
            sum += src[row + addX * channels + c] - src[row + subX * channels + c];
          }
        }
      }
    } else {
      for (let x = 0; x < w; x++) {
        for (let c = 0; c < channels; c++) {
          let sum = 0;
          for (let y = -radius; y <= radius; y++) {
            const sy = clamp(y, 0, h - 1);
            sum += src[(sy * w + x) * channels + c];
          }
          for (let y = 0; y < h; y++) {
            dst[(y * w + x) * channels + c] = sum * inv;
            const addY = clamp(y + radius + 1, 0, h - 1);
            const subY = clamp(y - radius, 0, h - 1);
            sum += src[(addY * w + x) * channels + c] - src[(subY * w + x) * channels + c];
          }
        }
      }
    }
  }

  function softBlur(data, w, h, radius, channels = 3) {
    let a = new Float32Array(data);
    let b = new Float32Array(data.length);
    for (let i = 0; i < 3; i++) {
      boxBlur1D(a, b, w, h, radius, channels, false);
      boxBlur1D(b, a, w, h, radius, channels, true);
    }
    return a;
  }

  // -----------------------------
  // Layered 3D Scene Builder
  // -----------------------------
  class Scene {
    constructor(width, height) {
      this.width = width;
      this.height = height;
      const count = width * height;
      this.k = width / (FRAME_WIDTH * VIEW_WIDTH);
      this.shiftX = width / 2 - CAMERA_CENTER[0] * this.k;
      this.shiftY = height / 2 - CAMERA_CENTER[1] * this.k;
      this.density = this.k * DENSITY;

      this.normal = new Float32Array(count * 3);
      this.albedo = new Float32Array(count * 3);
      this.gloss = new Float32Array(count);
      this.depth = new Float32Array(count);
      this.nook = new Float32Array(count);
      this.thin = new Float32Array(count);
      this.kind = new Uint8Array(count);
      this.owner = new Int8Array(count);

      const span = [MOUTH[0] - TIE[0], MOUTH[1] - TIE[1], MOUTH[2] - TIE[2]];
      this.coneLength = Math.hypot(span[0], span[1], span[2]);
      this.coneAlong = unitVec(span);
      this.coneSide = unitVec([-this.coneAlong[1], this.coneAlong[0], 0]);
      this.light = unitVec(LIGHT);
      this.stemPaths = [];
    }

    resetBuffers() {
      this.depth.fill(FAR);
      this.kind.fill(NONE_M);
      this.owner.fill(-1);
      this.normal.fill(0);
      this.albedo.fill(0);
      this.gloss.fill(0);
      this.nook.fill(1);
      this.thin.fill(0);
    }

    splat(px, py, pz, nx, ny, nz, r, g, b, kind, gloss = 0.0, nook = 1.0, thin = 0.0, owner = -1) {
      const sx = Math.floor(px * this.k + this.shiftX);
      const sy = Math.floor(py * this.k + this.shiftY);
      if (sx < 0 || sy < 0 || sx >= this.width || sy >= this.height) return;
      const idx = sy * this.width + sx;
      if (pz <= this.depth[idx]) return;
      this.depth[idx] = pz;
      const i3 = idx * 3;
      this.normal[i3] = nx;
      this.normal[i3 + 1] = ny;
      this.normal[i3 + 2] = nz;
      this.albedo[i3] = r;
      this.albedo[i3 + 1] = g;
      this.albedo[i3 + 2] = b;
      this.gloss[idx] = gloss;
      this.nook[idx] = nook;
      this.thin[idx] = thin;
      this.kind[idx] = kind;
      this.owner[idx] = owner;
    }

    coneRadius(a) {
      const body = CONE_RADIUS[0] + (CONE_RADIUS[1] - CONE_RADIUS[0]) *
        (Math.pow(clamp(a, 0, 1), CONE_FLARE) + CONE_LIP * Math.max(a - 1, 0));
      const tail = CONE_RADIUS[0] + (TAIL_RADIUS - CONE_RADIUS[0]) *
        Math.pow(clamp(-a / TAIL_REACH, 0, 1), 1.6);
      return a < 0 ? tail : body;
    }

    conePos(a, turn, radius) {
      const cx = TIE[0] + this.coneAlong[0] * (a * this.coneLength);
      const cy = TIE[1] + this.coneAlong[1] * (a * this.coneLength);
      const cz = TIE[2] + this.coneAlong[2] * (a * this.coneLength);
      const c = Math.cos(turn), s = Math.sin(turn);
      return [
        cx + this.coneSide[0] * radius * c,
        cy + this.coneSide[1] * radius * c,
        cz + this.coneSide[2] * radius * c + radius * s * CONE_DEPTH,
      ];
    }

    conePoint(a, turn, lift = 0) {
      return this.conePos(a, turn, this.coneRadius(a) * (1 + 0.6 * PLEAT_DEPTH) + lift);
    }

    topEdge(turn) {
      const front = FRONT_TOP[0] + (FRONT_TOP[1] - FRONT_TOP[0]) *
        Math.pow((1 - Math.cos(turn)) / 2, 1.3) + 0.015 * Math.sin(7 * turn);
      let corner = (turn - CORNER[0] + Math.PI) % TAU;
      if (corner < 0) corner += TAU;
      corner -= Math.PI;
      const back = BACK_TOP + 0.05 * Math.sin(3 * turn + 1) + 0.03 * Math.sin(7 * turn + 2) +
        CORNER[1] * Math.exp(-Math.pow(corner / CORNER[2], 2));
      const blend = smoothstep(-0.18, 0.18, Math.sin(turn));
      const tear = TEAR * (Math.sin(31 * turn + 1.3) + 0.6 * Math.sin(53 * turn));
      return [back + (front - back) * blend + tear, blend];
    }

    addTube(line, radii, color, kind = STEM_M, twist = 0.0, rng = createRng(1)) {
      const n = line.length;
      const maxR = Math.max(...radii);
      const vSteps = Math.ceil(2 * maxR * this.density) + 2;
      const profile = new Float32Array(7);
      for (let i = 0; i < 7; i++) profile[i] = rng.uniform(-1, 1);

      let run = 0;
      const meanR = radii.reduce((a, b) => a + b, 0) / n;

      for (let i = 0; i < n; i++) {
        const p = line[i];
        const prev = line[Math.max(0, i - 1)];
        const next = line[Math.min(n - 1, i + 1)];
        if (i > 0) run += Math.hypot(p[0] - prev[0], p[1] - prev[1], p[2] - prev[2]);
        const along = unitVec([next[0] - prev[0], next[1] - prev[1], next[2] - prev[2]]);
        const side = unitVec(cross(along, [0, 0, 1]));
        let front = cross(side, along);
        if (front[2] < 0) front = [-front[0], -front[1], -front[2]];
        const rad = radii[i];
        const col = Array.isArray(color[0]) ? color[i] : color;

        for (let j = 0; j < vSteps; j++) {
          const v = -1 + (2 * j) / (vSteps - 1);
          const f = Math.sqrt(Math.max(0, 1 - v * v));
          const nx = side[0] * v + front[0] * f;
          const ny = side[1] * v + front[1] * f;
          const nz = side[2] * v + front[2] * f;

          const ip = ((v + 1) / 2) * 6;
          const il = Math.min(5, Math.floor(ip));
          const fr = ip - il;
          let shade = 1 + 0.16 * (profile[il] * (1 - fr) + profile[il + 1] * fr);
          if (twist) shade *= 1 + twist * Math.sin(1.3 * run / meanR + 2.6 * v);

          this.splat(
            p[0] + nx * rad, p[1] + ny * rad, p[2] + nz * rad,
            nx, ny, nz,
            col[0] * shade, col[1] * shade, col[2] * shade,
            kind, 0.22, 1.0, 0.0
          );
        }
      }
    }

    drawPaperAndTwine() {
      const rng = createRng(SEED, 40);
      const grain = createRng(SEED, 41);
      const crinkles = [];
      for (let i = 0; i < 6; i++) {
        crinkles.push([
          rng.uniform(0.5, 1.0) * CRINKLE,
          rng.int(3, 14),
          rng.uniform(4, 16),
          rng.uniform(0, TAU),
        ]);
      }

      const rows = Math.ceil((TAIL_REACH + PAPER_REACH) * this.coneLength * this.density * 0.90) + 4;
      const cols = Math.ceil(TAU * CONE_RADIUS[1] * this.density * 0.76) + 4;
      const da = (TAIL_REACH + PAPER_REACH) / rows;
      const dt = TAU / cols;

      const evalPos = (a, turn) => {
        const gather = a < 0 ? 1.0 : Math.exp(-a / PLEAT_REACH);
        const pleat = PLEAT_DEPTH * gather * Math.cos(PLEATS * turn + 1.6 * Math.sin(2 * turn + 1) + 5 * a);
        let crinkle = 0;
        for (let k = 0; k < 6; k++) {
          const [amp, f, g, p] = crinkles[k];
          crinkle += amp * Math.sin(f * turn + g * a + p);
        }
        const [top, blend] = this.topEdge(turn);
        const cuff = a > top - CUFF && blend > 0.5;
        const rad = this.coneRadius(a) * (1 + pleat + crinkle) + (cuff ? 2.5 : 0);
        return { pos: this.conePos(a, turn, rad), top, blend, cuff, gather };
      };

      for (let r = 0; r < rows; r++) {
        const a = -TAIL_REACH + r * da;
        for (let c = 0; c < cols; c++) {
          const turn = c * dt;
          const { pos, top, blend, cuff, gather } = evalPos(a, turn);
          if (a > top) continue;

          const pA = evalPos(a + da * 0.5, turn).pos;
          const pT = evalPos(a, turn + dt * 0.5).pos;
          const n = unitVec(cross(
            [pA[0] - pos[0], pA[1] - pos[1], pA[2] - pos[2]],
            [pT[0] - pos[0], pT[1] - pos[1], pT[2] - pos[2]]
          ));
          if (n[2] < 0) { n[0] = -n[0]; n[1] = -n[1]; n[2] = -n[2]; }

          const front = blend > 0.5;
          const slant = front ? FRONT_SLANT : BACK_SLANT;
          const across = (front ? turn : TAU - turn + 1.4) * PAGE_RADIUS;
          const down = -a * this.coneLength;
          const cs = Math.cos(slant), sn = Math.sin(slant);
          const ax = across * cs - down * sn;
          const dn = across * sn + down * cs;
          let ink = newsprint(ax, dn);
          if (cuff) ink *= 0.35;

          const crease = front ? 1 - 0.35 * Math.exp(-Math.pow((a - (top - CUFF)) / 0.006, 2)) : 1.0;
          const age = (1 - 0.12 * smoothstep(top - 0.10, top, a)) * (1 - 0.12 * gather) * (cuff ? 1.06 : 1.0) * crease;
          const fiber = 1 + 0.05 * grain.uniform(-1, 1);
          const mult = age * fiber * (front ? 1.0 : 0.92) * (1 - INK_DARK * ink);

          this.splat(
            pos[0], pos[1], pos[2], n[0], n[1], n[2],
            PAPER_COLOR[0] * mult, PAPER_COLOR[1] * mult, PAPER_COLOR[2] * mult,
            PAPER_M, 0.05, 1.0, 0.35
          );
        }
      }

      // Twine & Bow
      const trng = createRng(SEED, 90);
      const steps = Math.ceil(TWINE_TURNS * TAU * CONE_RADIUS[0] * 1.3 * this.density) + 4;
      const line = [];
      for (let i = 0; i < steps; i++) {
        const t = i / (steps - 1);
        const a = TWINE_SPAN[0] + (TWINE_SPAN[1] - TWINE_SPAN[0]) * t;
        line.push(this.conePoint(a, Math.PI / 2 + TAU * TWINE_TURNS * t, TWINE_RADIUS + 1.0));
      }
      this.addTube(line, line.map(() => TWINE_RADIUS), TWINE_COLOR, TWINE_M, TWINE_TWIST, trng);

      const knot = this.conePoint(TWINE_SPAN[1], Math.PI / 2, TWINE_RADIUS + 2.0);
      for (const rowsB of [...BOW_RINGS, ...BOW_TAILS]) {
        const pts = rowsB.map((p) => [knot[0] + p[0], knot[1] + p[1], knot[2] + p[2]]);
        let reach = 0;
        for (let i = 1; i < pts.length; i++) {
          reach += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]);
        }
        const sLine = spline(pts, Math.ceil(1.3 * reach * this.density) + 4);
        this.addTube(sLine, sLine.map(() => TWINE_RADIUS * 0.85), TWINE_COLOR, TWINE_M, TWINE_TWIST, trng);
      }
    }

    drawGreens() {
      const rng = createRng(SEED, 80);
      this.stemPaths = [];
      for (const [place, axis, size] of FLOWERS) {
        const ax = unitVec(axis);
        const head = [place[0] - 0.20 * size * ax[0], place[1] - 0.20 * size * ax[1], place[2] - 0.20 * size * ax[2]];
        const root = this.conePoint(rng.uniform(STEM_ROOT[0], STEM_ROOT[1]), Math.PI / 2, 0);
        root[0] += rng.uniform(-14, 14);
        root[2] = rng.uniform(-30, 10);
        const middle = this.conePoint(0.62, Math.PI / 2);
        middle[0] = 0.5 * (middle[0] + head[0]);
        middle[2] = 0.5 * head[2] - 10;
        const dist = Math.hypot(head[0] - middle[0], head[1] - middle[1], head[2] - middle[2]);
        const neckDir = unitVec([0.5 * ax[0], 0.5 * ax[1] - 1.0, 0.5 * ax[2]]);
        const neck = [head[0] - 0.25 * dist * neckDir[0], head[1] - 0.25 * dist * neckDir[1], head[2] - 0.25 * dist * neckDir[2]];
        const midRM = [0.5 * (root[0] + middle[0]), 0.5 * (root[1] + middle[1]), 0.5 * (root[2] + middle[2])];

        // Save 2D path for golden swarm particles
        this.stemPaths.push(spline([root, midRM, middle, neck, place], 32));

        const steps = Math.ceil(460 * this.density);
        const line = spline([root, midRM, middle, neck, head], steps);
        const tint = 0.72 + 0.28 * rng();
        const col = [STEM_COLOR[0] * tint, STEM_COLOR[1] * tint, STEM_COLOR[2] * tint];
        const radii = line.map((_, i) => STEM_RADIUS * (1.08 - 0.22 * (i / (steps - 1))));
        this.addTube(line, radii, col, STEM_M, 0, createRng(SEED, 81 + Math.floor(rng() * 1000)));
      }

      for (const [base, tip, width, bend] of LEAVES) {
        const span = [tip[0] - base[0], tip[1] - base[1], tip[2] - base[2]];
        const len = Math.hypot(span[0], span[1], span[2]);
        const side = unitVec([-span[1], span[0], 0]);
        const us = Math.ceil(1.2 * len * this.density) + 3;
        const vs = Math.ceil(2 * width * this.density) + 4;
        const evalLeaf = (u, v) => {
          const b = bend * Math.sin(Math.PI * u);
          const half = width * Math.pow(clamp(Math.sin(Math.PI * Math.pow(u, 0.75)), 0, 1), 0.9) * (1 + 0.05 * Math.sin(46 * u));
          return [
            base[0] + span[0] * u + side[0] * (b + half * v),
            base[1] + span[1] * u + side[1] * (b + half * v),
            base[2] + span[2] * u + 0.35 * half * Math.abs(v) + 6 * Math.sin(Math.PI * u),
          ];
        };
        for (let i = 0; i < us; i++) {
          const u = i / (us - 1);
          for (let j = 0; j < vs; j++) {
            const v = -1 + (2 * j) / (vs - 1);
            const p = evalLeaf(u, v);
            const pu = evalLeaf(u + 0.01, v);
            const pv = evalLeaf(u, v + 0.02);
            const n = unitVec(cross(
              [pu[0] - p[0], pu[1] - p[1], pu[2] - p[2]],
              [pv[0] - p[0], pv[1] - p[1], pv[2] - p[2]]
            ));
            if (n[2] < 0) { n[0] = -n[0]; n[1] = -n[1]; n[2] = -n[2]; }
            const vein = 1 + 0.25 * Math.exp(-Math.pow(v / 0.08, 2)) + 0.10 * Math.cos(20 * u - 7 * Math.abs(v));
            this.splat(
              p[0], p[1], p[2], n[0], n[1], n[2],
              LEAF_COLOR[0] * vein, LEAF_COLOR[1] * vein, LEAF_COLOR[2] * vein,
              LEAF_M, 0.16, 1.0, 0.5
            );
          }
        }
      }

      SPRIGS.forEach(([base, tip, bend, count], num) => {
        const srng = createRng(SEED, 100 + num);
        const span = [tip[0] - base[0], tip[1] - base[1], tip[2] - base[2]];
        const len = Math.hypot(span[0], span[1], span[2]);
        const side = unitVec([-span[1], span[0], 0]);
        const steps = Math.ceil(len * this.density) + 3;
        const line = [];
        for (let i = 0; i < steps; i++) {
          const t = i / (steps - 1);
          const b = bend * Math.sin(Math.PI * t);
          line.push([base[0] + span[0] * t + side[0] * b, base[1] + span[1] * t + side[1] * b, base[2] + span[2] * t]);
        }
        this.addTube(line, line.map(() => 1.3), [STEM_COLOR[0] * 0.8, STEM_COLOR[1] * 0.8, STEM_COLOR[2] * 0.8], STEM_M, 0, srng);

        for (let i = 0; i < count; i++) {
          const where = i === 0 ? 1.0 : srng.uniform(0.55, 1.0);
          const size = srng.uniform(FILLER_SIZE[0], FILLER_SIZE[1]);
          const facing = unitVec([srng.normal(0, 0.5), srng.normal(0, 0.5) - 0.3, srng.normal(0, 0.5) + 1.0]);
          const rotate = srng.uniform(0, TAU);
          const b = bend * Math.sin(Math.PI * where);
          const center = [
            base[0] + span[0] * where + side[0] * b + (where < 1 ? srng.normal(0, 9) : 0),
            base[1] + span[1] * where + side[1] * b + (where < 1 ? srng.normal(0, 6) : 0),
            base[2] + span[2] * where + (where < 1 ? srng.normal(0, 4) : 0),
          ];
          this.drawBlossom(center, facing, size, rotate);
        }
      });
    }

    drawBlossom(center, facing, size, rotate) {
      const basis = facingBasis(facing);
      const sSteps = Math.ceil(2.2 * size * this.density) + 3;
      for (let i = 0; i < sSteps; i++) {
        const y = -1 + (2 * i) / (sSteps - 1);
        for (let j = 0; j < sSteps; j++) {
          const x = -1 + (2 * j) / (sSteps - 1);
          const reach = Math.hypot(x, y);
          const angle = Math.atan2(y, x);
          const frill = 0.58 + 0.42 * Math.pow(Math.abs(Math.cos(2.5 * (angle + rotate))), 0.7);
          if (reach >= frill) continue;
          const local = [x * size, y * size, 0.35 * reach * reach * size];
          const wp = mulBasis(local, basis);
          const n = unitVec(mulBasis([-0.7 * x, -0.7 * y, 1], basis));
          if (n[2] < 0) { n[0] = -n[0]; n[1] = -n[1]; n[2] = -n[2]; }
          const col = mixColor(FILLER_HEART, FILLER_COLOR, smoothstep(0.12, 0.42, reach));
          this.splat(
            center[0] + wp[0], center[1] + wp[1], center[2] + wp[2],
            n[0], n[1], n[2], col[0], col[1], col[2],
            FILLER_M, 0.1, 0.5 + 0.5 * (reach / frill), 0.6
          );
        }
      }
    }

    drawSingleFlower(idx) {
      const [place, axis, size, light] = FLOWERS[idx];
      const rng = createRng(SEED, idx);
      const basis = facingBasis(axis);
      const discR = DISC_SHARE * size;

      for (const [count, length, rise, lift] of PETAL_ROWS) {
        const baseOffset = rng.uniform(0, TAU);
        for (let p = 0; p < count; p++) {
          const turn = ((p + rng.uniform(-PETAL_STRAY, PETAL_STRAY)) / count) * TAU + baseOffset;
          const pLen = length * rng.uniform(0.88, 1.06);
          const pRise = rise + rng.normal(0, 6.0);
          const pWide = rng.uniform(0.84, 1.16);
          const pCurl = PETAL_CURL + rng.normal(0, 12);
          const pSkew = rng.uniform(-0.12, 0.12);
          const pRipple = rng.uniform(0, TAU);
          const pTwist = rng.uniform(-PETAL_TWIST, PETAL_TWIST);
          const pShade = rng.uniform(0.90, 1.05);
          const ct = Math.cos(turn), st = Math.sin(turn);

          const longest = size * (1 - DISC_SHARE * 0.9) * pLen;
          const widest = 2.0 * size * PETAL_WIDTH * pWide;
          const uSteps = Math.max(8, Math.ceil(longest * this.density * 1.05) + 2);
          const vSteps = Math.max(6, Math.ceil(widest * this.density) + 2);

          const reach = size * (1 - 0.9 * DISC_SHARE) * pLen;
          let out = size * DISC_SHARE * (0.97 - 0.025 * lift);
          let up = 0.4 * lift - 2;
          let prevU = 0;

          for (let ui = 0; ui < uSteps; ui++) {
            const s = ui / (uSteps - 1);
            const u = 1 - Math.pow(1 - s, 1.4);
            const step = u - prevU;
            prevU = u;
            const bend = (pRise + pCurl * Math.pow(u, 1.4)) * (Math.PI / 180);
            const cb = Math.cos(bend), sb = Math.sin(bend);
            out += reach * cb * step;
            up += reach * sb * step;

            const taper = Math.pow(clamp((1 - u) / (1 - PETAL_WIDEST), 0, 1), PETAL_POINT);
            const half = size * PETAL_WIDTH * pWide * (0.40 + 0.60 * smoothstep(0, PETAL_WIDEST, u)) * taper;

            let c = mixColor(PETAL_BASE, PETAL_COLOR, smoothstep(0.0, 0.32, u));
            c = mixColor(c, PETAL_TIP, smoothstep(0.55, 1.0, u));
            const nook = 0.45 + 0.55 * smoothstep(0.0, 0.38, u);

            for (let vi = 0; vi < vSteps; vi++) {
              const v = -1 + (2 * vi) / (vSteps - 1);
              const relief = half * PETAL_CUP * v * v * (0.5 + u) + pTwist * u * half * v +
                1.2 * Math.sin(5 * u + pRipple) * v * u;
              const shift = half * v + pSkew * reach * u * u;
              const radial = out - sb * relief;
              const height = up + cb * relief;
              const local = [radial * ct - shift * st, radial * st + shift * ct, height];
              const wp = mulBasis(local, basis);

              const cupSlope = 2 * PETAL_CUP * v * (0.5 + u);
              const nLocal = unitVec([
                -sb * ct - cupSlope * st * 0.45,
                -sb * st + cupSlope * ct * 0.45,
                cb,
              ]);
              const wn = unitVec(mulBasis(nLocal, basis));
              if (wn[2] < 0) { wn[0] = -wn[0]; wn[1] = -wn[1]; wn[2] = -wn[2]; }

              const vein = 1 - PETAL_VEIN * (0.5 + 0.5 * Math.cos(9 * Math.PI * v));
              const m = vein * pShade * light;
              this.splat(
                place[0] + wp[0], place[1] + wp[1], place[2] + wp[2],
                wn[0], wn[1], wn[2], c[0] * m, c[1] * m, c[2] * m,
                PETAL_M, 0.14, nook, 1.0, idx
              );
            }
          }
        }
      }

      // Disc dome & bract cup
      const tilt = (2 * DISC_DOME) / (DISC_SHARE * DISC_SHARE) / size;
      const rSteps = Math.ceil(discR * this.density) + 2;
      const aSteps = Math.ceil(TAU * discR * this.density) + 4;
      for (let ri = 0; ri < rSteps; ri++) {
        const share = ri / (rSteps - 1);
        const rr = share * discR;
        const domeZ = DISC_DOME * size * (1 - share * share);
        const cupZ = -3 - 0.20 * size * Math.sqrt(Math.max(0, 1.05 - share * share));
        for (let ai = 0; ai < aSteps; ai++) {
          const ang = (ai / aSteps) * TAU;
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const fx = rr * ca, fy = rr * sa;
          const wp = mulBasis([fx, fy, domeZ], basis);
          const wn = unitVec(mulBasis([fx * tilt, fy * tilt, 1], basis));
          this.splat(
            place[0] + wp[0], place[1] + wp[1], place[2] + wp[2],
            wn[0], wn[1], wn[2],
            DISC_DARK[0] * light, DISC_DARK[1] * light, DISC_DARK[2] * light,
            DISC_M, 0, 1, 0, idx
          );
          const cwp = mulBasis([fx * 1.05, fy * 1.05, cupZ], basis);
          const cwn = unitVec(mulBasis([fx * 3.15 / size, fy * 3.15 / size, -0.6], basis));
          this.splat(
            place[0] + cwp[0], place[1] + cwp[1], place[2] + cwp[2],
            cwn[0], cwn[1], cwn[2],
            BRACT_COLOR[0] * light, BRACT_COLOR[1] * light, BRACT_COLOR[2] * light,
            LEAF_M, 0, 1, 0, idx
          );
        }
      }

      // Fibonacci florets
      const turnOffset = rng.uniform(0, TAU);
      const beadR = (1.12 * discR) / Math.sqrt(FLORETS);
      const bSteps = Math.max(3, Math.ceil(2 * beadR * this.density) + 1);
      for (let i = 0; i < FLORETS; i++) {
        const share = Math.sqrt((i + 0.5) / FLORETS);
        const turn = i * GOLDEN + turnOffset;
        const fx = share * Math.cos(turn) * discR;
        const fy = share * Math.sin(turn) * discR;
        const fz = DISC_DOME * size * (1 - share * share) - 0.06 * discR * Math.exp(-Math.pow(share / 0.22, 2));
        let fc = mixColor(DISC_HEART, DISC_MIDDLE, smoothstep(0.10, 0.40, share));
        fc = mixColor(fc, DISC_RIM, smoothstep(0.70, 0.98, share));
        const fm = rng.uniform(0.62, 1.15) * light;

        for (let by = 0; by < bSteps; by++) {
          const v = -1 + (2 * by) / (bSteps - 1);
          for (let bx = 0; bx < bSteps; bx++) {
            const u = -1 + (2 * bx) / (bSteps - 1);
            const d2 = u * u + v * v;
            if (d2 > 1) continue;
            const bz = Math.sqrt(1 - d2);
            const wp = mulBasis([fx + u * beadR, fy + v * beadR, fz + bz * beadR], basis);
            const wn = unitVec(mulBasis([u + 0.8 * fx * tilt, v + 0.8 * fy * tilt, bz], basis));
            const shade = (0.35 + 0.65 * bz) * fm;
            this.splat(
              place[0] + wp[0], place[1] + wp[1], place[2] + wp[2],
              wn[0], wn[1], wn[2],
              fc[0] * shade, fc[1] * shade, fc[2] * shade,
              DISC_M, 0.10, 1.0, 0.0, idx
            );
          }
        }
      }
    }

    shadeCurrentBuffer() {
      const count = this.width * this.height;
      const image = new Float32Array(count * 3);
      const depthClamped = new Float32Array(count);
      for (let i = 0; i < count; i++) depthClamped[i] = Math.max(this.depth[i], -160);
      const aoRadius = Math.max(1, Math.round((NOOK_RADIUS * this.k) / 1.7));
      const around = softBlur(depthClamped, this.width, this.height, aoRadius, 1);
      const halfVec = unitVec([this.light[0], this.light[1], this.light[2] + 1]);

      for (let i = 0; i < count; i++) {
        if (this.kind[i] === NONE_M) continue;
        const nook = this.nook[i] * (1 - NOOK_DARK * smoothstep(0, NOOK_DEPTH, around[i] - this.depth[i]));
        const i3 = i * 3;
        const nx = this.normal[i3], ny = this.normal[i3 + 1], nz = this.normal[i3 + 2];
        const facing = nx * this.light[0] + ny * this.light[1] + nz * this.light[2];
        const lit = clamp((facing + DIFFUSE_WRAP) / (1 + DIFFUSE_WRAP), 0, 1) +
          THIN_LIGHT * this.thin[i] * clamp(0.35 - facing, 0, 1);

        const px = i % this.width;
        const py = (i - px) / this.width;
        const lx = (px - this.shiftX) / this.k - POOL_CENTER[0];
        const ly = (py - this.shiftY) / this.k - POOL_CENTER[1];
        const pool = 0.30 + 0.70 * Math.exp(-0.5 * Math.pow(Math.pow(lx / POOL_REACH[0], 2) + Math.pow(ly / POOL_REACH[1], 2), 1.4));

        let dark = 0;
        const d0 = this.depth[i];
        for (let s = 0; s < SHADOW_STEPS.length; s++) {
          const step = SHADOW_STEPS[s];
          const sc = clamp(Math.floor(px + this.light[0] * step * this.k), 0, this.width - 1);
          const sr = clamp(Math.floor(py + this.light[1] * step * this.k), 0, this.height - 1);
          const above = this.depth[sr * this.width + sc] - d0 - this.light[2] * step;
          if (above > SHADOW_BIAS && above < SHADOW_THICK) {
            const val = clamp((above - SHADOW_BIAS) / (SHADOW_SOFT + 0.12 * step), 0, 1);
            if (val > dark) dark = val;
          }
        }
        const shadow = 1 - (1 - SHADOW_LIGHT) * dark;
        const power = KEY_LIGHT * pool * shadow;

        const shine = clamp(nx * halfVec[0] + ny * halfVec[1] + nz * halfVec[2], 0, 1);
        const gleam = this.gloss[i] * Math.pow(shine, 14) * power * nook;
        const fillDot = clamp(nx * FILL_DIRECTION[0] + ny * FILL_DIRECTION[1] + nz * FILL_DIRECTION[2], 0, 1);

        const kMul = lit * power * (0.35 + 0.65 * nook);
        const aMul = AMBIENT * nook;
        const fMul = FILL_LIGHT * nook * fillDot;

        const lr = kMul * KEY_COLOR[0] + aMul * AMBIENT_COLOR[0] + fMul * FILL_COLOR[0];
        const lg = kMul * KEY_COLOR[1] + aMul * AMBIENT_COLOR[1] + fMul * FILL_COLOR[1];
        const lb = kMul * KEY_COLOR[2] + aMul * AMBIENT_COLOR[2] + fMul * FILL_COLOR[2];

        image[i3] = this.albedo[i3] * lr + gleam * KEY_COLOR[0];
        image[i3 + 1] = this.albedo[i3 + 1] * lg + gleam * KEY_COLOR[1];
        image[i3 + 2] = this.albedo[i3 + 2] * lb + gleam * KEY_COLOR[2];
      }
      return image;
    }
  }

  // -----------------------------
  // Animated ASCII Bouquet Engine
  // -----------------------------
  class AnimatedBouquet {
    constructor(canvas) {
      this.canvas = canvas;
      this.canvas.width = WIDTH;
      this.canvas.height = HEIGHT;
      this.ctx = canvas.getContext("2d");

      const fontSize = Math.max(5, Math.round(CHAR_SIZE));
      this.fontStr = `${BOLD ? "bold " : ""}${fontSize}px ${FONT_FAMILY}`;
      this.ctx.font = this.fontStr;
      this.cellW = Math.max(1, Math.round(this.ctx.measureText("0").width));
      this.cellH = Math.max(1, Math.round(fontSize * LINE_HEIGHT));
      this.cols = Math.floor(WIDTH / this.cellW);
      this.rows = Math.floor(HEIGHT / this.cellH);
      this.gridW = this.cols * this.cellW;
      this.gridH = this.rows * this.cellH;

      this.sampleW = this.cols * CELL_SAMPLES[0];
      this.sampleH = this.rows * CELL_SAMPLES[1];
      this.scene = new Scene(this.sampleW, this.sampleH);
      this.scaleToCanvasX = this.gridW / this.sampleW;
      this.scaleToCanvasY = this.gridH / this.sampleH;

      this.totalLetters = 0;
      this.startTime = performance.now();

      this._buildEdgeShapes();
      this._buildLayers();
      this._buildParticles();
    }

    worldToCanvas(wx, wy) {
      return [
        (wx * this.scene.k + this.scene.shiftX) * this.scaleToCanvasX,
        (wy * this.scene.k + this.scene.shiftY) * this.scaleToCanvasY,
      ];
    }

    _buildEdgeShapes() {
      this.edgeChars = Array.from(new Set(EDGE_CHARS));
      const c = document.createElement("canvas");
      c.width = CELL_SAMPLES[0];
      c.height = CELL_SAMPLES[1];
      const ctx = c.getContext("2d", { willReadFrequently: true });
      const n = CELL_SAMPLES[0] * CELL_SAMPLES[1];
      this.edgeShapes = new Float32Array(this.edgeChars.length * n);

      this.edgeChars.forEach((ch, idx) => {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = "#fff";
        ctx.font = `bold ${c.height}px ${FONT_FAMILY}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ch, c.width / 2, c.height / 2 + 0.5);
        const data = ctx.getImageData(0, 0, c.width, c.height).data;
        let mean = 0;
        const off = idx * n;
        for (let i = 0; i < n; i++) {
          const v = data[i * 4] / 255;
          this.edgeShapes[off + i] = v;
          mean += v;
        }
        mean /= n;
        let norm = 0;
        for (let i = 0; i < n; i++) {
          const v = this.edgeShapes[off + i] - mean;
          this.edgeShapes[off + i] = v;
          norm += v * v;
        }
        norm = Math.sqrt(norm) || 1e-6;
        for (let i = 0; i < n; i++) this.edgeShapes[off + i] /= norm;
      });
    }

    _expose(r, g, b) {
      const gray = r * LUMA[0] + g * LUMA[1] + b * LUMA[2];
      let rr = Math.max(0, gray + (r - gray) * VIVID) * BRIGHTNESS;
      let gg = Math.max(0, gray + (g - gray) * VIVID) * BRIGHTNESS;
      let bb = Math.max(0, gray + (b - gray) * VIVID) * BRIGHTNESS;
      const peak = Math.max(rr, gg, bb, 1e-6);
      const shown = peak > 0.75 ? 1 - 0.25 * Math.exp(-(peak - 0.75) / 0.25) : peak;
      const s = shown / peak;
      rr *= s; gg *= s; bb *= s;
      const mixW = 0.60 * smoothstep(0.85, 2.2, peak);
      return [
        clamp(rr + (shown - rr) * mixW, 0, 1),
        clamp(gg + (shown - gg) * mixW, 0, 1),
        clamp(bb + (shown - bb) * mixW, 0, 1),
      ];
    }

    _paintAsciiToLayer(targetCtx, image, kind, glowSmall, sw, sh, filterFn) {
      const cw = CELL_SAMPLES[0], ch = CELL_SAMPLES[1];
      const nSub = cw * ch;
      const subBlock = new Float32Array(nSub * 3);
      const subLum = new Float32Array(nSub);

      targetCtx.font = this.fontStr;
      targetCtx.textBaseline = "middle";
      targetCtx.textAlign = "left";

      let count = 0;
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          let sr = 0, sg = 0, sb = 0, maxK = 0, hit = 0;
          let low = 1e9, high = -1e9;

          for (let dy = 0; dy < ch; dy++) {
            const py = r * ch + dy;
            for (let dx = 0; dx < cw; dx++) {
              const px = c * cw + dx;
              const idx = py * this.sampleW + px;
              const k = kind[idx];
              const si = dy * cw + dx;

              if (k !== NONE_M && filterFn(idx, k)) {
                hit++;
                if (k > maxK) maxK = k;
                const i3 = idx * 3;
                let pr = image[i3], pg = image[i3 + 1], pb = image[i3 + 2];
                if (glowSmall) {
                  const gsy = Math.min(sh - 1, Math.floor(py / BLOOM_SCALE));
                  const gsx = Math.min(sw - 1, Math.floor(px / BLOOM_SCALE));
                  const gi3 = (gsy * sw + gsx) * 3;
                  pr += GLOW_TINT * glowSmall[gi3];
                  pg += GLOW_TINT * glowSmall[gi3 + 1];
                  pb += GLOW_TINT * glowSmall[gi3 + 2];
                }
                sr += pr; sg += pg; sb += pb;
                subBlock[si * 3] = pr;
                subBlock[si * 3 + 1] = pg;
                subBlock[si * 3 + 2] = pb;
                const l = pr * LUMA[0] + pg * LUMA[1] + pb * LUMA[2];
                subLum[si] = l;
                if (l < low) low = l;
                if (l > high) high = l;
              } else {
                subBlock[si * 3] = 0;
                subBlock[si * 3 + 1] = 0;
                subBlock[si * 3 + 2] = 0;
                subLum[si] = 0;
                if (0 < low) low = 0;
                if (0 > high) high = 0;
              }
            }
          }

          if (hit < 3 || maxK === NONE_M) continue;
          const cr = sr / nSub, cg = sg / nSub, cb = sb / nSub;
          if (Math.max(cr, cg, cb) < DARKEST_LETTER) continue;

          let char = " ";
          const word = WORDS[maxK];
          if (word) char = word[(c + 5 * r) % word.length];

          let fg = this._expose(cr, cg, cb);
          let bg = [fg[0] * CELL_FILL, fg[1] * CELL_FILL, fg[2] * CELL_FILL];

          if (high - low > Math.max(EDGE_CONTRAST, EDGE_SHARE * high)) {
            const span = high - low;
            let meanS = 0;
            const share = new Float32Array(nSub);
            for (let i = 0; i < nSub; i++) {
              const s = (subLum[i] - low) / span;
              share[i] = s;
              meanS += s;
            }
            meanS /= nSub;
            let bestScore = -1e9, bestIdx = 0;
            for (let e = 0; e < this.edgeChars.length; e++) {
              const off = e * nSub;
              let sc = 0;
              for (let i = 0; i < nSub; i++) sc += (share[i] - meanS) * this.edgeShapes[off + i];
              if (sc > bestScore) { bestScore = sc; bestIdx = e; }
            }
            char = this.edgeChars[bestIdx];

            let br = 0, bgc = 0, bb = 0, bw = 0;
            let dr = 0, dg = 0, db = 0, dw = 0;
            for (let i = 0; i < nSub; i++) {
              const w1 = share[i] * share[i];
              const w2 = (1 - share[i]) * (1 - share[i]);
              br += subBlock[i * 3] * w1;
              bgc += subBlock[i * 3 + 1] * w1;
              bb += subBlock[i * 3 + 2] * w1;
              bw += w1;
              dr += subBlock[i * 3] * w2;
              dg += subBlock[i * 3 + 1] * w2;
              db += subBlock[i * 3 + 2] * w2;
              dw += w2;
            }
            bw = bw || 1e-6;
            dw = dw || 1e-6;
            fg = this._expose((br / bw) * EDGE_LIGHT, (bgc / bw) * EDGE_LIGHT, (bb / bw) * EDGE_LIGHT);
            const darkR = dr / dw, darkG = dg / dw, darkB = db / dw;
            bg = this._expose(
              darkR + (cr - darkR) * EDGE_FILL,
              darkG + (cg - darkG) * EDGE_FILL,
              darkB + (cb - darkB) * EDGE_FILL
            );
            bg = [bg[0] * CELL_FILL, bg[1] * CELL_FILL, bg[2] * CELL_FILL];
          }

          const x = c * this.cellW;
          const y = r * this.cellH;
          targetCtx.fillStyle = `rgb(${Math.round(bg[0] * 255)},${Math.round(bg[1] * 255)},${Math.round(bg[2] * 255)})`;
          targetCtx.fillRect(x, y, this.cellW, this.cellH);
          targetCtx.fillStyle = `rgb(${Math.round(fg[0] * 255)},${Math.round(fg[1] * 255)},${Math.round(fg[2] * 255)})`;
          targetCtx.fillText(char, x, y + this.cellH * 0.52);
          count++;
        }
      }
      return count;
    }

    _buildBloomCanvas(image) {
      const w = this.sampleW, h = this.sampleH;
      const sw = Math.ceil(w / BLOOM_SCALE);
      const sh = Math.ceil(h / BLOOM_SCALE);
      const small = new Float32Array(sw * sh * 3);

      for (let sy = 0; sy < sh; sy++) {
        for (let sx = 0; sx < sw; sx++) {
          let sr = 0, sg = 0, sb = 0, cnt = 0;
          for (let dy = 0; dy < BLOOM_SCALE; dy++) {
            const py = sy * BLOOM_SCALE + dy;
            if (py >= h) break;
            for (let dx = 0; dx < BLOOM_SCALE; dx++) {
              const px = sx * BLOOM_SCALE + dx;
              if (px >= w) break;
              const i3 = (py * w + px) * 3;
              sr += Math.min(image[i3], BLOOM_CEILING);
              sg += Math.min(image[i3 + 1], BLOOM_CEILING);
              sb += Math.min(image[i3 + 2], BLOOM_CEILING);
              cnt++;
            }
          }
          const mr = sr / cnt, mg = sg / cnt, mb = sb / cnt;
          const peak = Math.max(mr, mg, mb);
          const f = clamp((peak - BLOOM_THRESHOLD) / (1 - BLOOM_THRESHOLD), 0, 1);
          const o3 = (sy * sw + sx) * 3;
          small[o3] = mr * f;
          small[o3 + 1] = mg * f;
          small[o3 + 2] = mb * f;
        }
      }

      const glowSmall = new Float32Array(sw * sh * 3);
      for (let i = 0; i < BLOOM_RADII.length; i++) {
        const blurred = softBlur(small, sw, sh, BLOOM_RADII[i], 3);
        const gain = BLOOM_GAINS[i];
        for (let j = 0; j < glowSmall.length; j++) glowSmall[j] += gain * blurred[j];
      }
      for (let i = 0; i < sw * sh; i++) {
        const i3 = i * 3;
        glowSmall[i3] = Math.max(0, glowSmall[i3] * BLOOM_TINT[0] - 0.003);
        glowSmall[i3 + 1] = Math.max(0, glowSmall[i3 + 1] * BLOOM_TINT[1] - 0.003);
        glowSmall[i3 + 2] = Math.max(0, glowSmall[i3 + 2] * BLOOM_TINT[2] - 0.003);
      }

      const bc = document.createElement("canvas");
      bc.width = sw;
      bc.height = sh;
      const bctx = bc.getContext("2d");
      const imgData = bctx.createImageData(sw, sh);
      for (let i = 0; i < sw * sh; i++) {
        const i3 = i * 3, i4 = i * 4;
        imgData.data[i4] = Math.round(clamp(glowSmall[i3], 0, 1) * 255);
        imgData.data[i4 + 1] = Math.round(clamp(glowSmall[i3 + 1], 0, 1) * 255);
        imgData.data[i4 + 2] = Math.round(clamp(glowSmall[i3 + 2], 0, 1) * 255);
        imgData.data[i4 + 3] = 255;
      }
      bctx.putImageData(imgData, 0, 0);
      return { canvas: bc, glowSmall, sw, sh };
    }

    _makeLayerCanvas() {
      const c = document.createElement("canvas");
      c.width = WIDTH;
      c.height = HEIGHT;
      return c;
    }

    _buildLayers() {
      // 1. Paper & Twine layer (complete, no holes)
      this.scene.resetBuffers();
      this.scene.drawPaperAndTwine();
      const paperImg = this.scene.shadeCurrentBuffer();
      this.paperCanvas = this._makeLayerCanvas();
      this.totalLetters += this._paintAsciiToLayer(
        this.paperCanvas.getContext("2d"), paperImg, this.scene.kind, null, 0, 0, () => true
      );

      // 2. Greens layer (rendered on top of paper depth so stems tuck neatly inside cone)
      this.scene.drawGreens();
      const greensImg = this.scene.shadeCurrentBuffer();
      this.greensCanvas = this._makeLayerCanvas();
      this.totalLetters += this._paintAsciiToLayer(
        this.greensCanvas.getContext("2d"), greensImg, this.scene.kind, null, 0, 0,
        (_, k) => k === STEM_M || k === LEAF_M || k === FILLER_M
      );

      // 3. All flowers rendered together for authentic inter-flower lighting, AO, and bloom
      for (let i = 0; i < FLOWERS.length; i++) this.scene.drawSingleFlower(i);
      const fullImg = this.scene.shadeCurrentBuffer();
      const bloom = this._buildBloomCanvas(fullImg);
      this.bloomCanvas = bloom.canvas;

      // Split each flower onto its own transparent layer (sorted back-to-front by Z)
      const order = FLOWERS.map((f, i) => ({ i, z: f[0][2] })).sort((a, b) => a.z - b.z);
      this.flowerLayers = [];

      order.forEach(({ i }, seqIdx) => {
        const fc = this._makeLayerCanvas();
        const cnt = this._paintAsciiToLayer(
          fc.getContext("2d"), fullImg, this.scene.kind, bloom.glowSmall, bloom.sw, bloom.sh,
          (idx) => this.scene.owner[idx] === i
        );
        this.totalLetters += cnt;
        const [cx, cy] = this.worldToCanvas(FLOWERS[i][0][0], FLOWERS[i][0][1]);
        this.flowerLayers.push({
          idx: i,
          canvas: fc,
          cx,
          cy,
          delay: 1.25 + seqIdx * 0.16,
          swayPhase: i * 1.17,
          swayAmp: 0.018 + (i % 3) * 0.006,
        });
      });

      // Tie pivot in canvas coordinates for gentle bouquet sway
      [this.tieX, this.tieY] = this.worldToCanvas(TIE[0], TIE[1]);
      [this.mouthX, this.mouthY] = this.worldToCanvas(MOUTH[0], MOUTH[1]);
    }

    _buildParticles() {
      const rng = createRng(SEED, 300);

      // 1. Golden swarm particles flying up stems during bloom intro (like _swarm in video)
      this.swarm = [];
      for (let f = 0; f < FLOWERS.length; f++) {
        const path = this.scene.stemPaths[f].map((p) => this.worldToCanvas(p[0], p[1]));
        const count = 20;
        for (let i = 0; i < count; i++) {
          const depart = 0.55 + (f * 0.12) + rng.uniform(0, 1.35);
          const duration = rng.uniform(0.85, 1.45);
          this.swarm.push({
            path,
            depart,
            duration,
            scatterX: rng.normal(0, 22),
            scatterY: rng.normal(0, 18),
            size: rng.uniform(1.8, 4.2),
            twinkle: rng.uniform(0, TAU),
            char: i % 3 === 0 ? "*" : i % 3 === 1 ? "+" : "\u00b7",
          });
        }
      }

      // 2. Continuously rising golden motes
      this.motes = [];
      for (let i = 0; i < 85; i++) {
        const owner = rng.int(0, FLOWERS.length);
        const [fx, fy] = this.worldToCanvas(FLOWERS[owner][0][0], FLOWERS[owner][0][1]);
        this.motes.push({
          baseX: fx + rng.normal(0, 130),
          baseY: fy + rng.normal(0, 100),
          lift: rng.uniform(140, 340),
          sway: rng.uniform(-45, 45),
          speed: rng.uniform(0.11, 0.22),
          phase: rng(),
          size: rng.uniform(1.6, 3.8),
        });
      }

      // 3. Twinkling 4-point star sparkles
      this.sparkles = [];
      for (let i = 0; i < 55; i++) {
        let sx, sy;
        if (i % 4 === 3) {
          const a = rng.uniform(0.25, 0.95);
          const turn = rng.uniform(0.4, 2.7);
          const pt = this.scene.conePoint(a, turn);
          [sx, sy] = this.worldToCanvas(pt[0], pt[1]);
        } else {
          const [place, , size] = FLOWERS[i % FLOWERS.length];
          const ang = rng.uniform(0, TAU);
          const r = size * rng.uniform(0.75, 1.32);
          [sx, sy] = this.worldToCanvas(place[0] + r * Math.cos(ang), place[1] + r * 0.85 * Math.sin(ang));
        }
        this.sparkles.push({
          x: sx,
          y: sy,
          reach: rng.uniform(14, 38),
          speed: rng.uniform(1.4, 3.2),
          phase: rng.uniform(0, TAU),
        });
      }

      // 4. Drifting tumbling golden sunflower petals (background & foreground)
      this.drifters = [];
      for (let i = 0; i < 14; i++) {
        this.drifters.push({
          x: rng.uniform(80, WIDTH - 80),
          y: rng.uniform(-100, HEIGHT - 150),
          vx: rng.uniform(-14, 18),
          vy: rng.uniform(22, 46),
          len: rng.uniform(34, 64),
          rot: rng.uniform(0, TAU),
          rotSpeed: rng.uniform(-0.85, 0.85),
          tumble: rng.uniform(0, TAU),
          tumbleSpeed: rng.uniform(0.9, 2.1),
          swayPhase: rng.uniform(0, TAU),
          front: i % 2 === 0,
        });
      }

      // 5. Soft mist clouds behind bouquet
      this.mistBlobs = FLOWERS.slice(0, 7).map(([place, , size], i) => {
        const [mx, my] = this.worldToCanvas(place[0], place[1]);
        return {
          x: mx,
          y: my,
          r: size * 3.6,
          phase: i * 1.3,
          warm: i % 2 === 0,
        };
      });
    }

    replay() {
      this.startTime = performance.now();
    }

    _drawMist(ctx, t, alpha) {
      if (alpha <= 0.005) return;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (const m of this.mistBlobs) {
        const dx = Math.sin(t * 0.35 + m.phase) * 34;
        const dy = Math.cos(t * 0.28 + m.phase * 1.2) * 26;
        const pulse = 0.82 + 0.18 * Math.sin(t * 0.6 + m.phase);
        const rad = m.r * pulse;
        const grad = ctx.createRadialGradient(m.x + dx, m.y + dy, 0, m.x + dx, m.y + dy, rad);
        if (m.warm) {
          grad.addColorStop(0, `rgba(175, 118, 48, ${(0.18 * alpha).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(110, 78, 38, ${(0.07 * alpha).toFixed(3)})`);
        } else {
          grad.addColorStop(0, `rgba(130, 118, 104, ${(0.14 * alpha).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(85, 76, 68, ${(0.05 * alpha).toFixed(3)})`);
        }
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x + dx, m.y + dy, rad, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawDrifters(ctx, t, frontPass, revealAlpha) {
      if (revealAlpha <= 0.01) return;
      ctx.save();
      for (const d of this.drifters) {
        if (d.front !== frontPass) continue;
        const px = ((d.x + d.vx * t + Math.sin(t * 0.9 + d.swayPhase) * 38) % (WIDTH + 160) + (WIDTH + 160)) % (WIDTH + 160) - 80;
        const py = ((d.y + d.vy * t) % (HEIGHT + 220) + (HEIGHT + 220)) % (HEIGHT + 220) - 110;
        const rot = d.rot + d.rotSpeed * t;
        const flip = 0.28 + 0.72 * Math.abs(Math.cos(d.tumble + d.tumbleSpeed * t));
        const alpha = (frontPass ? 0.88 : 0.45) * revealAlpha;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.scale(flip, 1);

        const grad = ctx.createLinearGradient(0, -d.len * 0.5, 0, d.len * 0.5);
        grad.addColorStop(0, `rgba(255, 214, 78, ${alpha})`);
        grad.addColorStop(0.55, `rgba(255, 180, 26, ${alpha})`);
        grad.addColorStop(1, `rgba(218, 112, 12, ${alpha})`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -d.len * 0.55);
        ctx.quadraticCurveTo(d.len * 0.28, -d.len * 0.05, 0, d.len * 0.55);
        ctx.quadraticCurveTo(-d.len * 0.28, -d.len * 0.05, 0, -d.len * 0.55);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawSwarm(ctx, t) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.font = `bold 11px ${FONT_FAMILY}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const s of this.swarm) {
        const dt = t - s.depart;
        if (dt < 0 || dt > s.duration) continue;
        const p = dt / s.duration;
        const e = p * p * (3 - 2 * p);
        const pathIdx = e * (s.path.length - 1);
        const i0 = Math.floor(pathIdx);
        const i1 = Math.min(s.path.length - 1, i0 + 1);
        const f = pathIdx - i0;
        const x = s.path[i0][0] * (1 - f) + s.path[i1][0] * f + s.scatterX * Math.sin(Math.PI * p);
        const y = s.path[i0][1] * (1 - f) + s.path[i1][1] * f + s.scatterY * Math.sin(Math.PI * p);

        const fade = smoothstep(0, 0.18, p) * (1 - smoothstep(0.75, 1.0, p));
        const twinkle = 0.7 + 0.3 * Math.sin(t * 14 + s.twinkle);
        const alpha = fade * twinkle;

        const r = s.size * 3.8;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, `rgba(255, 240, 185, ${(0.95 * alpha).toFixed(3)})`);
        grad.addColorStop(0.4, `rgba(255, 195, 70, ${(0.45 * alpha).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 160, 30, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 245, 210, ${(0.9 * alpha).toFixed(3)})`;
        ctx.fillText(s.char, x, y);
      }
      ctx.restore();
    }

    _drawMotesAndSparkles(ctx, t, alpha) {
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Rising golden motes
      for (const m of this.motes) {
        const life = (t * m.speed + m.phase) % 1.0;
        const glow = Math.pow(Math.sin(Math.PI * life), 1.5) * alpha;
        if (glow < 0.04) continue;
        const x = m.baseX + m.sway * Math.sin(TAU * (life + m.phase));
        const y = m.baseY - m.lift * (life - 0.3);
        const r = m.size * 3.2;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, `rgba(255, 224, 130, ${(0.85 * glow).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(255, 185, 70, ${(0.35 * glow).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 160, 40, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      }

      // Twinkling 4-point star sparkles
      for (const s of this.sparkles) {
        const pulse = Math.pow(0.5 + 0.5 * Math.cos(t * s.speed + s.phase), 7) * alpha;
        if (pulse < 0.05) continue;
        const arm = s.reach * (0.45 + 0.55 * pulse);

        // Horizontal ray
        let grad = ctx.createLinearGradient(s.x - arm, s.y, s.x + arm, s.y);
        grad.addColorStop(0, "rgba(255, 238, 204, 0)");
        grad.addColorStop(0.5, `rgba(255, 245, 220, ${(0.95 * pulse).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 238, 204, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(s.x - arm, s.y);
        ctx.lineTo(s.x + arm, s.y);
        ctx.stroke();

        // Vertical ray
        grad = ctx.createLinearGradient(s.x, s.y - arm, s.x, s.y + arm);
        grad.addColorStop(0, "rgba(255, 238, 204, 0)");
        grad.addColorStop(0.5, `rgba(255, 245, 220, ${(0.95 * pulse).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 238, 204, 0)");
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - arm);
        ctx.lineTo(s.x, s.y + arm);
        ctx.stroke();

        // Bright core
        const core = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 6);
        core.addColorStop(0, `rgba(255, 250, 235, ${(0.95 * pulse).toFixed(3)})`);
        core.addColorStop(1, "rgba(255, 230, 170, 0)");
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 6, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawHud(ctx, bloomPct) {
      ctx.save();
      ctx.font = `${HUD_SIZE}px ${FONT_FAMILY}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      const lineH = Math.round(HUD_SIZE * 1.35);
      const shownLetters = Math.round(this.totalLetters * (0.25 + 0.75 * (bloomPct / 100)));
      const lines = [
        [USERNAME, HUD_COLOR],
        [`bloom ${Math.round(bloomPct)}%   seeds ${(FLORETS * FLOWERS.length).toLocaleString()}`, HUD_DIM],
        [`letters ${shownLetters.toLocaleString()}`, HUD_DIM],
      ];
      const top = HEIGHT - HUD_MARGIN - lineH * lines.length;
      lines.forEach(([text, color], i) => {
        ctx.fillStyle = color;
        ctx.fillText(text, HUD_MARGIN, top + i * lineH);
      });
      ctx.restore();
    }

    renderFrame(now) {
      const t = (now - this.startTime) / 1000;
      const ctx = this.ctx;

      // Clear background
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Animation progress milestones (matching video_1.mp4)
      const paperProg = smoothstep(0.0, 1.05, t);
      const greensProg = smoothstep(0.55, 1.85, t);
      const globalBloom = smoothstep(1.25, 3.25, t);
      const ambientAlpha = smoothstep(1.6, 3.4, t);

      // Gentle living breeze sway around the bottom tie
      const baseSway = Math.sin(t * 0.95) * 0.015 + Math.sin(t * 0.43) * 0.008;

      // 1. Background warm swirling mist
      this._drawMist(ctx, t, smoothstep(0.2, 2.2, t));

      // 2. Soft bloom glow behind bouquet
      if (globalBloom > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = 0.82 * globalBloom * (0.94 + 0.06 * Math.sin(t * 1.4));
        ctx.translate(this.tieX, this.tieY);
        ctx.rotate(baseSway);
        ctx.translate(-this.tieX, -this.tieY);
        ctx.drawImage(this.bloomCanvas, 0, 0, this.gridW, this.gridH);
        ctx.restore();
      }

      // 3. Background drifting petals
      this._drawDrifters(ctx, t, false, ambientAlpha);

      // 4. Bouquet body (paper + greens + staggered blooming flowers)
      ctx.save();
      ctx.translate(this.tieX, this.tieY);
      ctx.rotate(baseSway);
      ctx.translate(-this.tieX, -this.tieY);

      // Paper & Twine reveal (unfurls upward from bottom)
      if (paperProg > 0.001) {
        ctx.save();
        const clipTop = HEIGHT * (1 - paperProg) - 40;
        ctx.beginPath();
        ctx.rect(0, clipTop, WIDTH, HEIGHT - clipTop + 40);
        ctx.clip();
        ctx.globalAlpha = smoothstep(0, 0.35, paperProg);
        ctx.drawImage(this.paperCanvas, 0, 0);
        ctx.restore();
      }

      // Stems, leaves & waxflower sprigs growing upward out of cone
      if (greensProg > 0.001) {
        ctx.save();
        const clipY = this.mouthY + 180 - (this.mouthY + 240) * greensProg;
        ctx.beginPath();
        ctx.rect(0, clipY, WIDTH, HEIGHT - clipY);
        ctx.clip();
        ctx.globalAlpha = smoothstep(0, 0.3, greensProg);
        ctx.drawImage(this.greensCanvas, 0, 0);
        ctx.restore();
      }

      // Individual sunflowers blooming open & gently swaying in the breeze
      let sumBloom = 0;
      for (const fl of this.flowerLayers) {
        const raw = clamp((t - fl.delay) / 0.95, 0, 1);
        sumBloom += raw;
        if (raw <= 0.001) continue;

        const scale = easeOutBack(raw) * (1 + 0.012 * Math.sin(t * 1.35 + fl.swayPhase));
        const localRot = (1 - smoothstep(0, 1, raw)) * -0.25 +
          Math.sin(t * 1.15 + fl.swayPhase) * fl.swayAmp;

        ctx.save();
        ctx.globalAlpha = smoothstep(0, 0.25, raw);
        ctx.translate(fl.cx, fl.cy);
        ctx.rotate(localRot);
        ctx.scale(scale, scale);
        ctx.translate(-fl.cx, -fl.cy);
        ctx.drawImage(fl.canvas, 0, 0);
        ctx.restore();
      }

      ctx.restore();

      // 5. Golden swarm particles flying up stems into flowers
      this._drawSwarm(ctx, t);

      // 6. Rising motes & twinkling 4-point star sparkles
      this._drawMotesAndSparkles(ctx, t, smoothstep(0.8, 2.6, t));

      // 7. Foreground drifting petals
      this._drawDrifters(ctx, t, true, ambientAlpha);

      // 8. Live HUD
      const bloomPct = (sumBloom / this.flowerLayers.length) * 100;
      this._drawHud(ctx, bloomPct);

      requestAnimationFrame((ts) => this.renderFrame(ts));
    }

    start() {
      this.startTime = performance.now();
      requestAnimationFrame((ts) => this.renderFrame(ts));
    }
  }

  // -----------------------------
  // Background Music Controller
  // -----------------------------
  function setupMusic() {
    const bgm = document.getElementById("bgm");
    const musicBtn = document.getElementById("music-toggle");
    if (!bgm || !musicBtn) return;

    const TARGET_VOLUME = 0.55;
    let fadeTimer = null;

    function fadeInAudio() {
      clearInterval(fadeTimer);
      bgm.volume = 0;
      fadeTimer = setInterval(() => {
        if (bgm.paused) {
          clearInterval(fadeTimer);
          return;
        }
        bgm.volume = Math.min(TARGET_VOLUME, bgm.volume + 0.03);
        if (bgm.volume >= TARGET_VOLUME) clearInterval(fadeTimer);
      }, 60);
    }

    function syncButton() {
      const playing = !bgm.paused;
      musicBtn.textContent = playing ? "\u266a Pause Music" : "\u266a Play Music";
      musicBtn.setAttribute("aria-pressed", String(playing));
    }

    async function startMusic() {
      try {
        await bgm.play();
        fadeInAudio();
        syncButton();
      } catch (_) {
        syncButton();
      }
    }

    musicBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (bgm.paused) {
        startMusic();
      } else {
        clearInterval(fadeTimer);
        bgm.pause();
        syncButton();
      }
    });

    bgm.volume = TARGET_VOLUME;
    bgm.play().then(() => {
      fadeInAudio();
      syncButton();
    }).catch(() => {
      const unlock = () => {
        if (bgm.paused) startMusic();
      };
      window.addEventListener("pointerdown", unlock, { once: true });
      window.addEventListener("keydown", unlock, { once: true });
    });
  }

  // -----------------------------
  // Boot
  // -----------------------------
  const canvas = document.getElementById("canvas");
  const status = document.getElementById("status");
  const replayBtn = document.getElementById("replay-btn");

  requestAnimationFrame(() => {
    setTimeout(() => {
      const bouquet = new AnimatedBouquet(canvas);
      status.classList.add("hidden");
      bouquet.start();
      setupMusic();

      if (replayBtn) {
        replayBtn.addEventListener("click", () => bouquet.replay());
      }
    }, 30);
  });
})();
