'use client';

import { PageAccordionItemsConstants } from '@/app/components/Accordion/constants/PageAccordionItems.constant';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Accordion } from '@mosuk/ui/components/Accordion';
import { Separator } from '@mosuk/ui/components/Separator';
import { Specifications } from '@mosuk/ui/components/Specifications';
import { Fragment } from 'react';

type Items = typeof PageAccordionItemsConstants;

export default function PageAccordionItemList({
  items,
}: {
  items: Items;
}) {
  // 0. Рендер
  return (
    <>
      {items.map((item, index) => (
        <Fragment key={index}>
          <Accordion.Item
            value={item.value}
            className={classNames('py-4 first:pt-0 last:pb-0')}
          >
            <Accordion.Header>
              <span
                className={classNames(
                  'text-sm lg:text-base',
                  'font-normal',
                  'leading-relaxed',
                  'select-none',
                )}
              >
                {item.title}
              </span>
              <ChevronRight
                aria-hidden
                strokeWidth={2}
                className={classNames('size-4 min-w-4 min-h-4')}
              />
            </Accordion.Header>

            <Accordion.Content
              isShadow
              variant={Accordion.Content.ENUMS.Variant.Primary}
              className={classNames(
                'features' in item && item.features ? 'pt-3 lg:pt-4' : 'pt-1',
              )}
            >
              {'features' in item && item.features ? (
                <Specifications
                  className={classNames('text-xs lg:text-sm', 'font-light')}
                >
                  {item.features.map((feature, featureIndex) => (
                    <Specifications.Item key={featureIndex}>
                      <Specifications.Item.Term
                        className={classNames('truncate')}
                      >
                        {feature.name}
                      </Specifications.Item.Term>
                      <Specifications.Item.Separator />
                      <Specifications.Item.Value
                        className={classNames('truncate')}
                      >
                        {feature.value}
                      </Specifications.Item.Value>
                    </Specifications.Item>
                  ))}
                </Specifications>
              ) : (
                <p
                  className={classNames(
                    'text-xs lg:text-sm',
                    'font-light',
                    'leading-relaxed',
                  )}
                >
                  {'content' in item ? item.content : null}
                </p>
              )}
            </Accordion.Content>
          </Accordion.Item>

          {index !== items.length - 1 && <Separator />}
        </Fragment>
      ))}
    </>
  );
}
