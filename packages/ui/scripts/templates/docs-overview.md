# {{Title}}

Кратко: зачем фича.

Импорт: `import { {{Export}} } from '@mosuk/ui/{{kind}}/{{Feature}}';`  
Legacy (deprecated): `@mosuk/ui/{{kind}}/{{kebab}}`.

## Usage

```tsx
{{usageFence}}
```

## Anatomy

```tsx
{{anatomyFence}}
```

## Examples

### Сценарий

```tsx
{{exampleFence}}
```

## Styling

### Props

Описание variant/size/host props — не дублировать палитру Tailwind на host.

### data-*

| Атрибут | Источник | Назначение |
| --- | --- | --- |
| `data-*` | prop | … |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--feature-*` | kit CSS по props |

### className

Только layout (`w-full`, margin). Не перекрашивать host.

## API

### {{Export}}

| Prop | Тип | Default |
| --- | --- | --- |
| … | … | … |

## Accessibility

- Семантика и `aria-*`
- Клавиатура / фокус
- `prefers-reduced-motion` при анимациях

## Anti-patterns

### Bad

```tsx
```

### Good

```tsx
```