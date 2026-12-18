import {
  PageTextEditorApiActionButtonConstants,
  PageTextEditorApiAlignButtonConstants,
  PageTextEditorApiCommandButtonConstants,
  PageTextEditorApiContentConstants,
  PageTextEditorApiHeadingSelectConstants,
  PageTextEditorApiHooksConstants,
  PageTextEditorApiLinkPopoverConstants,
  PageTextEditorApiRootConstants,
  PageTextEditorApiToggleButtonConstants,
  PageTextEditorApiToolbarConstants,
  PageTextEditorApiToolbarGroupConstants,
} from '@/app/components/TextEditor/constants/PageTextEditorApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTextEditorApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor</Typography>
        <Api items={PageTextEditorApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor.Content</Typography>
        <Api items={PageTextEditorApiContentConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor.Toolbar</Typography>
        <Api items={PageTextEditorApiToolbarConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor.ToolbarGroup</Typography>
        <Api items={PageTextEditorApiToolbarGroupConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor.ToggleButton</Typography>
        <Api items={PageTextEditorApiToggleButtonConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor.ActionButton</Typography>
        <Api items={PageTextEditorApiActionButtonConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor.CommandButton</Typography>
        <Api items={PageTextEditorApiCommandButtonConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor.AlignButton</Typography>
        <Api items={PageTextEditorApiAlignButtonConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor.HeadingSelect</Typography>
        <Api items={PageTextEditorApiHeadingSelectConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>TextEditor.LinkPopover</Typography>
        <Api items={PageTextEditorApiLinkPopoverConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Hooks</Typography>
        <Api items={PageTextEditorApiHooksConstants} />
      </div>
    </Section>
  );
}
