import {
  Braces,
  CheckCircle2,
  Database,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Repeat,
  Smartphone,
  Webhook,
  Workflow,
} from 'lucide-react';

/**
 * Crisp inline SVG brand marks + semantic icons for Vankela Keerthi's tech stack.
 */
export function TechIcon({ iconKey, size = 18 }) {
  switch (iconKey) {
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.4v.6H6S3 6.1 3 10.6s2.6 4.3 2.6 4.3h1.6v-2.1s-.1-2.6 2.6-2.6h4.4s2.5.1 2.5-2.4V4.5S17.1 2 11.9 2Zm-2.4 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#60a5fa"
          />
          <path
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2h-4.4v-.6H18s3 .4 3-4.1-2.6-4.3-2.6-4.3h-1.6v2.1s.1 2.6-2.6 2.6H9.8s-2.5-.1-2.5 2.4v3.3S6.9 22 12.1 22Zm2.4-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#facc15"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#f7df1e" />
          <path
            d="M11.2 15.6c0 1.6-.9 2.4-2.3 2.4-1 0-1.7-.5-2.1-1.2l1.2-.7c.2.4.5.7.9.7.5 0 .8-.2.8-1V11h1.5v4.6Zm5.2 2.4c-1.5 0-2.5-.7-2.9-1.6l1.2-.7c.3.5.7.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.6-.4-.8-1.3-1.1l-.4-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.3-2.1 1 0 1.8.4 2.3 1.2l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.2 1.2 2.2 2.5 0 1.4-1.1 2.3-2.5 2.3Z"
            fill="#111827"
          />
        </svg>
      );
    case 'django':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#0f5132" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#6ee7b7"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            dj
          </text>
        </svg>
      );
    case 'drf':
      return <Webhook size={size - 1} color="#f472b6" />;
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#38bdf8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" stroke="#38bdf8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.7"
            stroke="#38bdf8"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.7"
            stroke="#38bdf8"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" fill="#f97316" />
          <path d="M12 4.8v14.4l5.1-1.5 1.2-12.9H12Z" fill="#fb923c" />
          <path
            d="M12 8.2H8.4l.2 2.4H12v2.1H9.7l.2 1.8L12 15l2.1-.5.3-2.6H12V9.8h3.7l.2-1.6H12Z"
            fill="#fff"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" fill="#2563eb" />
          <path d="M12 4.8v14.4l5.1-1.5 1.2-12.9H12Z" fill="#3b82f6" />
          <path
            d="M8 8.2h8l-.2 2H9.6l.2 1.7h5.8l-.4 4.1L12 17l-3.2-.9-.2-2h2l.1.8 1.3.4 1.3-.4.2-1.5H8.3L8 8.2Z"
            fill="#fff"
          />
        </svg>
      );
    case 'postgresql':
      return <Database size={size - 1} color="#60a5fa" />;
    case 'sqlite':
      return <Database size={size - 1} color="#38bdf8" />;
    case 'sql':
      return <Database size={size - 1} color="#c084fc" />;
    case 'git':
      return <GitBranch size={size - 1} color="#fb7185" />;
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#f8fafc" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.94c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case 'vscode':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M17.5 2.5 9.2 10.1 4.8 6.8 3 7.8v8.4l1.8 1 4.4-3.3 8.3 7.6 3.5-1.7V4.2l-3.5-1.7Zm0 4.6v9.8l-5.3-4.9 5.3-4.9Z" fill="#38bdf8" />
        </svg>
      );
    case 'postman':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#fb923c" />
          <path d="m8.2 14.8 6.9-6.9 1.6 1.6-6.9 6.9-2.2.6.6-2.2Z" fill="#fff" />
        </svg>
      );
    case 'api':
      return <Globe size={size - 1} color="#a78bfa" />;
    case 'responsive':
      return <Smartphone size={size - 1} color="#38bdf8" />;
    case 'oop':
      return <Braces size={size - 1} color="#c084fc" />;
    case 'crud':
      return <Repeat size={size - 1} color="#34d399" />;
    case 'jwt':
      return <KeyRound size={size - 1} color="#facc15" />;
    case 'validation':
      return <CheckCircle2 size={size - 1} color="#34d399" />;
    case 'hooks':
      return <Workflow size={size - 1} color="#38bdf8" />;
    case 'state':
      return <Layers size={size - 1} color="#e879f9" />;
    default:
      return <Braces size={size - 1} color="#a78bfa" />;
  }
}
