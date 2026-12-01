import { useCallback, useState } from 'react';
import { GAME_STATUS } from './constants/gameConfig';
import { useLeaderboard } from './hooks/useLeaderboard';
import { useWordChainGame } from './hooks/useWordChainGame';
import GameOverScreen from './screens/GameOverScreen';
import GameScreen from './screens/GameScreen';
import StartScreen from './screens/StartScreen';
import './App.css';

const SCREEN = Object.freeze({ HOME: 'home', GAME: 'game' });

export default function App() {
  const [screen, setScreen] = useState(SCREEN.HOME);
  const [currentEntryId, setCurrentEntryId] = useState(null);
  const { entries, addEntry } = useLeaderboard();

  const handleGameEnd = useCallback(
    (result) => setCurrentEntryId(addEntry(result)),
    [addEntry],
  );
  const game = useWordChainGame({ onGameEnd: handleGameEnd });

  const startGame = () => {
    game.resetGame();
    setCurrentEntryId(null);
    setScreen(SCREEN.GAME);
  };

  const goHome = () => {
    game.resetGame();
    setScreen(SCREEN.HOME);
  };

  return (
    <main className="app">
      <div className="app__content">
        {screen === SCREEN.HOME && <StartScreen entries={entries} onStart={startGame} />}

        {screen === SCREEN.GAME && game.status !== GAME_STATUS.FINISHED && (
          <GameScreen game={game} />
        )}

        {screen === SCREEN.GAME && game.status === GAME_STATUS.FINISHED && (
          <GameOverScreen
            chain={game.chain}
            score={game.score}
            wordsCount={game.wordsCount}
            entries={entries}
            currentEntryId={currentEntryId}
            onPlayAgain={startGame}
            onGoHome={goHome}
          />
        )}
      </div>
    </main>
  );
}
