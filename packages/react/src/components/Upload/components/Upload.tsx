'use client';
import { UPLOAD_DEFAULT_AS } from '@/components/Upload/constants/Upload.constant';
import { UploadProvider } from '@/components/Upload/providers/Upload.provider';
import styles from '@/components/Upload/styles/styles.module.css';
import classNames from 'classnames';
import React, { ChangeEvent, ElementType, useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

type UploadFileProps = Pick<
  InputHTMLAttributes<HTMLInputElement>,
  'accept' | 'capture' | 'multiple' | 'form' | 'id' | 'name'
>;

type UploadOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  accept?: UploadFileProps['accept'];
  capture?: UploadFileProps['capture'];
  multiple?: UploadFileProps['multiple'];
  form?: UploadFileProps['form'];
  id?: UploadFileProps['id'];
  name?: UploadFileProps['name'];
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  onChange?: (files: File[]) => void;
  className?: string;
  children?: ReactNode;
};

export type UploadProps<C = 'fieldset'> = UploadOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'disabled'
    | 'onChange'
    | keyof UploadFileProps
    | 'className'
    | 'children'
  >;

export function Upload<C = 'fieldset'>({
  as,
  accept,
  capture,
  multiple,
  form,
  id,
  name,
  isDisabled,
  isReadOnly,
  isRequired,
  onChange,
  ...rest
}: UploadProps<C>) {
  const Component = (as || UPLOAD_DEFAULT_AS) as ElementType;
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputName = name ?? inputId;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) {
      return;
    }

    onChange?.(Array.from(e.target.files));
  };

  return (
    <UploadProvider id={inputId}>
      <Component
        {...rest}
        disabled={isDisabled}
        className={classNames(
          'mosuk-upload',
          'group/upload',
          styles.fieldset,
          rest?.className,
        )}
      >
        <input
          id={inputId}
          name={inputName}
          type='file'
          accept={accept}
          capture={capture}
          multiple={multiple}
          form={form}
          disabled={isDisabled}
          readOnly={isReadOnly}
          required={isRequired}
          onChange={handleFileChange}
          className={classNames('mosuk-upload-input', styles.input)}
        />
        {rest?.children}
      </Component>
    </UploadProvider>
  );
}
