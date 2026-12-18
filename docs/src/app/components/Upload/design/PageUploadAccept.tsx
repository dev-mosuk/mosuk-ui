'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Image } from 'lucide-react';
import { Upload } from '@mosuk/ui/components/Upload';
import { useState } from 'react';

export default function PageUploadAccept() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='accept' className='scroll-mt-14'>Accept</Typography>

      <Demo>
        <PageUploadAcceptPreview />
        <PageUploadAcceptCode />
      </Demo>
    </Section>
  );
}

function PageUploadAcceptPreview() {
  // 0. Состояние
  const [fileName, setFileName] = useState('');

  // 1. Обработчики
  const handleChange = (files: File[]) => {
    const file = files?.[0];

    if (!file) {
      return;
    }

    setFileName(file.name);
  };

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center gap-3',
        'h-48',
        'p-6',
      )}
    >
      <Upload onChange={handleChange} accept='image/*'>
        <Upload.Open
          className={classNames(
            'group/button',
            'button-8',
            'action-fill-white',
            'cursor-pointer',
            'hover:action-fill-primary-100',
          )}
        >
          <Image
            strokeWidth={2}
            className={classNames(
              'text-gray-500',
              'duration-200',
              'group-hover/button:text-primary-500',
            )}
          />

          <span
            className={classNames(
              'text-sm',
              'font-light text-black',
              'duration-200',
              'group-hover/button:text-primary-500',
            )}
          >
            Только изображения
          </span>
        </Upload.Open>
      </Upload>

      {fileName ? (
        <span className={classNames('text-xs', 'text-gray-500', 'font-light')}>
          {fileName}
        </span>
      ) : null}
    </Demo.Preview>
  );
}

function PageUploadAcceptCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Upload onChange={(files) => console.log(files)} accept='image/*'>
      <Upload.Open
        className={classNames(
          'group/button',
          'button-8',
          'action-fill-white',
          'cursor-pointer',
          'hover:action-fill-primary-100',
        )}
      >
        <Image strokeWidth={2} />
        <span>Только изображения</span>
      </Upload.Open>
    </Upload>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
