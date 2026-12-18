import {
  PageDialogApiBackdropConstants,
  PageDialogApiBodyConstants,
  PageDialogApiCloseConstants,
  PageDialogApiFooterConstants,
  PageDialogApiHeaderConstants,
  PageDialogApiOpenConstants,
  PageDialogApiPopupConstants,
  PageDialogApiRootConstants,
  PageDialogApiViewportConstants,
} from '@/app/components/Dialog/constants/PageDialogApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageDialogApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Dialog</Typography>
        <Api items={PageDialogApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Dialog.Open</Typography>
        <Api items={PageDialogApiOpenConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Dialog.Close</Typography>
        <Api items={PageDialogApiCloseConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Dialog.Viewport</Typography>
        <Api items={PageDialogApiViewportConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Dialog.Viewport.Backdrop</Typography>
        <Api items={PageDialogApiBackdropConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Dialog.Viewport.Popup</Typography>
        <Api items={PageDialogApiPopupConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Dialog.Viewport.Popup.Header</Typography>
        <Api items={PageDialogApiHeaderConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Dialog.Viewport.Popup.Body</Typography>
        <Api items={PageDialogApiBodyConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Dialog.Viewport.Popup.Footer</Typography>
        <Api items={PageDialogApiFooterConstants} />
      </div>
    </Section>
  );
}
