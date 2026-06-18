# LODESTONE

Field Instrument 034, Green Shoe Studio / mbparks.com

A leading stone. Leave little wonders for people you love, and send them wandering.

LODESTONE is a private geocaching companion. One person sets a hunt by dropping stones
across the land, then hands it off. Another walks out and lets the stone lead them in.
No accounts, no network, no public listing. The hunt itself travels in the handoff.

## The two sides

- **Set (the bench).** Drop a stone where you stand using the device location, or type a
  spot you know. Name each one, set a difficulty and terrain, and leave a vein, which is a
  hint kept scrambled until a seeker is stuck. Optionally tuck a sign word in the cache.
- **Seek (the field).** A warm leading-stone compass that points you in and grows warmer as
  you close, with a quiet haptic cadence that quickens near the stone. Toggle to the map for
  an overworld view with cairn pins and your wanderer walking it. Reveal the vein when you
  need it, lift the stone to claim it, and watch your cabinet fill.

The seeker works with no signal once the hunt is in hand. The compass needs none at all. The
map needs its tiles packed first (see below).

## The map

The Seek screen toggles between the compass and a small slippy map built without any library.
Tiles are styled warm to match the world rather than reading like a road app. Stones show as
hard-pin cairns, lit when claimed, and your wanderer stands on your position and steps when you
move. Pan by dragging, zoom with the controls, and tap the target ring to recenter on yourself.

**Pack map for offline.** While you still have signal, this pulls the tiles covering the hunt
footprint at a few zoom levels into a dedicated cache so the map works in the woods. Tiles come
from OpenStreetMap, so keep hunts small and do not pack large areas repeatedly. The service
worker serves packed tiles cache-first and keeps them across app updates.

## The wanderers

The workshop holds your sprite, the little character that stands at the heart of the compass and
walks the map. Pick a curated starter, recolor it, or draw your own across two frames on a 16 by
16 grid so it steps as you move. Every sprite shares one constrained palette, so a shared
wanderer still looks at home anywhere. Share a wanderer by link, code, or QR.

## Handoff and transports

The canonical form of a hunt is JSON. Everything else is an encoding of it.

- **QR, link, or code.** The whole hunt is packed (gzip when the browser supports it, then
  base64url) behind the URL hash, so scanning the QR or opening the link loads it with no
  server. The handoff sheet shows a scannable QR and a print option for in-person handoff.
- **File.** Export and import a `.json`, which has no size ceiling and is the right path for
  large hunts, backups, and keeping hunts in a repo. This file holds exact coordinates in the
  clear, so it is the master copy, not the play copy.
- **One door.** The Load screen auto-detects a scanned code, a link, a code, or a file, and
  routes a hunt to the field and a wanderer to the workshop. A two character tag (H for hunt, S
  for sprite) does the routing. The Scan a code button opens the camera and reads a LODESTONE QR
  directly, ignoring any other codes it sees.

## Offline shell

This instrument ships as a small set of files rather than a single page, so it can run cold with
no signal: `index.html`, `sw.js`, the manifest, and two icons. The service worker caches the app
shell cache-first and the map tiles in their own cache. When you change the app, bump the `CACHE`
constant in `sw.js` so the new version reaches the field, and serve `sw.js` with a short cache
header so the CDN does not pin a stale worker.

## Not yet in this build (queued)

- Pinch to zoom on the map (the zoom controls cover it for now).

## Third party

- QR generation uses the QR Code Generator for JavaScript by Kazuhiko Arase, MIT license.
- QR scanning uses jsQR by Cosmo Wolfe, Apache-2.0 license.
- Both are inlined to keep the app single file and offline.
- Map tiles are from OpenStreetMap contributors, served under the OpenStreetMap tile usage
  policy.

## Conventions

- Single self-contained `index.html` for all app logic. No build step. No framework.
- No em dashes anywhere in prose or code.
- Dark bench skin by default, with a light field skin for daylight.

## License

GPL-3.0
