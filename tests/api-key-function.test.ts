import Orb from 'orb-billing';

describe('apiKey function', () => {
  test('is called for each request and retry', async () => {
    const tokens = ['token-1', 'token-2', 'token-3'];
    const sent: (string | null)[] = [];
    const client = new Orb({
      apiKey: async () => tokens.shift()!,
      fetch: async (url, init) => {
        sent.push(new Headers(init?.headers).get('Authorization'));
        if (sent.length === 1) {
          return new Response(undefined, { status: 503, headers: { 'Retry-After': '0' } });
        }
        return new Response(JSON.stringify({ ok: true }), {
          headers: { 'Content-Type': 'application/json' },
        });
      },
    });

    expect(await client.get('/foo')).toEqual({ ok: true });
    expect(await client.get('/foo')).toEqual({ ok: true });
    expect(sent).toEqual(['Bearer token-1', 'Bearer token-2', 'Bearer token-3']);
  });

  test('accepts a sync function and does not need ORB_API_KEY', async () => {
    const env = process.env;
    process.env = { ...env, ORB_API_KEY: undefined };
    try {
      const client = new Orb({ apiKey: () => 'sync-token' });
      const { req } = await client.buildRequest({ path: '/foo', method: 'get' });
      expect(new Headers(req.headers).get('Authorization')).toEqual('Bearer sync-token');
      expect(client.withOptions({ maxRetries: 0 }).apiKey).toBe(client.apiKey);
    } finally {
      process.env = env;
    }
  });

  test('rejects an empty token', async () => {
    const client = new Orb({ apiKey: () => '' });
    await expect(client.buildRequest({ path: '/foo', method: 'get' })).rejects.toThrow(
      'The apiKey function must return a non-empty string.',
    );
  });
});
