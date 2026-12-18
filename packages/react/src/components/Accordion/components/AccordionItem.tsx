import styles from '@/components/Accordion/styles/styles.module.css';
import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import classNames from 'classnames';
import React from 'react';

export interface AccordionItemProps
  extends Omit<BaseAccordion.Item.Props, 'disabled'> {
  isDisabled?: boolean;
}

export function AccordionItem({
  isDisabled,
  className,
  children,
  ...rest
}: AccordionItemProps) {
  return (
    <BaseAccordion.Item
      {...rest}
      disabled={isDisabled}
      className={classNames('mosuk-accordion-item', styles.item, className)}
    >
      {children}
    </BaseAccordion.Item>
  );
}