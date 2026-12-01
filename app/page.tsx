import type { Metadata } from 'next';
import {
  LandingPage,
  getPublicUrl,
  officialAdminPortal,
  officialAndroidDownload,
} from '@/features/landing';

export const metadata: Metadata = {
  title: { absolute: 'CleanGo — Jasa Kebersihan dari Ponsel' },
  description:
    'Kenali layanan CleanGo, unduh aplikasi pelanggan, atau masuk ke portal admin.',
};

export default function Page() {
  return (
    <LandingPage
      downloadUrl={getPublicUrl(
        process.env.CLEANGO_APP_DOWNLOAD_URL,
        officialAndroidDownload,
      )}
      adminUrl={getPublicUrl(
        process.env.CLEANGO_ADMIN_URL,
        officialAdminPortal,
      )}
    />
  );
}
