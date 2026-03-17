export interface Product {
  id: string;
  name: string;
  price: number;
  discount?: number;
  category: string;
  description: string;
  images: string[];
  sizes: string[];
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
}
