import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

// Exercise the built page without fetching resources or sending real analytics.
export function checkSkyMetrics(html) {
  const url = 'https://taiyun.design/sky-rush/';
  const key = 'jack-campus.metrics.v1';
  const dom = new JSDOM(html, {
    url: url + '?utm_source=photo&utm_medium=qr&utm_content=garage&plate=private#test',
    referrer: 'https://example.org/private', runScripts: 'outside-only',
  });
  const { window } = dom;
  const { document, localStorage } = window;
  try {
    const one = selector => document.querySelector(selector);
    const events = name => Array.from(window.dataLayer || []).filter(row => row[1] === name);
    const tags = () => document.querySelectorAll('script[src*="googletagmanager.com"]').length;
    const launch = () => one('#start').dispatchEvent(new window.MouseEvent('click', {bubbles:true, cancelable:true}));
    window.addEventListener('click', event => event.preventDefault());
    window.eval(readFileSync('dist/sky-rush/metrics.js', 'utf8'));
    launch();
    assert.equal(tags(), 0);
    assert.equal(events('sky_launch').length, 0);
    one('#statistics [value="no"]').click();
    launch();
    assert.equal(localStorage.getItem(key), 'no');
    assert.equal(tags(), 0);
    one('#settings').click();
    one('#statistics [value="yes"]').click();
    assert.equal(localStorage.getItem(key), 'yes');
    assert.equal(tags(), 1);
    const fields = events('page_view')[0][2];
    assert.equal(fields.page_location, url);
    assert.equal(fields.page_referrer, 'https://example.org');
    assert.equal(fields.campaign_content, 'garage');
    launch();
    assert.equal(events('sky_launch')[0][2].entry, 'intro_hero');
    assert.equal(events('sky_launch')[0][2].car_code, 'F40');
    assert(!JSON.stringify(window.dataLayer).includes('private'));
    localStorage.setItem(key, 'no');
    window.dispatchEvent(new window.StorageEvent('storage', {key}));
    launch();
    assert.equal(events('sky_launch').length, 1);
    localStorage.setItem(key, 'yes');
    window.dispatchEvent(new window.PageTransitionEvent('pageshow', {persisted:true}));
    launch();
    assert.equal(events('sky_launch').length, 2);
    assert.equal(events('page_view').length, 1);
    assert.equal(tags(), 1);
  } finally {
    window.close();
  }
}
