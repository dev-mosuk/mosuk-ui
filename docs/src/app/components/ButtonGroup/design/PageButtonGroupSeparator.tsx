'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageButtonGroupSeparatorConstants } from '@/app/components/ButtonGroup/constants/PageButtonGroupSeparator.constant';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageButtonGroupSeparator() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='separator' className='scroll-mt-14'>Separator</Typography>

      <Demo>
        <PageButtonGroupSeparatorPreview />
        <PageButtonGroupSeparatorCode />
      </Demo>
    </Section>
  );
}

function PageButtonGroupSeparatorPreview() {
  // 0. Данные
  const modes = PageButtonGroupSeparatorConstants;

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
          Separator
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {modes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <ButtonGroup variant='primary' size={8}>
                  <Button>Слева</Button>
                  {item.withSeparator && <ButtonGroup.Separator />}
                  <Button>Справа</Button>
                </ButtonGroup>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.withSeparator ? 'с Separator' : 'без Separator'}
                </Typography>
              </div>
            </li>

            {index !== modes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageButtonGroupSeparatorCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <ButtonGroup variant='primary' size={8}>
        <Button>Слева</Button>
        <ButtonGroup.Separator />
        <Button>Справа</Button>
      </ButtonGroup>

      <ButtonGroup variant='primary' size={8}>
        <Button>Слева</Button>
        <Button>Справа</Button>
      </ButtonGroup>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
