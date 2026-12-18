import {
  PageYandexMapApiFeatureConstants,
  PageYandexMapApiMarkerConstants,
  PageYandexMapApiRootConstants,
  PageYandexMapApiZoomMinusConstants,
  PageYandexMapApiZoomPlusConstants,
} from '@/app/blocks/YandexMap/constants/PageYandexMapApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageYandexMapApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>API</Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>YandexMap</Typography>
        <Api items={PageYandexMapApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>YandexMap.Marker</Typography>
        <Api items={PageYandexMapApiMarkerConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>YandexMap.Feature</Typography>
        <Api items={PageYandexMapApiFeatureConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>YandexMap.Controls.Zoom.Plus</Typography>
        <Api items={PageYandexMapApiZoomPlusConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>YandexMap.Controls.Zoom.Minus</Typography>
        <Api items={PageYandexMapApiZoomMinusConstants} />
      </div>
    </Section>
  );
}
