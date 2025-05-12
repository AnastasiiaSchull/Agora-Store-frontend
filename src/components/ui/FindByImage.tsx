'use client'

import {ScanSearch} from "lucide-react";

export default function FindByImage(){

    const handleClick = async () => {

    };
    return (
        <div style={{ display: "flex", alignItems: "center", marginLeft: "20px" }}>
            <ScanSearch color="#555" size={28} style={{ cursor: "pointer" }} onClick={handleClick}/>
        </div>



    );
};