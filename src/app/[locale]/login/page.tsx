import {useTranslations} from 'next-intl';
import Login from '@/components/pages/login/Login';
import LayoutWrapper from '@/components/ui/LayoutWrapper';
import "@/styles/auth.css"

function LoginPage() {
    const t = useTranslations('HomePage');
    return (
        <div>
            {/* <h1>{t('title')}</h1> */}
            <LayoutWrapper>
                <Login/>
            </LayoutWrapper>
        </div>
    );
}

export default LoginPage;
