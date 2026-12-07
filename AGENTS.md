# AGENTS.md

Project conventions and architecture notes for AI coding assistants live in **[CLAUDE.md](CLAUDE.md)** — read it first.

The repo has three parts: the front-end app in [`web/`](web), the 3D source files in [`blender/`](blender), and the tutorials in [`tutor/`](tutor). **All front-end code paths are relative to `web/`**, and npm commands run inside `web/`.

Quick start:

```bash
cd web
npm install
npm run dev   # http://localhost:5173
```

---

## Permanent Collaboration & Decision Rules (Stałe reguły pracy)

1. **Best practices first:** Realize every change according to current engineering, UX, and security best practices. When uncertain about tools, approaches, or trade-offs, research real user opinions and available options (with source + date) before recommending.
2. **Use skills wherever applicable:** Actively load and follow installed skills (`system-architect`, `tokenizator`, `software-engineering`, `security-engineering`, `michelangelo`, `proactive-lookahead`, etc.) whenever a task matches their scope.
3. **Decision-ready options (zysk i strata):** The user acts as the decision-maker. Before any material choice (architecture, tool, visual direction, privacy/publishing, irreversible action), present **2–4 distinct options** with:
   - **Kontekst** (what problem/trade-off we're deciding),
   - **Zysk (pros)** and **Strata / ryzyko (cons)** for each option,
   - **Czy decyzja jest odwracalna** (drzwi dwukierunkowe vs jednokierunkowe),
   - **Jednoznaczna rekomendacja** z krótkim powodem (bez ślepego przytakiwania — kontruj założenia, gdy coś ma słabe punkty).
4. **Ask when unclear:** Never guess missing personal content, privacy boundaries, or ambiguous requirements — ask concisely with options.
5. **Privacy & copyright hygiene:** Raw personal source photos stay strictly in `assets-src/` (gitignored). Before any public release, run a blind review + `security-engineering` check (no leftover upstream personal assets from `NOTICE`, no accidental PII/EXIF leaks).
