import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/types";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#FFFFFF] shadow-[0_4px_20px_rgba(9,46,39,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(9,46,39,0.09)]">
      <Link
        href={`/blog/${post.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F0E5]"
      >
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="inline-flex items-center rounded-full border border-[#C6A15B]/45 bg-[#F5F0E5] px-2.5 py-0.5 font-semibold text-[#7E6028]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#5E5C54]">
              <Clock className="h-3 w-3 text-[#7E6028]" aria-hidden="true" />
              <span>{post.readingTime}</span>
            </span>
          </div>

          <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-[#20231F] sm:text-2xl">
            <Link
              href={`/blog/${post.slug}`}
              className="transition-colors hover:text-[#092E27]"
            >
              {post.title}
            </Link>
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5E5C54]">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-5 border-t border-[#E8E1D5]/80 pt-3.5">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#092E27] transition-colors hover:text-[#7E6028]"
          >
            <span>Read Guide</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#C6A15B] transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
