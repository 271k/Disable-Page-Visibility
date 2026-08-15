(function () {
  'use strict';

  // Keep the Page Visibility API in its foreground state. Define the
  // properties on the document instance so this works across browser engines
  // without modifying Document.prototype for every document in the realm.
  const visibilityValues = {
    visibilityState: 'visible',
    hidden: false,
    webkitVisibilityState: 'visible',
    webkitHidden: false
  };

  for (const [property, value] of Object.entries(visibilityValues)) {
    try {
      Object.defineProperty(document, property, {
        configurable: true,
        enumerable: true,
        get: () => value
      });
    } catch (_error) {
      // A browser may expose a non-configurable implementation. One failed
      // legacy property must not prevent the remaining protection from loading.
    }
  }

  // hasFocus() is commonly used as a fallback for document.hidden.
  try {
    Object.defineProperty(document, 'hasFocus', {
      configurable: true,
      value: () => true
    });
  } catch (_error) {
    // Leave the native method intact if the browser does not allow overriding.
  }

  // The browser still emits the native event even when the values above are
  // overridden. Stop it before page listeners can use its timing as a signal.
  const suppressVisibilityEvent = (event) => event.stopImmediatePropagation();
  document.addEventListener('visibilitychange', suppressVisibilityEvent, true);
  document.addEventListener('webkitvisibilitychange', suppressVisibilityEvent, true);

  // Only hide a real browser-window blur. The previous implementation stopped
  // every blur/focus event during capture, including events from input,
  // textarea and contenteditable elements. That broke editors such as Gmail
  // and typing applications such as Monkeytype.
  window.addEventListener('blur', (event) => {
    if (event.target === window) {
      event.stopImmediatePropagation();
    }
  }, true);

  // Do not suppress focus events. Web applications use them to restore text
  // selection, caret rendering and keyboard state after returning to a tab.
})();
