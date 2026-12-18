'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageChipFormatConstants } from '@/app/components/Chip/constants/PageChipFormat.constant';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import { Chip } from '@mosuk/ui/components/Chip';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageChipFormat() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='format' className='scroll-mt-14'>
        Format
      </Typography>

      <Demo>
        <PageChipFormatPreview />
        <PageChipFormatCode />
      </Demo>
    </Section>
  );
}

function PageChipFormatPreview() {
  // 0. Данные
  const formats = PageChipFormatConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          format
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {formats.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                {item.format === 'icon' ? (
                  <Chip size={6} format='icon'>
                    <Check strokeWidth={2} />
                  </Chip>
                ) : (
                  <Chip size={6} format='button'>
                    Метка
                  </Chip>
                )}
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {`format="${item.format}"`}
                </Typography>
              </div>
            </li>

            {index !== formats.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageChipFormatCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Chip format='button'>Метка</Chip>
      <Chip format='icon'>
        <Check strokeWidth={2} />
      </Chip>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
