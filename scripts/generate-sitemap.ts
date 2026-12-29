/** Writes public/sitemap.xml from the page registry. Runs before every build. */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { ROUTED_PAGES } from '../src/content/page-registry.ts';
import { SITE } from '../src/content/site.ts';

const urls = ROUTED_PAGES.filter((page) => page.indexable).map(
  (page) => `  <url><loc>${SITE.origin}${page.path}</loc></url>`,
);
writeFileSync(
  join(import.meta.dirname, '../public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
);
console.log(`Wrote sitemap.xml with ${urls.length} pages.`);
