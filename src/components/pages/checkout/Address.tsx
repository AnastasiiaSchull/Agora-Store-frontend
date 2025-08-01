"use client"
import {UserInfo} from "@/services/user";
import {useEffect, useState} from "react";
import {Address} from "@/types/account";
import api from "@/utils/axios"; 

interface Props{
    user: UserInfo;
}


function AddressComponent({ user}: Props) {
    const [address, setAddress] = useState<Address>();

    useEffect(() => {
        const fetchAddress = async (addressId:string):Promise<Address | undefined>  => {
            try {
                const res = await api.get(`/api/addresses/${addressId}`);
                if (res.status == 200) {
                    const addressData = await res.data;
                    return addressData;
                } else {
                    console.error("Failed to fetch address data.");
                    return undefined;
                }
            } catch (error) {
                console.error("Error fetching address:", error);
            }
        };

        const getAddress = async () => {
            const addressId = sessionStorage.getItem("selectedAddress") ?? "";
            if (addressId !== "") {
                const fetched = await fetchAddress(addressId);
                if (fetched !== undefined) {
                    setAddress(fetched);
                }
            }
        };

        getAddress();
    }, []);
    return(
        <div>
            <div className="address-block">
                <div className="address-info">
                    <p><strong>{user.name} {user.surname}</strong></p>
                    <p>{address?.building} {address?.street}, {address?.city}, {address?.countryName}</p>
                    <p><strong>Phone Number:</strong> {user.phoneNumber}</p>
                </div>
            </div>
        </div>
    );
}
export default AddressComponent;