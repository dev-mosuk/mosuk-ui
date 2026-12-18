import { StorageCookieService } from '@/services/StorageCookie/StorageCookie.service';
import type {
  StorageCookieServiceConfig,
  StorageCookieServiceInterface,
} from '@/services/StorageCookie/StorageCookie.service';

export const storageCookieService = StorageCookieService.getInstance();

export namespace storageCookieService {
  export type Interface = StorageCookieServiceInterface;
  export type Config = StorageCookieServiceConfig;
}