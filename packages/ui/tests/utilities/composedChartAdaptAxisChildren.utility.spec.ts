import { adaptAxisChildren } from '@/components/ComposedChart/utilities/composedChartAdaptAxisChildren.utility';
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

describe('composedChartAdaptAxisChildren.utility', () => {
  it('adaptAxisChildren подставляет ширину YAxis по умолчанию', () => {
    const child = firstElement(adaptAxisChildren(React.createElement(YAxis, {}), 32));

    expect(child.props.width).toBe(32);
  });

  it('adaptAxisChildren сохраняет кастомную ширину YAxis', () => {
    const child = firstElement(
      adaptAxisChildren(React.createElement(YAxis, { width: 99 }), 32),
    );

    expect(child.props.width).toBe(99);
  });

  it('adaptAxisChildren применяет isHidden к XAxis', () => {
    const child = firstElement(
      adaptAxisChildren(React.createElement(XAxis, { hide: true }), 32),
    );

    expect(child.props.isHidden).toBe(true);
  });

  it('adaptAxisChildren пропускает не-элементы', () => {
    expect(adaptAxisChildren(undefined, 32)).toBeUndefined();
  });
});