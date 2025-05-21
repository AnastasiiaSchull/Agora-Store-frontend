'use client'

import {ScanSearch} from "lucide-react";

export default function FindByImage(){

    const handleClick = async () => {

    };
    return (
        <div style={{ display: "flex", alignItems: "center", marginLeft: "14px",  marginRight: "4px" }}>
            <ScanSearch color="#555" size={23} style={{ cursor: "pointer" }} onClick={handleClick}/>
        </div>



    );
};