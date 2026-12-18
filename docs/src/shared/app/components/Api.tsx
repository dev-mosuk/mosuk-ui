'use client';

import styles from '@/shared/app/components/Api.module.css';
import classNames from 'classnames';
import { ChevronDown } from 'lucide-react';
import { Accordion } from '@mosuk/ui/components/Accordion';
import type { HTMLAttributes, ReactNode } from 'react';

export type ApiItem = {
  name: string;
  /** Full type shown in the expanded panel. Falls back to typeSummary. */
  type?: string;
  /** Compact type in the table row. Falls back to type. */
  typeSummary?: string;
  defaultValue?: string;
  description?: string;
};

export interface ApiProps extends HTMLAttributes<HTMLElement> {
  items: ApiItem[];
}

function ApiHeader() {
  return (
    <div className={classNames(styles.header)} aria-hidden>
      <span className={classNames(styles.headerCell)}>Prop</span>
      <span className={classNames(styles.headerCell)}>Type</span>
      <span className={classNames(styles.headerCell)}>Default</span>
      <span className={classNames(styles.headerCell)} />
    </div>
  );
}

function ApiItemContentRow({
  term,
  children,
}: {
  term: string;
  children: ReactNode;
}) {
  return (
    <div className={classNames(styles.row)}>
      <dt className={classNames(styles.term)}>{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function ApiItemTrigger({ item }: { item: ApiItem }) {
  const typeSummary = item.typeSummary ?? item.type ?? '-';
  const defaultValue = item.defaultValue || '-';

  return (
    <Accordion.Header className={classNames(styles.trigger)}>
      <p className={classNames(styles.name)}>{item.name}</p>
      <p className={classNames(styles.type)}>{typeSummary}</p>
      <p className={classNames(styles.defaultValue)}>{defaultValue}</p>

      <ChevronDown
        strokeWidth={2}
        className={classNames(styles.icon)}
        aria-hidden
      />
    </Accordion.Header>
  );
}

function ApiItemContent({ item }: { item: ApiItem }) {
  return (
    <Accordion.Content>
      <div className={classNames(styles.panel)}>
        <dl>
          <ApiItemContentRow term='Name'>
            <code className={classNames(styles.detailName)}>{item.name}</code>
          </ApiItemContentRow>

          {item.description ? (
            <ApiItemContentRow term='Description'>
              <span className={classNames(styles.description)}>
                {item.description}
              </span>
            </ApiItemContentRow>
          ) : null}

          <ApiItemContentRow term='Type'>
            <pre className={classNames(styles.typeBlock)}>
              {item.type ?? item.typeSummary ?? '-'}
            </pre>
          </ApiItemContentRow>
        </dl>
      </div>
    </Accordion.Content>
  );
}

function ApiItemRow({ item }: { item: ApiItem }) {
  return (
    <Accordion.Item value={item.name} className={classNames(styles.item)}>
      <ApiItemTrigger item={item} />
      <ApiItemContent item={item} />
    </Accordion.Item>
  );
}

function ApiRoot({ items, ...rest }: ApiProps) {
  // 0. Рендер
  return (
    <section
      {...rest}
      aria-label='Component props table'
      className={classNames(styles.api, rest?.className)}
    >
      <ApiHeader />

      <Accordion multiple className={classNames('w-full')}>
        {items.map((item, index) => (
          <ApiItemRow key={index} item={item} />
        ))}
      </Accordion>
    </section>
  );
}

export const Api = Object.assign(ApiRoot, {});

export declare namespace Api {
  export type Props = ApiProps;
  export type Item = ApiItem;
}
