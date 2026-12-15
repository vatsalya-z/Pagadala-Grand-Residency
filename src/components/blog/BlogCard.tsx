"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import type { BlogPost } from "@/types";
import { formatReadableDate } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

export function BlogCard({ post, index = 0 }: BlogCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const formattedDate = formatReadableDate(post.publishedAt);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.35,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group grid h-full grid-cols-[112px_minmax(0,1fr)] gap-3.5 overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] p-3 shadow-[0_6px_22px_rgba(9,46,39,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/55 hover:shadow-[0_16px_34px_rgba(9,46,39,0.1)] sm:flex sm:flex-col sm:gap-0 sm:p-0"
    >
      <Link
        href={`/blog/${post.slug}`}
        className="relative aspect-[4/3] h-full min-h-[104px] w-full overflow-hidden rounded-xl bg-[#F5F0E5] sm:aspect-[16/10] sm:h-auto sm:min-h-0 sm:rounded-none"
      >
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5 sm:p-5 lg:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
            <span className="inline-flex items-center rounded-full border border-[#C6A15B]/45 bg-[#F5F0E5] px-2.5 py-0.5 font-semibold text-[#7E6028]">
              {post.category}
            </span>
            <time
              dateTime={post.publishedAt}
              className="inline-flex items-center gap-1 text-[#5E5C54]"
            >
              <Calendar
                className="h-3 w-3 shrink-0 text-[#7E6028]"
                aria-hidden="true"
              />
              <span>{formattedDate}</span>
            </time>
          </div>

          <h3 className="mt-2 line-clamp-2 font-serif text-base font-semibold leading-snug text-[#20231F] sm:mt-3 sm:line-clamp-none sm:text-xl lg:text-[22px]">
            <Link
              href={`/blog/${post.slug}`}
              className="transition-colors hover:text-[#092E27]"
            >
              {post.title}
            </Link>
          </h3>

          <p className="mt-2.5 hidden line-clamp-3 text-sm leading-relaxed text-[#5E5C54] sm:block">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-2.5 sm:mt-5 sm:border-t sm:border-[#E8E1D5]/80 sm:pt-3.5">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#092E27] transition-colors hover:text-[#7E6028]"
          >
            <span>Read More</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#7E6028] transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
