import { Link } from '@tanstack/react-router';
import logoUrl from '@/assets/brand/lawglitch-logo.png';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`wordmark ${className}`.trim()} aria-label="LawGlitch home">
      <img
        src={logoUrl}
        alt="LawGlitch"
        width={24}
        height={24}
        className="brand-icon h-6 w-6 rounded-sm object-contain"
      />
      <span>
        LawGlitch<span className="text-primary">.</span>
      </span>
    </Link>
  );
}
