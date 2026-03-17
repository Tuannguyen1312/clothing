"use client";

import React from "react";
import Image from "next/image";
import { CartItem as CartItemType } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItemComponent({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const effectivePrice = item.discount
    ? item.price * (1 - item.discount / 100)
    : item.price;

  return (
    <div className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:shadow-md">
      {/* Image */}
      <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
        <Image
          src={item.images[0]}
          alt={item.name}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900">{item.name}</h3>
          <p className="mt-0.5 text-xs text-zinc-400">
            Size: {item.selectedSize}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                updateQuantity(item.id, item.selectedSize, item.quantity - 1)
              }
              disabled={item.quantity <= 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              −
            </button>
            <span className="w-8 text-center text-sm font-medium text-zinc-900">
              {item.quantity}
            </span>
            <button
              onClick={() =>
                updateQuantity(item.id, item.selectedSize, item.quantity + 1)
              }
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100"
            >
              +
            </button>
          </div>
          <p className="text-sm font-bold text-zinc-900">
            ${(effectivePrice * item.quantity).toFixed(2)}
          </p>
        </div>
      </div>

      {/* Remove */}
      <button
        onClick={() => removeFromCart(item.id, item.selectedSize)}
        className="self-start text-zinc-400 transition-colors hover:text-rose-500"
        aria-label="Remove item"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
