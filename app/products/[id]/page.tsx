"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getProductById } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

export default function ProductDetailPage() {
  const params = useParams();
  const product = getProductById(params.id as string);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-32 text-center">
        <svg className="mb-4 h-16 w-16 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h1 className="text-2xl font-bold text-zinc-900">Product Not Found</h1>
        <p className="mt-2 text-zinc-500">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/products"
          className="mt-6 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : null;

  const handleAddToCart = () => {
    const size = selectedSize || product.sizes[0];
    addToCart(product, size, quantity);
    showToast(`${product.name} added to cart!`, "success");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-zinc-400">
        <Link href="/" className="transition-colors hover:text-zinc-600">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="transition-colors hover:text-zinc-600">
          Products
        </Link>
        <span>/</span>
        <span className="text-zinc-700">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-3/4 overflow-hidden rounded-2xl bg-zinc-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          {product.discount && (
            <span className="absolute left-4 top-4 rounded-full bg-rose-500 px-3 py-1.5 text-sm font-bold text-white">
              -{product.discount}% OFF
            </span>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium uppercase tracking-wider text-amber-600">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-zinc-900 sm:text-4xl">
            {product.name}
          </h1>

          {/* Price */}
          <div className="mt-4 flex items-baseline gap-3">
            {discountedPrice ? (
              <>
                <span className="text-3xl font-bold text-zinc-900">
                  ${discountedPrice.toFixed(2)}
                </span>
                <span className="text-lg text-zinc-400 line-through">
                  ${product.price.toFixed(2)}
                </span>
                <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-600">
                  Save ${(product.price - discountedPrice).toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold text-zinc-900">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 leading-relaxed text-zinc-600">
            {product.description}
          </p>

          {/* Stock */}
          <p className="mt-4 text-sm text-zinc-500">
            <span className={`inline-block h-2 w-2 rounded-full ${product.stock > 10 ? 'bg-emerald-500' : 'bg-amber-500'} mr-2`} />
            {product.stock > 10
              ? "In Stock"
              : `Only ${product.stock} left in stock`}
          </p>

          {/* Size Selector */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-zinc-900">Size</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-lg border px-5 py-2.5 text-sm font-medium transition-all ${
                    (selectedSize || product.sizes[0]) === size
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 text-zinc-600 hover:border-zinc-400"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-zinc-900">Quantity</h3>
            <div className="mt-2 flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-all hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                −
              </button>
              <span className="w-10 text-center text-lg font-semibold text-zinc-900">
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
                disabled={quantity >= product.stock}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-all hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="mt-8 rounded-xl bg-zinc-900 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-zinc-800 hover:shadow-xl active:scale-[0.98]"
          >
            Add to Cart — $
            {(
              (discountedPrice ?? product.price) * quantity
            ).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
