import type { AccordionHeaderProps } from '@/components/Accordion/components/header/component.interface';
import styles from '@/components/Accordion/styles/styles.module.css';
import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import classNames from 'classnames';
import React from 'react';

export function AccordionHeader({
  className,
  children,
  nativeButton,
  ...rest
}: AccordionHeaderProps) {
  return (
    <BaseAccordion.Header
      {...rest}
      className={classNames('mosuk-accordion-item-header', styles.header)}
    >
      <BaseAccordion.Trigger
        nativeButton={nativeButton}
        className={classNames(
          'mosuk-accordion-item-header-trigger',
          styles.trigger,
          className,
        )}
      >
        {children}
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}
