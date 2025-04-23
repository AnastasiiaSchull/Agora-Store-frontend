import * as React from "react"
import { cn } from "@/lib/utils"

export function Pagination({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    // return (
    //     <nav role="navigation" aria-label="pagination" className={cn("flex justify-center", className)} {...props} />
    // )
    return (
        <div role="navigation" aria-label="pagination" className={cn("flex", className)} {...props} />
    )
}

export function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
    return <ul className={cn("flex items-center gap-1", className)} {...props} />
}

export function PaginationItem({ ...props }: React.ComponentProps<"li">) {
    return <li {...props} style={{listStyleType: "none"}}/>
}
