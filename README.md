# Measure & Share 

## Run
Needs Node 20.9 or newer.

    npm install
    npm run typecheck
    npm test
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
AI segmentation (model, ONNX Runtime Web, Web Worker, training scripts), left/right comparison,
uncertainty estimates, camera-release tests. The outline is traced by hand.

## Calibration check
Print public/marker.svg at 100% and confirm the black square is 100 mm. Lay it flat beside a ruler, photograph from above, then tap two ruler marks 200 mm apart. Repeat at several angles and record the error. Accuracy is not yet validated.
