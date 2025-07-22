"use client";

import { useEffect, useState } from "react";
import "@/styles/update-address.css";
import SubmitButton from "@/components/ui/SubmitButton";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

type UpdateAddressPageProps = {
    addressId: number;
};

export default function UpdateAddress({ addressId }: UpdateAddressPageProps) {
    const router = useRouter();

    const [countries, setCountries] = useState([]);
    const [formData, setFormData] = useState({
        id: 0,
        userId: 0,
        countryId: "",
        city: "",
        postalCode: "",
        street: "",
        building: "",
        appartement: ""
    });
    const t = useTranslations("AddAddress");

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

    useEffect(() => {
        if (!addressId) {
            console.warn("No address ID found in URL");
            return;
        }

        const fetchAddress = async () => {
            try {
                const res = await fetch(`http://localhost:5193/api/addresses/${addressId}`);
                if (res.ok) {
                    const addressData = await res.json();
                    setFormData(addressData);
                } else {
                    console.error("Failed to fetch address data.");
                }
            } catch (error) {
                console.error("Error fetching address:", error);
            }
        };

        fetchAddress();
    }, [addressId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!addressId) {
            alert("Address ID is not loaded.");
            return;
        }

        try {
            const res = await fetch(`http://localhost:5193/api/addresses/update-address/${addressId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ ...formData, id: addressId }),
            });

            if (res.ok) {
                router.push("/en/account/addresses");
            } else {
                const errorData = await res.json();
                alert("Error: " + errorData.message);
            }
        } catch (error) {
            console.error("Error updating address:", error);
            alert(t("somethingWrong"));
        }
    };

    return (
        <form className="container" onSubmit={handleSubmit}>
            <h1 style={{ marginTop: "200px", marginBottom: "15px" }}>{t("updateTitle")}</h1>

            <select name="countryId" value={formData.countryId} onChange={handleChange} required>
                <option value="">{t("selectCountry")}</option>
                {countries.map((country: any) => (
                    <option key={country.id} value={country.id}>
                        {country.name}
                    </option>
                ))}
            </select>

            <input style={{ marginTop: "15px" }} type="text" placeholder={t("city")} name="city" value={formData.city} onChange={handleChange} required />
            <input style={{ marginTop: "15px" }} type="text" placeholder={t("postalCode")} name="postalCode" value={formData.postalCode} onChange={handleChange} required />
            <input style={{ marginTop: "15px" }} type="text" placeholder={t("street")} name="street" value={formData.street} onChange={handleChange} required />
            <input style={{ marginTop: "15px" }} type="text" placeholder={t("building")} name="building" value={formData.building} onChange={handleChange} required />
            <input style={{ marginTop: "15px" }} type="text" placeholder={t("appartement")} name="appartement" value={formData.appartement} onChange={handleChange} required />

            <div className="btn-container">
                <SubmitButton />
            </div>
        </form>
    );
}
