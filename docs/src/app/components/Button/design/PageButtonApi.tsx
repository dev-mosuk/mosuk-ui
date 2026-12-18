import { PageButtonApiConstants } from '@/app/components/Button/constants/PageButtonApi.constant';
import { PageButtonCssVarsConstants } from '@/app/components/Button/constants/PageButtonCssVars.constant';
import { PageButtonDataAttributesConstants } from '@/app/components/Button/constants/PageButtonDataAttributes.constant';
import { Api } from '@/shared/app/components/Api';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageButtonApi() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col gap-8')}>
      <Typography type='h4' id='api' className='scroll-mt-14'>
        API
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Button props</Typography>
        <Api items={PageButtonApiConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>data-* (kit sets)</Typography>
        <Typography variant='tertiary' type='p3'>
          Атрибуты выставляет host из props. Не задавайте вручную, кроме `data-active` на
          вложенном узле по контракту фичи.
        </Typography>
        <Api items={PageButtonDataAttributesConstants} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>CSS variables</Typography>
        <Typography variant='tertiary' type='p3'>
          Объявлены в `styles/styles.module.css` и `styles/utilities.css`. На родительской
          обёртке не переопределять — используйте `variant` / `size`.
        </Typography>
        <Api items={PageButtonCssVarsConstants} />
      </div>
    </Section>
  );
}
