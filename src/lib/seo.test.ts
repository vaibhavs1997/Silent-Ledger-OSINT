import { describe, expect, it } from 'vitest';
import { serializeJsonLd } from './seo';

describe('JSON-LD serialization', () => {
  it('escapes HTML-significant characters without changing JSON data', () => {
    const data = { headline: '</script><script>test</script>', details: 'research & analysis' };
    const serialized = serializeJsonLd(data);

    expect(serialized).not.toContain('</script>');
    expect(serialized).toContain('\\u003c/script\\u003e');
    expect(JSON.parse(serialized)).toEqual(data);
  });
});
