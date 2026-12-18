---
name: subagents
description: >-
  Делегирование подзадач через Task только на composer-2.5 (не fast). Use when launching Task, subagents, explore/generalPurpose agents, or choosing a subagent model.
---

# Субагенты

## Модель

При любом вызове Task передавай:

```
model: "composer-2.5"
```

| Разрешено | Запрещено |
| --- | --- |
| `composer-2.5` | `composer-2.5-fast`, любой `*-fast` |

- Не опускай `model` — укажи `composer-2.5` явно.
- Другая модель — только если пользователь в этом чате назвал её сам.

## Пример

```
Task({
  description: "…",
  prompt: "…",
  subagent_type: "explore",
  model: "composer-2.5",
})
```
