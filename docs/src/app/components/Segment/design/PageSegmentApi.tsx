import {
  PageSegmentApiButtonConstants,
  PageSegmentApiIndicatorConstants,
  PageSegmentApiRootConstants,
  PageSegmentApiSeparatorConstants,
} from '@/app/components/Segment/constants/PageSegmentApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSegmentApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Segment</Typography>
        <Api items={PageSegmentApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Segment.Button</Typography>
        <Api items={PageSegmentApiButtonConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Segment.Indicator</Typography>
        <Api items={PageSegmentApiIndicatorConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Segment.Separator</Typography>
        <Api items={PageSegmentApiSeparatorConstants} />
      </div>
    </Section>
  );
}
