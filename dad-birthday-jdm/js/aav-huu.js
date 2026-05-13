/**
 * Аав & хүү — polished pixel scene: eased motion, slim figures, clean party hat, R34 silhouette.
 */
(function () {
  var canvas = document.getElementById("bondCanvas");
  if (!canvas) return;

  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var pauseBtn = document.getElementById("bondPause");

  function setStatic() {
    canvas.classList.add("bond-canvas--static");
    if (pauseBtn) pauseBtn.setAttribute("hidden", "true");
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setStatic();
  }

  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      setStatic();
    });
  }

  var W = 256;
  var H = 144;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(W * dpr);
  canvas.height = Math.floor(H * dpr);
  canvas.style.width = "min(96vw, 900px)";
  canvas.style.aspectRatio = W + " / " + H;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;

  var C = {
    sky0: "#070b14",
    sky1: "#121a2b",
    ground: "#161a22",
    stripe: "#232936",
    chair: "#4a3528",
    chairHi: "#7a5c36",
    dadShirt: "#1a3052",
    dadSkin: "#c9a882",
    kidShirt: "#1d4ed8",
    kidSkin: "#e7c9a8",
    car: "#8fa4bc",
    carHi: "#dce6f2",
    carLo: "#5a6578",
    carShadow: "#3d4654",
    glass: "#2a4a72",
    glassHi: "#7eb8ff",
    tire: "#0a0c10",
    rim: "#8b93a0",
    wing: "#0b1220",
    wingPost: "#1a2436",
    wingBlade: "#020617",
    headLamp: "#f8fafc",
    lampCore: "#38bdf8",
    tailGlow: "#ff2d2d",
    tailDeep: "#7f0d12",
    smoke: "rgba(190, 200, 220, 0.28)",
    heart: "#fb7185",
    heart2: "#f472b6",
    hatYellow: "#fde047",
    hatRed: "#e11d48",
    hatWhite: "#fefce8",
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function easeInOutCubic(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutCubic(t) {
    t = clamp(t, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function rect(x, y, rw, rh, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(rw), Math.ceil(rh));
  }

  function drawNight(t) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, C.sky0);
    g.addColorStop(0.55, C.sky1);
    g.addColorStop(1, "#0a0d14");
    rect(0, 0, W, H, g);
    var tw = (t * 0.012) % 6.283;
    for (var i = 0; i < 22; i++) {
      var sx = ((i * 53 + (t * 0.008) | 0) % (W + 6)) - 3;
      var sy = ((i * 29) % (H - 52)) | 0;
      var a = 0.12 + 0.08 * Math.sin(tw + i * 0.7);
      rect(sx, sy, 1, 1, "rgba(255,255,255," + a + ")");
    }
  }

  function drawDriftMarks() {
    var gy = H - 46;
    for (var d = 0; d < 9; d++) {
      var ox = d * 32 - 14;
      rect(ox, gy + 9, 20, 1, C.stripe);
      rect(ox + 5, gy + 15, 20, 1, C.stripe);
    }
  }

  function drawGround() {
    var gy = H - 46;
    rect(0, gy, W, 46, C.ground);
    drawDriftMarks();
  }

  /**
   * R34 BNR34 side — slimmer wedge, 4 rings, low wing, long hood, triple lamps.
   */
  function drawR34Mini(cx, cy, facing, bob) {
    bob = bob || 0;
    ctx.save();
    ctx.translate(cx, cy + bob);
    ctx.scale(facing, 1);

    function b(px, py, pw, ph, fill) {
      rect(px, py, pw, ph, fill);
    }

    var R = -48;

    b(R + 0, -5, 8, 6, C.carShadow);
    b(R + 1, -6, 7, 2, C.carLo);

    b(R + 1, -4, 2, 2, C.tailDeep);
    b(R + 4, -4, 2, 2, C.tailDeep);
    b(R + 1, -1, 2, 2, C.tailDeep);
    b(R + 4, -1, 2, 2, C.tailDeep);
    b(R + 1, -4, 1, 1, C.tailGlow);
    b(R + 2, -3, 1, 1, C.tailGlow);
    b(R + 4, -4, 1, 1, C.tailGlow);
    b(R + 5, -3, 1, 1, C.tailGlow);
    b(R + 1, -1, 1, 1, C.tailGlow);
    b(R + 2, -2, 1, 1, C.tailGlow);
    b(R + 4, -1, 1, 1, C.tailGlow);
    b(R + 5, -2, 1, 1, C.tailGlow);

    b(R + 7, -17, 2, 11, C.wingPost);
    b(R + 20, -17, 2, 11, C.wingPost);
    b(R + 5, -19, 20, 2, C.wing);
    b(R + 6, -20, 18, 2, C.wingBlade);

    b(R + 9, -9, 62, 7, C.car);
    b(R + 11, -11, 58, 2, C.carHi);
    b(R + 13, -13, 54, 2, C.carHi);
    b(R + 15, -15, 50, 2, C.carHi);
    b(R + 18, -16, 44, 2, C.carHi);
    b(R + 22, -15, 36, 2, C.carHi);

    b(R + 26, -8, 2, 4, C.carLo);
    b(R + 46, -8, 2, 4, C.carLo);

    b(R + 24, -10, 18, 4, C.glass);
    b(R + 26, -9, 5, 2, C.glassHi);
    b(R + 33, -9, 5, 2, C.glassHi);

    b(R + 40, -8, 34, 6, C.car);
    b(R + 42, -10, 30, 2, C.carHi);
    b(R + 44, -11, 26, 2, C.carHi);
    b(R + 46, -12, 22, 2, C.carHi);
    b(R + 48, -10, 6, 2, C.carLo);

    b(R + 72, -6, 12, 5, C.car);
    b(R + 74, -8, 8, 2, C.carLo);

    b(R + 73, -4, 3, 3, C.headLamp);
    b(R + 77, -4, 3, 3, C.headLamp);
    b(R + 81, -4, 3, 3, C.headLamp);
    b(R + 74, -3, 1, 1, C.lampCore);
    b(R + 78, -3, 1, 1, C.lampCore);
    b(R + 82, -3, 1, 1, C.lampCore);

    b(R + 86, -5, 2, 4, C.carLo);

    b(R + 12, 0, 10, 4, C.tire);
    b(R + 14, 1, 6, 2, C.rim);
    b(R + 48, 0, 10, 4, C.tire);
    b(R + 50, 1, 6, 2, C.rim);

    b(R + 9, 2, 64, 1, C.carLo);
    b(R + 20, 1, 40, 1, "#2a3140");

    ctx.restore();
  }

  function drawChair(x, y, flip) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    rect(-7, -17, 14, 15, C.chair);
    rect(-8, -19, 16, 3, C.chairHi);
    rect(-8, 0, 16, 3, C.chairHi);
    rect(-4, -23, 8, 7, C.chair);
    rect(-9, 1, 18, 2, C.chairHi);
    ctx.restore();
  }

  /** Slim dad + simple party hat (cone + pom + one red band + white brim). */
  function drawDad(cx, cy, lean) {
    lean = lean || 0;
    ctx.save();
    ctx.translate(cx + lean, cy);

    rect(-7, -5, 14, 4, C.dadShirt);
    rect(-8, -4, 6, 3, C.dadShirt);
    rect(2, -4, 6, 3, C.dadShirt);
    rect(-8, -1, 3, 7, C.dadShirt);
    rect(5, -1, 3, 7, C.dadShirt);
    rect(-9, 6, 4, 2, C.dadSkin);
    rect(5, 6, 4, 2, C.dadSkin);

    rect(-5, -19, 10, 14, C.dadShirt);
    rect(-9, -14, 3, 7, C.dadSkin);
    rect(6, -14, 3, 7, C.dadSkin);
    rect(-3, -21, 6, 3, C.dadSkin);

    rect(-4, -32, 8, 11, C.dadSkin);

    rect(-1, -44, 3, 2, C.hatWhite);
    rect(-2, -42, 5, 1, C.hatYellow);
    rect(-3, -41, 7, 1, C.hatYellow);
    rect(-4, -40, 9, 1, C.hatYellow);
    rect(-4, -39, 9, 1, C.hatRed);
    rect(-4, -38, 9, 1, C.hatWhite);
    rect(-3, -37, 7, 1, C.hatYellow);

    ctx.restore();
  }

  function drawKid(cx, cy, leanK, armT) {
    ctx.save();
    ctx.translate(cx + leanK, cy);
    rect(-4, -4, 8, 3, C.kidShirt);
    rect(-5, -3, 4, 2, C.kidShirt);
    rect(1, -3, 4, 2, C.kidShirt);
    rect(-5, -1, 3, 6, C.kidShirt);
    rect(2, -1, 3, 6, C.kidShirt);
    rect(-6, 5, 3, 2, C.kidSkin);
    rect(3, 5, 3, 2, C.kidSkin);
    rect(-3, -14, 6, 10, C.kidShirt);
    rect(-3, -22, 6, 8, C.kidSkin);
    var reach = armT > 0.08 ? 2 + easeOutCubic(armT) * 9 : 0;
    if (reach > 0.5) {
      rect(3, -18, reach, 2, C.kidSkin);
    } else {
      rect(-5, -12, 2, 5, C.kidSkin);
    }
    ctx.restore();
  }

  var hearts = [];
  function spawnHearts(x, y, n) {
    while (hearts.length > 48) hearts.shift();
    for (var i = 0; i < n; i++) {
      var ang = (i / Math.max(1, n)) * 6.283 + Math.random() * 0.4;
      hearts.push({
        x: x + Math.cos(ang) * 2,
        y: y + Math.sin(ang) * 2,
        vy: -0.35 - Math.random() * 0.35,
        vx: Math.cos(ang) * 0.22,
        life: 1,
        c: i % 2 ? C.heart : C.heart2,
      });
    }
  }

  function stepHearts() {
    for (var i = hearts.length - 1; i >= 0; i--) {
      var h = hearts[i];
      h.x += h.vx;
      h.y += h.vy;
      h.vy += 0.04;
      h.life -= 0.012;
      if (h.life <= 0) {
        hearts.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, h.life) * 0.95;
      rect(h.x, h.y, 2, 2, h.c);
      rect(h.x - 1, h.y + 2, 2, 2, h.c);
      ctx.globalAlpha = 1;
    }
  }

  var smokes = [];
  var lastPuff1 = 0;
  var lastPuff2 = 0;

  function puff(x, y, dx) {
    for (var k = 0; k < 2; k++) {
      smokes.push({
        x: x + k,
        y: y,
        vx: dx * 0.35,
        vy: -0.1 - Math.random() * 0.08,
        life: 0.65,
      });
    }
    while (smokes.length > 80) smokes.shift();
  }

  function stepSmoke() {
    for (var i = smokes.length - 1; i >= 0; i--) {
      var s = smokes[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.985;
      s.life -= 0.018;
      if (s.life <= 0) {
        smokes.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = s.life * 0.4;
      rect(s.x, s.y, 3, 2, C.smoke);
      ctx.globalAlpha = 1;
    }
  }

  var start = performance.now();
  var baseY = H - 18;
  var sitY = baseY - 2;
  var chairLx = 118;
  var chairRx = 138;
  var dadX = chairRx - 6;
  var kidX = chairLx + 6;

  var LOOP = 10200;
  var IDLE_END = 2000;
  var LEAN_END = 5200;
  var HOLD_END = 6400;
  var OUT_END = 9000;

  function sampleMotion(cycle) {
    var leanKid = 0;
    var leanDad = 0;
    var arm = 0;

    if (cycle < IDLE_END) {
      var idle = Math.sin(cycle * 0.004) * 0.35;
      leanKid = idle;
      leanDad = -idle * 0.4;
    } else if (cycle < LEAN_END) {
      var k = easeInOutCubic((cycle - IDLE_END) / (LEAN_END - IDLE_END));
      leanKid = k * 7.5;
      arm = k;
      leanDad = -k * 2.2;
    } else if (cycle < HOLD_END) {
      leanKid = 7.5;
      arm = 1;
      leanDad = -2.2;
    } else if (cycle < OUT_END) {
      var u = easeInOutCubic((cycle - HOLD_END) / (OUT_END - HOLD_END));
      leanKid = 7.5 * (1 - u);
      arm = 1 - u;
      leanDad = -2.2 * (1 - u);
    } else {
      var rest = (cycle - OUT_END) / (LOOP - OUT_END);
      leanKid = Math.sin(rest * 6.283) * 0.25;
    }
    return { leanKid: leanKid, leanDad: leanDad, arm: arm };
  }

  function frame(now) {
    var t = now - start;
    var cycle = t % LOOP;
    var bobGlobal = Math.sin(t * 0.0022) * 0.6;

    if (canvas.classList.contains("bond-canvas--static")) {
      drawNight(0);
      drawGround();
      drawR34Mini(52, baseY - 8, 1, 0);
      drawR34Mini(W - 52, baseY - 8, -1, 0);
      drawChair(chairLx, baseY, 1);
      drawChair(chairRx, baseY, -1);
      drawDad(dadX, sitY, -2);
      drawKid(kidX, sitY, 7.2, 1);
      return;
    }

    drawNight(now);
    drawGround();

    var u1 = (t * 0.028) % (W + 140);
    var car1x = u1 - 70;
    var u2 = (t * 0.024) % (W + 140);
    var car2x = W - u2 + 50;
    var b1 = Math.sin(t * 0.009 + car1x * 0.04) * 1.2;
    var b2 = Math.sin(t * 0.009 + car2x * 0.04 + 2) * 1.2;

    drawR34Mini(car1x, baseY - 8, 1, b1 + bobGlobal);
    if (now - lastPuff1 > 95) {
      lastPuff1 = now;
      puff(car1x - 44, baseY - 1, -1);
    }
    drawR34Mini(car2x, baseY - 8, -1, b2 + bobGlobal);
    if (now - lastPuff2 > 110) {
      lastPuff2 = now;
      puff(car2x + 44, baseY - 1, 1);
    }
    stepSmoke();

    drawChair(chairLx, baseY, 1);
    drawChair(chairRx, baseY, -1);

    var m = sampleMotion(cycle);
    var leanKid = m.leanKid;
    var leanDad = m.leanDad;
    var arm = m.arm;

    if (cycle > LEAN_END - 80 && cycle < HOLD_END + 120) {
      if (cycle % 140 < 20) {
        spawnHearts((kidX + dadX) / 2 + leanKid * 0.5, sitY - 34, 1);
      }
    }

    drawDad(dadX, sitY, leanDad);
    drawKid(kidX, sitY, leanKid, arm);
    stepHearts();

    if (!canvas.classList.contains("bond-canvas--static")) {
      requestAnimationFrame(frame);
    }
  }

  if (canvas.classList.contains("bond-canvas--static")) {
    frame(performance.now());
  } else {
    requestAnimationFrame(frame);
  }
})();
