import { existsSync, realpathSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const output = realpathSync('out');

// Next.js exports 404 artifacts for the placeholder slug used by empty collections.
for (const locale of ['', 'en', 'zh-tw']) {
  for (const section of ['blog', 'projects']) {
    const placeholder = resolve(output, locale, section, '__empty__');
    if (!existsSync(placeholder)) continue;
    if (realpathSync(placeholder) !== placeholder) {
      throw new Error(`Unexpected export path: ${placeholder}`);
    }
    rmSync(placeholder, { recursive: true });
  }
}
