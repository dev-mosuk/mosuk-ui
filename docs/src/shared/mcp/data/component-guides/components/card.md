# Card — agent guide

## Назначение

Секция, карточка, разделитель — layout и поверхность без бизнес-логики.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Card';
```

## Анатомия

```tsx
import { Card } from 'mosuk-ui/components/Card';

<Card />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `card` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Button } from 'mosuk-ui/components/Button';
import { Card } from 'mosuk-ui/components/Card';
import { Typography } from 'mosuk-ui/components/Typography';

export default function Example() {
  return (
    <Card className={classNames('w-80')}>
      <Typography type="p1">Заказ оформлен</Typography>

      <Typography type="p3">
        Card - оболочка для любого контента. Внутрь кладите Typography,
        кнопки и свою разметку.
      </Typography>

      <Button size={8} tone='primary' color='primary' variant='solid'>
        Подробнее
      </Button>
    </Card>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/section` → `mosuk-ui/components/section`
