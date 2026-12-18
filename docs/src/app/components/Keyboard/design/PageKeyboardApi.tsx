import {
  PageKeyboardApiKeyConstants,
  PageKeyboardApiRootConstants,
  PageKeyboardApiSymbolConstants,
} from '@/app/components/Keyboard/constants/PageKeyboardApi.constant';
import { Api } from '@/shared/app/components/Api';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageKeyboardApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Keyboard</Typography>
        <Api items={PageKeyboardApiRootConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Keyboard.Symbol</Typography>
        <Api items={PageKeyboardApiSymbolConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Keyboard.Key</Typography>
        <Api items={PageKeyboardApiKeyConstants} />
      </div>
    </Section>
  );
}
