'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageTbankTerminalArticle() {
  // 0. Рендер
  return (
    <PageArticle title='TBank Terminal'>
      <Typography variant='tertiary' type='p3'>
        {`TBankTerminal встраивает платёжный виджет Т-Банка. Живой терминал на этой странице не запускаем: нужны ключ и backend paymentStartCallback.`}
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Оберните приложение в{' '}
        <Link
          href='/providers/tbank'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          TBankProvider
        </Link>
        {` на корне. Композиция как у оплаты в магазине: провайдер снаружи, терминал на шаге оплаты.`}
      </Typography>
    </PageArticle>
  );
}
