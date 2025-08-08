'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/stores/cart-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShoppingCart, Search, Menu, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useProductStore } from '@/lib/stores/product-store';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function Header() {
  const router = useRouter();
  const [searchInput, setSearchInput] = useState('');
  const { setIsOpen, getTotalItems } = useCartStore();
  const { setSearchQuery } = useProductStore();
  const totalItems = getTotalItems();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    router.push('/products');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Package className="h-6 w-6" />
          <span className="font-bold text-xl">ShopPolar</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6 ml-8">
          <Link href="/products" className="text-sm font-medium transition-colors hover:text-primary">
            Products
          </Link>
          <Link href="/admin" className="text-sm font-medium transition-colors hover:text-primary">
            Admin
          </Link>
        </nav>

        <div className="flex items-center gap-4 ml-auto">
          <form onSubmit={handleSearch} className="hidden sm:flex items-center">
            <Input
              type="search"
              placeholder="Search products..."
              className="w-64"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <Button type="submit" size="icon" variant="ghost" className="ml-1">
              <Search className="h-4 w-4" />
            </Button>
          </form>

          <Button
            variant="outline"
            size="icon"
            className="relative"
            onClick={() => setIsOpen(true)}
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center">
                {totalItems}
              </Badge>
            )}
          </Button>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
        </div>
      </div>
    </header>
  );
}