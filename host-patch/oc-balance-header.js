(function () {
  'use strict';
  if (window.__OC_BALANCE_HEADER_LOADED__) return;
  window.__OC_BALANCE_HEADER_LOADED__ = true;

  var STYLE_ID = 'oc-balance-header-style';
  var HOST_ID = 'oc-balance-header';
  var REFRESH_MS = 180000;
  var ICONS = {
    deepseek: {
      viewBox: '0 0 24 24',
      inner: '<path d="M3.5 12.2c1.2-3.7 4.7-6.2 8.7-6.2 3.1 0 5.6 1.3 7.3 3.4-.9-.2-1.9-.1-2.8.4 1.5 1 2.6 2.4 3.1 4.1-2.2-.8-4.1-.5-5.7.7-1.7 1.3-3.8 2-6.1 1.7-2.5-.3-4.5-1.8-4.5-4.1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="8.2" cy="10.8" r="1" fill="currentColor"/><path d="M14 14.3c1.1-.3 2.2-1 3.2-2 1.2-1.2 2.7-1.8 4.3-1.7-.8 1.3-1.1 2.7-.9 4.2-1.3-.4-2.6-.4-3.8.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    },
    kimi: {
      viewBox: '0 0 24 24',
      inner: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 7.5v9M8.5 12l5.2-4.5M8.5 12l5.6 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="7.6" r="1.1" fill="currentColor"/>',
    },
    command: {
      viewBox: '0 0 24 24',
      inner: '<path d="M8 2.4C5.7 2.45 4.35 2.75 3.45 3.7C2.55 4.65 2.3 6.1 2.25 8.35C2.2 10.15 2.2 13.85 2.25 15.65C2.3 17.9 2.55 19.35 3.45 20.3C4.35 21.25 5.7 21.55 8 21.6C9.9 21.65 14.1 21.65 16 21.6C18.3 21.55 19.65 21.25 20.55 20.3C21.45 19.35 21.7 17.9 21.75 15.65C21.8 13.85 21.8 10.15 21.75 8.35C21.7 6.1 21.45 4.65 20.55 3.7C19.65 2.75 18.3 2.45 16 2.4C14.1 2.35 9.9 2.35 8 2.4Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 8H14V6.5C14 4.567 15.567 3 17.5 3C19.433 3 21 4.567 21 6.5C21 8.433 19.433 10 17.5 10H16V14H17.5C19.433 14 21 15.567 21 17.5C21 19.433 19.433 21 17.5 21C15.567 21 14 19.433 14 17.5V16H10V17.5C10 19.433 8.433 21 6.5 21C4.567 21 3 19.433 3 17.5C3 15.567 4.567 14 6.5 14H8V10H6.5C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5V8ZM8 8V6.5C8 5.67157 7.32843 5 6.5 5C5.67157 5 5 5.67157 5 6.5C5 7.32843 5.67157 8 6.5 8H8ZM8 16H6.5C5.67157 16 5 16.6716 5 17.5C5 18.3284 5.67157 19 6.5 19C7.32843 19 8 18.3284 8 17.5V16ZM16 8H17.5C18.3284 8 19 7.32843 19 6.5C19 5.67157 18.3284 5 17.5 5C16.6716 5 16 5.67157 16 6.5V8ZM16 16V17.5C16 18.3284 16.6716 19 17.5 19C18.3284 19 19 18.3284 19 17.5C19 16.6716 18.3284 16 17.5 16H16ZM10 10V14H14V10H10Z" fill="currentColor" transform="translate(4.56 4.56) scale(.62)"/>',
    },
    stepfun: {
      viewBox: '0 0 28 28',
      inner: '<path d="M14 0C6.272 0 0 6.272 0 14C0 21.728 6.272 28 14 28C21.728 28 28 21.728 28 14C28 6.272 21.728 0 14 0ZM10.22 22.876H5.11V17.766H10.22V22.876ZM16.548 22.876H11.438V17.766H16.548V22.876ZM16.548 16.562H11.438V11.438H16.548V16.562ZM16.548 10.234H11.438V5.124H16.548V10.234ZM22.876 10.234H17.766V5.11H22.876V10.234Z" fill="currentColor"/>',
    },
    relay: {
      viewBox: '0 0 24 24',
      inner: '<path d="M4.5 7.5A2.5 2.5 0 0 1 7 5h10a2.5 2.5 0 0 1 2.5 2.5v2A2.5 2.5 0 0 1 17 12H7a2.5 2.5 0 0 1-2.5-2.5v-2Zm0 7A2.5 2.5 0 0 1 7 12h10a2.5 2.5 0 0 1 2.5 2.5v2A2.5 2.5 0 0 1 17 19H7a2.5 2.5 0 0 1-2.5-2.5v-2Z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><circle cx="8" cy="8.5" r="1.15" fill="currentColor"/><circle cx="8" cy="15.5" r="1.15" fill="currentColor"/><path d="M12 8.5h4.5M12 15.5h4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    },
  };

  function iconFor(provider) {
    var id = String((provider && provider.id) || '');
    if (id === 'deepseek') return ICONS.deepseek;
    if (id.indexOf('kimi') === 0) return ICONS.kimi;
    if (id === 'command-code') return ICONS.command;
    if (id.indexOf('stepfun') === 0) return ICONS.stepfun;
    return ICONS.relay;
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '#oc-balance-header{display:flex;align-items:center;gap:2px;margin-inline-end:4px;min-width:0;max-width:48vw;overflow:hidden;-webkit-app-region:no-drag;app-region:no-drag}',
      '#oc-balance-header .oc-bh-chip{display:inline-flex;align-items:center;gap:2px;height:24px;padding:0 6px;border:0;border-radius:6px;background:transparent;color:var(--muted-foreground);font:inherit;font-size:12px;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;cursor:pointer;flex:0 0 auto;transition:background-color .15s,color .15s}',
      '#oc-balance-header .oc-bh-chip:hover{color:var(--foreground);background:color-mix(in srgb,var(--foreground) 7%,transparent)}',
      '#oc-balance-header .oc-bh-chip[data-tone="warning"]{color:var(--status-warning)}',
      '#oc-balance-header .oc-bh-chip[data-tone="error"]{color:var(--status-error)}',
      '#oc-balance-header .oc-bh-name{font-weight:700;color:inherit;flex:0 0 auto}',
      '#oc-balance-header .oc-bh-text{display:inline-block;max-width:180px;overflow:hidden;text-overflow:ellipsis}',
      '@media (max-width:1100px){#oc-balance-header .oc-bh-text{max-width:100px}}',
      '@media (max-width:860px){#oc-balance-header{display:none !important}}',
    ].join('');
    document.head.appendChild(style);
  }

  function displayName(provider) {
    var id = String((provider && provider.id) || '');
    var name = String((provider && provider.name) || id);
    if (id === 'deepseek') return 'Deepseek';
    if (id.indexOf('kimi') === 0) return 'Kimi';
    if (/^apikey\.fan$/i.test(name.trim())) return 'Apikey.fan';
    return name;
  }

  function shortLabel(label) {
    return String(label || '').replace(/\s+/g, '')
      .replace(/^5小时$/, '5h')
      .replace(/^每周$/, '周')
      .replace(/^每月$/, '月');
  }

  function isKimiProvider(provider) {
    return String((provider && provider.id) || '').indexOf('kimi') === 0;
  }

  function remainingPercentOf(w) {
    var remaining = Number(w && w.remainingPercent);
    if (Number.isFinite(remaining)) return remaining;
    var used = Number(w && w.usedPercent);
    return Number.isFinite(used) ? 100 - used : NaN;
  }

  function formatPercent(value) {
    var n = Number(value);
    if (!Number.isFinite(n)) return '—';
    return Math.round(n) + '%';
  }

  function formatExactPercent(value) {
    var n = Number(value);
    if (!Number.isFinite(n)) return '—';
    return String(Math.round(n * 100) / 100) + '%';
  }

  function providerText(provider) {
    if (Array.isArray(provider.windows) && provider.windows.length > 0) {
      var showRemaining = isKimiProvider(provider);
      return provider.windows.map(function (w) {
        var percent = showRemaining ? remainingPercentOf(w) : w.usedPercent;
        return shortLabel(w.label) + ' ' + formatPercent(percent);
      }).join(' · ');
    }
    if (provider.balance && typeof provider.balance.label === 'string' && provider.balance.label) {
      return provider.balance.label;
    }
    if (!provider.ok && provider.error) return '—';
    if (provider.detail) return provider.detail;
    return '—';
  }

  function providerTone(provider) {
    if (!provider.ok) return 'error';
    var windows = Array.isArray(provider.windows) ? provider.windows : [];
    if (windows.some(function (w) { return Number(w.usedPercent) >= 90; })) return 'error';
    if (windows.some(function (w) { return Number(w.usedPercent) >= 70; })) return 'warning';
    return '';
  }

  function providerTooltip(provider) {
    var lines = [];
    lines.push(displayName(provider) + (provider.plan ? ' · ' + provider.plan : ''));
    if (provider.balance && provider.balance.label) {
      lines.push((provider.balance.unit === '积分' ? '剩余积分' : '可用余额') + '：' + provider.balance.label);
    }
    var windows = Array.isArray(provider.windows) ? provider.windows : [];
    var showRemaining = isKimiProvider(provider);
    windows.forEach(function (w) {
      var percent = showRemaining ? remainingPercentOf(w) : w.usedPercent;
      var line = String(w.label || '额度') + (showRemaining ? '：' : '：已用 ') + formatExactPercent(percent);
      if (w.resetAtText) line += '（' + w.resetAtText + ' 重置）';
      lines.push(line);
    });
    if (provider.detail) lines.push(String(provider.detail));
    if (!provider.ok && provider.error) lines.push('查询失败：' + provider.error);
    lines.push('点击刷新');
    return lines.join('\n');
  }

  var providers = [];
  var hostEl = null;
  var inFlight = false;
  var lastLoaded = 0;

  function getHost() {
    if (hostEl) return hostEl;
    var existing = document.getElementById(HOST_ID);
    if (existing) { hostEl = existing; return hostEl; }
    hostEl = document.createElement('div');
    hostEl.id = HOST_ID;
    hostEl.className = 'oc-bh';
    hostEl.setAttribute('role', 'group');
    hostEl.setAttribute('aria-label', '余额与额度');
    hostEl.style.display = 'none';
    return hostEl;
  }

  function render() {
    var host = getHost();
    while (host.firstChild) host.removeChild(host.firstChild);
    if (providers.length === 0) {
      host.style.display = 'none';
      return;
    }
    host.style.display = 'flex';
    providers.forEach(function (provider) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'oc-bh-chip';
      var tone = providerTone(provider);
      if (tone) chip.dataset.tone = tone;
      var tooltip = providerTooltip(provider);
      chip.title = tooltip;
      var name = displayName(provider);
      chip.setAttribute('aria-label', name + '：' + providerText(provider));
      var nameEl = document.createElement('span');
      nameEl.className = 'oc-bh-name';
      nameEl.textContent = name + '：';
      var text = document.createElement('span');
      text.className = 'oc-bh-text';
      text.textContent = providerText(provider);
      chip.appendChild(nameEl);
      chip.appendChild(text);
      chip.addEventListener('click', function () { void load(true); });
      host.appendChild(chip);
    });
  }

  function ensureMounted() {
    var header = document.querySelector('header');
    if (!header) return;
    var toggle = header.querySelector('[data-work-status-toggle="true"]');
    var group = toggle && toggle.parentElement;
    if (!group) return;
    var host = getHost();
    var contextButton = null;
    var buttons = group.querySelectorAll('button');
    for (var i = 0; i < buttons.length; i += 1) {
      var label = buttons[i].getAttribute('aria-label') || '';
      if (/上下文用量|context usage/i.test(label)) { contextButton = buttons[i]; break; }
    }
    var before = contextButton || toggle;
    if (host.parentElement !== group || host.nextElementSibling !== before) {
      group.insertBefore(host, before);
    }
  }

  function apiEndpointCandidates() {
    var out = [];
    var apiBase = typeof window.__OPENCHAMBER_API_BASE_URL__ === 'string' ? window.__OPENCHAMBER_API_BASE_URL__.trim() : '';
    var localOrigin = typeof window.__OPENCHAMBER_LOCAL_ORIGIN__ === 'string' ? window.__OPENCHAMBER_LOCAL_ORIGIN__.trim() : '';
    if (apiBase) out.push(apiBase.replace(/\/+$/, '') + '/api/guests/balance/service/request');
    if (/^https?:$/.test(location.protocol)) {
      out.push(location.origin + '/api/guests/balance/service/request');
    } else if (localOrigin) {
      out.push(localOrigin.replace(/\/+$/, '') + '/api/guests/balance/service/request');
    }
    return out.filter(function (value, index, arr) { return arr.indexOf(value) === index; });
  }

  function requestHeaders() {
    var headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
    var runtimeHeaders = window.__OPENCHAMBER_RUNTIME_HEADERS__;
    if (runtimeHeaders && typeof runtimeHeaders === 'object') {
      Object.keys(runtimeHeaders).forEach(function (key) {
        if (typeof runtimeHeaders[key] === 'string') headers[key] = runtimeHeaders[key];
      });
    }
    var token = typeof window.__OPENCHAMBER_CLIENT_TOKEN__ === 'string' ? window.__OPENCHAMBER_CLIENT_TOKEN__.trim() : '';
    if (token) headers.Authorization = 'Bearer ' + token;
    return headers;
  }

  function load(force) {
    if (inFlight) return Promise.resolve();
    inFlight = true;
    var payload = { method: 'GET', path: '/balances' };
    if (force) payload.query = { refresh: '1' };
    var urls = apiEndpointCandidates();
    function tryNext(index) {
      if (index >= urls.length) return Promise.resolve();
      return fetch(urls[index], {
        method: 'POST',
        credentials: 'same-origin',
        headers: requestHeaders(),
        body: JSON.stringify(payload),
      }).then(function (res) {
        if (!res.ok) return tryNext(index + 1);
        return res.json().then(function (envelope) {
          if (!envelope || envelope.status !== 200 || typeof envelope.body !== 'string') return tryNext(index + 1);
          var data = null;
          try { data = JSON.parse(envelope.body); } catch (error) { data = null; }
          if (!data || !Array.isArray(data.providers)) return tryNext(index + 1);
          providers = data.providers;
          lastLoaded = Date.now();
          render();
        });
      }).catch(function () { return tryNext(index + 1); });
    }
    return tryNext(0).finally(function () { inFlight = false; });
  }

  var scheduled = false;
  function scheduleEnsure() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      ensureMounted();
    });
  }

  function start() {
    ensureStyle();
    render();
    ensureMounted();
    if (window.MutationObserver) {
      new MutationObserver(scheduleEnsure).observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('resize', scheduleEnsure);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        ensureMounted();
        if (Date.now() - lastLoaded > 60000) void load(false);
      }
    });
    window.setInterval(function () {
      ensureMounted();
      if (!document.hidden) void load(true);
    }, REFRESH_MS);
    window.setInterval(scheduleEnsure, 2000);
    void load(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
