import { StorageLocalService } from '@/services/StorageLocal/StorageLocal.service';
import type { StorageLocalServiceInterface } from '@/services/StorageLocal/StorageLocal.service';

export const storageLocalService = StorageLocalService.getInstance();

export namespace storageLocalService {
  export type Interface = StorageLocalServiceInterface;
}