'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSegmentSizeConstants } from '@/app/components/Segment/constants/PageSegmentSize.constant';
import classNames from 'classnames';
import { Segment } from '@mosuk/ui/components/Segment';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment, useState } from 'react';

export default function PageSegmentSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Размеры</Typography>

      <Demo>
        <PageSegmentSizePreview />
        <PageSegmentSizeCode />
      </Demo>
    </Section>
  );
}

function PageSegmentSizePreview() {
  // 0. Данные
  const sizes = PageSegmentSizeConstants;
  const labels = [
    { value: 'one', name: 'Один' },
    { value: 'two', name: 'Два' },
    { value: 'three', name: 'Три' },
  ];

  // 1. Состояние
  const [value, setValue] = useState('one');

  // 2. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          size
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {sizes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Segment
                  value={value}
                  onChange={setValue}
                  size={item.size}
                  variant='secondary'
                >
                  {labels.map((label, labelIndex) => (
                    <Segment.Button key={labelIndex} value={label.value}>
                      {label.name}
                    </Segment.Button>
                  ))}

                  <Segment.Indicator />
                </Segment>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {`size={${item.size}}`}
                </Typography>
              </div>
            </li>

            {index !== sizes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageSegmentSizeCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [value, setValue] = useState('one');

  return (
    <Segment size={8} variant="secondary" value={value} onChange={setValue}>
      <Segment.Button value="one">Один</Segment.Button>
      <Segment.Button value="two">Два</Segment.Button>
      <Segment.Button value="three">Три</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
