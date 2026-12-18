'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

type PageSectionMainProps = {
  code: string;
};

export default function PageSectionMain(props: PageSectionMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Section</Typography>

      <Demo>
        <PageSectionMainPreview />
        <PageSectionMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSectionMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Section className={classNames('w-full max-w-md')}>
        <span className={classNames('text-sm', 'font-medium')}>
          Настройки профиля
        </span>
        <span className={classNames('text-sm', 'text-gray-500', 'font-light')}>
          Section - колонка с фиксированным gap. Собирайте блоки контента без
          ручных отступов между детьми.
        </span>
        <span className={classNames('text-sm', 'font-light')}>
          Имя, email и аватар
        </span>
      </Section>
    </Demo.Preview>
  );
}

function PageSectionMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
