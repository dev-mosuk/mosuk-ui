'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { useContainerSize } from '@mosuk/ui/hooks/ContainerSize';
import { useRef } from 'react';

type PageContainerSizeMainProps = {
  code: string;
};

export default function PageContainerSizeMain(props: PageContainerSizeMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        useContainerSize
      </Typography>

      <Demo>
        <PageContainerSizeMainPreview />
        <PageContainerSizeMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageContainerSizeMainPreview() {
  // 0. Данные
  const ref = useRef<HTMLDivElement>(null);
  const { size, isSm, isMd, isLg } = useContainerSize(ref);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-3')}>
      <div
        ref={ref}
        className={classNames(
          'resize-x',
          'overflow-auto',
          'min-w-40',
          'max-w-full',
          'w-80',
          'rounded-md',
          'border',
          'p-4',
        )}
      >
        <Typography type='p2'>size: {size}</Typography>
        <Typography variant='tertiary' type='p3'>
          isSm: {String(isSm)}
        </Typography>
        <Typography variant='tertiary' type='p3'>
          isMd: {String(isMd)}
        </Typography>
        <Typography variant='tertiary' type='p3'>
          isLg: {String(isLg)}
        </Typography>
      </div>

      <Typography variant='tertiary' type='p3'>
        Потяните правый край контейнера - size обновится.
      </Typography>
    </Demo.Preview>
  );
}

function PageContainerSizeMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
