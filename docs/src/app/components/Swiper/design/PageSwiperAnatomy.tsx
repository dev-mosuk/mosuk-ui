import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Swiper } from '@mosuk/ui/components/Swiper';

export default function PageSwiperAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSwiperAnatomyCode />
    </Section>
  );
}

function PageSwiperAnatomyCode() {
  // 0. Данные
  const code = `
<Swiper>
  <Swiper.Slide />
  <Swiper.Hover />
  <Swiper.Navigation />
  <Swiper.Prev />
  <Swiper.Next />
</Swiper>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
