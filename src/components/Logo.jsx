import { Link } from 'react-router-dom';

/* PathPilot logo (shared). Use this everywhere:
   <Logo />                      -> navbar / footer
   <Logo size="lg" subtitle />   -> sidebar
   <Logo compact />              -> icon only                          */

export function LogoMark({ size = 'md' }) {
  const box = size === 'lg' ? 'h-11 w-11 rounded-xl' : 'h-9 w-9 rounded-lg';
  const icon = size === 'lg' ? 'h-6 w-6' : 'h-[18px] w-[18px]';
  return (
    <span
      className={`relative grid ${box} shrink-0 place-items-center bg-gradient-to-br from-[#60A5FA] via-[#2563EB] to-[#1E3A8A] ring-1 ring-white/20 shadow-[0_0_24px_-4px_rgba(37,99,235,.7)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
    >
      <svg viewBox="0 0 24 24" className={`${icon} text-white`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="5" cy="18" r="2" />
        <circle cx="19" cy="6" r="2" />
        <path d="M7 17c4-1 3-9 10-10" />
      </svg>
    </span>
  );
}

export default function Logo({ size = 'md', compact = false, subtitle = false, to = '/' }) {
  return (
    <Link to={to} className="group flex shrink-0 items-center gap-3" aria-label="PathPilot home">
      <LogoMark size={size} />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-display font-semibold tracking-tight text-[#1E3A8A] dark:text-white ${size === 'lg' ? 'text-2xl' : 'text-[17px]'}`}>
            Path
            <span className="bg-gradient-to-r from-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent dark:from-[#60A5FA] dark:to-[#BFDBFE]">
              Pilot
            </span>
          </span>
          {subtitle && (
            <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA]">
              Learning Platform
            </span>
          )}
        </span>
      )}
    </Link>
  );
}