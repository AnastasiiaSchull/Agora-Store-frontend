"use client"

import { useCallback } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {Pagination} from "./pagination"
import {PaginationPrevious, PaginationNext,} from "./paginationLink"
import {useTranslations} from "next-intl";

export interface PaginationWithLinksProps {
    pageSizeSelectOptions?: {
        pageSizeSearchParam?: string
        pageSizeOptions: number[]
    }
    totalCount: number
    pageSize: number
    page: number
    pageSearchParam?: string
}

export function PaginationWithLinks({
                                        pageSizeSelectOptions,
                                        totalCount,
                                        pageSize,
                                        page,
                                        pageSearchParam,
                                    }: PaginationWithLinksProps) {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const totalPageCount = Math.ceil(totalCount / pageSize)

    const buildLink = useCallback((newPage: number) => {
        const key = pageSearchParam || "page"
        const newSearchParams = new URLSearchParams(searchParams || undefined)
        newSearchParams.set(key, String(newPage))
        return `${pathname}?${newSearchParams.toString()}`
    }, [searchParams, pathname])
    const locale = useTranslations("AdminBusiness");

    const navToPageSize = useCallback((newPageSize: number) => {
        const key = pageSizeSelectOptions?.pageSizeSearchParam || "pageSize"
        const newSearchParams = new URLSearchParams(searchParams || undefined)
        newSearchParams.set(key, String(newPageSize))
        newSearchParams.delete(pageSearchParam || "page")
        router.push(`${pathname}?${newSearchParams.toString()}`)
    }, [searchParams, pathname])

    return (

        <div>

            <Pagination style={{fontSize: "20px"}}>
                <div  className="flex items-center justify-center gap-4">
                     <span className="text-base font-semibold tracking-wide">
                        {page} <span className="mx-1 text-muted-foreground">{locale("OF")}</span> {totalPageCount}
                    </span>
                    <PaginationPrevious
                        href={buildLink(Math.max(page - 1, 1))}
                        className={page === 1 ? "pointer-events-none opacity-50" : undefined}
                        tabIndex={page === 1 ? -1 : undefined}
                    />



                    <PaginationNext
                        href={buildLink(Math.min(page + 1, totalPageCount))}
                        className={page === totalPageCount ? "pointer-events-none opacity-50" : undefined}
                        tabIndex={page === totalPageCount ? -1 : undefined}
                    />

                </div>
            </Pagination>
        </div>
    )
}

