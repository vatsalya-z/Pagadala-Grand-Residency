"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  MessageSquareQuote,
  Star,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { verifiedReviews } from "@/data/reviews";
import { Reveal } from "@/components/ui/Reveal";

export function ReviewsSection() {
  const { googleProfile } = businessConfig;
  const hasVerifiedRating =
    googleProfile.verified &&
    googleProfile.rating !== null &&
    googleProfile.reviewCount !== null;
  const hasReviews = verifiedReviews.length > 0;

  const [startIndex, setStartIndex] = useState(0);
  const canScroll = verifiedReviews.length > 2;

  const visibleReviews = hasReviews
    ? verifiedReviews.slice(startIndex, startIndex + 2)
    : [];

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev - 1 < 0 ? Math.max(0, verifiedReviews.length - 2) : prev - 1
    );
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + 2 >= verifiedReviews.length ? 0 : prev + 1
    );
  };

  return (
    <section
      id="reviews"
      aria-label="Guest Reviews"
      className="border-y border-[#E8E1D5]/80 bg-[#F5F0E5]/70 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Featured Dark Forest Green Panel */}
          <Reveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#092E27] p-6 text-[#FAF8F2] shadow-[0_12px_32px_rgba(7,31,27,0.16)] sm:p-8">
              <div>
                <div className="mb-2.5 flex items-center gap-3">
                  <span className="h-px w-6 bg-[#C6A15B]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                    Guest Experiences
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[#FAF8F2] sm:text-[34px]">
                  What Our Guests Say
                </h2>
              </div>

              {hasVerifiedRating ? (
                <div className="mt-6">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-4xl font-semibold text-[#C6A15B]">
                      {googleProfile.rating}
                    </span>
                    <span className="text-sm text-[#F5F0E5]/75">/ 5</span>
                  </div>
                  <p className="mt-1 text-xs text-[#F5F0E5]/80">
                    Based on {googleProfile.reviewCount} Google Reviews
                  </p>
                  <a
                    href={googleProfile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6A15B] transition-colors hover:text-[#FAF8F2]"
                  >
                    <span>Read Reviews on Google</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  <p className="text-sm leading-relaxed text-[#F5F0E5]/80">
                    Explore verified guest ratings and firsthand stay experiences
                    directly on our official Google Business Profile.
                  </p>
                  <a
                    href={googleProfile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#C6A15B] px-4 py-2.5 text-xs font-semibold text-[#071F1B] transition-colors hover:bg-[#b59049]"
                  >
                    <span>View Google Reviews</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </Reveal>

          {/* Right Cards Area */}
          <div className="flex flex-col justify-center lg:col-span-8">
            {hasReviews ? (
              <div className="relative flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {visibleReviews.map((review) => (
                    <article
                      key={review.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] p-6 shadow-xs"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F0E5] font-serif text-base font-semibold text-[#092E27]">
                              {review.authorName.charAt(0).toUpperCase()}
                            </span>
                            <div>
                              <h3 className="text-sm font-semibold text-[#20231F]">
                                {review.authorName}
                              </h3>
                              <div className="mt-0.5 flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, starIdx) => (
                                  <Star
                                    key={starIdx}
                                    className={
                                      starIdx < review.rating
                                        ? "h-3.5 w-3.5 fill-[#C6A15B] text-[#C6A15B]"
                                        : "h-3.5 w-3.5 text-[#E8E1D5]"
                                    }
                                    aria-hidden="true"
                                  />
                                ))}
                                {review.relativeDate && (
                                  <span className="ml-1.5 text-[11px] text-[#5E5C54]">
                                    {review.relativeDate}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-[#5E5C54]">
                          &ldquo;{review.text}&rdquo;
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                {canScroll && (
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs text-[#5E5C54]">
                      Showing {startIndex + 1}&ndash;
                      {Math.min(startIndex + 2, verifiedReviews.length)} of{" "}
                      {verifiedReviews.length} featured Google reviews
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous reviews"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E1D5] bg-white text-[#092E27] transition-colors hover:border-[#C6A15B] cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next reviews"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E1D5] bg-white text-[#092E27] transition-colors hover:border-[#C6A15B] cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Honest verified-profile state when live Google review feed is not connected */
              <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2">
                <Reveal delay={0.05} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(9,46,39,0.04)]">
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F0E5] text-[#092E27]">
                        <MessageSquareQuote
                          className="h-5 w-5 text-[#A98542]"
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="mt-4 font-serif text-xl font-semibold text-[#20231F]">
                        Verified Google Reviews
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5E5C54]">
                        We value transparency and authentic guest feedback. Read
                        real traveller impressions and photos shared on our
                        Google Business Profile.
                      </p>
                    </div>
                    <a
                      href={googleProfile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#092E27] transition-colors hover:text-[#7E6028]"
                    >
                      <span>Read Reviews on Google</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>

                <Reveal delay={0.12} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(9,46,39,0.04)]">
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F0E5] text-[#092E27]">
                        <MapPin
                          className="h-5 w-5 text-[#A98542]"
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="mt-4 font-serif text-xl font-semibold text-[#20231F]">
                        Share Your Stay Experience
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5E5C54]">
                        Recently stayed with us at Pagadala Grand Residency in
                        Bapatla? Your feedback helps fellow travellers plan their
                        visit with confidence.
                      </p>
                    </div>
                    <a
                      href={googleProfile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#092E27] transition-colors hover:text-[#7E6028]"
                    >
                      <span>Visit Google Listing</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
