import {useTranslations} from 'next-intl';
import LoginPage from '@/components/pages/login/LoginPage';
import LayoutWrapper from '@/components/ui/LayoutWrapper';
import "@/styles/auth.css"

function Login() {
    const t = useTranslations('HomePage');
    return (
      <div>
        {/* <h1>{t('title')}</h1> */}
       <LayoutWrapper>
        <LoginPage/>
        </LayoutWrapper>
      </div>
    );
}
export default Login;
