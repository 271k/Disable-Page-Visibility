# Disable Page Visibility

## Overview

Disable Page Visibility is a lightweight browser extension that prevents websites from detecting when you switch tabs or minimize your window. It overrides the Page Visibility API and suppresses browser-window blur events to:

- Keep videos and audio playing in the background
- Reduce tab visibility tracking
- Prevent unwanted page behavior when the tab is not active
- Preserve normal input, editor, selection, and caret behavior

Only a browser-window `blur` is suppressed. Focus and blur events belonging to form controls and editable elements are left untouched, so web applications can continue to manage typing and selection normally.

## Installation

### Chrome / Edge (Developer Mode)

1. Download or clone this repository.
2. Open Chrome/Edge and go to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extension folder.

### Firefox (Temporary Add-on)

1. Open Firefox and go to `about:debugging`.
2. Click **This Firefox** -> **Load Temporary Add-on**.
3. Select `manifest.json` from the extension folder.

> Temporary extensions disappear when you close Firefox. To make it permanent, submit to the Firefox Add-ons store.

## File Structure

```text
/extension-folder
|-- manifest.json
|-- injector.js
`-- override.js
```
