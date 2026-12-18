'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Paperclip } from 'lucide-react';
import { Upload } from '@mosuk/ui/components/Upload';
import { useState } from 'react';

export default function PageUploadMultiple() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='multiple' className='scroll-mt-14'>Multiple</Typography>

      <Demo>
        <PageUploadMultiplePreview />
        <PageUploadMultipleCode />
      </Demo>
    </Section>
  );
}

function PageUploadMultiplePreview() {
  // 0. Состояние
  const [fileNames, setFileNames] = useState<string[]>([]);

  // 1. Обработчики
  const handleChange = (files: File[]) => {
    if (!files?.length) {
      return;
    }

    setFileNames(files.map((file) => file.name));
  };

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center gap-3',
        'h-56',
        'p-6',
      )}
    >
      <Upload onChange={handleChange} accept='*/*' multiple>
        <Upload.Open
          className={classNames(
            'group/button',
            'button-8',
            'action-fill-white',
            'cursor-pointer',
            'hover:action-fill-primary-100',
          )}
        >
          <Paperclip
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
            Несколько файлов
          </span>
        </Upload.Open>
      </Upload>

      {fileNames.length > 0 ? (
        <ul className={classNames('flex flex-col gap-1')}>
          {fileNames.map((name, index) => (
            <li
              key={index}
              className={classNames('text-xs', 'text-gray-500', 'font-light')}
            >
              {name}
            </li>
          ))}
        </ul>
      ) : null}
    </Demo.Preview>
  );
}

function PageUploadMultipleCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [fileNames, setFileNames] = useState<string[]>([]);

  const handleChange = (files: File[]) => {
    if (!files?.length) {
      return;
    }

    setFileNames(files.map((file) => file.name));
  };

  return (
    <Upload onChange={handleChange} accept='*/*' multiple>
      <Upload.Open
        className={classNames(
          'group/button',
          'button-8',
          'action-fill-white',
          'cursor-pointer',
          'hover:action-fill-primary-100',
        )}
      >
        <Paperclip strokeWidth={2} />
        <span>Несколько файлов</span>
      </Upload.Open>
    </Upload>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
