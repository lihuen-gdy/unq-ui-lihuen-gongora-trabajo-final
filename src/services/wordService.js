import { API_VALIDATE_URL, REQUEST_TIMEOUT_MS } from '../constants/gameConfig';

/**
 * Consulta a la API de la cátedra si la palabra existe en el diccionario.
 * @param {string} word
 * @param {{ signal?: AbortSignal }} [options] permite cancelar el pedido desde afuera
 * @returns {Promise<boolean>}
 */
export async function wordExists(word, { signal } = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  signal?.addEventListener('abort', () => controller.abort(), { once: true });

  try {
    const response = await fetch(`${API_VALIDATE_URL}?word=${encodeURIComponent(word)}`, {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`La API respondió con estado ${response.status}`);
    }
    const data = await response.json();
    return data.exists === true;
  } finally {
    clearTimeout(timeoutId);
  }
}
