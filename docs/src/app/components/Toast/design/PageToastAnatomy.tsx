import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Toast } from '@mosuk/ui/components/Toast';

export default function PageToastAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageToastAnatomyCode />
    </Section>
  );
}

function PageToastAnatomyCode() {
  // 0. Данные
  const code = `
<Toast>
  <Toast.Close />
</Toast>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
