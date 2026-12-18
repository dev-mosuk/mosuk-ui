import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageContainerSizeBreakpoints() {
  // 0. Данные
  const code = `13xs  2rem
12xs  3rem
11xs  4rem
10xs  5rem
9xs   6rem
8xs   7rem
7xs   8rem
6xs   10rem
5xs   12rem
4xs   14rem
3xs   16rem
2xs   18rem
xs    20rem
sm    24rem
md    28rem
lg    32rem
xl    36rem
2xl   42rem
3xl   48rem
4xl   56rem
5xl   64rem
6xl   72rem
7xl   80rem`;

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
