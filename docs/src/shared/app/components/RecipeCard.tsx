'use client';

import classNames from 'classnames';
import Link from 'next/link';
import { Typography } from '@mosuk/ui/components/Typography';

type RecipeCardProps = {
  href: string;
  title: string;
  description: string;
};

export function RecipeCard({ href, title, description }: RecipeCardProps) {
  return (
    <Link
      href={href}
      className={classNames(
        'block rounded-xl border border-zinc-200 p-4 transition-colors',
        'hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600',
      )}
    >
      <Typography type='p3'>{title}</Typography>
      <Typography type='p4' variant='tertiary' className='mt-1'>
        {description}
      </Typography>
    </Link>
  );
}
