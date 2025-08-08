'use client';

import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

interface PolarCheckoutButtonProps {
  productId?: string;
  customerEmail?: string;
  customerName?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PolarCheckoutButton({ 
  productId, 
  customerEmail,
  customerName,
  className,
  children 
}: PolarCheckoutButtonProps) {
  const handleCheckout = () => {
    if (productId) {
      // Build checkout URL with query parameters
      const params = new URLSearchParams();
      params.append('products', productId);
      
      if (customerEmail) {
        params.append('customerEmail', customerEmail);
      }
      
      if (customerName) {
        params.append('customerName', customerName);
      }
      
      // Use the API route with query parameters
      window.location.href = `/api/checkout?${params.toString()}`;
    } else {
      // Fallback to custom checkout
      window.location.href = '/checkout';
    }
  };

  return (
    <Button onClick={handleCheckout} className={className}>
      {children || (
        <>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Buy Now with Polar
        </>
      )}
    </Button>
  );
}