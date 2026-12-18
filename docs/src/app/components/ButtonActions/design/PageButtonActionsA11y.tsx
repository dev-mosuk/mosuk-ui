'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const good = `export function Good() {
  return (
    <ButtonActions as="div" isDisabled className="w-full">
      <Button isDisabled>Отправить</Button>
    </ButtonActions>
  );
}`;

export default function PageButtonActionsA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography variant='tertiary' type='p3'>
        `isDisabled` на панели ставит `aria-disabled` и блокирует pointer events. Для
        футера без навигации можно `as=&quot;div&quot;`.
      </Typography>
      <Code language='tsx' code={good} />
    </Section>
  );
}