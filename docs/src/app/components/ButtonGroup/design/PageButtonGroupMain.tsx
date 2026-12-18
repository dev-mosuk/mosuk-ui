'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

type PageButtonGroupMainProps = {
  code: string;
};

export default function PageButtonGroupMain(props: PageButtonGroupMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>ButtonGroup</Typography>

      <Demo>
        <PageButtonGroupMainPreview />
        <PageButtonGroupMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageButtonGroupMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center gap-3', 'h-48')}
    >
      <ButtonGroup variant='primary' size={8}>
        <Button>
          <AlignLeft strokeWidth={2} />
          Слева
        </Button>
        <ButtonGroup.Separator />
        <Button>
          <AlignCenter strokeWidth={2} />
          Центр
        </Button>
        <ButtonGroup.Separator />
        <Button>
          <AlignRight strokeWidth={2} />
          Справа
        </Button>
      </ButtonGroup>
    </Demo.Preview>
  );
}

function PageButtonGroupMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
