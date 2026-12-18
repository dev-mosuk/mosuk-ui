import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageScreenSizeBreakpoints() {
  // 0. Данные
  const code = `2xs  0
xs   468
sm   640
md   768
lg   1024
xl   1280
2xl  1536`;

  // 1. Рендер
  return (
    <Section>
      <Typography type='h4' id='breakpoints' className='scroll-mt-14'>
        Breakpoints
      </Typography>

      <Code language='bash' code={code} />
    </Section>
  );
}
