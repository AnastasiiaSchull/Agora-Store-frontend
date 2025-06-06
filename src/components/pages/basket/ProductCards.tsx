"use client"
import Image from "next/image";
import "@/styles/basket.css";
import {useEffect, useState} from "react";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import { useTranslations } from "next-intl";

interface Props {
    products: Product[];
}

function SetCookie(productId: number, t: (key: string) => string) {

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
    if (basketList.includes(productId)) {
        const index = basketList.indexOf(productId);
        if (index > -1) {
            basketList.splice(index, 1);
        }

    }
    else  {
        Swal.fire({
            title: `${t("The product is already out of basket")}`,
            icon: 'info',
            confirmButtonText: 'OK'
        });
        return;
    }
    console.log(basketList);
    Cookies.set("basket", JSON.stringify(basketList), { expires: 7, path: '/' });

    Swal.fire({
        title: `${t("Deleted from basket!")}`,
        icon: 'success',
        confirmButtonText: 'OK'
    });

}

function ProductCards({products}: Props) {
    const [subtotal, setSubtotal] = useState(0);
    const [productList, setProductList] = useState(products);
    const [quantities, setQuantities] = useState<{ [id: number]: number }>({});
    const t = useTranslations("Basket");

    useEffect(() => {
        setProductList(products);
    }, []);

    useEffect(() => {
        let total = 0;
        productList.forEach(function (item){
            total += item.price;
        });
        setSubtotal(total);
    }, [productList]);

    useEffect(() => {
        let total = 0;
        productList.forEach(function (item){
            if(quantities[item.id] !== undefined)
                total += item.price * quantities[item.id];
            else
                total += item.price;
        });
        setSubtotal(total);
    }, [quantities]);

    const handleDelete = (id: number) => {
        SetCookie(id, t);
        const updatedList = productList.filter(item => item.id !== id);
        setProductList(updatedList);
    };
    const handleCopy = (productName:string) => {
        //replace with link on product
        navigator.clipboard.writeText(productName)
            .then(() => {
                const Toast = Swal.mixin({
                    toast: true,
                    position: "bottom-end",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                    didOpen: (toast) => {
                        toast.onmouseenter = Swal.stopTimer;
                        toast.onmouseleave = Swal.resumeTimer;
                    }
                });
                Toast.fire({
                    icon: "success",
                    title: `${("Copied!")}`,
                });
            })
            .catch((err) => {
                console.error("Failed to copy: ", err);
            });
    };
    const increment = (id: number) => {
        setQuantities(prev => ({
            ...prev,
            [id]: (prev[id] || 1) + 1,
        }));
    };
    const decrement = (id: number) => {
        setQuantities(prev => ({
            ...prev,
            [id]: Math.max((prev[id] || 1) - 1, 1), // не меньше 1
        }));
    };


    return (
        <div className={"products-container"}>
            {productList.map((item, index) => (

                <div className={"product-card"} key={index}>
                    <input type={"checkbox"} style={{width: "20px", height: "20px"}}/>
                    <Image key={item.id || index} src={item.imagePath} alt={item.imagePath} width={120} height={120}
                           className={"image"}/>
                    <div className="product-info">
                        <div className="info-left">
                            <p className="name-of-product">{item.name}</p>
                            <p style={{marginBottom: "17px"}}>In stock</p>
                            <div className="quantity-counter">
                                <button className="decrement" onClick={() => decrement(item.id)}>-</button>
                                <span className="count">{quantities[item.id] || 1}</span>
                                <button className="increment"  onClick={() => increment(item.id)}>+</button>
                            </div>

                        </div>

                        <div className="info-right">
                            <p className="price">${item.price}</p>
                            <div className="actions">
                                <button className={"btn"}  onClick={() => handleDelete(item.id)}>{t("Delete")}</button>
                                <button className={"btn"} onClick={() => handleCopy(item.name)} >{t("Share")}</button>

                            </div>
                        </div>


                    </div>
                </div>
            ))}
            <div className={"subtotal-container"}>
                <p style={{fontSize: "20px", fontWeight: "400",  margin: "30px 30px 30px auto"}}>{t("Subtotal:")} <strong>${subtotal}</strong></p>
            </div>
            <div style={{display: "flex", justifyContent: "space-between"}}>
                <button className={"submit-btn btn"}>{t("PROCEED TO CHECKOUT")}</button>
            </div>


        </div>
    );
}

export default ProductCards;