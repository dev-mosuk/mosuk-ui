export const PageInputTypeConstants = [
  {
    name: 'Текст',
    type: 'text' as const,
    placeholder: 'Текст',
  },
  {
    name: 'Пароль',
    type: 'password' as const,
    placeholder: 'Пароль',
  },
  {
    name: 'Почта',
    type: 'email' as const,
    placeholder: 'name@mosuk.ru',
  },
  {
    name: 'Число',
    type: 'number' as const,
    placeholder: '0',
  },
  {
    name: 'Телефон',
    type: 'tel' as const,
    placeholder: '+7',
  },
];
