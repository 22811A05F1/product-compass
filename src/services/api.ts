import { Product } from "@/types/product";

const API_URL = "https://fakestoreapi.com";

export async function fetchProducts(): Promise<Product[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${API_URL}/products`, {
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Failed to fetch products");
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
