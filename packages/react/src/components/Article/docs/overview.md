# Article

Семантический контейнер статьи или карточки контента с вертикальной/горизонтальной раскладкой (`orientation`).

Импорт: `import { Article } from '@mosuk/ui/components/Article';`  
Legacy (deprecated): `@mosuk/ui/components/article`.

## Когда использовать

- Блок поста, новости, карточки блога с медиа и текстом.
- Список материалов, где нужен единый gap и ориентация preview + body.
- Неинтерактивная обёртка; клик — на дочерний `Link` / `Button`.

Не заменяйте `Article` произвольным `flex` div без семантики, если ожидается `<article>`.

## Anatomy

```tsx
<Article>{children}</Article>
```

## Usage

По умолчанию `as='article'`, `orientation='vertical'`.

```tsx
import { Article } from '@mosuk/ui/components/Article';
import { Typography } from '@mosuk/ui/components/Typography';

export function NewsCard() {
  return (
    <Article orientation="horizontal">
      <img src="/preview.jpg" alt="" className="w-32 rounded-lg object-cover" />
      <div className="flex flex-col gap-1">
        <Typography type="h4">Заголовок</Typography>
        <Typography type="p3" isMuted>
          Краткий анонс
        </Typography>
      </div>
    </Article>
  );
}
```

## Examples

### Вертикальная карточка

```tsx
import { Article } from '@mosuk/ui/components/Article';
import { Typography } from '@mosuk/ui/components/Typography';

export function VerticalPost() {
  return (
    <Article>
      <div className="aspect-video rounded-xl bg-zinc-100" />
      <Typography type="h3">Название</Typography>
    </Article>
  );
}
```

### Горизонтальный список

```tsx
import { Article } from '@mosuk/ui/components/Article';

export function HorizontalRow() {
  return (
    <Article orientation="horizontal" className="items-center">
      <div className="size-16 rounded-full bg-zinc-200" />
      <p>Текст рядом с превью</p>
    </Article>
  );
}
```

### Disabled-состояние

```tsx
import { Article } from '@mosuk/ui/components/Article';

export function DraftArticle() {
  return (
    <Article isDisabled className="opacity-60 pointer-events-none">
      Черновик
    </Article>
  );
}
```

## Styling

### Props

`orientation` переключает flex-направление; `isDisabled` — визуальная блокировка через `data-disabled`.

### data-*

| Атрибут | Источник |
| --- | --- |
| `data-orientation` | `orientation` |
| `data-disabled` | `isDisabled` |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--article-gap` | module CSS |
| `--article-orientation` | utilities |

Родитель не должен переопределять `--article-gap` для «поджатия» — используйте `className` на детях.

### className

Сетка и выравнивание (`items-center`, `max-w-*`).

## API

### Article

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'article'`) |
| `ref` | `Ref<any>` |
| `orientation` | `'vertical' \| 'horizontal'` (default `'vertical'`) |
| `isDisabled` | `boolean` |
| `className` | `string` |
| `style` | `CSSProperties` |
| `children` | `ReactNode` |

## Accessibility

- Сохраняйте `article` или явный заголовок внутри для screen readers.
- `isDisabled`: не удаляет контент из DOM — скройте фокус с интерактивных потомков при необходимости.
- Изображения в превью: осмысленный `alt` или `alt=""` если декоративные.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--article-gap' as string]: '0px' }}>
  <Article>…</Article>
</div>
```

### Good

```tsx
<Article className="gap-2">…</Article>
```

### Bad

```tsx
<Article onClick={open} role="button">
  Вся карточка кликабельна без клавиатуры
</Article>
```

### Good

```tsx
<Article>
  <Link href="/post/1">Читать</Link>
</Article>
```