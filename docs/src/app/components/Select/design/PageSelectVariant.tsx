'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSelectCitiesConstants } from '@/app/components/Select/constants/PageSelectCities.constant';
import { PageSelectVariantConstants } from '@/app/components/Select/constants/PageSelectVariant.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageSelectVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variants
      </Typography>

      <Demo>
        <PageSelectVariantPreview />
        <PageSelectVariantCode />
      </Demo>
    </Section>
  );
}

function PageSelectVariantPreview() {
  // 0. Данные
  const variants = PageSelectVariantConstants;
  const cities = PageSelectCitiesConstants;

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
          variant
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {variants.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Select placeholder='Город' keepMounted>
                  <Select.Open
                    variant={item.variant}
                    className={classNames('w-64')}
                  >
                    <Select.Input />
                  </Select.Open>
                  <Select.Overview>
                    <Select.Overview.Popup className={classNames('p-2')}>
                      <ListBox>
                        {cities.map((city, cityIndex) => (
                          <ListBox.Item key={cityIndex} id={city.id}>
                            {city.label}
                          </ListBox.Item>
                        ))}
                      </ListBox>
                    </Select.Overview.Popup>
                  </Select.Overview>
                </Select>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.variant}
                </Typography>
              </div>
            </li>

            {index !== variants.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageSelectVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Select placeholder='Город' keepMounted>
      <Select.Open variant='outline' className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            <ListBox.Item id='msk'>Москва</ListBox.Item>
            <ListBox.Item id='spb'>Санкт-Петербург</ListBox.Item>
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
