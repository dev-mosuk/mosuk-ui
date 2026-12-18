'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Video } from '@mosuk/ui/components/Video';

type PageVideoMainProps = {
  code: string;
};

export default function PageVideoMain(props: PageVideoMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Video</Typography>

      <Demo>
        <PageVideoMainPreview />
        <PageVideoMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageVideoMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Video
        controls
        poster='/static/logo/icon-512x512.png'
        className={classNames(
          'w-full max-w-md',
          'rounded-2xl',
          'overflow-hidden',
        )}
      />
    </Demo.Preview>
  );
}

function PageVideoMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
