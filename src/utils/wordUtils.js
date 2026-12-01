import { REJECTION_REASON } from '../constants/gameConfig';

const ONLY_LETTERS = /^[a-zñ]+$/;

const removeAccents = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const sanitizeWord = (rawWord) => rawWord.trim().toLowerCase();

export const normalizeWord = (word) =>
  sanitizeWord(word).split('ñ').map(removeAccents).join('ñ');

export const getFirstLetter = (word) => normalizeWord(word).charAt(0);

export const getLastLetter = (word) => normalizeWord(word).slice(-1);

export const calculateScore = (word) => normalizeWord(word).length;

export function findRuleViolation(rawWord, chain) {
  const word = sanitizeWord(rawWord);
  if (!word) return { reason: REJECTION_REASON.EMPTY };

  const normalized = normalizeWord(word);
  if (!ONLY_LETTERS.test(normalized)) return { reason: REJECTION_REASON.INVALID_FORMAT };

  const alreadyUsed = chain.some((entry) => normalizeWord(entry.word) === normalized);
  if (alreadyUsed) return { reason: REJECTION_REASON.ALREADY_USED };

  if (chain.length > 0) {
    const requiredLetter = getLastLetter(chain[chain.length - 1].word);
    if (getFirstLetter(word) !== requiredLetter) {
      return { reason: REJECTION_REASON.BROKEN_CHAIN, requiredLetter };
    }
  }

  return null;
}
