'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';

export default function PageContextMenuSeparator() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='separator' className='scroll-mt-14'>
        Separator
      </Typography>

      <Demo>
        <PageContextMenuSeparatorPreview />
        <PageContextMenuSeparatorCode />
      </Demo>
    </Section>
  );
}

function PageContextMenuSeparatorPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-4')}
    >
      <ContextMenu>
        <ContextMenu.Open
          className={classNames(
            'inline-flex items-center justify-center',
            'h-24 w-full max-w-xs',
            'rounded-lg',
            'border border-dashed border-current/30',
            'text-sm',
          )}
        >
          Right-click for groups
        </ContextMenu.Open>

        <ContextMenu.Overview>
          <ContextMenu.Overview.Popup>
            <div className={classNames('px-3 py-1.5', 'text-sm')}>Cut</div>
            <div className={classNames('px-3 py-1.5', 'text-sm')}>Copy</div>
            <div className={classNames('px-3 py-1.5', 'text-sm')}>Paste</div>
            <ContextMenu.Separator />
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Select All
            </div>
            <ContextMenu.Separator />
            <div className={classNames('px-3 py-1.5', 'text-sm')}>Delete</div>
          </ContextMenu.Overview.Popup>
        </ContextMenu.Overview>
      </ContextMenu>
    </Demo.Preview>
  );
}

function PageContextMenuSeparatorCode() {
  // 0. Данные
  const code = `
<ContextMenu.Overview.Popup>
  <div>Cut</div>
  <div>Copy</div>
  <div>Paste</div>
  <ContextMenu.Separator />
  <div>Select All</div>
  <ContextMenu.Separator />
  <div>Delete</div>
</ContextMenu.Overview.Popup>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
