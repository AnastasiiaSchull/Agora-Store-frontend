"use client"

import {useState} from "react";
import Image from "next/image";

function AddCardPanel() {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const handleOpen = () => {
        setIsOpen(true);
    }
    return (
        <div>
            <button className="payment-block" onClick={handleOpen}>
                <strong style={{fontSize: "18px"}}>+</strong>
                <Image src="/icons/card.png" alt="Card Icon" width={24} height={24}/>
                <p style={{marginTop: "2px"}}>Add a credit or debit card</p>

            </button>

            {isOpen && (
                <div className={"add-card-container"}>
                    <p>dsd</p>
                </div>
            )}
        </div>

    );
}

export default AddCardPanel;