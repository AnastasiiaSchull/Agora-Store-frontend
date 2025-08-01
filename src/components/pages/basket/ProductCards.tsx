"use client"
import Image from "next/image";
import "@/styles/basket.css";
import {JSX, useEffect, useState} from "react";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import {useTranslations} from "next-intl";
import {usePathname, useRouter} from "next/navigation";
import {ProductForBasket} from "@/types/account";

interface Props {
    products: ProductForBasket[];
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

    } else {
        Swal.fire({
            title: `${t("The product is already out of basket")}`,
            icon: 'info',
            confirmButtonText: 'OK'
        });
        return;
    }
    console.log(basketList);
    Cookies.set("basket", JSON.stringify(basketList), {expires: 7, path: '/'});

    Swal.fire({
        title: `${t("Deleted from basket!")}`,
        icon: 'success',
        confirmButtonText: 'OK'
    });

}

function ProductCards({products}: Props) {
    const router = useRouter();
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const [subtotal, setSubtotal] = useState(0); // sum
    const [productList, setProductList] = useState(products); //list of products from props by IDs
    const [quantities, setQuantities] = useState<{ [id: number]: number }>({}); // dictionary  of selected products, key value
    const [selectedProductsDeliveryOption, setSelectedProductsDeliveryOption] = useState<{
        productId: number,
        price: number,
        deliveryOptionId: number,
        quantity: number,
        deliveryPrice: number
    }[]>([]); //array of selected products together with other information resource
    const t = useTranslations("Basket");

    useEffect(() => { //update total amount
        let total = 0;
        productList.forEach((item) => { //im checking every item in basket, has client selected products
            if (selectedProductsDeliveryOption.some(selected => selected.productId === item.id)) {
                // im comparing id from all products in a basket and id of selected products
                const quantity = quantities[item.id] ?? 1;
                // than i checking quantity from dictionary by id
                if (item.discountedPrice != null) // if there is discounted price i use it
                    total += item.discountedPrice * quantity;
                else
                    total += item.price * quantity;

                selectedProductsDeliveryOption.forEach(item => {
                    total += item.deliveryPrice; // here i additioning delivery prices
                })

            }
        });
        setSubtotal(total);

    }, [quantities, selectedProductsDeliveryOption]);
    useEffect(() => { // here i updating collection selectedProductsDeliveryOption, adding quantities
        productList.forEach((item) => {
            if (selectedProductsDeliveryOption.some(selected => selected.productId === item.id)) {
                const quantity = quantities[item.id] ?? 1;
                selectedProductsDeliveryOption.forEach(selectedItem => {
                    if (selectedItem.productId == item.id) {
                        setSelectedProductsDeliveryOption(prev => {
                            return prev.map(selectedItem => {
                                if (selectedItem.productId === item.id) {
                                    return {
                                        ...selectedItem,
                                        quantity: quantity
                                    };
                                }
                                return selectedItem;
                            });
                        });

                    }
                })
            }
        });

    }, [quantities]);
    useEffect(() => { // after updating subtotal, i should update  session storage with fresh data
        const rawTotal = sessionStorage.getItem("total");
        let deliveriesPrice = 0;
        selectedProductsDeliveryOption.forEach((item) => {
            deliveriesPrice += item.deliveryPrice;
        })
        if (rawTotal) {
            let totalFromSession = JSON.parse(rawTotal);
            totalFromSession.total = subtotal;
            totalFromSession.deliveriesPrice = deliveriesPrice;
            sessionStorage.setItem("total", JSON.stringify(totalFromSession));
        } else {
            let total = {
                deliveriesPrice: deliveriesPrice,
                total: subtotal,
            };
            sessionStorage.setItem("total", JSON.stringify(total));
        }

    }, [subtotal]);

    const handleDelete = (id: number) => {
        SetCookie(id, t);
        const updatedList = productList.filter(item => item.id !== id);
        setProductList(updatedList);
    };
    const handleCopy = (productName: string) => {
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

    const handleSelectedDelivery = (
        deliveryOptionIdAndPrice: string,
        productId: number,
        price: number,
    ) => {
        if (deliveryOptionIdAndPrice == "0")
            return;
        const [deliveryOptionId, deliveryOptionPrice] = deliveryOptionIdAndPrice.split("&");
        const numberPrice: number = Number(deliveryOptionPrice);
        const numberDeliveryOptionId: number = Number(deliveryOptionId);
        const quantity = quantities[productId] || 1;


        setSubtotal(prev => {
            const existingItem = selectedProductsDeliveryOption.find(
                item => item.productId === productId
            );
            const oldDeliveryPrice = existingItem?.deliveryPrice || 0;
            return prev - oldDeliveryPrice + numberPrice;
        });


        setSelectedProductsDeliveryOption(prev => {
            const index = prev.findIndex(item => item.productId === productId);
            const newItem = {
                productId,
                price,
                deliveryOptionId: numberDeliveryOptionId,
                quantity,
                deliveryPrice: numberPrice,
            };

            if (index === -1) {
                return [...prev, newItem];
            } else {
                const newArray = [...prev];
                newArray[index] = newItem;
                return newArray;
            }
        });
    };

    const handleSelectedProducts = (productId: number, price: number) => {

        const selectedProductAndDeliveryOption = {
            productId: productId,
            deliveryOptionId: 0,
            quantity: 0,
            deliveryPrice: 0,
            price: price
        };

        setSelectedProductsDeliveryOption(prev => {
            const current = prev || [];

            const isSelected = current.some(item => item.productId === productId);

            if (isSelected) {
                return current.filter(item => item.productId !== productId);
            } else {
                return [...current, selectedProductAndDeliveryOption];
            }
        });


    };

    const handleCheckout = () => {
        const hasMissingDelivery = selectedProductsDeliveryOption.some(item =>
            item.deliveryOptionId == 0 || item.deliveryOptionId == null
        );
        console.log(hasMissingDelivery);

        if (hasMissingDelivery) {
            Swal.fire({
                title: `Add delivery options to all selected products`,
                icon: "info",
                confirmButtonText: "OK",
            });
            return;
        }

        sessionStorage.setItem("checkoutProducts", JSON.stringify(selectedProductsDeliveryOption));
        router.push(`/${currentLocale}/checkout/address`);
    };


    return (
        <div className={"products-container"}>
            {productList.map((item, index) => (

                <div key={index}>
                    <div className={"product-card"}>
                        <input type={"checkbox"} style={{width: "20px", height: "20px"}}
                               onChange={(e) => handleSelectedProducts(item.id, item.discountedPrice ?? item.price)}
                               checked={selectedProductsDeliveryOption.some(option => option.productId === item.id)}/>
                        <Image key={item.id || index} src={item.imagePath} alt={item.imagePath} width={120} height={120}
                               className={"image"}/>
                        <div className="basket-product-info">
                            <div className="info-left">
                                <p className="name-of-product">{item.name}</p>
                                <p style={{marginBottom: "17px"}}>In stock</p>
                                <div className="quantity-counter">
                                    <button className="decrement" onClick={() => decrement(item.id)}>-</button>
                                    <span className="count">{quantities[item.id] || 1}</span>
                                    <button className="increment" onClick={() => increment(item.id)}>+</button>
                                </div>

                            </div>

                            <div className="info-right">
                                {item.discountedPrice ? (
                                    <p className="price">
                                        <span className="old-price">${item.price.toFixed(2)}</span>{" "}
                                        <span style={{color: "red"}}>${item.discountedPrice.toFixed(2)}</span>
                                    </p>
                                ) : (
                                    <p className="price">${item.price.toFixed(2)}</p>
                                )}

                                <div className="actions">
                                    <button className={"btn"}
                                            onClick={() => handleDelete(item.id)}>{t("Delete")}</button>
                                    <button className={"btn"}
                                            onClick={() => handleCopy(item.name)}>{t("Share")}</button>

                                </div>
                            </div>
                        </div>

                    </div>

                    <div>
                        {(() => {
                            const options: JSX.Element[] = [];
                            item.deliveryOptions.forEach((deliveryOption, i) => {
                                options.push(
                                    <option key={i} value={`${deliveryOption.id}&${deliveryOption.price.toFixed(2)}`}>
                                        {deliveryOption.type} ${deliveryOption.price.toFixed(2)}
                                    </option>
                                );
                            });

                            return (
                                <div className="delivery-option">
                                    <strong>Delivery Option: </strong>
                                    <select
                                        onChange={(e) => handleSelectedDelivery(e.target.value, item.id, item.discountedPrice.toFixed(2) ?? item.price.toFixed(2))}>
                                        <option value={0}>Select delivery option</option>
                                        {options}
                                    </select>
                                </div>
                            );
                        })()}


                    </div>
                </div>


            ))}
            <div className={"subtotal-container"}>
                <p style={{fontSize: "20px", fontWeight: "400", margin: "30px 30px 30px auto"}}>{t("Subtotal:")}
                    <strong>${subtotal.toFixed(2)}</strong></p>
            </div>
            <div style={{display: "flex", justifyContent: "space-between"}}>
                <button className={"submit-btn btn"} onClick={handleCheckout}>{t("PROCEED TO CHECKOUT")}</button>
            </div>


        </div>
    );
}

export default ProductCards;