import { describe, expect, it } from 'vitest';
import { closestRoute } from './closestRoute';

describe('lib/closestRoute', () => {
  it('resolves multilingual section aliases', () => {
    expect(closestRoute('/about')).toBe('/sobre-mi');
    expect(closestRoute('/projects')).toBe('/proyectos');
    expect(closestRoute('/projectes')).toBe('/proyectos');
    expect(closestRoute('/education')).toBe('/estudios');
    expect(closestRoute('/estudis')).toBe('/estudios');
    expect(closestRoute('/contacte')).toBe('/contacto');
  });

  it('resolves project aliases including all added repositories', () => {
    expect(closestRoute('/wazuh')).toBe('/proyectos/laboratorio-soc-wazuh');
    expect(closestRoute('/siem')).toBe('/proyectos/minisoc-siem');
    expect(closestRoute('/cosmic')).toBe('/proyectos/temas-linux-cosmic');
    expect(closestRoute('/linux')).toBe('/proyectos/temas-linux-cosmic');
    expect(closestRoute('/repopulse')).toBe('/proyectos/analizador-repos');
    expect(closestRoute('/repos')).toBe('/proyectos/analizador-repos');
    expect(closestRoute('/fluidlab')).toBe('/proyectos/fluidlab-3d');
    expect(closestRoute('/appvik')).toBe('/proyectos/fluidlab-3d');
    expect(closestRoute('/soundforge')).toBe('/proyectos/soundforge-audio');
    expect(closestRoute('/audio')).toBe('/proyectos/soundforge-audio');
  });

  it('recovers from common typos', () => {
    expect(closestRoute('/proyecto')).toBe('/proyectos');
    expect(closestRoute('/sobre-m')).toBe('/sobre-mi');
    expect(closestRoute('/estudio')).toBe('/estudios');
    expect(closestRoute('/contact')).toBe('/contacto');
  });

  it('returns null for already exact canonical routes without alias override', () => {
    expect(closestRoute('/proyectos')).toBeNull();
    expect(closestRoute('/estudios')).toBeNull();
    expect(closestRoute('/contacto')).toBeNull();
  });

  it('handles malformed percent-encoding without throwing', () => {
    expect(() => closestRoute('/%E0%A4%A')).not.toThrow();
    expect(closestRoute('/%E0%A4%A')).toBeNull();
    expect(() => closestRoute('/%')).not.toThrow();
  });

  it('returns null for completely unrelated routes', () => {
    expect(closestRoute('/zzzzzz-not-a-real-route-99999')).toBeNull();
  });
});
