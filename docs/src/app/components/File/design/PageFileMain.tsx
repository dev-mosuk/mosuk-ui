'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageFileImageConstants } from '@/app/components/File/constants/PageFileImage.constant';
import classNames from 'classnames';
import { File } from '@mosuk/ui/components/File';

type PageFileMainProps = {
  code: string;
};

export default function PageFileMain(props: PageFileMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        File
      </Typography>

      <Demo>
        <PageFileMainPreview />
        <PageFileMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageFileMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center gap-3', 'h-48')}
    >
      <File size={12} name='report.pdf' extension='pdf'>
        <File.View
          src={PageFileImageConstants}
          alt='report'
        />
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>

      <File size={12} name='brief.pdf' extension='pdf' variant='primary'>
        <File.Fallback>
          <File.Icon />
        </File.Fallback>
      </File>
    </Demo.Preview>
  );
}

function PageFileMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
