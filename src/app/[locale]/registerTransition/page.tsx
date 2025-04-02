import { useTranslations } from 'next-intl';
import RegisterTransitionPage from '@/components/pages/registerTransition/registerTransition';
import "@/styles/regUser.css";

function RegisterTransition() {
    const t = useTranslations('HomePage');
    return (
        <div>
            <RegisterTransitionPage />
        </div>
    );
}

export default RegisterTransition;
