import { Code } from '@mosuk/ui/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageContainerSizeSetup() {
  const code = `import { useContainerSize } from '@mosuk/ui/hooks/ContainerSize';
import { useRef } from 'react';

export default function Example() {
  const ref = useRef<HTMLDivElement>(null);
  const { isSm, size } = useContainerSize(ref);

  return (
    <div ref={ref} className='w-full max-w-md'>
      {isSm ? 'compact' : size}
    </div>
  );
}`;

  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>
        Подключение
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Передайте ref на элемент с ненулевой шириной. Провайдер не требуется.
      </Typography>

      <Code language='tsx' code={code} />
    </Section>
  );
}