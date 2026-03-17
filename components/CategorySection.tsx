import React from "react";
import Link from "next/link";

interface CategoryCardProps {
  name: string;
  image: string;
  count: number;
}

const categoryData: CategoryCardProps[] = [
  {
    name: "Men",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
    count: 6,
  },
  {
    name: "Women",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=800&fit=crop",
    count: 7,
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&h=800&fit=crop",
    count: 7,
  },
];

export default function CategorySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
          Shop by Category
        </h2>
        <p className="mt-2 text-zinc-500">
          Find what you&apos;re looking for
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {categoryData.map((cat) => (
          <Link
            key={cat.name}
            href={`/products?category=${cat.name}`}
            className="group relative overflow-hidden rounded-2xl"
          >
            <div className="aspect-3/4 w-full">
              <img
                src={cat.image}
                alt={cat.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-bold text-white">{cat.name}</h3>
              <p className="mt-1 text-sm text-white/70">
                {cat.count} products
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-amber-400 transition-transform group-hover:translate-x-1">
                Explore
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
