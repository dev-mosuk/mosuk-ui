'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageImageImageConstants } from '@/app/components/Image/constants/PageImageImage.constant';
import classNames from 'classnames';
import { Image } from '@mosuk/ui/components/Image';

type PageImageMainProps = {
  code: string;
};

export default function PageImageMain(props: PageImageMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Image
      </Typography>

      <Demo>
        <PageImageMainPreview />
        <PageImageMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageImageMainPreview() {
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center gap-3', 'h-48')}
    >
      <Image size={32}>
        <Image.Loader />
        <Image.View src={PageImageImageConstants} alt='Логотип' />
        <Image.Fallback>IMG</Image.Fallback>
      </Image>

      <Image size={32} variant='secondary'>
        <Image.Fallback>IMG</Image.Fallback>
      </Image>
    </Demo.Preview>
  );
}

function PageImageMainCode({ code }: { code: string }) {
  return <Demo.Code language='tsx' code={code} />;
}
