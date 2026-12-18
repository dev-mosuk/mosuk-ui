'use client';

import classNames from 'classnames';
import Link from 'next/link';

export default function PageError({ error }: { error?: number }) {
  // 0. Подготовка данных
  const errorMessages = {
    401: {
      title: 'Авторизация',
      description: 'Для доступа к этой странице необходимо авторизоваться',
    },
    403: {
      title: 'Доступ запрещён',
      description: 'У вас недостаточно прав для просмотра этой страницы',
    },
    404: {
      title: 'Страница не найдена',
      description: 'Запрашиваемая страница не найдена',
    },
    500: {
      title: 'Ошибка сервера',
      description: 'Произошла внутренняя ошибка сервера',
    },
  };

  const errorCode = error && error in errorMessages ? error : 404;
  const errorInfo = errorMessages[errorCode as keyof typeof errorMessages];

  // 1. Рендер
  return (
    <>
      <section className={classNames('relative', 'mt-16')}>
        <p
          className={classNames(
            'text-[50vw] xl:text-[500px] text-gray-100 text-center leading-none',
            'select-none',
            'pointer-events-none',
          )}
        >
          {errorCode}
        </p>

        <article
          className={classNames(
            'absolute inset-0',
            'w-fit h-fit',
            'flex flex-col gap-2',
            'm-auto',
          )}
        >
          <h1
            className={classNames(
              'text-xl md:text-2xl lg:text-3xl xl:text-4xl',
              'font-normal',
              'text-center text-balance',
              'leading-snug',
            )}
          >
            {errorInfo.title}
          </h1>

          <h2
            className={classNames(
              'text-sm md:text-base lg:text-lg xl:text-xl',
              'text-gray-500 font-light',
              'text-center text-balance',
              'leading-relaxed',
            )}
          >
            {errorInfo.description}
          </h2>

          <div
            className={classNames(
              'flex items-center justify-center gap-2',
              'mt-2 mx-auto',
            )}
          >
            <Link
              href='/'
              title='На главную'
              className={classNames(
                'w-32',
                'button-12',
                'action-fill-primary-500',
                'hover:action-fill-primary-600',
              )}
            >
              На главную
            </Link>
          </div>
        </article>
      </section>
    </>
);
}
