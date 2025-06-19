'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import {Shipping} from "@/types/seller-profile";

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
            const response = await fetch('http://localhost:5193/api/Shipping/create-shipping', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderItemId, trackingNumber, id}),
            });
            console.log(response);
            if (!response.ok) throw new Error('Failed to send shipment');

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
