/**
 * @vitest-environment jsdom
 */
import { Video } from '@/components/Video';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

describe('Video', () => {
  it('монтируется', () => {
    render(
      <Video>
        <track kind="captions" />
      </Video>,
    );

    expect(document.querySelector('video')).toBeTruthy();
  });

  it('прокидывает src на video', () => {
    render(<Video src="clip.mp4" />);

    const video = document.querySelector('video') as HTMLVideoElement;

    expect(video.src).toContain('clip.mp4');
  });

  it('вызывает onPlay при воспроизведении', () => {
    const onPlay = vi.fn();

    render(<Video src="clip.mp4" onPlay={onPlay} />);

    const video = document.querySelector('video') as HTMLVideoElement;
    video.dispatchEvent(new Event('play'));

    expect(onPlay).toHaveBeenCalledTimes(1);
  });
});