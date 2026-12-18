'use client';

import classNames from 'classnames';
import { Check, CheckCircle, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Code } from '@mosuk/ui/components/Code';
import { useToasts } from '@mosuk/ui/hooks/Toasts';
import {
  createContext,
  useContext,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';

type DemoContextValue = {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

function useDemo() {
  const context = useContext(DemoContext);

  if (!context) {
    throw new Error('Demo.Preview / Demo.Code должны быть внутри Demo');
  }

  return context;
}

export interface DemoProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export interface DemoPreviewProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export interface DemoCodeProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  language: string;
  code: string;
}

function DemoRoot({ children, ...rest }: DemoProps) {
  // 0. Состояние
  const [isOpen, setIsOpen] = useState(false);

  // 1. Рендер
  return (
    <DemoContext.Provider value={{ isOpen, setIsOpen }}>
      <div
        {...rest}
        className={classNames(
          'overflow-hidden',
          'flex flex-col gap-2',
          'bg-zinc-100 dark:bg-zinc-900',
          'p-2',
          'rounded-xl',
          rest?.className,
        )}
      >
        {children}
      </div>
    </DemoContext.Provider>
  );
}

function DemoPreview({ children, ...rest }: DemoPreviewProps) {
  // 0. Контекст Demo
  useDemo();

  // 1. Рендер
  return (
    <div
      {...rest}
      className={classNames(
        'overflow-hidden',
        'bg-white dark:bg-zinc-950',
        'p-3',
        'rounded-lg',
        rest?.className,
      )}
    >
      {children}
    </div>
  );
}

function DemoCode({ language, code, ...rest }: DemoCodeProps) {
  // 0. Данные
  const { toast } = useToasts();
  const { isOpen, setIsOpen } = useDemo();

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

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  // 3. Рендер
  return (
    <div
      {...rest}
      className={classNames('relative', 'flex flex-col', rest?.className)}
    >
      <div className={classNames('relative')}>
        <div
          className={classNames({
            'max-h-[150px] overflow-hidden [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_12%,rgba(0,0,0,0)_72%)] [-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_12%,rgba(0,0,0,0)_72%)]':
              !isOpen,
          })}
        >
          <Code language={language} code={code} />
        </div>

        <Button
          type='button'
          size={6}
          variant='ghost'
          press='scale'
          format='icon'
          className={classNames('absolute top-2 right-2 z-1')}
          isActive={isCopied}
          onClick={handleCopy}
        >
          {isCopied ? <Check strokeWidth={2} /> : <Copy strokeWidth={2} />}
        </Button>

        {!isOpen ? (
          <Button
            type='button'
            size={7}
            variant='secondary'
            onClick={handleToggle}
            className={classNames(
              'absolute bottom-2 left-1/2 z-1',
              '-translate-x-1/2',
            )}
          >
            Показать код
            <ChevronDown strokeWidth={2} className={classNames('size-3.5')} />
          </Button>
        ) : null}
      </div>

      <nav className={classNames('flex justify-center', 'mt-2')}>
        {isOpen ? (
          <Button
            type='button'
            size={7}
            variant='secondary'
            press='scale'
            isActive={true}
            onClick={handleToggle}
          >
            Скрыть код
            <ChevronUp
              strokeWidth={2}
              className={classNames({
                'rotate-180': isOpen,
              })}
            />
          </Button>
        ) : null}
      </nav>
    </div>
  );
}

export const Demo = Object.assign(DemoRoot, {
  Preview: DemoPreview,
  Code: DemoCode,
});

export declare namespace Demo {
  export type Props = DemoProps;
  export type PreviewProps = DemoPreviewProps;
  export type CodeProps = DemoCodeProps;
}
