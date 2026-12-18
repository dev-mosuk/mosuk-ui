'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const good = `export function Good() {
  return (
    <ButtonGroup variant="primary" size={8} aria-label="Выравнивание">
      <Button>Left</Button>
      <Button>Right</Button>
    </ButtonGroup>
  );
}`;

export default function PageButtonGroupA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography variant='tertiary' type='p3'>
        Корень имеет `role=&quot;group&quot;`. Добавьте `aria-label`, если нет видимой подписи.
      </Typography>
      <Code language='tsx' code={good} />
    </Section>
  );
}