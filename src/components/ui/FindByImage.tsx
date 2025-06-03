'use client'

import { ScanSearch } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import {usePathname, useRouter, useSearchParams} from "next/navigation";


export default function FindByImage() {
    const [products, setProducts] = useState<any[] | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    useEffect(() => {
        if (products !== null) {
            // Сохранение результатов в sessionStorage
            sessionStorage.setItem("imageSearchResults", JSON.stringify(products));
            const currentParams = new URLSearchParams(searchParams.toString());
            currentParams.set("imageSearch", "true");
            currentParams.delete("query");
            console.log(currentParams.toString());
            router.push(`/${currentLocale}/products/search?${currentParams.toString()}`, { scroll: false });

            // Сброс состояния products после передачи
            setProducts(null);
        }
    }, [products, router, searchParams]);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file);

        try {
            const response = await fetch('http://localhost:5193/api/prediction/s', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error("Image search failed");
            }
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error("Error during image search:", error);
        } finally {
            // Очищаем выбранный файл, чтобы можно было снова выбрать тот же файл
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    return (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: "none" }}
                accept="image/*"
            />
            <ScanSearch
                color="#555"
                size={23}
                style={{ cursor: "pointer" }}
                onClick={handleClick}
            />
        </div>
    );
}