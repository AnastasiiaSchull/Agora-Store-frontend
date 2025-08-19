'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition, useState } from 'react';
import Spinner from "@/components/ui/Spinner";
import { useTranslations } from "next-intl";

type Props = {
  currentValue?: string;
};

export default function OrderFilter({ currentValue }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useTranslations("YourOrders");
  const [isPending, startTransition] = useTransition();
  const [selectedValue, setSelectedValue] = useState(currentValue || '');

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const months = e.target.value;
    setSelectedValue(months);

    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (months) {
        params.set('months', months);
      } else {
        params.delete('months');
      }

      router.push(`?${params.toString()}`);
    });
  };

  return (
    <div style={{ display: 'block' }}>
      <select value={selectedValue} onChange={handleChange}>
        <option value="">{locale("allTime")}</option>
        <option value="3">{locale("last3Months")}</option>
        <option value="6">{locale("last6Months")}</option>
        <option value="12">{locale("last12Months")}</option>
      </select>
      {/*React успевает отобразить "промежуточное" состояние (isPending).*/}
      {isPending && <Spinner fullScreen />}
    </div>
  );
}
