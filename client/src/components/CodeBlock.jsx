import { useMemo } from 'react';
import hljs from 'highlight.js/lib/common';
import CopyButton from './CopyButton.jsx';

export default function CodeBlock({ code = '', language = '', showLines = true }) {
  const html = useMemo(() => {
    try {
      return hljs.getLanguage(language) ? hljs.highlight(code, { language }).value : hljs.highlightAuto(code).value;
    } catch {
      return code.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    }
  }, [code, language]);
  const lines = code.split('\n').length;
  return (
    <div className="code-wrap" dir="ltr">
      <div className="code-head">
        <span className="dots"><i /><i /><i /></span>
        <span className="code-lang">{language}</span>
        <CopyButton text={code} />
      </div>
      <div className="code-body">
        {showLines && (
          <div className="gutter" aria-hidden="true">
            {Array.from({ length: lines }, (_, i) => <span key={i}>{i + 1}</span>)}
          </div>
        )}
        <pre><code className="hljs" dangerouslySetInnerHTML={{ __html: html }} /></pre>
      </div>
    </div>
  );
}
