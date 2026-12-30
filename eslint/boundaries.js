import { isBuiltin } from 'node:module';
import { dirname, posix, relative, resolve, sep } from 'node:path';

const SERVER_ONLY =
  /^(?:express|compression|express-rate-limit|nodemailer|zod|helmet|@angular\/ssr\/node)(?:\/|$)/;

/**
 * The layers in docs/architecture.md. The first zone that holds a file applies to it.
 * allow: folders it may import from. packages: whether it may import a given npm package.
 */
const ZONES = [
  // The entry point joins the server to Angular, so it may see both sides.
  { in: 'src/server.ts', allow: ['src/'], packages: () => true },
  {
    in: 'src/shared/',
    allow: ['src/shared/'],
    packages: () => false,
    why: 'Shared code runs in the browser and on the server, so it may only use other shared code.',
  },
  {
    in: 'src/content/',
    allow: ['src/content/', 'src/shared/'],
    packages: () => false,
    why: 'Content is plain data.',
  },
  {
    in: 'src/server/',
    allow: ['src/server/', 'src/content/', 'src/shared/'],
    packages: (name) => !name.startsWith('@angular/'),
    why: 'Server code must not depend on the Angular app.',
  },
  {
    in: 'src/app/features/',
    allow: ['src/app/core/', 'src/app/shared/', 'src/content/', 'src/shared/'],
    ownFolder: true,
    why: 'A feature must not reach into another feature. Move the common part to app/shared.',
  },
  {
    in: 'src/app/shared/',
    allow: ['src/app/shared/', 'src/app/core/', 'src/content/', 'src/shared/'],
    why: 'Reusable UI must not depend on features or layout.',
  },
  {
    in: 'src/app/core/',
    allow: ['src/app/core/', 'src/content/', 'src/shared/'],
    why: 'Core services must not depend on features, layout or UI.',
  },
  {
    in: 'src/app/layout/',
    allow: ['src/app/layout/', 'src/app/core/', 'src/app/shared/', 'src/content/', 'src/shared/'],
    why: 'Layout must not depend on features.',
  },
  {
    in: 'src/',
    allow: ['src/app/', 'src/content/', 'src/shared/'],
    why: 'Browser code must not import server code.',
  },
];

const isBrowserPackage = (name) => !isBuiltin(name) && !SERVER_ONLY.test(name);

/** @returns {string | null} why the import is not allowed, or null when it is fine */
export function checkImport(file, target) {
  const zone = ZONES.find((entry) => file.startsWith(entry.in));
  if (!zone) {
    return null;
  }
  if (!target.startsWith('.')) {
    const allowed = zone.packages ?? isBrowserPackage;
    return allowed(target) ? null : (zone.why ?? 'This package is not allowed here.');
  }
  const path = posix.normalize(posix.join(posix.dirname(file), target));
  const allow = [...zone.allow];
  if (zone.ownFolder) {
    allow.push(`${file.slice(zone.in.length).split('/')[0]}/`.replace(/^/, zone.in));
  }
  return allow.some((folder) => path.startsWith(folder)) ? null : zone.why;
}

/** @type {import('eslint').Rule.RuleModule} */
export const boundariesRule = {
  meta: {
    type: 'problem',
    schema: [],
    docs: { description: 'Keep the layers of the project apart.' },
    messages: { crossed: 'Import of "{{target}}" crosses a layer boundary. {{why}}' },
  },
  create(context) {
    const root = resolve(dirname(import.meta.filename), '..');
    const file = relative(root, context.filename).split(sep).join('/');
    const check = (node) => {
      if (typeof node?.value !== 'string') {
        return;
      }
      const why = checkImport(file, node.value);
      if (why) {
        context.report({ node, messageId: 'crossed', data: { target: node.value, why } });
      }
    };
    return {
      ImportDeclaration: (node) => check(node.source),
      ExportNamedDeclaration: (node) => check(node.source),
      ExportAllDeclaration: (node) => check(node.source),
      ImportExpression: (node) => check(node.source),
      TSImportType: (node) => check(node.source ?? node.argument?.literal),
    };
  },
};
