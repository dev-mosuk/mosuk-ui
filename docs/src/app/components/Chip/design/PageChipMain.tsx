'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Chip } from '@mosuk/ui/components/Chip';

type PageChipMainProps = {
  code: string;
};

export default function PageChipMain(props: PageChipMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='chip' className='scroll-mt-14'>
        Chip
      </Typography>

      <Demo>
        <PageChipMainPreview />
        <PageChipMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageChipMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Chip>Фильтр</Chip>
      <Chip variant='secondary' color='success'>
        Успех
      </Chip>
      <Chip variant='tertiary' color='warning'>
        Внимание
      </Chip>
      <Chip variant='ghost' color='danger'>
        Ошибка
      </Chip>
    </Demo.Preview>
  );
}

function PageChipMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
