"use client";

import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import SubmitButton from "@/components/ui/SubmitButton";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import Swal from "sweetalert2";
import "@/styles/profile.css";
import "@/styles/menu-profile.css";
import "@/styles/add-product.css";

interface AddProductPageProps {
  storeId: number;
}

export default function AddProductPage({ storeId }: AddProductPageProps) {
  const locale = useTranslations("AdminBusiness");
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
  const [subcategories, setSubcategories] = useState<{ id: number; name: string }[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);

  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    brandId: "",
    categoryId: "",
    subcategoryId: "",
    price: "",
    stockQuantity: "",
    files: [] as File[]
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [brandsRes, categoriesRes, subcategoriesRes] = await Promise.all([
          fetch("http://localhost:5193/api/brands"),
          fetch("http://localhost:5193/api/categories"),
          fetch("http://localhost:5193/api/subcategories")
        ]);
        setBrands(await brandsRes.json());
        setCategories(await categoriesRes.json());
        setSubcategories(await subcategoriesRes.json());
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const previews = selectedFiles.map((file) => URL.createObjectURL(file));
    setImagePreviews(previews);
    return () => previews.forEach((url) => URL.revokeObjectURL(url));
  }, [selectedFiles]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const selected = Array.from(files);
      setSelectedFiles(selected);
      setFormData(prev => ({ ...prev, files: selected }));
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith("image/"));
    const updatedFiles = [...selectedFiles, ...droppedFiles];
    setSelectedFiles(updatedFiles);
    setFormData(prev => ({ ...prev, files: updatedFiles }));
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeImage = (index: number) => {
    const updated = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updated);
    setFormData(prev => ({ ...prev, files: updated }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const data = new FormData();
      data.append("Name", formData.productName.trim());
      data.append("Description", formData.description.trim());
      data.append("BrandId", String(formData.brandId));
      data.append("CategoryId", String(formData.categoryId));
      data.append("SubcategoryId", String(formData.subcategoryId));
      data.append("Price", String(formData.price));
      data.append("StockQuantity", String(formData.stockQuantity));
      data.append("StoreId", String(storeId));

      selectedFiles.forEach(file => data.append("Images", file));

      const res = await fetch("http://localhost:5193/api/products", {
        method: "POST",
        body: data,
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to add product");
      }

      await Swal.fire({
        title: locale("productAddedSuccess"),
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });

      setFormData({
        productName: "",
        description: "",
        brandId: "",
        categoryId: "",
        subcategoryId: "",
        price: "",
        stockQuantity: "",
        files: []
      });
      setSelectedFiles([]);
      setImagePreviews([]);

      router.push(`/${currentLocale}/seller-profile/stores/${storeId}/products`);
    } catch (err: any) {
      console.error("Submit error:", err);
      await Swal.fire({
        title: locale("storeAddFailed"),
        text: err.message,
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="main-div">
      <div className="left-section">
        <StoreProfile storeId={storeId} />
      </div>
      <div className="right-section">
        <div className="page-title-addstore">{locale("addProduct")}</div>
        <form className="add-product-form" onSubmit={handleSubmit}>
          <div className="form-columns">
            <div className="left-column">
              <div
                className={`dropzone ${isDragOver ? "drag-over" : ""}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className={`image-preview-container ${imagePreviews.length > 0 ? "has-images" : ""}`}>
                  {imagePreviews.length === 0 ? (
                    <label htmlFor="files" className="upload-label">
                      <span style={{ color: "#0000EE" }}>{locale("clickToUpload")}</span>
                      <span style={{ color: "#000" }}>&nbsp;{locale("dragAndDrop")}</span>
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
                    imagePreviews.map((src, index) => (
                      <div key={index} className="preview-wrapper">
                        <img src={src} alt={`preview-${index}`} className="image-preview" />
                        <button type="button" className="delete-button" onClick={() => removeImage(index)}>×</button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="block-title">{locale("productInformation")}</div>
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
              <select name="brandId" value={formData.brandId} required onChange={handleChange}>
                <option value="">{locale("brand")}</option>
                {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
              <select name="categoryId" value={formData.categoryId} required onChange={handleChange}>
                <option value="">{locale("category")}</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select name="subcategoryId" value={formData.subcategoryId} required onChange={handleChange}>
                <option value="">{locale("subcategory")}</option>
                {subcategories.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>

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
              <SubmitButton isLoading={isSubmitting} color="white" />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
