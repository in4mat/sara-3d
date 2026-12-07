# Sara 3D · Princess Ixa

An interactive, bilingual (**PL / EN**) fairytale 3D web showcase built with React Three Fiber, featuring a silky `CatmullRomCurve3` scroll-driven camera, a single-mesh 4K PBR character model, and a privacy-first **✦ Travelers** visit counter powered by Cloudflare Pages Functions + KV.

🔗 **Live:** <https://sara-3d.pages.dev> · 🇵🇱 [Polski README](README.md)

---

## Highlights

- **Flicker-Free WebGL2 (`React Three Fiber` + `Three.js`):** native `WebGL2 MSAA` antialiasing instead of heavy post-processing (`EffectComposer`), eliminating `glBlitFramebuffer` scroll warnings and trimming ~160 KB of JS.
- **Single-Arc Camera Choreography (`THREE.CatmullRomCurve3`):** one continuous C² centripetal spline gliding from full-length hero to close-up story anchors and into the horizontal works gallery.
- **Seamless 4K PBR Character (`web/public/models/me.glb`):** 180k-face single watertight mesh with 8-view `4096×4096` PBR albedo, landmark-aligned 4K studio face projection, and JPEG-92 compression (~7.9 MB).
- **Bilingual Fairytale Chronicle (PL / EN):** includes the two-layer making-of story *“Quest through the Realm of Zeros and Ones”* readable both as a fairytale and as a technical engineering log.
- **Privacy-First `✦ Travelers` Counter (`Cloudflare Pages Functions` + `KV`):** 24-hour deduplication via ephemeral salted `SHA-256` hash (`functions/api/visits.ts`) — zero raw IP addresses stored, immune to F5 refresh spam, and distinguishes devices behind the same NAT.
- **Automated CI:** TypeScript, ESLint, and Vite production build checks in [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Local Development

```bash
cd web
npm install
npm run dev      # http://localhost:5173
npm run typecheck
npm run lint
npm run build    # -> web/dist
```

## Deployment (Cloudflare Pages)

```bash
cd web && npm run build && cd ..
npx wrangler pages deploy web/dist --project-name sara-3d --branch main
```

## Provenance & License

- **Upstream Template:** adapted from [`dayinji/sen-3d-resume`](https://github.com/dayinji/sen-3d-resume) by Sen Zheng (SEN) under the MIT License (source code only). All upstream personal assets have been removed and replaced.
- **Source Code:** **MIT License** — see [`LICENSE`](LICENSE).
- **Personal Content & 3D Model:** `© 2026 “Tator” a.k.a. in4mat`, all rights reserved (**not covered by MIT**) — see [`NOTICE`](NOTICE).

---

*Idea · Design · Struggling · Decisions · Implementation — inspired, crafted & powered by **“Tator” a.k.a. in4mat** ✨*
