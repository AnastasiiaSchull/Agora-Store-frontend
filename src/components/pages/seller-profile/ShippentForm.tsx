'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import {Shipping} from "@/types/seller-profile";
import api from "@/utils/axios";

interface Props {
    orderItemId: number;
    shippingDTO: Shipping;
}

export default function ShippmentForm({ orderItemId, shippingDTO }: Props) {
    const router = useRouter();
    const [trackingNumber, setTrackingNumber] = useState('');
    const [shipDate, setShipDate] = useState('');

    useEffect(() => {
        if (shippingDTO.trackingNumber) {
            setTrackingNumber(shippingDTO.trackingNumber);
        }

    }, [shippingDTO]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const id =  shippingDTO.id;
        try {
            const response = await api.post('/api/Shipping/create-shipping',{ orderItemId, trackingNumber, id}, {
                headers: { 'Content-Type': 'application/json' }
            });

             router.refresh();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', padding: '27px 30px 40px 30px', gap: '25px' }}
        >
            <div>
                <strong>Ship Date: </strong>
                <input
                    type="date"
                    name="shipDate"
                    value={shipDate}
                    onChange={(e) => setShipDate(e.target.value)}
                    required
                    disabled={!!shippingDTO.trackingNumber}
                />
            </div>

            <select name="shippingService" >
                <option value="DHL">DHL</option>
            </select>

            <input
                type="text"
                name="trackingNumber"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Tracking number"
                className="input-text"
                required
                disabled={!!shippingDTO.trackingNumber}
            />

            {!shippingDTO.trackingNumber && (
                <input type="submit" value="Buy Shipment" className="submit-btn" />
            )}
        </form>
    );
}
