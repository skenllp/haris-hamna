// ===== COUNTDOWN TIMER =====
(function() {
  'use strict';

  // Wedding Ceremony starts Sunday 17 January 2027, 11:00 AM IST (UTC+05:30).
  // The explicit offset pins this to one absolute instant, so every visitor —
  // whatever their device time zone — counts down to the same moment.
  const WEDDING_DATE = new Date('2027-01-17T11:00:00+05:30').getTime();

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function updateCountdown() {
    const diff = WEDDING_DATE - Date.now();

    if (diff <= 0) {
      setCountdownValue('cd-days', '00');
      setCountdownValue('cd-hours', '00');
      setCountdownValue('cd-minutes', '00');
      setCountdownValue('cd-seconds', '00');
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    setCountdownValue('cd-days', pad(days));
    setCountdownValue('cd-hours', pad(hours));
    setCountdownValue('cd-minutes', pad(minutes));
    setCountdownValue('cd-seconds', pad(seconds));
  }

  function setCountdownValue(id, newVal) {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.textContent !== newVal) {
      el.classList.add('flip');
      setTimeout(() => el.classList.remove('flip'), 300);
      el.textContent = newVal;
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Catch up immediately when a phone wakes / the tab becomes visible again
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateCountdown();
  });
})();
