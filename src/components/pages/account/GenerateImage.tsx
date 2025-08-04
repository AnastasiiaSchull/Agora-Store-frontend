"use client";
import { useEffect, useState } from "react";
import {GiftCard} from "@/types/account";
import {useTranslations} from "next-intl";

type Props = {
    giftCard: GiftCard;
}
export default function GenerateImage({giftCard}: Props) {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const t = useTranslations("GiftCard");

    useEffect(() => {
        const canvas = document.createElement("canvas");
        canvas.width = 500;
        canvas.height = 250;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const background = new Image();
        background.src = "/images/gift-card.jpg";
        background.onload = () => {
            ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#000";
            ctx.font = "24px Arial";

            const texts = ["Your gift card!", `Code: ${giftCard.code}`, `Balance: ${giftCard.balance}`, `Expiration Date: ${giftCard.expirationDate}`];
            texts.forEach((text, index) => {
                const textWidth = ctx.measureText(text).width;
                const x = (canvas.width - textWidth) / 2;
                const y = 50 + index * 50;

                ctx.fillText(text, x, y);
            });

            const url = canvas.toDataURL("image/png");
            setImageUrl(url);
        };

    }, []);

    return (
        <div>
            {imageUrl && (
                <div>
                    <img src={imageUrl} alt="Generated" style={{ border: "1px solid #ccc" }} />
                    <br />
                    <a href={imageUrl} download="giftcard.png">{t("download")}</a>
                </div>
            )}
        </div>
    );
}
