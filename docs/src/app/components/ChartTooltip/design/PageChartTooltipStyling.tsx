import { PageChartTooltipStylingConstants } from '@/app/components/ChartTooltip/constants/PageChartTooltipStyling.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChartTooltipStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        <code className='text-inherit'>variant</code> → <code className='text-inherit'>data-variant</code> переопределяет{' '}
        <code className='text-inherit'>--tooltip-*</code>. <code className='text-inherit'>indicator</code> →{' '}
        <code className='text-inherit'>data-shape</code> на маркере. Не перекрашивайте host utility-классами поверх variant.
      </Typography>

      <Api items={PageChartTooltipStylingConstants} />
    </Section>
  );
}