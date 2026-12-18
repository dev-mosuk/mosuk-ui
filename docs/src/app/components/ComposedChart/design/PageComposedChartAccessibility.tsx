import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageComposedChartAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography type='p3' className='text-tertiary'>
        При двух осях Y подпишите единицы в заголовке виджета. Легенда должна указывать тип геометрии (столбец vs линия). Не
        полагайтесь на цвет стека без текстовых подписей сегментов.
      </Typography>
    </Section>
  );
}