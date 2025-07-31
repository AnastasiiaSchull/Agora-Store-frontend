import {Roboto_Condensed} from 'next/font/google';

const robotoCondensed = Roboto_Condensed({subsets: ['latin'], weight: ['400', '600']});

import {useTranslations} from "next-intl";
import "@/styles/menu-profile.css";
import "@/styles/review-seller-product.css";
import "@/styles/globals.css";
import {cookies} from 'next/headers';
import SellerProfile from '@/components/pages/seller-profile/SellerProfile';
import {fetchReviews} from '@/services/fetch-reviews';
import decryptData from "@/services/session"
import api from "@/utils/axios";
import {Review} from "@/types/seller-profile";


function StarRating({rating}: { rating: number }) {
    return (
        <div className="star-rating">
            {Array.from({length: 5}, (_, i) => (
                <span key={i} className={i < rating ? "star filled" : "star"}>
          ★
        </span>
            ))}
        </div>
    );
}

export default async function SellerReviewsPage() {
    const locale = useTranslations("AdminBusiness");
    /*get session section*/
    const cookieStore = await cookies();
    //let id:string = cookieStore.get('id')?.value ?? "";
    const id = cookieStore.get("id")?.value;

    if (!id) {
        throw new Error("Cookie 'id' is missing");
    }

    let sellerId: string | null;

    try {
        sellerId = await decryptData(id);
    } catch (error) {
        console.error("Error while decrypting sellerId:", error);
        throw new Error("SellerId can't be decrypting");
    }

    if (!sellerId) {
        return null;
    }
    const res = await api.get(`/api/seller-reviews/${sellerId}/reviews`);
    const reviews: Review[] = res.data;

    // Подсчет количества отзывов для каждого рейтинга (от 1 до 5)
    const ratingCounts = [1, 2, 3, 4, 5].map((rating) => ({
        rating,
        count: reviews.filter((r) => Number(r.rating) === rating).length,
    }));
    const sortedRatingCounts = ratingCounts.sort((a, b) => b.rating - a.rating);

    const totalReviews = reviews.length;
    const averageRating =
        totalReviews > 0
            ? (reviews.reduce((sum, r) => sum + Number(r.rating), 0) / totalReviews).toFixed(1)
            : locale("noReviews");

    // Округляем средний рейтинг до целого числа для отображения звездочек
    const roundedAverageRating = Math.round(Number(averageRating));

    return (
        <div>
            <div className="main-div">
                <div className="left-section">
                    <SellerProfile sellerId={sellerId}/>
                </div>
                <div className="right-section">
                    <div className={`${robotoCondensed.className} page-title`}>{locale("review")}</div>
                    <div className="reviews">
                        <div className="review-card">{locale("totalReviews")}:
                            <div className="review-card-res">{totalReviews}</div>
                        </div>
                        <div className="review-card">{locale("averageRating")}:
                            <div className="review-card-res">{averageRating} <StarRating rating={roundedAverageRating}/>
                            </div>
                        </div>
                        <div className="review-card">
                            {sortedRatingCounts.map(({rating, count}) => (
                                <div key={rating} className="rating-bar">
                                    <div className="rating-label">★</div>
                                    <div className="rating-number">{rating}</div>
                                    <div className="progress">
                                        <div
                                            className="progress-fill"
                                            style={{width: totalReviews ? `${(count / totalReviews) * 100}%` : "0%"}}
                                        ></div>
                                        <span
                                            className="rating-count"
                                            style={{left: `calc(${totalReviews ? (count / totalReviews) * 100 : 0}% + 4px)`}}
                                        >
                  {count}
                </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        {reviews.map((review, index) => (
                            <div key={index} className="reviewContainer">
                                <hr/>
                                <div className={`${robotoCondensed.className} reviewAuthor`}>
                                    {review.userName} {review.userSurname}
                                </div>
                                <p>{review.comment}</p>
                                <div className="reviewDate">
                                    <StarRating rating={Number(review.rating)}/>
                                    <span>{review.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

