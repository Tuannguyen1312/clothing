"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartItemComponent from "@/components/CartItem";

export default function CartPage() {
  const { items, cartTotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-32 text-center">
        <svg
          className="mb-6 h-24 w-24 text-zinc-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
        <h1 className="text-2xl font-bold text-zinc-900">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-zinc-500">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <Link
          href="/products"
          className="mt-8 rounded-xl bg-zinc-900 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-zinc-800"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          Shopping Cart
        </h1>
        <button
          onClick={clearCart}
          className="text-sm font-medium text-rose-500 transition-colors hover:text-rose-600"
        >
          Clear Cart
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <CartItemComponent
              key={`${item.id}-${item.selectedSize}`}
              item={item}
            />
          ))}
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Order Summary</h2>
          <div className="mt-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500">
                Subtotal ({items.reduce((sum, i) => sum + i.quantity, 0)} items)
              </span>
              <span className="font-medium text-zinc-900">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500">Shipping</span>
              <span className="font-medium text-emerald-600">Free</span>
            </div>
            <div className="border-t border-zinc-100 pt-3">
              <div className="flex justify-between">
                <span className="text-base font-bold text-zinc-900">Total</span>
                <span className="text-base font-bold text-zinc-900">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
          <Link
            href="/checkout"
            className="mt-6 block rounded-xl bg-zinc-900 py-3.5 text-center text-sm font-bold text-white shadow-lg transition-all hover:bg-zinc-800 hover:shadow-xl active:scale-[0.98]"
          >
            Proceed to Checkout
          </Link>
          <Link
            href="/products"
            className="mt-3 block text-center text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-700"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
