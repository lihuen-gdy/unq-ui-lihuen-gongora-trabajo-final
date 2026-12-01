# Palabras encadenadas

Trabajo Final Integrador de UIs (2°C 2026). Juego hecho con **React** y **Vite**:
formá la cadena más larga posible de palabras válidas antes de que se agote el tiempo.

## Cómo se juega

1. La primera palabra puede ser cualquiera. El reloj de 15 segundos arranca al enviarla.
2. Cada palabra nueva tiene que empezar con la **última letra** de la anterior (las tildes no cuentan: `árbol` → `luna`).
3. No se pueden repetir palabras y tienen que existir en el diccionario español (se validan con la API de la cátedra).
4. Cada letra suma 1 punto. Cada palabra válida reinicia el reloj a 15 segundos. Las inválidas no lo reinician.
5. Cuando el reloj llega a 0, la partida termina y se muestran las palabras encadenadas y el puntaje final.

Extras incluidos: interfaz responsive, posibilidad de jugar varias partidas y ranking local con los 10 mejores puntajes (se guarda en el navegador).

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior (incluye `npm`)
- [Git](https://git-scm.com/)
- Conexión a internet (para validar las palabras con la API)

## Cómo descargar e instalar

```bash
git clone https://github.com/<tu-usuario>/unq-ui-<nombre-apellido>-trabajo-final.git
cd unq-ui-<nombre-apellido>-trabajo-final
npm install
```

## Cómo ejecutarlo localmente

```bash
npm run dev
```

Abrí en el navegador la dirección que muestra la terminal (por defecto `http://localhost:5173`).

## Otros comandos

| Comando           | Qué hace                                  |
| ----------------- | ----------------------------------------- |
| `npm run build`   | Genera la versión de producción en `dist` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run lint`    | Revisa el código con ESLint               |
| `npm test`        | Corre los tests de las reglas del juego   |

## Estructura del proyecto

```
src/
├── components/   Piezas de interfaz reutilizables (Timer, WordForm, WordChain, Leaderboard…)
├── screens/      Pantallas: inicio, partida y fin de partida
├── hooks/        Lógica: useWordChainGame (partida), useCountdown (reloj), useLeaderboard (ranking)
├── services/     Llamada a la API de validación (wordService)
├── utils/        Reglas puras del juego: normalización, puntaje y cadena (con tests)
└── constants/    Configuración (tiempo, URL de la API) y mensajes de error
```

## API utilizada

`GET https://word-api-hmlg.vercel.app/api/validate?word=<palabra>` → `{ "exists": true | false }`
