'use client';
import { FileContext } from '@/components/File/contexts/File.context';
import styles from '@/components/File/styles/styles.module.css';
import classNames from 'classnames';
import React, { useContext } from 'react';
import { FileIcon as Glyph, defaultStyles } from 'react-file-icon';
import type { CSSProperties } from 'react';

export type FileIconProps = {
  className?: string;
  style?: CSSProperties;
};

type FileIconPreset = {
  type?: string;
  color?: string;
  foldColor?: string;
  glyphColor?: string;
  labelColor?: string;
  labelTextColor?: string;
  labelUppercase?: boolean;
  gradientOpacity?: number;
  fold?: boolean;
  radius?: number;
};

const presets = defaultStyles as Record<string, FileIconPreset>;

export function FileIcon({ className, style }: FileIconProps) {
  const context = useContext(FileContext);

  if (!context) {
    throw new Error('File.Icon must be used inside File');
  }

  const extension = context.extension;
  const preset = extension ? presets[extension] : undefined;

  return (
    <span
      className={classNames('mosuk-file-icon', styles.icon, className)}
      style={style}
      aria-hidden
    >
      <Glyph
        extension={extension ?? undefined}
        {...(preset ?? { type: 'document' })}
      />
    </span>
  );
}
