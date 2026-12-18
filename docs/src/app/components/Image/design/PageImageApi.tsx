import {
  PageImageApiFallbackConstants,
  PageImageApiLoaderConstants,
  PageImageApiRootConstants,
  PageImageApiViewConstants,
} from '@/app/components/Image/constants/PageImageApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageImageApi() {
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Image</Typography>
        <Api items={PageImageApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Image.View</Typography>
        <Api items={PageImageApiViewConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Image.Loader</Typography>
        <Api items={PageImageApiLoaderConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Image.Fallback</Typography>
        <Api items={PageImageApiFallbackConstants} />
      </div>
    </Section>
  );
}
