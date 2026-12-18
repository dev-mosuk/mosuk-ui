import { UploadContext, type UploadContextProps } from '@/components/Upload/contexts/Upload.context';
import { useContext } from 'react';

export type UseUploadProps = UploadContextProps;

export function useUpload(): UseUploadProps {
  const context = useContext(UploadContext);

  if (!context) {
    throw new Error('useUpload must be used within <Upload>');
  }

  return {
    ...context,
  };
}
