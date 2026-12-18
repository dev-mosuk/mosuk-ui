'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputGroupPostfixConstants } from '@/app/components/InputGroup/constants/PageInputGroupPostfix.constant';
import classNames from 'classnames';
import { Eye, EyeOff, Mail } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Input } from '@mosuk/ui/components/Input';
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { useState } from 'react';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputGroupPostfix() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='postfix' className='scroll-mt-14'>Postfix</Typography>

      <Demo>
        <PageInputGroupPostfixPreview />
        <PageInputGroupPostfixCode />
      </Demo>
    </Section>
  );
}

function PageInputGroupPostfixPreview() {
  // 0. Данные
  const items = PageInputGroupPostfixConstants;

  // 1. Состояние
  const [visible, setVisible] = useState(false);

  // 2. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          Postfix
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {items.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <InputGroup
                  size={9}
                  variant='outline'
                  className={classNames('w-64')}
                >
                  <Input
                    type={
                      item.kind === 'button'
                        ? visible
                          ? 'text'
                          : 'password'
                        : 'text'
                    }
                    placeholder={item.placeholder}
                    defaultValue={
                      item.kind === 'button' ? 'secret' : undefined
                    }
                  />
                  <InputGroup.Postfix>
                    {item.kind === 'text' ? (
                      item.label
                    ) : item.kind === 'icon' ? (
                      <Mail strokeWidth={1.5} />
                    ) : (
                      <Button
                        type='button'
                        format='icon'
                        variant='ghost'
                        size={7}
                        aria-label={
                          visible ? 'Скрыть пароль' : 'Показать пароль'
                        }
                        onClick={() => setVisible((value) => !value)}
                      >
                        {visible ? (
                          <EyeOff strokeWidth={1.5} />
                        ) : (
                          <Eye strokeWidth={1.5} />
                        )}
                      </Button>
                    )}
                  </InputGroup.Postfix>
                </InputGroup>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.hint}
                </Typography>
              </div>
            </li>

            {index !== items.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageInputGroupPostfixCode() {
  // 0. Данные
  const code = `
export function Example() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <InputGroup size={9} variant='outline'>
        <Input placeholder='Сумма' />
        <InputGroup.Postfix>RUB</InputGroup.Postfix>
      </InputGroup>
      <InputGroup size={9} variant='outline'>
        <Input placeholder='Почта' />
        <InputGroup.Postfix>
          <Mail strokeWidth={1.5} />
        </InputGroup.Postfix>
      </InputGroup>
      <InputGroup size={9} variant='outline'>
        <Input
          type={visible ? 'text' : 'password'}
          placeholder='Пароль'
          defaultValue='secret'
        />
        <InputGroup.Postfix>
          <Button
            type='button'
            format='icon'
            variant='ghost'
            size={7}
            aria-label={visible ? 'Скрыть пароль' : 'Показать пароль'}
            onClick={() => setVisible((value) => !value)}
          >
            {visible ? (
              <EyeOff strokeWidth={1.5} />
            ) : (
              <Eye strokeWidth={1.5} />
            )}
          </Button>
        </InputGroup.Postfix>
      </InputGroup>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
