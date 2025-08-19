"use client";

import React, { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import SubmitButton from "@/components/ui/SubmitButton";
import { fetchCategories, fetchSubcategories } from "@/services/categories";
import "@/styles/admin-profile-discount.css";
import { fetchBrands } from "@/services/products";
import { fetchDiscountTypes } from "@/services/admin-profile";
import { Discount } from "@/types/admin-profile";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { usePathname } from "next/navigation";
import api from "@/utils/axios";

type DiscountFormProps = {
  discount?: Discount;
};

export default function DiscountForm({ discount }: DiscountFormProps) {
  const t = useTranslations("AdminPanel");
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
  const [categories, setCategories] = useState<{ id: number; name: string }[]>(
    []
  );
  const [subcategories, setSubcategories] = useState<
    { id: number; name: string }[]
  >([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<number[]>(
    []
  );
  const [discountTypes, setDiscountTypes] = useState<
    { key: string; value: number }[]
  >([]);

  const [showCategories, setShowCategories] = useState(false);
  const [showSubcategories, setShowSubcategories] = useState(false);
  const [showBrands, setShowBrands] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<number[]>([]);

  const [formData, setFormData] = useState({
    name: discount?.name ?? "",
    percentage: discount?.percentage?.toString() ?? "",
    startDate: discount?.startDate ?? "",
    endDate: discount?.endDate ?? "",
    type: discount?.type ?? -1,
    allProducts: discount?.allProducts ?? false,
    categoryIds: discount?.categories?.map((c) => c.id) ?? [],
    subcategoryIds: discount?.subcategories?.map((s) => s.id) ?? [],
    brandIds: discount?.brands?.map((b) => b.id) ?? [],
    productIds: discount?.products?.map((p) => p.id) ?? [],
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement;
    const { name, value, type } = target;
    const checked = (target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    
  // должно быть выбрано хотя бы 1 область применения
  const nothingSelected =
    !formData.allProducts &&
    formData.categoryIds.length === 0 &&
    formData.subcategoryIds.length === 0 &&
    formData.brandIds.length === 0;

  if (nothingSelected) {
    await Swal.fire({
      icon: "warning",
      title: t("selectAtLeastOneTarget"),
      text: t("selectTargetDescription"),
      confirmButtonText: "OK",
    });
    return;
  }

    const payload = {
      id: discount?.id,
      ...formData,
      brands: formData.brandIds.map((id) => ({ id })),
      categories: formData.categoryIds.map((id) => ({ id })),
      subcategories: formData.subcategoryIds.map((id) => ({ id })),
      products: formData.productIds.map((id) => ({ id })),
      type: Number(formData.type),
      percentage: Number(formData.percentage),
    };

    const method = discount ? "PUT" : "POST";
    const url = discount
      ? `/api/discount/${discount.id}`
      : `/api/discount`;
    let response;
    if(method === "PUT")
      response = await api.put(url, payload, {headers: {"Content-Type": "application/json"}});
    if (method === "POST")
      response = await api.post(url, payload, {headers: {"Content-Type": "application/json"}});


    if(response !== undefined){
      if (response.status !== 200) {
        const errorText = await response.data;
        console.error("Failed to submit discount:", errorText);
        await Swal.fire({
          title: t("discountSubmitFailed"),
          text: errorText,
          icon: "error",
          confirmButtonText: "OK",
        });
      } else {
        await Swal.fire({
          title: discount
              ? t("discountUpdatedSuccess")
              : t("discountCreatedSuccess"),
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
    }


      // сброс формы при создании
      if (!discount) {
        setFormData({
          name: "",
          percentage: "",
          startDate: "",
          endDate: "",
          type: -1,
          allProducts: false,
          categoryIds: [],
          subcategoryIds: [],
          brandIds: [],
          productIds: [],
        });
        setSelectedCategories([]);
        setSelectedSubcategories([]);
        setSelectedBrands([]);
      }

      router.push(`/${currentLocale}/admin-profile/discounts`);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      try {
          const [catData, subcatData, brandData, typesData] = await Promise.all([
        api.get("/api/categories"),
        api.get("/api/subcategories"),
        api.get("/api/brands"),
        api.get("/api/discount/types"),
      ]);

      setCategories(catData.data);
      setSubcategories(subcatData.data);
      setBrands(brandData.data);
      setDiscountTypes(typesData.data);
    } catch (error) {
      console.error("Failed to load data", error);
    }
  };

    loadData();
  }, []);

  useEffect(() => {
    if (discount) {
      setFormData({
        name: discount.name,
        percentage: discount.percentage.toString(),
        startDate: discount.startDate,
        endDate: discount.endDate,
        type: discount.type,
        allProducts: discount.allProducts,
        categoryIds: discount.categories?.map((c) => c.id) || [],
        subcategoryIds: discount.subcategories?.map((sc) => sc.id) || [],
        brandIds: discount.brands?.map((b) => b.id) || [],
        productIds: discount.products?.map((p) => p.id) || [],
      });

      setSelectedCategories(discount.categories?.map((c) => c.id) || []);
      setSelectedSubcategories(
        discount.subcategories?.map((sc) => sc.id) || []
      );
      setSelectedBrands(discount.brands?.map((b) => b.id) || []);
    }
  }, [discount]);

  return (
    <div style={{ maxHeight: "90vh", overflowY: "auto", paddingRight: "1rem" }}>
      <form className="discount-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="discount-form-input"
          name="name"
          placeholder={t("discountName")}
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          className="discount-form-input"
          name="percentage"
          placeholder={t("discountPercentage")}
          value={formData.percentage}
          onChange={handleChange}
          required
        />
        <select
          className="discount-form-select"
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
        >
          <option value="">{t("discountType")}</option>
          {discountTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.key}
            </option>
          ))}
        </select>

        <h3>{t("applyTo")}</h3>
        <div className="discount-form-group">
          <label onClick={() => setShowCategories((prev) => !prev)}>
            <input
              type="checkbox"
              className="discount-form-checkbox"
              checked={selectedCategories.length > 0}
              readOnly
            />
            {t("categories")} ⌵
          </label>

          {showCategories && (
            <div className="discount-checkbox-list">
              {categories
                .slice()
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((cat) => (
                  <label key={cat.id}>
                    <input
                      type="checkbox"
                      className="discount-form-checkbox"
                      value={cat.id}
                      checked={selectedCategories.includes(cat.id)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        const value = Number(e.target.value);
                        setSelectedCategories((prev) =>
                          checked
                            ? [...prev, value]
                            : prev.filter((id) => id !== value)
                        );
                        setFormData((prev) => ({
                          ...prev,
                          categoryIds: checked
                            ? [...prev.categoryIds, value]
                            : prev.categoryIds.filter((id) => id !== value),
                        }));
                      }}
                    />
                    {cat.name}
                  </label>
                ))}
            </div>
          )}
        </div>

        <div className="form-group">
          <label onClick={() => setShowSubcategories((prev) => !prev)}>
            <input
              className="discount-form-checkbox"
              type="checkbox"
              checked={selectedSubcategories.length > 0}
              readOnly
            />
            {t("subcategories")} ⌵
          </label>

          {showSubcategories && (
            <div className="discount-checkbox-list">
              {subcategories
                .slice()
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((sub) => (
                  <label key={sub.id}>
                    <input
                      type="checkbox"
                      className="discount-form-checkbox"
                      value={sub.id}
                      checked={selectedSubcategories.includes(sub.id)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        const value = Number(e.target.value);
                        setSelectedSubcategories((prev) =>
                          checked
                            ? [...prev, value]
                            : prev.filter((id) => id !== value)
                        );

                        setFormData((prev) => ({
                          ...prev,
                          subcategoryIds: checked
                            ? [...prev.subcategoryIds, value]
                            : prev.subcategoryIds.filter((id) => id !== value),
                        }));
                      }}
                    />
                    {sub.name}
                  </label>
                ))}
            </div>
          )}
        </div>

        <div className="discount-form-group">
          <label onClick={() => setShowBrands((prev) => !prev)}>
            <input
              type="checkbox"
              className="discount-form-checkbox"
              checked={selectedBrands.length > 0}
              readOnly
            />
            {t("brands")} ⌵
          </label>

          {showBrands && (
            <div className="discount-checkbox-list">
              {brands
                .slice()
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((brand) => (
                  <label key={brand.id}>
                    <input
                      type="checkbox"
                      className="discount-form-checkbox"
                      value={brand.id}
                      checked={selectedBrands.includes(brand.id)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        const value = Number(e.target.value);
                        setSelectedBrands((prev) =>
                          checked
                            ? [...prev, value]
                            : prev.filter((id) => id !== value)
                        );

                        setFormData((prev) => ({
                          ...prev,
                          brandIds: checked
                            ? [...prev.brandIds, value]
                            : prev.brandIds.filter((id) => id !== value),
                        }));
                      }}
                    />
                    {brand.name}
                  </label>
                ))}
            </div>
          )}
        </div>

        <label>
          <input
            type="checkbox"
            className="discount-form-checkbox"
            name="allProducts"
            checked={formData.allProducts}
            onChange={handleChange}
          />
          {t("allProducts")}
        </label>
        <h3 className="discount-form-heading">{t("date")}</h3>
        <input
          type="date"
          className="discount-form-input"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          className="discount-form-input"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          required
        />

        <SubmitButton
          isLoading={false}
          color="white"
          className="discount-submit-btn"
        />
      </form>
    </div>
  );
}
