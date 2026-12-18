export const PageAccordionItemsConstants = [
  {
    value: 'description',
    title: 'Подробнее о товаре',
    content: 'Каркас из массива, обивка съёмная. Срок изготовления 14 дней.',
  },
  {
    value: 'features',
    title: 'Характеристики',
    features: [
      { name: 'Ширина', value: '180 см' },
      { name: 'Глубина', value: '95 см' },
      { name: 'Высота', value: '85 см' },
    ],
  },
  {
    value: 'offers',
    title: 'Наличие в магазинах',
    content: 'Москва, Тверская. 2 шт. в наличии.',
  },
] as const;
