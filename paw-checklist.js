// paw-checklist.js - 賞陶觀察清單與器物文字紀錄
(() => {
  'use strict';
  const CHECK_KEY = 'wugu_observation_checklist_v1';
  const safeRead = () => {
    try { return JSON.parse(localStorage.getItem(CHECK_KEY) || '{}') || {}; }
    catch { return {}; }
  };
  let state = safeRead();
  const checkboxes = [...document.querySelectorAll('#observation-list input[type="checkbox"]')];
  const answer = document.getElementById('pottery-observation');
  const answerCount = document.getElementById('observation-answer-count');
  const progressText = document.getElementById('check-progress-text');
  const progressBar = document.getElementById('check-progress-bar');
  const resetBtn = document.getElementById('reset-checklist-btn');
  const badgeModal = document.getElementById('badge-modal');

  const save = () => {
    try { localStorage.setItem(CHECK_KEY, JSON.stringify(state)); }
    catch { /* The checklist still works for this visit if storage is unavailable. */ }
  };
  const answerIsValid = () => Boolean(answer && answer.value.trim().length >= 20);

  function updateChecklist(showBadge = false) {
    let checked = 0;
    checkboxes.forEach((box) => {
      box.checked = Boolean(state[box.dataset.key]);
      if (box.checked) checked += 1;
    });
    if (answer) { const savedAnswer = typeof state.observationText === 'string' ? state.observationText : ''; if (answer.value !== savedAnswer) answer.value = savedAnswer; }
    const length = answer ? answer.value.trim().length : 0;
    if (answerCount) answerCount.textContent = `${answer ? answer.value.length : 0} / 500`;
    const answerDone = answerIsValid();
    const done = checked + (answerDone ? 1 : 0);
    const total = checkboxes.length + 1;
    const complete = checked === checkboxes.length && answerDone;
    if (progressText) progressText.textContent = `${done} / ${total}`;
    if (progressBar) {
      progressBar.style.width = `${Math.round((done / total) * 100)}%`;
      progressBar.setAttribute('role', 'progressbar');
      progressBar.setAttribute('aria-valuemin', '0');
      progressBar.setAttribute('aria-valuemax', String(total));
      progressBar.setAttribute('aria-valuenow', String(done));
    }
    if (answer) answer.setCustomValidity(length > 0 && !answerDone ? '請至少輸入 20 個字，完成器物觀察紀錄。' : '');
    if (showBadge && complete && !state.badgeShown && badgeModal) {
      badgeModal.hidden = false;
      state.badgeShown = true;
      save();
    }
    return complete;
  }

  checkboxes.forEach((box) => box.addEventListener('change', () => {
    state[box.dataset.key] = box.checked;
    save();
    updateChecklist(true);
  }));

  answer?.addEventListener('input', () => {
    state.observationText = answer.value;
    save();
    updateChecklist(true);
  });

  resetBtn?.addEventListener('click', () => {
    state = {};
    try { localStorage.removeItem(CHECK_KEY); } catch { /* ignore */ }
    updateChecklist(false);
    if (answer) answer.focus();
  });

  updateChecklist(false);
})();
