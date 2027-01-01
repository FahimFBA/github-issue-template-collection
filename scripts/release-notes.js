import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

// Returns the newest "## 1.2.3 - YYYY-MM-DD" section. Other headings, such as "## Unreleased", are ignored.
export function latestRelease(changelog) {
  const sections = changelog.replaceAll('\r\n', '\n').split(/^## /m).slice(1);
  for (const section of sections) {
    const [heading, ...lines] = section.split('\n');
    const version = heading.match(/^(\d+\.\d+\.\d+) - \d{4}-\d{2}-\d{2}\s*$/)?.[1];
    if (!version) continue;
    const notes = lines.join('\n').trim();
    if (!notes) throw new Error(`CHANGELOG.md has no notes for ${version}`);
    return { version, notes };
  }
  throw new Error('CHANGELOG.md has no released version');
}

// Usage: node scripts/release-notes.js <notes-file>
// Writes the notes to the file and prints the version.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { version, notes } = latestRelease(fs.readFileSync('CHANGELOG.md', 'utf8'));
  fs.writeFileSync(process.argv[2], `${notes}\n`);
  console.log(version);
}
