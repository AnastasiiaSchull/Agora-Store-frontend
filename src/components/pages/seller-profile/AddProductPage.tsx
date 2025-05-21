"use client";

import StoreProfile from "@/components/pages/seller-profile/StoreProfile";
import SubmitButton from "@/components/ui/SubmitButton";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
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

  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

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

    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedFiles]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const selected = Array.from(files);
      setSelectedFiles(selected);
      setFormData(prev => ({
        ...prev,
        files: selected
      }));
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const droppedFiles = Array.from(e.dataTransfer.files).filter(file =>
      file.type.startsWith("image/")
    );
    const updatedFiles = [...selectedFiles, ...droppedFiles];
    setSelectedFiles(updatedFiles);
    setFormData(prev => ({
      ...prev,
      files: updatedFiles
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

  const removeImage = (indexToRemove: number) => {
    const updatedFiles = selectedFiles.filter((_, i) => i !== indexToRemove);
    setSelectedFiles(updatedFiles);
    setFormData(prev => ({
      ...prev,
      files: updatedFiles
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");
    setIsSubmitting(true);

    try {
      const submissionData = new FormData();
      submissionData.append("Name", formData.productName.trim());
      submissionData.append("Description", formData.description.trim());
      submissionData.append("BrandId", String(parseInt(formData.brandId)));
      submissionData.append("CategoryId", String(parseInt(formData.categoryId)));
      submissionData.append("SubcategoryId", String(parseInt(formData.subcategoryId)));
      submissionData.append("Price", String(parseFloat(formData.price)));
      submissionData.append("StockQuantity", String(parseInt(formData.stockQuantity)));
      submissionData.append("StoreId", String(storeId));

      selectedFiles.forEach((file) => {
        submissionData.append("Images", file);
      });

      const response = await fetch("http://localhost:5193/api/products", {
        method: "POST",
        body: submissionData
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Server response:", errorText);
        throw new Error("Failed to submit product");
      }

      setSubmitSuccess(locale("productAddedSuccess"));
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
      setTimeout(() => {
        router.push(`/${currentLocale}/seller-profile/stores/${storeId}/products`);
      }, 2000);
    } catch (error: any) {
      console.error("Error submitting form:", error);
      setSubmitError(locale("storeAddFailed") + ": " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="main-div">
        <div className="left-section">
          <StoreProfile storeId={Number(storeId)} />
        </div>
        <div className="right-section">
          <div className="page-title-addstore">{locale("addProduct")}</div>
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
                  <div className={`image-preview-container ${imagePreviews.length > 0 ? "has-images" : ""}`}>
                    {imagePreviews.length === 0 ? (
                      <label htmlFor="files" className="upload-label">
                        <span style={{ color: '#0000EE' }}>{locale("clickToUpload")}</span>
                        <span style={{ color: '#000' }}>&nbsp;{locale("dragAndDrop")}</span>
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
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>{brand.name}</option>
                  ))}
                </select>

                <select name="categoryId" value={formData.categoryId} required onChange={handleChange}>
                  <option value="">{locale("category")}</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>

                <select name="subcategoryId" value={formData.subcategoryId} required onChange={handleChange}>
                  <option value="">{locale("subcategory")}</option>
                  {subcategories.map((subcategory) => (
                    <option key={subcategory.id} value={subcategory.id}>{subcategory.name}</option>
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
                {submitError && <p className="error-text">{submitError}</p>}
                {submitSuccess && <p className="success-text">{submitSuccess}</p>}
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
