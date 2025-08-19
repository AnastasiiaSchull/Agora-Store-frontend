"use client"
import {UserInfo} from "@/services/user";
import {useEffect, useState} from "react";
import {Address} from "@/types/account";

interface Props {
    addresses: Address[];
    user: UserInfo;
}

function Addresses({addresses, user}: Props) {
    const [selectedAddress, setSelectedAddress] = useState<number>();
    const handleSelectAddress = (id: number)=> {
        setSelectedAddress(id);
    };
    useEffect(() => {
        if(selectedAddress)
            sessionStorage.setItem("selectedAddress", selectedAddress.toString());
    }, [selectedAddress]);
    return (
        <div>
            {addresses.map((address,index) => (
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