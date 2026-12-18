'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorPickerStyling() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`\`className\` на \`ColorPicker\` — обёртка вокруг children триггера. Оформление кнопки: \`ColorPicker.Trigger\`; панели: \`ColorPicker.Popover\` и \`placement\` (default \`bottom left\`).

Токены popover в CSS module: \`--color-picker-popover-bg\`, \`-color\`, \`-border\`, \`-radius\`, \`-shadow\` на \`:root\` / \`[data-theme='dark']\`. Переопределяйте на уровне темы, не inline на корне picker. Popover также использует \`--trigger-anchor-point\` (overlay).`}
      </Typography>
    </Section>
  );
}