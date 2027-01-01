import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import { latestRelease } from '../scripts/release-notes.js';

const root = process.env.COLLECTION_ROOT ?? fileURLToPath(new URL('..', import.meta.url));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n');
const list = (dir) =>
  fs
    .readdirSync(path.join(root, dir), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)).replaceAll('\\', '/'));

const files = [...list('.github/ISSUE_TEMPLATE'), ...list('templates')].filter(
  (file) => !path.basename(file).startsWith('config.'),
);
const markdown = files.filter((file) => file.endsWith('.md'));
const forms = files.filter((file) => file.endsWith('.yml'));
const readme = read('README.md');
const localLinks = (text) => [...text.matchAll(/\]\((?!https?:|#)([^)]+)\)/g)].map((match) => match[1]);
const links = localLinks(readme);
const isText = (value) => typeof value === 'string' && value.trim() !== '';

function parseMarkdown(file) {
  const match = read(file).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  assert.ok(match, 'front matter is missing');
  return { meta: yaml.load(match[1]), body: match[2] };
}

function assertUnique(values, what) {
  const repeated = values.filter((value, index) => values.indexOf(value) !== index);
  assert.deepEqual(repeated, [], `duplicate ${what}`);
}

test('the collection contains only supported files', () => {
  assert.ok(markdown.length > 0 && forms.length > 0);
  assert.deepEqual(files.filter((file) => !/\.(md|yml)$/.test(file)), []);
});

for (const file of markdown) {
  test(`Markdown template: ${file}`, () => {
    const { meta, body } = parseMarkdown(file);
    for (const key of ['name', 'about', 'title', 'labels']) {
      assert.ok(isText(meta[key]), `${key} is missing`);
    }
    assert.ok(body.trim(), 'body is empty');
    assert.equal(body.split('<!--').length, body.split('-->').length, 'unclosed comment');
    assert.equal((body.match(/^```/gm) ?? []).length % 2, 0, 'unclosed code block');
  });
}

for (const file of forms) {
  test(`Issue form: ${file}`, () => {
    const form = yaml.load(read(file));
    assert.ok(isText(form.name), 'name is missing');
    assert.ok(isText(form.description), 'description is missing');
    assert.ok(Array.isArray(form.labels) && form.labels.every(isText), 'labels must be a list');
    assert.ok(Array.isArray(form.body) && form.body.length > 0, 'body is empty');

    const fields = form.body.filter((item) => item.type !== 'markdown');
    assert.ok(fields.length > 0, 'a form needs at least one input field');
    assertUnique(fields.map((item) => item.id), 'id');
    assertUnique(fields.map((item) => item.attributes.label), 'label');

    for (const item of form.body) {
      assert.ok(
        ['markdown', 'input', 'textarea', 'dropdown', 'checkboxes'].includes(item.type),
        `unsupported field type: ${item.type}`,
      );
      if (item.type === 'markdown') {
        assert.ok(isText(item.attributes.value), 'markdown value is missing');
        continue;
      }
      assert.match(item.id, /^[A-Za-z0-9_-]+$/);
      assert.ok(isText(item.attributes.label), `${item.id}: label is missing`);
      if (item.type === 'dropdown' || item.type === 'checkboxes') {
        const options = item.attributes.options ?? [];
        const labels = options.map((option) => (item.type === 'checkboxes' ? option.label : option));
        // An unquoted Yes or No can become a boolean, which GitHub rejects.
        assert.ok(labels.length > 0 && labels.every(isText), `${item.id}: options must be text`);
        assertUnique(labels, `option in ${item.id}`);
      }
    }
  });
}

test('template names are unique within each format', () => {
  const inTemplates = (file) => file.startsWith('templates/');
  assertUnique(markdown.filter(inTemplates).map((file) => parseMarkdown(file).meta.name), 'Markdown name');
  assertUnique(forms.map((file) => yaml.load(read(file)).name), 'form name');
});

test('the example chooser config has valid contact links', () => {
  const config = yaml.load(read('templates/config.example.yml'));
  assert.equal(typeof config.blank_issues_enabled, 'boolean');
  for (const link of config.contact_links) {
    assert.ok(isText(link.name) && isText(link.about));
    assert.equal(new URL(link.url).protocol, 'https:');
  }
});

test('README lists every template exactly once', () => {
  const listed = links.filter((link) => files.includes(link));
  assert.deepEqual(listed.toSorted(), files.toSorted());
});

for (const file of fs.readdirSync(root).filter((name) => name.endsWith('.md'))) {
  test(`${file} links point to existing files`, () => {
    assert.deepEqual(localLinks(read(file)).filter((link) => !fs.existsSync(path.join(root, link))), []);
  });
}

test('README states the correct number of templates', () => {
  assert.equal(Number(readme.match(/This collection has (\d+) templates/)?.[1]), files.length);
});

test('plugin and marketplace manifests agree', () => {
  const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
  const marketplace = JSON.parse(read('.claude-plugin/marketplace.json'));
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
  const entry = marketplace.plugins.find((item) => item.name === plugin.name);
  assert.ok(entry, 'plugin is missing from the marketplace');
  assert.equal(entry.source, './');
  assert.ok(readme.includes(`/plugin install ${plugin.name}@${marketplace.name}`));
});

test('the newest CHANGELOG version matches the plugin version', () => {
  const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
  assert.equal(latestRelease(read('CHANGELOG.md')).version, plugin.version);
});

test('release notes contain only the newest released section', () => {
  const changelog =
    '# Changelog\n\n## Unreleased\n\n- Later\n\n## 1.1.0 - 2027-02-01\n\n### Added\n\n- New\n\n## 1.0.0 - 2027-01-01\n\n- Old\n';
  const expected = { version: '1.1.0', notes: '### Added\n\n- New' };
  assert.deepEqual(latestRelease(changelog), expected);
  assert.deepEqual(latestRelease(changelog.replaceAll('\n', '\r\n')), expected);
  assert.throws(() => latestRelease('## 1.0.0 - 2027-01-01\n'), /no notes/);
  assert.throws(() => latestRelease('## Unreleased\n\n- Later\n'), /no released version/);
});

test('skill metadata is valid and its paths exist', () => {
  const { meta, body } = parseMarkdown('skills/issue-templates/SKILL.md');
  assert.equal(meta.name, 'issue-templates');
  assert.ok(isText(meta.description));
  const paths = [...body.matchAll(/`\$\{CLAUDE_PLUGIN_ROOT\}\/([^`<]+)/g)].map((match) => match[1]);
  assert.ok(paths.length > 0);
  for (const file of paths) assert.ok(fs.existsSync(path.join(root, file)), `${file} does not exist`);
});
