import React from "react";
import { categories } from "@/lib/data";

interface FilterSidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
}: FilterSidebarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onCategoryChange("")}
        className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
          selectedCategory === ""
            ? "bg-zinc-900 text-white shadow-md"
            : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
        }`}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
            selectedCategory === category
              ? "bg-zinc-900 text-white shadow-md"
              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
