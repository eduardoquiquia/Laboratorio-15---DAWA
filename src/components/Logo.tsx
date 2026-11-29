export default function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'h-11 w-11' : 'h-8 w-8';
  const text = size === 'lg' ? 'text-xl' : 'text-[17px]';

  return (
    <span className="inline-flex items-center gap-2.5 text-tec">
      <svg aria-hidden viewBox="0 0 32 32" className={box} fill="none">
        <rect x="1" y="1" width="30" height="30" rx="9" stroke="currentColor" strokeWidth="2" />
        <path d="M9 22V11l7 7 7-7v11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {size === 'md' && (
        <span className={`${text} hidden whitespace-nowrap font-semibold tracking-tight sm:inline`}>Mini Marketplace</span>
      )}
    </span>
  );
}
