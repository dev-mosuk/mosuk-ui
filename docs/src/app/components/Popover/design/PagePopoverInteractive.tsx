'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarImageConstants } from '@/app/components/Avatar/constants/PageAvatarImage.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { Button } from '@mosuk/ui/components/Button';
import { Popover } from '@mosuk/ui/components/Popover';
import { useState } from 'react';
import avatar from '@/app/components/Avatar/images/avatar.jpg';

export default function PagePopoverInteractive() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='interactive' className='scroll-mt-14'>Interactive Content</Typography>

      <Demo>
        <PagePopoverInteractivePreview />
        <PagePopoverInteractiveCode />
      </Demo>
    </Section>
  );
}

function PagePopoverInteractivePreview() {
  // 0. Состояние
  const [isFollowing, setIsFollowing] = useState(false);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-56')}
    >
      <Popover>
        <Popover.Open
          className={classNames('flex items-center', 'gap-2', 'cursor-pointer')}
        >
          <Avatar size={8} variant='secondary'>
            <Avatar.View
              src={PageAvatarImageConstants}
              alt='МК'
            />
            <Avatar.Fallback>МК</Avatar.Fallback>
          </Avatar>
          <div className={classNames('flex flex-col', 'text-left')}>
            <span className={classNames('text-sm', 'font-medium')}>
              Иван Иванов
            </span>
            <span className={classNames('text-xs', 'text-gray-500')}>
              @ivan_ivanov
            </span>
          </div>
        </Popover.Open>

        <Popover.Overview sideOffset={8}>
          <Popover.Overview.Popup
            className={classNames('flex flex-col', 'w-72', 'gap-3', 'p-3')}
          >
            <div className={classNames('flex items-center justify-between')}>
              <div className={classNames('flex items-center', 'gap-3')}>
                <Avatar size={10} variant='secondary'>
                  <Avatar.View
                    src={PageAvatarImageConstants}
                    alt='МК'
                  />
                  <Avatar.Fallback>МК</Avatar.Fallback>
                </Avatar>
                <div className={classNames('flex flex-col')}>
                  <span className={classNames('text-sm', 'font-medium')}>
                    Иван Иванов
                  </span>
                  <span className={classNames('text-xs', 'text-gray-500')}>
                    @ivan_ivanov
                  </span>
                </div>
              </div>

              <Button
                size={8}
                variant={isFollowing ? 'secondary' : 'primary'}
                onClick={() => setIsFollowing((value) => !value)}
              >
                {isFollowing ? 'Вы подписаны' : 'Подписаться'}
              </Button>
            </div>

            <span className={classNames('text-sm', 'text-gray-500')}>
              Дизайнер интерфейсов. Можно класть кнопки и формы внутрь Popup.
            </span>
          </Popover.Overview.Popup>
        </Popover.Overview>
      </Popover>
    </Demo.Preview>
  );
}

function PagePopoverInteractiveCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <Popover>
      <Popover.Open
        className={classNames('flex items-center', 'gap-2', 'cursor-pointer')}
      >
        <Avatar size={8} variant='secondary'>
          <Avatar.View src={avatar.src} alt='МК' />
          <Avatar.Fallback>МК</Avatar.Fallback>
        </Avatar>
        <div className={classNames('flex flex-col', 'text-left')}>
          <span className={classNames('text-sm', 'font-medium')}>
            Иван Иванов
          </span>
          <span className={classNames('text-xs', 'text-gray-500')}>
            @ivan_ivanov
          </span>
        </div>
      </Popover.Open>

      <Popover.Overview sideOffset={8}>
        <Popover.Overview.Popup
          className={classNames('flex flex-col', 'w-72', 'gap-3', 'p-3')}
        >
          <div className={classNames('flex items-center justify-between')}>
            <div className={classNames('flex items-center', 'gap-3')}>
              <Avatar size={10} variant='secondary'>
                <Avatar.View src={avatar.src} alt='МК' />
                <Avatar.Fallback>МК</Avatar.Fallback>
              </Avatar>
              <div className={classNames('flex flex-col')}>
                <span className={classNames('text-sm', 'font-medium')}>
                  Иван Иванов
                </span>
                <span className={classNames('text-xs', 'text-gray-500')}>
                  @ivan_ivanov
                </span>
              </div>
            </div>

            <Button
              size={8}
              variant={isFollowing ? 'secondary' : 'primary'}
              onClick={() => setIsFollowing((value) => !value)}
            >
              {isFollowing ? 'Вы подписаны' : 'Подписаться'}
            </Button>
          </div>

          <span className={classNames('text-sm', 'text-gray-500')}>
            Дизайнер интерфейсов. Можно класть кнопки и формы внутрь Popup.
          </span>
        </Popover.Overview.Popup>
      </Popover.Overview>
    </Popover>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
