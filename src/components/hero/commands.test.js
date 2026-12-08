import { webcrypto } from 'node:crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { complete, execute, suggest, tokenize } from './commands';

const flattenParts = (parts = []) => parts.map((part) => (typeof part === 'string' ? part : (part?.text || ''))).join('');

function installMockWindow() {
  const store = new Map();
  globalThis.window = {
    location: { origin: 'https://portafolio-miguel-pinedo.vercel.app' },
    localStorage: {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => store.set(key, String(value)),
      removeItem: (key) => store.delete(key),
      clear: () => store.clear(),
    },
    crypto: webcrypto,
    atob: globalThis.atob,
    btoa: globalThis.btoa,
    matchMedia: () => ({ matches: true }),
    dispatchEvent: vi.fn(),
  };
  return store;
}

function createApi(overrides = {}) {
  const output = [];
  const print = (...entries) => {
    output.push(...entries);
    return entries.map((_, index) => `id-${output.length - entries.length + index}`);
  };
  return {
    output,
    api: {
      print,
      update: vi.fn(),
      until: (promise) => promise,
      wait: async () => {},
      terminalCenter: () => null,
      engine: {
        encrypted: false,
        reducedMotion: true,
        celebrate: vi.fn(),
        refresh: vi.fn(),
      },
      data: {
        projects: [
          { title: 'Laboratorio SOC con Wazuh', slug: 'laboratorio-soc-wazuh' },
          { title: 'RepoPulse', slug: 'analizador-repos' },
        ],
        cvUrl: '/assets/CV_Miguel_Pinedo_moderno.pdf',
        email: { label: 'mpinedofaci@gmail.com', url: 'mailto:mpinedofaci@gmail.com' },
        github: { label: 'github.com/Mpinedo04', url: 'https://github.com/Mpinedo04' },
        skillLines: [{ tone: 'ok', text: '[OK] Wazuh' }],
      },
      history: [],
      pathname: '/',
      lang: 'es',
      localize: (path) => path,
      clear: vi.fn(),
      navigate: vi.fn(),
      openExternal: vi.fn(),
      typeTagline: vi.fn(),
      reset: vi.fn(),
      close: vi.fn(),
      ...overrides,
    },
  };
}

