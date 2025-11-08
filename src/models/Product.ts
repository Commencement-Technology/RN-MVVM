export interface Product {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
  creationAt: string;
  updatedAt: string;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
  creationAt: string;
  updatedAt: string;
}

export const fetchProducts = async ():Promise<Product[]> => {
    const response = await fetch('https://api.escuelajs.co/api/v1/products');
    if (!response.ok) throw new Error('Could not fetch products');
    return await response.json();
}
