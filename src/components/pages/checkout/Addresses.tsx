"use client"
import {UserInfo} from "@/services/user";
import {useState} from "react";

interface Props {
    addresses: AddressWithUser[];
    user: UserInfo;
}

function Addresses({addresses, user}: Props) {
    const [selectedAddress, setSelectedAddress] = useState<number>();
    const handleSelectAddress = (id: number)=> {
        setSelectedAddress(id);
    };
    return (
        <div>
            {addresses.map((addresse,index) => (
                <div className="address-block" key={index}>
                    <input type="checkbox" onChange={(e) => handleSelectAddress(addresse.id)}
                    checked={selectedAddress === addresse.id}/>
                    <div className="address-info">
                        <p><strong>{user.name} {user.surname}</strong></p>
                        <p>{addresse.building} {addresse.street}, {addresse.city}, {addresse.countryName}</p>
                        <p><strong>Phone Number:</strong> {user.phoneNumber}</p>
                    </div>
                </div>

            ))}

        </div>
    );
}

export default Addresses;