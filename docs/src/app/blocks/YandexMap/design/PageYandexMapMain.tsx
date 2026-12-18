import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

type PageYandexMapMainProps = {
  code: string;
};

export default function PageYandexMapMain(props: PageYandexMapMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>YandexMap</Typography>

      <PageYandexMapMainCode code={props.code} />
    </Section>
  );
}

function PageYandexMapMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
