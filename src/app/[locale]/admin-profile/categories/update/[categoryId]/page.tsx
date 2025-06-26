import { useTranslations } from 'next-intl';
import EditCategory from '@/components/pages/admin-profile/EditCategory';

type Props = {
    params: {
        locale: string;
        categoryId: string;
    };
};

function EditCategoryPage({ params }: Props) {
    const t = useTranslations('HomePage');

    return (
        <div>
            <EditCategory categoryId={params.categoryId} />
        </div>
    );
}

export default EditCategoryPage;
