import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { YandexMetrikaProvider } from '@mosuk/ui/providers/YandexMetrika';

type PageYandexMetrikaMainProps = {
  code: string;
};

export default function PageYandexMetrikaMain(props: PageYandexMetrikaMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>YandexMetrikaProvider</Typography>

      <PageYandexMetrikaMainCode code={props.code} />
    </Section>
  );
}

function PageYandexMetrikaMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
