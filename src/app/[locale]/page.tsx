import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import Home from "@/components/pages/home/Home";
import PageWrapper from '@/components/ui/PageWrapper';
export default function HomePage() {
  const t = useTranslations('HomePage');
  return (
    <PageWrapper>
      <Home />
    </PageWrapper>
  );
}