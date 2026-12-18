'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageCheckboxA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`Связывайте Checkbox с подписью: id на корне и htmlFor на label. isInvalid → aria-invalid.
isIndeterminate — для «частично выбрано», не только смена иконки. isDisabled / isReadOnly / isRequired — через props is*, не DOM disabled.`}
      </Typography>
    </Section>
  );
}