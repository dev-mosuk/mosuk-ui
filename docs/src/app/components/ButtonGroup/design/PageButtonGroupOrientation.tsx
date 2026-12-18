'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageButtonGroupOrientationConstants } from '@/app/components/ButtonGroup/constants/PageButtonGroupOrientation.constant';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageButtonGroupOrientation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='orientation' className='scroll-mt-14'>Orientation</Typography>

      <Demo>
        <PageButtonGroupOrientationPreview />
        <PageButtonGroupOrientationCode />
      </Demo>
    </Section>
  );
}

function PageButtonGroupOrientationPreview() {
  // 0. Данные
  const orientations = PageButtonGroupOrientationConstants;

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
          orientation
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {orientations.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames(
                'flex items-start justify-between gap-4',
                item.orientation === 'vertical' && 'items-center',
              )}
            >
              <div className={classNames('w-full')}>
                <ButtonGroup
                  variant='primary'
                  size={8}
                  orientation={item.orientation}
                >
                  <Button>Первая</Button>
                  <ButtonGroup.Separator />
                  <Button>Вторая</Button>
                  <ButtonGroup.Separator />
                  <Button>Третья</Button>
                </ButtonGroup>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.orientation}
                </Typography>
              </div>
            </li>

            {index !== orientations.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageButtonGroupOrientationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <ButtonGroup variant='primary' size={8} orientation='horizontal'>
        <Button>Первая</Button>
        <ButtonGroup.Separator />
        <Button>Вторая</Button>
      </ButtonGroup>

      <ButtonGroup variant='primary' size={8} orientation='vertical'>
        <Button>Первая</Button>
        <ButtonGroup.Separator />
        <Button>Вторая</Button>
      </ButtonGroup>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
