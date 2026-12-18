/**
 * @vitest-environment jsdom
 */
import { Avatar } from '@/components/Avatar';
import { AvatarGroup } from '@/components/AvatarGroup';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('AvatarGroup', () => {
  it('рендерит навигацию с аватарами', () => {
    render(
      <AvatarGroup>
        <Avatar>
          <Avatar.Fallback>А</Avatar.Fallback>
        </Avatar>
        <Avatar>
          <Avatar.Fallback>Б</Avatar.Fallback>
        </Avatar>
      </AvatarGroup>,
    );

    expect(screen.getByRole('navigation')).toBeTruthy();
    expect(screen.getByText('А')).toBeTruthy();
    expect(screen.getByText('Б')).toBeTruthy();
  });

  it('показывает счётчик при max меньше числа аватаров', () => {
    render(
      <AvatarGroup max={1}>
        <Avatar>
          <Avatar.Fallback>1</Avatar.Fallback>
        </Avatar>
        <Avatar>
          <Avatar.Fallback>2</Avatar.Fallback>
        </Avatar>
      </AvatarGroup>,
    );

    expect(screen.getByText('+1')).toBeTruthy();
    expect(screen.queryByText('2')).toBeNull();
  });

  it('отражает overlap на data-overlap', () => {
    render(
      <AvatarGroup overlap={AvatarGroup.ENUMS.Overlap.Ring}>
        <Avatar>
          <Avatar.Fallback>А</Avatar.Fallback>
        </Avatar>
      </AvatarGroup>,
    );

    expect(screen.getByRole('navigation').getAttribute('data-overlap')).toBe(
      'ring',
    );
  });

  it('вызывает onClick у кнопки-аватара внутри группы', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <AvatarGroup>
        <Avatar as="button" type="button" onClick={onClick}>
          <Avatar.Fallback>П</Avatar.Fallback>
        </Avatar>
      </AvatarGroup>,
    );

    await user.click(screen.getByRole('button', { name: 'П' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});