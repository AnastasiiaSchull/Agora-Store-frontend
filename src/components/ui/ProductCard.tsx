"use client"

import Image from "next/image";
import { ShoppingCart, Star, StarOff } from "lucide-react";
import type { Product } from "@/types/product";
import "@/styles/product-grid.css";
import Swal from "sweetalert2";
import Cookies from 'js-cookie';
import {useTranslations} from "next-intl";


export function ProductCard({product}: { product: Product }) {
    const rating = Math.round(product.rating);
    const t = useTranslations("Basket");
    const handleAddToBasket = (productId: number) =>  {
        const basketCookie = Cookies.get("basket");
        let basketList: number[] = [];
        if (basketCookie) {
            try {
                basketList = JSON.parse(basketCookie) as number[];
            } catch (error) {
                console.error("Failed to parse basket cookie:", error);
                basketList = [];
            }
        }
        console.log(basketList);
        if (!basketList.includes(productId)) {
            basketList.push(productId);
        }
        else  {
            Swal.fire({
                title: `${t("The product is already in basket")}`,
                icon: 'info',
                confirmButtonText: 'OK'
            });
            return;
        }

        Cookies.set("basket", JSON.stringify(basketList), { expires: 7, path: '/' });

        Swal.fire({
            title: `${t("Added to basket!")}`,
            icon: 'success',
            confirmButtonText: 'OK'
        });
    }

    return (
        <div className="product-card">
            <div className="product-image">
                {product.imagePath ? (
                    <Image
                        src={product.imagePath}
                        alt={product.name}
                        width={225}
                        height={225}
                        style={{objectFit: "contain"}}
                    />
                ) : (
                    <div className="image-placeholder">No Image</div>
                )}
            </div>
            <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <div className="product-rating">
                    <span>{product.rating.toFixed(1)}</span>
                    {[...Array(5)].map((_, i) =>
                        i < rating ? (
                            <Star key={i} size={16} color="#FACC15" fill="#FACC15"/>
                        ) : (
                            <Star key={i} fill="none" size={16} color="#d1d5db"/>
                        )
                    )}
                </div>

                <div className="product-footer">
                    <p className="product-price">${product.price}</p>
                    <button className="cart-button" onClick={() => handleAddToBasket(product.id)}>
                        <ShoppingCart size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