describe('hero/commands', () => {
  beforeEach(() => {
    installMockWindow();
  });

  it('tokenizes quoted arguments properly', () => {
    expect(tokenize('echo "hola mundo" > tagline')).toEqual(['echo', 'hola mundo', '>', 'tagline']);
    expect(tokenize("cowsay 'azul & oro'")).toEqual(['cowsay', 'azul & oro']);
    expect(tokenize('  ls   -a  ')).toEqual(['ls', '-a']);
  });

  it('completes commands and arguments', () => {
    expect(complete('whoa').value).toBe('whoami ');
    expect(complete('lang e')).toEqual({ matches: ['es', 'en'], value: 'lang e' });
    expect(complete('lang c').value).toBe('lang ca');
    expect(complete('cat .sec').value).toBe('cat .secret');
    expect(complete('cd proyectos/ana', [{ slug: 'analizador-repos' }]).value).toBe('cd proyectos/analizador-repos');
  });

  it('suggests from history first, then autocomplete', () => {
    expect(suggest('cd ', ['cd proyectos/analizador-repos'], [{ slug: 'analizador-repos' }])).toBe('cd proyectos/analizador-repos');
    expect(suggest('whoa', [], [])).toBe('whoami');
    expect(suggest('   ', ['whoami'], [])).toBe('');
  });

  it('prints stack info via uname without legacy Sanity reference', async () => {
    const { output, api } = createApi();
    await execute('uname', api);
    const text = flattenParts(output[0].parts);
    expect(text).toContain('wazuh');
    expect(text).not.toContain('sanity');
  });

  it('reveals hidden files with ls -a and exposes the base64 challenge in .secret', async () => {
    const { output: hiddenOut, api: api1 } = createApi();
    await execute('ls -a', api1);
    const lsText = flattenParts(hiddenOut[0].parts);
    expect(lsText).toContain('.secret');
    expect(lsText).toContain('.bash_history');

    const { output: secretOut, api: api2 } = createApi();
    await execute('cat .secret', api2);
    const joined = secretOut.map((item) => flattenParts(item.parts)).join('\n');
    expect(joined).toContain('RkxBR3tiYXNlNjRfaXNfbm90X2VuY3J5cHRpb259');
  });

  it('round-trips UTF-8 text in base64 encode/decode and handles invalid input', async () => {
    const { output: encOut, api: api1 } = createApi();
    await execute('base64 ciberseguridad ñáéíóú', api1);
    const encoded = flattenParts(encOut[0].parts);

    const { output: decOut, api: api2 } = createApi();
    await execute(`base64 -d ${encoded}`, api2);
    expect(flattenParts(decOut[0].parts)).toBe('ciberseguridad ñáéíóú');

    const { output: badOut, api: api3 } = createApi();
    await execute('base64 -d %%%not-valid%%%', api3);
    expect(badOut[0].tone).toBe('err');
  });

  it('wraps long unbroken words in cowsay within 32 columns', async () => {
    const { output, api } = createApi();
    await execute(`cowsay ${'A'.repeat(50)}`, api);
    const topBorder = flattenParts(output[0].parts);
    expect(topBorder.length).toBeLessThanOrEqual(35);
    const bubbleLines = output.slice(1, 3).map((item) => flattenParts(item.parts));
    expect(bubbleLines[0]).toContain('A'.repeat(32));
    expect(bubbleLines[1]).toContain('A'.repeat(18));
  });

  it('blocks curl requests to /api, /admin, and foreign origins', async () => {
    const cases = ['/api/draft/disable', '/admin', 'https://evil.example/robots.txt'];
    for (const target of cases) {
      const { output, api } = createApi();
      await execute(`curl ${target}`, api);
      expect(output[0].tone).toBe('err');
    }
  });

  it('keeps logs active-response duration aligned with 60 s firewall-drop', async () => {
    const { output, api } = createApi();
    await execute('logs', api);
    const joined = output.map((item) => flattenParts(item.parts)).join('\n');
    expect(joined).toContain('firewall-drop');
    expect(joined).toContain('60 s');
  });

  it('validates all 3 mini-CTF flags via SHA-256 and rejects wrong flags', async () => {
    const { output: badOut, api: badApi } = createApi();
    await execute('submit FLAG{nope}', badApi);
    expect(badOut[0].tone).toBe('err');

    const flags = [
      'FLAG{base64_is_not_encryption}',
      'FLAG{the_console_talks}',
      'FLAG{rfc9116_security_txt}',
    ];

    for (let index = 0; index < flags.length; index += 1) {
      const { output, api } = createApi();
      await execute(`submit ${flags[index]}`, api);
      const joined = output.map((item) => flattenParts(item.parts)).join('\n');
      expect(joined).toContain(`(${index + 1}/3)`);
    }

    const { output: ctfOut, api: ctfApi } = createApi();
    await execute('ctf', ctfApi);
    const ctfText = ctfOut.map((item) => flattenParts(item.parts)).join('\n');
    expect(ctfText).toContain('[✓] 01');
    expect(ctfText).toContain('[✓] 02');
    expect(ctfText).toContain('[✓] 03');
  });

  it('suggests close commands for unknown input typos', async () => {
    const { output, api } = createApi();
    await execute('whoam', api);
    expect(output[0].tone).toBe('err');
    expect(flattenParts(output[1].parts)).toContain('whoami');
  });

  it('localizes the scan contact command suggestion across es, en, and ca', async () => {
    const expected = { es: 'contacto', en: 'contact', ca: 'contacte' };
    for (const [lang, cmd] of Object.entries(expected)) {
      const { output, api } = createApi({
        lang,
        engine: {
          encrypted: false,
          reducedMotion: true,
          celebrate: vi.fn(),
          refresh: vi.fn(),
          scan: async ({ onGroup }) => { onGroup?.('name'); },
          stopScan: vi.fn(),
        },
      });
      await execute('scan', api);
      const lastLine = flattenParts(output[output.length - 1].parts);
      expect(lastLine).toContain(cmd);
    }
  });
});
