import { describe, expect, it } from 'vitest';
import { defaultLocale, isLocale, localePath, locales, splitLocale } from './config';

describe('i18n/config', () => {
  it('recognizes supported locales only', () => {
    expect(locales).toEqual(['es', 'en', 'ca']);
    expect(defaultLocale).toBe('es');
    expect(isLocale('es')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('ca')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale('')).toBe(false);
  });

  it('builds localized paths without prefix for default locale', () => {
    expect(localePath('es', '/')).toBe('/');
    expect(localePath('es', '/proyectos')).toBe('/proyectos');
    expect(localePath('es', 'contacto')).toBe('/contacto');
    expect(localePath('en', '/')).toBe('/en');
    expect(localePath('en', '/proyectos')).toBe('/en/proyectos');
    expect(localePath('ca', '/sobre-mi')).toBe('/ca/sobre-mi');
    expect(localePath('invalid', '/estudios')).toBe('/estudios');
  });

  it('splits locale prefixes and trims trailing slashes', () => {
    expect(splitLocale('/')).toEqual({ lang: 'es', path: '/' });
    expect(splitLocale('/proyectos/')).toEqual({ lang: 'es', path: '/proyectos' });
    expect(splitLocale('/en')).toEqual({ lang: 'en', path: '/' });
    expect(splitLocale('/en/proyectos/')).toEqual({ lang: 'en', path: '/proyectos' });
    expect(splitLocale('/ca/proyectos/analizador-repos')).toEqual({
      lang: 'ca',
      path: '/proyectos/analizador-repos',
    });
    expect(splitLocale('/es/contacto')).toEqual({ lang: 'es', path: '/contacto' });
    expect(splitLocale('')).toEqual({ lang: 'es', path: '/' });
  });
});
