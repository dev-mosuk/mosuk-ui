import { StorageLocalService } from '@/services/StorageLocal/service';
import type { StorageLocalServiceInterface } from '@/services/StorageLocal/service.interface';

export const storageLocalService = StorageLocalService.getInstance();

export namespace storageLocalService {
  export type Interface = StorageLocalServiceInterface;
}
