# Typography — agent guide

## Назначение

Текст страницы: заголовки, подписи, muted copy. Не вкладывай в Button/Input как стилизатор.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Typography';
```

## Анатомия

```tsx
import { Typography } from 'mosuk-ui/components/Typography';

<Typography />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `typography` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Используй `type`, `variant`, `isMuted`, `isTruncate` на Typography. Не оборачивай кнопки ради отступов.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Typography } from 'mosuk-ui/components/Typography';

export default function Example() {
  return (
    <div className={classNames('flex flex-col', 'w-full max-w-xl', 'gap-3')}>
      <Typography type='h3' color='primary'>
        Заголовок
      </Typography>
      <Typography type='p2'>
        Основной текст страницы. По умолчанию type=p2 и color=secondary.
      </Typography>
      >
        Подпись и вспомогательный текст
      </Typography>
    </div>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/hint` → `mosuk-ui/components/hint`
