import {
  PageResizableApiHandleConstants,
  PageResizableApiHooksConstants,
  PageResizableApiPanelConstants,
  PageResizableApiRootConstants,
} from '@/app/layout/Resizable/constants/PageResizableApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageResizableApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Resizable</Typography>
        <Api items={PageResizableApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Resizable.Panel</Typography>
        <Api items={PageResizableApiPanelConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Resizable.Handle</Typography>
        <Api items={PageResizableApiHandleConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Hooks</Typography>
        <Api items={PageResizableApiHooksConstants} />
      </div>
    </Section>
  );
}
