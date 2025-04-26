import { Roboto_Condensed } from 'next/font/google';
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });

import { getTranslations } from 'next-intl/server';
import "@/styles/menu-profile.css";
import "@/styles/review-seller-product.css";
import "@/styles/profile.css"
import StoreProfile from '@/components/pages/seller-profile/StoreProfile';
import { fetchProductReviews } from '@/services/fetch-product-reviews';
import { PaginationWithLinks } from "@/components/ui/pagination/paginationWithLinks";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect"
import ProductReviewsClientPart from './ProductReviewsClientPart';


type Props = {
  storeId: number;
  page: number;
  pageSize: number;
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

export default async function ProductReviewsPage({ storeId, page, pageSize }: Props) {
  const locale = await getTranslations('AdminBusiness');

  const reviews = await fetchProductReviews(storeId);

  const totalCount = reviews.length;
  const paginatedReviews = reviews.slice((page - 1) * pageSize, page * pageSize);

  const formattedReviews = reviews.map((review) => ({
    'Name': `${review.userName} ${review.userSurname}`,
    'Comment': review.comment,
    'Rating': review.rating,
    'Date': review.date,
    'Product': review.productName,
    'Description': review.productDescription,
    'Product Rating': review.productRating,
  }));


  return (
    <div>
      <div className="main-div">
        <div className="left-section">
          <StoreProfile storeId={storeId} />
        </div>
        <div className="right-section">
          <div className={`${robotoCondensed.className} page-title`}>{locale("review")}</div >
          <div className={"pagination-select"}>
            <PaginationClientSelect
              page={page}
              pageSize={pageSize}
              totalCount={totalCount}
            />
          </div>
          <div className={"export-button"}>
            <ProductReviewsClientPart
              data={formattedReviews}
              fileName="product_reviews.xlsx"
              label="EXPORT"
            />
          </div>
          <div>
            {paginatedReviews.map((review, index) => (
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
          <div className="pagination">
            <PaginationWithLinks
              page={page}
              pageSize={pageSize}
              totalCount={totalCount}
              pageSearchParam="page"
              pageSizeSelectOptions={{
                pageSizeSearchParam: "pageSize",
                pageSizeOptions: [1, 2, 20],
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

