import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { useStorageLocal } from '@mosuk/ui/hooks/StorageLocal';
import { storageLocalService } from '@mosuk/ui/services/StorageLocal';

export default function PageStorageLocalSetup() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Хук и сервис</Typography>

      <PageStorageLocalSetupCode />
    </Section>
  );
}

function PageStorageLocalSetupCode() {
  // 0. Данные
  const code = `
export function FromComponent() {
  const storage = useStorageLocal('city');

  return storage.value;
}

export function FromHandler() {
  storageLocalService.create('city', { id: 'MSK' });
}`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
