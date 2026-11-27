import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { build } from 'esbuild';

const root = process.cwd();
const profileTsPath = path.join(root, 'src', 'data', 'profile.ts');
const outJsonPath = path.join(root, 'scripts', 'profile.generated.json');

const bundled = await build({
  entryPoints: [profileTsPath],
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'cjs',
  write: false
});

const moduleObj = { exports: {} };
const require = createRequire(import.meta.url);
const fn = new Function('exports', 'require', 'module', bundled.outputFiles[0].text);
fn(moduleObj.exports, require, moduleObj);

const profileData = moduleObj.exports.profileData;
if (!profileData) {
  throw new Error('Failed to export profileData from src/data/profile.ts');
}

fs.writeFileSync(outJsonPath, JSON.stringify(profileData, null, 2), 'utf8');
console.log(`Exported centralized profile data from verifiedProfile.ts -> ${outJsonPath}`);
