import { PageRadialChartStylingConstants } from '@/app/components/RadialChart/constants/PageRadialChartStyling.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageRadialChartStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Радиусы и углы — на корне. Дорожка — <code className='text-inherit'>background</code> на{' '}
        <code className='text-inherit'>RadialChart.Bar</code>. Корень <code className='text-inherit'>mosuk-radial-chart</code>.
      </Typography>

      <Api items={PageRadialChartStylingConstants} />
    </Section>
  );
}