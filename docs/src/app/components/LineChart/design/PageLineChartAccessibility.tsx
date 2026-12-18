import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageLineChartAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        Различайте серии штрихом и подписью, не только цветом. Используйте <code className='text-inherit'>valueFormatter</code> для
        единиц. Легенда или текстовый итог обязательны для decision-making по графику.
      </Typography>
    </Section>
  );
}