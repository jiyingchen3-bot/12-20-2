// clay-guide.js - 六步一團土旅程、半日玩陶路線與新手常見問題
(function () {
  const GUIDE_DATA = {
    journey: `
      <div class="step-list">
        <div class="step-item"><strong>1. 選土與揉土</strong>揉出空氣，讓陶土在燒製時不易爆裂。</div>
        <div class="step-item"><strong>2. 捏塑或拉坯</strong>用手掌與指尖塑形，做出自己喜歡的杯盤輪廓。</div>
        <div class="step-item"><strong>3. 修坯與簽名</strong>等土稍微變硬後修整底部，刻上日期或名字。</div>
        <div class="step-item"><strong>4. 陰乾與素燒</strong>靜置陰乾後進行 800°C 素燒，固定器物結構。</div>
        <div class="step-item"><strong>5. 上釉</strong>依喜好浸泡或淋上釉藥，決定成品的顏色與質感。</div>
        <div class="step-item"><strong>6. 1200°C 高溫出窯</strong>歷經高溫蛻變後開窯，迎接獨一無二的陶器！</div>
      </div>
    `,
    route: `
      <div class="step-list">
        <div class="step-item"><strong>10:00 抵達五穀文化村</strong>先逛園區外觀與陶瓷工藝館，暖暖身。</div>
        <div class="step-item"><strong>10:30 DIY 玩陶體驗</strong>選擇手捏陶或手拉坯，親手做出生活器物。</div>
        <div class="step-item"><strong>12:00 歇腳吃風味點心</strong>品嚐客家米食、挑選在地特色伴手禮。</div>
        <div class="step-item"><strong>13:30 戶外散步與賞陶集章</strong>完成觀察清單，順遊苗栗公館周邊景點。</div>
      </div>
    `,
    faq: `
      <div>
        <div class="faq-item">
          <h4>完全沒做過陶藝也能參加嗎？</h4>
          <p>可以！現場都有老師帶領示範，從揉土到收邊都會一步步協助，手殘黨也能順利完成。</p>
        </div>
        <div class="faq-item">
          <h4>衣服會不會弄得很髒？</h4>
          <p>泥巴是水洗就能洗掉的天然陶土，建議穿著方便活動的衣物並捲起袖子即可。</p>
        </div>
        <div class="faq-item">
          <h4>做完的作品什麼時候可以拿到？</h4>
          <p>陶土需要陰乾與兩次燒製時間，無法當天帶走，完成後可選擇郵寄到家或再回來取件。</p>
        </div>
      </div>
    `
  };

  const container = document.getElementById("guide-content");
  function renderGuide(key) {
    if (!container || !GUIDE_DATA[key]) return;
    container.innerHTML = GUIDE_DATA[key];
  }

  document.querySelectorAll(".guide-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".guide-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGuide(btn.dataset.guide);
    });
  });

  renderGuide("journey");
})();
