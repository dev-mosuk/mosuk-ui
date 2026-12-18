import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Observer } from '@mosuk/ui/components/Observer';

export default function PageObserverAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageObserverAnatomyCode />
    </Section>
  );
}

function PageObserverAnatomyCode() {
  // 0. Данные
  const code = `
<Observer />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
