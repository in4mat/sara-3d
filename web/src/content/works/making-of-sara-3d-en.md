---
title: Quest through the Realm of Zeros and Ones
banner: /works/cover-quest.svg
tags: [React Three Fiber, Hunyuan3D-2.1, 4K PBR, Cloudflare Pages, KV]
---

Once upon a time — on a quiet evening when the idea of a birthday gift for **Sara (Princess Ixa)** first sparked — we stepped up to a **shimmering violet mirror portal** straight out of *Equestria Girls* and ventured deep into the **Realm flowing with Zeros and Ones**.

Our main quest was bold and bright: carry a flat portrait across the crystal glass so she emerges on the other side as a living 3D Princess in her royal velvet gown — bathed in twilight lavender, a silky camera glide, and a story woven with friendship and harmony.

Yet as every true two-world fairytale knows, the main road quickly turned into a full-blown epic of **side quests, dead ends, rockslides, stubborn curses, and alchemical experiments** — and without every single detour, the finale would never have shone this bright.

> **How to read this chronicle:** Non-technical readers can enjoy it as a fairytale of castles, wizards, and trials of patience. Engineers and builders will grin at every tavern, curse, and milestone, recognizing the real stack, bugs, and architectural pivots woven right into the plot. Both layers are 100% true.

---

## Chapter I · Council at the Private Vault Tavern (`GitHub` & `Vite`)

We began inside the **Fortress of `GitHub`**, sealing a private vault (`sara-3d`) and writing our travelers’ oath in `AGENTS.md`: no raw personal source photos ever leave the hidden chest (`assets-src/`), and every fork in the road is weighed with pros, cons, and reversibility.

At the foot of the fortress, we knocked on the **Forge of `Vite`**, where the artisans of **`React`**, **`TypeScript`**, and **`Three.js` (`React Three Fiber`)** helped us clear away relics left by the earlier traveler (`dayinji/sen-3d-resume`). We poured twilight lavender into the sky, lit warm gallery lamps, and paired whimsical fairytale typography (`Mansalva` and `Cormorant Upright`) with a soft ethereal glow.

---

## Chapter II · The Dream Illustrator & the Mischievous Gloves

Before a statue could rise in three dimensions, we needed a **North Star** — one clean reference portrait of the Princess in a floor-length royal violet velvet ballgown trimmed with silver floral lace and cascading golden waves.

Here waited our first **side quest** and first plot twist: in an early draft, a mischievous imp painted long opera gloves onto her arms, clashing with her natural grace. We unwound that spell at once, restored clean bare arms and hands, and only then carried the approved portrait toward the mountains.

---

## Chapter III · The Cloud Peaks (`Google Colab`), Wizard `Hunyuan3D-2.1` & the `HTTP 503` Rockslide

Portrait in hand, we climbed into the **Cloud Peaks of `Google Colab`**, home to the sculptor **`Hunyuan3D-2.1`** — a wizard capable of breathing 3D geometry into a single image and painting it with multi-view **`PBR`** light.

The peaks wasted no time testing our resolve:
- **The `HTTP 503` Rockslide & Broken Bridge:** again and again, boulders tumbled across the mountain road and snapped the suspension bridge to the **`NVIDIA A100`** and **`L4`** crystal halls. We set magical hourglasses (`schedule` / `cron`), guarded our pouch of `Compute Units`, and always doused the campfire the instant a render finished so not a single spark went to waste.
- **The Pigeon to Castle `Modal`:** on a parallel side quest, we dispatched a messenger pigeon to the distant **Castle of `Modal`**, where behind seven walls of **`CUDA 12.4`** sleeps the four-billion-parameter titan **`TRELLIS.2-4B`**. We even tried waking it on the Cloud Peaks themselves — only for the local **`CUDA 13.0`** anvil to refuse forging the `CuMesh` blade, while the castle guards at `Modal` still inspect our scroll.

---

## Chapter IV · Dead Ends of the `Trimesh` Alchemist & the Milestone Chests

Refusing to sit idle beneath a blocked bridge, we descended into the workshop of the **Alchemist of `Trimesh` & `Python`** for the wildest detour of the journey — **trying to fuse three separate realms into one statue**:
- the velvet gown and arms from the **`A100`** hall,
- full-length golden curls from the **`T4`** forge,
- and an ultra-sharp, smiling face from a dedicated portrait bust.

That path led straight through three memorable **dead ends**:
1. Deleting stray purple flecks by stripping RGB triangles accidentally erased delicate front hair wisps.
2. Slicing back hair along a `z` plane left tiny elbow steps and collar gaps.
3. Grafting the bust straight-on looked magical from the front — yet turning the camera to a 3/4 close-up betrayed a faint seam along the cheek or neck.

We sealed the finest fused experiment inside an immutable, **`SHA256`**-verified chest (**Milestone v6**) and made a decisive pivot: **no more splicing — the Princess had to be forged as one single, watertight, seamless monolith.**

---

