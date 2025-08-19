'use client';

import ExportButton from '@/components/ui/ExportButton';
import { useRouter, useSearchParams } from "next/navigation";
import FiltrationPanel from "@/components/ui/FiltrationPanel";
import "@/styles/profile.css"
import "@/styles/globals.css"
import { useTranslations } from "next-intl";

type Props = {
  data: any[];
  fileName: string;
  label: string;
};

export default function ProductReviewsClientPart({ data, fileName, label }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filterField = searchParams.get("filterField") || "";
  const filterValue = searchParams.get("filterValue") || "";
  const locale = useTranslations("AdminBusiness");
  const handleFilterChange = (field: string, value: string) => {
    if (filterField === field && filterValue === value) return;
    console.log(field, value);
    const params = new URLSearchParams(searchParams.toString());
    params.set("filterField", field);
    params.set("filterValue", value);
    params.set("page", "1");

    router.push(`?${params.toString()}`);
  };

  const filterOptions = [
    { value: "name", label: locale("Name") },
    { value: "date", label: locale("Date") },
    { value: "rating", label: locale("Rating") },
    { value: "customer", label: locale("Customer") },
  ];
  return (
    <div className="filtration-export-block">
      <FiltrationPanel onFilterChange={handleFilterChange} options={filterOptions} />
      <ExportButton data={data} fileName={fileName} label={label} />
    </div>
  );
}
