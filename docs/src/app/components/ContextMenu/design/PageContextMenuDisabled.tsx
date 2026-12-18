'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';

export default function PageContextMenuDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageContextMenuDisabledPreview />
        <PageContextMenuDisabledCode />
      </Demo>
    </Section>
  );
}

function PageContextMenuDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-4')}
    >
      <ContextMenu isDisabled>
        <ContextMenu.Open
          className={classNames(
            'inline-flex items-center justify-center',
            'h-24 w-full max-w-xs',
            'rounded-lg',
            'border border-dashed border-current/30',
            'text-sm',
            'opacity-50',
          )}
        >
          Right-click disabled
        </ContextMenu.Open>

        <ContextMenu.Overview>
          <ContextMenu.Overview.Popup>
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Unavailable
            </div>
          </ContextMenu.Overview.Popup>
        </ContextMenu.Overview>
      </ContextMenu>
    </Demo.Preview>
  );
}

function PageContextMenuDisabledCode() {
  // 0. Данные
  const code = `
<ContextMenu isDisabled>
  <ContextMenu.Open>Right-click disabled</ContextMenu.Open>
  <ContextMenu.Overview>
    <ContextMenu.Overview.Popup>{/* … */}</ContextMenu.Overview.Popup>
  </ContextMenu.Overview>
</ContextMenu>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
