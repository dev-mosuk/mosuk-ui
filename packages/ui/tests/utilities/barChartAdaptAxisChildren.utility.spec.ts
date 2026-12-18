import { adaptAxisChildren } from '@/components/BarChart/utilities/barChartAdaptAxisChildren.utility';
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

describe('barChartAdaptAxisChildren.utility', () => {
  it('adaptAxisChildren подставляет ширину YAxis по умолчанию', () => {
    const child = firstElement(adaptAxisChildren(React.createElement(YAxis, {}), 24));

    expect(child.props.width).toBe(24);
  });

  it('adaptAxisChildren читает isHidden для YAxis', () => {
    const child = firstElement(
      adaptAxisChildren(React.createElement(YAxis, { isHidden: true }), 24),
    );

    expect(child.props.hide).toBe(true);
  });

  it('adaptAxisChildren синхронизирует hide для XAxis', () => {
    const child = firstElement(
      adaptAxisChildren(React.createElement(XAxis, { isHidden: true }), 24),
    );

    expect(child.props.hide).toBe(true);
  });

  it('adaptAxisChildren пропускает не-элементы', () => {
    expect(adaptAxisChildren(null, 24)).toBeNull();
  });
});