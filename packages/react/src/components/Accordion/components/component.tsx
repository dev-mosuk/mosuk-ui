import { AccordionProps } from '@/components/Accordion/components/component.interface';
import styles from '@/components/Accordion/styles/styles.module.css';
import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import classNames from 'classnames';
import React from 'react';

export function Accordion({
  isDisabled,
  className,
  children,
  ...rest
}: AccordionProps) {
  return (
    <BaseAccordion.Root
      {...rest}
      disabled={isDisabled}
      className={classNames(
        'mosuk-accordion',
        'group/accordion',
        styles.accordion,
        className,
      )}
    >
      {children}
    </BaseAccordion.Root>
  );
}
