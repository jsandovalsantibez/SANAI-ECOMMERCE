import { useQuery } from '@tanstack/react-query';
import { catalogApi } from '@/services/catalog-api';

export const useProductsQuery = () =>
  useQuery({
    queryKey: ['products'],
    queryFn: () => catalogApi.getProducts(),
  });

export const useProductBySlugQuery = (slug: string) =>
  useQuery({
    queryKey: ['products', slug],
    queryFn: () => catalogApi.getProductBySlug(slug),
    enabled: Boolean(slug),
  });
