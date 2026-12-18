'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';
import { useState } from 'react';

export default function PageContextMenuControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>
        Controlled
      </Typography>

      <Demo>
        <PageContextMenuControlledPreview />
        <PageContextMenuControlledCode />
      </Demo>
    </Section>
  );
}

function PageContextMenuControlledPreview() {
  // 0. Состояние
  const [isOpen, setIsOpen] = useState(false);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center gap-3',
        'h-56',
        'p-4',
      )}
    >
      <Typography variant='tertiary' type='p3'>
        isOpen: {String(isOpen)}
      </Typography>

      <ContextMenu isOpen={isOpen} onOpenChange={setIsOpen}>
        <ContextMenu.Open
          className={classNames(
            'inline-flex items-center justify-center',
            'h-24 w-full max-w-xs',
            'rounded-lg',
            'border border-dashed border-current/30',
            'text-sm',
          )}
        >
          Right-click (controlled)
        </ContextMenu.Open>

        <ContextMenu.Overview>
          <ContextMenu.Overview.Popup>
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Rename
            </div>
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Duplicate
            </div>
            <ContextMenu.Separator />
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Remove
            </div>
          </ContextMenu.Overview.Popup>
        </ContextMenu.Overview>
      </ContextMenu>
    </Demo.Preview>
  );
}

function PageContextMenuControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ContextMenu isOpen={isOpen} onOpenChange={setIsOpen}>
      <ContextMenu.Open>Right-click</ContextMenu.Open>
      <ContextMenu.Overview>
        <ContextMenu.Overview.Popup>{/* … */}</ContextMenu.Overview.Popup>
      </ContextMenu.Overview>
    </ContextMenu>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
