import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { storageCookieService } from '@mosuk/ui/services/StorageCookie';

type PageStorageCookieMainProps = {
  code: string;
};

export default function PageStorageCookieMain(props: PageStorageCookieMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>storageCookieService</Typography>

      <PageStorageCookieMainCode code={props.code} />
    </Section>
  );
}

function PageStorageCookieMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
