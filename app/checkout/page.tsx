"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import CheckoutForm from "@/components/CheckoutForm";
import { CheckoutFormData } from "@/lib/types";

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (data: CheckoutFormData) => {
    console.log("Order placed:", data, items);
    clearCart();
    setOrderPlaced(true);
    showToast("Order placed successfully!", "success");
  };

  if (orderPlaced) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-32 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
          <svg
            className="h-10 w-10 text-emerald-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900">
          Order Placed Successfully!
        </h1>
        <p className="mt-2 text-zinc-500">
          Thank you for your purchase. You&apos;ll receive a confirmation email
          shortly.
        </p>
        <Link
          href="/products"
          className="mt-8 rounded-xl bg-zinc-900 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-zinc-800"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-32 text-center">
        <h1 className="text-2xl font-bold text-zinc-900">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-zinc-500">
          Add some items to your cart before checking out.
        </p>
        <Link
          href="/products"
          className="mt-8 rounded-xl bg-zinc-900 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-zinc-800"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
        Checkout
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-lg font-bold text-zinc-900">
              Shipping Information
            </h2>
            <CheckoutForm onSubmit={handleSubmit} />
          </div>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Order Summary</h2>
          <div className="mt-4 space-y-3">
            {items.map((item) => {
              const price = item.discount
                ? item.price * (1 - item.discount / 100)
                : item.price;
              return (
                <div
                  key={`${item.id}-${item.selectedSize}`}
                  className="flex justify-between text-sm"
                >
                  <span className="text-zinc-500 line-clamp-1 flex-1">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="ml-2 font-medium text-zinc-900">
                    ${(price * item.quantity).toFixed(2)}
                  </span>
                </div>
              );
            })}
            <div className="border-t border-zinc-100 pt-3">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Shipping</span>
                <span className="font-medium text-emerald-600">Free</span>
              </div>
            </div>
            <div className="border-t border-zinc-100 pt-3">
              <div className="flex justify-between">
                <span className="text-base font-bold text-zinc-900">
                  Total
                </span>
                <span className="text-base font-bold text-zinc-900">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
