import { join } from 'node:path';

import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '../..');
const eslint = new ESLint({ cwd: root });

async function crossings(file: string, code: string): Promise<number> {
  const [result] = await eslint.lintText(code, { filePath: join(root, file) });
  expect(result.fatalErrorCount).toBe(0);
  return result.messages.filter((message) => message.ruleId === 'project/boundaries').length;
}

describe('layer boundaries', () => {
  it.each([
    ['src/app/app.ts', "import '../server/app';"],
    ['src/app/app.ts', "import 'express';"],
    ['src/app/app.ts', "import 'node:fs';"],
    ['src/app/app.ts', "export * from '../server/app';"],
    ['src/app/app.ts', "void import('../server/app');"],
    ['src/app/features/home/a.ts', "import '../legal/b';"],
    ['src/app/features/home/a.ts', "import '../../../server/app';"],
    ['src/app/core/a.ts', "import '../features/home/a';"],
    ['src/shared/utils/a.ts', "import '@angular/core';"],
    ['src/shared/utils/a.ts', "import '../../server/config/env';"],
    ['src/server/a.ts', "import '../app/app';"],
    ['src/server/a.ts', "import '@angular/core';"],
  ])('%s refuses %s', async (file, code) => {
    expect(await crossings(file, code)).toBe(1);
  });

  it.each([
    ['src/app/features/home/a/a.ts', "import '../b/b';"],
    ['src/app/features/home/a/a.ts', "import '../../../core/services/seo.service';"],
    ['src/app/features/home/a/a.ts', "import '../../../../content/site';"],
    ['src/server/a.ts', "import '../shared/types/demo.types';"],
    ['src/server/a.ts', "import 'express';"],
    ['src/server.ts', "import './server/app';"],
  ])('%s accepts %s', async (file, code) => {
    expect(await crossings(file, code)).toBe(0);
  });
});
