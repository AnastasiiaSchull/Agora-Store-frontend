import React from "react";
import Image from "next/image";
import Link from "next/link";
import {useLocale, useTranslations} from "next-intl";
import {Product} from "@/types/product";
import {BasicProductReview} from "@/types/product-review";
import StarRating from "@/components/ui/StarRating";
import "@/styles/reviews.css";
import Spinner from "@/components/ui/Spinner";
import PaginationClientSelect from "@/components/ui/pagination/paginationClientSelect";
import {PaginationWithLinks} from "@/components/ui/pagination/paginationWithLinks";

export default async function ProductRewiewsClient({
                                                       product,
                                                       reviews,
                                                       searchParams,
                                                   }: {
    product: Product;
    reviews: BasicProductReview[];
    searchParams?: {
        page?: string;
        pageSize?: string;
    };
}) {
    const t = useTranslations("Customer Review");
    const l = useTranslations("AdminBusiness");
    const locale = useLocale();
    const page = parseInt(searchParams?.page || "1");
    const pageSize = parseInt(searchParams?.pageSize || "10");

    const totalReviews = reviews.length;
    const paginatedReviews = reviews.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    const ratingCounts = [1, 2, 3, 4, 5]
        .map((rating) => ({
            rating,
            count: reviews.filter((r) => Number(r.rating) === rating).length,
        }))
        .sort((a, b) => b.rating - a.rating);
    return (
        <div className="container">
            <div className="title">{t("customerReviews")}</div>
            <div className="product-container">
                <div className="product-image">
                    {product.imagePath ? (
                        <div style={{width: 100, height: 100, position: "relative"}}>
                            {/* <Image
                src={product.imagePath}
                alt={product.name ?? "Product"}
                fill // важно: использовать fill вместо width/height
                style={{ objectFit: "contain" }}
              /> */}
                            <img
                                src={product.imagePath}
                                alt={product.name ?? "Product"}
                                style={{
                                    objectFit: "contain",
                                    width: "100%",
                                    height: "100%",
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                }}
                            />
                        </div>
                    ) : (
                        <Spinner/>
                    )}
                </div>

                <div className="product-info">
                    <a
                        href={`/${locale}/products/${product.id}`}
                        className="reviews-product-name link"
                    >
                        {product.name} {product.description}
                    </a>
                    {product.store?.id && (
                        <Link
                            href={`/${locale}/store/${product.store.id}`}
                            className="visit-store-link"
                        >
                            {t("by")}: {product.store.name}
                        </Link>
                    )}
                </div>
            </div>

            <div className="reviews">
                <div className="review-card">
          <span style={{marginBottom: "10px", fontSize: "18px"}}>
            {l("averageRating")}
          </span>{" "}
                    <StarRating rating={product.rating}/>
                </div>
                <div className="review-card">
                    {ratingCounts.map(({rating, count}) => (
                        <div key={rating} className="rating-bar">
                            <div className="rating-label">★</div>
                            <div className="rating-number">{rating}</div>
                            <div className="progress">
                                <div
                                    className="progress-fill"
                                    style={{
                                        width: totalReviews
                                            ? `${(count / totalReviews) * 100}%`
                                            : "0%",
                                    }}
                                ></div>
                                <span
                                    className="rating-count"
                                    style={{
                                        left: `calc(${
                                            totalReviews ? (count / totalReviews) * 100 : 0
                                        }% + 4px)`,
                                    }}
                                >
                  {count}
                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {reviews.length > 0 && (
                <>
                    <div className={"pagination-select"}>
                        <PaginationClientSelect
                            page={page}
                            pageSize={pageSize}
                            totalCount={totalReviews}
                        />
                    </div>
                </>
            )}
            <div className="review-list">
                {reviews.length === 0 ? (
                    <p>{t("noReviewsYet")}</p>
                ) : (
                    paginatedReviews.map((review, index) => (
                        <div key={index} className="reviewContainer">
                            <br/>
                            <div className="reviewAuthor">
                                {review.userName} {review.userSurname}
                            </div>
                            <p>{review.comment}</p>
                            <div className="reviewDate">
                                <StarRating rating={Number(review.rating)}/>
                                <span>{review.date}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
            {reviews.length > 0 && (
                <>
                    <div className="pagination">
                        <PaginationWithLinks
                            page={page}
                            pageSize={pageSize}
                            totalCount={totalReviews}
                            pageSearchParam="page"
                            pageSizeSelectOptions={{
                                pageSizeSearchParam: "pageSize",
                                pageSizeOptions: [1, 2, 20],
                            }}
                        />
                    </div>
                </>
            )}
        </div>
    );
}
