/**
 * Reads the unpacked design handover and records what is in it.
 *
 *   node scripts/extract-handover.ts <path to "OptimoGov website handover">
 *
 * Writes docs/source/source-manifest.json (59 pages) and docs/source/asset-manifest.json,
 * and copies the supplied assets into public/ under the project's folder names.
 * Only needed when the supplied handover changes.
 */
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative, sep } from 'node:path';

const handover = process.argv[2];
if (!handover || !existsSync(join(handover, 'website/index.html'))) {
  console.error('Usage: node scripts/extract-handover.ts <path to the unpacked handover>');
  process.exit(1);
}
const root = join(import.meta.dirname, '..');
const site = join(handover, 'website');

/** Supplied folder -> folder in public/. First match wins. */
const FOLDERS: readonly [string, string][] = [
  ['assets/img/logo/', 'assets/images/brand/'],
  ['assets/img/services/', 'assets/images/solutions/'],
  ['assets/img/', 'assets/images/'],
  ['assets/fonts/', 'assets/fonts/'],
  ['media/', 'media/'],
];
const ROOT_FILES = ['og-image.jpg', 'logo.png', 'robots.txt'];

const decode = (s: string) =>
  s
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const text = (html: string) => decode(html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ')).trim();
const first = (html: string, re: RegExp) => {
  const m = re.exec(html);
  return m ? decode(m[1]) : null;
};
const unique = (list: string[]) => [...new Set(list)].sort();
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

const publicPath = (file: string): string | null => {
  if (ROOT_FILES.includes(file)) return file;
  const folder = FOLDERS.find(([from]) => file.startsWith(from));
  return folder ? folder[1] + file.slice(folder[0].length) : null;
};

/** Which interactive parts a page uses, by a marker that only that part has. */
const INTERACTIONS: readonly [string, RegExp][] = [
  ['region selector', /id="regBtn"/],
  ['mega menus', /id="mega"/],
  ['cookie consent', /id="ck"/],
  ['video modal', /id="vm"/],
  ['hero carousel', /id="hbg"/],
  ['service drawers', /id="slist"/],
  ['FAQ accordion', /id="fq"/],
  ['scroll reveal', /class="[^"]*\brvl\b/],
  ['demo form', /id="fDemo"/],
  ['enquiry form', /id="fEnq"/],
  ['health check', /id="hcStart"/],
  ['brochure download', /href="media\/[^"]+\.pdf"/],
];

const files = readdirSync(site)
  .filter((f) => f.endsWith('.html'))
  .sort();
const usedBy = new Map<string, Set<string>>();

const pages = files.map((file) => {
  const html = readFileSync(join(site, file), 'utf8');
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  const assets = unique(
    [...html.matchAll(/(?:assets\/(?:img|fonts)|media)\/[\w./-]+\.\w+/g)].map((m) => m[0]),
  );
  for (const a of assets) usedBy.set(a, (usedBy.get(a) ?? new Set()).add(file));
  return {
    file,
    title: first(html, /<title>(.*?)<\/title>/s),
    description: first(html, /<meta name="description" content="(.*?)"/s),
    canonical: first(html, /<link rel="canonical" href="(.*?)"/),
    noindex: /<meta name="robots" content="[^"]*noindex/.test(html),
    h1: text(/<h1[^>]*>(.*?)<\/h1>/s.exec(main)?.[1] ?? ''),
    sections: [...main.matchAll(/<section class="([^"]+)"/g)].map((m) => m[1]),
    faqSchema: html.includes('id="ogLdFaq"'),
    interactions: INTERACTIONS.filter(([, re]) => re.test(html)).map(([name]) => name),
    mainLinks: unique(
      [...main.matchAll(/href="([^"]+)"/g)]
        .map((m) => decode(m[1]))
        .filter((h) => !h.startsWith('assets/')),
    ),
    assets: assets.filter((a) => !a.startsWith('assets/fonts/')),
  };
});

const licences = existsSync(join(handover, 'photo-sources.csv'))
  ? readFileSync(join(handover, 'photo-sources.csv'), 'utf8')
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((line) => {
        const [place, source, url, licence] = line.split(',');
        return { place, source, url, licence };
      })
  : [];

const assets = walk(site)
  .map((f) => relative(site, f).split(sep).join(posix.sep))
  .sort()
  .flatMap((source) => {
    const target = publicPath(source);
    if (!target) return [];
    const bytes = readFileSync(join(site, source));
    mkdirSync(dirname(join(root, 'public', target)), { recursive: true });
    cpSync(join(site, source), join(root, 'public', target));
    return [
      {
        source,
        target,
        bytes: bytes.length,
        sha256: createHash('sha256').update(bytes).digest('hex'),
        usedBy: [...(usedBy.get(source) ?? [])].sort(),
      },
    ];
  });

// The font licence has to travel with the fonts.
cpSync(join(handover, 'brand/fonts/OFL.txt'), join(root, 'public/assets/fonts/OFL.txt'));

const out = join(root, 'docs/source');
mkdirSync(out, { recursive: true });
const write = (name: string, data: unknown) =>
  writeFileSync(join(out, name), JSON.stringify(data, null, 2) + '\n');
write('source-manifest.json', { count: pages.length, pages });
write('asset-manifest.json', { count: assets.length, photoLicences: licences, assets });
console.log(`${pages.length} pages and ${assets.length} assets recorded.`);
