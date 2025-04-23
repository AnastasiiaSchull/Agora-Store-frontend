"use client"

import {
    PaginationWithLinks,
} from "@/components/ui/pagination/paginationWithLinks"
import { PaginationSelect } from "@/components/ui/pagination"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

interface Props {
    page: number
    pageSize: number
    totalCount: number
}

export default function PaginationClientSelect({ page, pageSize, totalCount }: Props) {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const pageSizeSearchParam = "pageSize"
    const pageSearchParam = "page"

    const navToPageSize = (newPageSize: number) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set(pageSizeSearchParam, String(newPageSize))
        params.delete(pageSearchParam)
        router.push(`${pathname}?${params.toString()}`)
    }

    return (
        <div>
            <PaginationSelect
                options={[1, 2, 20]}
                setPageSize={navToPageSize}
                pageSize={pageSize}
            />

        </div>
    )
}
