import { describe, expect, it } from 'vitest';
import { REJECTION_REASON } from '../constants/gameConfig';
import {
  calculateScore,
  findRuleViolation,
  getFirstLetter,
  getLastLetter,
  normalizeWord,
} from './wordUtils';

const chainOf = (...words) => words.map((word) => ({ word, points: word.length }));

describe('normalizeWord', () => {
  it('pasa a minúsculas y saca tildes', () => {
    expect(normalizeWord('  ÁRBOL ')).toBe('arbol');
  });

  it('conserva la ñ', () => {
    expect(normalizeWord('Niño')).toBe('niño');
  });
});

describe('letras y puntaje', () => {
  it('toma la primera y la última letra sin tildes', () => {
    expect(getFirstLetter('árbol')).toBe('a');
    expect(getLastLetter('canción')).toBe('n');
  });

  it('suma 1 punto por letra', () => {
    expect(calculateScore('casa')).toBe(4);
    expect(calculateScore('árbol')).toBe(5);
  });
});

describe('findRuleViolation', () => {
  it('acepta cualquier palabra como primera', () => {
    expect(findRuleViolation('casa', [])).toBeNull();
  });

  it('rechaza vacío y caracteres inválidos', () => {
    expect(findRuleViolation('   ', []).reason).toBe(REJECTION_REASON.EMPTY);
    expect(findRuleViolation('ca sa', []).reason).toBe(REJECTION_REASON.INVALID_FORMAT);
    expect(findRuleViolation('casa1', []).reason).toBe(REJECTION_REASON.INVALID_FORMAT);
  });

  it('rechaza palabras repetidas, aunque cambien tildes o mayúsculas', () => {
    const chain = chainOf('casa', 'árbol');
    expect(findRuleViolation('ARBOL', chain).reason).toBe(REJECTION_REASON.ALREADY_USED);
    expect(findRuleViolation('Casa', chain).reason).toBe(REJECTION_REASON.ALREADY_USED);
  });

  it('exige empezar con la última letra de la palabra anterior', () => {
    const chain = chainOf('casa');
    expect(findRuleViolation('árbol', chain)).toBeNull();
    const violation = findRuleViolation('luna', chain);
    expect(violation.reason).toBe(REJECTION_REASON.BROKEN_CHAIN);
    expect(violation.requiredLetter).toBe('a');
  });

  it('encadena a través de tildes: árbol -> luna', () => {
    expect(findRuleViolation('luna', chainOf('casa', 'árbol'))).toBeNull();
  });
});
