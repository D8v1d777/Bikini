'use client';

import type { ButtonHTMLAttributes } from 'react';

export default function LiquidButton({
  children = 'Explore collection',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      type={props.type ?? 'button'}
      className={[
        'group relative isolate inline-flex h-12 items-center justify-center overflow-hidden rounded-full border border-[color:var(--color-border,#d1d5db)] bg-[var(--color-background,#fff)] px-6 text-sm font-semibold text-[color:var(--color-foreground,#030712)] shadow-sm transition duration-200 hover:border-[color:var(--color-foreground,#030712)] hover:shadow-md active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-ring,#030712)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="absolute left-1/2 top-full -z-10 aspect-square w-[170%] -translate-x-1/2 rounded-[42%] bg-[var(--color-primary,#030712)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[58%] group-focus-visible:-translate-y-[58%] group-active:-translate-y-[62%] motion-reduce:transition-none" />
      <span className="transition-colors duration-500 group-hover:text-[color:var(--color-primary-foreground,#fff)] group-focus-visible:text-[color:var(--color-primary-foreground,#fff)] motion-reduce:transition-none">
        {children}
      </span>
    </button>
  );
}
