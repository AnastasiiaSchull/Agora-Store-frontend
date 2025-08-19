"use client";

import SubmitButton from "@/components/ui/SubmitButton";
import React, {useEffect, useState} from "react";
import {useTranslations} from "next-intl";
import {Category} from "@/types/admin-profile";
import {Subcategory} from "@/types/subcategory";
import "@/styles/admin-profile-subcategory.css";
import api from "@/utils/axios";


type Props = {
    categories: Category[];
    subcategory: Subcategory | null;
};

function SubcategoryForm({categories, subcategory}: Props) {
    const locale = useTranslations("AdminPanel");
    const [formData, setFormData] = useState({
        id: 0,
        categoryId: "",
        name: "",
    });
    const [subcategoryState, setSubcategoryState] = useState<Subcategory | null>(
        null
    );
    const [submitError, setSubmitError] = useState("");
    const [submitSuccess, setSubmitSuccess] = useState("");

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    useEffect(() => {
        if (subcategory) {
            setFormData({
                id: subcategory.id ?? 0,
                categoryId: subcategory.categoryDTO.id.toString() ?? "",
                name: subcategory.name ?? "",
            });
        } else {
            setFormData({
                id: 0,
                categoryId: "",
                name: "",
            });
        }
    }, [subcategory]);

    useEffect(() => {
        setSubcategoryState(subcategory);
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitError("");
        setSubmitSuccess("");

        try {

            const form = new FormData();
            let response;
            if (formData.id) {
                form.append("id", formData.id.toString());
            }
            if (formData.name != undefined && formData.categoryId != undefined) {
                form.append("name", formData.name);
                form.append("categoryId", formData.categoryId.toString());

                console.log("FormData entries:");
                for (let pair of form.entries()) {
                    console.log(pair[0] + ": " + pair[1]);
                }

                if (subcategoryState !== null) {
                    response = await api.put(`/api/subcategories/${subcategoryState.id}`, form);

                } else {
                    console.log("Subcategory ");
                    response = await api.post(`/api/subcategories/`, form);


                }

                if (response != undefined) {
                    if (response.status !== 200) {
                        const errorText = await response.data;
                        console.error("Server response:", errorText);
                        throw new Error("Failed to submit product");
                    }
                }

                setSubmitSuccess(locale("Successfully created"));
                setFormData({
                    id: 0,
                    name: "",
                    categoryId: "",
                });
                // setSelectedFiles([]);
                // setImagePreviews([]);
                // setTimeout(() => {
                //     router.push(`/${currentLocale}/seller-profile/stores/${params.id}/products`);
                // }, 2000);
            }
        }
        catch
            (error: any)
            {
                console.error("Error submitting form:", error);
                setSubmitError("Error" + ": " + error.message);
            }
        };
        return (
            <>
                <form className={"form"} onSubmit={handleSubmit}>
                    <input type="hidden" name="id" value={formData.id}/>
                    <input
                        type="text"
                        name="name"
                        className="edit-input"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={locale("Name")}
                        required
                    />
                    <select
                        className="select-category"
                        name="categoryId"
                        value={formData.categoryId}
                        required
                        onChange={handleChange}
                    >
                        <option value="">{locale("Select category")}</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    {submitError && <p style={{color: "red"}}>{submitError}</p>}
                    {submitSuccess && <p style={{color: "green"}}>{submitSuccess}</p>}
                    <div style={{marginTop: "20px"}}>
                        <SubmitButton
                            isLoading={false}
                            color="white"
                            className="admin-submit-btn"
                        />
                    </div>
                </form>
            </>
        );
    }

    export default SubcategoryForm;
