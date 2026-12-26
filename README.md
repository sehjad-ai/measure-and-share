# Measure & Share (Stage 1)

## Run
Needs Node 20.9 or newer.

    npm install
    npm run typecheck
    npm run dev        # http://localhost:3000
    npm run build      # static site in out/

Phone testing needs HTTPS for the camera: `npm run dev:https -- -H <your-computer-LAN-IP>`, then open
`https://<that-IP>:3000` and accept the certificate warning. If buttons do nothing on the phone,
add the IP to `allowedDevOrigins` in `next.config.ts`.

Set `NEXT_TELEMETRY_DISABLED=1` to turn off Next.js build telemetry.
Commit the generated package-lock.json to lock versions.

## Manual tests
1. Home: only Foot is available; Start opens Capture.
2. Allow the camera, capture: Calibration shows the photo and the camera light goes off.
3. Deny the camera: an error appears and gallery still works.
4. Leave Capture while the camera is live: the camera light goes off.
5. Choose a non-image file: an error appears.
6. Share > Clear, then open Calibration: no photo.
7. Check at 360 px and desktop widths, and with keyboard only.

## Not built yet
Calibration and marker, OpenCV.js, segmentation, ONNX, Web Worker, geometry, mask correction,
WhatsApp and clipboard sharing, PWA, training scripts, automated tests.
