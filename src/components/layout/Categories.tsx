import Image from "next/image";
import "../../styles/main.css";
import { useTranslations } from "next-intl";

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

  return (
    <section className="categories">
      {/* 1й ряд(4 категории) */}
      <div className="categories-row">
        {productCategories.slice(0, 4).map((category, index) => (
          <div key={index} className="category">
            <Image src={category.image} alt={category.title} width={310} height={310} />
            <h3>{t(category.title)}</h3>
          </div>
        ))}
      </div>

      {/* 2й ряд (1 большая + 3 обычные) */}
      <div className="categories-row">
        {productCategories.slice(4, 7).map((category, index) => (
          <div key={index} className={`category ${category.large ? "large" : ""}`}>
            <Image src={category.image} alt={category.title} width={310} height={310} />
            <h3>{t(category.title)}</h3>
          </div>
        ))}
      </div>

      {/* 3й ряд(3 обычные + 1 большая) */}
      <div className="categories-row">
        {productCategories.slice(7, 10).map((category, index) => (
          <div key={index} className={`category ${category.large ? "large" : ""}`}>
            <Image src={category.image} alt={category.title} width={310} height={310} />
            <h3>{t(category.title)}</h3>
          </div>
        ))}
      </div>

      {/* 4й ряд (4 категории) */}
      <div className="categories-row">
        {productCategories.slice(10, 14).map((category, index) => (
          <div key={index} className="category">
            <Image src={category.image} alt={category.title} width={310} height={310} />
            <h3>{t(category.title)}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}