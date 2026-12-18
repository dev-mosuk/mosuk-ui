'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageChipColorConstants } from '@/app/components/Chip/constants/PageChipColor.constant';
import classNames from 'classnames';
import { Chip } from '@mosuk/ui/components/Chip';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageChipColor() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='color' className='scroll-mt-14'>
        Color
      </Typography>

      <Demo>
        <PageChipColorPreview />
        <PageChipColorCode />
      </Demo>
    </Section>
  );
}

function PageChipColorPreview() {
  // 0. Данные
  const colors = PageChipColorConstants;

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
          color
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {colors.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Chip size={6} color={item.color}>
                  {item.color}
                </Chip>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.color}
                </Typography>
              </div>
            </li>

            {index !== colors.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageChipColorCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Chip color='accent'>accent</Chip>
      <Chip color='default'>default</Chip>
      <Chip color='success'>success</Chip>
      <Chip color='warning'>warning</Chip>
      <Chip color='danger'>danger</Chip>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
