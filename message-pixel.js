/**
 * Pixel intro: R32, kid exits, jump, confetti bomb, then Mongolian headline (DOM overlay).
 */
(function () {
  var wrap = document.querySelector(".message-stage-wrap");
  var canvas = document.getElementById("birthdayPixels");
  var skipBtn = document.getElementById("skipPixelIntro");
  var overlayText = document.getElementById("pixelMongolText");
  var mainEl = document.getElementById("main");

  function setReady() {
    var b = document.body;
    if (!b) return;
    b.classList.remove("message-pending");
    b.classList.add("message-ready");
  }

  function finish() {
    if (wrap) wrap.classList.add("message-stage--done");
    if (skipBtn) skipBtn.setAttribute("hidden", "true");
    if (overlayText) overlayText.setAttribute("hidden", "true");
    if (mainEl) mainEl.removeAttribute("aria-hidden");
    setReady();
  }

  if (!wrap || !canvas) {
    setReady();
    if (mainEl) mainEl.removeAttribute("aria-hidden");
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    finish();
    return;
  }

  var ctx = canvas.getContext("2d");
  if (!ctx) {
    finish();
    return;
  }

  var W = 200;
  var H = 112;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(W * dpr);
  canvas.height = Math.floor(H * dpr);
  canvas.style.width = "min(96vw, 720px)";
  canvas.style.aspectRatio = W + " / " + H;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;

  var C = {
    sky0: "#0a1628",
    sky1: "#1a2740",
    ground: "#1e2229",
    line: "#2a3140",
    car: "#b8c0ce",
    carHi: "#e8ecf4",
    carLo: "#7a8494",
    glass: "#4a6fa8",
    glassHi: "#8ab4ff",
    tail: "#e63946",
    tire: "#14161a",
    rim: "#5c6370",
    doorIn: "#0f1318",
    skin: "#d4a574",
    shirt: "#2563eb",
    pants: "#1e3a8a",
    shoe: "#111827",
    conf: ["#f472b6", "#22d3ee", "#fbbf24", "#a78bfa", "#4ade80", "#fb7185", "#38bdf8", "#f9a8d4"],
  };

  function rect(x, y, rw, rh, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(rw), Math.ceil(rh));
  }

  function drawGround() {
    var gh = 40;
    var gy = H - gh;
    var grd = ctx.createLinearGradient(0, gy, 0, H);
    grd.addColorStop(0, C.ground);
    grd.addColorStop(1, "#12151c");
    rect(0, gy, W, gh, grd);
    for (var i = 0; i < W; i += 7) {
      rect(i, gy + gh - 3, 4, 1, C.line);
    }
  }

  function drawSky(t) {
    var grd = ctx.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, C.sky0);
    grd.addColorStop(0.55, C.sky1);
    grd.addColorStop(1, "#0d1218");
    rect(0, 0, W, H, grd);
    for (var s = 0; s < 20; s++) {
      var sx = ((s * 73 + 17) % W) | 0;
      var sy = ((s * 31) % (H - 48)) | 0;
      var tw = 1 + 0.03 * Math.sin(t * 0.003 + s);
      rect(sx, sy, tw, tw, "rgba(255,255,255,0.28)");
    }
  }

  function drawR32(baseX, baseY, doorOpen, bob) {
    var x = baseX;
    var y = baseY + bob;
    var doorW = 14 + doorOpen * 11;
    var bodyW = 62;
    var h = 18;
    rect(x, y, bodyW, h, C.car);
    rect(x + 2, y + 2, bodyW - 4, 5, C.carHi);
    rect(x + 8, y + 7, 16, 6, C.glass);
    rect(x + 9, y + 8, 5, 4, C.glassHi);
    rect(x + 18, y + 8, 5, 4, C.glassHi);
    rect(x + 42, y + 7, 10, 5, C.tail);
    rect(x + bodyW - 2, y + 10, 2, 4, C.carLo);
    rect(x + 24, y + 2, 18, 3, C.carLo);
    rect(x + 22, y + 1, 22, 2, C.carHi);
    if (doorOpen > 0.05) {
      rect(x + 28, y + 7, doorW, 10, C.doorIn);
      rect(x + 30, y + 9, 2, 2, "#4b5563");
    } else {
      rect(x + 28, y + 7, 14, 10, C.car);
      rect(x + 30, y + 9, 10, 6, C.glass);
    }
    var wx0 = x + 10;
    var wx1 = x + 44;
    rect(wx0, y + h - 1, 10, 5, C.tire);
    rect(wx1, y + h - 1, 10, 5, C.tire);
    rect(wx0 + 1, y + h, 8, 2, C.rim);
    rect(wx1 + 1, y + h, 8, 2, C.rim);
    rect(x + bodyW, y + 12, 4, 4, C.carLo);
    rect(x + bodyW + 1, y + 10, 2, 2, C.tail);
  }

  function drawKid(kx, ky, squash) {
    var sx = squash > 1 ? 1 / squash : squash < 1 ? squash : 1;
    var sy = squash > 1 ? squash : squash < 1 ? 1 / squash : 1;
    ctx.save();
    ctx.translate(kx, ky);
    ctx.scale(sx, sy);
    rect(-3, -14, 6, 6, C.shirt);
    rect(-3, -8, 6, 5, C.pants);
    rect(-4, -18, 8, 5, C.skin);
    rect(-2, -20, 4, 2, "#1f2937");
    rect(-4, -3, 3, 2, C.shoe);
    rect(1, -3, 3, 2, C.shoe);
    ctx.restore();
  }

  var particles = [];
  function spawnConfetti(x, y, n) {
    n = n || 110;
    for (var i = 0; i < n; i++) {
      particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 4.2,
        vy: -Math.random() * 4.2 - 0.6,
        ay: 0.11,
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.45,
        c: C.conf[(Math.random() * C.conf.length) | 0],
        life: 1,
      });
    }
  }

  function stepConfetti() {
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.ay;
      p.rot += p.vr;
      p.life -= 0.012;
      if (p.life <= 0 || p.y > H + 10) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      rect(-2, -3, 4, 6, p.c);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  var start = performance.now();
  var skipped = false;
  var done = false;
  var burstFired = false;

  function phase(ms) {
    if (skipped) return "DONE";
    if (ms < 800) return "IDLE";
    if (ms < 2300) return "DOOR";
    if (ms < 4000) return "WALK";
    if (ms < 5000) return "JUMP";
    if (ms < 6200) return "CONF";
    if (ms < 8200) return "TEXT";
    return "DONE";
  }

  function frame(now) {
    if (done) return;
    var ms = now - start;
    var ph = phase(ms);

    if (ph === "DONE") {
      done = true;
      finish();
      return;
    }

    drawSky(now);
    drawGround();

    var bob = Math.sin(now * 0.006) * 0.55;
    var carX = 18;
    var carY = H - 58;

    var doorT = 0;
    if (ph === "IDLE") doorT = 0;
    else if (ph === "DOOR") doorT = Math.min(1, (ms - 800) / 1500);
    else doorT = 1;

    drawR32(carX, carY, doorT, bob);

    var kidX = carX + 34;
    var kidY = carY + 12;
    var squash = 1;

    if (ph === "WALK") {
      var wt = (ms - 2300) / 1700;
      kidX = carX + 32 + wt * 42;
      kidY = carY + 12 + Math.sin(wt * 16) * 1.1;
      drawKid(kidX, kidY, 1);
    } else if (ph === "JUMP") {
      var jt = (ms - 4000) / 1000;
      var jh = Math.sin(jt * Math.PI) * 24;
      kidX = carX + 74;
      kidY = carY + 12 - jh;
      squash = 1 + Math.sin(jt * Math.PI) * 0.28 * (jt < 0.5 ? 1 : -0.55);
      drawKid(kidX, kidY, squash);
    } else if (ph === "CONF" || ph === "TEXT") {
      kidX = carX + 74;
      kidY = carY + 12;
      drawKid(kidX, kidY, 1);
      if (ph === "CONF") {
        if (!burstFired) {
          burstFired = true;
          spawnConfetti(kidX, kidY - 14, 130);
        }
        stepConfetti();
      } else {
        stepConfetti();
      }
    }

    if (ph === "TEXT") {
      if (overlayText && ms > 6200) overlayText.removeAttribute("hidden");
    } else if (overlayText) {
      overlayText.setAttribute("hidden", "true");
    }

    requestAnimationFrame(frame);
  }

  if (skipBtn) {
    skipBtn.addEventListener("click", function () {
      skipped = true;
    });
  }

  requestAnimationFrame(frame);
})();
