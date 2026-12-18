export const PageSegmentDisabledConstants: {
  name: string;
  prop: string;
  disabledValues: string[];
}[] = [
  {
    name: 'Одна кнопка',
    prop: 'Segment.Button isDisabled',
    disabledValues: ['delivery'],
  },
  {
    name: 'Все кнопки',
    prop: 'Segment.Button isDisabled',
    disabledValues: ['pickup', 'delivery', 'phone'],
  },
];
