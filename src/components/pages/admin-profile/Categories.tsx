"use client";

import React, { useEffect, useState } from "react";
import "@/styles/admin-profile.css";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import CategoryCard from "@/components/ui/CategoryCard";

type Category = {
    id: number;
    name: string;
};

export default function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const categoriesPerPage = 6;

    const fetchCategories = async () => {
        try {
            const res = await fetch("http://localhost:5193/api/categories");
            if (!res.ok) throw new Error("Failed to fetch categories");
            const data = await res.json();
            setCategories(data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const totalPages = Math.ceil(categories.length / categoriesPerPage);

    const paginatedCategories = categories.slice(
        (currentPage - 1) * categoriesPerPage,
        currentPage * categoriesPerPage
    );

    const handlePrev = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    return (
        <div className="page-container">
            <div className="sidebar">
                <AdminProfile />
            </div>

            <div className="content">
                <h1 className="page-title">CATEGORIES</h1>

                {loading && <p>Loading categories...</p>}
                {!loading && categories.length === 0 && <p>No categories found.</p>}

                <div className="categories-list">
                    {paginatedCategories.map((cat) => (
                        <CategoryCard key={cat.id} id={cat.id} name={cat.name} />
                    ))}
                </div>

                {!loading && totalPages > 1 && (
                    <div className="pagination">
                        <button onClick={handlePrev} disabled={currentPage === 1} className="pagination-arrow">
                            &lt;
                        </button>
                        <span className="pagination-info">{currentPage} OF {totalPages}</span>
                        <button onClick={handleNext} disabled={currentPage === totalPages} className="pagination-arrow">
                            &gt;
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
