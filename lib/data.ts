import { Product } from "./types";

export const products: Product[] = [
  {
    id: "1",
    name: "Classic Fit Oxford Shirt",
    price: 79.99,
    discount: 15,
    category: "Men",
    description:
      "A timeless Oxford shirt crafted from premium cotton. Features a button-down collar and a relaxed classic fit that pairs perfectly with chinos or jeans. Available in multiple sizes for a comfortable, tailored look.",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=700&fit=crop",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 25,
  },
  {
    id: "2",
    name: "Slim Fit Chino Pants",
    price: 89.99,
    category: "Men",
    description:
      "Modern slim-fit chinos made from stretch cotton twill. These versatile pants feature a mid-rise waist and tapered leg for a sleek silhouette. Perfect for both casual and smart-casual occasions.",
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=700&fit=crop",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 30,
  },
  {
    id: "3",
    name: "Wool Blend Overcoat",
    price: 249.99,
    discount: 20,
    category: "Men",
    description:
      "A sophisticated wool-blend overcoat that provides warmth without sacrificing style. Features a notched lapel, double-breasted closure, and a knee-length silhouette that elevates any outfit.",
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=700&fit=crop",
    ],
    sizes: ["M", "L", "XL"],
    stock: 12,
  },
  {
    id: "4",
    name: "Graphic Print T-Shirt",
    price: 34.99,
    category: "Men",
    description:
      "A comfortable crew-neck t-shirt featuring an eye-catching graphic print. Made from 100% organic cotton with a relaxed fit. A wardrobe staple for casual weekend outings.",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=700&fit=crop",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 50,
  },
  {
    id: "5",
    name: "Denim Jacket",
    price: 119.99,
    discount: 10,
    category: "Men",
    description:
      "A rugged denim jacket crafted from washed indigo cotton. Features chest pockets, button closure, and a classic fit. Layer it over tees and hoodies for effortless style.",
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=700&fit=crop",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 18,
  },
  {
    id: "6",
    name: "Floral Midi Dress",
    price: 129.99,
    discount: 25,
    category: "Women",
    description:
      "A stunning floral midi dress with a flowing silhouette. Features a V-neckline, cinched waist, and flutter sleeves. Perfect for brunches, garden parties, and date nights.",
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=700&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    stock: 20,
  },
  {
    id: "7",
    name: "High-Waist Skinny Jeans",
    price: 94.99,
    category: "Women",
    description:
      "Figure-flattering high-waist skinny jeans with a touch of stretch for all-day comfort. Dark wash with a clean finish that transitions seamlessly from day to night.",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=700&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 35,
  },
  {
    id: "8",
    name: "Cashmere Blend Sweater",
    price: 159.99,
    discount: 15,
    category: "Women",
    description:
      "Luxuriously soft cashmere-blend sweater in a relaxed fit. Features ribbed cuffs and hem with a crew neckline. The perfect cozy layering piece for cooler days.",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=700&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    stock: 15,
  },
  {
    id: "9",
    name: "Silk Blouse",
    price: 109.99,
    category: "Women",
    description:
      "An elegant silk blouse with a fluid drape and subtle sheen. Features a button-front closure and relaxed cuffs. Tuck it into tailored pants for a polished office look.",
    images: [
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=700&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    stock: 22,
  },
  {
    id: "10",
    name: "Pleated Maxi Skirt",
    price: 84.99,
    discount: 10,
    category: "Women",
    description:
      "A graceful pleated maxi skirt that flows beautifully with every step. Made from lightweight fabric with an elastic waistband for comfort. Pair with a tucked-in blouse for effortless elegance.",
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=700&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    stock: 18,
  },
  {
    id: "11",
    name: "Knit Crop Top",
    price: 49.99,
    category: "Women",
    description:
      "A trendy ribbed knit crop top with a fitted silhouette. Features a square neckline and short sleeves. Great for pairing with high-waisted jeans or skirts.",
    images: [
      "https://images.unsplash.com/photo-1525171254930-643fc658b64e?w=600&h=700&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    stock: 40,
  },
  {
    id: "12",
    name: "Tailored Blazer",
    price: 189.99,
    discount: 20,
    category: "Women",
    description:
      "A sharp tailored blazer with structured shoulders and a single-button closure. Features satin-lined interior and welt pockets. The ultimate power piece for any wardrobe.",
    images: [
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=700&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    stock: 14,
  },
  {
    id: "13",
    name: "Leather Crossbody Bag",
    price: 149.99,
    discount: 10,
    category: "Accessories",
    description:
      "A compact leather crossbody bag with an adjustable strap and gold-tone hardware. Features multiple compartments for organized essentials. Chic and practical for everyday use.",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=700&fit=crop",
    ],
    sizes: ["One Size"],
    stock: 20,
  },
  {
    id: "14",
    name: "Classic Aviator Sunglasses",
    price: 69.99,
    category: "Accessories",
    description:
      "Iconic aviator sunglasses with UV400 protection lenses and a lightweight metal frame. The gold-tone finish and teardrop-shaped lenses add a timeless touch to any outfit.",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=700&fit=crop",
    ],
    sizes: ["One Size"],
    stock: 45,
  },
  {
    id: "15",
    name: "Woven Leather Belt",
    price: 54.99,
    discount: 15,
    category: "Accessories",
    description:
      "A handcrafted woven leather belt with a brushed silver buckle. The braided texture adds visual interest to both casual and dressy looks. A versatile accessory for any wardrobe.",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=700&fit=crop",
    ],
    sizes: ["S", "M", "L"],
    stock: 28,
  },
  {
    id: "16",
    name: "Wool Fedora Hat",
    price: 59.99,
    category: "Accessories",
    description:
      "A stylish wool fedora with a grosgrain ribbon band. Features a structured brim and pinched crown for a classic silhouette. Adds instant sophistication to any ensemble.",
    images: [
      "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=600&h=700&fit=crop",
    ],
    sizes: ["S", "M", "L"],
    stock: 16,
  },
  {
    id: "17",
    name: "Silk Scarf",
    price: 44.99,
    discount: 10,
    category: "Accessories",
    description:
      "A luxurious silk scarf with a vibrant abstract print. Can be worn around the neck, tied to a handbag, or styled as a headband. A versatile statement piece.",
    images: [
      "https://images.unsplash.com/photo-1601924921557-45e1b0fda808?w=600&h=700&fit=crop",
    ],
    sizes: ["One Size"],
    stock: 30,
  },
  {
    id: "18",
    name: "Performance Sneakers",
    price: 139.99,
    discount: 20,
    category: "Men",
    description:
      "Lightweight performance sneakers with responsive cushioning and breathable mesh uppers. Feature a durable rubber outsole with excellent grip. Perfect for workouts or casual wear.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=700&fit=crop",
    ],
    sizes: ["8", "9", "10", "11", "12"],
    stock: 22,
  },
  {
    id: "19",
    name: "Canvas Tote Bag",
    price: 39.99,
    category: "Accessories",
    description:
      "A spacious canvas tote bag with reinforced handles and an interior zip pocket. The minimalist design and sturdy construction make it ideal for daily errands, beach trips, or market runs.",
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&h=700&fit=crop",
    ],
    sizes: ["One Size"],
    stock: 35,
  },
  {
    id: "20",
    name: "Linen Wrap Dress",
    price: 119.99,
    discount: 15,
    category: "Women",
    description:
      "A breezy linen wrap dress with a flattering tie-waist silhouette. Features a V-neckline and midi length. The lightweight fabric makes it perfect for warm-weather occasions.",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=700&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    stock: 17,
  },
];

export const categories = ["Men", "Women", "Accessories"];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.discount).slice(0, 4);
}

export function getTrendingProducts(): Product[] {
  return products.filter((p) => !p.discount).slice(0, 4);
}
