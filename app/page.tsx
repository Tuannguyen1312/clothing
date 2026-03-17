import React from "react";
import Link from "next/link";
import CategorySection from "@/components/CategorySection";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts, getTrendingProducts } from "@/lib/data";

function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-zinc-900">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&h=800&fit=crop"
          alt="Fashion banner"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-r from-zinc-900 via-zinc-900/80 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="max-w-xl animate-fade-in-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
            New Season Collection
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Define Your{" "}
            <span className="bg-linear-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Style
            </span>
          </h1>
          <p className="mt-4 text-lg text-zinc-300">
            Discover our curated collection of premium fashion. Timeless pieces
            designed for the modern wardrobe.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              href="/products"
              className="rounded-xl bg-amber-400 px-8 py-3.5 text-sm font-bold text-zinc-900 shadow-lg transition-all hover:bg-amber-300 hover:shadow-xl active:scale-[0.98]"
            >
              Shop Now
            </Link>
            <Link
              href="/products?category=Women"
              className="rounded-xl border border-white/20 px-8 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/10"
            >
              Women&apos;s Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductSection({
  title,
  subtitle,
  products,
}: {
  title: string;
  subtitle: string;
  products: ReturnType<typeof getFeaturedProducts>;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
            {title}
          </h2>
          <p className="mt-2 text-zinc-500">{subtitle}</p>
        </div>
        <Link
          href="/products"
          className="hidden text-sm font-medium text-amber-600 transition-colors hover:text-amber-500 sm:inline-flex sm:items-center sm:gap-1"
        >
          View All
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

function PromotionalBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-8 py-16 text-center sm:px-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-amber-400 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-orange-400 blur-3xl" />
        </div>
        <div className="relative">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
            Limited Time Offer
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Up to 25% Off This Season
          </h2>
          <p className="mx-auto mt-3 max-w-md text-zinc-400">
            Don&apos;t miss out on our seasonal sale. Shop the latest trends at
            unbeatable prices.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-xl bg-amber-400 px-10 py-3.5 text-sm font-bold text-zinc-900 shadow-lg transition-all hover:bg-amber-300 hover:shadow-xl"
          >
            Shop the Sale
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const featured = getFeaturedProducts();
  const trending = getTrendingProducts();

  return (
    <>
      <HeroBanner />
      <CategorySection />
      <ProductSection
        title="Featured Products"
        subtitle="Our hand-picked favorites with exclusive discounts"
        products={featured}
      />
      <PromotionalBanner />
      <ProductSection
        title="Trending Now"
        subtitle="What everyone is wearing this season"
        products={trending}
      />
    </>
  );
}
