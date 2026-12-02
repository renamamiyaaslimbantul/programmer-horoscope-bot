import fs from 'node:fs';
import path from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const line = 'Scorpio: Mercury is in retrograde, so the "quick two-line hotfix" you push at 4:58 PM will summon a 2019 TODO comment that now owns production.\n';
fs.writeFileSync(path.join(outDir, 'entry.txt'), line, { encoding: 'utf8', mode: 0o644 });
