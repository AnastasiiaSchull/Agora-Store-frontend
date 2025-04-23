import { Roboto_Condensed } from 'next/font/google';
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });

import { getTranslations } from 'next-intl/server';
import "@/styles/menu-profile.css";
import "@/styles/review-seller-product.css";
import SellerProfile from '@/components/pages/seller-profile/SellerProfile';
import { fetchProductReviews } from '@/services/fetch-product-reviews';

type Props = {
  storeId: number;
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="star-rating">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rating ? "star filled" : "star"}>
          ★
        </span>
      ))}
    </div>
  );
}
export default async function ProductReviewsPage({ storeId }: Props) {
  const locale = await getTranslations('AdminBusiness');

  const reviews = await fetchProductReviews(storeId.toString());

  return (
    <div>
      <div className="main-div">
        <div className="left-section">
          <SellerProfile sellerId={'1'} />{/*replace with new menu*/}
        </div>
        <div className="right-section">
          <div className={`${robotoCondensed.className} page-title`}>{locale("review")}</div >
          <div>
            {reviews.map((review, index) => (
              <div key={index} className="reviewContainer">
                <hr />
                <div className={`${robotoCondensed.className} reviewAuthor`}>
                  {review.userName} {review.userSurname}
                </div>
                <p>{review.comment}</p>
                <div className="reviewDate">
                  <StarRating rating={Number(review.rating)} />
                  <span>{review.date}</span>
                </div>
                <div className="product-info">
                  <img
                    src={review.productImage}
                    alt={review.productName}
                    width={80}
                    height={80}
                    className="product-image"
                  />
                  <div className="product-details">
                    <div>
                      {review.productName} {review.productDescription}
                    </div>
                    <div className="product-rating-line">
                    <span className={robotoCondensed.className} style={{ fontWeight: 600 }}>
                    Product's Star Rating:</span>
                      <StarRating rating={Number(review.productRating)} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

