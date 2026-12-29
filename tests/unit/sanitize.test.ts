// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { sanitizeHtml } from '../../src/renderer/sanitize';

describe('sanitizeHtml', () => {
  it.each([
    '<script>alert(1)</script>',
    '<img src="x" onerror="alert(1)">',
    '<a href="javascript:alert(1)">x</a>',
    '<svg><script>alert(1)</script></svg>',
    '<iframe src="https://tracker.test"></iframe>',
    '<meta http-equiv="refresh" content="0;url=https://tracker.test">',
    '<link rel="stylesheet" href="https://tracker.test/a.css">',
    '<style>@import "https://tracker.test/a.css"</style>',
    '<form action="https://tracker.test"><input name="password"></form>',
    '<div style="background: url(https://tracker.test/p)">x</div>',
    '<table background="https://tracker.test/p"><tr><td>x</td></tr></table>',
    '<video poster="https://tracker.test/p"><source src="https://tracker.test/v"></video>',
    '<a href="https://ok.test" ping="https://tracker.test" target="_top">x</a>',
  ])('neutralizes %s', (dirty) => {
    expect(sanitizeHtml(dirty).html).not.toMatch(/alert|tracker|<script|<form|<input|target=/i);
  });

  it('counts each blocked image once', () => {
    const { html, blockedImages } = sanitizeHtml(
      '<img src="https://tracker.test/1" srcset="https://tracker.test/2 2x" alt="a"><img src="//tracker.test/3">',
    );
    expect(blockedImages).toBe(2);
    expect(html).not.toContain('tracker');
  });

  it('keeps ordinary formatting, links and inline images', () => {
    const clean = '<p style="color: red">Hi <a href="https://ok.test/">there</a></p><img src="data:image/png;base64,AAAA">';
    expect(sanitizeHtml(clean)).toEqual({ html: clean, blockedImages: 0 });
  });
});
