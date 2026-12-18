'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Counter } from '@mosuk/ui/components/Counter';
import { useEffect, useState } from 'react';

type PageCounterMainProps = {
  code: string;
};

export default function PageCounterMain(props: PageCounterMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Counter</Typography>

      <Demo>
        <PageCounterMainPreview />
        <PageCounterMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageCounterMainPreview() {
  // 0. Состояние
  const [count, setCount] = useState(3);

  // 1. Эффекты
  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((current) => (current >= 12 ? 3 : current + 1));
    }, 1600);

    return () => window.clearInterval(id);
  }, []);

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <div className={classNames('flex flex-col items-center', 'gap-2')}>
        <Counter className={classNames('text-2xl')} value={count} />
        <span className={classNames('text-sm', 'text-gray-500', 'font-light')}>
          animation=count (по умолчанию)
        </span>
      </div>
    </Demo.Preview>
  );
}

function PageCounterMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
