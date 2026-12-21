import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import * as plugin from '../index.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

test('package.json follows DSH bundle metadata and security redlines', () => {
  const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.name, '@leavewhite9088/dsh-plugin-harness-bus');
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml');
  assert.ok(typeof pkg.engines?.dsh === 'string' && pkg.engines.dsh.length > 0);
  assert.equal(pkg.dependencies?.['@leavewhite9088/harness-bus'], pkg.version);

  const forbiddenScripts = ['preinstall', 'install', 'postinstall', 'prepare', 'prepublish', 'prepublishOnly'];
  for (const script of forbiddenScripts) {
    assert.equal(pkg.scripts?.[script], undefined, `forbidden lifecycle script found: ${script}`);
  }

  for (const rel of ['index.mjs', 'cordis.patch.yml', 'icon.svg', 'locale/en.json', 'locale/zh.json', 'README.md', 'LICENSE']) {
    assert.ok(existsSync(join(ROOT, rel)), `missing required file: ${rel}`);
  }

  const patch = readFileSync(join(ROOT, 'cordis.patch.yml'), 'utf8');
  assert.match(patch, /@leavewhite9088\/dsh-plugin-harness-bus/);

  for (const loc of ['locale/en.json', 'locale/zh.json']) {
    const data = JSON.parse(readFileSync(join(ROOT, loc), 'utf8'));
    assert.ok(typeof data.meta?.title === 'string' && data.meta.title.trim().length > 0);
    assert.ok(typeof data.meta?.description === 'string' && data.meta.description.trim().length > 0);
  }
});

test('index.mjs stays thin, readable, and free of dangerous primitives', () => {
  const src = readFileSync(join(ROOT, 'index.mjs'), 'utf8');
  assert.doesNotMatch(src, /child_process/u);
  assert.doesNotMatch(src, /\beval\s*\(/u);
  assert.doesNotMatch(src, /\bnew\s+Function\b/u);
  assert.doesNotMatch(src, /\bfetch\s*\(/u);
  assert.doesNotMatch(src, /base64/iu);
});

test('parseSkillMarkdown and renderDshSkillBody render DSH self-check and CLI hint', () => {
  const parsed = plugin.parseSkillMarkdown('---\nname: harness-bus\ndescription: "Test desc"\n---\n\n# Title\n\n<!-- HOST_SELF_CHECK -->\n');
  assert.equal(parsed.description, 'Test desc');
  const rendered = plugin.renderDshSkillBody(parsed.content, '/opt/harness-bus/bin/hbus.mjs');
  assert.ok(!rendered.includes('<!-- HOST_SELF_CHECK -->'));
  assert.ok(rendered.includes('DeepSeek Harness'));
  assert.ok(rendered.includes('DSH_HARNESS_BUS_CLI'));
  assert.ok(rendered.includes('/opt/harness-bus/bin/hbus.mjs'));
});

test('apply() registers bundled harness-bus skill provider and DSH_HARNESS_BUS_CLI shellEnv contributor', async () => {
  let provider = null;
  let shellContributor = null;
  const ctx = {
    logger: { warn() {} },
    skills: {
      registerProvider(factory) {
        provider = factory({ signal: new AbortController().signal, invalidate() {} });
        return () => {};
      },
    },
    inject(deps, cb) {
      if (Array.isArray(deps) && deps.includes('shellEnv')) {
        cb({
          shellEnv: {
            register(contributor) {
              shellContributor = contributor;
              return () => {};
            },
          },
        });
      }
    },
  };

  plugin.apply(ctx);
  assert.ok(provider, 'skill provider should be registered');
  assert.ok(shellContributor, 'shellEnv contributor should be registered');

  const listed = await provider.list({});
  assert.equal(listed.complete, true);
  assert.equal(listed.candidates.length, 1);
  const candidate = listed.candidates[0];
  assert.equal(candidate.name, 'harness-bus');
  assert.equal(candidate.rank, 600);
  assert.equal(candidate.source, 'bundled');
  assert.ok(candidate.description.includes('hbus'));

  const loaded = await provider.get(candidate, {});
  assert.ok(loaded?.content.includes('DeepSeek Harness'));
  assert.ok(loaded?.content.includes('DSH_HARNESS_BUS_CLI'));

  const envMap = shellContributor.resolve({});
  assert.ok(typeof envMap.DSH_HARNESS_BUS_CLI === 'string' && existsSync(envMap.DSH_HARNESS_BUS_CLI));
});
