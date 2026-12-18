import { Upload as UploadComponent } from '@/components/Upload/components/Upload';
import type { UploadProps } from '@/components/Upload/components/Upload';
import { UploadOpen } from '@/components/Upload/components/UploadOpen';
import { UploadOpenProps } from '@/components/Upload/components/UploadOpen';

export const Upload = Object.assign(UploadComponent, {
  Open: UploadOpen,
});

export namespace Upload {
  export type Props = UploadProps;

  export namespace Open {
    export type Props = UploadOpenProps;
  }
}
