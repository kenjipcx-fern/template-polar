'use client';

import { useEffect } from 'react';
import { useProductStore } from '@/lib/stores/product-store';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RefreshCw, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function ProductsPage() {
  const { products, setProducts } = useProductStore();

  useEffect(() => {
    // Try to load products from Polar on mount
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products/sync');
      const data = await response.json();
      
      if (data.success && data.products) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const handleRefresh = async () => {
    try {
      const response = await fetch('/api/products/sync');
      const data = await response.json();
      
      if (data.success && data.products) {
        setProducts(data.products);
        toast.success(`Synced ${data.products.length} products from Polar`);
      } else {
        toast.error('No products found in Polar');
      }
    } catch (error) {
      toast.error('Failed to sync products');
    }
  };

  if (products.length === 0) {
    return (
      <div className="py-16">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="text-center py-12">
            <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2">No Products Available</h2>
            <p className="text-muted-foreground mb-6">
              Products need to be synced from your Polar organization
            </p>
            
            <div className="space-y-4">
              <Button onClick={handleRefresh} size="lg">
                <RefreshCw className="mr-2 h-4 w-4" />
                Sync Products from Polar
              </Button>
              
              <div className="text-sm text-muted-foreground">
                <p>Or go to the admin dashboard to manage products</p>
                <Link href="/admin">
                  <Button variant="link" className="mt-2">
                    Go to Admin Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="mt-8 p-4 bg-muted rounded-lg text-left">
              <h3 className="font-medium mb-2">Quick Setup:</h3>
              <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Create products in your Polar dashboard</li>
                <li>Set prices for your products</li>
                <li>Click "Sync Products from Polar" above</li>
                <li>Products will appear here for customers to purchase</li>
              </ol>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground mt-2">
            {products.length} products synced from Polar
          </p>
        </div>
        <Button onClick={handleRefresh} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}