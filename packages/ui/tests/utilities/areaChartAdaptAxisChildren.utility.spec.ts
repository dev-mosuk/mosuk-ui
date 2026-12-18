import { adaptAxisChildren } from '@/components/AreaChart/utilities/areaChartAdaptAxisChildren.utility';
import React from 'react';
import { describe, expect, it } from 'vitest';

function YAxis(props: Record<string, unknown>) {
  return React.createElement('y-axis', props);
}
YAxis.displayName = 'YAxis';

function XAxis(props: Record<string, unknown>) {
  return React.createElement('x-axis', props);
}
XAxis.displayName = 'XAxis';

function firstElement(node: React.ReactNode) {
  return React.Children.toArray(node)[0] as React.ReactElement;
}

describe('areaChartAdaptAxisChildren.utility', () => {
  it('adaptAxisChildren подставляет ширину YAxis по умолчанию', () => {
    const child = firstElement(adaptAxisChildren(React.createElement(YAxis, {}), 56));

    expect(child.props.width).toBe(56);
  });

  it('adaptAxisChildren не скрывает оси по умолчанию', () => {
    const child = firstElement(adaptAxisChildren(React.createElement(XAxis, {}), 56));

    expect(child.props.isHidden).toBe(false);
    expect(child.props.hide).toBe(false);
  });

  it('adaptAxisChildren объединяет hide и isHidden для YAxis', () => {
    const child = firstElement(
      adaptAxisChildren(React.createElement(YAxis, { hide: true }), 56),
    );

    expect(child.props.isHidden).toBe(true);
  });

  it('adaptAxisChildren пропускает не-элементы', () => {
    expect(React.Children.toArray(adaptAxisChildren(42, 56))).toEqual([42]);
  });
});