/**
 * @vitest-environment jsdom
 */
import { Tabs } from '@/components/Tabs';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

function renderTabs(props: Omit<ComponentProps<typeof Tabs>, 'children'> = {}) {
  return render(
    <Tabs defaultValue="overview" {...props}>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value="overview">Обзор</Tabs.Header.Item>
        <Tabs.Header.Item value="api">API</Tabs.Header.Item>
      </Tabs.Header>
      <Tabs.Content>
        <Tabs.Content.Item value="overview">Краткое описание.</Tabs.Content.Item>
        <Tabs.Content.Item value="api">Пропсы и слоты.</Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>,
  );
}

describe('Tabs', () => {
  it('рендерит вкладки с контентом по умолчанию', () => {
    renderTabs();

    expect(screen.getByRole('tab', { name: 'Обзор' })).toBeTruthy();
    expect(screen.getByText('Краткое описание.')).toBeTruthy();
  });

  it('отражает orientation на корневом data-атрибуте', () => {
    const { container } = renderTabs({ orientation: 'vertical' });

    expect(
      container.querySelector('[data-orientation="vertical"]'),
    ).toBeTruthy();
  });

  it('переключает вкладку по клику', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    renderTabs({ onChange });

    await user.click(screen.getByRole('tab', { name: 'API' }));

    expect(onChange).toHaveBeenCalledWith('api');
    expect(screen.getByText('Пропсы и слоты.')).toBeTruthy();
  });
});