const path = require('path');
const { loadApp, requireApp, readIndexHtml, HTML_PATH } = require('./setup/loadApp');

const THEME_KEY = 'ops-theme';

function theme(document) {
  return document.documentElement.getAttribute('data-theme');
}

describe('theme toggle (TODO-231)', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    delete window.matchMedia;
  });

  test('AC-4: with nothing stored the theme is dark, whatever the OS prefers', async () => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query.includes('light'),
      media: query,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {}
    }));

    const { document } = await loadApp();
    const toggle = document.getElementById('theme-toggle');

    expect(theme(document)).toBe('dark');
    expect(document.getElementById('app-header').contains(toggle)).toBe(true);
    expect(toggle.textContent).toBe('Light theme');
  });

  test('AC-1/AC-3: clicking the toggle switches the theme and stores the choice', async () => {
    const { document } = await loadApp();
    const toggle = document.getElementById('theme-toggle');

    toggle.click();
    expect(theme(document)).toBe('light');
    expect(toggle.textContent).toBe('Dark theme');
    expect(localStorage.getItem(THEME_KEY)).toBe('light');

    toggle.click();
    expect(theme(document)).toBe('dark');
    expect(toggle.textContent).toBe('Light theme');
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');
  });

  test('AC-3: a stored theme is restored on load, before first paint and by the app', async () => {
    const { THEME_KEY: appKey } = requireApp();
    expect(appKey).toBe(THEME_KEY);
    localStorage.setItem(appKey, 'light');

    // The pre-paint script theme-init.js (loaded from <head>, so not run by loadApp,
    // which mounts <body> only) must read the same key as app.js, or the page flashes
    // the wrong theme on load. It must be external, not inline, so a strict CSP allows it.
    const head = readIndexHtml().match(/<head>([\s\S]*)<\/head>/)[1];
    expect(head).toMatch(/<script src="theme-init\.js"><\/script>\s*<link rel="stylesheet"/);
    expect(head).not.toMatch(/<script>/);
    jest.isolateModules(() => require(path.join(path.dirname(HTML_PATH), 'theme-init.js')));
    expect(theme(document)).toBe('light');

    document.documentElement.removeAttribute('data-theme');
    const { document: doc } = await loadApp();

    expect(theme(doc)).toBe('light');
    expect(doc.getElementById('theme-toggle').textContent).toBe('Dark theme');
  });
});
