"use client"

import "@/styles/checkout.css";
import {ProductForCheckout} from "@/types/account";
import Image from "next/image";
import {useTranslations} from "next-intl";


interface Props {
    products: ProductForCheckout[];
}

function ProductItemsToBuy({products}: Props) {
    const t = useTranslations("Checkout");
    return (
        <div className="selected-items">
            {products.map((product: ProductForCheckout, index) => (
                <div key={product.id} className="selected-item">
                    <Image
                        src={product.imagePath}
                        alt={product.imagePath}
                        width={120}
                        height={120}
                        className="checkout-product-image"
                    />
                    <div className="product-details">
                        <p className="product-title">{product.name}</p>
                        <p>Quantity: {product.quantity}</p>
                        <p>
                            {t("Sold by")}: <strong>{product.storeName}</strong>
                        </p>
                        <div className="delivery-info">
                            <p className="choose-delivery">{t("Chosen delivery option")}</p>
                            <p>{product.deliveryOption.type} ({t("Estimated Days")}: {product.deliveryOption.estimatedDays})</p>
                        </div>
                    </div>
                </div>
            ))}


        </div>

    );
}

export default ProductItemsToBuy;