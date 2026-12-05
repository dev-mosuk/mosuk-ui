'use client';

import { ChatToolGroupContent } from '@/components/chat/.partials/components/tool-group-content/component';
import { ChatToolGroupTrigger } from '@/components/chat/.partials/components/tool-group-trigger/component';
import { ChatToolGroupProps } from '@/components/chat/.partials/components/tool-group/component.interface';
import { ChatTool } from '@/components/chat/.partials/components/tool/component';
import { ChatToolGroupContext } from '@/components/chat/.partials/contexts/tool-group-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  Children,
  isValidElement,
  useCallback,
  useId,
  useState,
  type ReactNode,
} from 'react';

function countTools(children: ReactNode): number {
  let count = 0;

  Children.forEach(children, (child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) {
      return;
    }

    if (child.type === ChatTool) {
      count += 1;
    }

    count += countTools(child.props.children);
  });

  return count;
}

export function ChatToolGroup({
  isOpen: isOpenProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...rest
}: ChatToolGroupProps) {
  const contentId = useId();
  const isControlled = isOpenProp !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = isControlled ? isOpenProp : uncontrolledOpen;
  const count = countTools(children);

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }

      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const hasTrigger = Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === ChatToolGroupTrigger,
  );

  return (
    <ChatToolGroupContext.Provider
      value={{ isOpen, setOpen, contentId, count }}
    >
      <div
        {...rest}
        data-open={isOpen ? 'true' : 'false'}
        className={classNames(styles.toolGroup, className)}
      >
        {hasTrigger ? (
          children
        ) : (
          <>
            <ChatToolGroupTrigger />
            <ChatToolGroupContent>{children}</ChatToolGroupContent>
          </>
        )}
      </div>
    </ChatToolGroupContext.Provider>
  );
}
