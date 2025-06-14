"use client"
import Image from "next/image";
import "@/styles/basket.css";
import {JSX, useEffect, useState} from "react";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import {useTranslations} from "next-intl";
import {usePathname, useRouter} from "next/navigation";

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
    const [subtotal, setSubtotal] = useState(0);
    const [productList, setProductList] = useState(products);
    const [quantities, setQuantities] = useState<{ [id: number]: number }>({});
    const [selectedProductsDeliveryOption, setSelectedProductsDeliveryOption] = useState<{
        productId: number,
        deliveryOptionId: number,
        quantity: number,
        deliveryPrice: number
    }[]>([]);
    const [selectedProducts, setSelectedProducts] = useState<{productId: number, price: number}[]>([]);
    const [total, setTotal] = useState<{
        deliveriesPrice: number,
        total: number
    }>();
    const t = useTranslations("Basket");

    useEffect(() => {
        setProductList(products);
    }, []);

    useEffect(() => { //обновление общей суммы
        let total = 0;
        productList.forEach((item) => {
            if (selectedProducts.some(selected => selected.productId === item.id)) {
                const quantity = quantities[item.id] ?? 1;
                total += item.price * quantity;
            }
        });
        setSubtotal(total);

    }, [quantities, selectedProducts, productList]);

    useEffect(() => {
        selectedProducts?.forEach((productId, iProduct) => {
            selectedProductsDeliveryOption.forEach((item, index) => {


            })
        });

    }, [selectedProducts]);

    useEffect(() => {
        const newSelectedProductsDeliveryOption = selectedProductsDeliveryOption.filter(
            (item) => {
                return selectedProducts?.some(selected => selected.productId === item.productId);
            }
        );
        if (JSON.stringify(newSelectedProductsDeliveryOption) !== JSON.stringify(selectedProductsDeliveryOption)) {
            const timeout = setTimeout(() => {
                setSelectedProductsDeliveryOption(newSelectedProductsDeliveryOption);
            }, 1000);
            return () => clearTimeout(timeout);
        }

    }, [selectedProducts, selectedProductsDeliveryOption,quantities]);

    useEffect(() => {
        console.log("Updated :", selectedProductsDeliveryOption);
    }, [selectedProductsDeliveryOption]);

    useEffect(() => {

        const rawTotal = sessionStorage.getItem("total");
        let deliveriesPrice= 0;
        selectedProductsDeliveryOption.forEach((item) => {
            deliveriesPrice += item.deliveryPrice;
        })
        if (rawTotal ) { //может проверка и не нужна

            let totalFromSession = JSON.parse(rawTotal );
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

    }, [subtotal, selectedProductsDeliveryOption]);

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
        productId: number
    ) => {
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
        // const rawTotal = sessionStorage.getItem("total");
        //
        // if (rawTotal) {
        //     let totalFromSession = JSON.parse(rawTotal);
        //     console.log("NOT NULL");
        //     totalFromSession.deliveriesPrice += numberPrice;
        //     sessionStorage.setItem("total", JSON.stringify(totalFromSession));
        // } else {
        //     console.log("BUT NULL");
        //     let total = {
        //         deliveriesPrice: numberPrice,
        //         total: subtotal,
        //         itemsPrice: subtotal - numberPrice
        //     };
        //     sessionStorage.setItem("total", JSON.stringify(total));
        // }
        //


        // Убедиться, что товар выбран
        if (! selectedProducts?.some(selected => selected.productId === productId)) {
            productList.forEach(item => {
                if(item.id === productId) {
                    handleSelectedProducts(item.id, item.price);
                }
            })

        }
    };

    // const handleSelectedProducts = (productId: number) => {
    //     setSelectedProducts(prev => {
    //         const current = prev || [];
    //         if (current.includes(productId)) {
    //             return current.filter(id => id !== productId);
    //         } else {
    //             return [...current, productId];
    //         }
    //     });
    //
    // }
    // const handleCheckout = () => {
    //     const hasMissingDelivery = selectedProducts.some(productId => {
    //         return !selectedProductsDeliveryOption.some(item => item.productId === productId);
    //     });
    //
    //     if (hasMissingDelivery) {
    //         Swal.fire({
    //             title: `Add delivery options to all selected products`,
    //             icon: "info",
    //             confirmButtonText: "OK",
    //         });
    //         return;
    //     }
    //     sessionStorage.setItem("checkoutProducts", JSON.stringify(selectedProductsDeliveryOption));
    //     router.push(`/${currentLocale}/checkout`);
    //
    // };


    const handleSelectedProducts = (productId: number, price: number) => {
        setSelectedProducts(prev => {
            const current = prev || [];

            // ✅ Ищем по productId, так как теперь каждый элемент — объект
            const isSelected = current.some(item => item.productId === productId);

            if (isSelected) {
                // ✅ Удаляем объект по productId
                return current.filter(item => item.productId !== productId);
            } else {
                // ✅ Добавляем объект с productId и price
                return [...current, { productId, price }];
            }
        });
    };

// ✅ Обновлённый handleCheckout
    const handleCheckout = () => {
        // ✅ Проверка теперь по item.productId, потому что selectedProducts — массив объектов
        const hasMissingDelivery = selectedProducts.some(product =>
            !selectedProductsDeliveryOption.some(option => option.productId === product.productId)
        );

        if (hasMissingDelivery) {
            Swal.fire({
                title: `Add delivery options to all selected products`,
                icon: "info",
                confirmButtonText: "OK",
            });
            return;
        }

        sessionStorage.setItem("checkoutProducts", JSON.stringify(selectedProductsDeliveryOption));
        router.push(`/${currentLocale}/checkout`);
    };


    return (
        <div className={"products-container"}>
            {productList.map((item, index) => (

                <div key={index}>
                    <div className={"product-card"}>
                        <input type={"checkbox"} style={{width: "20px", height: "20px"}}
                               onChange={(e) => handleSelectedProducts(item.id, item.price)}
                               checked={selectedProducts.some(option => option.productId === item.id)}/>
                        <Image key={item.id || index} src={item.imagePath} alt={item.imagePath} width={120} height={120}
                               className={"image"}/>
                        <div className="product-info">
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
                                <p className="price">${item.price}</p>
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
                                    <option key={i} value={`${deliveryOption.id}&${deliveryOption.price}`}>
                                        {deliveryOption.type} ${deliveryOption.price}
                                    </option>
                                );
                            });

                            return (
                                <div className="delivery-option">
                                    <strong>Delivery Option: </strong>
                                    <select onChange={(e) => handleSelectedDelivery(e.target.value, item.id)}>
                                        <option value={""}>Select delivery option</option>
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
                    <strong>${subtotal}</strong></p>
            </div>
            <div style={{display: "flex", justifyContent: "space-between"}}>
                <button className={"submit-btn btn"} onClick={handleCheckout}>{t("PROCEED TO CHECKOUT")}</button>
            </div>


        </div>
    );
}

export default ProductCards;