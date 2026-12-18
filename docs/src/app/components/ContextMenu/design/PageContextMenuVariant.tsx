'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageContextMenuVariantConstants } from '@/app/components/ContextMenu/constants/PageContextMenuVariant.constant';
import classNames from 'classnames';
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageContextMenuVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variants
      </Typography>

      <Demo>
        <PageContextMenuVariantPreview />
        <PageContextMenuVariantCode />
      </Demo>
    </Section>
  );
}

function PageContextMenuVariantPreview() {
  // 0. Данные
  const variants = PageContextMenuVariantConstants;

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
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <ContextMenu>
                  <ContextMenu.Open
                    className={classNames(
                      'inline-flex items-center justify-center',
                      'h-16 w-full max-w-xs',
                      'rounded-lg',
                      'border border-dashed border-current/30',
                      'text-sm',
                    )}
                  >
                    Right-click ({item.variant})
                  </ContextMenu.Open>

                  <ContextMenu.Overview>
                    <ContextMenu.Overview.Popup variant={item.variant}>
                      <div className={classNames('px-3 py-1.5', 'text-sm')}>
                        {item.variant}
                      </div>
                      <div className={classNames('px-3 py-1.5', 'text-sm')}>
                        Action
                      </div>
                    </ContextMenu.Overview.Popup>
                  </ContextMenu.Overview>
                </ContextMenu>
              </div>

              <div className={classNames('w-100')}>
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

function PageContextMenuVariantCode() {
  // 0. Данные
  const code = `
<ContextMenu>
  <ContextMenu.Open>Right-click</ContextMenu.Open>
  <ContextMenu.Overview>
    <ContextMenu.Overview.Popup
      variant={ContextMenu.ENUMS.Variant.Secondary}
    >
      <div>Action</div>
    </ContextMenu.Overview.Popup>
  </ContextMenu.Overview>
</ContextMenu>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
