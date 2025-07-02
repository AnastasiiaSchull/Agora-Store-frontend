"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import Swal from "sweetalert2";

type CategoryCardProps = {
    id: number;
    name: string;
};

export default function CategoryCard({ id, name }: CategoryCardProps) {
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const router = useRouter();

    const handleEdit = () => {
        router.push(`/${currentLocale}/admin-profile/categories/update/${id}`);
    };

    const handleDelete = async () => {
        const result = await Swal.fire({
            title: `Delete category "${name}"?`,
            text: "This action cannot be undone!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`http://localhost:5193/api/categories/${id}`, {
                    method: "DELETE",
                });
                if (!res.ok) throw new Error("Failed to delete category");

                Swal.fire("Deleted!", "Category has been deleted.", "success");
                router.refresh();
            } catch (error) {
                Swal.fire("Error!", (error as Error).message, "error");
            }
        }
    };

    return (
        <div className="category-card">
            <span className="category-name">{name}</span>
            <div className="category-actions">
                <button className="edit-btn" onClick={handleEdit}>Edit</button>
                <button className="delete-btn" onClick={handleDelete}>Delete</button>
            </div>
        </div>
    );
}
