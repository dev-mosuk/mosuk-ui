'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageTbankArticle() {
  // 0. Рендер
  return (
    <PageArticle title='TBankProvider'>
      <Typography variant='tertiary' type='p3'>
        {`TBankProvider готовит SDK оплаты. Вешают на корень, если в приложении есть платёжный терминал. Своих пропсов кроме children в d.ts нет.`}
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Компонент терминала:{' '}
        <Link
          href='/components/tbank-terminal'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          TBankTerminal
        </Link>
        .
      </Typography>
    </PageArticle>
  );
}
