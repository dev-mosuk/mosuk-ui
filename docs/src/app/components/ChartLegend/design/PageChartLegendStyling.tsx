import { PageChartLegendStylingConstants } from '@/app/components/ChartLegend/constants/PageChartLegendStyling.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChartLegendStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Корень <code className='text-inherit'>data-indicator</code> (<code className='text-inherit'>dot</code> /{' '}
        <code className='text-inherit'>line</code>). Маркер <code className='text-inherit'>data-tone</code>{' '}
        <code className='text-inherit'>1</code>–<code className='text-inherit'>5</code> →{' '}
        <code className='text-inherit'>--color-chart-N</code>. Класс <code className='text-inherit'>mosuk-chart-legend</code>.
      </Typography>

      <Api items={PageChartLegendStylingConstants} />
    </Section>
  );
}