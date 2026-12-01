import { useEffect, useRef } from 'react';
import './WordChain.css';

const isJoint = (index, lastIndex, entryIndex) =>
  index === lastIndex || (index === 0 && entryIndex > 0);

export default function WordChain({ chain, emptyMessage }) {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [chain.length]);

  if (chain.length === 0) {
    return <p className="word-chain__empty">{emptyMessage}</p>;
  }

  return (
    <ol className="word-chain" ref={listRef} aria-label="Cadena de palabras">
      {chain.map((entry, entryIndex) => {
        const letters = Array.from(entry.word);
        return (
          <li key={entry.word} className="word-chain__item">
            <span className="word-chain__word">
              {letters.map((letter, index) => (
                <span
                  key={index}
                  className={isJoint(index, letters.length - 1, entryIndex) ? 'word-chain__joint' : undefined}
                >
                  {letter}
                </span>
              ))}
            </span>
            <span className="word-chain__points">+{entry.points}</span>
          </li>
        );
      })}
    </ol>
  );
}
