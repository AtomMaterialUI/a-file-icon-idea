---
name: extract-ide-icons
description: Find JetBrains IDE icons (e.g. new Air icons) that are missing from this repo's plugin icon overrides by scanning an installed IDE's plugin jars, then extract them into the throwaway tmp/ide-icons/ folder with a missing.json index. Use when the user runs /extract-ide-icons <plugin>, or asks which IDE/Air/plugin icons are not in the project, to scan IDE jars, or to extract new IDE icons.
---

Detect IDE icons that exist in an installed JetBrains IDE but have no counterpart in this repo.

## Inputs

- One or more **plugin folders** under `<ide>/plugins` (e.g. `javascript-plugin`, `air-plugin`). If the user gives none, list the
  plugin folders that contain SVGs (count SVGs per jar with `unzip -Z1 <jar> | grep -c '\.svg$'`) and ask which to scan.
- Optional IDE path. Default: `~/Applications/IntelliJ IDEA.app/Contents`. Other installs in `~/Applications`: PhpStorm, RubyMine, WebStorm.

## Steps

1. Run from the repo root:
   ```bash
   node scripts/ide-icons/extract-missing.mjs --plugin <folder>[,<folder>] [--ide "<Contents path>"] [--out tmp/ide-icons]
   ```
2. Report the count and list each missing icon (`jarPath` and its jar) from `tmp/ide-icons/missing.json`, grouped by jar.
3. Tell the user that candidates may be false positives: the repo may already hold the icon under a different name
   (e.g. `typescript_Enum.svg` vs `typeScriptEnum.svg`). Mention likely near-matches when you spot them.

## How matching works

- Repo overrides live in `common/src/main/resources/{icons,files,glyphs}/plugins/<plugin>/` and are partly flattened relative to jar paths,
  so matching is by **normalized filename** (strip `_dark`, `@2x`, `@NxN` sizes, `_hovered`, `_selected`; lowercase), not by path.
- Only jar entries under `icons/` ending in `.svg` are considered.
- If the repo folder name differs from the IDE plugin folder, add it to `pluginAliases` in the script (currently `javascript-plugin` -> `javascript`).

## Output

- `tmp/ide-icons/<repo plugin>/icons/...` holds every variant (base, `_dark`, `@2x`) of each missing icon.
- `tmp/ide-icons/missing.json` entries: `plugin`, `jar`, `jarPath`, `normalizedName`, `variants[] {jarPath, extractedPath}`.
- `tmp/ide-icons/` is gitignored and wiped on each run.

## Rules

- Never edit `common/src/main/resources` or association files from this skill; it only extracts and reports. Wiring icons in is a separate
  step the user must ask for.
- Do not commit anything.
