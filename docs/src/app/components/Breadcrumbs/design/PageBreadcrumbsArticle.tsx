'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageBreadcrumbsArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Breadcrumbs'>
      <Typography variant='tertiary' type='p3'>
        Breadcrumbs показывает путь к текущей странице: Главная, категория,
        корзина. Anatomy: Breadcrumbs (nav), шаги - Breadcrumbs.Button,
        разделитель - Breadcrumbs.Icon. Последний Button получает
        aria-current=page. Ниже - цепочка со ссылкой на главную и текущим шагом.
      </Typography>
    </PageArticle>
  );
}
