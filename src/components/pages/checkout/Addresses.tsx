"use client"
import {UserInfo} from "@/services/user";
import {useEffect, useState} from "react";
import {Address} from "@/types/account";
import "@/styles/checkout.css";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

interface Props {
    addressesProps: Address[];
    user: UserInfo;
}

function Addresses({addressesProps, user}: Props) {
    const params = useParams();
    const locale = params.locale as string;
    const router = useRouter();
    const t = useTranslations("Checkout");
    const [selectedAddress, setSelectedAddress] = useState<number>();
    const [addresses, setAddresses] = useState<Address[]>();
    const handleSelectAddress = (id: number)=> {
        setSelectedAddress(id);
    };
    useEffect(() => {
        if(selectedAddress)
            sessionStorage.setItem("selectedAddress", selectedAddress.toString());
    }, [selectedAddress]);
    useEffect(() => {
        if(addressesProps !== undefined)
            setAddresses(addressesProps);
    }, []);
    
    const handleClick = () => {
        router.push(`/${locale}/account/addresses/add`);
    };
    if (!addresses || addresses.length === 0) {
        return (
            <div>
                <h3>{t("noAddressTitle")}</h3>
                <p>{t("noAddressDescription")}</p>
                <button className="btn" onClick={handleClick}>{t("addNewAddress")}</button>
            </div>
        );
    }
    return (
        <div>
            {addresses?.map((address,index) => (
                <div className="address-block" key={index}>
                    <input type="checkbox" onChange={(e) => handleSelectAddress(address.id)}
                    checked={selectedAddress === address.id}/>
                    <div className="address-info">
                        <p><strong>{user.name} {user.surname}</strong></p>
                        <p>{address.building} {address.street}, {address.city}, {address.countryName}</p>
                        <p><strong>Phone Number:</strong> {user.phoneNumber}</p>
                    </div>
                </div>
            ))}

        </div>
    );
}

export default Addresses;