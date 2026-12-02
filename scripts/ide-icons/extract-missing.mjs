#!/usr/bin/env node
// Extracts IDE icons that have no same-name file in the repo's plugin override folders.
// Usage: node scripts/ide-icons/extract-missing.mjs --plugin javascript-plugin [--ide <Contents path>] [--out tmp/ide-icons]
import {execFileSync} from 'node:child_process';
import {mkdirSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {basename, dirname, join, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const resources = join(root, 'common/src/main/resources');
const repoRoots = ['icons/plugins', 'files/plugins', 'glyphs/plugins'];

// Plugin folder in the IDE -> folder name used in the repo
const pluginAliases = {'javascript-plugin': 'javascript'};

const args = parseArgs(process.argv.slice(2));
const ide = args.ide ?? join(homedir(), 'Applications/IntelliJ IDEA.app/Contents');
const out = resolve(root, args.out ?? 'tmp/ide-icons');
const plugins = (args.plugin ?? '').split(',').filter(Boolean);

if (plugins.length === 0) {
  console.error('Missing --plugin <folder>[,<folder>] (a folder under <ide>/plugins)');
  process.exit(1);
}

const variantSuffix = /(_dark|@2x|@\d+x\d+|_hovered|_selected)*\.svg$/i;
const normalize = (file) => basename(file).replace(variantSuffix, '.svg').toLowerCase();

const repoNames = new Set(repoRoots.flatMap((dir) => walk(join(resources, dir))).filter((f) => f.endsWith('.svg')).map(normalize));

rmSync(out, {recursive: true, force: true});
const entries = [];

for (const plugin of plugins) {
  const pluginDir = join(ide, 'plugins', plugin);
  const repoPlugin = pluginAliases[plugin] ?? plugin;

  for (const jar of walk(pluginDir).filter((f) => f.endsWith('.jar'))) {
    const svgs = execFileSync('unzip', ['-Z1', jar], {encoding: 'utf8', maxBuffer: 1 << 28})
      .split('\n')
      .filter((n) => n.startsWith('icons/') && n.endsWith('.svg'));
    const missing = svgs.filter((n) => !repoNames.has(normalize(n)));
    if (missing.length === 0) continue;

    const groups = Map.groupBy(missing, (n) => n.replace(variantSuffix, ''));
    const target = join(out, repoPlugin);
    mkdirSync(target, {recursive: true});
    execFileSync('unzip', ['-qo', jar, ...missing, '-d', target], {maxBuffer: 1 << 28});

    for (const [key, files] of groups) {
      entries.push({
        plugin: repoPlugin,
        jar: relative(ide, jar),
        jarPath: `${key}.svg`,
        normalizedName: normalize(`${key}.svg`),
        variants: files.map((f) => ({jarPath: f, extractedPath: relative(root, join(target, f))})),
      });
    }
  }
}

entries.sort((a, b) => a.plugin.localeCompare(b.plugin) || a.jarPath.localeCompare(b.jarPath));
mkdirSync(out, {recursive: true});
writeFileSync(join(out, 'missing.json'), JSON.stringify(entries, null, 2) + '\n');
console.log(`${entries.length} missing icons -> ${relative(root, join(out, 'missing.json'))}`);

function walk(dir) {
  return readdirSync(dir, {withFileTypes: true, recursive: true})
    .filter((e) => e.isFile())
    .map((e) => join(e.parentPath, e.name));
}

function parseArgs(argv) {
  const result = {};
  for (let i = 0; i < argv.length; i += 2) result[argv[i].replace(/^--/, '')] = argv[i + 1];
  return result;
}
