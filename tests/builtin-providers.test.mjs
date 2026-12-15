import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const project = fileURLToPath(new URL('..', import.meta.url));

test('built-in DeepSeek balance and Kimi quota work in the sidebar and quota card', async (t) => {
  const fixture = await mkdtemp(path.join(os.tmpdir(), 'balance-builtin-test-'));
  const dataDir = path.join(fixture, '.local/share/opencode');
  await mkdir(dataDir, { recursive: true });
  await writeFile(path.join(dataDir, 'auth.json'), JSON.stringify({
    deepseek: { type: 'api', key: 'deepseek-fixture-key' },
    'kimi-code-plan-cn': { type: 'api', key: 'kimi-fixture-key' },
  }));

  let kimiLegacy = false;
  const seenAuth = {};
  const upstream = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    seenAuth[req.url] = req.headers.authorization;
    if (req.url === '/deepseek') {
      res.end(JSON.stringify({
        is_available: true,
        balance_infos: [{ currency: 'CNY', total_balance: '88.50', granted_balance: '8.50', topped_up_balance: '80.00' }],
      }));
      return;
    }
    if (req.url === '/kimi') {
      if (kimiLegacy) {
        res.end(JSON.stringify({
          limits: [{ window: { duration: 300, timeUnit: 'TIME_UNIT_MINUTE' }, detail: { limit: '100', remaining: '75', resetTime: '2027-01-02T03:04:05Z' } }],
        }));
        return;
      }
      res.end(JSON.stringify({
        usages: {
          limit_5h: { used_ratio: 0.125, reset_time: '2027-01-02T03:04:05Z' },
          limit_7d: { used_ratio: 0.5, reset_time: '2027-01-03T03:04:05Z' },
          limit_month_total: { used_ratio: 0.7622, reset_time: '2027-01-01T01:09:06Z' },
          limit_month_code: { used_ratio: 0.9, reset_time: '2027-01-01T01:09:06Z' },
        },
      }));
      return;
    }
    res.writeHead(404);
    res.end('{}');
  });
  upstream.listen(0, '127.0.0.1');
  await once(upstream, 'listening');
  const base = `http://127.0.0.1:${upstream.address().port}`;

  const prelude = path.join(fixture, 'isolate.cjs');
  await writeFile(prelude, `
    require('node:os').homedir = () => ${JSON.stringify(fixture)};
    require('node:module').syncBuiltinESMExports();
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (input, init) => {
      const url = String(input);
      if (url === 'https://api.deepseek.com/user/balance') return originalFetch(${JSON.stringify(base + '/deepseek')}, init);
      if (url === 'https://api.kimi.com/coding/v1/usages') return originalFetch(${JSON.stringify(base + '/kimi')}, init);
      if (new URL(url).origin !== ${JSON.stringify(base)}) throw new Error('External network blocked by isolated test');
      return originalFetch(input, init);
    };
  `);

  const reservation = http.createServer();
  reservation.listen(0, '127.0.0.1');
  await once(reservation, 'listening');
  const port = reservation.address().port;
  await new Promise((resolve) => reservation.close(resolve));
  const token = 'fixture-host-token';
  const child = spawn(process.execPath, ['--require', prelude, path.join(project, 'service/main.js')], {
    env: {
      ...process.env,
      HOME: fixture,
      USERPROFILE: fixture,
      OPENCODE_CONFIG_DIR: path.join(fixture, '.config/opencode'),
      XDG_CONFIG_HOME: path.join(fixture, '.config'),
      OPENCODE_DB: 'opencode.db',
      OPENCHAMBER_SERVICE_PORT: String(port),
      OPENCHAMBER_SERVICE_TOKEN: token,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let logs = '';
  child.stdout.on('data', (chunk) => { logs += chunk; });
  child.stderr.on('data', (chunk) => { logs += chunk; });
  t.after(async () => {
    if (child.exitCode === null) { child.kill(); await once(child, 'exit'); }
    upstream.closeAllConnections();
    await new Promise((resolve) => upstream.close(resolve));
    await rm(fixture, { recursive: true, force: true });
  });

  const call = async (route, body) => {
    const response = await fetch(`http://127.0.0.1:${port}${route}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { Authorization: `Bearer ${token}`, ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    return { status: response.status, data: await response.json() };
  };

  let ready = false;
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try { ready = (await call('/health')).status === 200; if (ready) break; } catch { /* starting */ }
    if (child.exitCode !== null) throw new Error(`Service exited: ${logs}`);
    await delay(25);
  }
  assert.ok(ready, 'service starts');

  const balances = await call('/balances?refresh=1');
  assert.equal(balances.status, 200);
  const deepseek = balances.data.providers.find((item) => item.id === 'deepseek');
  assert.equal(deepseek.ok, true);
  assert.equal(deepseek.balance.value, 88.5);
  assert.equal(deepseek.balance.unit, 'CNY');
  assert.equal(deepseek.balance.label, '¥88.50');
  assert.match(deepseek.detail, /充值余额 ¥80\.00/);
  assert.match(deepseek.detail, /赠送余额 ¥8\.50/);
  const kimi = balances.data.providers.find((item) => item.id === 'kimi-for-coding');
  assert.equal(kimi.ok, true);
  assert.deepEqual(kimi.windows.map((item) => [item.label, item.usedPercent]), [
    ['5 小时', 12.5],
    ['每周', 50],
    ['每月', 76.22],
  ]);
  assert.equal(kimi.windows[2].resetAt, Date.parse('2027-01-01T01:09:06Z'));
  assert.equal(seenAuth['/deepseek'], 'Bearer deepseek-fixture-key');
  assert.equal(seenAuth['/kimi'], 'Bearer kimi-fixture-key');
  assert.equal(logs.includes('fixture-key'), false);

  const quota = await call('/quota', {
    v: 1,
    requestId: 'quota-builtins',
    method: 'usage.read',
    provider: 'ext-balance',
    input: {
      credentials: {
        deepseek: { type: 'api', key: 'deepseek-fixture-key' },
        'kimi-code-plan-cn': { type: 'api', key: 'kimi-fixture-key' },
      },
    },
  });
  assert.equal(quota.status, 200);
  assert.equal(quota.data.ok, true);
  assert.equal(quota.data.data.usage.windows['DeepSeek · 余额'].valueLabel, '¥88.50');
  assert.equal(quota.data.data.usage.windows['Kimi for Coding · 5 小时'].usedPercent, 12.5);
  assert.equal(quota.data.data.usage.windows['Kimi for Coding · 每月'].usedPercent, 76.22);

  kimiLegacy = true;
  const legacy = await call('/balances?refresh=1');
  const legacyKimi = legacy.data.providers.find((item) => item.id === 'kimi-for-coding');
  assert.deepEqual(legacyKimi.windows.map((item) => [item.label, item.usedPercent, item.detail]), [
    ['5 小时', 25, '25 / 100'],
  ]);
});
