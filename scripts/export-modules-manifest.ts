import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODULES_DATA } from '../src/data/modulesData.ts';

interface EnModuleEntry {
  title?: string;
  subtitle?: string;
}

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function readEnglish(file: string): Record<string, EnModuleEntry> {
  const raw = readFileSync(resolve(rootDir, 'src/i18n/en', file), 'utf-8');
  return JSON.parse(raw) as Record<string, EnModuleEntry>;
}

const enModules: Record<string, EnModuleEntry> = {
  ...readEnglish('modulesPart1.en.json'),
  ...readEnglish('modulesPart2.en.json'),
};

const manifest = MODULES_DATA.map((mod) => {
  const en = enModules[String(mod.id)];
  if (!en) {
    console.warn(`[modules-manifest] English translation missing for module ${mod.id}, falling back to Indonesian`);
  }
  return {
    id: mod.id,
    title: { id: mod.title, en: en?.title ?? mod.title },
    subtitle: { id: mod.subtitle, en: en?.subtitle ?? mod.subtitle },
  };
});

const outFile = resolve(rootDir, 'public/modules-manifest.json');
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, JSON.stringify(manifest, null, 2) + '\n', 'utf-8');

console.log(`[modules-manifest] Wrote ${manifest.length} modules to public/modules-manifest.json`);
