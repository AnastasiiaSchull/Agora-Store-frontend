import Image from "next/image";
import "@/styles/main.css";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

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
  { title: "stationery", image: "/category14.jpg" }
];


export function Categories() {
  const t = useTranslations("Categories");
  const locale = useLocale();

  return (
    <section className="categories">
      {/* 1й ряд(4 категории) */}
      <div className="categories-row">
        {productCategories.slice(0, 4).map((category, index) => (
          <Link href={`/${locale}/products/search?query=${category.title}`} key={index}>
          <div key={index} className="category">
            <Image src={category.image} alt={category.title} width={310} height={310} />
            <h3>{t(category.title)}</h3>
          </div>
          </Link>
        ))}
      </div>

      {/* 2й ряд (1 большая + 2 обычные) */}
      <div className="categories-row">
        {productCategories.slice(4, 7).map((category, index) => (
           <Link href={`/${locale}/products/search?query=${category.title}`} key={index} className={`category ${category.large ? "large" : ""}`}>
          <div key={index} >
            <Image src={category.image} alt={category.title} width={310} height={310} />
            <h3>{t(category.title)}</h3>
          </div>
          </Link>
        ))}
      </div>

      {/* 3й ряд(2 обычные + 1 большая) */}
      <div className="categories-row">
        {productCategories.slice(7, 10).map((category, index) => (
          <Link href={`/${locale}/products/search?query=${category.title}`} key={index} className={`category ${category.large ? "large" : ""}`}>
          <div key={index} >
            <Image src={category.image} alt={category.title} width={310} height={310} />
            <h3>{t(category.title)}</h3>
          </div>
          </Link>
        ))}
      </div>

      {/* 4й ряд (4 категории) */}
      <div className="categories-row">
        {productCategories.slice(10, 14).map((category, index) => (
          <Link href={`/${locale}/products/search?query=${category.title}`} key={index}>
          <div key={index} className="category">
            <Image src={category.image} alt={category.title} width={310} height={310} />
            <h3>{t(category.title)}</h3>
          </div>
          </Link>
        ))}
      </div>
    </section>
  );
}