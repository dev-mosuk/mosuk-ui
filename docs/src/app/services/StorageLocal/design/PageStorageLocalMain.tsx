'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

type PageStorageLocalMainProps = {
  code: string;
};

export default function PageStorageLocalMain(props: PageStorageLocalMainProps) {
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        storageLocalService
      </Typography>

      <PageStorageLocalMainCode code={props.code} />
    </Section>
  );
}

function PageStorageLocalMainCode({ code }: { code: string }) {
  return <Code language='tsx' code={code} />;
}
