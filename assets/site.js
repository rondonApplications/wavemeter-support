'use strict';

// Appearance is the only browser preference stored. It never leaves this browser.
// All help/privacy content and native FAQ disclosures work without JavaScript.
(() => {
  const preferenceKey = 'wavemeter-support-appearance';
  const choices = ['system', 'light', 'dark'];
  const control = document.querySelector('[data-appearance]');
  const scheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  try {
    const saved = window.localStorage.getItem(preferenceKey);
    if (choices.includes(saved)) preference = saved;
  } catch {
    // Some local-file/private-browsing environments do not allow storage.
  }
  const apply = () => {
    document.documentElement.dataset.theme = preference === 'system'
      ? (scheme.matches ? 'dark' : 'light')
      : preference;
    if (control) control.value = preference;
  };
  apply();
  if (control) {
    control.disabled = false;
    control.addEventListener('change', () => {
      if (!choices.includes(control.value)) return;
      preference = control.value;
      try {
        window.localStorage.setItem(preferenceKey, preference);
      } catch {
        // The current page can still change appearance without persisting it.
      }
      apply();
    });
  }
  scheme.addEventListener('change', apply);
})();
