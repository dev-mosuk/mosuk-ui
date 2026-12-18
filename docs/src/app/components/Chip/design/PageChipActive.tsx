'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageChipActiveConstants } from '@/app/components/Chip/constants/PageChipActive.constant';
import classNames from 'classnames';
import { Chip } from '@mosuk/ui/components/Chip';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageChipActive() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='active' className='scroll-mt-14'>
        Active
      </Typography>

      <Demo>
        <PageChipActivePreview />
        <PageChipActiveCode />
      </Demo>
    </Section>
  );
}

function PageChipActivePreview() {
  // 0. Данные
  const states = PageChipActiveConstants;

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
          Prop
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {states.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Chip as='button' size={6} isActive={item.isActive}>
                  {item.name}
                </Chip>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.isActive ? `${item.prop}={true}` : 'default'}
                </Typography>
              </div>
            </li>

            {index !== states.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageChipActiveCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Chip as='button'>Обычный</Chip>
      <Chip as='button' isActive>
        Активный
      </Chip>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
