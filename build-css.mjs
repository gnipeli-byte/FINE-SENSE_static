import { readFile, writeFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { Buffer } from 'node:buffer';

const bundles = {
  'index.min.css': ['styles.css', 'style-modal.css'],
  'hair-menu.min.css': ['styles.css', 'hair-menu.css'],
  'styles-page.min.css': ['styles.css', 'style-modal.css', 'styles-page.css'],
};
const root = new URL('./', import.meta.url);

// Conservatively compact whitespace; preserve strings, selector spaces,
// declaration order, and the required spaces in calc() expressions.
export function minifyCss(source) {
  let output = '';
  let pendingSpace = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (char === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2);
      if (end < 0) throw new Error('Unterminated CSS comment');
      i = end + 1;
      pendingSpace = true;
      continue;
    }
    if (/\s/.test(char)) {
      pendingSpace = true;
      continue;
    }
    if (pendingSpace && output && !/[{;,:}]$/.test(output) && !/[{};,]/.test(char)) output += ' ';
    pendingSpace = false;
    output += char;
    if (char === '"' || char === "'") {
      const quote = char;
      let closed = false;
      while (++i < source.length) {
        output += source[i];
        if (source[i] === '\\') {
          if (++i < source.length) output += source[i];
        } else if (source[i] === quote) {
          closed = true;
          break;
        }
      }
      if (!closed) throw new Error('Unterminated CSS string');
    }
  }
  return output;
}

export async function buildCss({ log = () => {} } = {}) {
  for (const [output, inputs] of Object.entries(bundles)) {
    const sources = await Promise.all(inputs.map(input => readFile(new URL(input, root), 'utf8')));
    const source = sources.map(css => css.replace(/^\uFEFF?@charset\s+["']UTF-8["'];\s*/i, '')).join('\n');
    const result = minifyCss(source) + '\n';
    // Avoid triggering Live Server reloads when the content has not changed.
    const previous = await readFile(new URL(output, root), 'utf8').catch(error => {
      if (error.code !== 'ENOENT') throw error;
      return null;
    });
    if (previous !== result) await writeFile(new URL(output, root), result, 'utf8');
    log(`${output}: ${Buffer.byteLength(sources.join('\n'))} -> ${Buffer.byteLength(result)} bytes`);
  }
}

if (typeof process !== 'undefined' && process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  await buildCss({ log: console.log });
  if (process.argv.includes('--watch')) {
    let timeout;
    for (const input of new Set(Object.values(bundles).flat())) {
      watch(new URL(input, root), () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => buildCss({ log: console.log }).catch(console.error), 150);
      });
    }
    console.log('Watching CSS sources. Press Ctrl+C to stop.');
  }
}
