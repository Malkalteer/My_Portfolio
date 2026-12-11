import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import CopyButton from './CopyButton.jsx';

function Pre({ children, node, ...rest }) {
  return (
    <div className="code-wrap" dir="ltr">
      <CopyButton text={extractText(node)} />
      <pre {...rest}>{children}</pre>
    </div>
  );
}

function extractText(n) {
  if (!n) return '';
  if (n.type === 'text') return n.value;
  return (n.children || []).map(extractText).join('');
}

export default function Markdown({ children }) {
  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeHighlight, { ignoreMissing: true, detect: true }]]}
        components={{
          pre: Pre,
          a: ({ node, ...p }) => <a {...p} target={p.href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" />,
        }}
      >
        {children || ''}
      </ReactMarkdown>
    </div>
  );
}
