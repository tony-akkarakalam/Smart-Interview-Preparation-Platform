import { useEffect, useState } from 'react';

export function TypingText({ text = '', speed = 14, className = '' }) {
  const [display, setDisplay] = useState('');

  useEffect(() => {
    setDisplay('');
    if (!text) return;

    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setDisplay(text.slice(0, index));
      if (index >= text.length) clearInterval(timer);
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return <p className={className}>{display}</p>;
}

