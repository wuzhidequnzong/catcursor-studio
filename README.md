# Cat Cursor. / TryCatCursor v2

A zero-dependency static playground with nine original Canvas sticker pets, a real PNG-backed Windows CUR generator, a standalone website widget, and a Manifest V3 Chrome extension. No accounts, uploads or server-side dependencies.

## Run

Serve this directory over HTTP, for example `python3 -m http.server 8000`, and visit the root URL. No build step is required. Run `node test_catcursor_v2.mjs` for unit/integration checks. Run `node browser_test.mjs` after `npm install --no-save playwright` for Chromium verification (a running HTTP server on port 8000 is expected).

## Embed

`<script async src="https://wuzhidequnzong.github.io/catcursor-studio/widget.js" data-pet="tabby" data-toy="pointer" data-size="md"></script>`

Accepted pets: tabby, midnight, tuxedo, calico, siamese, corgi, capybara, pixel, paw. Toys: pointer, laser, yarn. Sizes: sm, md, lg. `data-sound="on"` opts into sound (default: muted). The illustration and interactive engine are embedded directly in `widget.js`.

## Deploy

Upload root files unchanged to GitHub Pages; ensure `widget.js` and `extension/cat-cursor-extension.zip` are at the documented URLs. For GeFeiSites, paste `gefeisites/tool.html` into `site_tool_put`, include `gefeisites/tool.css` and `gefeisites/tool.js` on the page. Change the ancestor `data-default-pet` and `data-default-panel` for SEO pages. The snippet includes these CSS/JS files via relative paths; replace paths with your hosted asset paths as needed. Do not include `index.html` wrapper.

Windows cursor installation: Settings → Bluetooth & devices → Mouse → Additional mouse settings → Pointers → Browse. To install the Chrome extension, unzip `extension/cat-cursor-extension.zip`, enable Developer mode in `chrome://extensions`, then Load unpacked and select the extracted folder. Chrome does not allow content scripts on internal browser pages.
