'use client';

import { ChatTool } from '@/components/Chat/components/ChatTool';
import { ChatToolGroupContent } from '@/components/Chat/components/ChatToolGroupContent';
import { ChatToolGroupTrigger } from '@/components/Chat/components/ChatToolGroupTrigger';
import { ChatToolGroupContext } from '@/components/Chat/contexts/ChatToolGroup.context';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  Children,
  isValidElement,
  useCallback,
  useId,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';

export interface ChatToolGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  children?: ReactNode;
}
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
