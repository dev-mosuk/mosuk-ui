'use client';

import classNames from 'classnames';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';
import { Typography } from '@mosuk/ui/components/Typography';
import { Resizable, usePanelRef } from '@mosuk/ui/layout/Resizable';
import { useState } from 'react';

const NAV_ITEMS = [
  'Overview',
  'Orders',
  'Customers',
  'Catalog',
  'Inventory',
  'Shipments',
  'Invoices',
  'Reports',
  'Settings',
  'Team',
  'Integrations',
  'Audit log',
];

/**
 * Recipe preview for docs (not a public @mosuk/ui export).
 * Agent source: packages/react/src/recipes/AppShell + dist/docs/recipes/app-shell.md.
 */
export function AppShell() {
  const leftPanelRef = usePanelRef();
  const [isLeftCollapsed, setIsLeftCollapsed] = useState(false);

  return (
    <Resizable
      orientation='horizontal'
      className={classNames(
        'h-[28rem] w-full overflow-hidden rounded-xl border border-zinc-200',
        'dark:border-zinc-800',
      )}
    >
      <Resizable.Panel
        id='nav'
        collapsible
        collapsedSize={0}
        minSize='12%'
        defaultSize='22%'
        panelRef={leftPanelRef}
        onResize={(size) => {
          setIsLeftCollapsed(size.asPercentage === 0);
        }}
        className={classNames(
          'min-w-0 border-r border-zinc-200',
          'dark:border-zinc-800',
        )}
      >
        <ScrollShadow className='h-full' size={16}>
          <nav className='flex flex-col gap-1 p-3'>
            {NAV_ITEMS.map((label) => (
              <Button
                key={label}
                variant='ghost'
                size={8}
                className='w-full justify-start'
              >
                {label}
              </Button>
            ))}
          </nav>
        </ScrollShadow>
      </Resizable.Panel>

      <Resizable.Handle />

      <Resizable.Panel id='main' minSize='40%' className='min-w-0'>
        <div className='flex h-full flex-col'>
          <header
            className={classNames(
              'flex items-center gap-2 border-b border-zinc-200 px-3 py-2',
              'dark:border-zinc-800',
            )}
          >
            <Button
              format='icon'
              variant='ghost'
              size={8}
              aria-label={isLeftCollapsed ? 'Open sidebar' : 'Close sidebar'}
              onClick={() => {
                const panel = leftPanelRef.current;
                if (!panel) {
                  return;
                }

                if (panel.isCollapsed()) {
                  panel.expand();
                } else {
                  panel.collapse();
                }
              }}
            >
              {isLeftCollapsed ? (
                <PanelLeftOpen strokeWidth={2} />
              ) : (
                <PanelLeftClose strokeWidth={2} />
              )}
            </Button>
            <Typography type='p3'>App shell</Typography>
          </header>

          <div className='flex flex-1 flex-col gap-2 p-4'>
            <Typography type='h4'>Main</Typography>
            <Typography type='p4' className='text-zinc-500'>
              Resize panes with the handle. Toggle the nav with the header
              button. Long nav lists scroll inside ScrollShadow.
            </Typography>
          </div>
        </div>
      </Resizable.Panel>

      <Resizable.Handle />

      <Resizable.Panel
        id='aside'
        collapsible
        collapsedSize={0}
        defaultSize='24%'
        minSize='12%'
        className={classNames(
          'min-w-0 border-l border-zinc-200',
          'dark:border-zinc-800',
        )}
      >
        <ScrollShadow className='h-full' size={16}>
          <div className='flex flex-col gap-2 p-3'>
            <Typography type='p3'>Aside</Typography>
            {Array.from({ length: 12 }, (_, index) => (
              <Typography key={index} type='p4' className='text-zinc-500'>
                Detail row {index + 1}
              </Typography>
            ))}
          </div>
        </ScrollShadow>
      </Resizable.Panel>
    </Resizable>
  );
}
