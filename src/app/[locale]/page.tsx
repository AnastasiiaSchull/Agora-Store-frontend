import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import Home from "@/components/pages/home/Home";

export default function HomePage() {
  const t = useTranslations('HomePage');
  return (
    <div>
        <Home />      
    </div>
  );
}