# Tabs

Импорт:

```tsx
import { Tabs } from '@mosuk/ui/components/Tabs';
```

Устаревший путь (deprecated): `@mosuk/ui/components/tabs`.

## Когда использовать

- Локальная навигация по 2–8 панелям на одной странице (настройки, детали).
- Визуальный индикатор активной вкладки — `Tabs.Header.Indicator` (обязателен в типичной композиции).
- Панели со свайпом — `Tabs.Content` + `Tabs.Content.Item` (Swiper внутри).

Не для глобального меню приложения (`NavigationMenu`) и не для wizard с нумерацией шагов (`Stepper`).

## Anatomy

Из `index.ts`:

```tsx
<Tabs defaultValue="a">
  <Tabs.Header>
    <Tabs.Header.Indicator />
    <Tabs.Header.Item value="a">Вкладка</Tabs.Header.Item>
    <Tabs.Header.Separator />
  </Tabs.Header>
  <Tabs.Content isShadow>
    <Tabs.Content.Item value="a">Панель</Tabs.Content.Item>
  </Tabs.Content>
</Tabs>
```

Дерево compound:

- `Tabs`
- `Tabs.Header` → `Item`, `Indicator`, `Separator`
- `Tabs.Content` → `Item`; `Tabs.Content.ENUMS.Variant`
- `Tabs.ENUMS.Orientation`, `Tabs.ENUMS.Variant`

## Usage

```tsx
import classNames from 'classnames';
import { Tabs } from '@mosuk/ui/components/Tabs';
import { Typography } from '@mosuk/ui/components/Typography';

export default function SettingsTabs() {
  return (
    <Tabs defaultValue='profile' className={classNames('w-full max-w-lg')}>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='profile'>Профиль</Tabs.Header.Item>
        <Tabs.Header.Item value='security'>Безопасность</Tabs.Header.Item>
      </Tabs.Header>

      <Tabs.Content isShadow>
        <Tabs.Content.Item value='profile'>
          <Typography type='p3' variant='tertiary'>
            Данные пользователя
          </Typography>
        </Tabs.Content.Item>
        <Tabs.Content.Item value='security'>
          <Typography type='p3' variant='tertiary'>
            Пароль и 2FA
          </Typography>
        </Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}
```

## Examples

### Контролируемый режим

```tsx
import { useState } from 'react';
import { Tabs } from '@mosuk/ui/components/Tabs';

export default function Controlled() {
  const [value, setValue] = useState<string | null>('one');
  return (
    <Tabs value={value} onChange={setValue}>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='one'>1</Tabs.Header.Item>
        <Tabs.Header.Item value='two'>2</Tabs.Header.Item>
      </Tabs.Header>
      <Tabs.Content>
        <Tabs.Content.Item value='one'>One</Tabs.Content.Item>
        <Tabs.Content.Item value='two'>Two</Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}
```

### Вертикальные вкладки

```tsx
import { Tabs } from '@mosuk/ui/components/Tabs';

export default function Vertical() {
  return (
    <Tabs orientation='vertical' defaultValue='a'>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='a'>A</Tabs.Header.Item>
        <Tabs.Header.Item value='b'>B</Tabs.Header.Item>
      </Tabs.Header>
      <Tabs.Content>
        <Tabs.Content.Item value='a'>A</Tabs.Content.Item>
        <Tabs.Content.Item value='b'>B</Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}
```

### Separator и disabled

```tsx
import { Tabs } from '@mosuk/ui/components/Tabs';

export default function WithSeparator() {
  return (
    <Tabs defaultValue='x'>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='x'>Доступно</Tabs.Header.Item>
        <Tabs.Header.Separator />
        <Tabs.Header.Item value='y' isDisabled>
          Скоро
        </Tabs.Header.Item>
      </Tabs.Header>
      <Tabs.Content>
        <Tabs.Content.Item value='x'>Контент</Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}
```

### Вариант tertiary + контент secondary

```tsx
import { Tabs } from '@mosuk/ui/components/Tabs';

export default function Variants() {
  return (
    <Tabs variant='tertiary' defaultValue='1'>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='1'>Tab</Tabs.Header.Item>
      </Tabs.Header>
      <Tabs.Content variant='secondary' isShadow>
        <Tabs.Content.Item value='1'>Panel</Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}
```

## Styling

| Уровень | Props | Примечание |
| --- | --- | --- |
| `Tabs` | `size`, `variant`, `orientation` | `data-*` + CSS vars шапки |
| `Tabs.Content` | `variant`, `isShadow` | фон панели, тени скролла |
| `Tabs.Header.Item` | Button API (`variant` переопределяется kit) | не класть Typography внутрь Item |
| Wrappers | только `className` layout | **не** `--tabs-*` на родителе |

