// kiln-gacha.js - 1200°C 柴窯升溫開盲盒與窯溫釉色實驗室
(function () {
  const POTS = [
    { id: "ash", name: "柴灰青瓷茶碗", shape: "bowl", color: "#78998b", desc: "寬口茶碗，灰綠釉面帶著柴灰落下的細緻流痕。", type: "手作茶器" },
    { id: "rust", name: "鐵鏽斑陶杯", shape: "mug", color: "#a95c3e", desc: "厚實直筒杯身點綴鐵鏽斑，握起來溫潤沉穩。", type: "日用陶杯" },
    { id: "amber", name: "琥珀流釉小壺", shape: "teapot", color: "#cc8a43", desc: "圓腹小茶壺，琥珀色釉沿著壺身自然流淌。", type: "柴燒茶壺" },
    { id: "ivory", name: "胚土米白點心盤", shape: "plate", color: "#d9c6a7", desc: "淺盤保留陶土原色，盛放小點心剛剛好。", type: "生活餐具" },
    { id: "cobalt", name: "釉藍對杯", shape: "pair", color: "#3c7795", desc: "一對深淺不同的茶杯，釉面映出窯火的光澤。", type: "成對茶杯" },
    { id: "charcoal", name: "窯變黑曜花器", shape: "vase", color: "#47423e", desc: "收口花器帶著煙燻火痕，插一枝綠葉就很有氣質。", type: "窯變花器" }
  ];

  const LAB_DATA = {
    "800": {
      title: "800°C 素燒階段",
      text: "去除陶土中殘餘水分並固定形狀。此時器物仍具吸水性、質地偏粉霧，適合用來彩繪或準備上釉。"
    },
    "1050": {
      title: "1050°C 低溫釉燒",
      text: "釉藥開始熔融並附著在表面，色彩活潑明亮，常見於裝飾性陶藝與彩繪作品。"
    },
    "1200": {
      title: "1200°C 高溫柴燒",
      text: "坯體完全瓷化、堅硬不滲水。柴火灰燼與熱流在器表留下獨一無二的自然火痕，這就是柴燒最迷人的地方！"
    }
  };

  const STORAGE_KEY = "wugu_kiln_collection_v1";
  let temp = 20;
  let heatTimer = null;
  let collected = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  const tempEl = document.getElementById("kiln-temp");
  const statusEl = document.getElementById("kiln-status");
  const barEl = document.getElementById("temp-bar");
  const heatBtn = document.getElementById("heat-btn");
  const openBtn = document.getElementById("open-kiln-btn");
  const countEl = document.getElementById("collection-count");
  const gridEl = document.getElementById("collection-grid");
  const gachaModal = document.getElementById("gacha-modal");
  const gachaBody = document.getElementById("gacha-modal-body");
  const labOutput = document.getElementById("lab-output");

  function renderPotArt(pot, locked = false) {
    const fill = locked ? "#cfc7bc" : `url(#glaze-${pot.id})`;
    const glaze = locked ? "#d8d0c6" : pot.color;
    const art = {
      bowl: `<path class="pot-body" d="M24 36 Q60 43 96 36 L86 69 Q81 81 60 82 Q39 81 34 69Z" fill="${fill}"/><ellipse cx="60" cy="37" rx="36" ry="8" fill="#efe4d1"/><ellipse cx="60" cy="38" rx="30" ry="5" fill="${glaze}"/><path class="glaze-line" d="M33 53 Q60 61 88 52"/>`,
      mug: `<path class="pot-body" d="M36 28 Q59 32 79 28 L77 73 Q58 81 39 73Z" fill="${fill}"/><path d="M78 39 C101 34 103 62 78 61" fill="none" stroke="${glaze}" stroke-width="8"/><ellipse cx="58" cy="29" rx="21" ry="6" fill="#efe4d1"/><ellipse cx="58" cy="30" rx="16" ry="3.5" fill="${glaze}"/><path class="glaze-line" d="M42 52 Q58 56 75 51"/>`,
      teapot: `<path d="M32 46 Q15 40 13 54 Q23 59 34 57" fill="${fill}" stroke="${glaze}" stroke-width="3"/><path d="M80 43 C105 31 108 72 82 68" fill="none" stroke="${glaze}" stroke-width="6"/><path class="pot-body" d="M34 42 Q34 29 60 29 Q86 29 86 45 L82 70 Q60 82 38 70Z" fill="${fill}"/><ellipse cx="60" cy="42" rx="26" ry="7" fill="#efe4d1"/><path d="M43 34 Q60 27 77 34 L73 39 Q60 35 47 39Z" fill="${glaze}"/><circle cx="60" cy="29" r="4" fill="${glaze}"/>`,
      plate: `<ellipse cx="60" cy="60" rx="43" ry="19" fill="${fill}"/><ellipse cx="60" cy="57" rx="35" ry="13" fill="#efe4d1"/><ellipse cx="60" cy="57" rx="27" ry="8" fill="${glaze}" opacity=".52"/><ellipse cx="60" cy="60" rx="42" ry="18" fill="none" stroke="${glaze}" stroke-width="3"/><path class="glaze-line" d="M27 61 Q60 73 93 61"/>`,
      pair: `<g transform="translate(-8 5) scale(.78)"><path class="pot-body" d="M36 28 Q59 32 79 28 L77 73 Q58 81 39 73Z" fill="${fill}"/><ellipse cx="58" cy="29" rx="21" ry="6" fill="#efe4d1"/><ellipse cx="58" cy="30" rx="16" ry="3.5" fill="${glaze}"/></g><g transform="translate(25 0) scale(.78)"><path class="pot-body" d="M36 28 Q59 32 79 28 L77 73 Q58 81 39 73Z" fill="${fill}"/><ellipse cx="58" cy="29" rx="21" ry="6" fill="#efe4d1"/><ellipse cx="58" cy="30" rx="16" ry="3.5" fill="${glaze}"/></g>`,
      vase: `<path class="pot-body" d="M47 22 L73 22 L73 36 Q73 41 82 51 Q89 61 82 75 Q60 86 38 75 Q31 61 38 51 Q47 41 47 36Z" fill="${fill}"/><ellipse cx="60" cy="23" rx="13" ry="5" fill="#efe4d1"/><ellipse cx="60" cy="24" rx="9" ry="2.5" fill="${glaze}"/><path class="glaze-line" d="M37 59 Q60 68 83 58"/><path d="M60 23 V9 M60 16 Q49 8 47 13 M60 17 Q71 7 76 11" fill="none" stroke="#77906f" stroke-width="2.5" stroke-linecap="round"/>`
    }[pot.shape];

    return `<svg class="pot-art${locked ? " is-locked" : ""}" viewBox="0 0 120 96" role="img" aria-label="${locked ? "尚未解鎖的陶器剪影" : pot.name}"><defs><linearGradient id="glaze-${pot.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".52"/><stop offset=".38" stop-color="${glaze}"/><stop offset="1" stop-color="#30251f" stop-opacity=".34"/></linearGradient></defs><ellipse cx="60" cy="84" rx="34" ry="5" fill="#3a2b20" opacity=".12"/>${art}${locked ? "<text x='60' y='59' text-anchor='middle' class='pot-question'>?</text>" : ""}</svg>`;
  }

  function renderCollection() {
    if (!gridEl || !countEl) return;
    countEl.textContent = String(collected.length);
    gridEl.innerHTML = POTS.map((pot) => {
      const unlocked = collected.includes(pot.id);
      return `
        <div class="pot-tile ${unlocked ? "unlocked" : "locked"}">
          <span class="pot-kind">${unlocked ? pot.type : "窯藏・未開"}</span>
          ${renderPotArt(pot, !unlocked)}
          <strong>${unlocked ? pot.name : "神秘陶器"}</strong>
          <small>${unlocked ? pot.desc : "升至 1200°C 開窯揭曉"}</small>
        </div>
      `;
    }).join("");
  }

  function updateKilnUI() {
    if (!tempEl || !barEl || !statusEl || !openBtn) return;
    tempEl.textContent = `${temp}°C`;
    const pct = Math.min(100, Math.round((temp / 1200) * 100));
    barEl.style.width = `${Math.max(2, pct)}%`;

    if (temp >= 1200) {
      statusEl.textContent = "已達出窯溫度！";
      openBtn.disabled = false;
    } else if (temp > 500) {
      statusEl.textContent = "窯火旺燒中…";
      openBtn.disabled = true;
    } else if (temp > 20) {
      statusEl.textContent = "預熱升溫中";
      openBtn.disabled = true;
    } else {
      statusEl.textContent = "待點火";
      openBtn.disabled = true;
    }
  }

  function addHeat(amount) {
    temp = Math.min(1200, temp + amount);
    updateKilnUI();
  }

  function startHolding() {
    if (heatTimer) clearInterval(heatTimer);
    addHeat(90);
    heatTimer = setInterval(() => {
      addHeat(110);
      if (temp >= 1200) {
        clearInterval(heatTimer);
        heatTimer = null;
      }
    }, 120);
  }

  function stopHolding() {
    if (heatTimer) {
      clearInterval(heatTimer);
      heatTimer = null;
    }
  }

  if (heatBtn) {
    heatBtn.addEventListener("pointerdown", startHolding);
    heatBtn.addEventListener("pointerup", stopHolding);
    heatBtn.addEventListener("pointerleave", stopHolding);
    heatBtn.addEventListener("click", () => addHeat(120));
  }

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      const pick = POTS[Math.floor(Math.random() * POTS.length)];
      if (!collected.includes(pick.id)) {
        collected.push(pick.id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(collected));
      }
      renderCollection();
      if (gachaBody && gachaModal) {
        gachaBody.innerHTML = `
          <div class="gacha-reveal">${renderPotArt(pick)}<span>${pick.type}</span></div>
          <h4>${pick.name}</h4>
          <p>${pick.desc}</p>
        `;
        gachaModal.hidden = false;
      }
      temp = 20;
      updateKilnUI();
    });
  }

  function renderLab(key) {
    if (!labOutput || !LAB_DATA[key]) return;
    const item = LAB_DATA[key];
    labOutput.innerHTML = `<strong>${item.title}</strong><p style="margin:0.4rem 0 0;">${item.text}</p>`;
  }

  document.querySelectorAll(".temp-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".temp-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderLab(btn.dataset.temp);
    });
  });

  // Subtle ember particles
  const canvas = document.getElementById("ember-canvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const particles = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 24; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2.2 + 0.8,
        vy: Math.random() * 0.45 + 0.2,
        a: Math.random() * 0.5 + 0.2
      });
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y -= p.vy;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 93, 67, ${p.a})`;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    tick();
  }

  updateKilnUI();
  renderCollection();
  renderLab("800");
})();
