import {
  PageChatApiAvatarConstants,
  PageChatApiComposerConstants,
  PageChatApiComposerIconConstants,
  PageChatApiComposerTextareaConstants,
  PageChatApiFileConstants,
  PageChatApiImageConstants,
  PageChatApiMessageConstants,
  PageChatApiRootConstants,
  PageChatApiSeparatorConstants,
  PageChatApiViewportConstants,
} from '@/app/components/Chat/constants/PageChatApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChatApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat</Typography>
        <Api items={PageChatApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat.Viewport</Typography>
        <Api items={PageChatApiViewportConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat.Viewport.Separator</Typography>
        <Api items={PageChatApiSeparatorConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat.Viewport.Message</Typography>
        <Api items={PageChatApiMessageConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat.Viewport.Message.Avatar</Typography>
        <Api items={PageChatApiAvatarConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat.Viewport.Message.Image</Typography>
        <Api items={PageChatApiImageConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat.Viewport.Message.File</Typography>
        <Api items={PageChatApiFileConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat.Composer</Typography>
        <Api items={PageChatApiComposerConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat.Composer.Icon</Typography>
        <Api items={PageChatApiComposerIconConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Chat.Composer.Textarea</Typography>
        <Api items={PageChatApiComposerTextareaConstants} />
      </div>
    </Section>
  );
}