**CSS-переменные** (внутри `.tabs` / header kit, не на внешнем div):

| Переменная | Кто задаёт |
| --- | --- |
| `--tabs-orientation` | prop / utility |
| `--tabs-variant` | prop `variant` |
| `--tabs-content-variant` | `Tabs.Content` `variant` |
| `--tabs-header-bg`, `--tabs-header-border`, `--tabs-header-padding`, `--tabs-header-radius` | Kit |
| `--tabs-header-color`, `--tabs-header-active-color` | Kit |
| `--tabs-header-indicator-bg`, `--tabs-header-indicator-shadow`, `--tabs-header-indicator-radius` | Kit |
| `--tabs-content-bg`, `--tabs-content-shadow-size` | Kit / `isShadow` |
| `--button-size-prop` | prop `size` на Tabs |
| `--active-tab-top/left/width/height` | Kit (позиция Indicator) |
| `--indicator-inset` | Kit |
| `--button-bg`, `--button-radius`, … на Indicator | Kit (наследие Button) |

Utilities: `tabs-orientation-*`, `tabs-variant-*`, `tabs-content-variant-*`.

## API

### `Tabs`

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | `ElementType` | default `div` |
| `ref` | `Ref` | |
| `size` | `number` | default 8 — размер `Header.Item` |
| `variant` | `'primary' \| 'secondary' \| 'tertiary'` | |
| `orientation` | `'horizontal' \| 'vertical'` | |
| `activateOnFocus` | `boolean` | |
| `loopFocus` | `boolean` | |
| `value` | `any \| null` | controlled |
| `defaultValue` | `any \| null` | |
| `onChange` | `(value: any) => void` | |
| `className` | `string` | |
| `style` | `CSSProperties` | |
| `children` | `ReactNode` | |
| … | `PropsOf<C>` | |

### `Tabs.Header`

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | `ElementType` | default `div` |
| `ref` | `Ref` | |
| `activateOnFocus` | `boolean` | override корня |
| `loopFocus` | `boolean` | |
| `className` | `string` | |
| `style` | `CSSProperties` | |
| `onClickCapture` | `MouseEventHandler` | |
| `children` | `ReactNode` | Indicator + Item |
| … | `PropsOf<C>` | |

### `Tabs.Header.Item`

`Button.Props<C> & { value: any }`:

| Prop | Тип | Описание |
| --- | --- | --- |
| `value` | `any` | ключ панели |
| `as`, `ref`, `size`, `format`, `variant`, `animation`, `press`, `type`, `isDisabled`, `isLoading`, `isActive`, `style`, `className`, `onPointerDown`, `children` | см. `Button` | подпись: иконка + текст |
| … | `PropsOf<C>` | |

### `Tabs.Header.Indicator`

Тип `Button.Props<C>` (default `figure`) — индикатор; стилизуется kit, не меняйте `variant` без need.

### `Tabs.Header.Separator`

| Prop | Тип | Описание |
| --- | --- | --- |
| `className` | `string` | |
| … | `HTMLAttributes<HTMLSpanElement>` без children | |

### `Tabs.Content`

`Swiper.Props` без `children`, `onSwiper`, `slidesPerView`, `initialSlide`, `direction` +:

| Prop | Тип | Описание |
| --- | --- | --- |
| `variant` | Content variant enum | фон панели |
| `isShadow` | `boolean` | fade краёв |
| `children`, `className`, `style` | | |

### `Tabs.Content.Item`

`Omit<SwiperSlideProps,'children'> & { value; children? }` — `value` обязателен.

## Accessibility

- Роли tablist/tab/tabpanel — внутри kit (Header/Content).
- `Tabs.Header.Item`: фокус и стрелки; `activateOnFocus`, `loopFocus` на корне или Header.
- `isDisabled` на Item — вкладка недоступна.
- Не дублируйте `role="tab"` на обёртках.

## Anti-patterns

### Bad

```tsx
<div className="[--tabs-header-bg:white]">
  <Tabs><Tabs.Header>…</Tabs.Header></Tabs>
</div>
```

### Good

```tsx
<Tabs variant="secondary">…</Tabs>
```

### Bad

```tsx
<Tabs.Header.Item value="a">
  <Typography type="p3">Label</Typography>
</Tabs.Header.Item>
```

### Good

```tsx
<Tabs.Header.Item value="a">Label</Tabs.Header.Item>
```