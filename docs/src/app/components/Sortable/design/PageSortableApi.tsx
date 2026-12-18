import {
  PageSortableApiItemConstants,
  PageSortableApiItemHandleConstants,
  PageSortableApiOverlayConstants,
  PageSortableApiRootConstants,
} from '@/app/components/Sortable/constants/PageSortableApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSortableApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Sortable</Typography>
        <Api items={PageSortableApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Sortable.Item</Typography>
        <Api items={PageSortableApiItemConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Sortable.Item.Handle</Typography>
        <Api items={PageSortableApiItemHandleConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Sortable.Overlay</Typography>
        <Api items={PageSortableApiOverlayConstants} />
      </div>
    </Section>
  );
}
