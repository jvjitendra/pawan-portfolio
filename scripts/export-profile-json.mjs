import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';

const root = process.cwd();
const profileTsPath = path.join(root, 'src', 'data', 'profile.ts');
const outJsonPath = path.join(root, 'scripts', 'profile.generated.json');

const source = fs.readFileSync(profileTsPath, 'utf8');
const transpiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
    esModuleInterop: true
  }
});

const moduleObj = { exports: {} };
const require = createRequire(import.meta.url);
const fn = new Function('exports', 'require', 'module', transpiled.outputText);
fn(moduleObj.exports, require, moduleObj);

const profileData = moduleObj.exports.profileData;
if (!profileData) {
  throw new Error('Failed to export profileData from src/data/profile.ts');
}

fs.writeFileSync(outJsonPath, JSON.stringify(profileData, null, 2), 'utf8');
console.log(`Exported centralized profile data to ${outJsonPath}`);
