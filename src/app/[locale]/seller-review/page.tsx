import {useTranslations} from 'next-intl';
import SellerReviewsPage from '@/components/pages/sellerProfile/sellerReviewsPage';

function SellerReviews() {
    const t = useTranslations('HomePage');
    return (
        <SellerReviewsPage/>      
    );
}
export default SellerReviews;
