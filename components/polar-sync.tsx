'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useProductStore } from '@/lib/stores/product-store';
import { RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export function PolarSync() {
  const [loading, setLoading] = useState(false);
  const setProducts = useProductStore((state) => state.setProducts);

  const syncProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/products/sync');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to sync products');
      }

      if (data.products && data.products.length > 0) {
        setProducts(data.products);
        toast.success(`Synced ${data.products.length} products from Polar`);
      } else {
        toast.info('No products found in your Polar organization');
      }
    } catch (error: any) {
      console.error('Sync error:', error);
      toast.error(error.message || 'Failed to sync products');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      onClick={syncProducts}
      disabled={loading}
      variant="outline"
      size="sm"
    >
      <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
      {loading ? 'Syncing...' : 'Sync from Polar'}
    </Button>
  );
}