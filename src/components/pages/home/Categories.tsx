"use client";
import Image from "next/image";
import "@/styles/main.css";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Spinner from "@/components/ui/Spinner";

const productCategories = [
  { title: "cook", image: "/category1.jpg" },
  { title: "toys", image: "/category2.jpg" },
  { title: "cozy", image: "/category3.jpg" },
  { title: "selfCare", image: "/category4.jpg" },
  { title: "chemicals", image: "/category5.jpg" },
  { title: "fitness", image: "/category6.jpg" },
  { title: "appliances", image: "/category7.jpg", large: true },
  { title: "pet", image: "/category8.jpg", large: true },
  { title: "smart", image: "/category9.jpg" },
  { title: "style", image: "/category10.jpg" },
  { title: "travel", image: "/category11.jpg" },
  { title: "books", image: "/category12.jpg" },
  { title: "kids", image: "/category13.jpg" },
  { title: "stationery", image: "/category14.jpg" },
];

export function Categories() {
  const t = useTranslations("Categories");
  const locale = useLocale();
  const router = useRouter();
  const [loadingCategory, setLoadingCategory] = useState<string | null>(null);

  const handleClick = (e: React.MouseEvent, title: string, href: string) => {
    e.preventDefault();
    setLoadingCategory(title);
    router.push(href);
  };

  return (
    <section className="categories">
      {/* 1й ряд(4 категории) */}
      <div className="categories-row">
        {productCategories.slice(0, 4).map((category, index) => {
          const href = `/${locale}/products/search?query=${category.title}`;
          const isLoading = loadingCategory === category.title;

          return (
            <Link
              href={href}
              key={index}
              onClick={(e) => handleClick(e, category.title, href)}
            >
              <div className="category" style={{ position: "relative" }}>
                {isLoading && (
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      zIndex: 10,
                    }}
                  >
                    <Spinner size="medium" />
                  </div>
                )}
                <Image
                  src={category.image}
                  alt={category.title}
                  width={310}
                  height={310}
                />
                <h3>{t(category.title)}</h3>
              </div>
            </Link>
          );
        })}
      </div>

      {/* 2й ряд (1 большая + 2 обычные) */}
      <div className="categories-row">
        {productCategories.slice(4, 7).map((category, index) => {
          const href = `/${locale}/products/search?query=${category.title}`;
          const isLoading = loadingCategory === category.title;

          return (
            <Link
              href={href}
              key={index}
              onClick={(e) => handleClick(e, category.title, href)}
              className={`category ${category.large ? "large" : ""}`}
            >
              <div style={{ position: "relative" }}>
                {isLoading && (
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      zIndex: 10,
                    }}
                  >
                    <Spinner size="medium" />
                  </div>
                )}
                <Image
                  src={category.image}
                  alt={category.title}
                  width={310}
                  height={310}
                />
                <h3>{t(category.title)}</h3>
              </div>
            </Link>
          );
        })}
      </div>

      {/* 3й ряд(2 обычные + 1 большая) */}
      <div className="categories-row">
        {productCategories.slice(7, 10).map((category, index) => {
          const href = `/${locale}/products/search?query=${category.title}`;
          const isLoading = loadingCategory === category.title;

          return (
            <Link
              href={href}
              key={index}
              onClick={(e) => handleClick(e, category.title, href)}
              className={`category ${category.large ? "large" : ""}`}
            >
              <div style={{ position: "relative" }}>
                {isLoading && (
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      zIndex: 10,
                    }}
                  >
                    <Spinner size="medium" />
                  </div>
                )}
                <Image
                  src={category.image}
                  alt={category.title}
                  width={310}
                  height={310}
                />
                <h3>{t(category.title)}</h3>
              </div>
            </Link>
          );
        })}
      </div>

      {/* 4й ряд (4 категории) */}
      <div className="categories-row">
        {productCategories.slice(10, 14).map((category, index) => {
          const href = `/${locale}/products/search?query=${category.title}`;
          const isLoading = loadingCategory === category.title;

          return (
            <Link
              href={href}
              key={index}
              onClick={(e) => handleClick(e, category.title, href)}
            >
              <div className="category" style={{ position: "relative" }}>
                {isLoading && (
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      zIndex: 10,
                    }}
                  >
                    <Spinner size="medium" />
                  </div>
                )}
                <Image
                  src={category.image}
                  alt={category.title}
                  width={310}
                  height={310}
                />
                <h3>{t(category.title)}</h3>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
