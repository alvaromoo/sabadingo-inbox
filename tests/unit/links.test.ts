import { describe, expect, it } from 'vitest';
import { inspectLink, isOpenable } from '../../src/core/links';

describe('inspectLink', () => {
  it.each([
    ['https://kite.example.check.test/verify', 'https://kite.example/verify'],
    ['https://elsewhere.test', 'kite.example'],
    ['https://elsewhere.test', 'Go to www.kite.example now'],
    ['https://kite.example@elsewhere.test', 'kite.example'],
    ['mailto:someone@elsewhere.test', 'https://kite.example'],
    ['https://xn--kte-sma.example', 'kite.example'],
  ])('flags %s shown as "%s"', (href, text) => {
    expect(inspectLink(href, text)?.misleading).toBe(true);
  });

  it.each([
    ['https://www.kite.example/a', 'kite.example'],
    ['https://docs.kite.example', 'https://kite.example'],
    ['https://elsewhere.test', 'Read the list'],
    ['https://elsewhere.test', 'report.pdf'],
  ])('accepts %s shown as "%s"', (href, text) => {
    expect(inspectLink(href, text)?.misleading).toBe(false);
  });

  it.each(['javascript:alert(1)', 'file:///etc/passwd', 'data:text/html,x', '/relative', '#top', ''])(
    'refuses "%s"',
    (href) => {
      expect(inspectLink(href, 'x')).toBeNull();
      expect(isOpenable(href)).toBe(false);
    },
  );
});
