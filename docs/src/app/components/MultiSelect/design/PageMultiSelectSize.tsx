'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageMultiSelectChipsRow from '@/app/components/MultiSelect/design/PageMultiSelectChipsRow';
import { PageMultiSelectCitiesConstants } from '@/app/components/MultiSelect/constants/PageMultiSelectCities.constant';
import { PageMultiSelectSizeConstants } from '@/app/components/MultiSelect/constants/PageMultiSelectSize.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageMultiSelectSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>
        Size
      </Typography>

      <Demo>
        <PageMultiSelectSizePreview />
        <PageMultiSelectSizeCode />
      </Demo>
    </Section>
  );
}

function PageMultiSelectSizePreview() {
  // 0. Данные
  const sizes = PageMultiSelectSizeConstants;
  const cities = PageMultiSelectCitiesConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          size
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {sizes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-sm')}>
                <MultiSelect placeholder='Города' keepMounted>
                  <MultiSelect.Open
                    size={item.size}
                    className={classNames('w-full')}
                  >
                    <MultiSelect.Input />
                  </MultiSelect.Open>

                  <PageMultiSelectChipsRow />

                  <MultiSelect.Overview>
                    <MultiSelect.Overview.Popup className={classNames('p-2')}>
                      <ListBox>
                        {cities.map((city, cityIndex) => (
                          <ListBox.Item
                            key={cityIndex}
                            id={city.id}
                            textValue={city.label}
                          >
                            {city.label}
                            <ListBox.Item.Indicator />
                          </ListBox.Item>
                        ))}
                      </ListBox>
                    </MultiSelect.Overview.Popup>
                  </MultiSelect.Overview>
                </MultiSelect>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.size}
                </Typography>
              </div>
            </li>

            {index !== sizes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageMultiSelectSizeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <MultiSelect placeholder='Города' keepMounted>
      <MultiSelect.Open size={8} className={classNames('w-72')}>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            <ListBox.Item id='msk' textValue='Москва'>
              Москва
            </ListBox.Item>
          </ListBox>
        </MultiSelect.Overview.Popup>
      </MultiSelect.Overview>
    </MultiSelect>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
