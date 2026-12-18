'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorAreaStyling() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Проп \`isShowDots\` включает \`data-show-dots='true'\` и точечную сетку в CSS. Размер плоскости задавайте \`className\` (\`h-*\`, \`w-*\`); дефолт — квадрат с \`max-width\` от \`--spacing\`.

Kit выставляет \`--color-area-background\` на корне и \`--color-area-thumb-color\` на \`ColorArea.Thumb\` из render props react-aria. Не переопределяйте эти переменные на родителе.

Допустимо: \`className\` на корне и thumb. Состояния \`data-disabled\`, \`data-focus-visible\`, \`data-dragging\` приходят от RAC на thumb.`}
      </Typography>
    </Section>
  );
}