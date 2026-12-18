'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Textarea } from '@mosuk/ui/components/Textarea';
import { useState } from 'react';

export default function PageTextareaAutoSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='auto-size' className='scroll-mt-14'>
        AutoSize
      </Typography>

      <Demo>
        <PageTextareaAutoSizePreview />
        <PageTextareaAutoSizeCode />
      </Demo>
    </Section>
  );
}

const LONG_TEXT = [
  'Строка 1 - высота растёт вместе с текстом.',
  'Строка 2 - minRows и maxRows ограничивают диапазон.',
  'Строка 3 - ещё чуть текста для высоты.',
].join('\n');

function PageTextareaAutoSizePreview() {
  // 0. Состояние
  const [value, setValue] = useState(LONG_TEXT);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center gap-3',
        'min-h-48',
      )}
    >
      <Textarea
        size={9}
        variant='outline'
        isAutoSize
        minRows={2}
        maxRows={8}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder='Пишите - высота растёт'
        className={classNames('w-80')}
      />
      <button
        type='button'
        onClick={() => setValue('')}
        className={classNames(
          'text-xs text-gray-500 underline',
          'cursor-pointer',
        )}
      >
        Очистить
      </button>
    </Demo.Preview>
  );
}

function PageTextareaAutoSizeCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [value, setValue] = useState('');

  return (
    <Textarea
      size={9}
      variant='outline'
      isAutoSize
      minRows={2}
      maxRows={8}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      placeholder='Пишите - высота растёт'
    />
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
