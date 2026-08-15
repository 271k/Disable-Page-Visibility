(function () {
  'use strict';

  const script = document.createElement('script');
  script.src = chrome.runtime.getURL('override.js');
  script.async = false;

  const cleanUp = () => script.remove();
  script.addEventListener('load', cleanUp, { once: true });
  script.addEventListener('error', cleanUp, { once: true });

  // documentElement exists at document_start and works before <head> is parsed.
  document.documentElement.appendChild(script);
})();
