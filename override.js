// This code runs in the page's own JS context (not the extension's sandbox)

// --- Override visibility properties ---
Object.defineProperty(document, 'visibilityState', {
  get: () => 'visible',
  configurable: true
});

Object.defineProperty(document, 'hidden', {
  get: () => false,
  configurable: true
});

Object.defineProperty(document, 'webkitHidden', {
  get: () => false,
  configurable: true
});

// --- Suppress blur/focus events ---
window.addEventListener('blur', (e) => {
  e.stopImmediatePropagation();
}, true);

window.addEventListener('focus', (e) => {
  e.stopImmediatePropagation();
}, true);

// --- Trigger a fake visibilitychange event ---
document.dispatchEvent(new Event('visibilitychange'));

console.log('[✅ Page Visibility overridden & blur/focus suppressed]');
