"use client";

import { useState } from 'react';
import { exportToExcel } from '@/services/export-to-excel';
import { Download } from 'lucide-react';
import Spinner from '@/components/ui/Spinner';
import { Roboto_Condensed } from 'next/font/google';

const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });

type Props<T> = {
  data: T[];
  fileName?: string;
  label?: string;
};

export default function ExportButton<T extends Record<string, any>>({
  data,
  fileName = 'export.xlsx',
  label = 'Export to Excel',
}: Props<T>) {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      await exportToExcel(data, fileName);
    } catch (err) {
      console.error('Error of export:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleExport} className={`${robotoCondensed.className} export-button`} disabled={loading}>
      {loading ? (
        <Spinner size="small" color="#fff" />
      ) : (
        <>
          {label}
          <Download size={24} style={{ marginLeft: 2 }} />
        </>
      )}
    </button>
  );
}
