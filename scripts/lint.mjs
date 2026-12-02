import { readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const dirs = ['site', 'scripts', 'tests'];
let errors = 0;
for (const dir of dirs) {
  for (const name of readdirSync(dir)) {
    if (!/\.(m?js)$/.test(name)) continue;
    const file = join(dir, name);
    const check = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    if (check.status !== 0) { console.error(check.stderr); errors++; }
    const lines = readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, index) => {
      const issues = [];
      if (/^\s*var\s/.test(line)) issues.push('no-var: use const or let');
      if (/\s+$/.test(line)) issues.push('no-trailing-spaces');
      if (/^\t/.test(line)) issues.push('no-tabs: use spaces for indentation');
      for (const issue of issues) { console.error(`${file}:${index + 1}: ${issue}`); errors++; }
    });
    console.log(`Checked ${file}`);
  }
}
if (errors) { console.error(`Lint failed: ${errors} error(s).`); process.exitCode = 1; }
else console.log('Lint passed: syntax and style checks successful.');
