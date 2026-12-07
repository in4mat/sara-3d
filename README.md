# Sara 3D · Księżniczka Ixa

Interaktywna, baśniowa strona 3D w przeglądarce (**PL / EN**) z płynną kamerą prowadzoną po krzywej `CatmullRomCurve3`, jednoczęściowym modelem 3D 4K PBR oraz prywatnym, zgodnym z RODO licznikiem odwiedzin **✦ Wędrowcy** na Cloudflare Pages Functions + KV.

🔗 **Live:** <https://sara-3d.pages.dev> · 🇬🇧 [English README](README.en.md)

---

## Najważniejsze cechy

- **3D WebGL2 bez migotania (`React Three Fiber` + `Three.js`):** natywne wygładzanie krawędzi `WebGL2 MSAA` zamiast ciężkiego postprocessingu (`EffectComposer`), zero ostrzeżeń `glBlitFramebuffer` podczas scrollowania.
- **Jedwabista choreografia kamery (`THREE.CatmullRomCurve3`):** jeden płynny łuk C² prowadzący od pełnej sylwetki przez rozdziały opowieści aż po poziomą galerię projektów.
- **Jednoczęściowy model 4K PBR (`web/public/models/me.glb`):** 180 000 ścian, 8-widokowy PBR `4096×4096` z projekcją twarzy 4K i kompresją JPEG-92 (~7.9 MB).
- **Dwujęzyczna treść (PL / EN) i baśniowa kronika kulis:** przełącznik języka + dwuwarstwowa opowieść *„Wyprawa przez Krainę Zer i Jedynek”* w sekcji projektów.
- **Licznik `✦ Wędrowcy` (`Cloudflare Pages Functions` + `KV`):** 24-godzinna deduplikacja po jednorazowym skrócie `SHA-256` (zero zapisywanych adresów IP), odporna na F5 i rozróżniająca urządzenia za wspólnym NAT-em (`functions/api/visits.ts`).
- **Zielone CI:** automatyczna weryfikacja `tsc`, `eslint` i `vite build` w [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Uruchomienie lokalne

```bash
cd web
npm install
npm run dev      # http://localhost:5173
npm run typecheck
npm run lint
npm run build    # -> web/dist
```

## Wdrożenie (Cloudflare Pages)

```bash
cd web && npm run build && cd ..
npx wrangler pages deploy web/dist --project-name sara-3d --branch main
```

## Struktura projektu

```text
sara-3d/
├── functions/api/visits.ts      # Cloudflare Pages Function (KV counter, 24h SHA-256 dedup)
├── wrangler.jsonc               # Konfiguracja Cloudflare Pages + binding KV
├── .github/workflows/ci.yml     # CI: typecheck + lint + build
├── LICENSE                      # MIT (kod źródłowy) z zachowaniem historii autorów
├── NOTICE                       # Pochodzenie źródeł i rozdzielenie praw do treści osobistych
└── web/
    ├── public/models/me.glb     # Model 3D 4K PBR
    └── src/
        ├── App.tsx              # Układ główny, Hero PL/EN, sterowanie scrollem
        ├── scene/Scene.tsx      # Scena Three.js, oświetlenie, krzywa CatmullRomCurve3
        ├── ui/                  # Resume, Works, TravelersBadge, LoadingScreen, NoiseOverlay
        ├── data/                # Dane galerii i punktów skupienia kamery
        └── content/works/       # Artykuły Markdown (PL / EN)
```

## Pochodzenie i licencja

- **Szablon bazowy:** adaptacja kodu open-source [`dayinji/sen-3d-resume`](https://github.com/dayinji/sen-3d-resume) (Sen Zheng / SEN, licencja MIT na kod). Wszystkie prywatne zasoby autora szablonu zostały usunięte i zastąpione własnymi.
- **Kod źródłowy:** licencja **MIT** — szczegóły w [`LICENSE`](LICENSE).
- **Treści osobiste i model 3D:** `© 2026 „Tator” a.k.a. in4mat`, wszelkie prawa zastrzeżone (**wyłączone z MIT**) — szczegóły w [`NOTICE`](NOTICE).

---

*Idea · Design · Struggling · Decisions · Implementation — inspired, crafted & powered by **„Tator” a.k.a. in4mat** ✨*
