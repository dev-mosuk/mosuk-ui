'use client';

import { PageHandbookNavConstants, getHandbookNeighbors } from '@/app/overview/handbook/constants/PageHandbookNav.constant';
import classNames from 'classnames';
import { Typography } from 'mosuk-ui/components/Typography';
import Link from 'next/link';

type PageHandbookNavProps = {
  href: string;
};

export default function PageHandbookNav({
  href,
}: PageHandbookNavProps) {
  // 0. Данные
  const { prev, next } = getHandbookNeighbors(href);

  // 1. Рендер
  return (
    <Typography variant='tertiary' type='p3'>
      {prev ? (
        <Link
          href={prev.href}
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          ← {prev.label}
        </Link>
      ) : (
        <span>Handbook</span>
      )}
      {' · '}
      {next ? (
        <Link
          href={next.href}
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          {next.label} →
        </Link>
      ) : (
        <Link
          href='/overview/handbook'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          Оглавление
        </Link>
      )}
    </Typography>
  );
}
