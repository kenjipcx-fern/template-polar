import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/types';

interface ProductStore {
  products: Product[];
  loading: boolean;
  searchQuery: string;
  selectedCategory: string | null;
  filteredProducts: Product[];
  featuredProducts: Product[];
  categories: string[];
  setProducts: (products: Product[]) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  getProductById: (id: string) => Product | undefined;
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: [],
      loading: false,
      searchQuery: '',
      selectedCategory: null,
      filteredProducts: [],
      featuredProducts: [],
      categories: [],

      setProducts: (products) => {
        const categories = Array.from(new Set(products.map(p => p.category)));
        const featuredProducts = products.filter(p => p.featured);
        set({ 
          products, 
          categories,
          featuredProducts,
          filteredProducts: products,
        });
      },

      setSearchQuery: (query) => {
        set({ searchQuery: query });
        const { products, selectedCategory } = get();
        
        let filtered = products;
        
        if (query) {
          filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase())
          );
        }
        
        if (selectedCategory) {
          filtered = filtered.filter(p => p.category === selectedCategory);
        }
        
        set({ filteredProducts: filtered });
      },

      setSelectedCategory: (category) => {
        set({ selectedCategory: category });
        const { products, searchQuery } = get();
        
        let filtered = products;
        
        if (searchQuery) {
          filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }
        
        if (category) {
          filtered = filtered.filter(p => p.category === category);
        }
        
        set({ filteredProducts: filtered });
      },

      getProductById: (id) => {
        return get().products.find((p) => p.id === id);
      },
    }),
    {
      name: 'product-store',
    }
  )
);