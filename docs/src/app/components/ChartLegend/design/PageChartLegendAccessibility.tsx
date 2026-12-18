import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChartLegendAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Используйте <code className='text-inherit'>ChartLegend.Label</code> для имён серий. Порядок Item должен совпадать с
        логикой чтения графика. Опционально <code className='text-inherit'>aria-label</code> на корне легенды.
      </Typography>
    </Section>
  );
}