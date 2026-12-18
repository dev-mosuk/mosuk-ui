'use client';

import { CodeIconConstants } from '@/shared/app/components/CodeIcons.constant';
import classNames from 'classnames';
import { Check, CheckCircle, Copy } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Code as KitCode } from '@mosuk/ui/components/Code';
import { useToasts } from '@mosuk/ui/hooks/Toasts';
import type { HTMLAttributes } from 'react';
import { useState } from 'react';

export interface CodeProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  language: string;
  code: string;
}

export function Code({ language, code, ...rest }: CodeProps) {
  // 0. Данные
  const { toast } = useToasts();

  const LanguageIcon =
    CodeIconConstants[language as keyof typeof CodeIconConstants];

  // 1. Состояние
  const [isCopied, setIsCopied] = useState(false);

  // 2. Обработчики
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    toast.success({
      icon: <CheckCircle strokeWidth={2} />,
      subject: 'Скопировано',
      comment: 'Код компонента успешно скопирован',
      action: {
        children: 'Закрыть',
      },
    });

    setTimeout(() => {
      setIsCopied(false);
    }, 1000);
  };

  // 3. Рендер
  return (
    <div
      {...rest}
      className={classNames(
        'overflow-hidden',
        'flex flex-col',
        'bg-gray-100 dark:bg-zinc-900',
        'rounded-xl',
        rest?.className,
      )}
    >
      <div className={classNames('flex items-center gap-2', 'px-3 py-2')}>
        {LanguageIcon ? (
          <LanguageIcon className={classNames('size-3')} />
        ) : null}

        <span
          className={classNames(
            'text-xs font-light',
            'text-gray-500 dark:text-zinc-400',
          )}
        >
          {language}
        </span>

        <Button
          type='button'
          size={6}
          variant='ghost'
          press='scale'
          format='icon'
          className={classNames('ml-auto')}
          isActive={isCopied}
          onClick={handleCopy}
        >
          {isCopied ? <Check strokeWidth={2} /> : <Copy strokeWidth={2} />}
        </Button>
      </div>

      <KitCode language={language} code={code} />
    </div>
  );
}

export declare namespace Code {
  export type Props = CodeProps;
}
