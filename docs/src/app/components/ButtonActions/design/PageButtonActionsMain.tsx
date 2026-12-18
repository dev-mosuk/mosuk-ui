'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

type PageButtonActionsMainProps = {
  code: string;
};

export default function PageButtonActionsMain(props: PageButtonActionsMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ButtonActions
      </Typography>

      <Demo>
        <PageButtonActionsMainPreview />
        <PageButtonActionsMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageButtonActionsMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <ButtonActions className={classNames('w-full', 'gap-2')}>
        <Button variant='ghost'>Отмена</Button>
        <Button>Сохранить</Button>
      </ButtonActions>
    </Demo.Preview>
  );
}

function PageButtonActionsMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
