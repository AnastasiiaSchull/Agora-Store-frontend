"use client"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/pagination/select"
import {useTranslations} from "next-intl";
export function PaginationSelect({
                                      options,
                                      setPageSize,
                                      pageSize,
                                  }: {
    options: number[]
    setPageSize: (newSize: number) => void
    pageSize: number
}) {
    const locale = useTranslations("AdminBusiness");
    return (
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "20px", fontWeight: "500" }}>{locale("ROWS")}</span>
            <Select value={String(pageSize)} onValueChange={(value) => setPageSize(Number(value))}>
                <SelectTrigger>
                    <SelectValue>{String(pageSize)}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                    {options.map((option) => (
                        <SelectItem key={option} value={String(option)}>
                            {option}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>


    )
}
