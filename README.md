# Cat Cursor v2

A free interactive pet playground and unpacked Chrome Manifest V3 extension. No build step or server-side dependencies.

## Run the playground

Serve this directory over HTTP (for example, `python3 -m http.server 8000`), then open `http://localhost:8000`. Browsers require HTTP for ES module imports; opening `index.html` with `file://` will not load the playground scripts.

## Install the extension

Download `extension/cat-cursor-extension.zip` from the playground and unzip it, or use the included `extension/` directory directly. Open `chrome://extensions`, turn on **Developer mode**, choose **Load unpacked**, and select the folder containing `manifest.json`. Use the popup to change the pet, count, size, or active status. Chrome does not allow content scripts on its own internal pages, including `chrome://extensions`.

## Verify

Run `node test_catcursor.mjs` from this directory. The tests use Node's built-in modules plus the system `unzip` command; there are no npm dependencies.

Pet photo previews are client-side only and not persisted. The $4.99 Pro purchase is a preview, not a live Stripe checkout.

## Browser smoke check (optional)

Serve this directory on port 8001, install Playwright separately (`npm install --no-save playwright`), then run `node test_browser.mjs`. It checks 1440×900 and 375×844 layouts, laser runtime stability, pet controls, custom photo upload, and extension download. Override `CATCURSOR_URL` or `CHROME_PATH` if needed.
