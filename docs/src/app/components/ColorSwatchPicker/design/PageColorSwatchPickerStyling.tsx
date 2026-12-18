'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorSwatchPickerStyling() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`\`layout\`, \`size\`, \`variant\` на корне → \`data-layout\`, \`data-size\`, \`data-variant\`. Размер ячеек не задавайте utilities на Item.

\`ColorSwatchPicker.Item\` выставляет \`--color-swatch-current\` для обводки выбранного. \`ColorSwatchPicker.Indicator\`: \`data-light-color\` переключает цвет иконки для контраста.`}
      </Typography>
    </Section>
  );
}