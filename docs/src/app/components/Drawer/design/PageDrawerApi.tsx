import {
  PageDrawerApiBackdropConstants,
  PageDrawerApiBodyConstants,
  PageDrawerApiCloseConstants,
  PageDrawerApiFooterConstants,
  PageDrawerApiHandleConstants,
  PageDrawerApiHeaderConstants,
  PageDrawerApiOpenConstants,
  PageDrawerApiPopupConstants,
  PageDrawerApiRootConstants,
  PageDrawerApiViewportConstants,
} from '@/app/components/Drawer/constants/PageDrawerApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageDrawerApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer</Typography>
        <Api items={PageDrawerApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer.Open</Typography>
        <Api items={PageDrawerApiOpenConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer.Close</Typography>
        <Api items={PageDrawerApiCloseConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer.Viewport</Typography>
        <Api items={PageDrawerApiViewportConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer.Viewport.Backdrop</Typography>
        <Api items={PageDrawerApiBackdropConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer.Viewport.Popup</Typography>
        <Api items={PageDrawerApiPopupConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer.Viewport.Popup.Handle</Typography>
        <Api items={PageDrawerApiHandleConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer.Viewport.Popup.Header</Typography>
        <Api items={PageDrawerApiHeaderConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer.Viewport.Popup.Body</Typography>
        <Api items={PageDrawerApiBodyConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Drawer.Viewport.Popup.Footer</Typography>
        <Api items={PageDrawerApiFooterConstants} />
      </div>
    </Section>
  );
}
