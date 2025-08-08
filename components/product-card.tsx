'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Package } from 'lucide-react';
import { useCartStore } from '@/lib/stores/cart-store';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, items } = useCartStore();
  
  // Check if product is already in cart
  const isInCart = items.some(item => item.product.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isInCart) {
      toast.info(`${product.name} is already in your cart (limit 1 per purchase)`);
      return;
    }
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 bg-white">
        <div className="aspect-square relative overflow-hidden bg-gray-50">
          <Image
            src={product.images[0] || '/placeholder.png'}
            alt={product.name}
            fill
            className="object-cover transition-transform hover:scale-105"
          />
          {product.featured && (
            <Badge className="absolute top-2 right-2" variant="default">
              Featured
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
            {product.description}
          </p>
          <div className="flex items-center gap-2 mt-3">
            <Badge variant="outline" className="text-xs">
              <Package className="h-3 w-3 mr-1" />
              Digital Product
            </Badge>
            {product.category && (
              <Badge variant="secondary" className="text-xs">{product.category}</Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold">
              ${(product.price || 0).toFixed(2)}
            </span>
            <span className="text-sm text-muted-foreground ml-1">
              {product.currency || 'USD'}
            </span>
          </div>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={isInCart}
            variant={isInCart ? "secondary" : "default"}
          >
            {isInCart ? (
              <>In Cart</>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4 mr-1" />
                Add
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}