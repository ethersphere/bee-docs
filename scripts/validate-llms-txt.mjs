// Validate the docusaurus-plugin-llms config against the actual docs directory.
// Reports includePatterns that match no files, which would leave pages out of a slice.
// Exits 0 — warnings only, does not block the build.

import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

// Verify customLLMFiles includePatterns resolve to real files.
//    Parses docusaurus.config.mjs as text to extract patterns, then checks
//    each against the filesystem. Catches typos like "act.md" when the real
//    file is "access-control.md".
// Minimal dependency-free glob (fs.globSync is Node 22+; this repo targets
// Node 20). Matches an includePattern against the file tree under its
// non-wildcard prefix and returns paths relative to `cwd`.
function globMatch(pattern, cwd) {
  const firstStar = pattern.indexOf('*');
  const prefix = pattern.slice(0, firstStar);
  const baseRel = prefix.includes('/') ? prefix.slice(0, prefix.lastIndexOf('/')) : '';
  const re = new RegExp(
    '^' +
      pattern
        .replace(/[.+^${}()|[\]\\]/g, '\\$&')
        .replace(/\*\*/g, '\u0000')
        .replace(/\*/g, '[^/]*')
        .replace(/\u0000/g, '.*') +
      '$'
  );
  const walk = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return [];
    }
    const out = [];
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walk(full));
      else out.push(relative(cwd, full));
    }
    return out;
  };
  return walk(join(cwd, baseRel)).filter((f) => re.test(f));
}


const configText = readFileSync(join(ROOT, 'docusaurus.config.mjs'), 'utf-8');
const patternRe = /includePatterns:\s*\[([\s\S]*?)\]/g;
let patternBlock;
let patternWarnings = 0;

while ((patternBlock = patternRe.exec(configText)) !== null) {
  const patterns = patternBlock[1].match(/'([^']+)'/g)?.map(s => s.replace(/'/g, '')) ?? [];
  for (const pattern of patterns) {
    // For glob patterns (contain *), match against the tree; for exact paths, check existence
    if (pattern.includes('*')) {
      const matches = globMatch(pattern, ROOT);
      if (matches.length === 0) {
        console.warn(`  ⚠  includePattern matches no files: ${pattern}`);
        patternWarnings++;
      }
    } else {
      try {
        readFileSync(join(ROOT, pattern));
      } catch {
        console.warn(`  ⚠  includePattern file not found: ${pattern}`);
        patternWarnings++;
      }
    }
  }
}

if (patternWarnings > 0) {
  console.log(`includePatterns validation: ${patternWarnings} pattern(s) match no files`);
} else {
  console.log('includePatterns validation: all patterns resolve ✓');
}
