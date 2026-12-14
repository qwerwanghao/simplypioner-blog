import Link from 'next/link';
import Layout from '@/components/Layout';
import { useLanguage } from '@/lib/language';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <Layout title="404" canonicalPath="/404" intro={<>
      <h1>404 · Snorlax</h1>
      <p>{t('A wild Snorlax is blocking the path!', '野生的卡比兽挡住了这条路！')}</p>
      <Link href="/" className="key primary">{t('Play the Poké Flute', '吹响宝可梦之笛')}</Link>
    </>}>{null}</Layout>
  );
}
