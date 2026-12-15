"use client";

import { SITE_CONFIG } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

interface GoogleReview {
  name: string;
  rating: number;
  description: string;
}

const VERIFIED_REVIEWS: GoogleReview[] = [
  {
    name: "Kush Agarwal",
    rating: 5,
    description:
      "Studying with Equbal sir was indeed a splendid experience. He always teaches with overwhelming charisma which can't be expressed in words. He makes maths a fun subject and explains even the most brain wracking topics as if they are a piece ...",
  },
  {
    name: "Yash Tyagi",
    rating: 5,
    description:
      "It is a good class to get special attention. Also great teachers also. Loved it",
  },
  {
    name: "Itish Mishra",
    rating: 5,
    description: "one of the best classes in kharadi. must join!!",
  },
  {
    name: "Prajwal Waghmare",
    rating: 5,
    description: "Awsome teaching with lot of fun",
  },
  {
    name: "Verified Google Reviewer",
    rating: 5,
    description: "One of the best classes......good for studies at low cost",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div
      className="flex items-center gap-0.5 text-[#E5B842]"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.285-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="mx-2.5 flex w-[300px] shrink-0 flex-col justify-between rounded-xl border border-white/15 bg-[#181C24] p-6 sm:w-[370px]">
      <div>
        <h3 className="text-base font-semibold text-white">{review.name}</h3>
        <div className="mt-2">
          <StarRow count={review.rating} />
        </div>
        <p className="mt-3.5 text-sm leading-relaxed text-white/80">
          {review.description}
        </p>
      </div>
    </article>
  );
}

export function ReviewsMarquee() {
  return (
    <section
      id="reviews"
      className="border-b border-white/10 bg-[#12151C] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-light">
              Parent &amp; Student Reviews · 4.8 ★
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Equbal Classes on Google
            </h2>
          </div>

          <a
            href={SITE_CONFIG.googleBusinessProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("gbp_click", { location: "reviews_band" })}
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:border-white hover:bg-white/10"
          >
            View on Google
          </a>
        </div>
      </div>

      {/* Continuous Right-to-Left Marquee */}
      <div className="marquee-wrapper marquee-mask relative mt-10 overflow-hidden">
        <div className="marquee-track">
          {/* Primary set */}
          <div className="flex">
            {VERIFIED_REVIEWS.map((rev, i) => (
              <ReviewCard key={`a-${i}-${rev.name}`} review={rev} />
            ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex" aria-hidden="true">
            {VERIFIED_REVIEWS.map((rev, i) => (
              <ReviewCard key={`b-${i}-${rev.name}`} review={rev} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
