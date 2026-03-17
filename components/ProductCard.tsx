"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0]);
    showToast(`${product.name} added to cart!`, "success");
  };

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-3/4 overflow-hidden bg-zinc-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {product.discount && (
            <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-2.5 py-1 text-xs font-bold text-white">
              -{product.discount}%
            </span>
          )}
          {/* Quick Add */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 left-3 right-3 rounded-lg bg-zinc-900/90 py-2.5 text-sm font-semibold text-white opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-zinc-800 group-hover:opacity-100"
          >
            Add to Cart
          </button>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            {product.category}
          </p>
          <h3 className="mt-1 text-sm font-semibold text-zinc-900 line-clamp-1">
            {product.name}
          </h3>
          <div className="mt-2 flex items-center gap-2">
            {discountedPrice ? (
              <>
                <span className="text-base font-bold text-zinc-900">
                  ${discountedPrice.toFixed(2)}
                </span>
                <span className="text-sm text-zinc-400 line-through">
                  ${product.price.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-base font-bold text-zinc-900">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
