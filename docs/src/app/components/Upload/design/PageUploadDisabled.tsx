'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Paperclip } from 'lucide-react';
import { Upload } from '@mosuk/ui/components/Upload';

export default function PageUploadDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageUploadDisabledPreview />
        <PageUploadDisabledCode />
      </Demo>
    </Section>
  );
}

function PageUploadDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Upload isDisabled accept='*/*'>
        <Upload.Open
          className={classNames(
            'group/button',
            'button-8',
            'action-fill-white',
            'cursor-pointer',
            'hover:action-fill-primary-100',
          )}
        >
          <Paperclip strokeWidth={2} className={classNames('text-gray-500')} />

          <span className={classNames('text-sm', 'font-light text-black')}>
            Прикрепить
          </span>
        </Upload.Open>
      </Upload>
    </Demo.Preview>
  );
}

function PageUploadDisabledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Upload isDisabled accept='*/*'>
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
        <span>Прикрепить</span>
      </Upload.Open>
    </Upload>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
