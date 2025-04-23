import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/pagination/paginationButton"
import type { VariantProps } from "class-variance-authority"

type PaginationLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    isActive?: boolean
}

export function PaginationLink({
                                   className,
                                   isActive,
                                   ...props
                               }: PaginationLinkProps) {
    return (
        <a
            aria-current={isActive ? "page" : undefined}
            className={cn(
                "flex items-center justify-center w-8 h-8 rounded-md text-sm font-medium transition-colors",
                isActive
                    ? "bg-white border border-gray-300 text-black"
                    : "bg-transparent hover:bg-gray-100 text-gray-700",
                className
            )}
            {...props}
        />
    )
}


export function PaginationPrevious(props: PaginationLinkProps) {
    return (
        <PaginationLink aria-label="Previous" {...props} >
            <ChevronLeftIcon  style={{ verticalAlign: "middle", marginBottom: "5px" }} />

        </PaginationLink>
    )
}

export function PaginationNext(props: PaginationLinkProps) {
    return (
        <PaginationLink aria-label="Next" {...props}>
            <ChevronRightIcon style={{ verticalAlign: "middle", marginBottom: "5px" }}/>

        </PaginationLink>
    )
}
