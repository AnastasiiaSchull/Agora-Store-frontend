"use client"

import { Roboto_Condensed } from 'next/font/google';
import {Download, Funnel} from "lucide-react";

const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });
type FiltrationButtonProps = {
    onClick: () => void;
};

function FiltrationButton({ onClick }: FiltrationButtonProps) {
    return(
        <button
            onClick={onClick} className={ `${robotoCondensed.className} filtration-button`}>

            <>
                <Funnel size={22} style={{ marginLeft: 2 }} />

            </>
            FILTERS
        </button>
    );
}
export default FiltrationButton;