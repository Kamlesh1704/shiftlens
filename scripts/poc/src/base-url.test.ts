import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseBaseUrl } from './base-url.ts';

describe('parseBaseUrl', () => {
  it('accepts http and https', () => {
    assert.equal(parseBaseUrl('http://localhost:4173').origin, 'http://localhost:4173');
    assert.equal(parseBaseUrl('https://example.com/app').origin, 'https://example.com');
  });

  it('refuses other schemes', () => {
    for (const value of ['file:///etc/passwd', 'javascript:alert(1)', 'ftp://example.com']) {
      assert.throws(() => parseBaseUrl(value), /http:\/\/ or https:\/\//, value);
    }
  });

  it('refuses credentials in the URL and non-URLs', () => {
    assert.throws(() => parseBaseUrl('http://user:pass@localhost'), /user name or password/);
    assert.throws(() => parseBaseUrl('not a url'), /not a valid URL/);
  });
});
