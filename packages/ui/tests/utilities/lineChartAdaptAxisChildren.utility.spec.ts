import { adaptAxisChildren } from '@/components/LineChart/utilities/lineChartAdaptAxisChildren.utility';
import React, { isValidElement } from 'react';
import { describe, expect, it } from 'vitest';

function YAxis(props: Record<string, unknown>) {
  return React.createElement('y-axis', props);
}
YAxis.displayName = 'YAxis';

function XAxis(props: Record<string, unknown>) {
  return React.createElement('x-axis', props);
}
XAxis.displayName = 'XAxis';

function Plain(props: Record<string, unknown>) {
  return React.createElement('plain', props);
}

function firstElement(node: React.ReactNode) {
  return React.Children.toArray(node)[0] as React.ReactElement;
}

describe('lineChartAdaptAxisChildren.utility', () => {
  it('adaptAxisChildren подставляет ширину YAxis по умолчанию', () => {
    const child = firstElement(
      adaptAxisChildren(
        React.createElement(YAxis, { width: undefined }),
        42,
      ),
    );

    expect(child.props.width).toBe(42);
  });

  it('adaptAxisChildren сохраняет явную ширину YAxis', () => {
    const child = firstElement(
      adaptAxisChildren(React.createElement(YAxis, { width: 10 }), 42),
    );

    expect(child.props.width).toBe(10);
  });

  it('adaptAxisChildren синхронизирует isHidden и hide для XAxis', () => {
    const child = firstElement(
      adaptAxisChildren(React.createElement(XAxis, { hide: true }), 42),
    );

    expect(child.props.isHidden).toBe(true);
    expect(child.props.hide).toBe(true);
  });

  it('adaptAxisChildren не меняет прочие дочерние элементы', () => {
    const plain = React.createElement(Plain, { id: 'x' });
    const result = firstElement(adaptAxisChildren(plain, 42));

    expect(isValidElement(result)).toBe(true);
    expect(result.type).toBe(Plain);
    expect(result.props.id).toBe('x');
  });

  it('adaptAxisChildren пропускает не-элементы', () => {
    expect(React.Children.toArray(adaptAxisChildren('текст', 42))).toEqual([
      'текст',
    ]);
  });
});