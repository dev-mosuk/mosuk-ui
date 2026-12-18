import { Code } from '@mosuk/ui/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageScreenSizeSetup() {
  const code = `import { useScreenSize } from '@mosuk/ui/hooks/ScreenSize';

export default function Example() {
  const { isMobile, size } = useScreenSize();
  return <span>{isMobile ? 'mobile' : size}</span>;
}`;

  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>
        Подключение
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Провайдер не нужен. Хук только в client component.
      </Typography>

      <Code language='tsx' code={code} />
    </Section>
  );
}