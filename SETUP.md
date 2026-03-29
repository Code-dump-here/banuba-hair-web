# Banuba Hair Color — Web Setup

## REQUIRED: Copy WASM/Data files into public/

The @banuba/webar package needs binary runtime files served from /public.

1. Clone Banuba's sample repo:
   git clone https://github.com/Banuba/banuba-sdk-react-sample

2. Copy the contents of its `public/` folder into THIS project's `public/` folder.
   These include files like:
   - BanubaClientToken.js (not needed — token is in App.js)
   - effects/  (contains hair_color_change effect)
   - wasm files (.wasm, .data)

3. Then run:
   npm start

## Notes

- The `hair_color_change` effect name must match the folder name inside public/effects/
- Color buttons call `setHairColor(r, g, b, a)` — adjust method name if Banuba's
  effect uses a different JS binding (check their effect's js/index.js)
- Works in desktop Chrome/Firefox and mobile browsers on the same WiFi
  (use your PC's local IP, e.g. http://192.168.x.x:3000)
