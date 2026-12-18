'use client';

import { ChatApprovalActions } from '@/components/Chat/components/ChatApprovalActions';
import { ChatApprovalContent } from '@/components/Chat/components/ChatApprovalContent';
import { ChatApprovalContinue } from '@/components/Chat/components/ChatApprovalContinue';
import { ChatApprovalCustomInput } from '@/components/Chat/components/ChatApprovalCustomInput';
import { ChatApprovalDismiss } from '@/components/Chat/components/ChatApprovalDismiss';
import { ChatApprovalFooter } from '@/components/Chat/components/ChatApprovalFooter';
import { ChatApprovalHeader } from '@/components/Chat/components/ChatApprovalHeader';
import { ChatApprovalOptions } from '@/components/Chat/components/ChatApprovalOptions';
import { ChatApprovalSkip } from '@/components/Chat/components/ChatApprovalSkip';
import { ChatApprovalSkippedCount } from '@/components/Chat/components/ChatApprovalSkippedCount';
import { ChatApprovalStepCount } from '@/components/Chat/components/ChatApprovalStepCount';
import { ChatApprovalTitle } from '@/components/Chat/components/ChatApprovalTitle';
import { ChatApprovalContext } from '@/components/Chat/contexts/ChatApproval.context';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatApprovalOption {
  id: string;
  label: string;
}

export interface ChatApprovalQuestion {
  id: string;
  title: string;
  options?: ChatApprovalOption[];
}

export interface ChatApprovalAnswer {
  selected: string[];
  custom: string;
  isSkipped: boolean;
}

export interface ChatApprovalProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'onSubmit'
> {
  questions: ChatApprovalQuestion[];
  onSubmit?: (result: { answers: Record<string, ChatApprovalAnswer> }) => void;
  onDismiss?: () => void;
  children?: ReactNode;
}
export function ChatApproval({
  questions,
  onSubmit,
  onDismiss,
  className,
  children,
  ...rest
}: ChatApprovalProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, ChatApprovalAnswer>>(
    {},
  );
  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState('');
  const question = questions[index] ?? null;

  useEffect(() => {
    if (!question) {
      return;
    }

    const saved = answers[question.id];
    setSelected(saved?.selected ?? []);
    setCustom(saved?.custom ?? '');
  }, [question?.id]);

  const toggleOption = useCallback((id: string) => {
    setSelected((current) => (current[0] === id ? [] : [id]));
  }, []);

  const finish = useCallback(
    (isSkipped: boolean) => {
      if (!question) {
        return;
      }

      const answer: ChatApprovalAnswer = isSkipped
        ? { selected: [], custom: '', isSkipped: true }
        : { selected, custom, isSkipped: false };
      const nextAnswers = { ...answers, [question.id]: answer };
      setAnswers(nextAnswers);

      if (index >= questions.length - 1) {
        onSubmit?.({ answers: nextAnswers });

        return;
      }

      setIndex(index + 1);
    },
    [answers, custom, index, onSubmit, question, questions.length, selected],
  );

  const goTo = useCallback(
    (next: number) => {
      if (next < 0 || next >= questions.length || next > index) {
        return;
      }

      setIndex(next);
    },
    [index, questions.length],
  );

  const skippedCount = Object.values(answers).filter(
    (answer) => answer.isSkipped,
  ).length;

  const contextValue = useMemo(
    () => ({
      questions,
      index,
      question,
      selected,
      toggleOption,
      custom,
      setCustom,
      skip: () => finish(true),
      continue: () => finish(false),
      dismiss: () => onDismiss?.(),
      goTo,
      answers,
      skippedCount,
    }),
    [
      answers,
      custom,
      finish,
      goTo,
      index,
      onDismiss,
      question,
      questions,
      selected,
      skippedCount,
      toggleOption,
    ],
  );

  if (!question) {
    return null;
  }

  return (
    <ChatApprovalContext.Provider value={contextValue}>
      <div
        {...rest}
        className={classNames(
          'mosuk-chat-approval',
          styles.approval,
          className,
        )}
      >
        {children ?? (
          <>
            <ChatApprovalHeader>
              <ChatApprovalTitle />
              <ChatApprovalDismiss />
            </ChatApprovalHeader>
            <div className={styles.approvalBody}>
              <ChatApprovalContent>
                <ChatApprovalOptions />
                <ChatApprovalCustomInput />
              </ChatApprovalContent>
              <ChatApprovalFooter>
                <ChatApprovalStepCount />
                <ChatApprovalSkippedCount />
                <ChatApprovalActions>
                  <ChatApprovalSkip />
                  <ChatApprovalContinue />
                </ChatApprovalActions>
              </ChatApprovalFooter>
            </div>
          </>
        )}
      </div>
    </ChatApprovalContext.Provider>
  );
}
