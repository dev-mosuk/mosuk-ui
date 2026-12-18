import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageInputOtpClient from '@/app/components/InputOtp/page.client';

export async function generateMetadata() {
  const title = `InputOtp`;
  const description = `Одноразовый код: InputOtp и InputOtp.Input, length, variant, size, validationType, isDanger, isDisabled.`;

  return {
    // SEO
    title: title,
    description: description,

    // OpenGraph
    openGraph: {
      siteName: `${process.env.NEXT_PUBLIC_SERVICE_NAME}`,
      type: `website`,
      locale: `ru_RU`,

      title: title,
      description: description,

      images: [
        {
          url: `${process.env.NEXT_PUBLIC_SERVICE_URL}/static/logo/icon-512x512.png`,
          width: 512,
          height: 512,
        },
      ],
    },
  };
}

export default function PageInputOtp() {
  const mainDemoCode = readKitDemoFence('components/InputOtp/demo/main.md');

  return <PageInputOtpClient mainDemoCode={mainDemoCode} />;
}
