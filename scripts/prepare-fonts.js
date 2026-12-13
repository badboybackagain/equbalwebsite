import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

// Self-host the approved Fontshare files without redistributing fonts in Git.
const fonts = [
  {
    "name": "light",
    "url": "https://cdn.fontshare.com/wf/D7WD5OXZFWQ5T76HSPWAC7MNKAJXE2YG/LUGNSPO5YC34ABNB2O6K7AFDSOJZT56V/WNDVG7O66ENLOD43GS7FBUCC4KMT5OM2.woff2",
    "sha256": "8a24f395b65048dea9dece6444525fa3adf180057d82c3f831095bff3feda5a0"
  },
  {
    "name": "regular",
    "url": "https://cdn.fontshare.com/wf/TTX2Z3BF3P6Y5BQT3IV2VNOK6FL22KUT/7QYRJOI3JIMYHGY6CH7SOIFRQLZOLNJ6/KFIAZD4RUMEZIYV6FQ3T3GP5PDBDB6JY.woff2",
    "sha256": "50dca57f0b77918e0fb7dac998c3f5ef6b0c2a29657da97658a04f98ac532fc5"
  },
  {
    "name": "medium",
    "url": "https://cdn.fontshare.com/wf/P2LQKHE6KA6ZP4AAGN72KDWMHH6ZH3TA/ZC32TK2P7FPS5GFTL46EU6KQJA24ZYDB/7AHDUZ4A7LFLVFUIFSARGIWCRQJHISQP.woff2",
    "sha256": "af02a72246f53ad49c44a591921edbd39ec8258a03d8cc2e0532aa1e497e85b4"
  }
];
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

await mkdir('public/fonts', { recursive: true });
for (const { name, url, sha256 } of fonts) {
  const file = 'public/fonts/satoshi-' + name + '.woff2';
  const existing = await readFile(file).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (existing && digest(existing) === sha256) continue;

  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error('Fontshare returned HTTP ' + response.status + ' for ' + file);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (digest(bytes) !== sha256) throw new Error('Unexpected font contents for ' + file);
  await writeFile(file, bytes);
}
