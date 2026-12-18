import { Upload as UploadComponent } from '@/components/Upload/components/component';
import type { UploadProps } from '@/components/Upload/components/component.interface';
import { UploadOpen } from '@/components/Upload/components/open/component';
import { UploadOpenProps } from '@/components/Upload/components/open/component.interface';

export const Upload = Object.assign(UploadComponent, {
  Open: UploadOpen,
});

export namespace Upload {
  export type Props = UploadProps;

  export namespace Open {
    export type Props = UploadOpenProps;
  }
}
