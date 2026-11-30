import Link from 'next/link';

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
          light
            ? 'border-slate-700 bg-slate-800 text-blue-400'
            : 'border-slate-200 bg-navy text-white group-hover:bg-royal group-hover:border-royal'
        }`}
        aria-hidden="true"
      >
        {/* Subtle Connectivity Node Icon */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="7" r="2.5" />
          <circle cx="18" cy="17" r="2.5" />
          <path d="M8.5 11.2 15.5 7.8" />
          <path d="M8.5 12.8 15.5 16.2" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-base font-bold tracking-tight ${
            light ? 'text-white' : 'text-navy'
          }`}
        >
          SWORD ENTERPRISE
        </span>
        <span
          className={`text-[10px] font-medium tracking-widest uppercase ${
            light ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          LLC &middot; Electronics
        </span>
      </span>
    </Link>
  );
}
