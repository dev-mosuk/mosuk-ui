import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { useStorageCookie } from '@mosuk/ui/hooks/StorageCookie';
import { storageCookieService } from '@mosuk/ui/services/StorageCookie';

export default function PageStorageCookieSetup() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Хук и сервис</Typography>

      <PageStorageCookieSetupCode />
    </Section>
  );
}

function PageStorageCookieSetupCode() {
  // 0. Данные
  const code = `
export function FromComponent() {
  const storage = useStorageCookie('city');

  return storage.value;
}

export function FromHandler() {
  storageCookieService.create('city', { id: 'MSK' });
}`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
