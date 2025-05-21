"use client";

import { useEffect, useState } from "react";
import "@/styles/add-address.css";
import SubmitButton from "@/components/ui/SubmitButton";
import { useRouter } from "next/navigation";

export default function AddAddress() {
    const [countries, setCountries] = useState([]);
    const [formData, setFormData] = useState({
        userId: 0,
        countryId: "",
        city: "",
        postalCode: "",
        street: "",
        building: "",
        appartement: ""
    });
    const router = useRouter();

    useEffect(() => {
        const storedUserId = localStorage.getItem("userId");
        if (storedUserId) {
            setFormData(prev => ({ ...prev, userId: parseInt(storedUserId, 10) }));
        }

        const fetchCountries = async () => {
            try {
                const res = await fetch("http://localhost:5193/api/countries");
                const data = await res.json();
                setCountries(data);
            } catch (error) {
                console.error("Error fetching countries:", error);
            }
        };

        fetchCountries();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:5193/api/addresses/create-address", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                router.push("/en/account/addresses");
            } else {
                const errorData = await res.json();
                alert("Error: " + errorData.message);
            }
        } catch (error) {
            console.error("Error adding address:", error);
            alert("Something went wrong. Try again.");
        }
    };

    return (
        <form className="container" onSubmit={handleSubmit}>
            <h1 style={{ marginTop: "200px", marginBottom: "15px" }}>ADD ADDRESS</h1>

            <select name="countryId" value={formData.countryId} onChange={handleChange} required>
                <option value="">Select country</option>
                {countries.map((country: any) => (
                    <option key={country.id} value={country.id}>
                        {country.name}
                    </option>
                ))}
            </select>

            <input style={{ marginTop: "15px" }} type="text" placeholder="City" name="city" value={formData.city} onChange={handleChange} required />
            <input style={{ marginTop: "15px" }} type="text" placeholder="Postal code" name="postalCode" value={formData.postalCode} onChange={handleChange} required />
            <input style={{ marginTop: "15px" }} type="text" placeholder="Street" name="street" value={formData.street} onChange={handleChange} required />
            <input style={{ marginTop: "15px" }} type="text" placeholder="Building" name="building" value={formData.building} onChange={handleChange} required />
            <input style={{ marginTop: "15px" }} type="text" placeholder="Appartement" name="appartement" value={formData.appartement} onChange={handleChange} required />

            <div className="btn-container">
                <SubmitButton />
            </div>
        </form>
    );
}
