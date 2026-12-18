'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';

type PageContextMenuMainProps = {
  code: string;
};

export default function PageContextMenuMain(props: PageContextMenuMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ContextMenu
      </Typography>

      <Demo>
        <PageContextMenuMainPreview />
        <PageContextMenuMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageContextMenuMainPreview() {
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
          Right-click here
        </ContextMenu.Open>

        <ContextMenu.Overview>
          <ContextMenu.Overview.Popup>
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Add to Library
            </div>
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Add to Playlist
            </div>
            <ContextMenu.Separator />
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Play Next
            </div>
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Play Last
            </div>
            <ContextMenu.Separator />
            <div className={classNames('px-3 py-1.5', 'text-sm')}>
              Favorite
            </div>
            <div className={classNames('px-3 py-1.5', 'text-sm', 'opacity-50')}>
              Share
            </div>
          </ContextMenu.Overview.Popup>
        </ContextMenu.Overview>
      </ContextMenu>
    </Demo.Preview>
  );
}

function PageContextMenuMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
