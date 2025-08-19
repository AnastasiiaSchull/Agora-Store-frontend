"use client";

import React, { useEffect, useState } from "react";
import "@/styles/admin-profile.css";
import "@/styles/globals.css";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import CategoryCard from "@/components/ui/CategoryCard";
import { useTranslations } from "next-intl";
import api from "@/utils/axios";

type Category = {
    id: number;
    name: string;
};

export default function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const categoriesPerPage = 6;
    const t = useTranslations("AdminPanel");

    const fetchCategories = async () => {
        try {
            const res = await api.get("/api/categories");
            if (res.status !== 200) throw new Error("Failed to fetch categories");
            const data = await res.data;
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

    const handleDelete = (id: number) => {
        setCategories(prev => prev.filter(cat => cat.id !== id));
    };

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
            <div className="sidebar2">
                <AdminProfile />
            </div>

            <div className="admin-content">
                
                <h1 className="admin-page-title">{t("CATEGORIES")}</h1>

                {/* {loading && <p>{t("loadingCategories")}</p>} */}
                {!loading && categories.length === 0 && <p>{t("noCategories")}</p>}

                <div className="categories-list">
                    {paginatedCategories.map((cat) => (
                        <CategoryCard key={cat.id} id={cat.id} name={cat.name} onDelete={handleDelete} />
                    ))}
                </div>

                {!loading && totalPages > 1 && (
                    <div className="pagination">
                        <button onClick={handlePrev} disabled={currentPage === 1} className="pagination-arrow">
                            &lt;
                        </button>
                        <span className="pagination-info">{currentPage} {t("OF")} {totalPages}</span>
                        <button onClick={handleNext} disabled={currentPage === totalPages} className="pagination-arrow">
                            &gt;
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
