import { PageComposedChartStylingConstants } from '@/app/components/ComposedChart/constants/PageComposedChartStyling.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageComposedChartStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Каждый тип серии стилизуется на своём слоте: <code className='text-inherit'>Bar</code>, <code className='text-inherit'>Line</code>,{' '}
        <code className='text-inherit'>Area</code>. Две оси — <code className='text-inherit'>yAxisId</code> +{' '}
        <code className='text-inherit'>orientation</code> на <code className='text-inherit'>YAxis</code>.
      </Typography>

      <Api items={PageComposedChartStylingConstants} />
    </Section>
  );
}