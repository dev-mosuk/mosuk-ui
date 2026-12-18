'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTextEditorVariantConstants } from '@/app/components/TextEditor/constants/PageTextEditorVariant.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { TextEditor } from '@mosuk/ui/components/TextEditor';
import { Fragment } from 'react/jsx-runtime';

export default function PageTextEditorVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageTextEditorVariantPreview />
        <PageTextEditorVariantCode />
      </Demo>
    </Section>
  );
}

function PageTextEditorVariantPreview() {
  // 0. Данные
  const variants = PageTextEditorVariantConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          variant
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {variants.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <TextEditor
                  variant={item.variant}
                  placeholder={item.variant}
                  className={classNames('w-full')}
                >
                  <TextEditor.Toolbar>
                    <TextEditor.ToolbarGroup>
                      <TextEditor.ToggleButton command='bold' />
                      <TextEditor.ToggleButton command='italic' />
                    </TextEditor.ToolbarGroup>
                  </TextEditor.Toolbar>
                  <TextEditor.Content />
                </TextEditor>
              </div>

              <div className={classNames('w-100', 'pt-2')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.variant}
                </Typography>
              </div>
            </li>

            {index !== variants.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTextEditorVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <TextEditor variant='primary'>
        <TextEditor.Content />
      </TextEditor>
      <TextEditor variant='secondary'>
        <TextEditor.Content />
      </TextEditor>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
