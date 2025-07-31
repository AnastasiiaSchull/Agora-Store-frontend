"use client";

import React, { useEffect, useState } from "react";
import "@/styles/admin-profile.css";
import "@/styles/globals.css";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import SellerCard from "@/components/ui/SellerCard";
import { useTranslations } from "next-intl";
import FiltrationPanel from "@/components/ui/FiltrationPanel";
import api from "@/utils/axios";

type Seller = {
    id: number;
    userId?: number;
    name?: string;
    surname?: string;
    isBlocked: boolean;
};

export default function Sellers() {
    const [sellers, setSellers] = useState<Seller[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const sellersPerPage = 6;
    const t = useTranslations("AdminPanel");
    const [filterField, setFilterField] = useState("");
    const [filterValue, setFilterValue] = useState("");

    const fetchSellers = async () => {
        try {
            const res = await api.get("/api/sellers");
            if (res.status !== 200) throw new Error("Failed to fetch sellers");
            const data = await res.data;
            setSellers(data);
        } catch (error) {
            console.error("Error fetching sellers:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSellers();
    }, []);

    const filteredSellers = sellers.filter((seller) => {
        if (!filterField || !filterValue) return true;

        const value = (seller as any)[filterField]?.toString().toLowerCase();
        return value?.includes(filterValue);
    });

    const totalPages = Math.ceil(filteredSellers.length / sellersPerPage);

    const paginatedSellers = filteredSellers.slice(
        (currentPage - 1) * sellersPerPage,
        currentPage * sellersPerPage
    );

    const handlePrev = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const handleFilterChange = (field: string, value: string) => {
        setFilterField(field);
        setFilterValue(value.toLowerCase());
    };

    return (
        <div className="page-container">
            <div className="sidebar">
                <AdminProfile />
            </div>

            <div className="admin-content">
                {/* <div className="header-bar"> */}
                <div className="admin-page-title">
                    <h1 className="sellers-title">{t("SELLERS")}</h1>
                    <div className="admin-filter">
                        <FiltrationPanel
                            onFilterChange={handleFilterChange}
                            options={[
                                { value: "name", label: "Name" },
                                { value: "surname", label: "Surname" }
                            ]}
                        />
                    </div>
                </div>

                {/* {loading && <p>{t("loadingSellers") ?? ""}</p>} */}
                {!loading && sellers.length === 0 && <p>{t("noSellers") ?? "No sellers found."}</p>}

                <div className="categories-list" style={{ marginTop: "-0.1rem" }}>
                    {paginatedSellers.map((seller) => (
                        <SellerCard
                            key={seller.id}
                            name={seller.name}
                            surname={seller.surname}
                            id={seller.id}
                            isBlocked={seller.isBlocked}
                        />
                    ))}
                </div>

                {!loading && totalPages > 1 && (
                    <div className="pagination">
                        <button onClick={handlePrev} disabled={currentPage === 1} className="pagination-arrow">
                            &lt;
                        </button>
                        <span className="pagination-info">
                            {currentPage} {t("OF")} {totalPages}
                        </span>
                        <button onClick={handleNext} disabled={currentPage === totalPages} className="pagination-arrow">
                            &gt;
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
