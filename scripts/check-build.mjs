import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { profile, projects, experience } from '../src/data/portfolioData.js';

const dist = new URL('../dist/', import.meta.url);
const html = fs.readFileSync(new URL('index.html', dist), 'utf8');
const base = '/Vipin-portfolio/';
const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(x => x[1]).filter(x => x.startsWith(base));
assert.ok(refs.some(x => x.endsWith('.js')), 'compiled JS is linked');
assert.ok(refs.some(x => x.endsWith('.css')), 'compiled CSS is linked');
for (const ref of refs) assert.ok(fs.existsSync(new URL(ref.slice(base.length), dist)), ref);
assert.ok(!html.includes('VipinBhardwaj-portfolio'), 'old GitHub Pages path is removed');
assert.ok(html.includes('https://vipin-07.github.io/Vipin-portfolio/'));

for (const asset of [profile.avatar, profile.resume, ...projects.map(p => p.image), ...experience.flatMap(e => [e.image, e.pdf])].filter(Boolean)) {
  assert.ok(fs.existsSync(path.resolve('dist', asset)), asset);
}
assert.equal(projects.length, 4);
for (const project of projects) assert.match(project.repoUrl, /^https:\/\/github\.com\/Vipin-07\//);
assert.ok(!projects.some(project => JSON.stringify(project).includes('95%')), 'unverified validation metric removed');
const erpSource = fs.readFileSync(new URL('../src/components/CampusERP.jsx', import.meta.url), 'utf8');
assert.match(erpSource, /NO LIVE DATA/);
assert.match(erpSource, /Private repository/);
assert.ok(!/onrender\.com|\/api\//.test(erpSource), 'ERP preview never points to a private implementation or live endpoint');
assert.ok(fs.existsSync(new URL('../src/components/Signature3D.jsx', import.meta.url)), '3D signature scene exists');
const sceneSource = fs.readFileSync(new URL('../src/components/Signature3D.jsx', import.meta.url), 'utf8');
assert.match(sceneSource, /ExtrudeGeometry/);
assert.match(sceneSource, /prefers-reduced-motion/);
assert.ok(fs.readdirSync(new URL('assets/', dist)).some(name => name.startsWith('three.module-') && name.endsWith('.js')), 'lazy 3D renderer is included');
console.log('Production base path, built bundles, public assets and project URLs passed.');
