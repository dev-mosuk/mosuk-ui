import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Image } from '@mosuk/ui/components/Image';

export default function PageImageAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageImageAnatomyCode />
    </Section>
  );
}

function PageImageAnatomyCode() {
  const code = `
<Image>
  <Image.Loader />
  <Image.View src="…" alt="…" />
  <Image.Fallback />
</Image>`;

  return <Code language='tsx' code={code} />;
}
