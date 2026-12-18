'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { useScreenSize } from '@mosuk/ui/hooks/ScreenSize';

type PageScreenSizeMainProps = {
  code: string;
};

export default function PageScreenSizeMain(props: PageScreenSizeMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        useScreenSize
      </Typography>

      <Demo>
        <PageScreenSizeMainPreview />
        <PageScreenSizeMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageScreenSizeMainPreview() {
  // 0. Данные
  const { size, isMobile, isTablet, isDesktop } = useScreenSize();

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-2')}>
      <Typography type='p2'>size: {size}</Typography>
      <Typography variant='tertiary' type='p3'>
        isMobile: {String(isMobile)}
      </Typography>
      <Typography variant='tertiary' type='p3'>
        isTablet: {String(isTablet)}
      </Typography>
      <Typography variant='tertiary' type='p3'>
        isDesktop: {String(isDesktop)}
      </Typography>
    </Demo.Preview>
  );
}

function PageScreenSizeMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
