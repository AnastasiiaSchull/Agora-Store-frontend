"use client"

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import { ShoppingCart, Star, StarOff } from "lucide-react";
import type { Product } from "@/types/product";
import "@/styles/product-grid.css";

export function ProductCard({ product }: { product: Product }) {
   console.log("image path", product.imagePath);
   const rating = Math.round(product.rating); 
   const locale = useLocale();
   
  return (
     <Link href={`/${locale}/products/${product.id}`}>
    <div className="product-card">
      <div className="product-image">
        {product.imagePath ? (
          <Image
            src={product.imagePath}         
            alt={product.name}
            width={225}
            height={225}
            style={{ objectFit: "contain" }}          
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
              <Star key={i} size={16} color="#FACC15" fill="#FACC15" />
            ) : (
              <Star key={i} fill="none" size={16} color="#d1d5db" />
            )
          )}
        </div>

        <div className="product-footer">
          <p className="product-price">${product.price}</p>
          <button className="cart-button">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
    </Link>
  );
}
