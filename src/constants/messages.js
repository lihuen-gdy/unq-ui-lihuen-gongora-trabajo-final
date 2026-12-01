import { REJECTION_REASON } from './gameConfig';

export function getRejectionMessage(reason, { word = '', requiredLetter = '' } = {}) {
  switch (reason) {
    case REJECTION_REASON.EMPTY:
      return 'Escribí una palabra para continuar.';
    case REJECTION_REASON.INVALID_FORMAT:
      return `«${word}» tiene caracteres no válidos. Usá solo letras, sin espacios.`;
    case REJECTION_REASON.ALREADY_USED:
      return `«${word}» ya fue utilizada en esta partida.`;
    case REJECTION_REASON.BROKEN_CHAIN:
      return `«${word}» no respeta la cadena: tiene que empezar con «${requiredLetter.toUpperCase()}».`;
    case REJECTION_REASON.NOT_FOUND:
      return `«${word}» no existe en el diccionario español.`;
    case REJECTION_REASON.NETWORK:
      return 'No pudimos validar la palabra. Revisá tu conexión e intentá de nuevo.';
    default:
      return 'La palabra no es válida.';
  }
}
