import { products } from '@/data/catalog';
import type { Product } from '@/types/catalog';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const catalogApi = {
  async getProducts() {
    await wait(140);
    return products;
  },
  async getProductBySlug(slug: string) {
    await wait(120);
    return products.find((product) => product.slug === slug) ?? null;
  },
  async getRelatedProducts(baseProduct: Product) {
    await wait(80);
    return products
      .filter((product) => product.category === baseProduct.category && product.id !== baseProduct.id)
      .slice(0, 4);
  },
};
