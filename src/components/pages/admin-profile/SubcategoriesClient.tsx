"use client";

import React from "react";
import { Subcategory } from "@/types/subcategory";
import Swal from "sweetalert2";
import { deleteSubcategory } from "@/services/subcategories";

interface SubcategoriesClientProps {
    subcategories: Subcategory[];
}

export default function SubcategoriesClient({ subcategories }: SubcategoriesClientProps) {

    const handleDelete = async (id: number) => {
        const confirmed = await Swal.fire({
            title: "Are you sure?",
            text: "This subcategory will be deleted.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it",
            cancelButtonText: "Cancel",
        });

        if (confirmed.isConfirmed) {
            try {
                const success = await deleteSubcategory(id);
                if (success) {
                    await Swal.fire("Deleted!", "The subcategory has been deleted.", "success");
                    window.location.reload();
                } else {
                    Swal.fire("Error", "Could not delete the subcategory.", "error");
                }
            } catch (error) {
                Swal.fire("Error", "Could not delete the subcategory.", "error");
                console.error(error);
            }
        }
    };

    return (
        <>
            {subcategories.map((subcategory) => (
                <div key={subcategory.id} className="subcategory-card">
                    <div className="subcategory-info">
                        <strong>{subcategory.name}</strong>
                        <p>{subcategory.categoryDTO.name}</p>
                    </div>
                    <div className="subcategory-actions">
                        <button className="edit-btn">Edit</button>
                        <button className="delete-btn" onClick={() => handleDelete(subcategory.id)}>
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </>
    );
}

