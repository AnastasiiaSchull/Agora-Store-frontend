'use client';

import { useEffect, useState } from 'react';
import api from '@/utils/axios';
import Spinner from '@/components/ui/Spinner';
import Swal from 'sweetalert2';
import { useTranslations } from 'next-intl';

interface Props {
    returnId: number;
    onStatusChange?: (newStatus: string) => void;
}

interface Status {
    id: number;
    name: string;
}

export default function ChangeStatusForm({ returnId, onStatusChange }: Props) {
    const [statuses, setStatuses] = useState<Status[]>([]);
    const [selectedStatusName, setSelectedStatusName] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const t = useTranslations('AdminBusiness');

    const statusLabels: Record<string, string> = {
        Requested: t('Requested'),
        Approved: t('Approved'),
        Rejected: t('Rejected'),
        InTransit: t('InTransit'),
        Received: t('Received'),
        UnderReview: t('UnderReview'),
        Cancelled: t('Cancelled'),
        WaitingForPickup: t('WaitingForPickup'),
        PartialRefund: t('PartialRefund'),
    };

    useEffect(() => {
        const fetchStatuses = async () => {
            try {
                const res = await api.get('/api/return/return-statuses');
                setStatuses(res.data);
            } catch (err) {
                console.error(err);
                Swal.fire({
                    title: t('Error'),
                    text: t('FailedToLoadReturnStatuses'),
                    icon: 'error',
                });
            }
        };

        fetchStatuses();
    }, [t]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedStatusName) {
            Swal.fire({
                title: t('Error'),
                text: t('PleaseSelectReturnStatus'),
                icon: 'warning',
            });
            return;
        }

        setLoading(true);

        try {
            await api.patch(`/api/return/${returnId}/status`, {
                status: selectedStatusName,
            });

            await Swal.fire({
                title: t('Success'),
                text: t('ReturnStatusUpdatedSuccessfully'),
                icon: 'success',
                timer: 2000,
                showConfirmButton: false,
            });

            if (onStatusChange) {
                onStatusChange(selectedStatusName);
            }
        } catch (err) {
            console.error(err);
            Swal.fire({
                title: t('Error'),
                text: t('FailedToUpdateReturnStatus'),
                icon: 'error',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="status-form-row">
                <select
                    value={selectedStatusName ?? ''}
                    onChange={(e) => setSelectedStatusName(e.target.value)}
                    className="select-dropdown"
                    required
                >
                    <option value="" disabled>{t('SelectReturnStatus')}</option>
                    {statuses.map((status) => (
                        <option key={status.id} value={status.name}>
                            {statusLabels[status.name] || status.name}
                        </option>
                    ))}
                </select>

                <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? <Spinner size="small" color="white" /> : t('Change')}
                </button>
            </div>
        </form>
    );
}
