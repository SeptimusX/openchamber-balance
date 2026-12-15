#!/usr/bin/env node
// Apply or remove the local OpenChamber header balance/quota indicator.
//
// Usage:
//   node host-patch/apply.mjs [--web-dist <path>]
//   node host-patch/apply.mjs --uninstall [--web-dist <path>]
//
// OpenChamber updates replace files under its resources/web-dist directory, so
// run this again after updating the app.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const sourceFile = path.join(here, 'oc-balance-header.js');
const SCRIPT_FILE = 'oc-balance-header.js';
const MARKER = '<!-- openchamber-balance header indicator (local customization) -->';

const args = process.argv.slice(2);
const uninstall = args.includes('--uninstall');
const pathFlagIndex = args.indexOf('--web-dist');
const explicitWebDist = pathFlagIndex >= 0 ? args[pathFlagIndex + 1] : process.env.OPENCHAMBER_WEB_DIST;

function candidates() {
  const home = os.homedir();
  const list = [];
  if (process.platform === 'win32') {
    const local = process.env.LOCALAPPDATA || path.join(home, 'AppData', 'Local');
    list.push(path.join(local, 'Programs', '@openchamberelectron', 'resources', 'web-dist'));
    list.push(path.join(local, 'Programs', 'OpenChamber', 'resources', 'web-dist'));
  } else if (process.platform === 'darwin') {
    list.push('/Applications/OpenChamber.app/Contents/Resources/web-dist');
    list.push(path.join(home, 'Applications', 'OpenChamber.app', 'Contents', 'Resources', 'web-dist'));
  } else {
    list.push('/opt/OpenChamber/resources/web-dist');
    list.push('/usr/lib/openchamber/resources/web-dist');
    list.push('/usr/share/openchamber/resources/web-dist');
  }
  return list;
}

function findWebDist() {
  if (explicitWebDist) return path.resolve(explicitWebDist);
  for (const dir of candidates()) {
    if (fs.existsSync(path.join(dir, 'index.html')) && fs.statSync(path.join(dir, 'assets')).isDirectory()) {
      return dir;
    }
  }
  throw new Error(
    'OpenChamber web-dist not found. Pass --web-dist <path to resources/web-dist> or set OPENCHAMBER_WEB_DIST.',
  );
}

function stripInjected(html) {
  const escapedMarker = MARKER.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `(?:\\r?\\n)?[ \\t]*${escapedMarker}[ \\t]*(?:\\r?\\n)?[ \\t]*<script defer src="/assets/oc-balance-header\\.js(?:\\?v=[^"]*)?"><\\/script>[ \\t]*`,
    'g',
  );
  return html.replace(pattern, '');
}

const webDist = findWebDist();
const indexPath = path.join(webDist, 'index.html');
const assetsDir = path.join(webDist, 'assets');
const installedAsset = path.join(assetsDir, SCRIPT_FILE);

if (uninstall) {
  const html = fs.readFileSync(indexPath, 'utf8');
  const eol = html.includes('\r\n') ? '\r\n' : '\n';
  const next = stripInjected(html).replace(/(?:\r?\n){3,}/g, `${eol}${eol}`);
  fs.writeFileSync(indexPath, next, 'utf8');
  if (fs.existsSync(installedAsset)) fs.rmSync(installedAsset, { force: true });
  console.log(`Removed header indicator from ${webDist}`);
  process.exit(0);
}

if (!fs.existsSync(sourceFile)) {
  throw new Error(`Missing ${sourceFile}`);
}

const source = fs.readFileSync(sourceFile, 'utf8');
const version = crypto.createHash('sha256').update(source).digest('hex').slice(0, 10);
fs.mkdirSync(assetsDir, { recursive: true });
fs.writeFileSync(installedAsset, source, 'utf8');

const html = fs.readFileSync(indexPath, 'utf8');
const eol = html.includes('\r\n') ? '\r\n' : '\n';
const stripped = stripInjected(html);
const closing = stripped.lastIndexOf('</body>');
if (closing < 0) throw new Error(`Could not find </body> in ${indexPath}`);
const indent = '    ';
const block = `${indent}${MARKER}${eol}${indent}<script defer src="/assets/${SCRIPT_FILE}?v=${version}"></script>${eol}${eol}`;
const before = stripped.slice(0, closing).replace(/(?:\r?\n)*$/, eol);
const next = `${before}${eol}${block}${stripped.slice(closing)}`;
fs.writeFileSync(indexPath, next, 'utf8');

console.log(`Applied header indicator v=${version} to ${webDist}`);
console.log(`  script: ${installedAsset}`);
console.log(`  html:   ${indexPath}`);
