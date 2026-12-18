import { UseUploadProps } from '@/components/Upload/hooks/hook.interface';
import { UploadContext } from '@/components/Upload/contexts/context';
import { useContext } from 'react';

export function useUpload(): UseUploadProps {
  const context = useContext(UploadContext);

  if (!context) {
    throw new Error('useUpload must be used within <Upload>');
  }

  return {
    ...context,
  };
}
