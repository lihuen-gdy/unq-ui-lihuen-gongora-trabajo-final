import { useEffect, useRef, useState } from 'react';
import './WordForm.css';

export default function WordForm({ requiredLetter, isValidating, onSubmit, onChange }) {
  const [value, setValue] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (event) => {
    setValue(event.target.value);
    onChange();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const wasAccepted = await onSubmit(value);
    if (wasAccepted) setValue('');
    inputRef.current?.focus();
  };

  return (
    <form className="word-form" onSubmit={handleSubmit}>
      <label className="word-form__label" htmlFor="word-input">
        {requiredLetter ? (
          <>
            Tu palabra tiene que empezar con{' '}
            <strong className="word-form__letter">{requiredLetter.toUpperCase()}</strong>
          </>
        ) : (
          'Escribí la primera palabra: puede ser cualquiera'
        )}
      </label>
      <div className="word-form__row">
        <input
          id="word-input"
          ref={inputRef}
          className="word-form__input"
          type="text"
          value={value}
          onChange={handleChange}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Escribí una palabra"
        />
        <button className="btn btn--primary" type="submit" disabled={isValidating}>
          {isValidating ? 'Validando…' : 'Enviar'}
        </button>
      </div>
    </form>
  );
}
