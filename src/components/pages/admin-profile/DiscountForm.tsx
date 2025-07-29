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
          fetchCategories(),
          fetchSubcategories(),
          fetchBrands(),
          fetchDiscountTypes(),
        ]);

        setCategories(catData);
        setSubcategories(subcatData);
        setBrands(brandData);
        setDiscountTypes(typesData);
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
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder={t("discountName")}
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="number"
          name="percentage"
          placeholder={t("discountPercentage")}
          value={formData.percentage}
          onChange={handleChange}
        />
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="">{t("discountType")}</option>
          {discountTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.key}
            </option>
          ))}
        </select>

        <h3>{t("applyTo")}</h3>
        <div className="form-group">
          <label onClick={() => setShowCategories((prev) => !prev)}>
            <input
              type="checkbox"
              checked={selectedCategories.length > 0}
              readOnly
            />
            {t("categories")} ⌵
          </label>

          {showCategories && (
            <div className="dropdown-checkbox-list">
              {categories.map((cat) => (
                <label key={cat.id}>
                  <input
                    type="checkbox"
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
              type="checkbox"
              checked={selectedSubcategories.length > 0}
              readOnly
            />
            {t("subcategories")} ⌵
          </label>

          {showSubcategories && (
            <div className="dropdown-checkbox-list">
              {subcategories.map((sub) => (
                <label key={sub.id}>
                  <input
                    type="checkbox"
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

        <div className="form-group">
          <label onClick={() => setShowBrands((prev) => !prev)}>
            <input
              type="checkbox"
              checked={selectedBrands.length > 0}
              readOnly
            />
            {t("brands")} ⌵
          </label>

          {showBrands && (
            <div className="dropdown-checkbox-list">
              {brands.map((brand) => (
                <label key={brand.id}>
                  <input
                    type="checkbox"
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
            name="allProducts"
            checked={formData.allProducts}
            onChange={handleChange}
          />
          {t("allProducts")}
        </label>
        <h3>{t("date")}</h3>
        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
        />
        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
        />

        <SubmitButton isLoading={false} color="white" />
      </form>
    </div>
  );
}
