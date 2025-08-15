"use client";

import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import SubmitButton from "@/components/ui/SubmitButton";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import "@/styles/profile.css";
import "@/styles/menu-profile.css";
import "@/styles/add-product.css";
import "@/styles/globals.css";
import { useRouter, usePathname } from "next/navigation";
import { ProductForSeller } from "@/types/seller-profile";
import api from "@/utils/axios";
import Swal from "sweetalert2";

interface Props {
    params: {
        productId: string;
        id: string;
    };
    product: ProductForSeller;
}
function UpdateProduct({ params, product }: Props) {
    const locale = useTranslations("AdminBusiness");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);
    const [categories, setCategories] = useState<{ id: number; name: string }[]>(
        []
    );
    const [subcategories, setSubcategories] = useState<
        { id: number; name: string }[]
    >([]);
    const [isDragOver, setIsDragOver] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    const price = product.price.toString().replace(".", ",");
    const [formData, setFormData] = useState({
        id: product.id,
        productName: product.name,
        description: product.description,
        brandId: product.brandId,
        categoryId: product.categoryId,
        subcategoryId: product.subcategoryId,
        price: price,
        stockQuantity: product.stockQuantity,
        imagesPath: product.imagesPath,
        files: [] as File[],
    });

    useEffect(() => {
        const previews = selectedFiles.map((file) => URL.createObjectURL(file));
        setImagePreviews(previews);

        return () => {
            previews.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [selectedFiles]);

    useEffect(() => {
        setImagePreviews(product?.imagesUrls);


        const createFilesFromUrls = async () => {
            if (product?.imagesUrls && Array.isArray(product.imagesUrls)) {
                const files: File[] = [];
                for (const url of product.imagesUrls) {
                    try {

                        const imagePath = url.split('/images/')[1];
                        console.log('Attempting to fetch image path:', imagePath);

                        const response = await api.get(`/api/products/image/${encodeURIComponent(imagePath)}`, {
                            responseType: 'blob'
                        });

                        const blob = response.data;
                        const file = new File([blob], `image.jpg`, { type: 'image/jpeg' });
                        files.push(file);
                        console.log('Successfully created file for:', imagePath);
                    } catch (error) {
                        console.error('Error creating file from URL:', error);
                        continue;
                    }
                }
                setSelectedFiles(files);
            }
        };

        createFilesFromUrls();

        const fetchData = async () => {
            try {
                const [brandsRes, categoriesRes, subcategoriesRes] = await Promise.all(
                    [
                        api.get("/api/brands"),
                        api.get("/api/categories"),
                        api.get("/api/subcategories"),
                    ]
                );
                setBrands(brandsRes.data);
                setCategories(categoriesRes.data);
                setSubcategories(subcategoriesRes.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();

    }, [product?.imagesUrls]);

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);

        const droppedFiles = Array.from(e.dataTransfer.files).filter((file) =>
            file.type.startsWith("image/")
        );
        const updatedFiles = [...selectedFiles, ...droppedFiles];
        setSelectedFiles(updatedFiles);
        setFormData((prev) => ({
            ...prev,
            files: updatedFiles,
        }));
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            const selected = Array.from(files);
            setSelectedFiles((prev) => [...prev, ...selected]);
            setFormData((prev) => ({
                ...prev,
                files: selected,
            }));
        }
    };

    const removeImage = (indexToRemove: number) => {
        const updatedFiles = selectedFiles.filter((_, i) => i !== indexToRemove);
        setSelectedFiles(updatedFiles);
        setFormData((prev) => ({
            ...prev,
            files: updatedFiles,
        }));
    };

    const handleChange = (
        e:
            | React.ChangeEvent<HTMLInputElement>
            | React.ChangeEvent<HTMLTextAreaElement>
            | React.ChangeEvent<HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const form = new FormData();
            form.append("id", formData.id.toString());
            form.append("name", formData.productName);
            form.append("description", formData.description);
            form.append("brandId", formData.brandId.toString());
            form.append("categoryId", formData.categoryId.toString());
            form.append("subcategoryId", formData.subcategoryId.toString());
            form.append("price", formData.price.toString());
            form.append("stockQuantity", formData.stockQuantity.toString());
            form.append("imagesPath", formData.imagesPath);

            selectedFiles.forEach((file) => {
                form.append("images", file);
            });

            await api.put(`/api/products/update/${product.id}`, form);

            await Swal.fire({
                title: locale("productEditedSuccess"),
                icon: "success",
                timer: 2000,
                showConfirmButton: false,
            });
            setSelectedFiles([]);
            setImagePreviews([]);
            setTimeout(() => {
                router.push(`/${currentLocale}/seller-profile/stores/${params.id}/products`);
            }, 500);

        } catch (error: any) {
            console.error("Error submitting form:", error);
            await Swal.fire({
                title: locale("productEditFailed"),
                text: error.message,
                icon: "error",
                confirmButtonText: "OK",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <div className="main-div">
                <div className="left-section">
                    <StoreProfile storeId={Number(params.id)} />
                </div>
                <div className="right-section">
                    <div className="page-title-addstore">{locale("editProduct")}</div>
                    <form className="add-product-form" onSubmit={handleSubmit}>
                        <div className="form-columns">
                            {/* Left Column */}
                            <div className="left-column">
                                <div
                                    className={`dropzone ${isDragOver ? "drag-over" : ""}`}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                >
                                    <div
                                        className={`image-preview-container ${imagePreviews?.length > 0 ? "has-images" : ""
                                            }`}
                                    >
                                        {imagePreviews?.length === 0 ? (
                                            <label htmlFor="files" className="upload-label">
                                                <span style={{ color: "#0000EE" }}>
                                                    {locale("clickToUpload")}
                                                </span>
                                                <span style={{ color: "#000" }}>
                                                    &nbsp;{locale("dragAndDrop")}
                                                </span>
                                                <br />
                                                <small>{locale("supports")}</small>
                                                <input
                                                    type="file"
                                                    id="files"
                                                    name="files"
                                                    multiple
                                                    accept="image/png, image/jpeg"
                                                    style={{ display: "none" }}
                                                    onChange={handleFileChange}
                                                />
                                            </label>
                                        ) : (
                                            imagePreviews?.map((src, index) => (
                                                <div key={index} className="preview-wrapper">
                                                    <img
                                                        src={src}
                                                        alt={`preview-${index}`}
                                                        className="image-preview"
                                                    />
                                                    <button
                                                        type="button"
                                                        className="delete-button"
                                                        onClick={() => removeImage(index)}
                                                    >
                                                        ×
                                                    </button>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>

                                <div className="block-title">
                                    {locale("productInformation")}
                                </div>
                                <input
                                    type="text"
                                    placeholder={locale("productName")}
                                    name="productName"
                                    value={formData.productName}
                                    required
                                    onChange={handleChange}
                                />

                                <textarea
                                    name="description"
                                    placeholder={locale("productDescription")}
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={6}
                                    required
                                />

                                <select
                                    name="brandId"
                                    value={formData.brandId}
                                    required
                                    onChange={handleChange}
                                >
                                    <option value="">{locale("brand")}</option>
                                    {brands.map((brand) => (
                                        <option key={brand.id} value={brand.id}>
                                            {brand.name}
                                        </option>
                                    ))}
                                </select>

                                <select
                                    name="categoryId"
                                    value={formData.categoryId}
                                    required
                                    onChange={handleChange}
                                >
                                    <option value="">{locale("category")}</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>

                                <select
                                    name="subcategoryId"
                                    value={formData.subcategoryId}
                                    required
                                    onChange={handleChange}
                                >
                                    <option value="">{locale("subcategory")}</option>
                                    {subcategories.map((subcategory) => (
                                        <option key={subcategory.id} value={subcategory.id}>
                                            {subcategory.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Right Column */}
                            <div className="right-column">
                                <div className="block-title">{locale("priceInformation")}</div>
                                <input
                                    type="text"
                                    placeholder={locale("addPrice")}
                                    name="price"
                                    value={formData.price}
                                    required
                                    onChange={handleChange}
                                />

                                <div className="block-title">{locale("stock")}</div>
                                <input
                                    type="text"
                                    placeholder={locale("stockQuantity")}
                                    name="stockQuantity"
                                    value={formData.stockQuantity}
                                    required
                                    onChange={handleChange}
                                />
                                <br />
                                <div>
                                    <SubmitButton isLoading={isSubmitting} color="white" />
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default UpdateProduct;
