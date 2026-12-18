'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorPickerAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`\`ColorPicker.Trigger\` — кнопка RAC: задайте \`aria-label\`, если нет видимого текста. \`isDisabled\` на picker блокирует открытие.

Popover использует dialog/focus management react-aria. Дочерние \`ColorArea\` / \`ColorSlider\` сохраняют свои a11y-поведения внутри панели.`}
      </Typography>
    </Section>
  );
}