'use client';

import ExportButton from '@/components/ui/ExportButton';

type Props = {
    data: any[];
    fileName: string;
    label: string;
};

export default function ExportOrdersPart({ data, fileName, label }: Props) {
    return <ExportButton data={data} fileName={fileName} label={label} />;
}