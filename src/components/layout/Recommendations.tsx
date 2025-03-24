import Image from "next/image";
import "../../styles/main.css";
import { useTranslations } from "next-intl";


export function Recommendations() {
  const t = useTranslations("Recommendations");

  const recommendedProducts = [
    {
      title: t("comforter"),
      image: "/recommendations/comforter.png",
      rating: 4.2,
      price: "$82.94",
    },
    {
      title: t("blanket"),
      image: "/recommendations/blanket.png",
      rating: 4.2,
      price: "$15.99",
    },
    {
      title: t("book"),
      image: "/recommendations/book.png",
      rating: 4.2,
      price: "$17.46",
    },
    {
      title: t("laptop"),
      image: "/recommendations/laptop.jpg",
      rating: 4.2,
      price: "$370.00",
    },
  ];

  return (
    <section className="recommendations">
      <h2 className="recommendations-title">
        {t("title")}
      </h2>

      <div className="recommendations-grid">
        {recommendedProducts.map((product, index) => (
          <div key={index} className="recommendation-card">
            <Image  
             className="recommendation-image"   
              src={product.image}
              alt={product.title}
              width={310}
              height={310}                     
            />

            <div >
              <p className="recommendation-title">{product.title}</p>
              <div className="recommendation-rating">
                <span className="recommendation-rating-number">{product.rating}</span>
                <div className="recommendation-stars">
                  {[1, 2, 3, 4].map((star) => (
                    <Image
                      key={star}
                      className="recommendation-star"
                      src="/icons/star.svg"
                      alt="Star"
                      width={14}
                      height={14}
                    />
                  ))}
                  <Image
                    className="recommendation-star"
                    src="/icons/star-empty.svg"
                    alt="Star"
                    width={14}
                    height={14}
                  />
                </div>
              </div>

              <p className="recommendation-price">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
