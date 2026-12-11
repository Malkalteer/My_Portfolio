import { useEffect, useState } from 'react';

// يكتب النصوص بالتناوب كأنها تُكتب في محرر / Types phrases in a loop
export default function Typewriter({ words = [], speed = 70, pause = 1600 }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);

  useEffect(() => {
    if (!words.length) return undefined;
    const word = words[i % words.length];
    if (!del && text === word) {
      const id = setTimeout(() => setDel(true), pause);
      return () => clearTimeout(id);
    }
    if (del && text === '') {
      setDel(false);
      setI((n) => n + 1);
      return undefined;
    }
    const id = setTimeout(
      () => setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
      del ? speed / 2 : speed
    );
    return () => clearTimeout(id);
  }, [text, del, i, words, speed, pause]);

  useEffect(() => { setText(''); setDel(false); setI(0); }, [words.join('|')]); // eslint-disable-line

  return <span className="typewriter">{text}<span className="caret">▍</span></span>;
}
