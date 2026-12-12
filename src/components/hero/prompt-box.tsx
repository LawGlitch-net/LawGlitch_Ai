import { useEffect, useState } from 'react';
import { ArrowUp, FileText, Paperclip, PenLine, Scale, Search } from 'lucide-react';
import { prompts, suggestions } from '@/config/prompts';
import { saulPromptUrl } from '@/config/site';

export function PromptBox({ paused }: { paused: boolean }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const current = prompts[index] ?? prompts[0] ?? '';

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    const listener = () => setReduced(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (paused || reduced || hovered || tabHidden || !current) return;
    const complete = length === current.length;
    const jitter = Math.floor(Math.random() * 24) - 12;
    const delay =
      !deleting && complete
        ? 1800
        : deleting && length === 0
          ? 350
          : deleting
            ? 18
            : Math.max(20, 38 + jitter);

    const timeout = window.setTimeout(() => {
      if (!deleting && complete) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((previous) => (previous + 1) % prompts.length);
      } else {
        setLength((previous) => previous + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [current, deleting, hovered, length, paused, reduced, tabHidden]);

  const icons = { search: Search, file: FileText, pen: PenLine, scale: Scale };
  const displayed = reduced ? current : current.slice(0, length);

  return (
    <div className="composer-wrap">
      <a
        className={`composer ${paused || hovered ? 'paused' : ''}`}
        href={saulPromptUrl(current)}
        aria-label="Open Saul AI"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span className="sr-only">Explore legal research with Saul AI.</span>
        <span className="composer-placeholder" aria-hidden="true">
          {displayed}
          <span className="typing-caret" />
        </span>
        <div className="composer-tools" aria-hidden="true">
          <span className="attachment">
            <Paperclip strokeWidth={1.5} />
          </span>
          <span className="send-icon">
            <ArrowUp strokeWidth={1.8} />
          </span>
        </div>
      </a>
      <div className="prompt-chips">
        {suggestions.map((suggestion) => {
          const Icon = icons[suggestion.icon];
          return (
            <a
              className="prompt-chip"
              key={suggestion.label}
              href={saulPromptUrl(suggestion.prompt)}
            >
              <Icon strokeWidth={1.4} />
              {suggestion.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
