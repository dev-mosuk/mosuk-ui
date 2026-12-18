import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageRadialChartAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Процент прогресса дублируйте текстом рядом с кольцом. Для gauge подписывайте шкалу и текущее значение вне SVG.
      </Typography>
    </Section>
  );
}