## Chapter V · Breakthrough on the `NVIDIA L4` Side-Pass & `4K` Studio Face Projection

At last, while distant lands across the ocean slept, a narrow side-pass opened into the **`NVIDIA L4`** hall. In one clean run, `Hunyuan3D-2.1` sculpted a single **180,000-face watertight monolith**, painted across **eight `768×768` PBR views** and baked onto a crisp **`4096×4096`** canvas!

The gown, silver lace, arms, fingers, neck, and waves jumped past **90% perfection** overnight — zero seams, zero holes. One final boss remained: the face, because painting a full standing figure in one frame had left the eyes slightly too wide-set and softer than our North Star.

So we reached for a true 3D animation studio technique (**Studio Face Upgrade 4K**):
- On the unbroken 180k-face mesh, smooth C∞ Gaussian sculpting gently drew the eye sockets closer and refined the nose bridge (**zero cuts, zero seams**).
- Measuring iris, nose, and mouth landmarks to sub-millimeter precision, we projected our North Star portrait directly onto the **`4096×4096`** UV map with automatic skin-tone harmonization.
- The first pass left a faint ghost of the old outer brow and lash corner — widening the elliptical core mask erased every last trace, and the Princess’s true Disney/Pixar smile shone through. We sealed that triumph as **Milestone v7**.

Still hungry for perfection, we went one step further:
- We outsmarted the Cloud Peaks’ stubborn `CUDA 13.0` anvil by forging an isolated **`CUDA 12.4.1` (`micromamba`)** workshop where every **`TRELLIS.2-4B`** extension (`CuMesh`, `o-voxel`, `nvdiffrast`, `flash-attn`) compiled cleanly — only to discover two sealed tomes inside the **Library of `Hugging Face`** (`Meta DINOv3` and `BRIA RMBG-2.0`) guarded by license approval.
- Rather than waiting idle for Meta’s wax seal, we pushed open **`Hunyuan3D-2.1`** into **Ultra mode**: `75` shape steps, **9 native `768×768` PBR views** (`30` paint steps), and a dense **`220,000`-face** mesh paired with our `4K` studio face projection — cutting back-hair artifacts by 3.5× and crowning **Milestone v8** as our new champion!
- When word finally arrived from the `Hugging Face` Library that Meta’s keepers had declined the `DINOv3` seal, we still summoned Microsoft’s completely open challenger — **`TRELLIS-image-large`** (powered by ungated `DINOv2`) — for a fair arena test. At first it stepped onto the stage as a **pitch-black silhouette** (exported with `metallicFactor=1.0` and no roughness map!). Once dispelled, it faced **Milestone v8 (`Hunyuan3D-2.1 Ultra 220k`)** head-to-head — and our champion won by a first-round knockout!

---

## Chapter VI · The Shadow Valley Witch (`EffectComposer`) & the Firefly Arc (`CatmullRomCurve3`)

Once the statue stood in the ballroom, an eerie curse struck: scrolling the page made the entire scene flicker!

Our investigation led straight to the **Witch of Postprocessing Valley (`@react-three/postprocessing`)**, whose depth-of-field potion (`DepthOfField`) clashed with **`WebGL2`**, flooding the console with hundreds of **`glBlitFramebuffer`** warnings per second. Instead of patching the cauldron, we banished the entire post-processing stack and invoked pure native **`WebGL2 MSAA`**. Every flicker vanished, the console went silent, and the bundle dropped over **`160 KB`** of dead weight.

Next, the **Architect of the Single Arc** replaced the old zig-zagging camera stops with one silky **`THREE.CatmullRomCurve3`** spline — letting the view glide around the Princess like a calm firefly.

---

## Chapter VII · The Blind Judge, the `Travelers` Counter & `Cloudflare Pages` Harbor

Before opening the crystal gates to the world, we cleared the final three trials:
- The **Keeper of Seals (`security-engineering`)** and the **Blind Judge** audited every file and the entire git history — purging leftover upstream relics, cleanly separating **`MIT`** code from personal copyright (**`NOTICE`**), and flattening the repository into a spotless launch commit.
- **Master of Names (`Michelangelo`)** christened both this chronicle and our fairytale visit counter — **`✦ Travelers` (`Wędrowcy`)** — powered by an isolated **`Cloudflare KV`** store (`functions/api/visits.ts`). It stores zero raw IP addresses (only an ephemeral 24-hour salted `SHA-256` hash), ignores F5 spam, and still counts distinct devices behind the same NAT.
- **`tsc` + `eslint` + `vite build`** closed with `0` errors and `0` warnings, and **`Cloudflare Pages`** opened a clean harbor at **`sara-3d.pages.dev`**.

And so — through a mirror portal, rockslides, dead ends, and late-night breakthroughs — **Princess Ixa’s** 3D realm came alive, with open pages left for the next chapters Sara herself will write. ✨

---

*Idea · Design · Struggling · Decisions · Implementation — inspired & powered by **“Tator” a.k.a. in4mat**.*
