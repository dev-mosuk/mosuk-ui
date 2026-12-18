import { StorageCookieService } from '@/services/StorageCookie/service';
import type {
  StorageCookieServiceConfig,
  StorageCookieServiceInterface,
} from '@/services/StorageCookie/service.interface';

export const storageCookieService = StorageCookieService.getInstance();

export namespace storageCookieService {
  export type Interface = StorageCookieServiceInterface;
  export type Config = StorageCookieServiceConfig;
}
