import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Accordion } from '@mosuk/ui/components/Accordion';

export default function PageAccordionAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageAccordionAnatomyCode />
    </Section>
  );
}

function PageAccordionAnatomyCode() {
  // 0. Данные
  const code = `
<Accordion>
  <Accordion.Item>
    <Accordion.Header />
    <Accordion.Content />
  </Accordion.Item>
</Accordion>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
