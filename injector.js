(function () {
  const script = document.createElement('script');
  script.src = chrome.runtime.getURL('override.js');
  script.type = 'text/javascript';
  script.onload = function () {
    this.remove(); // clean up
  };
  (document.head || document.documentElement).appendChild(script);
})();
