"use client";

import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import UpdateAddressPage from '@/components/pages/account/UpdateAddress';
import "@/styles/add-address.css";

export default function UpdateAddress() {
    const t = useTranslations('HomePage');
    const params = useParams();
    const id = Number(params.id);

    return (
        <div>
            <UpdateAddressPage addressId={id} />
        </div>
    );
}
