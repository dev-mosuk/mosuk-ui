'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Observer } from '@mosuk/ui/components/Observer';
import { useEffect, useRef, useState } from 'react';

type PageObserverMainProps = {
  code: string;
};

export default function PageObserverMain(props: PageObserverMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Observer</Typography>

      <Demo>
        <PageObserverMainPreview />
        <PageObserverMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageObserverMainPreview() {
  // 0. Данные
  const items = Array.from({ length: 12 }, (_, index) => index + 1);

  // 1. Состояние
  const rootRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<HTMLElement | null>(null);
  const [hits, setHits] = useState(0);

  // 2. Эффекты
  useEffect(() => {
    const root = rootRef.current;
    const target = observerRef.current;

    if (!root || !target) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        setHits((value) => value + 1);
      },
      { root, threshold: 0 },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  // 3. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'h-64', 'p-0')}>
      <span className={classNames('px-4 pt-3', 'text-sm', 'font-light')}>
        Пересечений: {hits}
      </span>

      <div
        ref={rootRef}
        className={classNames('overflow-y-auto', 'h-full', 'px-4 pb-4')}
      >
        <div className={classNames('relative', 'flex flex-col gap-2', 'pb-8')}>
          {items.map((item, index) => (
            <div
              key={index}
              className={classNames(
                'flex items-center',
                'h-10',
                'px-3',
                'bg-gray-100',
                'rounded-lg',
                'text-sm',
                'font-light',
              )}
            >
              Элемент {item}
            </div>
          ))}

          <Observer ref={observerRef} />
        </div>
      </div>
    </Demo.Preview>
  );
}

function PageObserverMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
